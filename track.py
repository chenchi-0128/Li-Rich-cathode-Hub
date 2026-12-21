import json,glob,re,unicodedata as ud,html,os,datetime as dt,urllib.parse as url,urllib.request as req
def read(p):return json.load(open(p,encoding='utf8'))
cfg=read('config.json')
J=cfg['journals']
def clean(s):return html.unescape(re.sub('<[^>]+>','',s or '')).strip()
def norm(s):return re.sub(r'[^a-z0-9]','',ud.normalize('NFKD',s.lower()))
def venue(s):
 s=re.sub(r' \(.*','',s or '')
 if s=='Angewandte Chemie':return J[11]
 return next((j for j in J if norm(j)==norm(s)),s)
def get(u,xml=False):
 with req.urlopen(req.Request(u,headers={'User-Agent':'LiRichHub/1.0 (https://github.com/chenchi-0128/Li-Rich-cathode-Hub)'}),timeout=30) as f:
  return f.read(12000000).decode() if xml else json.load(f)
def ep(x):
 a=x.get('authorList',{}).get('author',[])
 names=[];evidence={}
 for i,v in enumerate(a):
  name=(' '.join([v.get('firstName',''),v.get('lastName','')]).strip() if v.get('firstName') else v.get('fullName','?'))
  names.append(name)
  aff=str(v.get('authorAffiliationDetailsList','')).lower()
  for unit,label,en,keyword,*ids in cfg['people']:
   if norm(name)==norm(en) or (norm(name).startswith(norm(en.split()[0])) and norm(name).endswith(norm(en.split()[-1])) and len(norm(name))<=len(norm(en))+2):
    evidence[str(i)]=[keyword in aff,v.get('authorId',{}).get('value','')]
 return dict(title=clean(x.get('title')),doi=x.get('doi',''),authors=names,journal=x.get('journalInfo',{}).get('journal',{}).get('title',x.get('journalTitle','')),date=x.get('firstPublicationDate',''),cites=x.get('citedByCount'),source='Europe PMC',pdf='https://europepmc.org/articles/'+x['pmcid']+'?pdf=render' if x.get('pmcid') and x.get('isOpenAccess')=='Y' and x.get('hasPDF')=='Y' else '',evidence=evidence)
def score(s):
 s=ud.normalize('NFKC',s.lower())
 rich=bool(re.search(r'(?:li|lithium)[ ‐‑–-]*(?:rich|excess)|excess lithium|li2mno3|li1[.]2(?:ni|mn|co)|lrm[o]?',s))
 mn=bool(re.search('manganese|mn',s))
 red=bool(re.search('(oxygen|anionic) redox',s))
 return 5*rich+2*mn+red+('layered' in s)+('cathode' in s) if rich else (5 if red and mn and 'lithium' in s and 'cathode' in s else 0)
rows={};titles={}
def add(y,abstract='',full=''):
 d=y['doi'].lower().strip()
 if not d.startswith('10.') or not y['title']:return
 y['title']=clean(y['title'])
 if not y['title'] or not y.get('date'):return
 y['doi']=d;y['journal']=venue(y['journal'])
 key=norm(y['title'])
 s=score(y['title']+' '+clean(abstract))
 if not s and full:
  text=clean(full)
  if len(re.findall(r'(?:Li|lithium).rich|Li2MnO3',text,re.I))>=4:s=score(text);y['via']='全文命中，待核'
 if s<5:return
 if not score(y['title']) and (s<8 or re.search(r'ni.rich|lifepo4|sodium.ion|sulfur battery',y['title'],re.I)):return
 y['score']=s+score(y['title'])
 if key in titles and titles[key]!=d:return
 titles[key]=d
 if d in rows:
  old=rows[d]
  for k in ('pdf','ids','evidence'):
   if y.get(k) and (k=='pdf' or old['authors']==y['authors']):old[k]=y[k]
  if old['source']==y['source']:old.update(y)
 else:rows[d]=y
def ingest(x,full=False):
 y=ep(x);body=''
 if full and y['pdf']:
  try:
   try:body=get(root+x['pmcid']+'/fullTextXML',True).split('<back>')[0]
   except Exception:body=get('https://pmc.ncbi.nlm.nih.gov/articles/'+x['pmcid']+'/',True).split('id="references"')[0]
  except Exception as e:print(e)
 add(y,x.get('abstractText'),body)
