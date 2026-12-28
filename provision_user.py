"""Offline user creation. Use environment vars, never hard-code passwords."""
import os,secrets
from mysql_wsgi import connect
import bcrypt
username=os.environ['YS_NEW_USERNAME'];password=os.environ['YS_NEW_PASSWORD'];role=os.environ['YS_NEW_ROLE'];store=os.environ.get('YS_NEW_STORE')
if role not in ('owner','driver','admin') or len(password)<12:raise ValueError('invalid role/password')
if role=='owner' and not store:raise ValueError('owner requires store id')
c=connect()
try:
 cur=c.cursor();cur.execute('INSERT INTO users(id,username,password_hash,role,store_id) VALUES(%s,%s,%s,%s,%s)',(secrets.token_hex(16),username,bcrypt.hashpw(password.encode(),bcrypt.gensalt()).decode(),role,store));c.commit()
finally:c.close()
