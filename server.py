"""Standalone experimental API for Yalla Sina; legacy pages are not yet integrated."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse
import json, sqlite3, secrets, os, threading, re
from decimal import Decimal, ROUND_HALF_UP
ROOT=Path(__file__).resolve().parent
CATALOG=json.loads((ROOT/'catalog.json').read_text(encoding='utf-8'))
DB=Path(os.environ.get('YS_DB',str(ROOT/'orders.sqlite3')))
LOCK=threading.RLock()
MAX_BODY=50000

def money(v):
    return int((Decimal(str(v))*100).quantize(Decimal('1'),rounding=ROUND_HALF_UP))
def connect():
    c=sqlite3.connect(DB,timeout=10)
    c.execute('PRAGMA foreign_keys=ON')
    return c
def init():
    with connect() as c:
        c.execute('CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, access_token TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, address TEXT NOT NULL, total_piasters INTEGER NOT NULL, status TEXT NOT NULL DEFAULT "new", created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)')
        c.execute('CREATE TABLE IF NOT EXISTS order_items (order_id TEXT NOT NULL, store_id TEXT NOT NULL, product_id TEXT NOT NULL, qty INTEGER NOT NULL, unit_piasters INTEGER NOT NULL, FOREIGN KEY(order_id) REFERENCES orders(id))')
        c.execute('CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id)')
def calculate(items):
    if not isinstance(items,list) or not 1<=len(items)<=80: raise ValueError('invalid cart')
    lines=[]; total=0
    for i in items:
        if not isinstance(i,dict):raise ValueError('invalid item')
        sid=i.get('storeId');pid=i.get('productId');qty=i.get('qty')
        if type(qty) is not int or not 1<=qty<=100:raise ValueError('invalid quantity')
        product=next((x for x in CATALOG.get(sid,[]) if x['id']==pid),None) if isinstance(sid,str) and isinstance(pid,str) else None
        if not product or 'cake' in pid or 'custom' in pid or ('تورتة' in product['name']):raise ValueError('unknown or custom-priced product')
        price=money(product['price']);total+=price*qty
        if total>100000000:raise ValueError('cart too large')
        lines.append((sid,pid,qty,price))
    return lines,total
from operations import Service, Fault
OPS=Service(Path(os.environ.get('YS_OPERATIONS_DB',str(ROOT/'operations.sqlite3'))))
class Handler(SimpleHTTPRequestHandler):
    def actor(self):
        header=self.headers.get('Authorization','')
        if not header.startswith('Bearer '):raise Fault('authentication required')
        return OPS.identity(header[7:])
    def v2_post(self,path,payload):
        if path=='/api/v2/login':
            return {'token':OPS.login(payload.get('username'),payload.get('password'))}
        actor=self.actor()
        if path=='/api/v2/orders':
            return {'orders':OPS.create_jobs(actor,payload.get('items'),CATALOG,payload.get('coupon'))}
        if path=='/api/v2/users':
            if actor['role']!='admin':raise Fault('admin only')
            return {'userId':OPS.create_user(payload.get('username'),payload.get('password'),payload.get('role'),payload.get('storeId'))}
        if path=='/api/v2/coupons':
            OPS.add_coupon(actor,payload.get('code'),payload.get('percent'),payload.get('maxUses'),payload.get('expires'));return {'ok':True}
        if path.startswith('/api/v2/orders/'):
            parts=path.split('/')
            if len(parts)!=6:raise Fault('invalid path')
            job_id,action=parts[4:]
            if action=='status':return OPS.transition(actor,job_id,payload.get('status'),payload.get('driverId'))
            if action=='messages':OPS.message(actor,job_id,payload.get('body'));return {'ok':True}
        raise Fault('unknown endpoint')

    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
    def send_json(self,status,obj):
        data=json.dumps(obj,ensure_ascii=False).encode()
        self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Cache-Control','no-store');self.send_header('X-Content-Type-Options','nosniff');self.send_header('Content-Length',str(len(data)));self.end_headers();self.wfile.write(data)
    def do_GET(self):
        path=urlparse(self.path).path
        if path=='/api/catalog':return self.send_json(200,CATALOG)
        if path.startswith('/api/v2/orders/'):
            try:return self.send_json(200,OPS.get_job(self.actor(),path.split('/')[-1]))
            except Fault as e:return self.send_json(403,{'error':str(e)})
        if path=='/api/health':return self.send_json(200,{'ok':True})
        if path.startswith('/api/orders/'):
            parts=path.split('/')
            if len(parts)!=5 or not re.fullmatch('[0-9a-f]{32}',parts[3]) or not re.fullmatch('[0-9a-f]{64}',parts[4]):return self.send_json(404,{'error':'not found'})
            with connect() as c:r=c.execute('SELECT id,total_piasters,status FROM orders WHERE id=? AND access_token=?',(parts[3],parts[4])).fetchone()
            return self.send_json(200,{'id':r[0],'totalEGP':r[1]/100,'status':r[2]}) if r else self.send_json(404,{'error':'not found'})
        if path.startswith('/api/') or path.endswith('.sqlite3') or path.startswith('/.') or path in ('/server.py','/catalog.json','/tests.py'):
            return self.send_json(404,{'error':'not found'})
        if path=='/': self.path='/index.html'; return super().do_GET()
        allowed={'.html','.css','.js','.jpg','.jpeg','.png','.ico','.svg'}
        from pathlib import PurePosixPath
        normalized=PurePosixPath(path)
        if '..' in normalized.parts or normalized.suffix.lower() not in allowed or normalized.name in ('server.py','tests.py'):
            return self.send_json(404,{'error':'not found'})
        return super().do_GET()
    def do_POST(self):
        path=urlparse(self.path).path
        if path!='/api/orders' and not path.startswith('/api/v2/'):return self.send_json(404,{'error':'not found'})
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<=MAX_BODY:raise ValueError('invalid request size')
            payload=json.loads(self.rfile.read(size))
            if not isinstance(payload,dict):raise ValueError('invalid payload')
            if path.startswith('/api/v2/'):
                return self.send_json(200,self.v2_post(path,payload))
            name=payload.get('name');phone=payload.get('phone');address=payload.get('address')
            if not isinstance(name,str) or not 2<=len(name.strip())<=100:raise ValueError('invalid name')
            if not isinstance(phone,str) or not re.fullmatch(r'01[0125][0-9]{8}',phone):raise ValueError('invalid Egyptian phone')
            if not isinstance(address,str) or not 8<=len(address.strip())<=400:raise ValueError('invalid address')
            lines,total=calculate(payload.get('items'))
            oid=secrets.token_hex(16);token=secrets.token_hex(32)
            with LOCK,connect() as c:
                c.execute('INSERT INTO orders(id,access_token,name,phone,address,total_piasters) VALUES(?,?,?,?,?,?)',(oid,token,name.strip(),phone,address.strip(),total))
                c.executemany('INSERT INTO order_items(order_id,store_id,product_id,qty,unit_piasters) VALUES(?,?,?,?,?)',[(oid,*line) for line in lines])
            return self.send_json(201,{'id':oid,'accessToken':token,'productsTotalEGP':total/100,'status':'new','note':'Order recorded only; no store dispatch or delivery assignment is active.'})
        except (ValueError,TypeError,KeyError,OverflowError,json.JSONDecodeError) as e:return self.send_json(400,{'error':str(e)})
    def do_HEAD(self):return super().do_HEAD()
if __name__=='__main__':
    init();port=int(os.environ.get('PORT','8000'))
    print('Yalla Sina local prototype on http://127.0.0.1:%s'%port)
    ThreadingHTTPServer(('127.0.0.1',port),Handler).serve_forever()
