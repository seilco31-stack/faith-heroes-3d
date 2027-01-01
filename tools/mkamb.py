# 3D 판: 웃음처럼 들리던 새끼 양 소리와 아이 웃음을 뺐다 (2027-01-01 호호님)
# 장소별 배경 소리(약 40초, 스테레오, 이음새 없이 돌아감) 만들기. 재료는 저장소 sfx/*.mp3(모두 CC0)
# python3 mkamb.py <저장소 sfx 폴더> <출력 폴더> [이름…]
import sys,os,subprocess,numpy as np
from scipy import signal
from concurrent.futures import ThreadPoolExecutor
S,OUT=sys.argv[1:3];ONLY=sys.argv[3:];os.makedirs(OUT,exist_ok=True);SR=44100;T=40;N=T*SR
C={}
def L(n):
    if n not in C:
        x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{S}/{n}.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4').astype('f8')
        i=np.where(abs(x)>.004)[0];x=x[i[0]:i[-1]+1];C[n]=x/(np.sqrt((x**2).mean())+1e-9)*.1
    return C[n].copy()
def F(x,hp=0,lp=0):
    if hp:x=signal.sosfilt(signal.butter(2,hp,'hp',fs=SR,output='sos'),x)
    if lp:x=signal.sosfilt(signal.butter(2,lp,'lp',fs=SR,output='sos'),x)
    return x
def add(y,x,at,pan,g):
    i=(int(at*SR)+np.arange(len(x)))%N;l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4)
    np.add.at(y[0],i,x*l*g);np.add.at(y[1],i,x*r*g)
def bed(y,R,n,g,hp=0,lp=0,rate=(.92,1.08),w=.5):
    """짧은 녹음을 여러 조각으로 겹쳐 이어지는 바탕을 만든다 (좌우 따로 → 넓게)"""
    x=L(n)
    for side in(-w,w):
        t=0
        while t<T:
            q=R.uniform(*rate);z=signal.resample(x,int(len(x)/q));D=min(len(z),int(3.4*SR));o=R.integers(0,max(1,len(z)-D));z=F(z[o:o+D],hp,lp);k=len(z);z=z*np.sin(np.linspace(0,np.pi,k))**.8;d=k/SR
            add(y,z,t+R.uniform(-.1,.1),side,g);t+=d*.42
