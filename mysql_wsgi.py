"""WSGI MySQL order service for cPanel Passenger. Requires mysql-connector-python."""
import os,json,re,secrets,hashlib,hmac,time
from decimal import Decimal,ROUND_HALF_UP
from http import HTTPStatus
from urllib.parse import unquote
from pathlib import Path
CATALOG=json.loads((Path(__file__).resolve().parent/'catalog.json').read_text(encoding='utf8'))
ZONES={'hai1':4000,'hai2':3000,'industrial':3500,'company_housing':4000,'kilo9':9000,'abu_rodeis':10000,'tahel':10000}
class Invalid(Exception):pass
def connect():
 import mysql.connector
 needed=['MYSQL_HOST','MYSQL_DATABASE','MYSQL_USER','MYSQL_PASSWORD']
 if any(not os.environ.get(x) for x in needed):raise RuntimeError('MySQL settings missing')
 return mysql.connector.connect(host=os.environ['MYSQL_HOST'],port=int(os.environ.get('MYSQL_PORT','3306')),database=os.environ['MYSQL_DATABASE'],user=os.environ['MYSQL_USER'],password=os.environ['MYSQL_PASSWORD'],autocommit=False,connection_timeout=5)
def cents(v):return int((Decimal(str(v))*100).quantize(Decimal('1'),rounding=ROUND_HALF_UP))
def parse_order(data,lookup):
 if not isinstance(data,dict):raise Invalid('invalid request')
 name,phone,address=data.get('name'),data.get('phone'),data.get('address')
 if not isinstance(name,str) or not 2<=len(name.strip())<=120:raise Invalid('invalid name')
 if not isinstance(phone,str) or not re.fullmatch(r'01[0125][0-9]{8}',phone):raise Invalid('invalid phone')
 if not isinstance(address,str) or not 8<=len(address.strip())<=400:raise Invalid('invalid address')
 zone=data.get('zone')
 if zone not in ZONES:raise Invalid('invalid delivery zone')
 if data.get('paymentMethod','cash')!='cash':raise Invalid('online payment not enabled')
 items=data.get('items')
 if not isinstance(items,list) or not 1<=len(items)<=80:raise Invalid('invalid cart')
 grouped={}
 for x in items:
  if not isinstance(x,dict):raise Invalid('invalid item')
  sid,pid,qty=x.get('storeId'),x.get('productId'),x.get('qty')
  if not isinstance(sid,str) or not isinstance(pid,str) or type(qty) not in (int,float) or not 0<qty<=100:raise Invalid('invalid quantity')
  if 'pharm' in sid.lower() or 'صيدل' in sid:raise Invalid('pharmacy disabled')
  product=lookup(sid,pid)
  if not product:raise Invalid('product unavailable')
  unit=product['unit'];price=int(product['price_piasters'])
  if unit=='piece' and (not float(qty).is_integer()):raise Invalid('whole pieces required')
  if unit=='kg' and (qty*4)%1!=0:raise Invalid('weight must be quarter-kilo steps')
  if 'cake' in pid or 'custom' in pid or 'تورتة' in product['name']:raise Invalid('custom price requires agreement')
  grouped.setdefault(sid,[]).append((pid,Decimal(str(qty)),price))
 subtotal=sum(int((Decimal(p)*q).quantize(Decimal('1'),rounding=ROUND_HALF_UP)) for lines in grouped.values() for _,q,p in lines)
 service=max(500,int((Decimal(subtotal)*Decimal('0.03')).quantize(Decimal('1'),rounding=ROUND_HALF_UP)))
 total=subtotal+service+ZONES[zone]
 if total>100000000:raise Invalid('order too large')
 return {'name':name.strip(),'phone':phone,'address':address.strip(),'zone':zone,'groups':grouped,'subtotal':subtotal,'service':service,'delivery':ZONES[zone],'total':total}
