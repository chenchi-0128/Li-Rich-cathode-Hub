/* Title-only rendering. Bibliographic values are text, never arbitrary HTML. */
const LiteratureTitle = (() => {
 const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
 const entities={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',thinsp:' ',ensp:' ',emsp:' ',
  ndash:'–',mdash:'—',minus:'−',plusmn:'±',times:'×',middot:'·',bull:'•',deg:'°',prime:'′',Prime:'″',
  le:'≤',ge:'≥',ne:'≠',asymp:'≈',alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',lambda:'λ',
  mu:'μ',micro:'µ',pi:'π',theta:'θ',omega:'ω',Omega:'Ω',sigma:'σ',Sigma:'Σ',rarr:'→',harr:'↔',
  lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…',sol:'/'}
 function decode(input){
  let s=String(input??'')
  for(let i=0;i<2;i++){
   const next=s.replace(/&(#x[\dA-Fa-f]+|#[0-9]+|[A-Za-z][A-Za-z0-9]+);/g,(m,k)=>{
    if(k[0]!=='#')return Object.hasOwn(entities,k)?entities[k]:m
    const n=/^#x/i.test(k)?parseInt(k.slice(2),16):Number(k.slice(1))
    return n>0&&n<=0x10ffff&&!(n>=0xd800&&n<=0xdfff)?String.fromCodePoint(n):m
   })
   if(next===s)break
   s=next
  }
  return s
 }
 const commands={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',lambda:'λ',mu:'μ',pi:'π',theta:'θ',omega:'ω',times:'×',cdot:'·',pm:'±',leq:'≤',geq:'≥',rightarrow:'→',leftrightarrow:'↔'}
 function math(s){
  // This is a limited conversion for scientific title fields, not a LaTeX interpreter.
  return s.replace(/\$\$([^$\r\n]{1,250})\$\$|\$([^$\r\n]{1,250})\$/g,(m,a,b)=>{
   const raw=(a??b).trim()
   if(!/[\\_^]/.test(raw))return m
   let x=raw.replace(/\\(?:textrm|mathrm|text|mathbf|mathit|ce)\{([^{}]*)\}/g,'$1').replace(/\\([A-Za-z]+)\b/g,(z,k)=>Object.hasOwn(commands,k)?commands[k]:z)
   x=x.replace(/([_^])(?:\{([^{}<>]+)\}|([0-9+−\-xδ]))/g,(_,k,br,t)=>{const tag=k==='_'?'sub':'sup';return '<'+tag+'>'+(br??t)+'</'+tag+'>'})
   return x
  })
 }
 const element='(?:Li|Na|Mg|Ca|Sr|Ba|Zn|Al|Ga|In|Si|Ge|Sn|Pb|Ti|Zr|Hf|Mn|Fe|Co|Ni|Cu|Ag|Au|Ru|Rh|Ir|Pt|Pd|Mo|Nb|Ta|Cr|Re|Os|Sc|La|Ce|Pr|Nd|Yb|Lu|Cl|Br|Se|Te|As|Sb|Bi|Tb|Gd|Sm|Eu|Ne|Ar|Xe|Be|Cd|Hg|Cs|Rb|Tl|V|W|Y|K|B|C|N|O|F|P|S|H|I|U)'
 const coeff='(?:[0-9]+(?:[.][0-9]+)?(?:[+−-][xyzδ])?|[xyzδ])'
 const atom=element+'(?:'+coeff+')?'
 const group='(?:\\[(?:'+atom+')+\\]|\\((?:'+atom+')+\\))(?:'+coeff+')?'
 const formula=new RegExp('(?<![A-Za-z0-9_.])(?:'+group+'|'+atom+'){2,}(?![A-Za-z0-9])','g')
 const formatAtom=new RegExp('('+element+'|[\\]\\)])('+coeff+')','g')
 const charge=new RegExp('(?<![A-Za-z0-9])('+element+')([1-9]?[+−]|[1-9]-)(?![A-Za-z0-9+−-])','g')
 const diatomic=/(?<![A-Za-z0-9])(?:O2|N2|H2|F2|Cl2|Br2|I2)(?![A-Za-z0-9]|[-−–‐](?:type|phase)\b)/g
 const tokens=/<\/?(?:sub|sup|i|em|b|strong)\s*>/gi
 function textHtml(t,alreadyScript){
  if(alreadyScript)return escape(t)
  // Work with exact matched tokens; all unmatched text and inserted values are escaped.
  const ranges=[]
  for(const [rx,style] of [[formula,'formula'],[diatomic,'diatomic'],[charge,'charge']]){
   for(const m of t.matchAll(rx)){
    if(style==='formula'&&!/\d|[xyzδ]/.test(m[0]))continue
    ranges.push({i:m.index,end:m.index+m[0].length,style,m})
   }
  }
  ranges.sort((a,b)=>a.i-b.i||b.end-a.end)
  let result='',pos=0
  for(const {i,end,style,m} of ranges){
   if(i<pos)continue
   result+=escape(t.slice(pos,i))
   if(style==='formula'){
    let cursor=0
    for(const n of m[0].matchAll(formatAtom)){
     result+=escape(m[0].slice(cursor,n.index))+escape(n[1])+'<sub>'+escape(n[2])+'</sub>'
     cursor=n.index+n[0].length
    }
    result+=escape(m[0].slice(cursor))
   }else if(style==='diatomic')result+=escape(m[0].slice(0,-1))+'<sub>2</sub>'
   else result+=escape(m[1])+'<sup>'+escape(m[2].replace('-','−'))+'</sup>'
   pos=end
  }
  return result+escape(t.slice(pos))
 }
 function render(input,wantsHtml){
  const s=math(decode(input)).replace(/[\u00a0\u2002\u2003\u2009\u202f]/g,' ').replace(/\s+/g,' ').trim()
  let out='',pos=0;const stack=[]
  for(const m of s.matchAll(tokens)){
   const raw=s.slice(pos,m.index)
   out+=wantsHtml?textHtml(raw,stack.includes('sub')||stack.includes('sup')):raw
   const tag=m[0].replace(/[<>/\s]/g,'').toLowerCase()
   if(m[0][1]!=='/'){stack.push(tag);if(wantsHtml)out+='<'+tag+'>'}
   else if(stack.includes(tag)){
    while(stack.length){const a=stack.pop();if(wantsHtml)out+='</'+a+'>';if(a===tag)break}
   }
   pos=m.index+m[0].length
  }
  const rest=s.slice(pos)
  out+=wantsHtml?textHtml(rest,stack.includes('sub')||stack.includes('sup')):rest
  if(wantsHtml)while(stack.length)out+='</'+stack.pop()+'>'
  return out
 }
 return {html:s=>render(s,true),plain:s=>render(s,false)}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=LiteratureTitle
