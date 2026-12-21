import sys,glob,json
def read(f):return json.load(open(f,encoding='utf8'))
month=sys.argv[1]
journals=read('config.json')['weekly']
titles={k:v for f in glob.glob('titles*.json') for k,v in read(f).items()}
records={}
for f in sorted(glob.glob('part*.json')+glob.glob('extra*.json')+glob.glob('archive*.json'))+['updates.json','papers.json']:
 for x in read(f):
  if x.get('date','').startswith(month+'-') and x.get('journal','').lower().split(' (')[0] in [j.lower() for j in journals] or x.get('added','').startswith(month+'-'):
   records[x['doi']]=x
with open('digest.md','w',encoding='utf8') as out:
 if records:
  print(f'{month} · {len(records)} 篇候选及新增精选。中文 AI 译稿待人工审校。\n\n[访问文献库](https://chenchi-0128.github.io/Li-Rich-cathode-Hub/)\n',file=out)
  for x in sorted(records.values(),key=lambda x:x.get('date',''),reverse=True):
   if out.tell()>110000:break
   d=x['doi']
   print(f"- {x.get('date','')} · {x.get('journal','')} · [{x['title']}](https://doi.org/{d})  \n  {x.get('zh') or titles.get(d,'')}\n",file=out)