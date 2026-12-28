"""toon.py 이름… : 인물을 따뜻한 3D 애니메이션 영화 모습으로 새로 빚는다. 몸·옷·뼈대는 env/glb0 의 것을 쓰고, 머리는 통째로 새로 만든다.
  머리·머리카락·수염은 부드러운 덩어리(거리장)를 합쳐 그물로 바꾼다. 재질 이름은 예전 그대로라 게임 코드는 손대지 않는다.
  env/glb0/X.glb -> env/glbT/X.glb"""
import sys,zlib
_a=sys.argv; exec(open('/root/g3d/mk/reface.py').read().split('def run(K)')[0].replace('import hf','import hf'))
from skimage.measure import marching_cubes
from scipy.ndimage import map_coordinates
lin=lambda c:np.where(np.array(c)<=.04045,np.array(c)/12.92,((np.array(c)+.055)/1.055)**2.4)
hx=lambda h:lin([int(h[i:i+2],16)/255 for i in(0,2,4)])
GAME=np.array([.87,.71,.59])   # 게임 색조에서 하얗게 뜨지 않게 살색을 미리 낮춘다
# ---------- 인물표: 살색, 머리색, 눈색, 머리 모양, 수염, 나이(0~1), 얼굴 폭, 턱, 코, 눈 크기
D0=dict(skin='d9a27c',hair='3b2417',iris='6b3f1f',st='short',bd=0,age=0,w=1.,jaw=.5,nose=1.,eye=1.,fem=0,brow=1.,smile=1.)
T=dict(
 david=dict(skin='dfa47c',hair='6e3318',iris='7a4a22',st='tousle',w=.98,jaw=.35,nose=.9,eye=1.08),
 moses=dict(skin='c98f68',hair='958f84',iris='5b3a22',st='long',bd=3,age=.8,w=1.03,jaw=.7,nose=1.2,eye=.92,brow=1.5),
 esther=dict(skin='e2ab86',hair='3a2218',iris='5a3418',st='fem',fem=1,w=.95,jaw=.1,nose=.78,eye=1.14),
 jesus=dict(skin='d49c74',hair='4e2c19',iris='6a4326',st='long',bd=1,age=.15,w=.98,jaw=.55,nose=1.05,eye=1.),
)
S1,S2,S3,S4='d9a27c','cf9670','c48a62','dfa884'
for n,k in dict(
 adam=dict(skin=S2,hair='4a2c1a',st='long',end=-.03,jaw=.5),noah=dict(skin=S2,hair='aaa498',st='long',bd=3,age=.9,w=1.05,jaw=.6,nose=1.25,eye=.92,brow=1.6,iris='4e5a4a'),
 abraham=dict(skin=S3,hair='8a8276',st='long',bd=3,age=.75,w=1.,jaw=.65,nose=1.3,eye=.93,brow=1.4),isaac=dict(skin=S1,hair='3a2618',st='mid',jaw=.3,w=.96,eye=1.05),jacob=dict(skin=S2,hair='54331d',st='mid',jaw=.45,nose=1.05,stub=1),
 joseph=dict(skin=S4,hair='35211a',st='tousle',jaw=.35,w=.97,eye=1.1,nose=.9),joshua=dict(skin=S3,hair='2c1c15',st='short',jaw=.95,w=1.04,nose=1.1,brow=1.3,stub=1),gideon=dict(skin=S3,hair='40271a',st='tousle',jaw=.7,w=1.02,brow=1.15),
 samson=dict(skin=S3,hair='35211a',st='long',end=-.15,jaw=1.,w=1.08,nose=1.1,brow=1.35,stub=1),samuel=dict(skin=S1,hair='9c968a',st='long',end=-.02,bd=2,age=.65,w=.99,nose=1.1,eye=.95,brow=1.3),saul=dict(skin=S3,hair='241813',st='mid',jaw=.9,w=1.05,nose=1.15,brow=1.4,bd=1,smile=.4),
 solomon=dict(skin=S1,hair='38241a',st='mid',bd=1,jaw=.5,brow=1.1),elijah=dict(skin=S3,hair='5d483a',st='long',bd=2,age=.45,jaw=.7,nose=1.2,brow=1.45,w=1.02),elisha=dict(skin=S2,hair='634531',st='short',age=.3,bd=1,jaw=.55,nose=1.1),
 jonah=dict(skin=S2,hair='6b4426',st='mid',jaw=.4,w=1.06,nose=1.15,eye=1.06,stub=1),hezekiah=dict(skin=S1,hair='40291b',st='mid',jaw=.5,w=.98),jeremiah=dict(skin=S1,hair='3e2b22',st='long',end=-.02,jaw=.35,w=.94,smile=.5,brow=1.1),
 daniel=dict(skin=S4,hair='2a1b16',st='short',jaw=.4,w=.97,eye=1.06),nehemiah=dict(skin=S2,hair='463024',st='short',bd=1,age=.3,jaw=.7,w=1.02),baptist=dict(skin=S3,hair='452a1a',st='long',end=-.10,bd=2,jaw=.7,nose=1.1,brow=1.35),
 peter=dict(skin=S3,hair='6a4a30',st='tousle',bd=1,age=.25,jaw=.85,w=1.06,nose=1.2,brow=1.3),paul=dict(skin=S1,hair='5e4634',st='short',bd=2,age=.4,jaw=.5,w=.98,nose=1.2),
 deborah=dict(skin=S2,hair='5d4a40',st='fem',fem=1,age=.35,jaw=.3,w=1.,nose=1.,eye=1.02,brow=1.2),ruth=dict(skin=S1,hair='583420',st='fem',fem=1,jaw=.1,w=.97,nose=.82,eye=1.12,iris='6d4a26'),hannah=dict(skin=S4,hair='45291c',st='fem',fem=1,jaw=.15,w=.98,nose=.88,eye=1.08),mary=dict(skin=S4,hair='5a3823',st='fem',fem=1,jaw=.05,w=.95,nose=.78,eye=1.14,iris='5d5030'),
 manA=dict(skin=S2,hair='3e281c',st='short',bd=1,jaw=.6),manB=dict(skin=S3,hair='4a3426',st='short',bd=1,age=.35,jaw=.7,w=1.04,nose=1.15),old=dict(skin=S1,hair='a8a297',st='short',bd=2,age=.95,nose=1.2,eye=.9,brow=1.5),womA=dict(skin=S1,hair='4a2d1e',st='fem',fem=1,jaw=.1,nose=.85,eye=1.08),womB=dict(skin=S1,hair='9c958a',st='fem',fem=1,age=.8,jaw=.2,w=1.02,nose=1.,eye=.95),
 boy=dict(skin=S4,hair='4a2d1c',st='tousle',jaw=.0,w=1.,nose=.72,eye=1.22,brow=.85,S=.98)).items(): T[n]=k
