from track import *
import time, pathlib
rich=['Li-rich','lithium-rich','Li excess','lithium excess','Li2MnO3','Li1.2Mn0.54Ni0.13Co0.13O2','Li1.2Ni0.2Mn0.6O2','Li1.2Mn0.6Ni0.2O2','LRMO','LMR-NMC','LRLO']
oxygen=['oxygen redox','anionic redox','anion redox','oxygen activity','active oxygen','lattice oxygen','oxygen release','oxygen loss','oxygen evolution','oxygen holes','oxidized oxygen','molecular oxygen','oxygen dimer','oxygen vacancy','oxygen vacancies','oxygen oxidation','oxygen participation','oxygen activation','oxygen anion','trapped O2','peroxo','O-O dimer','ligand holes','oxygen stability','oxygen compensation']
def cond(field,words):return '('+' OR '.join(field+':"'+s+'"' for s in words)+')'
def run(full=False):
 known=set();titles=set();records={}
 for f in glob.glob('part*.json')+glob.glob('extra*.json')+['papers.json','updates.json']:
  for x in read(f):known.add(x['doi'].lower());titles.add(norm(x['title']))
 def keep(y,abstract,body):
  d=y['doi'].lower().strip();t=norm(y['title'])
  if not d.startswith('10.') or not t or d in known or t in titles or not y.get('date') or y['date']>str(dt.date.today()):return
  y['doi']=d;y['journal']=venue(y['journal'])
  text=norm(y['title']+' '+clean(abstract))
  a=any(norm(w) in text for w in rich);b=[w for w in oxygen if norm(w) in text]
  if not body and not (a and b):return
  if body and not (a and b) and not re.search('batter|cathod|lithium|li.rich|layered|rocksalt|redox|electrode|manganese',y['title'],re.I):return
  y['via']='氧活性 · 题录命中' if a and b else '氧活性 · 正文索引命中，待核'
  y['tags']='富锂 氧活性 '+ ' '.join(b)
  y['score']=max(score(y['title']+' '+clean(abstract)),3)+score(y['title'])
  known.add(d);titles.add(t);records[d]=y
 start='' if full else ' AND FIRST_PDATE:['+str(dt.date.today()-dt.timedelta(days=21))+' TO 3000-01-01]'
 def fetch(u):
  for i in range(3):
   try:return get(u)
   except Exception as e:
    if getattr(e,'code',0)==429 or i==2:raise
    time.sleep(2)
 ok=0
 for field in ['TITLE_ABS','BODY']:
  q=cond(field,rich)+' AND '+cond(field,oxygen)+' AND (cathode OR battery OR batteries)'+start
  u=root+'search?'+url.urlencode(dict(query=q,resultType='core',format='json',pageSize=100))
  try:
   for n in range(60):
    data=fetch(u);hits=data['resultList']['result']
    if not n:print(field,data['hitCount'],flush=True)
    for x in hits:keep(ep(x),x.get('abstractText'),field=='BODY')
    u=data.get('nextPageUrl')
    if not u or not hits:break
   ok+=1
  except Exception as e:print('::warning::',field,type(e).__name__)
  print('retained',len(records),flush=True)
  if full:json.dump(list(records.values()),open('progress.json','w'))
 for term in ['oxygen redox','anionic redox','lattice oxygen','oxygen release','oxygen loss']:
  args={'search':'("Li-rich" OR "lithium-rich" OR "Li-excess" OR "Li2MnO3") AND "'+term+'" AND cathode','per_page':100,'cursor':'*','select':'doi,title,authorships,publication_date,primary_location,best_oa_location,cited_by_count,abstract_inverted_index'}
  if not full:args['filter']='from_publication_date:'+str(dt.date.today()-dt.timedelta(days=21))
  if os.getenv('OA_KEY'):args['api_key']=os.environ['OA_KEY']
  try:
   for n in range(30):
    data=fetch('https://api.openalex.org/works?'+url.urlencode(args))
    if not n:print(term,data['meta']['count'],flush=True)
    for x in data['results']:
     d=(x.get('doi') or '').split('doi.org/')[-1].lower()
     if not d or d in known:continue
     a=x['authorships'];loc=x.get('primary_location') or {};inv=x.get('abstract_inverted_index') or {}
     abstract=' '.join(word for _,word in sorted((i,w) for w,positions in inv.items() for i in positions))
     keep(dict(doi=d,title=clean(x.get('title')),authors=[v['author']['display_name'] or '?' for v in a],ids=[[v['author'].get('id'),v['author'].get('orcid')] for v in a],journal=(loc.get('source') or {}).get('display_name') or '',date=x['publication_date'],cites=x['cited_by_count'],source='OpenAlex',pdf=(x.get('best_oa_location') or {}).get('pdf_url') or ''),abstract,False)
    args['cursor']=data['meta'].get('next_cursor')
    if not args['cursor'] or not data['results']:break
    time.sleep(1)
   ok+=1
  except Exception as e:
   print('::warning::',term,type(e).__name__,getattr(e,'code',''))
   if getattr(e,'code',0) in (401,429):break
  print('total',len(records),flush=True)
 if not ok:print('::warning::Oxygen index unavailable')
 json.dump(read('updates.json')+list(records.values()),open('updates.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':run(os.getenv('BACKFILL')=='1')