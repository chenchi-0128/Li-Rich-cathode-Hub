"""Discover liquid electrolytes experimentally tested with lithium-rich cathodes."""
import collections
import concurrent.futures
import datetime as dt
import glob
import os
from pathlib import Path
import re
import sys
import json

from rich_scope import (
    ABB, BATTERY, CATHODE, FORM, MATERIALS, FORMULAS, RICH,
    cross_row, get, new_records, norm, oa_row, phrases, read, root, ep,
    tidy, url,
)

MARK='富锂电解液'
DESIGN_TERMS=(
    'electrolyte additive','liquid electrolyte','electrolyte formulation','electrolyte engineering',
    'electrolyte solvent','electrolyte design','fluorinated electrolyte','fluorinated ester electrolyte',
    'weakly solvating electrolyte','weak solvation','solvation structure','solvent coordination',
    'localized high concentration electrolyte','localized high-concentration electrolyte',
    'high concentration electrolyte','low concentration electrolyte','dual-salt electrolyte',
    'carbonate electrolyte','ether-based electrolyte','nonflammable electrolyte','film-forming additive',
    'cathode electrolyte interphase','电解液添加剂','溶剂化',
)
HOST_TERMS=MATERIALS+('LRM cathode','LRMO cathodes','Li and Mn rich cathode','lithium and manganese rich cathode')
CROSS_TERMS=(
    'lithium and manganese rich cathode weakly solvating electrolyte',
    'lithium rich manganese layered oxide cathode electrolyte additive application',
    'LRMO cathode fluorinated electrolyte solvation',
    'lithium rich layered oxide positive electrode localized high concentration electrolyte',
    'Li1.2Mn0.53Ni0.20Co0.07O2 electrolyte coordinating solvation',
    'Li2MnO3 lithium rich cathode cathode electrolyte interphase salt solvent additive',
)
OA_TERMS=(
    '("lithium-rich" OR "lithium and manganese rich" OR LRMO) AND ("weakly solvating" OR "solvent coordination" OR "fluorinated ester")',
    '("Li-rich" OR "lithium-rich layered oxide" OR Li2MnO3) AND ("electrolyte additive" OR "localized high concentration electrolyte" OR "electrolyte solvent") AND cathode',
    '("lithium-rich manganese" OR LRMO) AND ("solvation structure" OR "cathode electrolyte interphase" OR "dual salt") AND electrolyte',
)
LIQUID=re.compile(r'\b(?:electrolytes?|co[ -]?solvents?|solvation|solvophob\w*|non[ -]?solvating|coordinat\w*\s+(?:effect|diluent|solvent)|fluorinated esters?|carbonate solvents?|ionic liquids?|(?:boron|phosph\w+|silicon|siloxane|silane)[ -]\w*[ -]?additives?)\b|电解液|溶剂化')
INTERVENTION=re.compile(r'\b(?:additives?|solvation|solvophob\w*|solvents?|diluent|coordinat\w*\s+effect|(?:formulat\w*|design\w*|propos\w*|develop\w*|optimi[sz]\w*|regulat\w*|engineer\w*)\s+(?:a |an |the |new |an?[^.]{0,40} )?(?:[a-z-]+\s+){0,4}electrolytes?|(?:carbonate|ether|fluorinated|nonflammable|dual[ -]salts?|localized high[ -]concentration|high[ -]concentration|low[ -]concentration|weakly solvating|dilute|ionic[ -]liquid|borate)[ -](?:based[ -])?electrolytes?|electrolyte (?:design|engineering|formulation|chemistry|composition|strategy|engineering|optim\w*))\b|电解液配方|电解液添加剂|溶剂化')
TITLE_DESIGN=re.compile(
    r'\b(?:electrolyte(?:s|[ -](?:design|engineering|formulation|chemistry|solvent|additive|cosolvent))?|co[ -]?solvents?|solvation|solvophob\w*|coordinat\w*\s+effect|(?:electrode|cathode)[ -]electrolyte[^.]{0,40}via (?:a |an )?additive|dual additives)\b|溶剂化|电解液'
)
ABSTRACT_DESIGN=re.compile(
    r'\b(?:(?:we|this (?:study|work))[^.]{0,110}(?:report|formulat\w*|design\w*|develop\w*|propos\w*|introduc\w*|tailor\w*|optimi[sz]\w*|engineer\w*)[^.]{0,85}(?:electrolytes?|cosolvents?|fluorinated solvents?|solvation|electrolyte additives?)'
    r'|(?:electrolyte additives?|cosolvents?) (?:was |were |is |are )?(?:introduced|added|incorporated|employed)|(?:incorporat\w*|add\w*|introduc\w*)[^.]{0,50}(?:into|to) (?:the |a |an )?(?:base |commercial |carbonate )?electrolytes?)\b'
)
CATHODE_INTERVENTION=re.compile(r'\b(?:binders?|surface coating|surface reconstruction|piezoelectric engineering|doping|cathode coatings?)\b')
CELL_TEST=re.compile(
    r'\b(?:capacity retention|initial coulombic efficiency|capacity decay|specific capacit(?:y|ies)|rate capability|cycl(?:e|ing) (?:stability|performance|durability|life|retention)|cycles? at|cycles? with|pouch cells?|coin cells?|full cells?|half cells?|graphite cells?|capacity after [\d,]+ cycles|galvanostatic|deliver(?:s|ed|ing) [\d.]+|retains? [\d.]+|cycled (?:at|between)|[\d.]+\s*(?:mah|m ah)\b)\b'
    r'|容量保持|循环性能|袋式电池|扣式电池|软包电池|库仑效率'
)
SOLID=re.compile(r'\b(?:all[ -]solid[ -]state|solid[ -]state (?:polymer )?electrolytes?|(?:halide|garnet|sulfide|antiperovskite) (?:solid[ -]state )?(?:solid )?electrolytes?)\b')
SOLID_ONLY_LIQ=re.compile(r'\b(?:liquid electrolytes?|carbonate|ethers?|esters?|solvents?|ionic liquids?|gel polymer)\b')
NOISE=re.compile(r'\b(?:lithium[ -]rich (?:brine|anodes?|artificial sei|regions?|transport|porous|antiperovskite)|anode[ -]free[^.]{0,90}nmc90|electrolyte[ -]free)\b')
REVIEW=re.compile(r'\b(?:a review|bibliometric|recent advances|advances and (?:perspectives|challenges)|review and outlook|review article)\b|综述')
BAT_CELL=re.compile(r'\b(?:batter(?:y|ies)|cells?)\b|电池')
LMN_FORM=re.compile(r'li1\.[1-9]\d*[a-z0-9.\[\]x+-]{0,38}mn[a-z0-9.\[\]x+-]{0,38}o2')

