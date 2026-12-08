from websocket import create_connection
import json,subprocess,time,urllib.request,base64
srv=subprocess.Popen(['python3','-m','http.server','8899','--bind','127.0.0.1'],cwd='/tmp/gu2',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
proc=subprocess.Popen(['google-chrome','--headless=new','--disable-gpu','--no-sandbox','--remote-debugging-port=9243','--window-size=390,844','--user-data-dir=/tmp/prof-l1','about:blank'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(2); ws=None
for _ in range(120):
    try:
        ts=json.load(urllib.request.urlopen('http://127.0.0.1:9243/json'))
        p=[t for t in ts if t['type']=='page'][0]
        ws=create_connection(p['webSocketDebuggerUrl'],max_size=None); break
    except Exception: time.sleep(0.3)
mid=0; errs=[]
def cmd(m,**p):
    global mid
    mid+=1; ws.send(json.dumps({'id':mid,'method':m,'params':p}))
    while True:
        msg=json.loads(ws.recv())
        if msg.get('id')==mid: return msg.get('result',{})
        if msg.get('method')=='Runtime.exceptionThrown': errs.append(json.dumps(msg['params']['exceptionDetails'],ensure_ascii=False)[:200])
def ev(e):
    r=cmd('Runtime.evaluate',expression=e,returnByValue=True)
    if 'exceptionDetails' in r: return 'JSERR '+json.dumps(r['exceptionDetails'],ensure_ascii=False)[:200]
    return r.get('result',{}).get('value')
def go(h,w=3.6):
    cmd('Page.navigate',url='http://127.0.0.1:8899/index.html'+h); time.sleep(w)
cmd('Runtime.enable'); cmd('Page.enable')
cmd('Emulation.setDeviceMetricsOverride',width=390,height=844,deviceScaleFactor=1,mobile=True)
go('#/t/dev',4.0)
print('track:', ev("(document.querySelector('.fact')||{}).textContent"))
ev("(()=>{localStorage.setItem('gu.plan',JSON.stringify({tier:'pro',field:'ALL',until:'2027-12-31T00:00:00.000Z'}));return 1;})()")
go('#/t/dev/u/dev-b-u1/exam',3.6)
print('L1 unit exam:', ev("document.querySelectorAll('.qcard').length"), '|', ev("(document.querySelector('.fact')||{}).textContent"))
go('#/t/dev/u/dev-b-u6/exam',4.2)
print('L1 assessment:', ev("document.querySelectorAll('.qcard').length"), '|', ev("(document.querySelector('.fact')||{}).textContent"))
ev("(()=>{document.querySelector('[data-exam-submit]').click();return 1;})()"); time.sleep(2.2)
print('review axis rows:', ev("Array.from(document.querySelectorAll('table tr')).map(r=>r.children[0].textContent.trim()).slice(0,9)"))
print('ERRS', json.dumps(errs,ensure_ascii=False)[:300])
ws.close(); proc.terminate(); srv.terminate()
