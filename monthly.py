import sys,glob,json
def read(f):return json.load(open(f,encoding='utf8'))
month=sys.argv[1]
journals={j.casefold() for j in read('config.json')['weekly']}
titles={k:v for f in glob.glob('titles*.json') for k,v in read(f).items()}
records={}
from pathlib import Path
review=read("scope-review.json").get("records",{}) if Path("scope-review.json").exists() else {}
removed={d.lower() for d,row in review.items() if row.get("status") in ("exclude","hold")}
for f in sorted(glob.glob('part*.json')+glob.glob('extra*.json')+glob.glob('archive*.json'))+['updates.json','papers.json']:
 for x in read(f):
  if x["doi"].lower() in removed: continue
  if (x.get('date','').startswith(month+'-') and x.get('journal','').casefold().split(' (')[0] in journals) or x.get('added','').startswith(month+'-'):
   records[x['doi']]=x
with open('digest.md','w',encoding='utf8') as out:
 if records:
  print(f'{month} · {len(records)} 篇候选及新增精选。中文 AI 译稿待人工审校。\n\n[访问文献库](https://chenchi-0128.github.io/Li-Rich-cathode-Hub/)\n',file=out)
  for x in sorted(records.values(),key=lambda x:x.get('date',''),reverse=True):
   if out.tell()>110000:break
   d=x['doi']
   draft=titles.get(d.lower())
   zh=x.get('zh') or (f'{draft}（AI 译稿，待人工审校）' if draft else '中文题名待补')
   print(f"- {x.get('date','')} · {x.get('journal','')} · [{x['title']}](https://doi.org/{d})  \n  {zh}\n",file=out)