ell=lambda p,c,r:(lambda k0,k1:k0*(k0-1)/(k1+1e-9))(np.sqrt((((p-np.array(c,'f4'))/np.array(r,'f4'))**2).sum(-1)),np.sqrt((((p-np.array(c,'f4'))/np.array(r,'f4')**2)**2).sum(-1)))
def smin(a,b,k): h=np.clip(k-np.abs(a-b),0,None)/k; return np.minimum(a,b)-h*h*k*.25
def smax(a,b,k): return -smin(-a,-b,k)
def cone(p,a,b,ra,rb):
    a,b=np.array(a,'f4'),np.array(b,'f4'); v=b-a; t=np.clip(((p-a)@v)/(v@v+1e-12),0,1); return np.linalg.norm(p-a-t[...,None]*v,axis=-1)-(ra+(rb-ra)*t)
class Vol:
    """작은 칸으로 나눈 거리장"""
    def __init__(s,lo,hi,h): s.lo=np.array(lo,'f4'); s.h=h; s.n=np.ceil((np.array(hi)-lo)/h).astype(int)+1; s.P=(np.stack(np.meshgrid(*[np.arange(n,dtype='f4') for n in s.n],indexing='ij'),-1)*h+s.lo).astype('f4'); s.d=np.full(s.n,9.,'f4')
    def at(s,p,d=None): return map_coordinates(s.d if d is None else d,((np.asarray(p)-s.lo)/s.h).T,order=1,mode='nearest')
    def grad(s,p): e=s.h; return nz(np.stack([s.at(p+np.eye(3)[i]*e)-s.at(p-np.eye(3)[i]*e) for i in range(3)],-1))
    def stroke(s,pts,rad,k):
        """점들을 잇는 끝이 가는 덩어리 한 가닥"""
        pts=np.asarray(pts,'f4'); m=max(rad)+k+s.h*2; a=np.clip(((pts.min(0)-m-s.lo)/s.h).astype(int),0,s.n); b=np.clip(((pts.max(0)+m-s.lo)/s.h).astype(int)+2,0,s.n)
        if (b<=a).any(): return
        q=tuple(slice(i,j) for i,j in zip(a,b)); P=s.P[q]; d=np.full(P.shape[:3],9.,'f4')
        for i in range(len(pts)-1): d=np.minimum(d,cone(P,pts[i],pts[i+1],rad[i],rad[i+1]))
        s.d[q]=smin(s.d[q],d,k)
    def mesh(s,step=1):
        V,F,_,_=marching_cubes(s.d,0,step_size=step); V=V*s.h+s.lo; N=s.grad(V); f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); fl=(f*N[F[:,0]]).sum(1)<0; F=F.copy(); F[fl]=F[fl][:,[0,2,1]]; return V,N,F
def tube(pts,rad,nrm,flat=1.,m=8):
    """점을 따라가는 납작한 관. nrm 쪽으로 flat 배"""
    pts=np.asarray(pts,float); t=nz(np.gradient(pts,axis=0)); n=nz(nrm-t*(nrm*t).sum(1,keepdims=True)); b=np.cross(t,n); a=np.linspace(0,2*np.pi,m,endpoint=False); r=np.asarray(rad)[:,None,None]
    N=(np.cos(a)[None,:,None]*b[:,None]+np.sin(a)[None,:,None]*n[:,None]); V=pts[:,None]+r*(np.cos(a)[None,:,None]*b[:,None]+flat*np.sin(a)[None,:,None]*n[:,None]); L=len(pts); i=np.arange(L-1)[:,None]*m+np.arange(m)[None]; j=np.arange(L-1)[:,None]*m+(np.arange(m)[None]+1)%m; F=np.concatenate([np.stack([i,i+m,j],-1).reshape(-1,3),np.stack([j,i+m,j+m],-1).reshape(-1,3)]); V=V.reshape(-1,3); N=N.reshape(-1,3)
    f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); fl=(f*N[F[:,0]]).sum(1)<0; F[fl]=F[fl][:,[0,2,1]]; return V,N,F