def host(s):
    if (RICH.search(s) or FORM.search(s) or ABB.search(s)) and CATHODE.search(s):
        return True
    if re.search(r'\b(?:lrmo|lmro|lrlo)[ -]+(?:cells?|batteries)|(?:cells?|batteries) (?:with|using|paired with) (?:an? )?(?:lrmo|lmro|lrlo)\b',s):
        return True
    if LMN_FORM.search(re.sub(r'\s+','',s)) and BAT_CELL.search(s):
        return True
    return bool((RICH.search(s) or ABB.search(s)) and re.search(r'(?:manganese|mn)[ -]+(?:rich|based)|(?:li|lithium)[ -]+(?:rich[ -]+)?(?:and[ -]+)?(?:manganese|mn)[ -]+rich',s) and BAT_CELL.search(s))

def verified(title,abstract):
    t,a=tidy(title),tidy(abstract)
    if not a or REVIEW.search(t) or re.search(r'^(?:erratum|retraction|retracted|correction to|corrigendum)\b',t):
        return False
    if NOISE.search(t) and not host(t):
        return False
    if SOLID.search(t) and not SOLID_ONLY_LIQ.search(t+' '+a):
        return False
    if not (LIQUID.search(t+' '+a) and INTERVENTION.search(t+' '+a) and CELL_TEST.search(a)):
        return False
    if (CATHODE_INTERVENTION.search(t) or not TITLE_DESIGN.search(t)) and not ABSTRACT_DESIGN.search(a):
        return False
    if CATHODE_INTERVENTION.search(t) and not re.search(r'\b(?:electrolyte additive|cosolvent|electrolyte formulation|electrolyte chemistry)\b',t+' '+a):
        return False
    if host(t):
        return True
    # If the material is identified only in the abstract, it must be near
    # an experimental cell/result to avoid papers that cite LRMO only as background.
    for m in CELL_TEST.finditer(a):
        if host(a[max(0,m.start()-280):m.end()+220]):
            return True
    return False

def subtype(title,abstract):
    s=tidy(title+' '+(abstract or ''))
    if re.search(r'\b(?:electrolyte additives?|dual additives|as an? additives?|cosolvent and additive|film-forming additive)\b|电解液添加剂',s):
        return '添加剂'
    if re.search(r'\b(?:solvation|solvating|solvent coordination|coordinating effect|solvophobic)\b|溶剂化',s):
        return '溶剂化'
    return '电解液配方'

