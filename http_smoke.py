import subprocess,os,tempfile,time,urllib.request,urllib.error,json,sys
from pathlib import Path
root=Path(__file__).resolve().parent
with tempfile.TemporaryDirectory() as d:
 env=os.environ.copy();env['YS_DB']=str(Path(d)/'legacy.sqlite3');env['YS_OPERATIONS_DB']=str(Path(d)/'operations.sqlite3');env['PORT']='18765'
 p=subprocess.Popen([sys.executable,'server.py'],cwd=root,env=env,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
 try:
  for _ in range(40):
   try:
    with urllib.request.urlopen('http://127.0.0.1:18765/api/health',timeout=1) as r:
     assert json.load(r)['ok'];break
   except Exception:time.sleep(.1)
  else:raise AssertionError('server did not start')
  def request(path,data=None,token=None):
   req=urllib.request.Request('http://127.0.0.1:18765'+path,data=json.dumps(data).encode() if data is not None else None,headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+token} if token else {})})
   try:
    with urllib.request.urlopen(req,timeout=5) as r:return r.status,json.load(r) if path.startswith('/api/') else r.read()
   except urllib.error.HTTPError as e:return e.code,e.read()
  assert request('/api/v2/orders',{'items':[]})[0]==400
  assert request('/server.py')[0]==404
  assert request('/operations.sqlite3')[0]==404
  assert request('/index.html')[0]==200
  assert request('/api/v2/login',{'username':'bad','password':'bad'})[0]==400
  print('HTTP smoke tests PASS: health, auth rejection, private files, public page')
 finally:p.terminate();p.wait(timeout=5)