def build(K):
    c={**D0,**T[K]}; rng=np.random.RandomState(zlib.crc32(K.encode())%9999); fem,age,W=c['fem'],c['age'],c['w']; J=c['jaw']; out={}
    # ---- 머리
    v=Vol([-.155,-.085,-.150],[.155,.30,.165],.0026); P=v.P.copy(); P[...,0]=np.abs(P[...,0])/W   # 좌우 대칭
    d=ell(P,(0,.168,-.006),(.108,.106,.114)); d=smin(d,ell(P,(0,.088,.026),(.083-.004*fem,.078,.080)),.05); d=smin(d,ell(P,(0,.050,.036),(.058+.020*J,.042+.004*J,.058)),.035); d=smin(d,ell(P,(0,.022+.004*fem,.070),(.020+.012*J,.020,.022)),.030)
    d=smin(d,ell(P,(.047,.082,.066),(.030,.028,.030)),.030)                    # 볼
    re=.0275*c['eye']; ec=np.array([.0405,.124,.0835]); 
    d=smin(d,ell(P,(.040,.158-.002*fem,.082),(.034,.012,.020)),.026) if not fem else d # 눈두덩
    n=c['nose']; tip=(0,.083,.121+.010*n); d=smin(d,cone(P,(0,.128,.100),tip,.0085,.0125*n**.5),.018); d=smin(d,ell(P,(.0105*n,.080,.115+.006*n),(.0085*n,.0075,.010)),.007)
    d=smin(d,ell(P,(0,.052,.092),(.026,.016,.018)),.020)                      # 입 둘레
    # 귀
    q=P-np.array([.112,.112,-.006],'f4'); a=.32; ex=q[...,0]*np.cos(a)-q[...,2]*np.sin(a); ez=q[...,0]*np.sin(a)+q[...,2]*np.cos(a); E_=np.stack([ex,q[...,1],ez],-1); ear=ell(E_,(0,0,0),(.0095,.030-.004*fem,.019)); ear=smax(ear,-ell(E_,(.010,.002,.003),(.0085,.019,.011)),.006); d=smin(d,ear,.010)
    # 목
    d=smin(d,cone(P,(0,.05,-.022),(0,-.075,-.030),.046-.008*fem,.054-.010*fem),.022)
    # 눈꺼풀과 눈구멍
    s=P-ec.astype('f4'); lid=np.linalg.norm(s,axis=-1)-re*1.16; d=smin(d,lid,.010)
    tx=s[...,0]*np.cos(.10)+s[...,1]*np.sin(.10); ty=s[...,1]*np.cos(.10)-s[...,0]*np.sin(.10); up_=(.53-.13*age)*re; dn=(.56-.06*age)*re; hw=re*.98
    def arc(h): R_=(hw*hw+h*h)/(2*h); return R_
    Ru,Rd=arc(up_),arc(dn); al=np.maximum(np.hypot(tx,ty+Ru-up_)-Ru,np.hypot(tx,ty-Rd+dn)-Rd); hole=np.maximum(al,-(s[...,2]+.002)); d=smax(d,-hole,.0022); v.d=d.astype('f4')
    zf=lambda x,y,z0=.16:(lambda zz:zz[np.argmax(v.at(np.stack([np.full(300,x),np.full(300,y),zz],-1))<0)])(np.linspace(z0,.02,300))
    V,N,F=v.mesh(); sk=hx(c['skin'])*GAME; C=np.tile(sk,(len(V),1)); X=np.abs(V[:,0])/W; Y,Z=V[:,1],V[:,2]; fr=sm((Z-.03)/.03)
    def tint(m,col): nonlocal C; m=np.clip(m,0,1)[:,None]; C=C*(1-m)+np.asarray(col)*m
    red=sk*np.array([1.12,.62,.55]); tint((.50 if fem else .34)*np.exp(-((X-.055)/.021)**2-((Y-.082)/.018)**2)*fr,red); tint(.30*np.exp(-(X/.016)**2-((Y-.082)/.012)**2)*fr,red); tint(.35*sm((X-.105)/.012)*sm((.03-np.abs(Y-.11))/.01),red)
    lipc=sk*np.array([.98,.50,.47]) if fem else sk*np.array([.86,.58,.52]); my=.0475; mw=.027 if not fem else .0245; cur=.0075*c['smile']; ly=my+cur*(X/mw)**2; 
    top=ly+.0075*np.clip(1-(X/mw)**2,0,1)*(1-.25*np.exp(-(X/.005)**2)); bot=ly-.0095*np.clip(1-(X/mw)**2,0,1)**.7; lm=sm((top-Y)/.0025+.5)*sm((Y-bot)/.0025+.5)*(X<mw)*fr; tint(lm*(.85 if fem else .62),lipc)
    tint(.35*np.exp(-((X-ec[0])/.030)**2-((Y-ec[1])/.026)**2)*fr*(.8 if fem else .5),sk*np.array([.80,.62,.58]))   # 눈가
    hc=hx(c['hair'])*1.45+.004
    if c['bd'] in (0,1,2) and c.get('stub',0) or c['bd']: tint((.55 if c['bd'] else .25)*sm((.074-Y)/.02+.15*sm((X-.05)/.02))*sm((X*0+Y+.004)/.02)*(1-lm)*sm((Z-.0)/.03),hc*.8+sk*.2)
    if age>.3:                                                                      # 주름: 따뜻하게 살짝만
        for y0,a_ in((.186,.5),(.199,.35)): tint(age*a_*.45*np.exp(-((Y-y0-.003*np.cos(X*70))/.0016)**2)*sm((.045-X)/.02)*fr,sk*.55)
        tint(age*.35*np.exp(-((X-(.024+.022*np.clip((.082-Y)/.04,0,1)))/.0018)**2)*sm((.084-Y)/.006)*sm((Y-.045)/.01)*fr,sk*.55)
    C*=(1-.28*sm((.02-Y)/.03)*sm((Z+.02)/.03))[:,None]                              # 턱 밑 그늘
    out['skin']=(V,N,F,C)
    # ---- 눈알
    a=[]; 
    for sx in(-1,1):
        th=np.linspace(0,np.pi,25); ph=np.linspace(0,2*np.pi,33); T_,H_=np.meshgrid(th,ph,indexing='ij'); n_=np.stack([np.sin(T_)*np.cos(H_),np.sin(T_)*np.sin(H_),np.cos(T_)],-1).reshape(-1,3); yaw=-sx*.035; R_=np.array([[np.cos(yaw),0,np.sin(yaw)],[0,1,0],[-np.sin(yaw),0,np.cos(yaw)]]); vv=(n_*re)@R_.T+ec*np.array([sx*W,1,1])
        i=(np.arange(24)[:,None]*33+np.arange(32)[None]).reshape(-1); f=np.concatenate([np.stack([i,i+33,i+1],1),np.stack([i+1,i+33,i+34],1)]); rr=(T_/np.pi*1.0).reshape(-1); uv=np.stack([.5+rr*np.cos(H_).reshape(-1)*.999*1.6,.5-rr*np.sin(H_).reshape(-1)*1.6],-1); a.append((vv,n_@R_.T,uv,f))
    out['eyes']=a
    # ---- 속눈썹 선, 눈썹, 입 선
    lash=[]; brow=[]; mouth=[]; hp=lambda x,y,sx,off:np.array([sx*x*W,y,0])
    def onlid(tx_,ty_,sx,r):
        x=tx_*np.cos(.10)-ty_*np.sin(.10); y=ty_*np.cos(.10)+tx_*np.sin(.10); z=np.sqrt(np.clip(r*r-x*x-y*y,1e-8,None)); return np.stack([sx*(x+ec[0])*W,y+ec[1],z+ec[2]],-1)
    for sx in(-1,1):
        u=np.linspace(-.99,1.12 if fem else 1.0,26); t_=u*hw; yy=np.sqrt(np.clip(Ru*Ru-np.clip(t_,-hw,hw)**2,0,None))-Ru+up_+np.where(u>1,(u-1)*.05,0); p=onlid(t_,yy+.0006,sx,re*1.175); r=(.0019 if fem else .0012)*np.clip(np.interp(u,[-1,-.6,.3,.95,1.12],[.25,.8,1.25,1.1,.15]),.1,2); lash.append(tube(p,r,nz(p-ec*np.array([sx*W,1,1])),1.1))
        u=np.linspace(0,1,18); bx=.016+.054*u; by=.1640+.012*np.sin(np.pi*(u*.72+.02))-.004*u+(.002 if fem else 0); p=np.array([[sx*x*W,y,zf(sx*x*W,y)] for x,y in zip(bx,by)]); g_=v.grad(p); wd=(.0032 if fem else .0056)*c['brow']*np.interp(u,[0,.15,.55,1],[.55,1,.85,.12]); V1,N1,F1=tube(p+g_*.001,wd,g_,.62); brow.append((V1,N1,F1))
    u=np.linspace(-1,1,31); x=u*(mw+.003); y=my+cur*(x/mw)**2; p=np.array([[a_*W,b_,zf(a_*W,b_)] for a_,b_ in zip(x,y)]); g_=v.grad(p); mouth.append(tube(p-g_*.0004,.0013*np.clip(1.15-np.abs(u)**4,.15,1),g_,.8))
    out['eyelashes']=[(m,hx('24140f')) for m in lash]+[(m,sk*np.array([.42,.18,.16])) for m in mouth]; out['eyebrows']=[(m,np.clip(hc*(.75 if age<.5 else .85),0,1)) for m in brow]
    out['v']=v; out['c']=c; out['ec']=ec; hair(out,rng); return out
