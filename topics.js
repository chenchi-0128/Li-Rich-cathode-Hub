/* Primary research topic, inferred conservatively from bibliographic evidence. */
const LiteratureTopics=(()=>{
 const labels={mechanism:'正极机理',modification:'正极改性',electrolyte:'电解液适配',unclassified:'待归类'}
 const overrides={
  '10.1038/s41586-025-08765-x':'mechanism', // Qiu et al.: oxygen-redox electrochemistry
  '10.1038/s41586-022-04689-y':'mechanism', // direct study of layer degradation
  '10.1038/s41467-026-79420-w':'mechanism', // ion transport in Li-excess DRX
  '10.1016/j.chempr.2019.10.001':'mechanism' // design principles from composition/redox analysis
 }
 const fold=s=>String(s??'').normalize('NFKC').toLowerCase()
   .replace(/<\/?(?:sub|sup)\b[^>]*>/g,'').replace(/<[^>]*>/g,' ')
   .replace(/&(?:nbsp|thinsp);/g,' ').replace(/&(?:ndash|mdash|minus);/g,'-')
   .replace(/[‐‑‒–—−]/g,'-').replace(/\s+/g,' ').trim()
 const rich=/\b(?:(?:lithium|li)[ -]+(?:rich|excess|surplus)|(?:lithium|li)[ -]+(?:and[ -]+)?(?:manganese|mn)[ -]+rich|mn[ -]+rich|manganese[ -]+rich|excess lithium|over[ -]?lithiat\w*|super[ -]?lithiat\w*|lrmos?|lmro|lmr|lrlos?|lr-nmc|lrmno|li\s*2\s*mn\s*o\s*3|li\s*1\.[1-9]\d*\s*\[?\s*(?:mn|ni|co|ti|nb|ru|ir|fe|v))\b|\bli\s*2\s*mn\s*o\s*3|富锂|富鋰|锂过量|鋰過量/
 const layered=/\b(?:layered(?: transition[ -]metal)? (?:oxides?|cathodes?|electrodes?)|cation[ -]disordered|partially ordered rocksalt|disordered rock[ -]?salt|oxyfluoride|drx|li-mn-o|o[236][ -]type)\b|层状氧化物|层状结构|无序岩盐|氧氟化/
 const material=/\b(?:cathod(?:e|es|ic)|positive electrodes?|(?:li|lithium)[ -]ion batter\w*)\b|正极|正極/
 const cell=/\b(?:batter(?:y|ies)|cells?|electrochem\w*)\b|电池|電池/
 const sodiumOnly=/\b(?:sodium[ -]ion|na[ -]ion|potassium[ -]ion)\b/
 const unrelated=/\b(?:cardiac|ion channels?|plasma|blood|brine|sediment|protein|catalytic oxidation|fuel cells?|oxygen reduction reaction|silicon anodes?|photocatalytic|lithium extraction from brine|lithium isotope|lithium[ -]rich stars?)\b|心肌|盐湖|卤水|离子通道/
 const liquidQuestion=/\b(?:electrolytes?|electrolyte additives?|electrolyte chemistry|electrolyte design|fluorinated solvents?|nonflammable electrolyte|weakly solvating|solvent[s ]+coordination|solvophobic|solvation (?:structure|engineering)|dual[ -]salt|localized high[ -]concentration)\b|电解液|溶剂化/
 const liquidDesign=/\b(?:electrolyte (?:additives?|engineering|design|chemistry|formulation|solvents?|cosolvents?)|(?:(?:fluorinated|nonflammable|weakly solvating|electrophilic|high[ -]concentration|low[ -]concentration|dilute|dual[ -]salt|localized high[ -]concentration|ionic liquid)[ -]+)(?:based[ -]+)?electrolytes?|(?:coordinat\w* (?:effect|diluent|solvent)|solvent coordination|solvation structure|solvation[ -]guided)|(?:formulat\w*|tailor\w*|modulat\w*|regulat\w*|engineer\w*)[^.]{0,40}electrolytes?)\b|电解液(?:添加剂|配方|改性|设计)|调控溶剂化/
 const cathodeChange=/\b(?:co[ -]?doping|dual[ -]doping|doping|dopants?|doped|surface coatings?|coating|coated|facile synthetic|synthesis|synthesi[sz]\w*|sol[ -]gel|coprecipitation|precipitation route|spray pyrolysis|hydrothermal|ball milling|nanostructur\w*|(?:nano[ -])?single[ -]crystall?\w*|single[ -]crystallisation|super[ -]?lithiat\w*|nanoengineer\w*|nanolayers?|nanoplates?|microspheres?|(?:spinel[ -])?heterostructur\w*|core[ -]shell|molten[ -]salt|surface (?:construction|nitridation|modulation|structural regulation)|(?:near[ -])?surface structure reconfiguration|tuning[^.]{0,40}domain size|(?:shell|interlayer|spinel) enhancing|(?:interlayer|shell) enabl\w*|surface[ -]modified|novel (?:ni|co|nickel|cobalt)[ -]|single[ -]layer li|oxygen[ -]deficient [a-z0-9-]+ interlayer|near[ -]surface (?:reconfiguration|regulation)|oxygen[ -]vacancy[ -]modified|defect control|deficienc\w* engineering|(?:^|\s)[a-z]{1,2}[ -]stabilized|(?:powder |facile |chemical )?preparation of|thermochemical treatment|calcination strategy|modification(?:s)?|(?:tin|sn|al|mg|fluorine|cation|anion) substitution|composition(?:al)? engineering|gradient engineering|defect engineering|vacanc\w* engineering|surface engineering|interfacial engineering|surface reconstruction|surface modification|(?:cation|anion|oxygen|fluori\w*|morphology) modulat\w*|fluorinat\w*|phosphat\w* coating|pillaring|(?:surface|lattice) substitut\w*|aliovalent substitut\w*|chemical modification|chemical ion[ -]exchange|acid treatment|surface treatment|composite cathode|binder|microstructure engineering|particle architecture|upcycl\w*)\b|掺杂|共掺|包覆|涂层|表面修饰|表面重构|缺陷工程|组分设计|元素取代|界面工程|正极粘结剂|局域结构调控|近表面结构重构|缺陷调控|正极改性|表面改性|改性 li|晶面暴露|结构重构|缺位调控|表面氮化|改性策略|纳米工程|界面调控|畴尺寸|制备|纳米单晶|异质结构|材料合成|共沉淀|溶胶凝胶|水热合成/
 const mechanism=/\b(?:oxygen[ -]redox|anionic?[ -]redox|anion[ -]redox|lattice oxygen|oxygen release|oxygen loss|trapped (?:molecular )?oxygen|oxygen holes?|ligand holes?|voltage (?:fade|fading|decay|hysteresis)|capacity (?:fade|fading|decay)|(?:cation|transition[ -]metal) migration|(?:structural|phase|redox|electrochemical|chemo[ -]mechanical) (?:evolution|degradation|transition|irreversibility|origin|mechanism)|redox asymmetry|cation (?:ordering|disorder)|ion transport|lithium diffusion|diffusion kinetics|charge compensation|activation pathway|degradation pathways?|short[ -]range order|stacking faults?|reaction mechanism|thermal expansion|phase separation|electronic structure|local structure|structural distortion|structure distribution|electrochemical activation|activation (?:process|behavior)|thermodynamics and kinetics|(?:de)?lithiation(?:\/lithiation)? behavior|electrochemical behavio[u]?r|cyclic deterioration|first[ -]cycle simulation|high[ -]voltage outgassing|gas evolution|oxygen activation|rate capability|(?:oxygen|charge) compensation)\b|氧氧化还原|阴离子氧化还原|晶格氧|析氧|氧释放|电压衰减|电压滞后|过渡金属迁移|阳离子迁移|结构畸变|结构分布|局域结构|活化机理|电化学活化|脱锂行为|嵌锂行为|循环劣化|电化学行为|首圈模拟|析气|氧活化|倍率性能的起源|结构演变|相变机理|氧空位迁移|动力学机制|电荷补偿/
 const investigation=/\b(?:origin(?:s)? of|unravel\w*|elucidat\w*|reveal\w*|understand\w*|monitor\w*|prob\w*|track\w*|detect\w*|observ\w*|quantif\w*|insight\w*|interplay|in[ -]situ|operando|first[ -]principles|density functional|molecular dynamics|spectroscopic|mechanis\w*)\b|揭示|解析|探究|原位|第一性原理|机理/
 const changedForPurpose=/\b(?:enabl\w*|stabili[sz]\w*|improv\w*|enhanc\w*|boost\w*|mitigat\w*|suppress\w*|achiev\w*|construct\w*|engineer\w*)\b|实现|提升|改善|增强|抑制|构筑/
 function classify(x){
   const d=String(x.doi??'').toLowerCase()
   if(String(x.tags??'').includes('富锂电解液'))return 'electrolyte'
   if(Object.hasOwn(overrides,d))return overrides[d]
   const t=fold(x.title), zh=fold(x.zh)
   const context=t+' '+zh
   if(!context.trim()||/^(?:retraction|retracted|erratum|corrigendum|correction to|withdrawal)\b/.test(t))return 'unclassified'
   const host=rich.test(context)||/\bli\s*1\.[1-9]\d*\s*\[?\s*(?:mn|ni|co|ti|nb|ru|ir|fe|v)/.test(context)
   const relevant=(host&&(layered.test(context)||material.test(context)||cell.test(context)||mechanism.test(context)))||
      (layered.test(context)&&material.test(context)&&mechanism.test(context)&&/\b(?:lithium|li)\b/.test(context))
   if(!relevant||unrelated.test(t)||sodiumOnly.test(t)&&!(/\b(?:li|lithium)[ -]+(?:rich|excess)|富锂/.test(context)))return 'unclassified'
   // Liquid design requires the validated electrolyte tag, not just a title hit.
   if(liquidDesign.test(t)||liquidDesign.test(zh))return 'unclassified'
   const modification=cathodeChange.test(context)
   const mechanistic=mechanism.test(context)
   if(modification&&(!mechanistic||changedForPurpose.test(context)||!investigation.test(t)))return 'modification'
   if(mechanistic||investigation.test(context)&&layered.test(context)&&(!liquidQuestion.test(t)||/\b(?:xps|spectroscop\w*|activation pathway|interfacial processes)\b/.test(t)))return 'mechanism'
   if(modification)return 'modification'
   return 'unclassified'
 }
 return {labels,classify}
})()
if(typeof module!=='undefined'&&module.exports)module.exports=LiteratureTopics
