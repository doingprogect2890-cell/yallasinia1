import unittest,tempfile,os
from pathlib import Path
import server
class OrderTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();server.DB=Path(self.tmp.name)/'test.db';server.init()
 def tearDown(self):self.tmp.cleanup()
 def test_valid(self):
  store=next(k for k,v in server.CATALOG.items() if v)
  product=server.CATALOG[store][0]
  lines,total=server.calculate([{'storeId':store,'productId':product['id'],'qty':2}])
  self.assertEqual(total,2*server.money(product['price']))
 def test_tampered_price_ignored(self):
  store=next(k for k,v in server.CATALOG.items() if v)
  product=server.CATALOG[store][0]
  _,total=server.calculate([{'storeId':store,'productId':product['id'],'qty':1,'price':0}])
  self.assertEqual(total,server.money(product['price']))
 def test_bad_quantity(self):
  store=next(k for k,v in server.CATALOG.items() if v)
  with self.assertRaises(ValueError):server.calculate([{'storeId':store,'productId':server.CATALOG[store][0]['id'],'qty':-1}])
 def test_unknown_product(self):
  with self.assertRaises(ValueError):server.calculate([{'storeId':'fake','productId':'fake','qty':1}])
 def test_database(self):
  with server.connect() as c:self.assertEqual(c.execute('SELECT count(*) FROM orders').fetchone()[0],0)
if __name__=='__main__':unittest.main()
