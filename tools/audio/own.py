"""3D 에만 있는 글의 녹음을 게임에 넣는다: python3 own.py <작업 폴더> <3D 게임 폴더>
 작업 폴더의 jobs.json(인물, 글, 목소리)과 takes/<k>.flac 을 음량을 맞춰 audio/voice/ 에 넣고 own.json 을 쓴다. 그다음 sync.py 를 돌리면 audio.json 에 합쳐진다."""
import json,sys,os,subprocess,hashlib,numpy as np
from concurrent.futures import ThreadPoolExecutor
W,G=sys.argv[1:3]; SR=24000; HERE=os.path.dirname(os.path.abspath(__file__)); V=G+'/audio/voice/'
def fnv(s):
    x=0x811c9dc5; b=s.encode('utf-16-le')
    for i in range(0,len(b),2): x^=b[i]|b[i+1]<<8; x=x*0x01000193&0xffffffff
    return '%08x'%x
def prep(x):
    i=np.where(np.abs(x)>.012)[0]; x=x[max(0,i[0]-int(SR*.04)):min(len(x),i[-1]+int(SR*.15))].copy(); m=np.abs(x)>.02
    if m.sum()>1200: x*=10**(float(np.clip(.8*(-15-20*np.log10(x[m].std())),-6,8))/20)
    pk=np.abs(x).max()
    if pk>.93: x=np.tanh(x/.93)*.93 if pk<1.6 else x*.93/pk
    k=int(SR*.008); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); return x.astype(np.float32)
HAVE={e['hero']+':'+fnv(e['text']) for e in json.load(open(HERE+'/lines.json'))}   # 2D 녹음이 있는 줄은 건드리지 않는다
def one(j):
    k=j['hero']+':'+fnv(j['text']+j['tag'])
    if k in HAVE and not j.get('force'): print('2D 것 사용',k,j['text'][:20]); return None
    f=W+'/takes/%s.flac'%j.get('take',j['k'])
    if not os.path.exists(f): print('! 녹음 없음',j['k'],j['say'][:30]); return None
    x=prep(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32))
    p=V+k.replace(':','_')+'.mp3'
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','56k','-map_metadata','-1',p],input=x.tobytes(),check=True)
    return k,[round(len(x)/SR,2),hashlib.sha256(open(p,'rb').read()).hexdigest()[:6]]
with ThreadPoolExecutor(4) as X: R=dict(r for r in X.map(one,json.load(open(W+'/jobs.json'))) if r)
json.dump(R,open(HERE+'/own.json','w'),indent=0,sort_keys=True); print('넣음',len(R),'합계 %.1f분'%(sum(v[0] for v in R.values())/60))