root='https://www.ebi.ac.uk/europepmc/webservices/rest/'
terms=['Li-rich','lithium-rich layered oxide','lithium-rich','Li-excess','Mn-rich','anionic redox','oxygen redox','Li2MnO3','Li1.2Mn0.54Ni0.13Co0.13O2']
def daily():
 for x in read('updates.json'):
  rows[x['doi']]=x;titles[norm(x['title'])]=x['doi']
 start=str(dt.date.today()-dt.timedelta(days=14))
 def run(source):
  if source=='Europe PMC':
   q='FIRST_PDATE:['+start+' TO 3000-01-01] AND cathode AND ('+' OR '.join('"'+s+'"' for s in terms)+')'
   u=root+'search?'+url.urlencode(dict(query=q,resultType='core',format='json',pageSize=100))
   for n in range(10):
    data=get(u)
    for x in data['resultList']['result']:ingest(x,True)
    u=data.get('nextPageUrl')
    if not u or not data['resultList']['result']:break
  elif source=='OpenAlex':
   args={'filter':'from_publication_date:'+start,'search':'('+' OR '.join('"'+s+'"' for s in terms)+') AND cathode','per_page':200}
   if os.getenv('OA_KEY'):args['api_key']=os.environ['OA_KEY']
   def harvest(opts):
    cursor='*'
    for page in range(25):
     import time
     for attempt in range(3):
      try:
       data=get('https://api.openalex.org/works?'+url.urlencode(dict(opts,cursor=cursor)))
       break
      except Exception:
       if attempt==2:raise
       time.sleep(3)
     for x in data['results']:
      a=x['authorships'];loc=x.get('primary_location') or {}
      inv=x.get('abstract_inverted_index') or {}
      abstract=' '.join(word for _,word in sorted((i,w) for w,positions in inv.items() for i in positions))
      add(dict(title=x['title'] or '',doi=(x['doi'] or '').split('doi.org/')[-1],authors=[v['author']['display_name'] or '?' for v in a],ids=[[v['author'].get('id'),v['author'].get('orcid')] for v in a],journal=(loc.get('source') or {}).get('display_name') or '',date=x['publication_date'],cites=x['cited_by_count'],source=source,pdf=(x.get('best_oa_location') or {}).get('pdf_url') or ''),abstract)
     cursor=data['meta'].get('next_cursor')
     if not cursor or not data['results']:break
   harvest(args)
   ids=[p[4].split('/')[-1] for p in cfg['people'] if len(p)>4 and p[4]]
   try:
    harvest(dict(args,filter='author.id:'+'|'.join(ids)))
   except Exception as e:print('::warning::Author group incomplete',type(e).__name__)
   try:
    for p in cfg['people']:
     if len(p)>4 and p[4]:continue
     try:
      name=p[2]
      harvest(dict(args,filter='raw_author_name.search:'+name))
     except Exception as e:print('::warning::Author search incomplete',name,type(e).__name__)
   except Exception as e:print('::warning::Author backfill incomplete',type(e).__name__)
  else:
   for term in terms:
    for x in get('https://api.crossref.org/works?'+url.urlencode({'query.bibliographic':term+' cathode','filter':'from-pub-date:'+start+',type:journal-article','rows':60}))['message']['items']:
     a=x.get('author',[])
     add(dict(title=clean((x.get('title') or [''])[0]),doi=x['DOI'],authors=[(v.get('given','')+' '+v.get('family','')).strip() for v in a],ids=[['',v.get('ORCID')] for v in a],date='-'.join(str(i).zfill(2) for i in x['published']['date-parts'][0]),journal=(x.get('container-title') or [''])[0],source=source,cites=x.get('is-referenced-by-count'),pdf=''),x.get('abstract'))
 ok=[]
 for source in ['Europe PMC','OpenAlex','Crossref']:
  try:run(source);ok.append(source)
  except Exception as e:print('::warning::',source,type(e).__name__)
 if not ok:raise RuntimeError('No source reached')
 json.dump(list(rows.values()),open('updates.json','w'),separators=(',',':'))
 json.dump(dict(date=str(dt.date.today()),sources=ok),open('status.json','w'))
if __name__=='__main__':
 if glob.glob('batch*.json'):
  for f in glob.glob('batch*.json'):
   for x in read(f)['resultList']['result']:ingest(x)
  a=list(rows.values())
  print(len(a),sum(bool(x['pdf']) for x in a))
  for i in range(0,len(a),100):json.dump(a[i:i+100],open('part%d.json'%(i//100),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
 else:daily()