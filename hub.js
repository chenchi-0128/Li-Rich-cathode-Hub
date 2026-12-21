const $=id=>document.getElementById(id), E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),U=encodeURIComponent
const repo='chenchi-0128/Li-Rich-cathode-Hub',gh='https://github.com/'+repo,raw='https://raw.githubusercontent.com/'+repo+'/main/'
async function get(url){let r=await fetch(url,{signal:AbortSignal.timeout(url.startsWith(raw)?4500:9000)});if(!r.ok)throw Error(r.status);return r.json()}
const data=p=>location.hostname.endsWith('github.io')?get(raw+p+'?v='+Math.floor(Date.now()/300000)).catch(()=>get(p)):get(p)
const norm=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9一-龥]/g,'')
const load=k=>JSON.parse(localStorage.getItem('li-'+k)||'{}'),save=(k,v)=>localStorage.setItem('li-'+k,JSON.stringify(v))
let fav=load('fav'),follow=load('follow'),checks=load('checks'),custom=load('custom'),mode=1,selected='',limit=12,asc=false,rows=[],results=[],J,P,curated,oa=false,co='',state=''
const classics={
  "10.1038/s41467-017-02041-x": 1,
  "10.1016/j.elecom.2004.08.002": 2,
  "10.1038/s41563-018-0276-1": 5,
  "10.1038/nchem.2524": 6,
  "10.1038/nmat3699": 7,
  "10.1038/nchem.2471": 10,
  "10.1038/s41586-019-1854-3": 12,
  "10.1126/science.aac8260": 14,
  "10.1021/ja062027+": 15,
  "10.1038/s41586-022-04689-y": 16,
  "10.1038/s41586-025-08765-x": 17,
  "10.1038/s41586-025-09553-3": 18,
  "10.1038/s41560-023-01289-6": 19,
  "10.1038/s41563-022-01209-1": 21,
  "10.1038/s41563-022-01278-2": 22,
  "10.1038/s41563-022-01467-z": 23,
  "10.1038/s41563-023-01679-x": 24,
  "10.1038/s41563-024-01833-z": 25,
  "10.1038/s41563-024-01873-5": 26,
  "10.1038/s41563-025-02144-7": 28,
  "10.1038/s41565-024-01773-4": 29
}
const modes=['最新文献','文献整理','知名研究人员','我的收藏','管理工作台','经典文献']
const aiLabel='AI 译稿，待人工审校'
const titleLine=x=>x.zh?'<div class="zh-title">'+LiteratureTitle.html(x.zh)+(x.zhSource?'<small> · '+E(x.zhSource)+'</small>':'')+'</div>':'<small>中文题名待补</small>'
const names=x=>Array.isArray(x.authors)?x.authors:String(x.authors||'').split(/[,;；]/).map(s=>s.trim())
const button=(txt,fn,on=false)=>'<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+E(txt)+'</button>'
function link(url,label){return /^https:\/\//.test(url)?'<a target="_blank" rel="noopener noreferrer" href="'+E(url)+'">'+E(label)+' ↗</a>':''}
function pdfLinks(x){
 let pmc=x.pdf?.match(/PMC\d+/)?.[0]
 return (pmc?link('https://pmc.ncbi.nlm.nih.gov/articles/'+pmc+'/','PMC 全文')+' ':'')+link(x.pdf,'PDF')
}
function supplementalLinks(x,expanded=false){
 const entry=x.si
 if(!entry)return ''
 const files=Array.isArray(entry.files)?entry.files:[]
 if(!expanded && files.length===1)return ' '+link(files[0].url,'SI 附件')
 if(!expanded)return ' '+(files.length>1?button('SI（'+files.length+' 个附件）','detail('+results.indexOf(x)+')'):link(entry.page,'SI 官方入口'))
 const direct=files.map((f,i)=>'<li>'+link(f.url,f.name||'补充附件 '+(i+1))+'</li>').join('')
 return '<section aria-label="补充材料"><h4>补充材料（SI）</h4>'+(direct?'<ul>'+direct+'</ul>':'')+link(entry.page,'官方补充材料入口')+'</section>'
}
function popup(html){$('body').innerHTML=html;if(!$('modal').open)$('modal').showModal()}
function identity(x,p){
 const [unit,label,en,aff,aid,orcid]=p
 let short=label.split(' ·')[0],parts=en.split(' '),last=norm(parts.at(-1)),first=norm(parts[0]),known=checks[en+'|'+x.doi]
 for(let [i,name] of names(x).entries()){
 let n=(x.normalNames??=names(x).map(norm))[i],a=x.ids?.[i]||[],ev=x.evidence?.[i]||[],id=(aid&&a[0]===aid)||(orcid&&[ev[1],a[1]].some(z=>z&&z.endsWith(orcid)))
 let full=[norm(short),norm(en),first+last,last+first].includes(n)||n.startsWith(first)&&n.endsWith(last)&&n.length<=first.length+last.length+2
 if(!id&&!full&&![last+first[0],first[0]+last].includes(n))continue
 return {i,status:known||(id?'标识匹配':full&&ev[0]?'单位匹配':'待核'),ids:[...a,ev[1]].filter(Boolean).join(' · ')}
 }}
const groups=[
 ['北大夏定国-李彪组','夏定国','李彪'],
 ['厦大谢清水-彭栋梁','谢清水','彭栋梁'],
 ['宁波材料所邱报-刘兆平','邱报','刘兆平'],
 ['厦大乔羽-孙世刚','乔羽','孙世刚']]
function combine(list){
 for(let [key,...members] of groups){
  let pair=members.map(n=>list.find(p=>p[1]===n))
  if(!pair.every(Boolean))continue
  if(!(key in follow))follow[key]=pair.some(p=>follow[p[2]])
  list=list.filter(p=>!pair.includes(p))
  let team=['',key,key,''];team.team=pair;list.push(team)
 }
 return list
}
function matchTeam(x,p){
 const hits=p.team.map(m=>({name:m[1],a:identity(x,m)})).filter(h=>h.a)
 if(!hits.length)return
 const active=hits.filter(h=>h.a.status!=='排除')
 const show=active.length?active:hits
 const status=checks[p[2]+'|'+x.doi]||['已核','标识匹配','单位匹配','待核','排除'].find(s=>show.some(h=>h.a.status===s))
 return {i:show[0].a.i,status,ids:show.map(h=>h.a.ids).filter(Boolean).join(' · '),positions:show.map(h=>h.name+' 第 '+(h.a.i+1)+' 位').join('、'),both:active.length===2}
}
function index(){
 for(let x of rows){x.matches={};for(let p of P){let a=p.team?matchTeam(x,p):identity(x,p);if(a){x.matches[p[2]]=a;if(!x.indexed)x.key+=norm(p.team?p.team.filter(m=>identity(x,m)).map(m=>m[1]).join(' '):p[1])}}x.indexed=true}
}
function change(m){if(m===4)return;if(m===5||location.hash==='#classics')history.replaceState(null,'',location.pathname+(m===5?'#classics':''));mode=m;oxy=0;selected='';co='';state='';oa=false;$('q').value=appliedQuery='';limit=12;render();scrollTo(0,0)}
function choose(i){co='';selected=mode===0&&selected===items[i][0]?'':items[i][0];limit=12;render()}
function mark(i){let d=results[i].doi;fav[d]=!fav[d];save('fav',fav);render()}
function watch(){follow[selected]=!follow[selected];save('follow',follow);render()}
function review(i,s){checks[selected+'|'+results[i].doi]=['待核','已核','排除'][s];save('checks',checks);index();render()}
function samePerson(list,n){
 const key=norm(n)
 return list.find(p=>(p.team&&samePerson(p.team,n))||[p[1],p[1].split(' ·')[0],p[2],p[2].split(' ').reverse().join(' ')].some(v=>norm(v)===key))
}
function mergePeople(base){
 const list=base.map(p=>[p[0],p[1].split(' ·')[0],...p.slice(2)])
 for(const p of Object.values(custom)){
  const old=p[2],hit=samePerson(list,old)
  if(!hit){list.push(p);continue}
  const name=hit[2]
  if(name===old)continue
  if(follow[old])follow[name]=true
  delete follow[old]
  for(const k of Object.keys(checks))if(k.startsWith(old+'|')){
   checks[name+k.slice(old.length)]??=checks[k];delete checks[k]
  }
 }
 save('follow',follow);save('checks',checks)
 return list
}
function addPerson(){
 const n=prompt('输入作者中文名或完整英文署名')?.trim()
 if(!n||!norm(n))return
 const existing=samePerson(P,n)
 if(!existing){custom[n]=['自选',n,n,''];save('custom',custom);P.push(custom[n]);index()}
 selected=existing?existing[2]:n;follow[selected]=true;save('follow',follow)
 co=state='';oa=false;$('q').value=appliedQuery='';limit=12;render()
}
function peers(x){return P.filter(p=>p[2]!==selected&&x.matches[p[2]]&&x.matches[p[2]].status!=='排除').map(p=>p[1]).join('、')}
let items=[],oxy=0,activeTopic='',appliedQuery=''
const paperYear=x=>Number(String(x.date??'').match(/^(\d{4})(?:-|$)/)?.[1]||String(x.year??'').match(/^\d{4}$/)?.[0]||0)
function initYearFilters(){
 const dated=rows.map(paperYear).filter(y=>y>0)
 const first=Math.min(2000,...dated),last=Math.max(2026,...dated)
 const options=Array.from({length:last-first+1},(_,i)=>'<option value="'+(last-i)+'">'+(last-i)+'</option>').join('')
 const onFilter=()=>{limit=12;render()}
 for(const id of ['year-from','year-to']){
  $(id).insertAdjacentHTML('beforeend',options)
  $(id).onchange=onFilter
 }
 $('clear-years').onclick=()=>setYearRange('','')
 $('search-form').onsubmit=e=>{e.preventDefault();appliedQuery=$('q').value.trim();onFilter()}
}
function setYearRange(from,to){
 $('year-from').value=from;$('year-to').value=to;limit=12;render()
}
function chooseTopic(topic){
 activeTopic=Object.hasOwn(LiteratureTopics.labels,topic)?topic:''
 selected='';limit=12;render()
}
function render(){
 let classic=mode===5,week=mode===0,archive=mode===1,person=mode===2,admin=false
 const from=archive?Number($('year-from').value):0,to=archive?Number($('year-to').value):0
 const reversed=!!(from&&to&&from>to)
 const terms=LiteratureTitle.plain(appliedQuery).split(/\s+/).map(norm).filter(Boolean)
 $('year-filters').hidden=!archive
 $('topic-filters').hidden=!archive
 $('year-error').hidden=!reversed
 $('year-error').textContent=reversed?'起始年份不能晚于结束年份。请选择有效的范围。':''
 for(const id of ['year-from','year-to']) $(id).setAttribute('aria-invalid',String(reversed))
 $('clear-years').disabled=!from&&!to
 $('export').disabled=reversed
 let today=new Date(Date.now()+28800000).toISOString().slice(0,10),start=new Date(Date.parse(today)-29*86400000).toISOString().slice(0,10)
 const recent=x=>/^\d{4}-\d{2}-\d{2}$/.test(x.date)&&x.date>=start&&x.date<=today&&W.includes(x.journal)
 $('stats').innerHTML=[['候选与精选',rows.length],['近 30 天',rows.filter(recent).length],['中文题名',rows.filter(x=>x.zh).length],['开放 PDF',rows.filter(x=>x.pdf).length],['研究人员及课题组',P.length]].map(([k,v])=>'<span><b>'+v+'</b>'+k+'</span>').join('')
 $('tabs').innerHTML=[0,1,5,2,3,4].map(i=>i===4&&!admin?'':button(modes[i],'change('+i+')',mode===i)).join('')
 let pool=rows.filter(x=>oxy===0||oxy===1&&(x.via?.includes('氧活性')||x.tags?.includes('氧活性')||x.key.includes('oxygenredox'))||oxy===2&&x.via?.includes('正文')||oxy===3&&x.via?.includes('待核')||oxy===4&&x.tags?.includes('扩展检索')).filter(x=>week?recent(x):mode===3?fav[x.doi]:classic?Object.hasOwn(classics,x.doi.toLowerCase()):true)
 if(archive) pool=pool.filter(x=>{
  if(reversed||!terms.every(t=>x.key.includes(t)))return false
  if(!from&&!to)return true
  const year=paperYear(x)
  return year>0&&(!from||year>=from)&&(!to||year<=to)
 })
 if(archive){
  const counts={mechanism:0,modification:0,electrolyte:0,unclassified:0}
  for(const entry of pool)counts[entry.topic]++
  const choices=[['','全部主题',pool.length],...Object.entries(LiteratureTopics.labels).map(([k,label])=>[k,label,counts[k]])]
  $('topic-filters').innerHTML='<small>研究主题</small>'+choices.map(([key,label,count])=>'<button type="button" class="'+(activeTopic===key?'on':'')+'" aria-pressed="'+(activeTopic===key)+'" onclick="chooseTopic(&quot;'+key+'&quot;)">'+E(label)+' · '+count+'</button>').join('')
  if(activeTopic)pool=pool.filter(x=>x.topic===activeTopic)
 }
 let match=x=>x.matches[selected]
 if(person){
 let counts=P.map(([unit,label,en])=>[en,(follow[en]?'★ ':'')+(unit?unit+' · ':'')+label,pool.filter(x=>x.matches[en]&&x.matches[en].status!=='排除').length])
 counts.sort((a,b)=>(!!follow[b[0]]-!!follow[a[0]])||b[2]-a[2]);if(!selected)selected=counts[0][0];items=counts
 }else{
 const matchingJournals=pool.filter(x=>(archive||terms.every(t=>x.key.includes(t)))&&(!oa||x.pdf))
 const counts=new Map()
 for(const x of matchingJournals)counts.set(x.journal,(counts.get(x.journal)||0)+1)
 const journalOrder=week?W:[...J,...[...counts.keys()].filter(j=>!J.includes(j)).sort()]
 const positive=journalOrder.filter(k=>counts.has(k)).map(k=>[k,k||'未知',counts.get(k)])
 if(selected&&!positive.some(([k])=>k===selected))selected=''
 items=week?positive:positive.length?[['','全部期刊',matchingJournals.length],...positive]:[]
 }
 const hasSide=items.length>0
 $('side').hidden=!hasSide
 $('layout').style.display=week||!hasSide?'block':''
 $('side').style.cssText=week?'position:static;max-height:none;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:0;background:none;border:none':''
 let max=Math.max(1,...items.slice(person||week?0:1).map(a=>a[2]))
 $('side').innerHTML=!hasSide?'':week?'<small>近 30 天有更新</small>'+items.map(([v,t,n],i)=>'<button style="width:auto;margin:0;border:1px solid #d5dfe3" class="'+(selected===v?'on':'')+'" onclick="choose('+i+')">'+E(t)+' · '+n+'</button>').join('')+(selected?button('清除筛选','selected=String();render()'):''):'<small>'+(person?'关注优先 · 按候选篇数推荐':'期刊分布 · '+(items.length-1)+' 项')+'</small>'+items.map(([v,t,n],i)=>'<button class="'+(selected===v?'on':'')+'" onclick="choose('+i+')"><b>'+n+'</b>'+E(t)+'<i style="width:'+Math.min(100,n*100/max)+'%"></i></button>').join('')
 const select=(k,options,v)=>'<select onchange="'+k+'=this.value;limit=12;render()">'+options.map(([a,b])=>'<option value="'+E(a)+'" '+(a===v?'selected':'')+'>'+E(b)+'</option>').join('')+'</select>'
 const actionTools=(person?button(follow[selected]?'已关注':'＋ 关注','watch()',follow[selected])+button('添加学者','addPerson()')+select('co',[['','共同署名不限'],...(groups.some(g=>g[0]===selected)?[['both','组内两人共同署名']]:[]),...P.filter(p=>p[2]!==selected).map(p=>[p[2],p[1]])],co)+select('state',[['','全部候选'],...['待核','标识匹配','单位匹配','已核','排除'].map(k=>[k,k])],state):'')
 $('tools').innerHTML=actionTools;$('tools').hidden=!actionTools
 let k=$('sort').value
 results=pool.filter(x=>(person?match(x)&&(state?match(x).status===state:match(x).status!=='排除')&&(!co||co==='both'&&match(x).both||x.matches[co]&&x.matches[co].status!=='排除'):!selected||x.journal===selected)&&(!oa||x.pdf)&&(archive||terms.every(t=>x.key.includes(t))))
 results.sort((a,b)=>a[k]==null?1:b[k]==null?-1:(asc?1:-1)*(k==='date'?a.date.localeCompare(b.date):a[k]-b[k]))
 $('info').textContent=(classic?'经典文献 · 站长选录 · ':week?start+' 至 '+today+'（北京时间） · 已配置 '+W.length+' 本 · ':person?selected+' · 单位及标识为匹配线索 · 已核 '+results.filter(x=>match(x).status==='已核').length+' 篇 · ':admin?'仅仓库所有者可在 GitHub 发布 · ': '按期刊浏览'+(activeTopic?' · '+LiteratureTopics.labels[activeTopic]:'')+(from||to?' · '+(from&&to?from+'–'+to:from?from+' 年起':to+' 年及以前'):'')+' · ') + results.length+' 条结果'
 $('list').innerHTML=results.slice(0,classic?results.length:limit).map((x,i)=>{
 let a=person&&match(x)
 return '<article><div class="row">'+(classic?'<b style="color:#976218">经典 '+String(classics[x.doi.toLowerCase()]).padStart(2,'0')+'</b>':'')+'<span class="tag">'+E(x.journal)+'</span><small>'+E(x.date)+' · 引用 '+(x.cites??'—')+' · 相关度 '+x.score+'</small>'+(x.via?'<span class="tag">'+E(x.via)+'</span>':'')+(archive?'<span class="tag topic-pill">'+E(LiteratureTopics.labels[x.topic])+'</span>':'')+(x.picked?'◆ 精选':'')+'</div><h3>'+LiteratureTitle.html(x.title)+'</h3>'+titleLine(x)+'<p>'+E(names(x).join(', '))+'</p>'+inlineAbstract(x)+(a?'<p>'+E(a.positions||('第 '+(a.i+1)+' / '+names(x).length+' 位'))+' · '+E(a.status)+' '+E(a.ids)+(peers(x)?' · 共同署名候选 '+E(peers(x)):'')+'</p>'+button('确认','review('+i+',1)')+button('排除','review('+i+',2)')+button('待核','review('+i+',0)'):'')+'<div class="row">'+button('题录与附件','detail('+i+')')+link('https://doi.org/'+x.doi,'原文')+pdfLinks(x)+supplementalLinks(x)+button(fav[x.doi]?'★ 已收藏':'☆ 收藏','mark('+i+')',fav[x.doi])+'</div></article>'}).join('')+(!classic&&results.length>limit?button('加载更多','limit+=12;render()'):results.length?'':reversed?'<div class="panel">请先调整年份范围。</div>':'<div class="panel">暂无匹配论文。可放宽筛选条件后再试。</div>')
}
let active
function plain(s){return String(s||'').replace(/<[^>]*>/g,'')}
async function cross(d){return (await get('https://api.crossref.org/works/'+U(d))).message}
function doiKey(d){return String(d||'').toLowerCase().replace(/^https?:\/\/doi\.org\//,'').trim()}
function usableAbstract(s,doi){
 const summary=String(s||'').trim()
 if(summary.length<75||summary.split(/\s+/).length<10)return ''
 // Some RSC feeds supply one-line graphical TOC captions rather than abstracts.
 if(doi.startsWith('10.1039/')&&(summary.length<425||/^(graphical abstract|table of contents|toc graphic)\b/i.test(summary)))return ''
 return summary
}
function translatedAbstract(x){
 const zh=x.zhAbstract||x.mtAbs
 if(!zh)return ''
 const t=x.abstractTranslation
 return '<p>'+E(zh)+'</p>'+(t?'<small>'+E(t.method)+' · '+link(t.url,'来源')+' '+link(t.license?.replace(/^http:/,'https:'),'许可')+'</small>':x.mtAbs?'<small>浏览器机译，待人工核对</small>':'')
}
function abstractHeading(x){
 return !x.zhAbstract&&!x.mtAbs&&x.zhHighlights?'中文要点':'中文摘要'
}
function abstractContent(x){
 return translatedAbstract(x)||(x.zhHighlights?'<p>'+E(x.zhHighlights)+'</p><small>'+(x.highlightsBasis==='publisher'?'据论文与出版方说明整理':'归纳自原摘要')+' · 非完整译文 · '+link(x.highlightsSource,'来源')+'</small>':pendingAbstract(x))
}
function inlineAbstract(x){
 const ready=x.zhAbstract||x.mtAbs||x.zhHighlights
 return '<div class="card-abstract'+(ready?'':' is-pending')+'"><h4>'+abstractHeading(x)+'</h4>'+abstractContent(x)+'</div>'
}
function pendingAbstract(x){
 return '<p>'+((x.abstractFound||x.abstractPrivate)?'中文内容待补充。':x.abstractChecked?'暂未找到可核实的原摘要。':'中文内容待核实。')+'</p>'
}
async function sourceAbstract(x){
 const doi=doiKey(x.doi)
 let s=usableAbstract(x.abstract,doi)
 if(!s)try{const r=(await get('https://www.ebi.ac.uk/europepmc/webservices/rest/search?resultType=core&format=json&query='+U('DOI:"'+x.doi+'"'))).resultList.result.find(y=>doiKey(y.doi)===doi&&y.abstractText);s=usableAbstract(plain(r?.abstractText),doi)}catch{}
 if(!s)try{const r=await cross(x.doi);if(doiKey(r.DOI)===doi)s=usableAbstract(plain(r.abstract).replace(/^\s*Abstract\s*/i,''),doi)}catch{}
 if(!s)try{const r=await get('https://api.openalex.org/works/https://doi.org/'+x.doi);if(doiKey(r.doi)===doi){const inv=r.abstract_inverted_index||{};s=usableAbstract(Object.entries(inv).flatMap(([w,pos])=>pos.map(i=>[i,w])).sort((a,b)=>a[0]-b[0]).map(a=>a[1]).join(' '),doi)}}catch{}
 return s
}
async function detail(i){
 let x=active=results[i]
 popup('<h3>'+LiteratureTitle.html(x.title)+'</h3>'+titleLine(x)+'<p>'+E(names(x).join(', '))+'</p>'+link('https://doi.org/'+x.doi,x.doi)+' · '+E(x.source)+' · '+E(x.date)+' · '+E(x.journal)+' · 引用 '+(x.cites??'—')+' '+pdfLinks(x)+'<p>'+E(x.note)+' '+link(x.ref,'机构报道')+'</p><p>'+E(x.via)+' '+E(x.tags)+'</p>'+supplementalLinks(x,true)+'<h4>'+abstractHeading(x)+'</h4><div id="abs" aria-live="polite">'+abstractContent(x)+'</div>')
 if(x.zhAbstract||x.mtAbs||x.zhHighlights||(x.abstractChecked&&!x.abstractFound)||typeof Translator==='undefined')return
 const options={sourceLanguage:'en',targetLanguage:'zh'}
 let translator
 try{
  // Use only an already installed model; no English text is rendered or saved.
  if(await Translator.availability(options)!=='available'||active!==x)return
  translator=await Translator.create(options)
  const original=await sourceAbstract(x)
  if(!original||active!==x||!$('abs'))return
  $('abs').textContent='正在生成中文摘要…'
  const translated=await translator.translate(original)
  if(active!==x||!$('abs'))return
  if(!translated||translated===original||(translated.match(/[\u4e00-\u9fff]/g)||[]).length<20){$('abs').innerHTML=pendingAbstract(x);return}
  x.mtAbs=translated
  x.key+=norm(translated)
  $('abs').innerHTML=translatedAbstract(x)
 }catch{if(active===x&&$('abs'))$('abs').innerHTML=pendingAbstract(x)}finally{translator?.destroy()}
}
const fields={doi:'DOI',title:'英文题名',zh:'中文题名',authors:'完整作者（英文逗号分隔）',journal:'期刊',date:'发表日期 YYYY-MM-DD',pdf:'开放 PDF（HTTPS）',tags:'关键词',zhAbstract:'中文摘要',zhHighlights:'中文要点（非完整译文）',note:'公开导读'}
$('export').onclick=()=>{
 let quote=s=>'"'+String(s??'').replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"'
 let cols=[...Object.keys(fields),'zhSource','cites','score','source','position','verification']
 let csv=[cols,...results.map(x=>cols.map(k=>k==='position'?(x.matches[selected]?.positions||x.matches[selected]?.i+1||''):k==='verification'?x.matches[selected]?.status:k==='title'||k==='zh'?LiteratureTitle.plain(x[k]):k==='zhAbstract'?(x.zhAbstract||(x.mtAbs?'（浏览器机译，待人工核对）'+x.mtAbs:'')):x[k]))].map(a=>a.map(quote).join(',')).join('\r\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));a.download='Li-Rich.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function loadOxygen(){
 const files=['flags.json',...Array.from({length:7},(_,i)=>'extra'+i+'.json'),...Array.from({length:12},(_,i)=>'archive'+i+'.json'),'archive12.json?v=electrolyte1']
 return Promise.all(files.map(async (p,i)=>{try{return await get(p)}catch{try{return await get(p+(p.includes('?')?'&':'?')+'retry=1')}catch{missing=true;return i?[]:{}}}}))
}
let missing=false
async function init(){
 let [config,manual,updates,status,baseTitles,scopeTitles,electrolyteTopics,supplements,abstractTranslations,abstractState,abstractHighlights,...parts]=await Promise.all([get('config.json'),data('papers.json'),data('updates.json'),data('status.json'),data('titles.json').catch(()=>null),get('titles-expanded.json?v=electrolyte1').catch(()=>null),get('electrolyte-topics.json?v=electrolyte1').catch(()=>({})),get('supplements.json?v=si2').catch(()=>({})),get('abstracts-zh.json?v=cn366').catch(()=>({})),get('abstracts-status.json?v=cn366').catch(()=>({})),get('abstracts-highlights.json?v=cn366').catch(()=>({})),...Array.from({length:9},(_,i)=>get('part'+i+'.json'))])
 const translated=baseTitles||scopeTitles?Object.assign(Object.create(null),baseTitles,scopeTitles):null
 J=config.journals;W=config.weekly;P=combine(mergePeople(config.people));curated=manual
 let [flags,...additions]=await loadOxygen();parts.push(...additions);let map=new Map(),titles=new Set()
 for(let x of [...updates,...parts.flat()]){
 if(flags[x.doi]){x.via='氧活性 · 题录命中';x.tags=(x.tags||'')+' 富锂 氧活性 '+flags[x.doi]}let t=norm(x.title);if(map.has(x.doi)||titles.has(t))continue
 map.set(x.doi,x);titles.add(t)}
 for(let x of manual)map.set(x.doi,{score:20,source:'精选',...map.get(x.doi),...x,picked:true})
 rows=[...map.values()]
 const foundAbstracts=new Set(abstractState.found),unverifiedAbstracts=new Set(abstractState.unverified),privateAbstracts=new Set(abstractState.privateReady)
 for(let x of rows){const doi=doiKey(x.doi);x.abstractFound=foundAbstracts.has(doi)||Boolean(x.zhAbstract);x.abstractChecked=x.abstractFound||unverifiedAbstracts.has(doi);x.abstractPrivate=privateAbstracts.has(doi);if(Object.hasOwn(abstractHighlights,doi)){const h=abstractHighlights[doi];if(typeof h?.text==='string'&&h.text.trim()){x.zhHighlights=h.text;x.highlightsSource=h.url;x.highlightsBasis=h.basis}}if(Object.hasOwn(supplements,doi))x.si=supplements[doi];if(Object.hasOwn(abstractTranslations,doi)){const tr=abstractTranslations[doi];if(!x.zhAbstract&&tr.zhAbstract){x.zhAbstract=tr.zhAbstract;x.abstractTranslation=tr}}let electrolyte=electrolyteTopics[x.doi?.toLowerCase()];if(electrolyte)x.tags=[x.tags,'富锂电解液',electrolyte,'electrolyte'].filter(Boolean).join(' ');let translation=translated?.[x.doi?.toLowerCase()];if(!x.zh&&Object.hasOwn(translated??{},x.doi?.toLowerCase())&&typeof translation==='string'){x.zh=translation;x.zhSource=aiLabel}x.date=x.date||String(x.year||'');x.journal=J.find(j=>norm(j)===norm(x.journal))||x.journal||'其他';x.topic=LiteratureTopics.classify(x);x.key=norm([LiteratureTitle.plain(x.title),LiteratureTitle.plain(x.zh),x.authors,x.journal,x.doi,x.tags,x.via,x.note,x.zhAbstract,x.zhHighlights,LiteratureTopics.labels[x.topic]].join(' '))}
 index();if(missing)$('stats').before(Object.assign(document.createElement('p'),{textContent:'部分氧活性索引未加载，请刷新重试。'}));$('status').textContent='最近索引 '+status.date+' · '+status.sources.join(' / ')+' · 每日追踪 '+J.length+' 本期刊及扩展来源'+(translated===null?' · 中文题名索引暂未载入':'')
 initYearFilters()
 const params=new URLSearchParams(location.search);const requestedTopic=params.get('topic');if(Object.hasOwn(LiteratureTopics.labels,requestedTopic))activeTopic=requestedTopic;
 mode=params.has('q')||params.has('topic')||params.get('scope')==='all'||['#oxygen','#body'].includes(location.hash)?1:0;
 $('q').value=params.get('q')||'';appliedQuery=$('q').value.trim();$('sort').onchange=render;$('dir').onclick=()=>{asc=!asc;$('dir').textContent=asc?'升序 ↑':'降序 ↓';render()};if(location.hash==='#classics')change(5);else if(location.hash==='#oxygen'){oxy=1;render()}else if(location.hash==='#body'){oxy=2;render()}else if(['#month','#week'].includes(location.hash))change(0);else if(location.hash==='#authors')change(2);else render()
}
let W
init().catch(e=>{$('list').textContent='索引读取失败，请刷新重试。'+e;console.error(e)})
