"""Conservative supplemental discovery for lithium-rich positive electrodes."""
import argparse
import collections
import concurrent.futures
import datetime as dt
import glob
import html
import json
import os
from pathlib import Path
import re
import sys
import unicodedata as ud
import urllib.parse as url

from track import ep, get, norm, root, venue

def read(path):
    return json.loads(Path(path).read_text(encoding="utf8"))

MATERIALS = (
    "lithium and manganese rich", "Li and Mn rich", "lithium manganese rich",
    "lithium overstoichiometric", "overstoichiometric lithium", "lithium superstoichiometric",
    "lithium excess", "lithium-excess", "excess lithium", "Li-excess", "overlithiated",
    "lithium-enriched layered oxide", "lithium-surplus oxide", "lithium-rich transition metal oxide",
    "lithium-rich layered oxide", "Li-rich manganese-based", "Li-Mn-rich", "LRMO", "LMRO", "LRLO", "LR-NMC",
    "富锂锰基", "富锂层状氧化物", "富锂正极", "锂过量",
)
FORMULAS = (
    "Li2MnO3", "Li1.2Mn0.6Ni0.2O2", "Li1.2Ni0.2Mn0.6O2",
    "Li1.2Mn0.53Ni0.20Co0.07O2", "Li1.2Mn0.53Ni0.2Co0.07O2",
    "Li1.2Ni0.13Co0.13Mn0.54O2", "Li1.2Mn0.54Ni0.13Co0.13O2",
    "Li1.2Mn0.54Co0.13Ni0.13O2", "Li1.2Ni0.13Mn0.54Co0.13O2",
    "Li1.2Mn0.4Ti0.4O2", "Li1.3Nb0.3Mn0.4O2",
    "Li2RuO3", "Li2IrO3", "Li2MnO2F", "Li2Mn0.625Nb0.375O2F",
    "Li[Li1/3Mn2/3]O2", "Li1+xM1-xO2", "Li1+xTM1-xO2",
)
FAMILIES = (
    "cation-disordered rocksalt", "cation-disordered rock salt", "disordered rock-salt",
    "partially ordered rocksalt", "disordered rocksalt oxyfluoride",
    "manganese-rich layered oxide", "honeycomb ordering", "Li2MnO3-like domains",
    "O2-type layered", "O6-type layered", "T2-type Li-excess", "DRX cathode",
    "sodium doping", "lithium sodium ion exchange",
)
MECHANISMS = (
    "oxygen-redox electrochemistry", "oxygen redox", "anionic redox", "anion redox",
    "oxygen hole", "ligand holes", "non-bonding oxygen", "lattice oxygen oxidation",
    "anionic charge compensation", "oxygen charge compensation", "trapped molecular oxygen",
    "nanoconfined oxygen", "oxygen dimerization", "O-O bond formation",
    "voltage hysteresis", "voltage decay", "voltage fade", "transition metal migration",
)
BATTERY = (
    "cathode", "cathodes", "positive electrode", "positive electrodes",
    "lithium-ion battery", "lithium-ion batteries", "delithiation", "正极",
)
CROSS = (
    "Li1.2Mn0.53Ni0.20Co0.07O2 lithium electrolyte coordinating batteries",
    "overstoichiometric lithium layered oxide cathode", "overlithiated layered oxide positive electrode",
    "lithium manganese rich layered oxide positive electrode", "Li2MnO3-like domain cathode",
    "Li1.2Mn0.6Ni0.2O2 layered cathode", "Li1.3Nb0.3Mn0.4O2 cathode",
    "cation disordered rocksalt lithium excess oxyfluoride cathode",
    "partially ordered rocksalt cathode oxygen redox lithium", "O2 type lithium excess layered cathode",
    "ligand holes oxygen redox lithium layered oxide", "oxygen redox electrochemistry lithium oxide",
    "富锂锰基 正极 氧氧化还原",
)
OA = (
    '("Li1.2Mn0.53Ni0.20Co0.07O2" OR "Li 1.2 Mn 0.53 Ni 0.20 Co 0.07 O 2") AND (battery OR batteries)',
    '"cation-disordered rocksalt" AND ("lithium-excess" OR oxyfluoride) AND cathode',
    '("lithium and manganese rich" OR overlithiated OR overstoichiometric) AND cathode',
    '("non-bonding oxygen" OR "ligand holes" OR "oxygen-redox electrochemistry") AND (cathode OR delithiation)',
    '("O2-type" OR "O6-type" OR "partially ordered rocksalt") AND ("lithium-rich" OR "oxygen redox")',
)

