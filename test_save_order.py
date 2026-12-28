import unittest
from mysql_wsgi import parse_order,save_order
class Cursor:
 def __init__(self):self.calls=[]
 def execute(self,sql,args):self.calls.append((sql,args))
 def executemany(self,sql,rows):self.calls.extend((sql,r) for r in rows)
 def close(self):pass
class FakeDB:
 def __init__(self):self.cursor_obj=Cursor();self.commits=0;self.rollbacks=0
 def cursor(self):return self.cursor_obj
 def start_transaction(self):pass
 def commit(self):self.commits+=1
 def rollback(self):self.rollbacks+=1
class TestSave(unittest.TestCase):
 def test_multi_store_persist_transaction(self):
  products={('store_98','a'):{'name':'Meal','unit':'piece','price_piasters':10000},('store_hadeer','b'):{'name':'Bread','unit':'piece','price_piasters':250}}
  d={'name':'Test User','phone':'01012345678','address':'Address long enough','zone':'hai2','items':[{'storeId':'store_98','productId':'a','qty':2},{'storeId':'store_hadeer','productId':'b','qty':3}]}
  parsed=parse_order(d,lambda s,p:products.get((s,p)));db=FakeDB();oid=save_order(db,parsed)
  self.assertEqual(len(oid),32);self.assertEqual(db.commits,1);self.assertEqual(db.rollbacks,0)
  self.assertEqual(sum('INSERT INTO store_orders' in q for q,_ in db.cursor_obj.calls),2)
  self.assertEqual(sum('INSERT INTO order_items' in q for q,_ in db.cursor_obj.calls),2)
if __name__=='__main__':unittest.main()