def hair(o,rng):
    """머리카락과 수염: 굵은 덩어리를 빗은 듯이 붙인다"""
    c,v=o['c'],o['v']; st,age,W,fem=c['st'],c['age'],c['w'],c['fem']; hc=hx(c['hair'])*1.45+.004; H=.0030; cen=np.array([0,.150,-.008])
    def az(p): return np.degrees(np.arctan2(np.abs(p[...,0]),p[...,2]+.01))
    long_=st in('long','fem','mid'); L_=[.229,.225,.214,.194,.166,.122,.118,.085,.035,.025] if long_ else [.214,.213,.206,.190,.168,.120,.128,.090,.040,.030]
    def line(a): return np.interp(a,[0,15,30,45,60,76,90,105,130,180],L_)
    zz=np.linspace(.03,.19,161)
    def onS(a,e,lay):
        """가운데에서 방위 a, 높이 e(도) 쪽 살갗에서 lay 만큼 뜬 점"""
        A,E=np.radians(a),np.radians(e); n=np.array([np.sin(A)*np.cos(E),np.sin(E),np.cos(A)*np.cos(E)]); D=v.at(cen+n*zz[:,None]); i=np.argmax(D>0); return cen+n*(zz[i]+lay)
    vol=Vol([-.20,-.25 if fem else min(-.13,c.get('end',0)-.03) if long_ else -.03,-.205],[.20,.335,.175],H); P=vol.P; hd=map_coordinates(v.d,np.moveaxis((P-v.lo)/v.h,-1,0),order=1,mode='nearest'); m=sm((P[...,1]-line(az(P)))/.020+.35); th=-.012+m*(.012+(.0035 if long_ else .005)); far=ell(P,(0,.165,-.006),(.16,.16,.165)); vol.d=np.maximum(hd-th,far).astype('f4')
    LP=[]; LT=[]
    def lock(path,r0,k=.0028,tip=.0016,body=(.70,1,.92,.60)): # path: (방위, 높이, 뜬 정도)
        P_=np.array([onS(*q) if len(q)==3 and q[2]<1 else np.array(q[:3]) for q in path]) if not isinstance(path,np.ndarray) else path
        t=np.linspace(0,1,len(P_)); T_=np.linspace(0,1,14); from scipy.interpolate import CubicSpline as CS; Q=CS(t,P_)(T_); LP.append(Q); LT.append(np.full(len(Q),rng.uniform(-1,1))); vol.stroke(Q,np.maximum(tip,r0*np.interp(T_,[0,.3,.65,.85,1],[*body,.10])),k)
    N_=rng.normal
    if not long_:
        wav=1. if st=='tousle' else .25; lf=.012 if st=='tousle' else .007
        def tier(n,a0,a1,e0,e1,r,la,off=0,sweep=0,up=0):
            for i in range(n):
                a=a0+(a1-a0)*(i+.5)/n+N_()*4; w=wav*rng.uniform(7,13)*(1 if rng.rand()<.5 else -1); e_=np.linspace(e0+N_()*3,e1+N_()*4,6); sg=1 if a>0 else -1
                lock([(a+w*np.sin(t*5.2)*t+sweep*t,e,la*(.3+.7*np.sin(min(1,t*1.4)*1.57))+up*t**3) for t,e in zip(np.linspace(0,1,6),e_)],r*rng.uniform(.88,1.12))
        tier(13,100,260,28,-26,.0155,lf*.6); tier(5,78,104,40,8,.0125,lf*.6); tier(5,256,282,40,8,.0125,lf*.6)
        tier(14,60,300,62,2,.0165,lf*.9,up=.006*wav); tier(12,50,310,84,34,.0165,lf*1.2,up=.010*wav)
        if st=='tousle':
            tier(8,-56,54,80,31,.0145,.016,sweep=16,up=.010); tier(6,-44,40,86,44,.0145,.022,sweep=-14,up=.012)
        else: tier(9,-60,60,40,70,.0115,.006,sweep=10); tier(9,-60,60,55,98,.0125,.010,sweep=6)
    else:
        end=c.get('end',.035 if st=='mid' else -.075 if not fem else -.21); n=15
        for sx in(-1,1):
            for i in range(n):          # 옆과 뒤로 내려오는 머리
                af=np.linspace(84,178,n)[i]+N_()*2; ln=end+rng.uniform(-.012,.014)+(0 if not fem else .02); r=rng.uniform(.0175,.0215); w=rng.uniform(3,6)*(1 if i%2 else -1)
                top=[onS(sx*(af*(.55+.45*t)+w*np.sin(t*5)),86-(86+22)*t,.009+.006*np.sin(t*3)*(1-t)+.004*(i%2)) for t in np.linspace(0,1,7)]; q=top[-1]; A=np.radians(af); out_=np.array([sx*np.sin(A),0,np.cos(A)]); dn=q[1]-ln
                hang=[q+np.array([0,-dn*t,0])+out_*(-.004*np.sin(t*3.1)-.020*t+.012*t**2*(1 if i%3 else 1.8))+np.array([np.cos(A),0,0])*sx*.007*np.sin(t*4.5+i) for t in(.25,.5,.75,1)]; lock(np.array(top+hang),r,tip=.003,body=(.6,1,1,.85))
            for j in range(7):   # 가르마에서 양옆으로 빗어 내린 앞머리와 윗머리: 나란히 부채꼴로
                u=j/6; w=N_()*1.5; lay=.002+.0035*(j%2)+.003*u; r=.0118*rng.uniform(.9,1.15); a0=3+40*u**2; e0=59+29*u; a1=74+36*u; L2=(.70,1.,.88,1.02,.94,1.,.97)[j]
                top=[onS(sx*(a0+(a1-a0)*np.sin(t*1.45)**1.1+w*np.sin(t*6)),e0+(-16-e0)*t**(1.75-.35*u),lay+.004*np.sin(t*3)) for t in np.linspace(0,1,8)]; q=top[-1]
                if j<3: top[-1][0]=sx*max(abs(q[0]),.108); q=top[-1]
                dn=(q[1]-end)*L2; hang=[q+np.array([sx*(.010*np.sin(t*4+j)*t+.004*t),-dn*t,(.004 if not fem else .030*(1-u))*t+.006*np.sin(t*5+j*2)*t]) for t in(.25,.5,.75,1)]; lock(np.array(top+hang),r,k=.0016,tip=.002,body=(.75,1,1,.8))
    V,N,F=vol.mesh(); g_=np.clip((V[:,1]-.02)/.25,0,1); rel=v.at(V); C=hc*(.62+.36*g_+.30*sm((rel-.004)/.022)*(rel<.045)+.15*(rel>=.045))[:,None]; dl,il=cKDTree(np.concatenate(LP)).query(V,k=2); C=C*(1+.20*np.concatenate(LT)[il[:,0]]+.10*sm((.020-dl[:,0])/.012)*0-.30*sm((dl[:,0]-.012)/.012))[:,None]
    dd=v.at(V); k=(dd>-.004); F=F[k[F].any(1)]; o['hair']=(V,N,F,np.clip(C,0,1)); o['hv']=vol
    if c['bd']:
        b=c['bd']; H=.0028; bv=Vol([-.125,-.19 if b==3 else -.05,-.03],[.125,.135,.18],H); P=bv.P; hd=map_coordinates(v.d,np.moveaxis((P-v.lo)/v.h,-1,0),order=1,mode='nearest'); X=np.abs(P[...,0])/W; Y=P[...,1]; Z=P[...,2]
        upy=np.interp(X,[0,.012,.030,.048,.066,.090,.105],[.066,.066,.056,.054,.066,.098,.125]); mk=sm((upy-Y)/.010+.4)*sm((Y+.012)/.014)*sm((Z+.004)/.018); lip=((X/.0270)**2+((Y-.0475)/.0088)**2); mk*=sm((lip-1)/.30); t=(.0045,.009,.012)[b-1]; mk=mk; bv.d=np.maximum(hd-(-.012+mk*(.012+t)+mk*.0010*np.sin(P[...,0]*420+Y*60)),-(Z+.02)).astype('f4')
        for sx in(-1,1):                                        # 콧수염
            p=np.array([[sx*x*W,y,zf_(v,sx*x*W,y)+.002] for x,y in((.003,.0655),(.014,.0655),(.026,.058),(.034,.047),(.037,.036 if b<3 else .020))]); bv.stroke(p,np.array([.0040,.0055+.0014*b,.0050+.0014*b,.0040,.0015]),.004)
        if b>=2:
            for row,(y0,n_,hw_) in enumerate(((.060,10,.090),(.034,9,.066),(.012,8,.048))):
                for u in np.linspace(-1,1,n_):
                    x=u*hw_; y=y0+abs(u)**2*(.030 if row else .020)-(.022 if row==0 and abs(u)<.5 else 0)
                    if ((x/.031)**2+((y-.048)/.015)**2)<1: continue
                    z=zf_(v,x*W,y)
                    if z<0: continue
                    L=(.050 if b==2 else .100)*(1-.35*abs(u))*rng.uniform(.88,1.1)*(1,.95,.90)[row]; p0=np.array([x*W,y,z]); w=N_()*.004
                    p=[p0+np.array([-x*.30*t_+w*np.sin(t_*4),-L*t_,.010*np.sin(t_*2.6)-.018*t_*t_+.004*(2-row)]) for t_ in np.linspace(0,1,9)]; bv.stroke(p,np.interp(np.linspace(0,1,9),[0,.3,.7,.9,1],[.008,.0125,.0125,.008,.002]),.005)
        V,N,F=bv.mesh(); dd=v.at(V); k=dd>-.003; F=F[k[F].any(1)]; C=hc*(.74+.22*np.clip((V[:,1]+.1)/.2,0,1)+.22*sm((dd-.006)/.02))[:,None]; o['beard']=(V,N,F,np.clip(C,0,1)); o['bv']=bv