def tidy(s):
    s = html.unescape(s or '')
    s = re.sub(r'</?(?:sup|sub)\b[^>]*>', '', s, flags=re.I)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = ud.normalize('NFKC', s).lower()
    return ' '.join(s.translate(str.maketrans('‐‑‒–—−·', '------ ')).split())

RICH = re.compile(
    r'\b(?:(?:lithium|li)[ -]+(?:rich|excess|surplus|overstoichiometr\w*|superstoichiometr\w*)'
    r'|(?:excess|overstoichiometric|superstoichiometric)[ -]+lithium'
    r'|(?:lithium|li)[ -]+(?:and[ -]+)?(?:manganese|mn)[ -]+rich'
    r'|over[- ]?lithiat\w*|(?:li|lithium)[ -]enriched[ -](?:layered|manganese|transition))\b'
    r'|富锂|富鋰|锂过量|鋰過量'
)
CATHODE = re.compile(r'\b(?:cathod(?:e|es|ic)|positive electrodes?)\b|正极|正極')
BAT = re.compile(r'\b(?:batter(?:y|ies)|delithiat\w*|electrochem\w*)\b|电池|電池')
LAYER = re.compile(r'\b(?:layered(?: transition[ -]metal)? oxides?|honeycomb|intergrowth|(?:o[236]|t2)[ -]type)\b|层状|層狀')
DRX = re.compile(r'\b(?:(?:disordered|partially ordered)[ -]+rock[ -]?salt|drx|oxyfluorides?)\b|无序岩盐|無序岩鹽|氧氟化物')
LEGACY_HOST = re.compile(r'\b(?:n[cm]m[ -]?811|lini\s*0?[.]8|licoo\s*2|high[ -]nickel|ni[ -]rich)\b')
PROTOCOL = re.compile(r'\b(?:upper cut[ -]?off|cut[ -]?off voltage|cycling strateg\w*|charge protocol|reference electrode|commercialization pathways|technoeconomic|entropic changes)\b')
MN = re.compile(r'\b(?:manganese|mn)[ -]?(?:rich|based)?\b|锰基|錳基')
ABB = re.compile(r'\b(?:lmro|llmo|lrmno|lrnmo|lrmos?|lrlos?|lr[ -]nmc|lmrs?)\b')
ACTIVE = re.compile(r'\b(?:oxygen[ -]redox|anionic?[ -]redox|anion[ -]redox|lattice oxygen oxidation|ligand holes?|non[ -]bonding oxygen|oxygen holes?|(?:trapped|nanoconfined) (?:molecular )?(?:o2|oxygen)|anionic charge compensation)\b|氧氧化还原|阴离子氧化还原')
MECH = re.compile(ACTIVE.pattern+r'|\b(?:voltage (?:fade|decay|hysteresis)|(?:transition[ -]metal|cation) migration|oxygen (?:release|loss|vacanc\w*|dimer\w*))\b')
OFF = re.compile(r'\b(?:lithium[ -](?:sulfur|oxygen|air|metal) batter\w*|li[ -](?:s|o2) batter\w*|sodium[ -]ion batter\w*|zinc[ -]ion batter\w*|fuel cells?|oxygen reduction reaction|solid electrolytes?|cardiac|ion channels?|plasma|geolog\w*)\b')
TM = r'(?:mn|ni|co|ru|ir|fe|v|ti|nb|mo|cr|sn|si|tm|me|m)'
FORM = re.compile(r'\bli\s*(?:(?:2|1\.[1-9]\d*)\s*\[?\s*'+TM+r'(?=[0-9.\[\]o (+x−-])[^\n,;]{0,40}?o\s*[12346]|\[\s*li\s*(?:0\.[1-9]|1\s*/\s*3)|(?:1\s*\+\s*[xyδ]|[12]\s*-\s*[xyδ])\s*(?:\[?'+TM+r'))',re.I)

