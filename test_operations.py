import unittest,tempfile,time
from pathlib import Path
from operations import Service,Fault
from server import CATALOG
class Workflow(unittest.TestCase):
 def setUp(self):
  self.t=tempfile.TemporaryDirectory();self.s=Service(Path(self.t.name)/'work.db')
  self.admin=self.s.create_user('admin1','AdminPassphrase123!','admin')
  self.customer=self.s.create_user('client1','ClientPassphrase123!')
  self.driver=self.s.create_user('driver1','DriverPassphrase123!','driver')
  self.store=next(x for x in CATALOG if CATALOG[x]);self.pid=CATALOG[self.store][0]['id']
  self.owner=self.s.create_user('owner1','OwnerPassphrase123!','owner',self.store)
  self.a={'id':self.admin,'role':'admin','store_id':None}
  self.c={'id':self.customer,'role':'customer','store_id':None}
  self.o={'id':self.owner,'role':'owner','store_id':self.store}
  self.d={'id':self.driver,'role':'driver','store_id':None}
 def tearDown(self):self.t.cleanup()
 def job(self):return self.s.create_jobs(self.c,[{'storeId':self.store,'productId':self.pid,'qty':1,'price':0}],CATALOG)[0]['id']
 def test_login(self):
  token=self.s.login('client1','ClientPassphrase123!');self.assertEqual(self.s.identity(token)['id'],self.customer)
  with self.assertRaises(Fault):self.s.login('client1','wrong')
 def test_roles(self):
  with self.assertRaises(Fault):self.s.create_jobs(self.o,[{'storeId':self.store,'productId':self.pid,'qty':1}],CATALOG)
  j=self.job()
  with self.assertRaises(Fault):self.s.transition(self.c,j,'accepted')
  with self.assertRaises(Fault):self.s.get_job(self.d,j)
 def test_full_delivery(self):
  j=self.job();self.s.transition(self.o,j,'accepted');self.s.transition(self.o,j,'ready')
  self.s.transition(self.a,j,'assigned',self.driver)
  self.s.transition(self.d,j,'picked_up');self.s.transition(self.d,j,'delivered')
  self.assertEqual(self.s.get_job(self.c,j)['status'],'delivered')
 def test_busy_driver(self):
  j=self.job();j2=self.job()
  for x in (j,j2):self.s.transition(self.o,x,'accepted');self.s.transition(self.o,x,'ready')
  self.s.transition(self.a,j,'assigned',self.driver)
  with self.assertRaisesRegex(Fault,'busy'):self.s.transition(self.a,j2,'assigned',self.driver)
  self.s.transition(self.d,j,'picked_up');self.s.transition(self.d,j,'delivered')
  self.s.transition(self.a,j2,'assigned',self.driver)
 def test_coupon(self):
  self.s.add_coupon(self.a,'HELLO10',10,1,int(time.time())+300)
  result=self.s.create_jobs(self.c,[{'storeId':self.store,'productId':self.pid,'qty':1}],CATALOG,'HELLO10')
  self.assertEqual(len(result),1)
  with self.assertRaises(Fault):self.s.create_jobs(self.c,[{'storeId':self.store,'productId':self.pid,'qty':1}],CATALOG,'HELLO10')
 def test_invalid_quantity(self):
  with self.assertRaises(Fault):self.s.create_jobs(self.c,[{'storeId':self.store,'productId':self.pid,'qty':0}],CATALOG)
 def test_no_chat_other_stores(self):
  j=self.job()
  if not self.store.lower().startswith('pharmacy'):
   with self.assertRaises(Fault):self.s.message(self.c,j,'test')
if __name__=='__main__':unittest.main()
