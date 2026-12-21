import unittest
from electrolyte_scope import classify, subtype, verified

class ElectrolyteScopeTest(unittest.TestCase):
    def test_formula_and_cell_validation(self):
        title='Minimized Li<sup>+</sup> Coordinating Effect Enables 4.7 V-Class Li1.2Mn0.53Ni0.20Co0.07O2-Li Batteries'
        abstract='We report a fluorinated ester electrolyte with weakened solvation. The LRMO cells show 85% capacity retention after 450 cycles.'
        self.assertTrue(verified(title,abstract))
        self.assertEqual(subtype(title,abstract),'溶剂化')
        self.assertFalse(verified(title,'Only a theoretical solvation study is discussed.'))
    def test_alternate_names_and_cell_types(self):
        self.assertTrue(verified('Weakly Solvating Electrolyte to Enable Lithium- and Manganese-Rich Cathode-Based Li-Ion Batteries','The all-fluorinated electrolyte reduced transition metal dissolution in Li- and Mn-rich cathode/graphite cells.'))
        self.assertTrue(verified('Cosolvent and additive chemistry toward ultrastable Li-rich batteries','Our electrolyte enables Li||LRMO cells to maintain 95% capacity after 200 cycles at 4.8 V.'))
        self.assertTrue(verified('Dual additives for lithium-rich layered cathodes','Pouch cells using the electrolyte retain 80% capacity.'))
        self.assertEqual(subtype('Dual additives for lithium-rich layered cathodes','Pouch cells using the electrolyte retain 80% capacity.'),'添加剂')
    def test_reject_ordinary_high_voltage_electrolyte(self):
        self.assertFalse(verified('Nonflammable high voltage electrolyte for NMC811 cells','We report an electrolyte for Li||NMC811 cells. Cells deliver 180 mAh per gram.'))
        self.assertFalse(verified('Lithium-rich porous aromatic framework polymer electrolyte','An electrolyte additive was explored in nickel-rich cathodes. Pouch cells maintained capacity retention.'))
        self.assertFalse(verified('A novel halide solid electrolyte for all-solid-state batteries','We design an electrolyte for Li-rich layered cathodes. Cells deliver 150 mAh per gram.'))
        self.assertFalse(verified('A review of electrolyte additives for Li-rich cathodes','Electrolyte additive studies show substantial capacity retention in pouch cells.'))
        self.assertFalse(verified('Carbon coating for high voltage lithium-rich cathodes','Coated cells show 90% capacity retention in commercial electrolyte.'))
    def test_dedup(self):
        titled=dict(doi='10.1000/electrolyte-test',title='Electrolyte additive for lithium-rich manganese-based cathodes')
        real='We report an electrolyte additive for lithium-rich cathodes. Our coin cells have good capacity retention and cycle stability.'
        self.assertEqual(len(classify([(titled,real,False),(titled,real,False),(titled,'',False)])),1)

if __name__=='__main__':unittest.main()
