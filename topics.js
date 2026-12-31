/* One primary topic inferred from the research contribution, independent searchable facets.
   Uses English/Chinese titles plus verified Chinese abstract/highlight text. */
const LiteratureTopics=(()=>{
 const labels={mechanism:'正极机理',modification:'正极改性',materials:'材料设计与制备',electrolyte:'电解液适配',engineering:'电池工程与应用'}
 const fold=s=>String(s??'').normalize('NFKC').toLowerCase().replace(/<\/?(?:sub|sup)\b[^>]*>/g,'').replace(/<[^>]+>/g,' ').replace(/&(?:nbsp|thinsp);/g,' ').replace(/[‐‑‒–—−]/g,'-').replace(/\s+/g,' ').trim()
 const matches=(rules,s)=>rules.filter(([,r])=>r.test(s)).map(([k])=>k)
 const groups={
  mechanism:[
   ['氧阴离子氧化还原',/oxygen[ -]redox|anionic?[ -]redox|anion[ -]redox|oxygen (?:holes?|activity|oxidation)|氧氧化还原|阴离子氧化还原|氧阴离子反应|晶格氧反应|氧空穴|氧反应/],
   ['阳离子氧化还原',/cationic redox|transition metal redox|charge compensation|阳离子(?:氧化还原|反应)|过渡金属(?:氧化还原|反应)|电荷补偿/],
   ['氧空穴与 O–O 二聚',/oxygen holes?|ligand holes?|oxygen dimer|peroxo|superoxo|molecular oxygen|trapped o2|o-o bonds?|氧空穴|配体空穴|氧二聚|受困分子氧|过氧|超氧/],
   ['晶体结构与局域有序',/short[ -]range order|local order|superstructure|honeycomb|stacking faults?|phase transition|structural evolution|cation disorder|局域有序|短程有序|近程有序|蜂窝|超结构|层错|堆垛|相变|结构演化|阳离子无序/],
   ['阳离子迁移与占位',/cation migration|transition metal migration|antisite|site occupancy|cation mixing|li\/ni mixing|过渡金属迁移|阳离子迁移|混排|反位|占位|迁入锂层|迁移路径/],
   ['锂离子输运',/lithium (?:diffusion|transport|migration)|li[+ ]*(?: diffusion| transport| migration)|ionic (?:transport|conductivity)|percolation|锂离子(?:扩散|传输|输运|迁移)|锂(?:扩散|迁移)|渗流|扩散能垒/],
   ['电压滞后与衰减',/voltage (?:fade|decay|hysteresis|degradation)|电压(?:衰减|下降|滞后)|电压降/],
   ['释氧、失效与衰减',/oxygen (?:release|loss|evolution|vacanc)|capacity (?:fade|decay|degradation)|degradation|microcrack|metal dissolution|释氧|失氧|氧释放|容量(?:衰减|下降)|结构(?:退化|衰退)|微裂纹|金属溶出|降解|劣化/]
  ],
  modification:[
   ['元素掺杂与取代',/\b(?:co[ -]?)?dop(?:ing|ed|ant)|substitut(?:ion|ed|ing)|掺杂|共掺|取代|替代/],
   ['表面包覆与界面重构',/coating|coated|surface (?:modification|engineering|reconstruction|regulation)|core[ -]shell|passivation|包覆|涂层|表面修饰|表面重构|表面改性|表面处理|核壳|钝化/],
   ['缺陷、空位及有序调控',/defect engineering|vacanc(?:y|ies)|order(?:ing)? (?:control|engineering)|cation disorder|氧空位|缺陷|空位|有序调控|无序化/],
   ['晶面、颗粒与微结构设计',/facet|morphology|particle (?:size|architecture)|microstructur|nanostructur|single[ -]crystall|grain boundar|晶面|形貌|颗粒|微结构|单晶|晶界|纳米结构/],
   ['异质结构与梯度设计',/heterostructur|composition(?:al)? gradient|gradient (?:structure|engineering)|heterointerface|异质结构|异质界面|浓度梯度|组分梯度|梯度结构|复相/]
  ],
  materials:[
   ['组分与新型材料',/novel cathode|new (?:class|cathode|positive electrode)|composition(?:al)? (?:design|optimization)|material design|co[ -]free|cobalt[ -]free|nickel[ -]free|组分设计|成分设计|新型正极|新型材料|无钴|无镍|化学计量/],
   ['合成与制备工艺',/synthesi[sz]|preparation|fabricat|solid[ -]state reaction|sol[ -]gel|coprecipitation|hydrothermal|ball[ -]mill|spray[ -]dry|合成|制备|溶胶|共沉淀|水热|球磨|喷雾|熔盐/],
   ['烧结、热处理与规模化',/calcination|sintering|anneal|heat treatment|thermal treatment|scale[ -]up|scalable|烧结|煅烧|退火|热处理|规模化|量产/]
  ],
  electrolyte:[
   ['高压电解液',/high[ -]voltage electrolyte|electrolyte (?:design|formulation|engineering)|高压电解液|电解液(?:设计|配方|改性)|耐高压电解/],
   ['锂盐、溶剂与添加剂',/electrolyte additive|film[ -]forming additive|fluorinated electrolyte|fluorinated solvent|lithium salt|dual[ -]salt|solvent|添加剂|锂盐|溶剂|氟化电解液/],
   ['溶剂化与 CEI',/solvation|coordinating effect|cathode[ -]electrolyte interphase|\bcei\b|溶剂化|配位效应|正极界面膜|正极电解质界面|成膜/],
   ['固态/凝胶电解质与隔膜',/solid[ -]state electrolyte|solid electrolyte|gel polymer|polymer electrolyte|separator|固态电解质|凝胶电解质|聚合物电解质|隔膜/]
  ],
  engineering:[
   ['电极制备、高载量与压实',/dry (?:coating|electrode)|binder|high[ -]loading|areal capacity|tap density|compaction|thick electrode|电极制备|干法电极|黏结剂|粘结剂|高载量|面容量|压实|振实密度|厚电极/],
   ['全电池与实用化',/full[ -]cells?|pouch[ -]cells?|practical (?:cell|battery|batteries)|anode[ -]free|cell[ -]level|全电池|软包|实用化|无负极|电芯/],
   ['快充、倍率与宽温域',/fast[ -]charg|high[ -]rate|low[ -]temperature|wide[ -]temperature|high[ -]temperature|快充|高倍率|低温|高温|宽温/],
   ['热安全与寿命',/thermal (?:stability|runaway|safety)|safety|long[ -]lif|state[ -]of[ -]charge|state[ -]of[ -]health|热稳定|热安全|热失控|循环寿命|荷电状态估计|健康状态预测/],
   ['回收与再生',/recycl|regenerat|upcycl|回收|再生|升级再造/]
  ]
 }
 const kinds=[
  ['富锂锰基层状氧化物',/li[ -]?(?:and[ -]?)?(?:mn|manganese)[ -]?rich|lithium[ -]rich manganese|富锂锰基|富锂富锰|富锂(?:镍锰|锰氧化物)|富锂层状[^。；]{0,20}(?:锰|mn)|li\s*1\.[1-9]\d*\s*(?:mn|(?:ni|co)[\w.\s\[\]()-]{0,30}mn)|li\s*\[\s*li[\d. /]+(?:mn|ni|co)|li2mno3|li₂mno₃|\b(?:lmr|lmro|llmo|lrlo|lrmno)\b/],
  ['无序岩盐/部分有序岩盐',/disordered rock[ -]?salt|partially ordered rock[ -]?salt|\bdrx\b|无序岩盐|部分有序岩盐|类岩盐/],
  ['尖晶石及层状-尖晶石复相',/spinel|尖晶石/],
  ['其他富锂层状氧化物',/li[ -]rich layered|lithium[ -]rich layered|li2(?:ru|ir|mo|rh|co)o[23]|富锂层状|富锂(?:钌|铱|钼|钴)/],
  ['富锂硫化物/氧硫化物',/sulfide|sulphide|chalcogenide|li2(?:fe|ti|sn)s|硫化物|硫属化物|硫族|氧硫化物/],
  ['富锂氧氟化物',/oxyfluoride|氧氟化物|li[\d.]+mn[\d.]+[^ ]{0,30}f[\d.]+/],
  ['富锂聚阴离子材料',/polyanion|polyoxyanion|phosphate|silicate|borate|oxalate|carbodiimide|聚阴离子|硼酸盐|磷酸盐|硅酸盐|草酸盐|碳二亚胺/],
  ['富锂反萤石/反钙钛矿',/antifluorite|anti[ -]perovskite|反萤石|反钙钛矿|li[56](?:fe|co|mn|al)o4/],
  ['其他富锂正极',/li[ -]rich|lithium[ -]rich|lithium[ -]excess|li[ -]excess|富锂|锂过量/]
 ]
 const methods=[
  ['DFT/第一性原理',/\bdft\b|density functional|first[ -]principles|ab initio|第一性原理|密度泛函/],
  ['分子动力学',/molecular dynamics|\baimd\b|分子动力学/],
  ['机器学习/数据驱动',/machine learning|data[ -]driven|neural network|机器学习|数据驱动|神经网络/],
  ['XRD/衍射与精修',/\bxrd\b|x-ray diffraction|rietveld|x射线衍射|衍射精修|同步辐射衍射/],
  ['中子衍射/PDF',/neutron (?:diffraction|scattering)|pair distribution function|中子(?:衍射|散射)|对分布函数/],
  ['NMR/固态核磁',/\bnmr\b|nuclear magnetic resonance|核磁/],
  ['TEM/STEM/EELS',/\b(?:tem|stem|eels)\b|electron microscop|透射电镜|电子显微|原子分辨成像/],
  ['XAS/XANES/EXAFS',/\b(?:xas|xanes|exafs|xes)\b|x-ray absorption|x射线吸收/],
  ['RIXS/氧电子态',/\b(?:rixs|mrixs)\b|resonant inelastic|共振非弹性/],
  ['XPS/TOF-SIMS',/\b(?:xps|haxpes|tof[ -]sims)\b|photoelectron|光电子谱|二次离子质谱/],
  ['原位/工况表征',/\boperando\b|\bin[ -]situ\b|原位|工况|工作态/],
  ['拉曼/红外',/raman|infrared|拉曼|红外/],
  ['DEMS/气体分析',/\b(?:dems|oems)\b|mass spectrometry|气体分析|在线质谱|差分质谱/]
 ]
 const dopants=[['Na','钠'],['Mg','镁'],['Al','铝'],['F','氟'],['Ti','钛'],['Zr','锆'],['Nb','铌'],['B','硼'],['Fe','铁'],['Co','钴'],['Ni','镍'],['K','钾'],['Mo','钼'],['Ru','钌'],['W','钨'],['La','镧'],['Ce','铈'],['P','磷'],['S','硫'],['Cl','氯']]
 const weights={
   electrolyte:/electrolyte (?:design|formulation|additive|engineering|chemistry|solvation)|(?:formulating|designing|tailoring|regulating|engineering) (?:[^.]{0,35})electrolyte|solvation|electrolyte additive|film-forming additive|selector|separator|gel polymer|polymer electrolyte|solid electrolyte|solid-state electrolyte|电解液(?:配方|添加剂|设计|调控)|溶剂化|添加剂|隔膜|凝胶电解质/,
   engineering:/dry (?:coating|electrode)|binder|thick electrode|high[ -]loading|areal capacity|tap density|state[ -]of[ -]charge|state[ -]of[ -]health|cell[ -]level|practical (?:cell|battery|batteries)|pouch[ -]cell|battery engineering|电极制备|高载量|压实|振实|干法电极|荷电状态估计|健康状态预测|全电池(?:设计|组装)|回收|再生/,
   modification:/dop(?:ing|ed|ant)|substitut(?:ion|ed|ing)|coating|coated|surface (?:modification|engineering|reconstruction|regulation)|defect engineering|vacancy engineering|heterostructur|core[ -]shell|gradient|facet engineering|掺杂|包覆|涂层|表面改性|表面重构|缺陷工程|氧空位调控|异质结构|晶面调控|元素取代/,
   materials:/synthesi[sz]|preparation|fabrication|new (?:class|cathode|material)|novel (?:cathode|material)|composition design|calcination|sintering|sol[ -]gel|coprecipitation|hydrothermal|scalable synthesis|合成|制备|新型(?:正极|材料)|成分设计|烧结|煅烧|共沉淀|水热/,
   mechanism:/origin(?:s)? of|unravel|elucidat|reveal|understand|mechanism|quantif|probe|probing|insight|charge compensation|electronic structure|structural evolution|phase transition|redox chemistry|voltage (?:fade|decay|hysteresis)|first[ -]principles|oxygen redox|阳离子迁移|结构演变|电荷补偿|揭示|机理|解析|理解|机制|研究.*行为/
 }
 const priority=['mechanism','modification','materials','electrolyte','engineering']
 const override={
  '10.1016/j.jpowsour.2021.229793':'engineering',
  '10.1016/j.jechem.2025.03.020':'electrolyte',
  '10.1016/j.mattod.2025.05.002':'electrolyte',
  '10.1021/acs.energyfuels.5c01527':'modification',
  '10.1021/jacs.3c02041':'mechanism',
  '10.1002/aenm.202403374':'electrolyte',
  '10.1016/j.jallcom.2017.03.224':'materials',
  '10.1016/j.jechem.2024.08.012':'modification',
  '10.1021/acsenergylett.2c01637':'electrolyte',

  '10.1016/j.jmat.2026.101401':'materials',
  '10.1016/j.jelechem.2022.116317':'modification',
  '10.1002/adfm.202512038':'modification',
  '10.1002/adma.202202745':'mechanism',
  '10.1007/s12274-022-5333-z':'modification',
  '10.1016/j.nanoen.2019.104102':'mechanism',
  '10.1016/j.nanoen.2022.107201':'modification',
  '10.1021/cm3005634':'mechanism',
  '10.1021/jacs.3c01999':'mechanism',
  '10.1039/d0ee01694b':'mechanism',
  '10.1016/j.jallcom.2023.172951':'modification',
  '10.1002/aenm.202400067':'electrolyte',
  '10.1002/aenm.202300680':'electrolyte',
  '10.1002/aenm.71400':'modification',
  '10.1039/d4ta05141f':'electrolyte',
  '10.1039/d6ee05977e':'electrolyte',

  '10.1002/adfm.201909192':'modification',
  '10.1002/adfm.202308494':'materials',
  '10.1002/aenm.202100552':'modification',
  '10.1039/c5ta03415a':'modification',
  '10.1016/j.cej.2026.177753':'engineering',
  '10.1016/j.cej.2026.179544':'modification',
  '10.1002/aenm.71273':'electrolyte',
  '10.1038/s41586-025-08765-x':'mechanism',
  '10.1038/s41586-022-04689-y':'mechanism',
  '10.1038/s41467-026-79420-w':'mechanism',
  '10.1016/j.chempr.2019.10.001':'mechanism',
  '10.1038/s41467-025-60946-4':'materials',
  '10.3390/polym17131815':'electrolyte',
  '10.1093/nsr/nwaf016':'electrolyte',
  '10.1021/acsaem.5c00862':'electrolyte',
  '10.1002/chem.201800909':'engineering',
  '10.1039/c6cs00875e':'materials',
  '10.1038/s41467-026-72531-4':'materials',
  '10.1039/d2sc06772b':'engineering',
  '10.1038/s41467-026-80201-8':'modification',
  '10.1021/jacs.6c20135':'modification'
 }
 function classifyAll(x){
   const t=fold([x.title,x.zh].join(' ')), text=fold(x.zhAbstract||x.zhHighlights), first=text.slice(0,200), context=t+' '+text
   const score={}
   for(const k of priority){
    score[k]= (weights[k].test(t)?9:0)+(weights[k].test(first)?3:0)+Math.min(3,matches(groups[k],t).length)*1.5+Math.min(3,matches(groups[k],text).length)*.5
   }
   const doi=String(x.doi??'').toLowerCase()
   // Primary intervention comes from the title/lead, not incidental cycling or mechanistic measurements.
   if(/electrolyte additive|film-forming additive|solvation|separator|electrolyte formulation|electrolyte design|electrolyte engineering|polymer electrolyte|solid electrolyte|gel polymer|溶剂化|电解液添加剂|隔膜/.test(t))score.electrolyte+=9
   if(String(x.tags??'').includes('富锂电解液'))score.electrolyte+=12
   if(/state[ -]of[ -]charge estimation|state[ -]of[ -]health|dry (?:coating|electrode)|cell[ -]level|电极干法|荷电状态估计|健康状态预测/.test(t))score.engineering+=10
   if(/dop(?:ing|ed|ant)|coating|coated|surface (?:modification|engineering)|structure modification|(?:phase|defect|surface|gradient|interface) engineering|core[ -]shell|spinel shell|掺杂|包覆|涂层|结构改性|相工程|界面重构/.test(t))score.modification+=7
   if(/^(?:synthesis|preparation|fabrication)|\b(?:new class|novel cathode|scalable synthesis|new cathode materials)\b|^制备|^合成|合成工艺/.test(t))score.materials+=7
   if(/^(?:origin|unravel|elucidat|understand|quantif|clarify|probing|investigat)|intrinsic origin|revealing|first[ -]principles|^揭示|^解析|机理研究/.test(t)&&!(/dop(?:ing|ed)|coating|coated|掺杂|包覆/.test(t)))score.mechanism+=6
   if(/review|perspective|outlook|综述|展望/.test(t)&&score.mechanism>0)score.mechanism+=1
   const order=priority.slice().sort((a,b)=>score[b]-score[a])
   const primary=override[doi]||order[0]
   const confidence=text?(override[doi]||score[order[0]]-score[order[1]]>=3?'较明确':'交叉主题，初步分类'):'题名初判'
   let materials=matches(kinds,context)
   if(materials.length>1)materials=materials.filter(v=>v!=='其他富锂正极')
   if(materials.includes('富锂锰基层状氧化物'))materials=materials.filter(v=>v!=='其他富锂层状氧化物')
   if(!materials.length)materials=['材料体系待核']
   let research=[...new Set(priority.flatMap(k=>matches(groups[k],context)))]
   if(/dop(?:ed|ing|ant)|substitut|掺杂|共掺|取代|替代/.test(context))
    for(const [sym,cn] of dopants){
      const a=sym.toLowerCase(), r=new RegExp('(?:\\b'+a+'(?:[+-]|\\b)[ -]*(?:co[ -]?)?dop|(?:dop(?:ed|ing)|substitut(?:ed|ion)) (?:with|by) '+a+'\\b|'+cn+'(?:元素|离子)?(?:共)?掺|'+cn+'取代|'+cn+'替代)')
      if(r.test(context))research.push(sym+' 掺杂/取代')
    }
   let method=matches(methods,context)
   let kind=/^(?:correction|corrigendum|erratum|retraction)|更正说明/.test(t)?'更正/其他':/mtgabs|10\.1149\/ma\d|conference abstract|会议摘要|会议报告/.test(doi+' '+t+' '+first)?'会议摘要':/10\.(?:26434\/chemrxiv|21203\/rs|1101\/)|preprint|预印本/.test(doi+' '+t+' '+first)?'预印本':/review|perspective|outlook|progress and prospect|综述|观点文章|展望/.test(t+' '+first)||/chemical reviews|chemical society reviews|progress in materials science|nature reviews/.test(fold(x.journal))?'综述/观点':/dft|first[ -]principles|ab initio|computational (?:study|investigation)|第一性原理|理论计算/.test(t)&&!/experimental|experiments|实验|实测/.test(context)?'理论计算':'研究论文'
   if(!research.length)research=matches(groups[primary],t)
   return {primary,materials,research:[...new Set(research)],method,kind,confidence}
 }
 return {labels,classify:x=>classifyAll(x).primary,classifyAll}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=LiteratureTopics
