import unittest
from rich_scope import evidence, ep_queries, new_records, tidy

class ScopeTest(unittest.TestCase):
    def test_explicit_and_formula(self):
        for title in [
            'Overstoichiometric lithium layered oxide positive electrodes',
            'Li and Mn rich cathodes for high energy cells',
            '富锂锰基层状氧化物正极材料',
            'Electrochemical activation of Li₂MnO₃ cathodes',
            'Rare performance in Li[Li1/3Mn2/3]O2 positive electrodes',
            'Layered Li1+xTM1-xO2 cathodes for lithium batteries',
            'Redox Chemistry of a Lithium-Excess Disordered-Rocksalt Oxyfluoride Cathode: Li2Mn0.625Nb0.375O2F',
            'Partial ordering in overlithiated rocksalt cathodes',
            'Anion redox of Li<sub>1.3</sub>Nb<sub>0.3</sub>Mn<sub>0.4</sub>O<sub>2</sub> cathodes',
        ]:
            with self.subTest(title=title):
                flag=evidence(title)
                self.assertIsNotNone(flag)
                self.assertNotIn('待核',flag[0])
    def test_electrolyte_paper_recognized_from_formula_only(self):
        title=('Minimized Li<sup>+</sup> Coordinating Effect Enables 4.7 V-Class '
               'Li <sub>1.2</sub> Mn <sub>0.53</sub> Ni <sub>0.20</sub> Co <sub>0.07</sub> O <sub>2</sub>-Li Batteries')
        self.assertEqual(evidence(title),('富锂锰基正极','题名化学式'))
        self.assertIsNone(evidence('Minimized Li+ coordination for Li||Cu batteries'))
        self.assertIsNone(evidence('High-voltage LiNi0.8Mn0.1Co0.1O2-Li batteries'))
    def test_guardrails(self):
        for title in [
            'Interfacial Electronic Regulation Enables Reversible Oxygen Electrochemistry for Photo-Assisted Lithium-Oxygen Batteries',
            'Oxygen redox of carbon cathodes in lithium-sulfur batteries',
            'High performance single crystal Ni-rich NCM cathodes for lithium-ion batteries',
            'Optimization of Lithium Excess in NMC811 (LiNi 0.8 Mn 0.1 Co 0.1 O 2) Cathode Materials for Lithium-Ion Battery Applications',
            'Oxygen reduction reaction on manganese catalysts for fuel cells',
            'Sodium-ion batteries with oxygen redox in manganese-rich layered cathodes',
            'Cardiac ion channels in circulating macrophages',
            'Electrolyte analysis in high voltage cells',
            'A Li2CO3 additive for high capacity batteries',
        ]:
            with self.subTest(title=title):
                self.assertIsNone(evidence(title,body_hit=True))
        self.assertIsNone(evidence('Oxygen reduction in fuel-cell catalysis','Lithium-rich manganese layered oxide cathodes are a separate literature.'))
    def test_review_only_and_abstract(self):
        self.assertIn('待核',evidence('Lattice oxygen oxidation in manganese-rich layered cathodes for lithium batteries')[0])
        self.assertEqual(evidence('Manganese-rich layered cathodes',body_hit=True)[1],'正文索引')
        self.assertEqual(evidence('Negative thermal expansion and oxygen-redox electrochemistry','Lithium-rich layered cathode materials with reversible oxygen redox.')[1],'摘要')
        self.assertEqual(tidy('Li<sub>1.2</sub>Mn₀.₆Ni₀.₂O₂'),'li1.2mn0.6ni0.2o2')
        self.assertTrue(any(body for _,body in ep_queries()))
    def test_dedup(self):
        paper=dict(title='Overstoichiometric lithium layered oxide positive electrodes of synthetic fixture sample QQZZ',doi='10.1000/rich-scope-fixture-qqzz',date='2024-01-03',journal='Journal of Power Sources',source='Crossref',authors=[])
        results=new_records([(paper,'',False),(dict(paper,doi='10.1000/rich-scope-fixture-dup'),' ',False),(dict(paper,pdf='https://example.org/article.pdf'),' ',False)])
        self.assertEqual(len(results),1)
        self.assertEqual(results[0]['pdf'],'https://example.org/article.pdf')

if __name__=='__main__':unittest.main()
