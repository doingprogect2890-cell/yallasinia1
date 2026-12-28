"""Backend workflow primitives. No real payment or external notifications."""
import sqlite3, secrets, hashlib, hmac, time, re, json
from pathlib import Path
from contextlib import contextmanager

class Fault(ValueError): pass
ROLES={'admin','owner','driver','customer','pharmacy'}
ACTIVE=('assigned','picked_up')

def hash_password(password, salt=None):
    if not isinstance(password,str) or len(password)<12 or len(password)>128: raise Fault('password must be 12-128 characters')
    salt=salt or secrets.token_bytes(16)
    return salt.hex()+':'+hashlib.pbkdf2_hmac('sha256',password.encode(),salt,350000).hex()
def check_password(password,stored):
    try:
        salt,digest=stored.split(':');return hmac.compare_digest(hashlib.pbkdf2_hmac('sha256',password.encode(),bytes.fromhex(salt),350000),bytes.fromhex(digest))
    except (ValueError,TypeError):return False
class Service:
 def __init__(self,path):
    self.path=str(path);self.init()
 @contextmanager
 def conn(self):
    c=sqlite3.connect(self.path,timeout=10,isolation_level=None)
    c.execute('PRAGMA foreign_keys=ON');c.execute('PRAGMA busy_timeout=10000')
    try:yield c
    finally:c.close()
 def init(self):
    with self.conn() as c:
      c.executescript('''CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY, username TEXT UNIQUE NOT NULL, password TEXT NOT NULL, role TEXT NOT NULL, store_id TEXT, enabled INTEGER NOT NULL DEFAULT 1);
      CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL,expires INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id));
      CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, customer_id TEXT NOT NULL,store_id TEXT NOT NULL,driver_id TEXT,status TEXT NOT NULL DEFAULT 'new', total_piasters INTEGER NOT NULL,created_at INTEGER NOT NULL, FOREIGN KEY(customer_id) REFERENCES users(id));
      CREATE TABLE IF NOT EXISTS job_lines(job_id TEXT NOT NULL,product_id TEXT NOT NULL,qty INTEGER NOT NULL,unit_piasters INTEGER NOT NULL, FOREIGN KEY(job_id) REFERENCES jobs(id));
      CREATE TABLE IF NOT EXISTS messages(id TEXT PRIMARY KEY,job_id TEXT NOT NULL,sender_id TEXT NOT NULL,body TEXT NOT NULL,created_at INTEGER NOT NULL, FOREIGN KEY(job_id) REFERENCES jobs(id));
      CREATE TABLE IF NOT EXISTS coupons(code TEXT PRIMARY KEY,discount_percent INTEGER NOT NULL,max_uses INTEGER NOT NULL,uses INTEGER NOT NULL DEFAULT 0,expires INTEGER NOT NULL);''')
 def create_user(self,username,password,role='customer',store_id=None):
    if not isinstance(username,str) or not re.fullmatch('[a-zA-Z0-9_.@-]{3,80}',username):raise Fault('invalid username')
    if role not in ROLES:raise Fault('invalid role')
    if role in ('owner','pharmacy') and not store_id:raise Fault('store required')
    uid=secrets.token_hex(16)
    with self.conn() as c:
     try:c.execute('INSERT INTO users(id,username,password,role,store_id) VALUES(?,?,?,?,?)',(uid,username,hash_password(password),role,store_id))
     except sqlite3.IntegrityError:raise Fault('username exists')
    return uid
 def login(self,username,password):
    with self.conn() as c:
     row=c.execute('SELECT id,password,enabled FROM users WHERE username=?',(username,)).fetchone()
     if not row or not row[2] or not check_password(password,row[1]):raise Fault('invalid credentials')
     token=secrets.token_urlsafe(32);c.execute('INSERT INTO sessions VALUES(?,?,?)',(hashlib.sha256(token.encode()).hexdigest(),row[0],int(time.time())+8*3600));return token
 def identity(self,token):
    if not token:raise Fault('authentication required')
    with self.conn() as c:
     r=c.execute('SELECT u.id,u.role,u.store_id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>? AND u.enabled=1',(hashlib.sha256(token.encode()).hexdigest(),int(time.time()))).fetchone()
     if not r:raise Fault('invalid session')
     return {'id':r[0],'role':r[1],'store_id':r[2]}
 def create_jobs(self,actor,lines,catalog,code=None):
    if actor['role']!='customer':raise Fault('customer only')
    if not isinstance(lines,list) or not 1<=len(lines)<=80:raise Fault('invalid cart')
    grouped={}
    for line in lines:
     if not isinstance(line,dict):raise Fault('invalid line')
     store,pid,qty=line.get('storeId'),line.get('productId'),line.get('qty')
     if type(qty)!=int or not 1<=qty<=100 or not isinstance(store,str) or not isinstance(pid,str):raise Fault('invalid quantity or item')
     product=next((x for x in catalog.get(store,[]) if x['id']==pid),None)
     if not product or 'custom' in pid or 'cake' in pid or 'تورتة' in product['name']:raise Fault('unpriced product')
     from decimal import Decimal,ROUND_HALF_UP
     price=int((Decimal(str(product['price']))*100).quantize(Decimal('1'),rounding=ROUND_HALF_UP))
     grouped.setdefault(store,[]).append((pid,qty,price))
    with self.conn() as c:
     c.execute('BEGIN IMMEDIATE')
     discount=0
     if code:
      row=c.execute('SELECT discount_percent,max_uses,uses,expires FROM coupons WHERE code=?',(code,)).fetchone()
      if not row or row[2]>=row[1] or row[3]<int(time.time()):raise Fault('invalid coupon')
      discount=row[0];c.execute('UPDATE coupons SET uses=uses+1 WHERE code=?',(code,))
     result=[]
     for store,entries in grouped.items():
      oid=secrets.token_hex(16);subtotal=sum(q*p for _,q,p in entries);total=subtotal*(100-discount)//100
      c.execute('INSERT INTO jobs(id,customer_id,store_id,total_piasters,created_at) VALUES(?,?,?,?,?)',(oid,actor['id'],store,total,int(time.time())))
      c.executemany('INSERT INTO job_lines VALUES(?,?,?,?)',[(oid,pid,qty,price) for pid,qty,price in entries]);result.append({'id':oid,'storeId':store,'totalEGP':total/100})
     c.execute('COMMIT');return result
 def get_job(self,actor,job_id):
    with self.conn() as c:
     row=c.execute('SELECT id,customer_id,store_id,driver_id,status,total_piasters FROM jobs WHERE id=?',(job_id,)).fetchone()
     if not row:raise Fault('order not found')
     allowed=actor['role']=='admin' or row[1]==actor['id'] or row[3]==actor['id'] or (actor['role'] in ('owner','pharmacy') and actor['store_id']==row[2])
     if not allowed:raise Fault('access denied')
     return {'id':row[0],'storeId':row[2],'driverId':row[3],'status':row[4],'totalEGP':row[5]/100}
 def transition(self,actor,job_id,status,driver_id=None):
    with self.conn() as c:
     c.execute('BEGIN IMMEDIATE')
     row=c.execute('SELECT customer_id,store_id,driver_id,status FROM jobs WHERE id=?',(job_id,)).fetchone()
     if not row:raise Fault('order not found')
     customer,store,driver,old=row
     owner=actor['role'] in ('owner','pharmacy') and actor['store_id']==store
     admin=actor['role']=='admin'
     if status=='accepted' and old=='new' and (owner or admin):pass
     elif status=='ready' and old=='accepted' and (owner or admin):pass
     elif status=='assigned' and old=='ready' and admin:
      r=c.execute('SELECT role,enabled FROM users WHERE id=?',(driver_id,)).fetchone()
      if not r or r!=('driver',1):raise Fault('invalid driver')
      busy=c.execute("SELECT 1 FROM jobs WHERE driver_id=? AND status IN ('assigned','picked_up')",(driver_id,)).fetchone()
      if busy:raise Fault('driver busy')
      driver=driver_id
     elif status=='picked_up' and old=='assigned' and (admin or (actor['role']=='driver' and actor['id']==driver)):pass
     elif status=='delivered' and old=='picked_up' and (admin or (actor['role']=='driver' and actor['id']==driver)):pass
     elif status=='cancelled' and old in ('new','accepted') and (admin or actor['id']==customer):pass
     else:raise Fault('invalid transition or permission')
     c.execute('UPDATE jobs SET status=?,driver_id=? WHERE id=?',(status,driver,job_id));c.execute('COMMIT')
     return self.get_job(actor,job_id)
 def message(self,actor,job_id,body):
    job=self.get_job(actor,job_id)
    if not job['storeId'].lower().startswith('pharmacy') and 'صيدل' not in job['storeId'].lower():raise Fault('chat only for pharmacies')
    if not isinstance(body,str) or not 1<=len(body.strip())<=1000:raise Fault('invalid message')
    with self.conn() as c:c.execute('INSERT INTO messages VALUES(?,?,?,?,?)',(secrets.token_hex(16),job_id,actor['id'],body.strip(),int(time.time())))
 def add_coupon(self,actor,code,percent,max_uses,expires):
    if actor['role']!='admin':raise Fault('admin only')
    if not isinstance(code,str) or not re.fullmatch('[A-Z0-9]{4,20}',code) or type(percent)!=int or not 1<=percent<=80 or type(max_uses)!=int or not 1<=max_uses<=100000 or type(expires)!=int or expires<=int(time.time()):raise Fault('invalid coupon')
    with self.conn() as c:c.execute('INSERT INTO coupons(code,discount_percent,max_uses,expires) VALUES(?,?,?,?)',(code,percent,max_uses,expires))