def hood(o,body):
    """머릿수건: 머리와 어깨를 부드럽게 덮는 천"""
    H=.0042; w=Vol([-.27,-.34,-.235],[.27,.34,.20],H); P=w.P; t=cKDTree(body); X,Y,Z=P[...,0],P[...,1],P[...,2]
    d=ell(P,(0,.160,-.016),(.146,.150,.156)); k=np.clip((.13-Y)/.40,0,1); d2=np.hypot(X/(.140+.085*k),(Z+.026+.01*k)/(.140+.012*k))-1; d2=smax(d2*.14,Y-.13,.07); d=smin(d,d2,.09)
    bd=np.full(P.shape[:3],9.,'f4'); q=(Y<0); bd[q]=t.query(P[q],k=1,workers=-1)[0]-.016; d=smin(d,bd,.05)
    a=np.degrees(np.arctan2(X,Z+.03)); fold=.0045*np.sin(np.radians(a)*17+Y*5)*sm((.10-Y)/.18); d=np.abs(d-fold)-.0026
    op=np.hypot(X/(.098+.03*sm((.02-Y)/.2)),np.where(Y>.13,(Y-.13)/.118,0))-1; d=smax(d,-np.maximum(op*.09,.030-Z),.006); d=np.maximum(d,-.235+.008*np.sin(np.radians(a)*5)-Y); far=np.abs(X)-.195+.10*np.clip((-Y-.17),0,1); d=np.maximum(d,far); w.d=d.astype('f4')
    V,N,F=w.mesh(); return V,N,F,np.ones((len(V),3))