def evidence(title, abstract='', body_hit=False):
    """Return candidate class and evidence location. No classification from keywords alone."""
    t,a=tidy(title),tidy(abstract)
    title_host=bool(RICH.search(t) or FORM.search(t))
    if PROTOCOL.search(t) and not (FORM.search(t) or (MN.search(t) or DRX.search(t)) and RICH.search(t)):
        return None
    if LEGACY_HOST.search(t) and not (FORM.search(t) or RICH.search(t) and re.search(r'(?:manganese|mn)[ -]+(?:rich|based)|(?:rich|excess)[ -]+(?:manganese|mn)|cation[ -]disordered',t)):
        return None
    # Generic references to other cell chemistries must not admit an unrelated title.
    if OFF.search(t) and not (title_host and (LAYER.search(t) or DRX.search(t) or FORM.search(t) or MN.search(t))):
        return None
    if re.search(r'^(?:erratum|retraction|retracted|correction to|corrigendum)\b',t):
        return None
    # A Mn-containing, Li-overstoichiometric oxide in a battery title is
    # positive-electrode evidence even if the title focuses on the electrolyte.
    compact=re.sub(r'\s+','',t)
    if BAT.search(t) and FORM.search(t) and re.search(r'li1\.[1-9]\d*(?:\[)?(?:mn|ni|co|fe|ti|nb|ru)[a-z0-9.\[\]x+-]{0,40}o2',compact) and re.search(r'li1\.[1-9]\d*[a-z0-9.\[\]x+-]{0,32}mn',compact):
        return ('无序／部分有序岩盐' if DRX.search(t+' '+a) else '富锂锰基正极','题名化学式')
    for where,s in [('题名',t),('摘要',a)]:
        explicit=bool(RICH.search(s) or FORM.search(s))
        tightly_anchored=bool(CATHODE.search(s) or (LAYER.search(s) or DRX.search(s)) and BAT.search(s))
        if explicit and tightly_anchored:
            if where=='摘要' and not (title_host or CATHODE.search(t) or LAYER.search(t) or DRX.search(t) or MN.search(t) or ACTIVE.search(t) or BAT.search(t) and FORM.search(t)):
                continue
            combined=t+' '+s
            family='无序／部分有序岩盐' if DRX.search(combined) else '富锂层状' if LAYER.search(combined) or MN.search(combined) or 'li2mno3' in combined else '富锂正极'
            if where=='摘要' and not (title_host or DRX.search(t) or ABB.search(t)):
                family+=' · 待核'
            return family,where
    # Body matches and mechanism/abbreviation alone stay review-only, with independent context.
    context=t+' '+a
    if (ABB.search(context) and (CATHODE.search(t) or LAYER.search(t) or DRX.search(t)) and CATHODE.search(context) and (LAYER.search(context) or DRX.search(context) or MN.search(context)) and re.search(r'\blithium\b|\bli[-+ ]|锂',context)):
        return '缩写待核','题录'
    if ACTIVE.search(t) and (LAYER.search(context) or DRX.search(context) or MN.search(context)) and (CATHODE.search(context) or BAT.search(context)) and (re.search(r'\blithium\b|\bli[-+ ]|富锂',context) or FORM.search(context)):
        return '氧活性近邻待核','题录'
    if body_hit and (CATHODE.search(t) or LAYER.search(t) or DRX.search(t)) and (MN.search(t) or DRX.search(t) or MECH.search(t)):
        return '正文命中 · 待核','正文索引'
    return None