def ev(y,R,n,cnt,g,lp=0,rate=(.92,1.08),far=0,cut=None):
    for i in range(cnt):
        x=L(n);q=R.uniform(*rate);z=signal.resample(x,int(len(x)/q))
        if cut:z=z[:int(cut*SR)]
        k=min(len(z)//4,int(.25*SR));z[-k:]*=np.linspace(1,0,k);h=min(200,len(z)//8);z[:h]*=np.linspace(0,1,h);z=F(z,0,lp)
        if far:
            m=int(far*SR);ir=R.standard_normal(m)*np.exp(-5*np.arange(m)/m);ir=F(ir,200,3500);ir/=np.sqrt((ir**2).sum());z=.55*np.pad(z,(0,m-1))+.6*signal.fftconvolve(z,ir)
        add(y,z,(i+R.uniform(.1,.9))*T/cnt,R.uniform(-.85,.85),g*R.uniform(.6,1.15))
B={ # 바탕(b): 이름,크기,{저역·고역} / 가끔 나는 소리(e): 이름,횟수,크기
'field':([('birds',.5,dict(hp=900)),('windsoft',.5,dict(lp=900)),('leaves',.16,{})],[('sheep',3,.25,dict(lp=2600,far=.7)),('dove',3,.3,dict(far=.4))]),
'dawn':([('birds',.62,dict(hp=1000)),('windsoft',.3,dict(lp=700))],[('rooster',2,.32,dict(lp=3000,far=1.1)),('dove',4,.35,dict(far=.5)),('cow',1,.25,dict(lp=1800,far=.9))]),
'desert':([('wind',.6,dict(lp=1100)),('windsoft',.5,dict(lp=700))],[('gale',2,.35,dict(lp=1500)),('camels',1,.22,dict(lp=1800,far=.9)),('crow',2,.16,dict(lp=2500,far=1.0)),('grain',3,.08,dict(lp=3000))]),
'night':([('crickets',.5,dict(hp=1500)),('windsoft',.28,dict(lp=500))],[('frogs',3,.2,dict(lp=2500,far=.5)),('fire',3,.16,dict(lp=3500,cut=3)),('donkey',1,.12,dict(lp=1300,far=1.2))]),
'town':([('murmur',.42,dict(lp=2600)),('steps',.16,dict(lp=3500)),('windsoft',.15,dict(lp=700))],[('donkey',2,.24,dict(lp=2600,far=.6)),('hammer',4,.2,dict(lp=3500,far=.5)),('pots',4,.2,dict(far=.3)),('coins',4,.14,{}),('dove',2,.2,{}),('sheep',1,.15,dict(lp=2600,far=.6)),('saw',1,.12,dict(lp=3000,far=.5))]),
'camp':([('fire',.42,dict(hp=200)),('windsoft',.3,dict(lp=700)),('murmur',.13,dict(lp=1200))],[('camels',2,.26,dict(lp=2200,far=.6)),('sheep',2,.2,dict(lp=2600,far=.6)),('cloth',3,.2,{}),('pots',2,.16,dict(far=.3)),('wood',3,.16,{})]),
'palace':([('murmur',.13,dict(lp=700)),('windsoft',.2,dict(lp=350))],[('steps',5,.26,dict(lp=2600,far=1.4)),('gate',1,.22,dict(lp=1500,far=1.8)),('harp',2,.2,dict(lp=3500,far=1.6)),('armor',0,0,{}),('chain',2,.09,dict(lp=3500,far=1.2)),('cloth',3,.14,dict(far=1.0))]),
'temple':([('murmur',.16,dict(lp=800)),('fire',.12,dict(lp=2500))],[('dove',5,.3,dict(far=1.5)),('steps',3,.2,dict(lp=2200,far=1.6)),('wings',3,.2,dict(far=1.2)),('shofar',1,.13,dict(lp=1600,far=2.0)),('scroll',2,.16,dict(far=1.0))]),
'feast':([('murmur',.62,dict(lp=3200))],[('laugh',5,.3,dict(lp=4000,far=.5)),('pots',5,.24,dict(far=.3)),('pour',4,.24,{}),('tables',3,.18,{}),('tamb',3,.2,dict(far=.5)),('harp',2,.26,dict(far=.6)),('clap',1,.16,dict(lp=3500,far=.6))]),
'battle':([('wind',.35,dict(lp=900)),('march',.28,dict(lp=1300))],[('clash',5,.26,dict(lp=3500,far=.6)),('shout',5,.24,dict(lp=2200,far=.7)),('hoof',3,.22,dict(lp=2200,far=.6)),('shofar',1,.16,dict(lp=1700,far=1.4))]),
'cave':([('windsoft',.45,dict(lp=300)),('deepsea',.25,dict(lp=250))],[('drip',6,.42,dict(far=1.8)),('stone',3,.12,dict(lp=2200,far=1.8)),('wings',1,.12,dict(lp=2500,far=1.6))]),
'river':([('river',.62,{}),('birds',.18,dict(hp=1200))],[('frogs',3,.2,dict(lp=3000)),('fish',2,.2,{}),('dove',2,.2,dict(far=.4)),('leaves',3,.16,{})]),
'sea':([('waves',.75,dict(rate=(.75,1.0))),('windsoft',.3,dict(lp=900))],[('shipcreak',3,.2,dict(lp=2500)),('birds',2,.16,dict(rate=(.55,.65),far=.5)),('splash',2,.16,dict(lp=3000))]),
'storm':([('storm',.6,{}),('rain',.5,{}),('gale',.5,dict(lp=1500))],[('thunderfar',4,.6,dict(lp=1500)),('waves',4,.4,{})]),
'forest':([('leaves',.35,{}),('birds',.42,dict(hp=1000)),('windsoft',.3,dict(lp=900))],[('dove',4,.28,dict(far=.5)),('treefall',0,0,{}),('crow',2,.16,dict(far=.7))]),
'garden':([('birds',.62,dict(hp=900)),('spring',.3,{}),('leaves',.12,{})],[('dove',4,.28,dict(far=.4)),('wings',3,.2,{}),('bubble',2,.12,{})]),
'deep':([('deepsea',.8,dict(lp=700)),('bubble',.14,dict(lp=1800))],[('whale',3,.4,dict(lp=1500,far=1.8))]),
'den':([('windsoft',.4,dict(lp=300))],[('growl',6,.4,dict(lp=1800,far=1.2)),('drip',4,.3,dict(far=1.5)),('stone',2,.1,dict(far=1.5)),('chain',1,.1,dict(far=1.5))]),
'sorrow':([('wind',.55,dict(lp=600,rate=(.6,.8))),('windsoft',.3,dict(lp=400))],[('crow',2,.16,dict(lp=2200,far=1.4)),('cloth',2,.12,dict(lp=2500))]),
}
def make(n):
    b,e=B[n];R=np.random.default_rng(sum(map(ord,n)));y=np.zeros((2,N))
    for k,g,o in b:bed(y,R,k,g,**o)
    for k,c,g,o in e:
        if c:ev(y,R,k,c,g*1.5,**o)
    y=y/np.sqrt((y**2).mean())*10**(-25/20);y=np.tanh(y*1.6)/1.6
    z=np.concatenate([y,y[:,:int(2*SR)]],1) # 뒤 2초는 처음과 같다 → 겹쳐서 이어 튼다
    p=f'{OUT}/{n}.mp3';subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-b:a','80k',p],input=z.T.astype('f4').tobytes(),check=True)
    return n,round(20*np.log10(np.sqrt((y**2).mean())),1),round(float(abs(y).max()),2),os.path.getsize(p)//1024
if __name__=='__main__':
    for n in {k for b,e in B.values() for k,*_ in b+[x for x in e if x[1]]}:L(n)
    with ThreadPoolExecutor(4) as P:
        for r in P.map(make,ONLY or list(B)):print(*r)