def slim(m,n,vol=None):
    import fast_simplification as fs
    V,N,F,C=m; u=np.unique(F); mp=np.zeros(len(V),int); mp[u]=np.arange(len(u)); V,N,C,F=V[u],N[u],C[u],mp[F]
    if len(F)<=n: return V,N,F,C
    v2,f2=fs.simplify(V.astype('f4'),F.astype('i4'),target_reduction=1-n/len(F)); i=cKDTree(V).query(v2)[1]; V=v2.astype(float); F=f2.astype(int); fn=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); M=np.zeros_like(V); [np.add.at(M,F[:,j],fn) for j in range(3)]; M=nz(M); M*=np.where((M*N[i]).sum(1,keepdims=True)<-.2,-1,1); return V,M,F,C[i]
def zf_(v,x,y): zz=np.linspace(.16,.0,300); h=v.at(np.stack([np.full(300,x),np.full(300,y),zz],-1))<0; return zz[np.argmax(h)] if h.any() else -1.
def eyeimg(col,S=256):
    y,x=np.mgrid[0:S,0:S]; x=(x+.5)/S-.5; y=(y+.5)/S-.5; r=np.hypot(x,y)/1.6*np.pi; a=np.arctan2(y,x); I=np.ones((S,S,3))*np.array([.97,.955,.935]); c=np.array([int(col[i:i+2],16)/255 for i in(0,2,4)]); ri=.68; k=sm((ri-r)/.035)[...,None]
    ir=c*(.86+.75*np.clip((y+.02)*3.2,-.55,1))[...,None]*(1+.10*np.sin(a*26)*sm((r-.25)/.1))[...,None]; ir*=(1-.55*sm((r-.57)/.10))[...,None]; I=I*(1-k)+np.clip(ir,0,1)*k; k=sm((.34-r)/.03)[...,None]; I=I*(1-k)+np.array([.035,.022,.02])*k
    for cx,cy,rr,a_ in((.045,-.055,.027,1.),(-.045,.050,.014,.55)): k=(a_*sm((rr-np.hypot(x-cx,y-cy))/.008+.5))[...,None]; I=I*(1-k)+k
    return Image.fromarray((np.clip(I,0,1)*255).astype('u1'))