def collect(days=35,pages=2):
    start=str(dt.date.today()-dt.timedelta(days=days-1))
    date=f' AND FIRST_PDATE:[{start} TO {dt.date.today()}]'
    def europe(q):
        u=root+'search?'+url.urlencode(dict(query=q+date,resultType='core',format='json',pageSize=100))
        out=[]
        for _ in range(pages):
            response=get(u);hits=response['resultList']['result']
            out.extend((ep(x),x.get('abstractText') or '',False) for x in hits)
            u=response.get('nextPageUrl')
            if not u or not hits:break
        return out
    def openalex(q):
        args={'search':q,'filter':'from_publication_date:'+start,'per_page':80,'select':'doi,title,authorships,publication_date,primary_location,best_oa_location,cited_by_count,abstract_inverted_index'}
        if os.getenv('OA_KEY'):args['api_key']=os.environ['OA_KEY']
        return [oa_row(x) for x in get('https://api.openalex.org/works?'+url.urlencode(args))['results']]
    def cross(q):
        args={'query.bibliographic':q,'rows':35,'filter':f'type:journal-article,from-pub-date:{start},until-pub-date:{dt.date.today()}',
              'select':'DOI,title,author,container-title,published,published-online,is-referenced-by-count,abstract'}
        return [(cross_row(x),x.get('abstract') or '',False) for x in get('https://api.crossref.org/works?'+url.urlencode(args))['message']['items']]
    hostfield=phrases('TITLE_ABS',HOST_TERMS)
    formulas=phrases('TITLE_ABS',FORMULAS)
    battery=phrases('TITLE_ABS',BATTERY)+' OR TITLE_ABS:batteries'
    q=[hostfield+' AND '+phrases('TITLE_ABS',DESIGN_TERMS)+' AND ('+battery+')',
       formulas+' AND '+phrases('TITLE_ABS',DESIGN_TERMS)+' AND ('+battery+')',
       phrases('TITLE_ABS',DESIGN_TERMS[5:])+' AND '+phrases('TITLE_ABS',HOST_TERMS[15:])+' AND ('+battery+')']
    jobs=[('Europe PMC',europe,q),('OpenAlex',openalex,OA_TERMS),('Crossref',cross,CROSS_TERMS)]
    def source(job):
        name,fetch,terms=job
        out=[];success=0
        for term in terms:
            try:out.extend(fetch(term));success+=1
            except Exception as exc:
                status=getattr(exc,'code',0)
                print('::warning::Electrolyte search',name,type(exc).__name__,status,file=sys.stderr)
                if status in (401,403,429):break
        return name,success,out
    result=[];ok={}
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        for name,n,out in pool.map(source,jobs):
            ok[name]=n;result.extend(out)
    return result,ok

def classify(records):
    accepted={}
    for y,a,b in records:
        d=(y.get('doi') or '').strip().lower()
        if not re.fullmatch(r'10\.\d{4,9}/\S+',d) or not verified(y.get('title',''),a):continue
        if d not in accepted or len(a)>len(accepted[d][1]):
            accepted[d]=(y,a,b)
    return accepted

def run(days=35,dry_run=False):
    data,sources=collect(days)
    accepted=classify(data)
    if not accepted:
        print(json.dumps(dict(electrolyte_queries=sources,scanned=len(data),verified=0),ensure_ascii=False),flush=True)
        return []
    archives=glob.glob('part*.json')+glob.glob('extra*.json')+glob.glob('archive*.json')+['papers.json','updates.json']
    existing={x.get('doi','').lower():x for p in archives for x in read(p)}
    already_labelled=read('electrolyte-topics.json') if Path('electrolyte-topics.json').exists() else {}
    new_candidates={x['doi']:x for x in new_records(accepted.values())}
    additions={}
    for d,(y,a,_) in accepted.items():
        if d in already_labelled:continue
        known=existing.get(d)
        old=known or new_candidates.get(d)
        if not old and not known:
            # The topic classifier is stricter on experimental evidence. Preserve
            # general scope checks when available, otherwise require valid date/title.
            date=y.get('date',''); title=' '.join((y.get('title') or '').split())
            if not re.fullmatch(r'\d{4}(?:-\d{2}){0,2}',date) or date>str(dt.date.today()) or not title or any(norm(title)==norm(x['title']) for x in existing.values()):
                continue
            old=dict(y,doi=d,title=title,score=12,via='富锂电解液 · 实验验证')
        old=dict(old)
        if MARK in (old.get('tags') or ''):continue
        old['tags']=(' '.join([old.get('tags') or '',MARK,subtype(y.get('title',''),a),'电解液','electrolyte'])).strip()
        additions[d]=old
    if additions and not dry_run:
        out=[x for x in read('updates.json') if x.get('doi','').lower() not in additions]+list(additions.values())
        p=Path('updates.json.electrolyte.tmp')
        p.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':')),encoding='utf8')
        p.replace('updates.json')
    print(json.dumps(dict(electrolyte_queries=sources,scanned=len(data),verified=len(accepted),changed=len(additions)),ensure_ascii=False),flush=True)
    return list(additions.values())

if __name__=='__main__':
    import argparse
    parser=argparse.ArgumentParser()
    parser.add_argument('--days',type=int,default=35)
    parser.add_argument('--preview')
    args=parser.parse_args()
    added=run(args.days,bool(args.preview))
    if args.preview:Path(args.preview).write_text(json.dumps(added,ensure_ascii=False,indent=2),encoding='utf8')
