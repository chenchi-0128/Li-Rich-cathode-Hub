const $=id=>document.getElementById(id), E=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),U=encodeURIComponent
const repo='chenchi-0128/Li-Rich-cathode-Hub',gh='https://github.com/'+repo,raw='https://raw.githubusercontent.com/'+repo+'/main/'
async function get(url){let r=await fetch(url,{signal:AbortSignal.timeout(url.startsWith(raw)?4500:9000)});if(!r.ok)throw Error(r.status);return r.json()}
const data=p=>location.hostname.endsWith('github.io')?get(raw+p+'?v='+Math.floor(Date.now()/300000)).catch(()=>get(p)):get(p)
const norm=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9一-龥]/g,'')
const load=k=>JSON.parse(localStorage.getItem('li-'+k)||'{}'),save=(k,v)=>localStorage.setItem('li-'+k,JSON.stringify(v))
let fav=load('fav'),follow=load('follow'),checks=load('checks'),custom=load('custom'),mode=1,selected='',limit=12,asc=false,rows=[],results=[],J,P,curated,oa=false,co='',state=''
const classicData={"10.1038/s41467-017-02041-x":{"title":"Coupling between oxygen redox and cation migration explains unusual electrochemistry in lithium-rich layered oxides","doi":"10.1038/s41467-017-02041-x","journal":"Nature Communications","authors":["William E. Gent","Kipil Lim","Yufeng Liang","Qinghao Li","Taylor A. Barnes","Sung-Jin Ahn","Kevin H. Stone","Mitchell McIntire","Jihyun Hong","Jay Hyok Song","Yiyang Li","Apurva Mehta","Stefano Ermon","Tolek Tyliszczak","A. L. D. Kilcoyne","David John Vine","Jin-Hwan Park","Seok‐Kwang Doo","Michael F. Toney","Wanli Yang","David Prendergast","William C. Chueh"],"date":"2017-12-12","cites":794,"source":"OpenAlex","zhAbstract":"富锂层状过渡金属氧化物正极可在高电位下激发阴离子氧化还原，有望提高锂离子电池的能量密度，但也伴有开路电压滞后等不利现象。研究发现，在 Li₁.₁₇₋ₓNi₀.₂₁Co₀.₀₈Mn₀.₅₄O₂ 中，这些现象源于阴离子氧化还原与阳离子迁移之间的强耦合。多种 X 射线谱学、显微和结构表征显示，部分可逆的过渡金属迁移会使体相氧氧化还原电对的电位降低超过 1 V，导致循环中阴、阳离子氧化还原电位的相对次序改变。第一性原理计算将其归因于金属迁移引起的氧局域配位环境剧变。作者提出，该机制也可能有助于稳定氧氧化还原电对。谱学显示，经过 500 次充放电循环后该电对仍然存在。","serial":1,"score":15,"zh":"氧氧化还原与阳离子迁移的耦合解释了富锂层状氧化物的异常电化学行为","file":"pdf/classics/s41467-017-02041-x.pdf","license":"by"},"10.1016/j.elecom.2004.08.002":{"title":"The significance of the Li2MnO3 component in ‘composite’ xLi2MnO3·(1−x)LiMn0.5Ni0.5O2 electrodes","doi":"10.1016/j.elecom.2004.08.002","journal":"Electrochemistry Communications","authors":["Christopher S. Johnson","J-S. Kim","Chrissy Lefief","N. Li","John T. Vaughey","Michael M. Thackeray"],"date":"2004-09-14","cites":816,"source":"OpenAlex","zhAbstract":"本研究比较了 0.3Li₂MnO₃·0.7LiMn₀.₅Ni₀.₅O₂ 复合电极在锂电池中充电至 4.5 V 及以上时的电化学行为与经酸处理预活化的电极的行为。充电至 5 V 时，复合电极中的锂可分两步完全脱出，生成 Mn₀.₆₅Ni₀.₃₅O₂。第一步主要是锂从电极结构中脱出，同时 Ni²⁺ 氧化为 Ni⁴⁺，第二步则是通过电化学反应从结构中移除 Li₂O。在 5.0 至 2.0 V（相对于金属锂）之间循环时，电极的可逆比容量超过 250 mAh g⁻¹。作者将高容量和循环稳定性归因于这一电压范围内电极中较高的四价锰含量。酸处理显著降低了电池首次充放电的库仑效率损失。研究还比较了该复合电极与标准 Li₂MnO₃ 电极的电化学行为，并指出，跟踪充放电过程中的电极组成变化时，采用双组分表示法 xLi₂MnO₃·(1−x)LiMn₀.₅Ni₀.₅O₂ 比采用等价的层状结构表示法 Li[Liₓ/₍₂₊ₓ₎Mn₍₁₊ₓ₎/₍₂₊ₓ₎Ni₍₁₋ₓ₎/₍₂₊ₓ₎]O₂ 更具优势。","serial":2,"score":15,"file":"pdf/classics/j.elecom.2004.08.002.pdf"},"10.1038/s41563-018-0276-1":{"title":"Metal–oxygen decoordination stabilizes anion redox in Li-rich oxides","doi":"10.1038/s41563-018-0276-1","journal":"Nature Materials","authors":["Jihyun Hong","William E. Gent","Penghao Xiao","Kipil Lim","Dong‐Hwa Seo","Jinpeng Wu","Peter M. Csernica","Christopher J. Takacs","Dennis L. Nordlund","Cheng‐Jun Sun","Kevin H. Stone","Donata Passarello","Wanli Yang","David Prendergast","Gerbrand Ceder","Michael F. Toney","William C. Chueh"],"date":"2019-02-04","cites":499,"source":"OpenAlex","zhAbstract":"从电催化到锂离子电池，可逆的高电压氧化还原反应都是多种电化学技术的关键。氧阴离子在多种氧化物中可于 4 V 以上（相对于 Li/Li⁺）提供可观的氧化还原容量，因此在锂离子电池等应用中备受关注。然而，氧的氧化几乎总是伴随不可逆的局域结构转变、电压滞后和电压衰减，阻碍了广泛应用。研究系统考察了 Li₂₋ₓIr₁₋ᵧSnᵧO₃ 模型体系，其中循环时的氧化态和结构演化可通过改变 y 调节。结果表明，该体系通过配体到金属的电荷转移发生氧氧化还原，反应过程中局域形成并稳定了约 1.8 Å 的短金属–氧 π 键和约 1.4 Å 的 O–O 二聚体，由此产生结构与氧化还原的耦合。关键在于，这些氧化态氧物种的形成要求相邻阳离子位点出现空位，使氧的配位数降低，直至仅与一个原子形成共价键，从而驱动阳离子无序化。这一发现从点缺陷角度解释了循环时阴离子氧化还原为何常伴随局域结构无序化和电压滞后，也有助于理解富锂层状氧化物独特的电化学性质，并指导氧活性材料设计。","serial":5,"score":15,"openPDF":"https://www.osti.gov/servlets/purl/1494840","file":"pdf/classics/s41563-018-0276-1.pdf"},"10.1038/nchem.2524":{"title":"The structural and chemical origin of the oxygen redox activity in layered and cation-disordered Li-excess cathode materials","doi":"10.1038/nchem.2524","journal":"Nature Chemistry","authors":["Dong‐Hwa Seo","Jinhyuk Lee","Alexander Urban","Rahul Malik","ShinYoung Kang","Gerbrand Ceder"],"date":"2016-05-30","cites":1700,"source":"OpenAlex","zhAbstract":"锂离子电池的能量密度正接近电极材料所限定的上限，因此需要探索固态电极容纳 Li⁺ 和电子的新机制。尤其值得关注的是，固态可逆氧氧化还原可在高电压下提供超出过渡金属氧化还原理论容量的额外容量，因而有望实现高能量密度。然而，这一过程的结构和化学起源尚不明确，制约了高性能正极材料的理性设计。本研究揭示了氧原子周围特定的局域富锂环境如何必然使部分氧电子处于易失去的状态。这些电子更容易被抽取，因而能够贡献正极的实际容量。识别出激活氧氧化还原的局域结构单元，为高能量密度正极材料的设计指明了新方向。","serial":6,"score":15,"openPDF":"https://www.osti.gov/servlets/purl/1474949","file":"pdf/classics/nchem.2524.pdf"},"10.1038/nmat3699":{"title":"Reversible anionic redox chemistry in high-capacity layered-oxide electrodes","doi":"10.1038/nmat3699","journal":"Nature Materials","authors":["Sathiya Mariyappan","Gwenaëlle Rousse","Kannadka Ramesha","C.P. Laisa","Hervé Vezin","Moulay Tahar Sougrati","Marie‐Liesse Doublet","Dominique Foix","Danielle Gonbeau","Wesley Thomas Walker","Annigere S. Prakash","Mohamed Ben Hassine","Loic Dupont","Jean‐Marie Tarascon"],"date":"2013-07-14","cites":1642,"source":"OpenAlex","zhAbstract":"锂离子电池推动了便携式电子产品的商业化。若能在新材料和新概念等方面取得重大科学进展，锂离子电池也有望很快在电动交通市场占据主导地位。传统锂离子电池正极主要依靠伴随锂嵌入和脱出的阳离子氧化还原反应工作。然而，这一机制不足以解释新一代富锂层状氧化物 Li(1+x)Ni(y)Co(z)Mn(1−x−y−z)O₂ 所表现出的异常锂反应行为和高容量。为避开这类氧化物固有的组成与结构复杂性，研究人员设计了结构相近、仅含一种氧化还原活性阳离子的 Li₂Ru₁₋ᵧSnᵧO₃。该材料可稳定提供高达 230 mAh g⁻¹ 的可逆比容量，循环性能良好，未见电压衰减，且不可逆容量较小。多种表征手段明确证实，在与还原耦合机制相关的 d–sp 轨道杂化作用下，这些高容量材料与锂反应时，阳离子（Mⁿ⁺ → M⁽ⁿ⁺¹⁾⁺）和阴离子（O²⁻ → O₂²⁻）的可逆氧化还原共同贡献容量。鉴于 Li₂MO₃ 涵盖庞大的化合物家族，这项研究为探索众多高容量材料开辟了道路。","serial":7,"score":15,"file":"pdf/classics/nmat3699.pdf"},"10.1038/nchem.2471":{"title":"Charge-compensation in 3d-transition-metal-oxide intercalation cathodes through the generation of localized electron holes on oxygen","doi":"10.1038/nchem.2471","journal":"Nature Chemistry","authors":["Kun Luo","Matthew R. Roberts","Rong Hao","Niccoló Guerrini","David M. Pickup","Yi‐Sheng Liu","Kristina Edström","Jinghua Guo","Alan V Chadwick","L.-C. Duda","Peter George Bruce"],"date":"2016-03-21","cites":1321,"source":"OpenAlex","zhAbstract":"锂离子电池正极充放电时，锂离子脱嵌和再嵌入通常由过渡金属氧化还原维持电中性，这限制了储电量。部分过渡金属氧化物可突破该上限，可能与失氧或氧参与氧化还原有关。对 ¹⁸O 标记的 Li₁.₂Ni₀.₁₃Co₀.₁₃Mn₀.₅₄O₂ 正极进行工况质谱分析发现，尽管未检测到 O₂ 析出，充电过程中仍有氧从晶格移出。软 X 射线吸收谱、共振非弹性 X 射线散射谱、X 射线吸收近边结构谱与拉曼谱共同表明，除失氧外，脱锂还通过在与 Mn⁴⁺ 和 Li⁺ 配位的氧原子上形成局域电子空穴来补偿电荷。这两种离子有利于空穴局域化，并未促成真正的过氧根 O₂²⁻（O–O 键长约 1.45 Å）。对两种机制补偿的电荷量进行估算后发现，本体系以氧空穴贡献为主。","serial":10,"score":15,"zh":"通过在氧原子上形成局域化电子空穴实现3d过渡金属氧化物嵌入型正极的电荷补偿","file":"pdf/classics/nchem.2471.pdf"},"10.1038/s41586-019-1854-3":{"title":"Superstructure control of first-cycle voltage hysteresis in oxygen-redox cathodes","doi":"10.1038/s41586-019-1854-3","journal":"Nature","authors":["Robert Alexander House","Urmimala Maitra","Miguel A. Pérez‐Osorio","Juan G. Lozano","Liyu Jin","James W. Somerville","L.-C. Duda","Abhishek Nag","Andrew C. Walters","Ke‐Jin Zhou","Matthew R. Roberts","Peter George Bruce"],"date":"2019-12-09","cites":964,"source":"OpenAlex","zhAbstract":"传统嵌入型正极通过过渡金属离子的可逆氧化还原补偿碱金属离子进出层状结构时的电荷。在富碱金属的锂、钠离子电池正极中，氧离子与过渡金属共同储存电荷，可提高能量密度。然而，首次充电时 O²⁻ 氧化对应的高电压在放电时无法恢复，造成能量损失。此前有人将这种滞后归因于过渡金属迁入碱金属层。本文比较两种结构相近的正极，发现决定首圈滞后的是过渡金属层中锂和过渡金属的局域有序方式。Na₀.₇₅[Li₀.₂₅Mn₀.₇₅]O₂ 具有多数氧活性化合物共有的蜂窝超结构，充电时这种结构消失，部分原因是固体内部形成了 O₂。放电时 O₂ 解离并重新形成 O²⁻，但锰已在层内迁移，改变了氧的配位环境，降低了放电电压。Na₀.₆[Li₀.₂Mn₀.₈]O₂ 的带状超结构抑制锰无序化和 O₂ 形成，从而减小滞后，并形成 X 射线吸收谱所揭示的稳定氧空穴。结果表明，在过渡金属层构筑抑制金属迁移的带状超结构可避免电压滞后。","serial":12,"score":15,"zh":"通过超结构调控氧氧化还原正极材料的首圈电压滞后","file":"pdf/classics/s41586-019-1854-3.pdf"},"10.1126/science.aac8260":{"title":"Visualization of O-O peroxo-like dimers in high-capacity layered oxides for Li-ion batteries","doi":"10.1126/science.aac8260","journal":"Science","authors":["Eric McCalla","Artem M. Abakumov","Matthieu Saubanère","Dominique Foix","Erik J. Berg","Gwenaëlle Rousse","Marie‐Liesse Doublet","Danielle Gonbeau","Petr Novák","Gustaaf Van Tendeloo","Robert Dominko","Jean‐Marie Tarascon"],"date":"2015-12-17","cites":932,"source":"OpenAlex","zhAbstract":"依靠阳离子氧化还原反应的锂离子电池是便携式电子设备的主要电源。提高能量密度的一条途径是采用富锂层状氧化物。已有研究表明，这类材料超过 270 mAh g⁻¹ 的高比容量源于阴离子氧化还原反应，通常认为该反应会形成类过氧物种。然而，此前的研究未能直接观察到氧–氧（O–O）成键构型，也未能充分解释首次脱锂时发生的不可逆变化。本研究以 Li₂IrO₃ 为模型化合物，利用透射电子显微镜和中子衍射直接观察到 O–O 二聚体。研究结果确立了层状氧化物中阴离子氧化还原过程与 O–O 成键演变之间的基本联系。","serial":14,"score":15,"openPDF":"https://hal.science/hal-01253767/document","file":"pdf/classics/science.aac8260.pdf"},"10.1021/ja062027+":{"title":"Demonstrating Oxygen Loss and Associated Structural Reorganization in the Lithium Battery Cathode Li[Ni 0.2 Li 0.2 Mn 0.6]O 2","doi":"10.1021/ja062027+","journal":"Journal of the American Chemical Society","authors":["Anthony Robert Armstrong","Michael Holzapfel","Petr Novák","Christopher S. Johnson","Sun‐Ho Kang","Michael M. Thackeray","Peter George Bruce"],"date":"2006-06-13","cites":1651,"source":"OpenAlex","zhAbstract":"可充电锂离子电池的正极通常通过嵌入反应工作。以 LiCoO₂ 为例，充电时 Li⁺ 脱出，同时 Co³⁺ 氧化为 Co⁴⁺，放电时则发生逆过程。相比之下，Li₂MnO₃ 等以 Mn⁴⁺ 为基础的固体可以在 Mn⁴⁺ 不被进一步氧化的情况下脱出 Li⁺。为解释这一现象，人们常提出锂和氧同时脱出的机制。本研究利用原位差分电化学质谱（DEMS）直接证实，含 Mn⁴⁺ 的化合物 Li[Ni₀.₂Li₀.₂Mn₀.₆]O₂ 在充电时会释放 O₂。粉末中子衍射进一步表明，伴随表面失氧，过渡金属离子从表面扩散至体相，占据锂脱出后留下的空位，使化合物的组成逐渐趋近于 MO₂。理解这种非常规脱锂机制十分重要，因为无论是否含钴，Li–Mn–Ni–O 化合物在失氧后的储电比容量均可达到 200 mAh g⁻¹，而 LiCoO₂ 的比容量为 140 mAh g⁻¹。","serial":15,"score":15,"file":"pdf/classics/ja062027-plus.pdf"},"10.1038/s41586-022-04689-y":{"title":"Origin of structural degradation in Li-rich layered oxide cathode","doi":"10.1038/s41586-022-04689-y","journal":"Nature","authors":["Tongchao Liu","Jiajie Liu","Luxi Li","Lei Yu","Jiecheng Diao","Tao Zhou","Shunning Li","Alvin Dai","Wenguang Zhao","Shenyang Xu","Yang Ren","Liguang Wang","Tianpin Wu","Rui Qi","Yinguo Xiao","Jiaxin Zheng","Wonsuk Cha","Ross J. Harder","Ian K. Robinson","Jianguo Wen","Jun Biao Lu","Feng Ming Pan","Khalil Amine"],"date":"2022-06-08","cites":812,"source":"OpenAlex","zhAbstract":"同时利用阳离子和阴离子氧化还原的富锂富锰正极可显著提高电池能量密度，但电压衰减会造成持续的能量损失并阻碍商业化，其初始驱动力一直未明。研究采用具有纳米尺度灵敏度的原位相干 X 射线衍射成像，发现电池运行中纳米尺度应变和晶格位移不断累积。证据表明，这种累积驱动结构退化和氧损失，继而引发快速电压衰减。从原子结构、一次颗粒、多颗粒到电极的跨尺度表征显示，材料固有的非均匀性不可避免地引起有害的相位移和应变，常规掺杂或包覆难以消除。作者提出通过介观结构设计减轻晶格位移以及电化学和结构演化的不均匀性，从而稳定电压与容量。这些发现突出了晶格应变和位移对电压衰减的重要作用，为富锂富锰正极的规模化应用提供了研究方向。","serial":16,"score":15,"zh":"富锂层状氧化物正极材料结构退化的起源","file":"pdf/classics/s41586-022-04689-y.pdf"},"10.1038/s41586-025-08765-x":{"title":"Negative thermal expansion and oxygen-redox electrochemistry","doi":"10.1038/s41586-025-08765-x","journal":"Nature","authors":["Bao Qiu","Yuhuan Zhou","Haoyan Liang","Minghao Zhang","Kexin Gu","Tao Zeng","Zhou Zhou","Wen Wen","Ping Miao","Lunhua He","Yinguo Xiao","Sven Anders Burke","Zhaoping Liu","Ying Shirley Meng"],"date":"2025-04-16","cites":109,"source":"OpenAlex","zhAbstract":"材料的结构无序可通过热力学与电化学性质之间的复杂相互作用产生独特现象。氧氧化还原能突破容量上限，却也会诱发结构无序，降低电化学可逆性。传统的格林艾森关系将固体热膨胀系数与晶格非谐性联系起来，但氧活性材料中尚未厘清的动态无序–有序转变可能使该解释不再适用。研究发现，这类材料表现出显著的负热膨胀，热膨胀系数达 −14.4(2) × 10⁻⁶ °C⁻¹，源于热驱动的无序–有序转变。调节氧氧化还原行为可以精确控制热膨胀系数，也为设计零热膨胀功能材料提供了可行方法。研究还表明，电化学驱动力同样能使结构重新出现无序。调节截止电压后，根据放电电压变化估算，结构恢复率有望接近 100%。这为在电池运行过程中通过电化学手段使材料恢复初始状态、缓解电压衰减提供了新途径。","serial":17,"score":15,"zh":"负热膨胀与氧氧化还原电化学","file":"pdf/classics/s41586-025-08765-x.pdf"},"10.1038/s41586-025-09553-3":{"title":"Fast formation to reinforce lithium-rich cathodes","doi":"10.1038/s41586-025-09553-3","journal":"Nature","authors":["Mengjian Fan","Jiantao Li","Guiyang Gao","Benli Jiang","Longlong Fan","Q P Yuan","Yinggan Zhang","Hongfei Zheng","Saichao Li","Liang Lin","Zonghai Chen","Yang Ren","Liu Y","Wei He","Gaosheng Chen","Baisheng Sa","L S Wang","Jie Lin","Dong‐Liang Peng","Qingshui Xie"],"date":"2026-06-17","cites":19,"source":"OpenAlex","zhAbstract":"锂离子电池制造通常采用小倍率充放电循环进行化成，以建立稳定的电极–电解液界面，这一过程耗时较长。研究发现，对富锂层状氧化物正极而言，常规化成未必必要，甚至可能缩短电池寿命。快速化成则能降低生产成本，提高容量和稳定性。多尺度同步辐射表征显示，首次充电后的残余锂离子对后续结构演变和循环性能至关重要。由于贫锂基体本身较脆弱，深度脱锂会导致严重的结构退化和容量损失。快速化成保留的锂离子通过自钉扎效应抑制有害的晶格形变，加固储离子骨架，提高反应可逆性。将首次充电倍率从 0.2 C 提高到 2 C，可逆容量提高了 20%，循环寿命延长了 36% 以上。这一方法还可推广到其他电极体系，为提高电池生产效率提供思路。","serial":18,"score":15,"zh":"快速化成增强富锂层状正极材料的结构稳定性","file":"pdf/classics/s41586-025-09553-3.pdf"},"10.1038/s41560-023-01289-6":{"title":"A Li-rich layered oxide cathode with negligible voltage decay","doi":"10.1038/s41560-023-01289-6","journal":"Nature Energy","authors":["Dong Luo","He Sun Zhu","Yi Xia","Zijia Yin","Yan Fang Qin","Tianyi Li","Qinghua Zhang","Lin Gu","Yong Li Peng","Junwei Zhang","Kamila Magdalena Wiaderek","Yalan Huang","Tingting Yang","Yu Tang","Si Lan","Yang Ren","Wenquan Lu","Christopher Wolverton","Qi Liu"],"date":"2023-07-06","cites":403,"source":"OpenAlex","zhAbstract":"富锂富锰层状氧化物兼具高容量和低成本，是下一代锂离子电池的候选正极，但 Li₂MnO₃ 蜂窝结构不稳定造成的显著循环电压衰减仍阻碍应用。本文报道了一种电压衰减可忽略的无钴富锂富锰正极。材料由层状 LiTMO₂ 与多种堆垛方式的 Li₂MnO₃ 组分构成。位于 Li₂MnO₃ 锂层中的过渡金属（TM）离子形成盖帽，增强了蜂窝结构的稳定性。实验和计算表明，这种带盖帽的蜂窝结构在高电压循环后仍能保持，并抑制过渡金属迁移和氧损失。研究说明，从内部钉扎蜂窝结构可有效缓解长期困扰富锂富锰正极的电压衰减，为开发下一代高能量正极提供途径。","serial":19,"score":15,"zh":"电压衰减可忽略的富锂层状氧化物正极","file":"pdf/classics/s41560-023-01289-6.pdf"},"10.1038/s41563-022-01209-1":{"title":"Coupling structural evolution and oxygen-redox electrochemistry in layered transition metal oxides","doi":"10.1038/s41563-022-01209-1","journal":"Nature Materials","authors":["Donggun Eum","Byunghoon Kim","Jun‐Hyuk Song","Hyeokjun Park","Ho‐Young Jang","Sung Joo Kim","Sung‐Pyo Cho","Myeong Hwan Lee","Jae Hoon Heo","Jaehyun Park","Youngmin Ko","Sung Kwan Park","Jin‐Soo Kim","Kyungbae Oh","Dohoon Kim","Seok Ju Kang","Kisuk Kang"],"date":"2022-03-17","cites":322,"source":"OpenAlex","zhAbstract":"晶格氧氧化还原为提升可充电电池过渡金属氧化物的电化学性能提供了一条尚待深入探索的途径。然而，这一反应往往伴随不利的结构转变和持续的电化学性能衰退，阻碍了实际应用。本研究考察了层状过渡金属氧化物在电池短期和长期运行中局域结构变化与氧电化学行为的相互作用。研究表明，氧氧化还原活性和可逆性呈现出显著不同的演化规律，其根源在于动态嵌脱过程中阳离子的迁移机制不同。氧被氧化时，π 相互作用产生的稳定效应起初有助于维持氧反应的可逆性，并在没有阳离子迁移时占主导地位。随着循环进行，参与 π 相互作用的氧逐渐被参与 σ 相互作用的氧取代，后者会促使 O–O 二聚体形成并使结构失稳。更重要的是，层状过渡金属氧化物中不同的阳离子迁移路径决定了 π 相互作用向 σ 相互作用转变的动力学。这些发现进一步阐明了局域结构演化与氧电化学可逆性的关联，为开发氧活性层状电极材料提供了指导。","serial":21,"score":15,"file":"pdf/classics/s41563-022-01209-1.pdf"},"10.1038/s41563-022-01278-2":{"title":"Capturing dynamic ligand-to-metal charge transfer with a long-lived cationic intermediate for anionic redox","doi":"10.1038/s41563-022-01278-2","journal":"Nature Materials","authors":["Biao Li","Khagesh Kumar","Indrani Roy","Anatolii V. Morozov","Olga V. Emelyanova","Leiting Zhang","Tuncay Koç","Stéphanie Belin","Jordi Cabana","Rémi Dedryvère","Artem M. Abakumov","Jean‐Marie Tarascon"],"date":"2022-06-20","cites":195,"source":"OpenAlex","zhAbstract":"可逆阴离子氧化还原为开发高能量密度锂离子电池正极提供了新途径。这类反应的活化常被归因于配体到金属的电荷转移（LMCT），但由于缺少合适的模型材料，此前尚未得到充分的实验证实。研究发现，阳离子无序岩盐 Li₁.₁₇Ti₀.₅₈Ni₀.₂₅O₂ 激活阴离子氧化还原时会形成长寿命的 Ni³⁺/⁴⁺ 中间物种，在弛豫过程中可完全转变为 Ni²⁺。电化学分析与谱学定量证实，这一还原遵循动态 LMCT 过程（Ni³⁺/⁴⁺–O²⁻ → Ni²⁺–Oⁿ⁻）。该结果验证了此前的理论假设，有助于解释阴、阳离子氧化还原次序反转及电压滞后等现象，并为筛选能介导 LMCT 的阳离子、设计高容量电极提供依据。","serial":22,"score":15,"zh":"利用长寿命阳离子中间体捕获动态配体–金属电荷转移过程中的阴离子氧化还原机制","file":"pdf/classics/s41563-022-01278-2.pdf"},"10.1038/s41563-022-01467-z":{"title":"Inhibiting collective cation migration in Li-rich cathode materials as a strategy to mitigate voltage hysteresis","doi":"10.1038/s41563-022-01467-z","journal":"Nature Materials","authors":["Jianping Huang","Bin Ouyang","Yaqian Zhang","Liang Yin","Deok‐Hwang Kwon","Zijian Cai","Zhengyan Lun","Guobo Zeng","Mahalingam Balasubramanian","Gerbrand Ceder"],"date":"2023-01-26","cites":154,"source":"OpenAlex","zhAbstract":"富锂正极具有较高的能量密度，是很有前景的储能材料。然而，通常与过渡金属迁移相关的电压滞后限制了其能量效率及实际应用。研究发现，电压滞后与金属离子的集体迁移有关。通过引入部分无序，使各次迁移事件彼此独立，即使存在过渡金属离子迁移，也能获得具有高可逆容量的正极。作者以层状富锂铬锰氧化物验证了这一思路。在完全有序状态下，过渡金属集体迁入锂层，伴随超过 2.5 V 的显著电压滞后。利用部分无序扰乱集体迁移后，材料的比容量可超过 360 mAh g⁻¹，质量能量密度可超过 1,100 Wh kg⁻¹。研究表明，阳离子部分无序的正极能够容纳大规模的过渡金属迁移，从而将可选氧化还原电对的范围扩展至易迁移的阳离子。","serial":23,"score":15,"openPDF":"https://www.osti.gov/servlets/purl/1965253","file":"pdf/classics/s41563-022-01467-z.pdf"},"10.1038/s41563-023-01679-x":{"title":"Decoupling the roles of Ni and Co in anionic redox activity of Li-rich NMC cathodes","doi":"10.1038/s41563-023-01679-x","journal":"Nature Materials","authors":["Biao Li","Zengqing Zhuo","Leiting Zhang","Antonella Iadecola","Xu Gao","Jinghua Guo","Wanli Yang","Anatolii V. Morozov","Artem M. Abakumov","Jean‐Marie Tarascon"],"date":"2023-10-05","cites":270,"source":"OpenAlex","zhAbstract":"富锂镍锰钴层状氧化物因阴离子氧化还原带来的超高容量而备受关注。相比之下，阳离子氧化还原的作用尚未得到充分研究，限制了性能提升。研究通过系统比较 Li₁.₂Ni₀.₂Mn₀.₆O₂ 和 Li₁.₂Co₀.₄Mn₀.₄O₂，区分了镍和钴的作用。阳离子氧化还原产生的 Ni³⁺/⁴⁺ 和 Co⁴⁺ 均为中间物种，可通过配体到金属的电荷转移激活氧反应。与镍相比，钴更易促使过渡金属迁移，因而更能加快电荷转移。这会使阳离子反应贡献减小、氧反应贡献增大，同时导致更多 O₂ 释放、循环性能变差及更严重的电压衰减。研究据此提出以镍替代钴的组成优化方向，为高容量正极设计提供依据。","serial":24,"score":15,"zh":"解耦Ni和Co在富锂NMC正极阴离子氧化还原反应中的作用","file":"pdf/classics/s41563-023-01679-x.pdf"},"10.1038/s41563-024-01833-z":{"title":"Trapped O2 and the origin of voltage fade in layered Li-rich cathodes","doi":"10.1038/s41563-024-01833-z","journal":"Nature Materials","authors":["John‐Joseph Marie","Robert Alexander House","Gregory Jon Rees","Alex W. Robertson","Max Jenkins","Jun Chen","Stefano Agrestini","Mirian García‐Fernández","Ke‐Jin Zhou","Peter George Bruce"],"date":"2024-03-01","cites":346,"source":"OpenAlex","zhAbstract":"Li₁.₂Ni₀.₁₃Co₀.₁₃Mn₀.₅₄O₂ 等氧参与氧化还原的正极比仅依靠过渡金属反应的正极具有更高的能量密度，但长期循环时放电电压通常逐渐下降。此前研究表明，首次充电时 O²⁻ 氧化生成的 O₂ 分子被困在结构内部的纳米空腔中，随后放电时可完全还原为 O²⁻。本文发现，循环过程中 O²⁻/O₂ 反应可逆性下降和 O₂ 流失共同造成氧反应容量损失，进而引起电压衰减。封闭空腔在循环中长大，使越来越多受困 O₂ 失去电化学活性。空腔的尺寸和密度还会导致颗粒开裂，在表面形成开放空腔并释放 O₂。研究指出，形成 O₂ 的热力学驱动力可能是富锂正极中过渡金属迁移、空腔形成及随后电压衰减的根源。","serial":25,"score":15,"zh":"俘获的 O2 及层状富锂正极电压衰减的起源","file":"pdf/classics/s41563-024-01833-z.pdf","license":"by"},"10.1038/s41563-024-01873-5":{"title":"Phase segregation and nanoconfined fluid O2 in a lithium-rich oxide cathode","doi":"10.1038/s41563-024-01873-5","journal":"Nature Materials","authors":["Kit McColl","Samuel W. Coles","Pezhman Zarabadi–Poor","Benjamin J. Morgan","M. Saïful Islam"],"date":"2024-05-13","cites":133,"source":"OpenAlex","zhAbstract":"富锂氧化物正极循环时，原子无序化与纳米尺度结构重排会导致能量密度下降，而这两个过程都难以表征。研究结合第一性原理分子动力学与基于团簇展开的蒙特卡洛模拟，解析了典型层状富锂正极 Li₁.₂₋ₓMn₀.₈O₂ 中这两个过程的动力学和热力学。研究发现一条动力学可达、热力学有利的体相 O₂ 形成路径，由层间氧二聚驱动，并伴随锰迁移。充电末期，体相局部发生相分离，形成富 MnO₂ 区和贫锰纳米空腔，O₂ 分子以纳米限域流体的形式存在于空腔中。这些空腔连接成贯通网络，可能允许氧长程输运，并将体相 O₂ 的形成与表面失氧联系起来。结果表明，要维持高能量密度，需要从动力学上稳定富锂氧活性正极的体相结构。","serial":26,"score":15,"zh":"富锂氧化物正极中的相分离与纳米限域流体氧气","file":"pdf/classics/s41563-024-01873-5.pdf","license":"by"},"10.1038/s41563-025-02144-7":{"title":"Clarifying the origin of molecular O2 in cathode oxides","doi":"10.1038/s41563-025-02144-7","journal":"Nature Materials","authors":["Xu Dong Gao","Biao Li","Kurt Kummer","Andrey Y. Geondzhian","Dmitry A. Aksyonov","Rémi Dedryvère","Dominique Foix","Gwenaëlle Rousse","Mouna Ben Yahia","Marie‐Liesse Doublet","Artem M. Abakumov","Jean‐Marie Tarascon"],"date":"2025-03-10","cites":130,"source":"OpenAlex","zhAbstract":"阴离子氧化还原改变了锂离子电池正极的设计思路，但阴离子如何参与反应仍有争议。研究焦点从电子空穴、O–O 二聚逐渐转向高分辨共振非弹性 X 射线散射（RIXS）观察到的受困分子氧。作者发现，分子 O₂ 的 RIXS 信号并非富锂正极独有，在氧不参与氧化还原的氧化物中，即使束流照射仅 1 分钟也能稳定观察到。这提示分子氧与电压滞后和电压衰减没有直接关联。作者进一步指出，分子 O₂ 更可能源于 RIXS 的芯能级激发过程，而非电化学直接产物，需考虑束流激发导致类 M–(O–O) 物种解离的可能性。这可解释不同光束线能否观测到分子氧信号的分歧，并提示分子氧并非新型氧化物正极储能的驱动力。","serial":28,"score":15,"zh":"阐明正极氧化物中分子氧O₂的来源","file":"pdf/classics/s41563-025-02144-7.pdf"},"10.1038/s41565-024-01773-4":{"title":"Revealing the degradation pathways of layered Li-rich oxide cathodes","doi":"10.1038/s41565-024-01773-4","journal":"Nature Nanotechnology","authors":["Zhimeng Liu","Yuqiang Zeng","Junyang Tan","Hailong Wang","Yudong Zhu","Xin Geng","Peter Guttmann","Xu Hou","Yang Yang","Yunkai Xu","Peter Cloetens","Dong Zhou","Yinping Wei","Jun Biao Lu","Jie Li","Bilu Liu","Martin Winter","Robert M. Kostecki","Yuanjing Lin","Xin He"],"date":"2024-09-02","cites":141,"source":"OpenAlex","zhAbstract":"层状富锂过渡金属氧化物可利用过渡金属阳离子和氧阴离子的氧化还原贡献，因而有望用于高能量密度锂电池，但容量和电压逐渐衰减制约了应用。失氧和相变被视为主要因素，具体的结构劣化、化学重排及动力学和热力学效应仍不清楚。研究综合分析从单个原子到二次颗粒的形貌、结构和氧化态演化，通过纳米至微米尺度表征，识别出颗粒内部非均匀反应对应的不同结构演化路径。缓慢的电化学活化在整个颗粒内产生大量氧缺陷，引发渐进相变并形成纳米空腔。超快速嵌脱锂则引起以氧畸变为主的晶格位移、过渡金属离子溶出和锂位点变化。这些非均匀且不可逆的结构变化导致首次库仑效率偏低，并使颗粒在后续循环中持续开裂、膨胀。","serial":29,"score":15,"zh":"揭示层状富锂氧化物正极的衰减路径","file":"pdf/classics/s41565-024-01773-4.pdf"},"10.1038/s41560-018-0097-0":{"title":"Fundamental understanding and practical challenges of anionic redox activity in Li-ion batteries","doi":"10.1038/s41560-018-0097-0","journal":"Nature Energy","authors":["Gaurav Assat","Jean‐Marie Tarascon"],"date":"2018-04-09","cites":1785,"source":"OpenAlex","zhAbstract":"随着储能对锂离子电池的依赖加深，正极性能需要持续提升。此前，正极的电化学反应一直依靠过渡金属阳离子的氧化还原。阴离子氧化还原有望使容量接近翻倍，因而为正极设计开辟了新途径。然而，这一反应的根源以及能否在实际应用中充分发挥其潜力仍有待厘清。本文综述了如何激发可逆、稳定的阴离子氧化还原活性，分析了实际应用中的限制，并提出改进现有材料和设计新材料的可行途径。文章还结合目前占主流的镍基层状正极所带来的竞争，评估了这类材料的商业化前景。","serial":32,"score":15,"zh":"锂离子电池中阴离子氧化还原活性的基本理解与实际挑战","file":"pdf/classics/s41560-018-0097-0.pdf"},"10.1038/nmat4137":{"title":"Origin of voltage decay in high-capacity layered oxide electrodes","doi":"10.1038/nmat4137","journal":"Nature Materials","authors":["Sathiya Mariyappan","Artem M. Abakumov","Dominique Foix","Gwenaëlle Rousse","Kannadka Ramesha","Matthieu Saubanère","Marie‐Liesse Doublet","Hervé Vezin","C.P. Laisa","Annigere S. Prakash","Danielle Gonbeau","G. VanTendeloo","Jean‐Marie Tarascon"],"date":"2014-12-01","cites":959,"source":"OpenAlex","zhAbstract":"富锂层状氧化物 Li(1+x)Ni(y)Co(z)Mn(1−x−y−z)O₂ 的比容量超过 250 mAh g⁻¹，可使电池能量密度较当时的商用锂离子电池提高 15% 以上，但循环过程中会出现电压衰减。为查明原因，研究人员对结构相近的 Li₂RuO₃ 进行化学取代。富锂层状 Li₂Ru₁₋ᵧTiᵧO₃ 的比容量约为 240 mAh g⁻¹，同样表现出典型的电压衰减。透射电子显微镜和 X 射线光电子能谱表明，阳离子在金属层与锂层之间迁移是充放电过程的固有特征，会使更多金属离子被困在四面体间隙位。对 Li₂Ru₁₋ᵧSnᵧO₃ 和 Li₂RuO₃ 的进一步研究证实，受困离子与电压衰减相关，阳离子半径最大的体系衰减最慢。这一稳定出现的规律为开发能抑制电压衰减的高容量层状电极提供了化学设计思路。","serial":33,"score":15,"zh":"高容量层状氧化物电极电压衰减的起源","file":"pdf/classics/nmat4137.pdf"},"10.1038/s41467-017-02291-9":{"title":"Fundamental interplay between anionic/cationic redox governing the kinetics and thermodynamics of lithium-rich cathodes","doi":"10.1038/s41467-017-02291-9","journal":"Nature Communications","authors":["Gaurav Assat","Dominique Foix","Charles Delacourt","Antonella Iadecola","Rémi Dedryvère","Jean‐Marie Tarascon"],"date":"2017-12-20","cites":738,"source":"OpenAlex","zhAbstract":"可逆阴离子氧化还原重新激发了对高容量锂离子电池正极的探索。要实现应用，需要全面掌握其动力学、热力学与稳定性。研究采用对体相敏感的同步辐射谱学，证实典型富锂富锰层状正极中氧参与氧化还原，并阐明阴、阳离子共同补偿电荷的完整机制。多种电化学分析揭示了两者的相互作用如何影响反应迟缓、电压滞后大和电压衰减等问题。阳离子氧化还原速度快且无明显滞后，阴离子反应则较慢，氧化与还原电位也不同。氧处于充分氧化状态的时间越长，电压衰减越明显。这些发现有助于改进富锂正极，所用方法也可用于评价现有和新开发的阴离子氧化还原型高能量正极。","serial":34,"score":15,"zh":"阴离子阳离子氧化还原协同作用调控富锂正极动力学与热力学行为的基本规律","file":"pdf/classics/s41467-017-02291-9.pdf","license":"by"},"10.1038/s41557-021-00775-2":{"title":"Correlating ligand-to-metal charge transfer with voltage hysteresis in a Li-rich rock-salt compound exhibiting anionic redox","doi":"10.1038/s41557-021-00775-2","journal":"Nature Chemistry","authors":["Biao Li","Moulay Tahar Sougrati","Gwenaëlle Rousse","Anatolii V. Morozov","Rémi Dedryvère","Antonella Iadecola","Anatoliy Senyshyn","Leiting Zhang","Artem M. Abakumov","Marie‐Liesse Doublet","Jean‐Marie Tarascon"],"date":"2021-09-16","cites":211,"source":"OpenAlex","zhAbstract":"阴离子氧化还原能大幅提高锂离子电池正极的能量密度，但实际应用中的多种问题会抵消这一优势。其中，电压滞后的起源尚有争议。研究设计了富锂阳离子无序岩盐化合物 Li₁.₁₇Ti₀.₃₃Fe₀.₅O₂。该材料具有阴离子氧化还原活性和极大的电压滞后，铁在八面体位与四面体位之间的迁移部分可逆。原位和非原位谱学表明，非平衡（绝热）路径涉及 Fe³⁺/Fe⁴⁺ 和氧共同参与的氧化还原，而平衡（非绝热）路径仅涉及氧。研究进一步指出，从 O 2p 孤对电子态向 Fe 3d 态的电荷转移伴随缓慢的结构畸变，由此产生电压滞后。这一机制可解释多种富锂岩盐化合物不同的电压滞后特征。","serial":35,"score":15,"zh":"配体到金属电荷转移与具有阴离子氧化还原特性的富锂岩盐化合物电压滞后的关联","file":"pdf/classics/s41557-021-00775-2.pdf"},"10.1038/s41560-021-00780-2":{"title":"The role of O2 in O-redox cathodes for Li-ion batteries","doi":"10.1038/s41560-021-00780-2","journal":"Nature Energy","authors":["Robert Alexander House","John‐Joseph Marie","Miguel A. Pérez‐Osorio","Gregory Jon Rees","Édouard Boivin","Peter George Bruce"],"date":"2021-03-01","cites":456,"source":"OpenAlex","zhAbstract":"通过氧化正极中的氧离子在高电压下储存电荷，可提高锂离子电池的能量密度。然而，O²⁻ 氧化会引发体相不可逆的结构重排，使高电压平台消失，放电转至较低电压，同时表面会损失 O₂ 并发生致密化。本文评述已有氧氧化还原模型，并提出统一解释。O²⁻ 氧化生成 O₂，其中大部分被困在体相，少部分从表面逸出。该模型将已得到充分表征的表面氧气形成与析出过程延伸至颗粒内部，认为体相中受限于笼状空间的 O₂ 可以可逆地还原和氧化。基于这一认识，作者提出减轻氧反应诱发的不稳定性的实用策略，并探讨了实现高可逆性、高能量密度正极的途径。","serial":39,"score":15,"zh":"O2 在锂离子电池氧氧化还原正极中的作用","file":"pdf/classics/s41560-021-00780-2.pdf"},"10.1038/s41560-023-01211-0":{"title":"Delocalized electron holes on oxygen in a battery cathode","doi":"10.1038/s41560-023-01211-0","journal":"Nature Energy","authors":["Robert Alexander House","Gregory Jon Rees","Kit McColl","John‐Joseph Marie","Mirian García‐Fernández","Abhishek Nag","Ke‐Jin Zhou","Simon J. Cassidy","Benjamin J. Morgan","M. Saiful Islam","Peter George Bruce"],"date":"2023-02-16","cites":213,"source":"OpenAlex","zhAbstract":"过渡金属氧化物正极中的氧离子能在高电压下储存电荷，为提高电池能量密度提供了途径。但充电时，氧化后的氧离子会结合成被困在材料内的分子 O₂，使放电电压远低于充电电压，产生电压滞后。研究利用带状有序 Na₀.₆[Li₀.₂Mn₀.₈]O₂ 中过渡金属重排受到抑制的特点，捕捉了 O₂ 形成前 O²⁻ 上电子空穴的性质。空穴离域分布在与两个锰原子配位、沿过渡金属层呈带状排列的氧离子上。研究还追踪到，这些离域空穴态在数天内逐渐局域化，最终以受困分子 O₂ 的形式存在于结构中。明确氧离子上空穴态的本质，是实现真正可逆的高电压氧氧化还原正极的重要前提。","serial":41,"score":15,"zh":"电池正极材料中氧原子上的离域化电子空穴","file":"pdf/classics/s41560-023-01211-0.pdf"},"10.1038/s41560-020-00697-2":{"title":"First-cycle voltage hysteresis in Li-rich 3d cathodes associated with molecular O2 trapped in the bulk","doi":"10.1038/s41560-020-00697-2","journal":"Nature Energy","authors":["Robert Alexander House","Gregory Jon Rees","Miguel A. Pérez‐Osorio","John‐Joseph Marie","Édouard Boivin","Alex W. Robertson","Abhishek Nag","Mirian García‐Fernández","Ke‐Jin Zhou","Peter George Bruce"],"date":"2020-09-21","cites":644,"source":"OpenAlex","zhAbstract":"富锂正极有望用于下一代锂离子电池，但首圈充放电存在显著滞后，电压损失可达 1 V，导致能量密度降低。在 Na₀.₇₅[Li₀.₂₅Mn₀.₇₅]O₂ 等钠电正极中，这一现象可由颗粒内部空腔中受困分子氧的形成解释。本文表明，Li₁.₂Ni₀.₁₃Co₀.₁₃Mn₀.₅₄O₂ 也存在相同机制。共振非弹性 X 射线散射和 ¹⁷O 魔角旋转核磁共振表明，充电至 4.6 V（相对于 Li⁺/Li）时，颗粒内部 O²⁻ 氧化生成分子 O₂，而非过氧根 O₂²⁻。放电时，这些 O₂ 在较低的 3.75 V 才还原为 O²⁻，从而产生滞后。¹⁷O 核磁共振测得的体相 O₂ 含量与氧反应充电容量扣除表面少量氧损失后的估算值一致。体相受困和表面逸出的 O₂ 因而可共同解释氧的氧化还原行为。","serial":43,"score":15,"zh":"富锂3d过渡金属氧化物正极中体相捕获分子氧引起的首圈电压滞后","file":"pdf/classics/s41560-020-00697-2.pdf"},"10.1038/s41560-018-0184-2":{"title":"Nucleation of dislocations and their dynamics in layered oxide cathode materials during battery charging","doi":"10.1038/s41560-018-0184-2","journal":"Nature Energy","authors":["Andrej Singer","Minghao Zhang","Sunny Hy","Devin Cela","Chengcheng Fang","Thomas Andrew Wynn","Bao Qiu","Yonggao Xia","Zhiming Liu","Andrew Ulvestad","Nelson Hua","James Wingert","Haodong Liu","Michael Sprung","Alexey V. Zozulya","Evan Maxey","Ross J. Harder","Ying Shirley Meng","Oleg Shpyrko"],"date":"2018-07-16","cites":474,"source":"OpenAlex","zhAbstract":"富锂层状氧化物的容量较商用材料高出 50%，是下一代储能正极的重要候选材料。然而，电压衰减使额外容量难以有效利用，其背后机制也尚未厘清。研究利用工况三维布拉格相干衍射成像，直接观察到富锂层状氧化物纳米颗粒中可移动位错网络的形核。与传统层状氧化物相比，富锂材料更易形成位错，提示缺陷与电压衰减有关。作者从微观尺度揭示了不全位错的形成如何导致电压衰减，并据此设计和验证了一种恢复原有高电压特性的有效方法。这些结果表明富锂层状氧化物的电压衰减具有可逆性，也提示需要新的设计思路来改进具有氧氧化还原活性的材料。","serial":45,"score":15,"zh":"电池充电过程中层状氧化物正极材料中位错的形核及其动力学","file":"pdf/classics/s41560-018-0184-2.pdf"},"10.1038/ncomms12108":{"title":"Gas–solid interfacial modification of oxygen activity in layered oxide cathodes for lithium-ion batteries","doi":"10.1038/ncomms12108","journal":"Nature Communications","authors":["Bao Qiu","Minghao Zhang","Lijun Wu","Jun Wang","Yonggao Xia","Danna Qian","Haodong Liu","Sunny Hy","Yan Chen","Ke An","Yimei Zhu","Zhaoping Liu","Ying Shirley Meng"],"date":"2016-07-01","cites":758,"source":"OpenAlex","zhAbstract":"在锂离子电池高容量氧化物正极中，晶格氧既维持结构稳定，也影响电子和离子输运。研究设计了气–固界面反应，在保持富锂层状氧化物结构完整的同时均匀引入氧空位，从而精细调控氧活性。理论计算与实验表征表明，氧空位能在体相中提供有利于离子扩散的环境，并显著抑制表面气体释放。所得材料放电比容量达 301 mAh g⁻¹，首次库仑效率为 93.2%。循环 100 次后，可逆比容量仍达 300 mAh g⁻¹，且未见明显电压衰减。这项工作为下一代锂离子电池过渡金属氧化物中氧活性的系统设计和调控提供了依据。","serial":47,"score":15,"zh":"锂离子电池层状氧化物正极中氧活度的气固界面修饰","file":"pdf/classics/ncomms12108.pdf","license":"by"},"10.1016/j.mattod.2021.10.020":{"title":"Structural insights into composition design of Li-rich layered cathode materials for high-energy rechargeable battery","doi":"10.1016/j.mattod.2021.10.020","journal":"Materials Today","authors":["Chong Yin","Zhining Wei","Minghao Zhang","Bao Qiu","Yuhuan Zhou","Yinguo Xiao","Dong Zhou","Liang Yun","Cheng Li","Qingwen Gu","Wen Wen","Li Xiao","Xiaohui Wen","Zhepu Shi","Lunhua He","Ying Shirley Meng","Zhaoping Liu"],"date":"2021-11-13","cites":146,"source":"OpenAlex","zhAbstract":"富锂层状氧化物借助氧氧化还原获得超高容量，是高能量密度电池的重要候选正极。向层状结构中引入过量锂能形成类 Li₂MnO₃ 畴，并在热力学上提高氧反应活性，但要快速、充分地激活这些结构畴仍有困难。研究系统分析了富锂正极的结构特征，发现活化过程对钴的局域配位环境十分敏感。钴离子可以进入类 Li₂MnO₃ 畴并调节电子结构，促进首次充电活化，提高可逆容量。相比之下，这些畴中几乎没有镍离子，镍对活化的贡献也很小。作者讨论了组成优化方案，并证实畴内少量钴锰交换即可显著促进氧氧化还原的激活。这一发现明确了钴的关键作用，为开发高容量富锂层状正极提供了思路。","serial":48,"score":15,"zh":"高能充电电池富锂层状正极材料组成设计的结构思考","file":"pdf/classics/j.mattod.2021.10.020.pdf"},"10.1038/s41560-022-01036-3":{"title":"Origin and regulation of oxygen redox instability in high-voltage battery cathodes","doi":"10.1038/s41560-022-01036-3","journal":"Nature Energy","authors":["Xiang Liu","Gui‐Liang Xu","Venkata Surya Chaitanya Kolluru","Chen Zhao","Qingtian Li","Xinwei Zhou","Yuzi Liu","Liang Yin","Zengqing Zhuo","Amine Daali","Jingjing Fan","Wenjun Liu","Yang Ren","Wenqian Xu","Junjing Deng","Inhui Hwang","Dongsheng Ren","Xuning Feng","Cheng‐Jun Sun","Ling Huang","Tao Zhou","Ming Du","Zonghai Chen","Shi‐Gang Sun","Maria K. Y. Chan","Wanli Yang","Minggao Ouyang","Khalil Amine"],"date":"2022-06-02","cites":205,"source":"OpenAlex","zhAbstract":"高电压下的氧氧化还原可在传统过渡金属反应之外提供额外容量，为层状过渡金属氧化物等高能量正极开辟了新途径。然而，这些正极在循环中存在电压滞后、电压衰减和容量下降。单晶正极虽有改善，仍未解决这些问题。本文发现，单晶正极颗粒内部存在的畴界是氧氧化还原不稳定的根源。通过比较具有不同畴界结构的单晶正极，作者表明消除畴界可增强晶格氧的可逆反应，同时抑制不可逆释氧。这使电池在循环和热滥用条件下的结构退化显著减轻，机械完整性得到改善。通过畴界调控来稳定氧反应，为开发高能量、长寿命且安全的电池提供了可行途径。","serial":50,"score":15,"zh":"高电压电池正极材料中氧氧化还原不稳定性的起源与调控","file":"pdf/classics/s41560-022-01036-3.pdf"},"10.1038/s41563-025-02293-9":{"title":"An amorphous Li–V–O–F cathode with tetrahedral coordination and O–O formal redox at low voltage","doi":"10.1038/s41563-025-02293-9","journal":"Nature Materials","authors":["Kun Zhang","Tonghuan Yang","Tao Chen","Yali Yang","Zewen Jiang","Chuan Chang Gao","Yuxuan Zuo","Wukun Xiao","Dingguo Xia"],"date":"2025-07-22","cites":37,"source":"OpenAlex","zhAbstract":"锂离子电池需求持续增长，亟须开发高性能正极。以往研究主要集中在金属呈八面体配位、层状拓扑高度有序的晶态材料，忽略了其他结构或配位方式可能带来的性能优势。研究利用 X 射线衍射、共振非弹性 X 射线散射和 X 射线吸收近边谱，考察了具有四面体配位的非晶 Li–V–O–F 正极（a-LVOF）。结果表明，即使没有传统的八面体 Li–O–Li 构型，材料仍能在 4.1 V 的适中电压下发生 O–O 形式氧化还原。电化学非晶化使 VO₄ 单元随机分布，并产生分散的氧悬挂键，有利于 O–O 成键。a-LVOF 的比容量可达 230 mAh g⁻¹。研究揭示了非晶化正极中较低电压下的 O–O 形式氧化还原机制。","serial":52,"score":15,"zh":"具有四面体配位结构与低电压O–O氧化还原机制的非晶态Li–V–O–F正极材料","file":"pdf/classics/s41563-025-02293-9.pdf","license":"by-nc-nd"},"10.1038/s41467-020-18423-7":{"title":"Inhibition of oxygen dimerization by local symmetry tuning in Li-rich layered oxides for improved stability","doi":"10.1038/s41467-020-18423-7","journal":"Nature Communications","authors":["Fanghua Ning","Biao Li","Song Jin","Yuxuan Zuo","Huaifang Shang","Zimeng Zhao","Zhen Yu","Wangsheng Chu","Kun Zhang","Guang Hong Feng","Xiayan Wang","Dingguo Xia"],"date":"2020-10-02","cites":160,"source":"OpenAlex","zhAbstract":"氧氧化还原为富锂层状氧化物正极提供了高容量，但结构为适应该反应而发生的变化通常会导致 O–O 二聚，进而引发释氧和电化学性能下降。研究提出调节氧离子周围的局域对称性，使材料通过新的结构响应机制抑制 O–O 二聚。与常规 Li₂RuO₃ 相比，调控局域对称性后的 Li₂RuO₃ 在氧参与反应时主要通过 O–Ru–O 构型的伸缩来适应结构变化，避免了 O–O 二聚。这抑制了氧释放，显著提高循环稳定性，并使电压衰减几乎可以忽略。该机制为提高阴离子氧化还原稳定性提供了新思路，也拓展了高容量富锂层状氧化物的设计途径。","serial":53,"score":15,"zh":"通过局域对称性调控抑制富锂层状氧化物中的氧二聚化以提升结构稳定性","file":"pdf/classics/s41467-020-18423-7.pdf","license":"by"}}
const classics=Object.fromEntries(Object.values(classicData).sort((a,b)=>b.cites-a.cites).map((x,i)=>[x.doi,i+1]))
const modes=['最新文献','文献整理','知名研究人员','我的收藏','管理工作台','经典文献']
const aiLabel='AI 译稿，待人工审校'
const titleLine=x=>x.zh?'<div class="zh-title">'+LiteratureTitle.html(x.zh)+(x.zhSource?'<small> · '+E(x.zhSource)+'</small>':'')+'</div>':'<small>中文题名待补</small>'
const names=x=>Array.isArray(x.authors)?x.authors:String(x.authors||'').split(/[,;；]/).map(s=>s.trim())
const button=(txt,fn,on=false)=>'<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+E(txt)+'</button>'
function link(url,label){return /^https:\/\//.test(url)?'<a target="_blank" rel="noopener noreferrer" href="'+E(url)+'">'+E(label)+' ↗</a>':''}
function readClassic(n){
 const x=Object.values(classicData).find(v=>v.serial===n)
 if(!x?.file)return
 popup('<h3>'+E(x.title)+'</h3><a download href="'+E(x.file)+'">下载 PDF</a>　<a target="_blank" rel="noopener" href="'+E(x.file)+'">新窗口打开</a><iframe style="width:100%;height:68vh;border:0;margin-top:12px" title="论文 PDF" src="'+E(x.file)+'"></iframe>')
}
function pdfLinks(x){
 if(x.file)return button('预览 PDF','readClassic('+classicData[x.doi].serial+')')+' <a download href="'+E(x.file)+'">下载 PDF ↓</a> '+(x.license?link('https://creativecommons.org/licenses/'+x.license+'/4.0/','CC '+x.license.toUpperCase()+' 4.0'):'')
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
function change(m){if(m===4)return;if(m===5||location.hash==='#classics')history.replaceState(null,'',location.pathname+(m===5?'#classics':''));if(m===5||mode===5){$('sort').value=m===5?'cites':'date';asc=false;$('dir').textContent='降序 ↓'}mode=m;oxy=0;selected='';co='';state='';oa=false;$('q').value=appliedQuery='';limit=12;render();scrollTo(0,0)}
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
 $('info').textContent=(classic?'经典文献 · OpenAlex 被引快照 2026-12-21 · ':week?start+' 至 '+today+'（北京时间） · 已配置 '+W.length+' 本 · ':person?selected+' · 单位及标识为匹配线索 · 已核 '+results.filter(x=>match(x).status==='已核').length+' 篇 · ':admin?'仅仓库所有者可在 GitHub 发布 · ': '按期刊浏览'+(activeTopic?' · '+LiteratureTopics.labels[activeTopic]:'')+(from||to?' · '+(from&&to?from+'–'+to:from?from+' 年起':to+' 年及以前'):'')+' · ') + results.length+' 条结果'
 $('list').innerHTML=results.slice(0,classic?results.length:limit).map((x,i)=>{
 let a=person&&match(x)
 return '<article><div class="row">'+(classic?'<b style="color:#976218">被引排名 '+String(classics[x.doi.toLowerCase()]).padStart(2,'0')+'</b>':'')+'<span class="tag">'+E(x.journal)+'</span><small>'+E(x.date)+' · 引用 '+(x.cites??'—')+' · 相关度 '+x.score+'</small>'+(x.via?'<span class="tag">'+E(x.via)+'</span>':'')+(archive?'<span class="tag topic-pill">'+E(LiteratureTopics.labels[x.topic])+'</span>':'')+(x.picked?'◆ 精选':'')+'</div><h3>'+LiteratureTitle.html(x.title)+'</h3>'+titleLine(x)+'<p>'+E(names(x).join(', '))+'</p>'+inlineAbstract(x)+(a?'<p>'+E(a.positions||('第 '+(a.i+1)+' / '+names(x).length+' 位'))+' · '+E(a.status)+' '+E(a.ids)+(peers(x)?' · 共同署名候选 '+E(peers(x)):'')+'</p>'+button('确认','review('+i+',1)')+button('排除','review('+i+',2)')+button('待核','review('+i+',0)'):'')+'<div class="row">'+button('题录与附件','detail('+i+')')+link('https://doi.org/'+x.doi,'原文')+pdfLinks(x)+supplementalLinks(x)+button(fav[x.doi]?'★ 已收藏':'☆ 收藏','mark('+i+')',fav[x.doi])+'</div></article>'}).join('')+(!classic&&results.length>limit?button('加载更多','limit+=12;render()'):results.length?'':reversed?'<div class="panel">请先调整年份范围。</div>':'<div class="panel">暂无匹配论文。可放宽筛选条件后再试。</div>')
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
 let [config,manual,updates,status,baseTitles,scopeTitles,electrolyteTopics,supplements,abstractTranslations,abstractState,abstractHighlights,...parts]=await Promise.all([get('config.json'),data('papers.json'),data('updates.json'),data('status.json'),data('titles.json').catch(()=>null),get('titles-expanded.json?v=electrolyte1').catch(()=>null),get('electrolyte-topics.json?v=electrolyte1').catch(()=>({})),get('supplements.json?v=si2').catch(()=>({})),get('abstracts-zh.json?v=cn467').catch(()=>({})),get('abstracts-status.json?v=cn467').catch(()=>({})),get('abstracts-highlights.json?v=cn467').catch(()=>({})),...Array.from({length:9},(_,i)=>get('part'+i+'.json'))])
 const translated=baseTitles||scopeTitles?Object.assign(Object.create(null),baseTitles,scopeTitles):null
 J=config.journals;W=config.weekly;P=combine(mergePeople(config.people));curated=manual
 let [flags,...additions]=await loadOxygen();parts.push(...additions);let map=new Map(),titles=new Set()
 for(let x of [...updates,...parts.flat()]){
 if(flags[x.doi]){x.via='氧活性 · 题录命中';x.tags=(x.tags||'')+' 富锂 氧活性 '+flags[x.doi]}let t=norm(x.title);if(map.has(x.doi)||titles.has(t))continue
 map.set(x.doi,x);titles.add(t)}
 for(let x of manual)map.set(x.doi,{score:20,source:'精选',...map.get(x.doi),...x,picked:true})
 for(const [d,c] of Object.entries(classicData)){
 const existing=map.get(d)||{}
 const x={...c,...existing,doi:d,source:'OpenAlex',cites:c.cites,zhAbstract:c.zhAbstract,abstractTranslation:{method:c.file?'据 PDF 原文摘要翻译 · AI 译稿，待人工审校':'AI 归纳，待人工审校',url:c.file?new URL(c.file,location.href).href:'https://doi.org/'+d},file:c.file,license:c.license}
 if(c.file)x.pdf=new URL(c.file,location.href).href
 else if(c.openPDF)x.pdf=c.openPDF
 map.set(d,x)
 }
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
