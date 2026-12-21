import os,json,re,datetime,pathlib,urllib.parse
p=pathlib.Path('papers.json')
def apply(rows,job):
    x=job['paper']
    doi=x['doi'].strip().lower()
    if not re.fullmatch(r'10\.\d{4,9}/[^\s<>\[\]\\]+',doi): raise ValueError('Invalid DOI')
    old=next((v for v in rows if v['doi'].lower()==doi),None)
    if old!=job['before']: raise ValueError('Stale data. Refresh editor.')
    if job['action']=='remove' and old:
        rows.remove(old)
        return rows
    if job['action']!='save': raise ValueError('Invalid action')
    y={k:x.get(k,'').strip() for k in ['title','authors','journal','year','tags','note','pdf','zh','date','abstract','zhAbstract']}
    if not y['title'] or not re.fullmatch(r'\d{4}',y['year']) or any(len(v)>5000 for v in y.values()): raise ValueError('Invalid fields')
    if y['pdf'] and not (y['pdf'].startswith('https://') and urllib.parse.urlsplit(y['pdf']).hostname): raise ValueError('Invalid PDF')
    y.update(doi=doi,added=old['added'] if old else datetime.datetime.now(datetime.timezone.utc).date().isoformat())
    if old: rows.remove(old)
    return [y]+rows
if __name__=='__main__':
    data=apply(json.loads(p.read_text(encoding='utf8')),json.loads(os.environ['JOB']))
    p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')