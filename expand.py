from oxygen import *
import concurrent.futures,collections
from pathlib import Path
exact=['oxygen-redox electrochemistry','oxygen redox electrochemistry','oxygen–redox electrochemistry','oxygen redox chemistry','oxygen redox activity','anionic redox chemistry','OR active materials','oxygen-redox-active','redox active oxygen']
mech=exact+['anionic redox','anion redox','oxygen redox','lattice oxygen redox','oxygen charge compensation','oxygen hole','oxygen dimerization','reversible oxygen release','trapped molecular oxygen','oxidized oxygen species','peroxo-like','oxygen loss','voltage fade','voltage decay','cation migration','transition metal migration']
materials=rich+['Li excess oxide','lithium excess oxide','lithium rich manganese','lithium and manganese rich','Li and Mn rich','Li Mn rich','lithium manganese rich','Li-rich Mn-based','Li-rich layered','lithium-rich layered','Li-rich oxide','Li-rich disordered rocksalt','lithium excess disordered rocksalt','Li1.2Mn0.54Co0.13Ni0.13O2','Li1.2Ni0.13Co0.13Mn0.54O2','Li1.2Ni0.13Mn0.54Co0.13O2','Li1.2Mn0.54Ni0.13Co0.13O2','Li1.2Mn0.6Ni0.2O2','Li1.2Ru0.4Mn0.4O2','Li2RuO3','Li2IrO3','Li2TiO3-LiMnO2','Li2MnO2F','LMR','LLMO','LRM','LRMOs','LRLOs','LRNMO','LR-NMC','xLi2MnO3','Li2MnO3-LiMO2']
bodywords=['Li-rich cathode','lithium-rich cathode','Li-rich layered','lithium-rich layered','Li2MnO3','Li-excess cathode','Li-rich manganese','Li-rich oxide','lithium-rich oxide','lithium manganese rich','Li-rich Mn-based']+exact[:3]
authors=[p[2].split()[-1]+' '+p[2][0] for p in cfg['people']]
queries=[cond('TITLE_ABS',materials)+' AND (battery OR batteries OR cathode OR electrode OR electrochemistry)',cond('TITLE_ABS',mech[:19])+' AND (lithium OR cathode OR electrochemistry OR electrode)',cond('BODY',bodywords),cond('AUTH',authors)+' AND '+cond('TITLE_ABS',mech+['Mn-rich','disordered rocksalt','lattice oxygen','oxygen release','high capacity layered','O2-type','oxygen evolution'])+' AND (lithium OR cathode OR electrochemistry)',cond('TITLE_ABS',exact[:3])]
isfull=os.getenv('BACKFILL')=='1'
def query(k):
 date='' if isfull else ' AND FIRST_PDATE:['+str(dt.date.today()-dt.timedelta(days=21))+' TO 3000-01-01]'
 u=root+'search?'+url.urlencode(dict(query=queries[k]+date,resultType='core',format='json',pageSize=100))
 for i in range(60):
  f=Path('scan%d_%02d.json'%(k,i))
  for attempt in range(3):
   try:
    if f.exists():data=read(f)
    else:
     data=get(u);f.write_text(json.dumps(data),encoding='utf8')
    break
   except Exception as e:
    if attempt==2:print('::warning::',k,i,type(e).__name__);return
    time.sleep(2)
  if i==0:print(k,data['hitCount'],flush=True)
  u=data.get('nextPageUrl')
  if not u or not data['resultList']['result']:break
def cross():
 for i,q in enumerate(['Li-rich cathode','lithium-rich layered oxide','Li-excess cathode','oxygen-redox electrochemistry','Li2MnO3','lithium manganese rich cathode','anionic redox cathode','Li-rich layered cathode','oxygen redox lithium','lithium-rich manganese-based cathodes']):
  f=Path('cr%d.json'%i)
  if f.exists():continue
  args={'query.title':q,'rows':500 if isfull else 50,'select':'DOI,title,author,container-title,published,published-online,is-referenced-by-count','filter':'type:journal-article'}
  if not isfull:args['filter']+=',from-pub-date:'+str(dt.date.today()-dt.timedelta(days=21))
  try:
   d=get('https://api.crossref.org/works?'+url.urlencode(args))
   f.write_text(json.dumps(d['message']['items']),encoding='utf8')
   print('cross',i,len(d['message']['items']),flush=True)
  except Exception as e:print('::warning::Crossref',i,type(e).__name__)
  time.sleep(1)
def fetchall():
 with concurrent.futures.ThreadPoolExecutor(3) as pool:
  jobs=[pool.submit(cross)]+[pool.submit(query,i) for i in [4,1,0,2,3]]
  for j in jobs:j.result()

