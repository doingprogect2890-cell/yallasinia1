import unittest
from mysql_wsgi import parse_order,Invalid
PRODUCTS={('store_98','a'):{'name':'طعام','unit':'piece','price_piasters':12000},('store_hadeer','b'):{'name':'عيش','unit':'kg','price_piasters':8000}}
def lookup(s,p):return PRODUCTS.get((s,p))
def payload():return {'name':'عميل اختبار','phone':'01012345678','address':'عنوان اختبار مفصل','zone':'hai2','items':[{'storeId':'store_98','productId':'a','qty':2},{'storeId':'store_hadeer','productId':'b','qty':0.5}]}
class TestOrders(unittest.TestCase):
 def test_multi_store_total(self):
  r=parse_order(payload(),lookup);self.assertEqual(len(r['groups']),2);self.assertEqual(r['subtotal'],28000);self.assertEqual(r['service'],840);self.assertEqual(r['total'],31840)
 def test_price_tampering_ignored(self):
  a=payload();a['items'][0]['price']=0;self.assertEqual(parse_order(a,lookup)['total'],31840)
 def test_bad_quantity(self):
  a=payload();a['items'][0]['qty']=-1
  with self.assertRaises(Invalid):parse_order(a,lookup)
 def test_pharmacy_disabled(self):
  a=payload();a['items'][0]['storeId']='pharmacy_1'
  with self.assertRaises(Invalid):parse_order(a,lookup)
 def test_invalid_phone(self):
  a=payload();a['phone']='123'
  with self.assertRaises(Invalid):parse_order(a,lookup)
 def test_unknown_product(self):
  a=payload();a['items'][0]['productId']='none'
  with self.assertRaises(Invalid):parse_order(a,lookup)
if __name__=='__main__':unittest.main()