def phrases(field, terms):
    return '('+' OR '.join(f'{field}:"{term}"' for term in terms)+')'

def ep_queries():
    cath=phrases('TITLE_ABS',BATTERY)
    mats=phrases('TITLE_ABS',MATERIALS)
    fam=phrases('TITLE_ABS',FAMILIES)
    mech=phrases('TITLE_ABS',MECHANISMS)
    return (
        (mats+' AND '+cath,False),
        (phrases('TITLE_ABS',FORMULAS)+' AND ('+cath+' OR TITLE_ABS:battery OR TITLE_ABS:batteries)',False),
        (fam+' AND '+mats+' AND '+cath,False),
        (fam+' AND '+mech+' AND '+cath,False),
        (phrases('BODY',MATERIALS[:13]+FORMULAS[:10])+' AND '+phrases('TITLE_ABS',FAMILIES+MECHANISMS[:8])+' AND '+cath,True),
    )

def cross_row(x):
    date=(x.get('published-online') or x.get('published') or {}).get('date-parts',[[]])[0]
    return dict(title=(x.get('title') or [''])[0],doi=x.get('DOI',''),authors=[(v.get('given','')+' '+v.get('family','')).strip() or v.get('name','?') for v in x.get('author',[])],date='-'.join(str(i).zfill(2) for i in date),journal=(x.get('container-title') or [''])[0],source='Crossref',cites=x.get('is-referenced-by-count'),pdf='')

def oa_row(x):
    a=x.get('authorships') or []; loc=x.get('primary_location') or {}; inv=x.get('abstract_inverted_index') or {}
    abstract=' '.join(word for _,word in sorted((i,w) for w,positions in inv.items() for i in positions))
    y=dict(title=x.get('title') or '',doi=(x.get('doi') or '').split('doi.org/')[-1],authors=[(v.get('author') or {}).get('display_name') or '?' for v in a],ids=[[(v.get('author') or {}).get('id'),(v.get('author') or {}).get('orcid')] for v in a],date=x.get('publication_date') or '',journal=(loc.get('source') or {}).get('display_name') or '',source='OpenAlex',cites=x.get('cited_by_count'),pdf=(x.get('best_oa_location') or {}).get('pdf_url') or '')
    return y,abstract,False

def collect(days=35,pages=2):
    start=str(dt.date.today()-dt.timedelta(days=days-1))
    records=[]
    def europe(q, body):
        u=root+'search?'+url.urlencode(dict(query=q+f' AND FIRST_PDATE:[{start} TO {dt.date.today()}]',resultType='core',format='json',pageSize=100))
        out=[]
        for _ in range(pages):
            response=get(u); hits=response['resultList']['result']
            out.extend((ep(x),x.get('abstractText'),body) for x in hits)
            u=response.get('nextPageUrl')
            if not u or not hits:break
        return out
    def cross(q):
        args={'query.bibliographic':q,'rows':35 if days<=35 else 65,'select':'DOI,title,author,container-title,published,published-online,is-referenced-by-count','filter':f'type:journal-article,from-pub-date:{start},until-pub-date:{dt.date.today()}'}
        return [(cross_row(x),'',False) for x in get('https://api.crossref.org/works?'+url.urlencode(args))['message']['items']]
    def openalex(q):
        args={'filter':'from_publication_date:'+start,'search':q,'per_page':60,'select':'doi,title,authorships,publication_date,primary_location,best_oa_location,cited_by_count,abstract_inverted_index'}
        if os.getenv('OA_KEY'):args['api_key']=os.environ['OA_KEY']
        return [oa_row(x) for x in get('https://api.openalex.org/works?'+url.urlencode(args))['results']]
    jobs=[('Europe PMC',europe,(q,b)) for q,b in ep_queries()]+[('Crossref',cross,(q,)) for q in CROSS]+[('OpenAlex',openalex,(q,)) for q in OA]
    counts=collections.Counter()
    def run_source(name):
        batch=[]; ok=0
        for current,fun,args in jobs:
            if current!=name: continue
            try:
                batch.extend(fun(*args));ok+=1
            except Exception as e:
                status=getattr(e,'code',0)
                print('::warning::Supplemental search',name,type(e).__name__,status,file=sys.stderr)
                if status in (401,403,429):break
        return name,batch,ok
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        for name,batch,ok in pool.map(run_source,('Europe PMC','Crossref','OpenAlex')):
            records.extend(batch);counts[name]=ok
    return records,dict(counts)

