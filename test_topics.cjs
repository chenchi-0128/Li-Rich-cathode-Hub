const assert=require('node:assert/strict')
const {classify,labels}=require('./topics')
const cases=[
 ['mechanism','Negative thermal expansion and oxygen-redox electrochemistry',{doi:'10.1038/s41586-025-08765-x'}],
 ['mechanism','Origin of structural degradation in Li-rich layered oxide cathode'],
 ['mechanism','Elucidating anionic oxygen activity in lithium-rich layered oxides'],
 ['mechanism','Voltage decay and redox asymmetry mitigation by reversible cation migration in lithium-rich layered oxide electrodes'],
 ['modification','Mitigating Voltage Decay of Li-Rich Mn-Based Cathode Materials via Locally Superlithiated Nanodomains.'],
 ['modification','W/Na co-doping enhances local lattice oxygen stability of Li1.2Mn0.54Ni0.13Co0.13O2 cathode materials'],
 ['modification','Multifunctional Surface Engineering Enables Chemomechanical Stabilization of Li-Rich Layered Oxides.'],
 ['modification','Microwave-Assisted Vacancy Synthesis Enhancing the Anionic Redox Activity in Li-Rich Cathodes.'],
 ['electrolyte','Minimized Li⁺ Coordinating Effect Enables 4.7 V-Class Li₁.₂Mn₀.₅₃Ni₀.₂₀Co₀.₀₇O₂–Li Batteries',{tags:'富锂电解液 溶剂化'}],
 ['unclassified','New electrolyte design for Li-rich layered oxide cathodes'], // no confirmed composition/test evidence yet
 ['unclassified','Cardiac potassium channels in a cell'],
 ['unclassified','Sodium-ion batteries with oxygen redox in manganese-rich layered cathodes'],
 ['unclassified','Lithium-rich porous aromatic framework electrolyte for asymmetric lithium batteries']
]
for(const [expected,title,extra] of cases)assert.equal(classify({title,...extra}),expected,title)
assert.deepEqual(Object.values(labels),['正极机理','正极改性','电解液适配','待归类'])
console.log(cases.length,'classification and nonclassification cases passed')