def run(K):
    f=('h_%s'%K if K not in('manA','manB','old','womA','womB','boy') else 'v_%s'%K); g=GLB(G+'env/glb0/%s.glb'%f); g.j.setdefault('extensionsUsed',[]); cf=CFS[K]; mo=lambda d:{a:b for a,b in d.items() if a in hf.MO}
    BN=hf.bones(hf.shape(mo(cf['M']),mo(cf['D']))); hj=[x[2] for x in BN if x[0].endswith(':Head')][0]; O=np.array([0,hj[1]-.012,hj[2]+.034]); o=build(K); SC=T[K].get('S',1.07)
    node,pr,_=[q for q in g.prims() if q[2]=='skin'][0]; skin=node['skin']; jl=[re.sub('mixamorig:?','',g.j['nodes'][i]['name']) for i in g.j['skins'][skin]['joints']]; HJ,NJ,CJ=jl.index('Head'),jl.index('Neck'),jl.index('Spine2')
    V=g.rd(pr['attributes']['POSITION']).astype(float)-UP; F=g.rd(pr['indices']).reshape(-1,3).astype(int); cut=hj[1]-.030; F=F[~((V[F][:,:,1]>cut).any(1))]; pr['indices']=g.add(F.astype('u4').reshape(-1),'SCALAR')
    n=len(V); sk=hx(o['c']['skin'])*GAME; pr['attributes']['COLOR_0']=g.add(np.c_[np.tile(sk,(n,1)),np.ones(n)].astype('f4'),'VEC4'); white=g.img(Image.new('RGB',(8,8),(255,255,255)),'white',90)
    mt=g.j['materials'][pr['material']]; mt['pbrMetallicRoughness'].update(baseColorTexture={'index':white},roughnessFactor=.55); mt.pop('normalTexture',None)
    g.drop(['hair','locks','beard','eyebrows','eyes','eyelashes']); par=[n for n in g.j['nodes']+g.j['scenes'] if g.j['nodes'].index(node) in n.get('children',n.get('nodes',[]))][0]; par=par.get('children',par.get('nodes'))
    def mm(name,tx,ro): g.j['materials'].append({'name':name,'pbrMetallicRoughness':{'baseColorTexture':{'index':tx},'metallicFactor':0,'roughnessFactor':ro}}); return len(g.j['materials'])-1
    tri=0; hero=f[0]=='h'; Q_=(15000,15000,7000,9000) if hero else (6000,5000,2600,4000)
    def put(name,V,N,F,C,mat,uv=None):
        nonlocal tri; u=np.unique(F); mp=np.zeros(len(V),int); mp[u]=np.arange(len(u)); V,N,C,F=V[u],N[u],C[u],mp[F]; uv=np.full((len(V),2),.5) if uv is None else uv[u]
        y=V[:,1]; J=np.zeros((len(V),4)); W_=np.zeros((len(V),4)); J[:,0]=HJ; J[:,1]=NJ; w=np.clip((.0-y)/.06,0,1) if name=='skin' else np.clip((-.02-y)/.16,0,.6); W_[:,0]=1-w; W_[:,1]=w; tri+=len(F); g.mesh(name,V*SC+O,N,uv,C,J,W_,F,mat,skin,par)
    put('skin',*slim(o['skin'],Q_[0]),pr['material'])
    em=mm('eyes',g.img(eyeimg(o['c']['iris']),'eyes',92),.18)
    for V,N,uv,F in o['eyes']: put('eyes',V,N,F,np.ones((len(V),3)),em,uv)
    for nm,ro in(('eyelashes',.6),('eyebrows',.8)):
        m=mm(nm,white,ro)
        for (V,N,F),c in o[nm]: put(nm,V,N,F,np.tile(c,(len(V),1)),m)
    put('locks',*slim(o['hair'],Q_[1]),mm('locks',white,.58))
    if 'beard' in o: put('beard',*slim(o['beard'],Q_[2]),mm('beard',white,.62))
    # 머릿수건은 새로 짜고, 다윗의 머리띠는 새 머리에 맞춘다
    cv=[(p,g.j['materials'][p['material']]) for _,p,n in g.prims() if n=='cover']
    if cv:
        ln=[p for _,p,n in g.prims() if n=='linen'][0]; B_=g.rd(ln['attributes']['POSITION']).astype(float)-UP-O; B_=B_[(np.abs(B_[:,0])<.22)&(B_[:,1]>-.42)]; V,N,F,C=slim(hood(o,B_),Q_[3]); mat=cv[0][0]['material']; g.drop(['cover','cord']); ang=np.arctan2(V[:,0],V[:,2]+.03); uv=np.stack([ang*.20/.14*.7,V[:,1]*3.2],-1); g.j['materials'][mat]['doubleSided']=True
        y=V[:,1]; J=np.zeros((len(V),4)); W_=np.zeros((len(V),4)); J[:,0]=HJ; J[:,1]=NJ; J[:,2]=CJ; w2=sm((-.05-y)/.09); w1=sm((.06-y)/.10)*(1-w2); W_[:,2]=w2; W_[:,1]=w1; W_[:,0]=1-w1-w2; par=[n for n in g.j['nodes']+g.j['scenes'] if g.j['nodes'].index(node) in n.get('children',n.get('nodes',[]))][0]; par=par.get('children',par.get('nodes')); g.mesh('cover',V*np.where(V[:,1:2]>-.05,SC,1+(SC-1)*np.clip(1+(V[:,1:2]+.05)/.12,0,1))+O,N,uv,C,J,W_,F,mat,skin,par); tri+=len(F)
    for nd,pp,nn in g.prims():
        if K=='david' and nn=='leather':
            Q=g.rd(pp['attributes']['POSITION']).astype(float)-UP-O; F=g.rd(pp['indices']).reshape(-1,3).astype(int); F=F[~(Q[F][:,:,1]>.05).all(1)]; pp['indices']=g.add(F.astype('u4').reshape(-1),'SCALAR')
            a=np.radians(np.linspace(0,360,73)); hv=o['hv']; pts=[]
            for A in a:
                n_=np.array([np.sin(A),0,np.cos(A)]); c_=np.array([0,.205-.030*(1-np.cos(A))/2,-.006]); z=np.linspace(.17,.05,121); D=np.minimum(hv.at(c_+n_*z[:,None]),o['v'].at(c_+n_*z[:,None])); pts.append(z[np.argmax(D<0)])
            from scipy.ndimage import uniform_filter1d as uf; rr=np.array(pts[:-1]); from scipy.ndimage import maximum_filter1d as mf; rr=uf(mf(rr,9,mode='wrap'),13,mode='wrap'); rr=np.r_[rr,rr[:1]]; n_=np.stack([np.sin(a),0*a,np.cos(a)],-1); p=np.stack([np.sin(a)*rr,.205-.030*(1-np.cos(a))/2,np.cos(a)*rr-.006],-1); V,N,F=tube(p-n_*.001,np.full(73,.0085),n_,.45,10); g.j['materials'].append({'name':'headband','pbrMetallicRoughness':{'baseColorTexture':{'index':white},'metallicFactor':0,'roughnessFactor':.7}}); put('headband',V,N,F,np.tile(hx('6b4424'),(len(V),1)),len(g.j['materials'])-1); break
    os.makedirs(G+'env/glbT',exist_ok=True); p=G+'env/glbT/%s.glb'%f; g.save(p); print(K,'삼각형',tri,os.path.getsize(p)//1000,'KB')
if __name__=='__main__':
    for k in _a[1:]: run(k)