def save_order(conn,parsed):
 oid=secrets.token_hex(16)
 cur=conn.cursor()
 try:
  conn.start_transaction()
  cur.execute('INSERT INTO orders(id,customer_name,customer_phone,address,total_piasters,status) VALUES(%s,%s,%s,%s,%s,%s)',(oid,parsed['name'],parsed['phone'],parsed['address'],parsed['total'],'new'))
  for sid,items in parsed['groups'].items():
   subid=secrets.token_hex(16)
   subtotal=sum(int((Decimal(p)*q).quantize(Decimal('1'),rounding=ROUND_HALF_UP)) for _,q,p in items)
   cur.execute('INSERT INTO store_orders(id,order_id,store_id,status,subtotal_piasters) VALUES(%s,%s,%s,%s,%s)',(subid,oid,sid,'new',subtotal))
   cur.executemany('INSERT INTO order_items(store_order_id,product_id,quantity,unit_price_piasters) VALUES(%s,%s,%s,%s)',[(subid,pid,str(q),price) for pid,q,price in items])
  conn.commit()
  return oid
 except Exception:
  conn.rollback();raise
 finally:cur.close()
def response(start,status,obj,headers=None):
 body=json.dumps(obj,ensure_ascii=False).encode('utf8')
 start(f'{status} {HTTPStatus(status).phrase}',[('Content-Type','application/json; charset=utf-8'),('Content-Length',str(len(body))),('Cache-Control','no-store'),('X-Content-Type-Options','nosniff')]+(headers or []))
 return [body]
def application(environ,start_response):
 path=unquote(environ.get('PATH_INFO',''))
 if path=='/api/health' and environ.get('REQUEST_METHOD')=='GET':return response(start_response,200,{'ok':True})
 if path.startswith('/api/panel/'):
  method=environ.get('REQUEST_METHOD','GET')
  origin=environ.get('HTTP_ORIGIN');host=environ.get('HTTP_HOST','')
  if origin and origin not in ('https://'+host,'http://'+host):return response(start_response,403,{'error':'origin denied'})
  try:
   conn=connect()
   try:
    data={}
    if method=='POST':
     length=int(environ.get('CONTENT_LENGTH') or 0)
     if length<1 or length>10000:raise Invalid('invalid request size')
     data=json.loads(environ['wsgi.input'].read(length))
     if not isinstance(data,dict):raise Invalid('invalid request')
    if path=='/api/panel/login' and method=='POST':
     token=panel_api.login(conn,data.get('username'),data.get('password'))
     return response(start_response,200,{'token':token})
    auth=environ.get('HTTP_AUTHORIZATION','')
    if not auth.startswith('Bearer '):raise panel_api.Forbidden('login required')
    actor=panel_api.authenticate(conn,auth[7:])
    if path=='/api/panel/orders' and method=='GET':
     return response(start_response,200,{'orders':panel_api.orders(conn,actor),'role':actor['role']})
    if path=='/api/panel/status' and method=='POST':
     return response(start_response,200,panel_api.change_status(conn,actor,data.get('orderId'),data.get('status')))
    if path=='/api/panel/claim' and method=='POST':
     return response(start_response,200,panel_api.claim(conn,actor,data.get('orderId')))
    return response(start_response,404,{'error':'not found'})
   finally:conn.close()
  except panel_api.Forbidden as e:return response(start_response,403,{'error':str(e)})
  except (Invalid,ValueError,TypeError,KeyError,json.JSONDecodeError) as e:return response(start_response,400,{'error':str(e)})
  except Exception:return response(start_response,503,{'error':'service temporarily unavailable'})
 if path!='/api/orders' or environ.get('REQUEST_METHOD')!='POST':return response(start_response,404,{'error':'not found'})
 origin=environ.get('HTTP_ORIGIN')
 host=environ.get('HTTP_HOST','')
 if origin and origin not in ('https://'+host,'http://'+host):return response(start_response,403,{'error':'origin denied'})
 try:
  length=int(environ.get('CONTENT_LENGTH') or 0)
  if not 0<length<=50000:raise Invalid('invalid request size')
  data=json.loads(environ['wsgi.input'].read(length))
  conn=connect()
  try:
   cur=conn.cursor(dictionary=True)
   def lookup(sid,pid):
    cur.execute('SELECT p.name,p.unit,p.price_piasters FROM products p JOIN stores s ON s.id=p.store_id WHERE p.store_id=%s AND p.id=%s AND p.available=1 AND s.active=1',(sid,pid))
    return cur.fetchone()
   parsed=parse_order(data,lookup);cur.close()
   oid=save_order(conn,parsed)
  finally:conn.close()
  return response(start_response,201,{'id':oid,'totalEGP':parsed['total']/100,'status':'new'})
 except (Invalid,ValueError,TypeError,json.JSONDecodeError) as e:return response(start_response,400,{'error':str(e)})
 except Exception:return response(start_response,503,{'error':'service temporarily unavailable'})
