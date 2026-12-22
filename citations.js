/* Reference export from DOI-matched bibliographic metadata. No abstract text is required. */
const LiteratureCitations = (() => {
 const clean=v=>String(v??'').replace(/[\r\n\t]+/g,' ').replace(/\s+/g,' ').trim()
 const esc=v=>clean(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
 const normalizeMarkup=v=>String(v??'')
  .replace(/<\/?(?:jats:)?(?:italic|bold|sub|sup)(?:\s[^>]*)?>/gi,m=>m.replace(/jats:/i,'').replace(/italic/i,'i').replace(/bold/i,'b').replace(/\s[^>]*>/,'>'))
  .replace(/\s+(?=<(?:sub|sup)>)/gi,'')
  .replace(/(<\/(?:sub|sup)>)\s+(?=(?:[A-Z][a-z]?)\s*<(?:sub|sup)>|[-‐–−,.;:])/g,'$1')
 const titlePlain=v=>clean(LiteratureTitle.plain(normalizeMarkup(v))).replace(/<\/?[a-z][^>]*>/gi,'')
 const titleRich=v=>LiteratureTitle.html(normalizeMarkup(v).replace(/<(?!\/?(?:sub|sup|i|b|em|strong)\s*>)[^>]+>/gi,''))
 const canonical=v=>clean(v).replace(/^https?:\/\/(?:dx\.)?doi\.org\//i,'').toLowerCase()
 const arr=v=>Array.isArray(v)?v:[]
 const first=v=>arr(v)[0]||''
 const iso=d=>Array.isArray(d)&&d[0]?[d[0],...d.slice(1).map(n=>String(n).padStart(2,'0'))].join('-'):''
 const datePart=(m,k)=>first(m[k]?.['date-parts'])
 const safeUrl=d=>'https://doi.org/'+d
 const han=s=>/^[\p{Script=Han}\s·]+$/u.test(s)
 const abbrMap={
 'journal of the american chemical society':'J. Am. Chem. Soc.',
 'angewandte chemie international edition':'Angew. Chem. Int. Ed.',
 'nature communications':'Nat. Commun.','nature materials':'Nat. Mater.','nature energy':'Nat. Energy','nature chemistry':'Nat. Chem.','nature sustainability':'Nat. Sustain.','nature nanotechnology':'Nat. Nanotechnol.','nature reviews materials':'Nat. Rev. Mater.',
 'science advances':'Sci. Adv.','advanced materials':'Adv. Mater.','advanced energy materials':'Adv. Energy Mater.','advanced functional materials':'Adv. Funct. Mater.','advanced science':'Adv. Sci.','energy & environmental science':'Energy Environ. Sci.','energy storage materials':'Energy Storage Mater.','acs energy letters':'ACS Energy Lett.','nano letters':'Nano Lett.','nano energy':'Nano Energy','chemistry of materials':'Chem. Mater.','journal of materials chemistry a':'J. Mater. Chem. A','journal of power sources':'J. Power Sources','journal of the electrochemical society':'J. Electrochem. Soc.','electrochimica acta':'Electrochim. Acta','chemical engineering journal':'Chem. Eng. J.','journal of energy chemistry':'J. Energy Chem.','rare metals':'Rare Met.','small methods':'Small Methods','national science review':'Natl Sci. Rev.','journal of alloys and compounds':'J. Alloys Compd.','acs applied materials & interfaces':'ACS Appl. Mater. Interfaces','acs applied energy materials':'ACS Appl. Energy Mater.','chemical society reviews':'Chem. Soc. Rev.','chemical reviews':'Chem. Rev.','materials today energy':'Mater. Today Energy','materials horizons':'Mater. Horiz.','journal of materials science & technology':'J. Mater. Sci. Technol.','journal of solid state chemistry':'J. Solid State Chem.','journal of ceramic processing research':'J. Ceram. Process. Res.','journal of colloid and interface science':'J. Colloid Interface Sci.','chemical communications':'Chem. Commun.','journal of materials chemistry':'J. Mater. Chem.','journal of materials science':'J. Mater. Sci.','journal of applied electrochemistry':'J. Appl. Electrochem.','journal of the electrochemical society':'J. Electrochem. Soc.','journal of physical chemistry c':'J. Phys. Chem. C','the journal of physical chemistry c':'J. Phys. Chem. C','the journal of physical chemistry letters':'J. Phys. Chem. Lett.','science china materials':'Sci. China Mater.','materials research bulletin':'Mater. Res. Bull.','solid state ionics':'Solid State Ionics','journal of energy storage':'J. Energy Storage','materials chemistry and physics':'Mater. Chem. Phys.','materials letters':'Mater. Lett.','ceramics international':'Ceram. Int.','chemical physics letters':'Chem. Phys. Lett.','acs omega':'ACS Omega','acs nano':'ACS Nano','nano research':'Nano Res.','energy technology':'Energy Technol.','energy & environmental materials':'Energy Environ. Mater.','cell reports physical science':'Cell Rep. Phys. Sci.','microscopy and microanalysis':'Microsc. Microanal.'
 }
 const dates=m=>datePart(m,'published-print')||datePart(m,'published')||datePart(m,'issued')||datePart(m,'published-online')
 function fromCrossref(m){
  return {title:first(m.title),authors:arr(m.author),journal:first(m['container-title']),abbr:first(m['short-container-title']),volume:m.volume,issue:m.issue,pages:m.page,article:m['article-number'],date:dates(m),online:datePart(m,'published-online'),type:m.type,publisher:m.publisher,place:m['publisher-location'],source:'Crossref'}
 }
 function fromDataCite(m){
  const k=m.types?.resourceTypeGeneral||'',map={Dataset:'dataset',Text:'report',Dissertation:'dissertation',Preprint:'posted-content',JournalArticle:'journal-article',ConferencePaper:'proceedings-article',Report:'report'}
  return {title:m.titles?.[0]?.title,authors:arr(m.creators).map(a=>({family:a.familyName,given:a.givenName,name:a.nameType==='Organizational'?a.name:(!a.familyName?a.name:'')})),journal:m.container?.title,volume:m.container?.volume,issue:m.container?.issue,pages:[m.container?.firstPage,m.container?.lastPage].filter(Boolean).join('-'),date:m.publicationYear?[m.publicationYear]:[],type:map[k]||'other',publisher:m.publisher,source:'DataCite'}
 }
 function fromEpmc(m){
  const j=m.journalInfo||{},v=j.journal||{}
  return {title:m.title,authors:arr(m.authorList?.author).map(a=>({family:a.lastName,given:a.firstName||a.initials,name:a.collectiveName})),journal:v.title,abbr:v.isoabbreviation,volume:j.volume,issue:j.issue,pages:m.pageInfo,date:m.pubYear?[m.pubYear]:[],online:m.electronicPublicationDate?.split('-'),type:'journal-article',source:'Europe PMC'}
 }
 function splitName(n){
  const s=clean(n)
  if(!s)return null
  if(han(s))return {name:s}
  if(s.includes(',')){const [family,...given]=s.split(',');return {family:clean(family),given:clean(given.join(',')),estimated:true}}
  const p=s.split(' ');if(p.length===1)return {name:s,estimated:true}
  return {family:p.pop(),given:p.join(' '),estimated:true}
 }
 function normalizedAuthors(m,x){
  const a=arr(m.authors).map(a=>typeof a==='string'?splitName(a):a).filter(a=>a&&(a.family||a.name||a.given))
  if(a.length)return a.map(a=>({family:clean(a.family),given:clean(a.given),name:clean(a.name),suffix:clean(a.suffix),estimated:!!a.estimated}))
  const local=Array.isArray(x.authors)?x.authors:clean(x.authors).split(/[,;；]/)
  return local.map(splitName).filter(Boolean)
 }
 function normalize(x,m={}){
  const doi=canonical(x.doi),type=clean(m.type||x.type)||(/10\.2139\/ssrn\.|10\.48550\/arxiv\.|10\.26434\/chemrxiv\./i.test(doi)?'posted-content':/10\.25740\//.test(doi)?'dissertation':/10\.5281\/zenodo|10\.6084\/m9\.figshare|10\.17632\//i.test(doi)?'dataset':'journal-article')
  const journal=clean(m.journal||x.journal),date=iso(m.date)||clean(x.date||x.year),year=date.match(/^\d{4}/)?.[0]||'',online=iso(m.online)||date
  const abbr=abbrMap[journal.toLowerCase()]||clean(m.abbr)||journal
  return {doi,title:titlePlain(m.title||x.title),titleMarkup:m.title||x.title,authors:normalizedAuthors(m,x),journal,abbr,abbrVerified:!!(abbrMap[journal.toLowerCase()]||(m.abbr&&clean(m.abbr).toLowerCase()!==journal.toLowerCase())||!journal||!journal.includes(' ')),date,year,online,volume:clean(m.volume||x.volume),issue:clean(m.issue||x.issue),pages:clean(m.pages||x.pages||x.page),article:clean(m.article||x.articleNumber),publisher:clean(m.publisher||x.publisher),place:clean(m.place),type,source:m.source||'网站现有题录',sourceUrl:m.sourceUrl||'',verified:!!m.source,url:doi?safeUrl(doi):'',accessed:new Date(Date.now()+28800000).toISOString().slice(0,10)}
 }
 function initials(g,dots){
  return clean(g).split(/\s+/).filter(Boolean).map(part=>part.split('-').map(piece=>{
   const letters=piece.replace(/\./g,'')
   if(!letters)return ''
   if(/^[A-Z]{2,4}$/.test(letters)&&piece.includes('.')===false)return [...letters].map(c=>dots?c+'.':c).join(dots?' ':' ')
   const chars=piece.match(/\p{L}/gu)||[]
   return chars.length?chars[0].toUpperCase()+(dots?'.':''):''
  }).filter(Boolean).join('-')).join(' ')
 }
 const full=a=>a.name&&!a.family?a.name+(han(a.name)?'':','):a.family?[a.family,[a.given,a.suffix].filter(Boolean).join(' ')].filter(Boolean).join(', '):a.given
 function natureName(a){if(a.name&&!a.family)return a.name;if(han(a.family+a.given))return a.family+a.given;return [a.family,initials(a.given,true)].filter(Boolean).join(', ')+(a.suffix?' '+a.suffix:'')}
 function gbName(a,old){if(a.name&&!a.family)return a.name;if(han(a.family+a.given))return a.family+a.given;return [old?a.family.toUpperCase():a.family,initials(a.given,false)].filter(Boolean).join(' ')+(a.suffix?' '+a.suffix:'')}
 function natureNames(a){const n=a.map(natureName).filter(Boolean);if(n.length>5)return n[0]+' et al.';if(n.length===2)return n.join(' & ');return n.length>2?n.slice(0,-1).join(', ')+' & '+n.at(-1):n.join('')}
 function gbNames(a,old,zh){const n=a.map(v=>gbName(v,old)).filter(Boolean);return n.slice(0,3).join(', ')+(n.length>3?(zh?', 等':', et al.'):'')}
 const typeInfo=t=>({'journal-article':['JOUR','Journal Article','J'],'posted-content':['UNPB','Unpublished Work','PP'],'dataset':['DATA','Dataset','DS'],'dissertation':['THES','Thesis','D'],'proceedings-article':['CPAPER','Conference Paper','C'],'proceedings':['CONF','Conference Proceeding','C'],'book':['BOOK','Book','M'],'book-chapter':['CHAP','Book Section','M'],'report':['RPRT','Report','R'],'standard':['STAND','Standard','S'],'other':['GEN','Generic','Z']}[t]||['GEN','Generic','Z'])
 const refPage=m=>m.pages||m.article
 const period=s=>s?/[.!?。！？]$/.test(s)?s:s+'.':''
 const startCap=s=>s.replace(/^([a-z])/,c=>c.toUpperCase())
 const richTitle=m=>titleRich(m.titleMarkup).replace(/^(?:(<[^>]+>)*)([a-z])/,(_,tag,c)=>(tag||'')+c.toUpperCase())
 function nature(m,number=1){
  const a=natureNames(m.authors),title=period(startCap(m.title)),p=refPage(m).replace(/(?<=\w)[-–](?=\w)/g,'–'),year=m.year?' ('+m.year+').':'.'
  const t=typeInfo(m.type)[2],jr=m.abbr||m.journal
  let end='',htmlEnd=''
  if(t==='PP'){end='Preprint at '+m.url+year;htmlEnd=esc(end)}
  else if(t==='DS'){end=[m.publisher||m.journal,m.url].filter(Boolean).join(' ')+year;htmlEnd=esc(end)}
  else if(t==='D'){end=['Thesis',m.publisher||m.journal,m.url].filter(Boolean).join(', ')+year;htmlEnd=esc(end)}
  else if(jr&&(m.volume||(m.issue&&p))){
   end=jr+(m.volume?' '+m.volume:'')+(p?(m.volume?', ':' ')+p:'')+year
   htmlEnd='<i>'+esc(jr)+'</i>'+(m.volume?' <b>'+esc(m.volume)+'</b>':'')+(p?(m.volume?', ':' ')+esc(p):'')+' '+esc(year)
  }else if(jr){end=jr+(p?' '+p:'')+(m.url?' '+m.url:'')+year;htmlEnd='<i>'+esc(jr)+'</i>'+' '+esc((p?p+' ':'')+(m.url?m.url:'')+year)}
  else{end=[m.publisher,m.url].filter(Boolean).join(', ')+year;htmlEnd=esc(end)}
  const prefix=number+'. '+(a?period(a)+' ':'')
  return {text:prefix+title+' '+end,html:esc(prefix)+' '+richTitle(m)+(!/[.!?。！？]$/.test(m.title)?'.':'')+' '+htmlEnd}
 }
 function gb(m,number=1,old=false){
  const t=typeInfo(m.type)[2],online=t==='PP'||t==='DS'||t==='D'||!(m.volume||m.issue),code=old&&t==='PP'?'EB':t,tag='['+code+(online?'/OL':'')+']'
  const a=gbNames(m.authors,old,han(m.title.replace(/[^\p{Script=Han}]/gu,''))&&!/[a-zA-Z]/.test(m.title)),prefix='['+number+'] '+(a?period(a)+' ':'')
  let tail=''
  if(t==='PP'||t==='DS'){tail=[m.journal||m.publisher,m.date?'('+m.date+')':'','['+m.accessed+']'].filter(Boolean).join(' ')+(m.url?'. '+m.url:'')}
  else if(t==='D'){tail=[m.place,m.publisher||m.journal].filter(Boolean).join(': ')+(m.year?', '+m.year:'')+(m.url?'. '+m.url:'')}
  else if(t==='J'||(m.journal&&t==='C')){
   const date=(online&&(m.online||m.date))||m.year
   tail=m.journal+(date?', '+date:'')+(m.volume?', '+m.volume:'')+(m.issue?'('+m.issue+')':'')+(refPage(m)?': '+refPage(m):'')
   if(online&&m.url)tail+='. '+m.url
   else if(m.doi)tail+='. DOI:'+m.doi
  }else{tail=[m.place,m.publisher||m.journal].filter(Boolean).join(': ')+(m.year?', '+m.year:'')+(m.url?'. '+m.url:'')}
  const title=m.title.replace(/\.$/,'')
  return {text:prefix+title+tag+'. '+period(tail),html:esc(prefix)+' '+titleRich(m.titleMarkup).replace(/\.$/,'')+esc(tag+'. '+period(tail))}
 }
 function ris(m){
  const t=typeInfo(m.type)[0],p=refPage(m),range=p.match(/^(.+?)\s*[-–—]\s*(.+)$/),lines=[]
  const add=(k,v)=>{v=clean(v);if(v)lines.push(k+'  - '+v)}
  add('TY',t);m.authors.forEach(a=>add('AU',full(a)));add('TI',m.title);add(t==='JOUR'?'JO':'T2',m.journal);add('J2',m.abbr!==m.journal?m.abbr:'');add('PY',m.year);add('DA',m.date?.replace(/-/g,'/'));add('VL',m.volume);add('IS',m.issue);add('SP',range?range[1]:p);add('EP',range?range[2]:'');add('PB',m.publisher);add('CY',m.place);add('DO',m.doi);add('UR',m.url);lines.push('ER  - ','');return lines.join('\r\n')+'\r\n'
 }
 function enw(m){
  const t=typeInfo(m.type)[1],lines=[]
  const add=(k,v)=>{v=clean(v);if(v)lines.push('%'+k+' '+v)}
  add('0',t);m.authors.forEach(a=>add('A',full(a)));add('T',m.title);add(t==='Journal Article'?'J':'B',m.journal);add('O',m.abbr!==m.journal?m.abbr:'');add('D',m.year);add('V',m.volume);add('N',m.issue);add('P',refPage(m));add('I',m.publisher);add('C',m.place);add('R',m.doi);add('U',m.url);return lines.join('\r\n')+'\r\n\r\n'
 }
 let serial=0
 const shardPromises=new Map()
 const shard=d=>[...d].reduce((n,c)=>(n+c.codePointAt(0))%8,0)
 const memo=new Map()
 async function lookup(x){
  const d=canonical(x.doi);if(!d)return normalize(x)
  if(memo.has(d))return memo.get(d)
  const key=shard(d)
  if(!shardPromises.has(key))shardPromises.set(key,data('citation-meta-'+key+'.json').catch(()=>{shardPromises.delete(key);return {}}))
  const cache=await shardPromises.get(key)
  if(cache[d]){const n=normalize(x,cache[d]);memo.set(d,n);return n}
  try{const m=await cross(d);if(canonical(m.DOI)===d){const n=normalize(x,fromCrossref(m));memo.set(d,n);return n}}catch{}
  try{const m=(await get('https://api.datacite.org/dois/'+encodeURIComponent(d))).data.attributes;if(canonical(m.doi)===d){const n=normalize(x,fromDataCite(m));memo.set(d,n);return n}}catch{}
  try{const q='https://www.ebi.ac.uk/europepmc/webservices/rest/search?resultType=core&format=json&query='+encodeURIComponent('DOI:"'+d+'"');const m=(await get(q)).resultList.result.find(a=>canonical(a.doi)===d);if(m){const n=normalize(x,fromEpmc(m));memo.set(d,n);return n}}catch{}
  return normalize(x)
 }
 function download(text,ext,m){
  const filename=(m.doi||'reference').replace(/[^a-z0-9._-]+/ig,'_')+'.'+ext
  const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
 }
 async function copyReference(value,box){
  try{
   if(value.html&&navigator.clipboard?.write&&typeof ClipboardItem!=='undefined'){
    await navigator.clipboard.write([new ClipboardItem({'text/plain':new Blob([value.text],{type:'text/plain'}),'text/html':new Blob(['<html><body>'+value.html+'</body></html>'],{type:'text/html'})})]);return true
   }
   if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value.text);return true}
  }catch{}
  const range=document.createRange();range.selectNodeContents(box);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)
  try{if(document.execCommand('copy')){sel.removeAllRanges();return true}}catch{}
  return false
 }
 async function open(x){
  const n=++serial,d=document.getElementById('citation-dialog'),box=document.getElementById('citation-content')
  box.innerHTML='<h3>引用文献</h3><p>正在按 DOI 获取题录信息…</p>'
  if(!d.open)d.showModal()
  const m=await lookup(x)
  if(n!==serial||!d.open)return
  const warn=[]
  if(!m.verified)warn.push('未能获取登记机构题录，仅使用网站已有字段；请核对作者、卷期和页码。')
  if(m.verified&&m.type==='journal-article'&&!(m.volume||m.issue))warn.push('当前题录未提供卷期，按在线文献格式处理。')
  if(m.authors.some(a=>a.estimated))warn.push('作者姓名拆分为初步推断，请核对。')
  if(!m.abbrVerified&&m.type==='journal-article')warn.push('未核实期刊缩写，Nature 暂用完整刊名。')
  box.innerHTML='<h3 id="citation-title">引用文献</h3><p class="citation-paper">'+titleRich(m.titleMarkup)+'</p><div class="citation-meta"><span>'+esc(m.journal||m.publisher)+'</span><span>'+esc(m.year)+'</span><small>'+esc(m.source)+'</small></div>'+
   (warn.length?'<p class="citation-warning">'+warn.map(esc).join(' ')+'</p>':'')+
   '<div class="citation-downloads"><button type="button" id="cite-ris">下载 RIS (.ris)</button><button type="button" id="cite-enw">下载 EndNote (.enw)</button></div>'+
   '<div class="citation-controls"><label for="cite-number">引用序号</label><input id="cite-number" type="number" min="1" max="99999" value="1"><button type="button" id="cite-txt">下载全部引文 TXT</button></div>'+
   '<div class="citation-formats">'+
   [['nature','Nature'],['gb2025','GB/T 7714—2025（现行国标）'],['gb2015','GB/T 7714—2015（旧版国标）']].map(([key,label])=>'<section class="citation-format" aria-labelledby="cite-label-'+key+'"><div class="citation-format-head"><h4 id="cite-label-'+key+'">'+label+'</h4><span class="citation-copy-status" id="cite-status-'+key+'" role="status" aria-live="polite"></span><button type="button" class="citation-copy" id="cite-copy-'+key+'" aria-label="复制 '+label+'">复制</button></div><div id="cite-preview-'+key+'" class="citation-preview" tabindex="0"></div></section>').join('')+'</div>'+
   '<small class="citation-note">序号按正文引用顺序修改。毕业论文以学校模板为准；EndNote 导入选 EndNote Import，RIS 可用 Reference Manager (RIS)。</small>'
  const el=id=>document.getElementById(id)
  const keys=['nature','gb2025','gb2015']
  let values={}
  const update=()=>{const num=Math.max(1,Math.min(99999,Math.floor(Number(el('cite-number').value)||1)));values={nature:nature(m,num),gb2025:gb(m,num,false),gb2015:gb(m,num,true)};for(const key of keys){el('cite-preview-'+key).innerHTML=values[key].html;el('cite-status-'+key).textContent=''}}
  el('cite-number').oninput=update;el('cite-ris').onclick=()=>download(ris(m),'ris',m);el('cite-enw').onclick=()=>download(enw(m),'enw',m);el('cite-txt').onclick=()=>download('Nature\r\n'+values.nature.text+'\r\n\r\nGB/T 7714-2025\r\n'+values.gb2025.text+'\r\n\r\nGB/T 7714-2015\r\n'+values.gb2015.text+'\r\n','txt',m)
  for(const key of keys)el('cite-copy-'+key).onclick=async()=>{el('cite-status-'+key).textContent=(await copyReference(values[key],el('cite-preview-'+key)))?'已复制':'已选中，请手动复制'}
  update()
 }
 return {open,normalize,fromCrossref,fromDataCite,fromEpmc,nature,gb,ris,enw}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=LiteratureCitations