def new_records(records):
    doi_seen=set();title_seen=set()
    for path in sorted(glob.glob('part*.json')+glob.glob('extra*.json')+glob.glob('archive*.json')+['papers.json','updates.json']):
        for x in read(path):
            doi_seen.add((x.get('doi') or '').lower()); title_seen.add(norm(x.get('title') or ''))
    winners={}
    now=str(dt.date.today())
    for y,a,body in records:
        d=(y.get('doi') or '').lower().strip(); label=y.get('title') or ''; date=y.get('date') or ''
        # Keep the display spelling and chemical symbols, while stripping HTML.
        label=html.unescape(re.sub(r'</?(?:sup|sub)\b[^>]*>','',label,flags=re.I))
        label=' '.join(re.sub(r'<[^>]+>',' ',label).split())
        n=norm(label)
        if not re.fullmatch(r'10\.\d{4,9}/\S+',d) or len(n)<10 or d in doi_seen or n in title_seen or not re.fullmatch(r'\d{4}(?:-\d{2}){0,2}',date) or date>now:
            continue
        result=evidence(label,a,body)
        if not result:continue
        family,where=result
        weak='待核' in family
        rank=(0 if weak else 10)+(3 if where=='题名' else 2 if where=='摘要' else 1)+bool(y.get('pdf'))
        title_text=tidy(label); abstract_text=tidy(a)
        tags=['扩展检索',family]
        if not weak:tags.append('富锂')
        if ACTIVE.search(title_text+' '+abstract_text):
            tags.extend(['氧活性','氧氧化还原','anionic redox','oxygen redox'])
        if MN.search(title_text+' '+abstract_text):tags.extend(['锰基','manganese'])
        if DRX.search(title_text+' '+abstract_text):tags.extend(['无序岩盐','DRX','cation-disordered rocksalt'])
        if LAYER.search(title_text+' '+abstract_text):tags.extend(['层状氧化物','layered oxide'])
        if FORM.search(title_text+' '+abstract_text):tags.append('材料化学式')
        via='富锂扩展 · '+family+' · '+where if not weak else family+' · '+where
        item=dict(y,doi=d,title=label,journal=venue(y.get('journal') or ''),via=via,tags=' '.join(tags),score=rank)
        if d not in winners or rank>winners[d][0]:winners[d]=(rank,n,item)
    out=[]
    for _,n,item in sorted(winners.values(),key=lambda z:(z[0],z[2]['date'],z[2]['doi']),reverse=True):
        if n not in title_seen:
            title_seen.add(n);out.append(item)
    return out

def run(days=35,pages=2,dry_run=False):
    records,queries=collect(days,pages)
    added=new_records(records)
    print(json.dumps(dict(queries=queries, scanned=len(records), added=len(added), groups=collections.Counter(x['via'] for x in added)),ensure_ascii=False),flush=True)
    if not dry_run and added:
        destination=Path('updates.json'); temp=destination.with_suffix('.json.tmp')
        temp.write_text(json.dumps(read(destination)+added,ensure_ascii=False,separators=(',',':')),encoding='utf8')
        temp.replace(destination)
    return added

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--days',type=int,default=35)
    p.add_argument('--pages',type=int,default=2)
    p.add_argument('--preview')
    args=p.parse_args()
    added=run(args.days,args.pages,dry_run=bool(args.preview))
    if args.preview:Path(args.preview).write_text(json.dumps(added,ensure_ascii=False,indent=2),encoding='utf8')