def aggregate():
 existing={};seen=set();added=[];seenames=set()
 for f in glob.glob('part*.json')+glob.glob('extra*.json')+glob.glob('archive*.json')+['papers.json','updates.json']:
  for x in read(f):
   existing[x['doi'].lower()]=x;seen.add(norm(x['title']))
 def retain(x,ab='',k=-1):
  d=x['doi'].lower().strip();t=norm(x['title'])
  if not d.startswith('10.') or len(t)<10 or d in existing or t in seen or not x['date'] or x['date']>str(dt.date.today()):return
  sentence=ud.normalize('NFKC',x['title']+' '+clean(ab)).lower()
  plain=norm(sentence)
  def has(s):return norm(s) in plain if norm(s) else s in sentence
  formula=bool(re.search(r'li(?:1[.][123456]\d*|2)(?:mn|ni|co|ru|ir|ti|fe|mo|sn|o|si)',sentence))
  strong=any(has(s) for s in ['Li-rich','lithium-rich','lithium excess','Li excess','excess lithium','Li and Mn rich','lithium and manganese rich','lithium manganese rich','lithium-rich manganese','Li Mn rich','Li-rich layered','富锂']) or formula
  abbr=bool(re.search(r'\b(?:lrmo|lrmos|llmo|lrm|lrlo|lrlos|lmr|lrmno|lrnmo|lmro|lnmro|lr-nmc)\b',sentence))
  direct=has('oxygen-redox electrochemistry')
  active=any(has(v) for v in ['oxygen redox','anion redox','anionic redox','oxygen charge compensation','lattice oxygen oxidation','trapped molecular oxygen','OR active materials'])
  batt=bool(re.search('cathod|positive electrode|batter|electrochem|electrode|layered oxide|layered transition|rock.?salt|lithiat|lithium.ion|delithiat|redox',sentence))
  li=bool(re.search(r'lithium|\bli[-+ ]|li[0-9]|li.ion',sentence))
  if re.search('correction to|retraction|retracted|erratum',x['title'],re.I):return
  if direct:reason='氧活性 · oxygen-redox electrochemistry'
  elif strong and batt:reason='材料化学式' if formula else '富锂材料'
  elif abbr and batt and li:reason='富锂缩写，待核'
  elif k==2 and re.search('lithium|cathod|layered oxide|rocksalt|li-ion|li.rich|anionic redox',x['title'],re.I):reason='正文索引命中，待核'
  elif active and (li or k==3 or 'layered' in sentence) and batt:reason='氧活性 · 机理，待核'
  elif k==3 and li and batt and (has('lattice oxygen') or has('voltage fade') or has('oxygen loss') or has('Mn-rich')):reason='作者与机理，待核'
  else:return
  if reason in ['材料化学式','富锂材料'] and not re.search(r'cathod|positive electrode|layered|redox|lithium.rich oxide|li.rich oxide|li2mno3|transition metal oxide|voltage (decay|fade)|rock.?salt',x['title'],re.I):reason+=' · 扩展待核'
  if not direct and not strong and re.search('sodium.ion|na.ion|zinc.ion|fuel cell|oxygen reduction reaction|lithium.oxygen batter|li.o2 batter',sentence):return
  tags=[w for w in mech+['lattice oxygen','oxygen release','oxygen vacancy','oxygen holes','disordered rocksalt'] if has(w)]
  if active or any('oxygen' in s for s in tags):tags+=['氧活性','氧氧化还原']
  if strong:tags+=['富锂']
  if any(has(w) for w in ['Mn-rich','manganese','Li2MnO3']):tags+=['锰基']
  y=dict(x,doi=d,journal=venue(x['journal']),via=reason,tags=' '.join(tags),score=score(x['title'])+score(sentence)+(7 if direct else 0))
  added.append(y);existing[d]=y;seen.add(t)
 for k in [4,0,1,3,2]:
  for f in sorted(glob.glob('scan%d_*.json'%k)):
   for x in read(f)['resultList']['result']:
    retain(ep(x),x.get('abstractText'),k)
 for f in sorted(glob.glob('cr[0-9]*.json')):
  for x in read(f):
   a=x.get('author',[])
   if not a:continue
   date=(x.get('published-online') or x.get('published') or {}).get('date-parts',[[]])[0]
   retain(dict(doi=x['DOI'],title=clean((x.get('title') or [''])[0]),authors=[(v.get('given','')+' '+v.get('family','')).strip() or v.get('name','?') for v in a],date='-'.join(str(i).zfill(2) for i in date),journal=(x.get('container-title') or [''])[0],source='Crossref',cites=x.get('is-referenced-by-count'),pdf=''))
 print(len(added),collections.Counter(x['via'] for x in added),flush=True)
 if isfull:
  Path('verified').mkdir(exist_ok=True)
  for i in range(0,len(added),170):
   json.dump(added[i:i+170],open('verified/archive%d.json'%(i//170),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
 else:
  json.dump(read('updates.json')+added,open('updates.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
 fetchall()
 aggregate()
 if not isfull:
  from rich_scope import run as expand_rich_scope
  expand_rich_scope()
  from electrolyte_scope import run as expand_electrolytes
  expand_electrolytes()
