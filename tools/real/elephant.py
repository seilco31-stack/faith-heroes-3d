# elephant.py : 코끼리 (쓸 수 있는 모델이 없어 직접). 둥근 근육을 이어 붙여 한 장의 살갗으로 만들고, 주름과 얼룩을 그림으로 입힌다 → models/real_elephant.js
import numpy as np,bpy,sys; sys.path.insert(0,'/root/g3d/mk/real'); import rig,tone
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
A=np.array; P=[]; B=[]
def cap(b,a,c,r,q=None,k=.08): P.append((b,'c',A(a,float),A(c,float),r,r if q is None else q,k))
def ell(b,c,r,k=.1,M=None): P.append((b,'e',A(c,float),A(r,float),M,0,k))
def bone(n,p,x): B.append([n,p,list(map(float,x))])
bone('root',None,(0,1.75,-.85)); bone('spine','root',(0,1.85,-.3)); bone('chest','spine',(0,1.8,.45)); bone('neck','chest',(0,2.0,.95)); bone('head','neck',(0,2.28,1.25)); bone('jaw','head',(0,1.95,1.5))
T=[(0,2.02,-1.42),(0,1.75,-1.52),(0,1.45,-1.55),(0,1.15,-1.56)]
for i,q in enumerate(T): bone(f't{i+1}','root' if i==0 else f't{i}',q)
ell('spine',(0,1.72,-.25),(.66,.72,.95),.15); ell('chest',(0,1.68,.42),(.60,.74,.58),.15); ell('root',(0,1.72,-.88),(.60,.70,.52),.15); cap('spine',(0,2.18,.35),(0,2.22,-.75),.26,.24,.2); ell('chest',(0,1.25,.72),(.34,.40,.34),.15)
cap('neck',(0,1.95,.80),(0,2.20,1.25),.50,.38,.15)
ell('head',(0,2.30,1.40),(.36,.43,.38),.08); [ell('head',(s*.14,2.63,1.33),(.19,.17,.22),.10) for s in(1,-1)]; ell('head',(0,2.20,1.66),(.22,.28,.20),.08); [ell('head',(s*.19,2.02,1.60),(.13,.22,.17),.08) for s in(1,-1)]; [ell('head',(s*.27,2.30,1.57),(.07,.06,.09),.05) for s in(1,-1)]; ell('jaw',(0,1.80,1.58),(.13,.11,.24),.06)
TR=[(0,2.14,1.78),(0,1.86,1.95),(0,1.55,2.03),(0,1.24,2.06),(0,.94,2.05),(0,.67,2.05),(0,.44,2.10),(0,.30,2.22)]; RR=[.215,.18,.155,.135,.118,.10,.086,.072]
for i in range(7): bone(f'k{i+1}','head' if i==0 else f'k{i}',TR[i]); cap(f'k{i+1}',TR[i],TR[i+1],RR[i],RR[i+1],.03)
for s,n in((1,'L'),(-1,'R')):
    a=.42*s; M=A([[np.cos(a),0,np.sin(-a)],[0,1,0],[np.sin(a),0,np.cos(a)]])     # 귀: 뒤로 갈수록 벌어진다
    bone('e'+n,'head',(s*.35,2.32,1.30)); ell('e'+n,(s*.53,2.16,.96),(.040,.47,.42),.03,M); ell('e'+n,(s*.50,1.80,1.08),(.036,.30,.22),.05,M); cap('e'+n,(s*.33,2.42,1.32),(s*.36,2.02,1.30),.05,.05,.05)
    for c,(a_,pa) in(('f',([(s*.36,1.45,.62),(s*.38,1.08,.56),(s*.37,.58,.64),(s*.37,.12,.64)],'chest')),('h',([(s*.34,1.50,-.88),(s*.37,.98,-.76),(s*.35,.52,-.98),(s*.35,.12,-.93)],'root'))):
        for i,q in enumerate(a_): bone(c+n+str(i+1),pa if i==0 else c+n+str(i),q)
        r=(.29,.215,.165,.175) if c=='f' else (.33,.235,.165,.175)
        for i in range(3): cap(c+n+str(i+1),a_[i],a_[i+1],r[i],r[i+1],.10 if i==0 else .05)
        f=a_[3]; ell(c+n+'4',(f[0],.075,f[2]+.03),(.205,.085,.225),.05)
for i in range(4): cap(f't{i+1}',T[i],T[i+1] if i<3 else (0,.95,-1.57),[.07,.045,.035,.03][i],[.045,.035,.03,.045][i],.03)
def dist(p,q):
    if q[1]=='c':
        d=q[3]-q[2]; t=np.clip(((p-q[2])@d)/(d@d),0,1); return np.linalg.norm(p-q[2]-t[:,None]*d,axis=1)-(q[4]+(q[5]-q[4])*t)
    x=p-q[2]; x=x@q[4].T if q[4] is not None else x; k0=np.linalg.norm(x/q[3],axis=1); k1=np.linalg.norm(x/q[3]**2,axis=1); return k0*(k0-1)/np.maximum(k1,1e-9)
def sdf(p):
    d=None
    for q in P:
        e=dist(p,q)
        if d is None: d=e; continue
        k=q[6]; h=np.clip(.5+.5*(d-e)/k,0,1); d=d+(e-d)*h-k*h*(1-h)
    d=np.maximum(d,-(p[:,1]-.0)*1.0)
    return d
res=.024; lo=A([-1.05,-.06,-1.72]); hi=A([1.05,2.95,2.42]); ax=[np.arange(lo[i],hi[i],res) for i in range(3)]; YZ=np.stack(np.meshgrid(ax[1],ax[2],indexing='ij'),-1).reshape(-1,2); G=np.empty([len(a) for a in ax],np.float32)
for i,x in enumerate(ax[0]): G[i]=sdf(np.c_[np.full(len(YZ),x),YZ]).reshape(len(ax[1]),-1)
V,F,_,_=marching_cubes(G,0,spacing=(res,)*3); V=V+lo; F=F[:,::-1]; print(len(F))
bpy.ops.wm.read_factory_settings(use_empty=True); me=bpy.data.meshes.new('b'); me.from_pydata(V.tolist(),[],F.tolist()); ob=bpy.data.objects.new('b',me); bpy.context.collection.objects.link(ob); m=ob.modifiers.new('d','DECIMATE'); m.ratio=12500/len(F); m.use_collapse_triangulate=True
bpy.context.view_layer.objects.active=ob; ob.select_set(True); bpy.ops.object.modifier_apply(modifier='d'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.25,island_margin=.006); bpy.ops.object.mode_set(mode='OBJECT'); me=ob.data
co=A([q.co[:] for q in me.vertices]); uv=me.uv_layers.active.data; d={}; v=[];u=[];g=[];f=[]
for p in me.polygons:
    t=[]
    for li in p.loop_indices:
        i=me.loops[li].vertex_index; q=tuple(round(x,5) for x in uv[li].uv); k=(i,q)
        if k not in d: d[k]=len(v); v.append(co[i]); u.append(q); g.append(i)
        t.append(d[k])
    f.append(t)
v,u,g,f=map(A,(v,u,g,f)); n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); 
if (v[f[:,0]]*n).sum()<0: f=f[:,::-1]
nm=[b[0] for b in B]; 
for b in B: b[1]=nm.index(b[1]) if b[1] else -1
D=np.full((len(co),len(B)),9.)
for p in P: i=nm.index(p[0]); D[:,i]=np.minimum(D[:,i],dist(co,p))
W=np.exp(-np.maximum(D-D.min(1,keepdims=True),0)/.06); 
for s,q in((1,'L'),(-1,'R')):
    for i,b in enumerate(nm):
        if len(b)>1 and b[1]==q: W[co[:,0]*s<.02,i]=0
W/=W.sum(1,keepdims=True); E=np.unique(np.sort(np.concatenate([g[f][:,[0,1]],g[f][:,[1,2]],g[f][:,[2,0]]]),1),axis=0)
for _ in range(6):
    S=np.zeros_like(W); c=np.zeros(len(co)); np.add.at(S,E[:,0],W[E[:,1]]); np.add.at(S,E[:,1],W[E[:,0]]); np.add.at(c,E[:,0],1); np.add.at(c,E[:,1],1); W=.5*W+.5*S/c[:,None]
W=W[g]
# 살갗 그림: 금처럼 갈라진 주름(가까운 점 둘의 거리 차), 코와 다리의 가로 주름, 흙 묻은 얼룩, 귀와 코의 분홍 반점
S=1024; Pm=tone.bake(v,f,u,S,0); k=~np.isnan(Pm[...,0]); p=Pm[k].astype(float); rg=np.random.default_rng(4); ss=tone.ss
def worley(st,N,w):
    q=p*st; L=q.min(0)-.1; H=q.max(0)+.1; t=cKDTree(rg.uniform(L,H,(int(N*np.prod(H-L)),3))); dd,_=t.query(q,k=2,workers=-1); return np.exp(-(dd[:,1]-dd[:,0])/w)
def noise(fr,o=3):
    s=0; a=1
    for i in range(o):
        ph=rg.uniform(0,7,(6,4)); dr=rg.normal(size=(6,3)); dr/=np.linalg.norm(dr,axis=1)[:,None]; s=s+a*sum(np.sin(p@(dr[j]*fr*2**i*6.28)+ph[j,0]) for j in range(6))/3; a*=.55
    return s
x,y,z=p.T; c1=worley(A([.8,1.3,.8]),2600,.013); c2=worley(A([.6,1.7,.6]),170,.022); c3=worley(A([1,1,1]),9000,.009); tr=ss(1.72,1.84,z)*(y<2.2); lg=(1-ss(.9,1.25,y))*(z<1.7)
sT=np.where(y>1.9,2.2-y,2.2-y); ring=.5+.5*np.sin((y+.10*noise(1.3,1)*.2)*2*np.pi/.052); ringL=.5+.5*np.sin((y+.03*noise(1.1,2))*2*np.pi/.085)
h=(.45*c1+.55*c2*(.35+.65*ss(-.5,.8,noise(.8,2)))+.22*c3); h=h*(1-.5*tr)+tr*(1-ring)**2*.62+lg*(1-ringL)**4*.35*ss(.15,.3,y); ear=np.min([dist(p,q) for q in P if q[0][0]=='e'],0)<.03; h=np.where(ear,.35*c1+.35*c2,h); h=np.clip(h,0,1.6)/1.6
b=A([.54,.505,.465]); C=b*(1+.10*noise(.5,2)+.07*noise(2.2,3))[:,None]; C=C*(1-.42*h[:,None]); C=C*(1-.0)+0; mud=np.clip(ss(.1,.9,noise(.7,3)*.5+.5*ss(1.6,2.4,y)+.25*(1-ss(.0,.7,y))),0,1)*.38; C=C*(1-mud[:,None])+A([.60,.50,.37])*mud[:,None]*(1-.35*h[:,None])
fk=ss(.55,1.1,noise(9,2))*(ear*ss(-.3,.8,noise(1.2,2))+tr*(1-ss(.7,1.9,y))*.7); C=C*(1-.55*fk[:,None])+A([.68,.47,.40])*.55*fk[:,None]
nail=np.zeros(len(p))
for s in(1,-1):
    for zc in(.64,-.93):
        for a in(-.9,-.45,0,.45,.9): q=A([s*.36+np.sin(a)*.20,.065,zc+.03+np.cos(a)*.22]); nail=np.maximum(nail,1-ss(.035,.050,np.linalg.norm((p-q)*A([1,.8,1]),axis=1)))
C=C*(1-nail[:,None])+A([.66,.58,.46])*nail[:,None]
for s in(1,-1):
    e=A([s*.325,2.30,1.63]); r=np.linalg.norm(p-e,axis=1); q=np.exp(-(r/.075)**2); C*=(1-.45*q)[:,None]
C*=(1-.55*(np.exp(-((y-1.90)/.022)**2)*(z>1.42)*(z<1.80)*(abs(x)<.2)))[:,None]; C[(z<-1.48)&(y<1.16)]*=.25
I=np.zeros((S,S,3)); I[k]=np.clip(C,0,1); H=np.zeros((S,S)); H[k]=1-h
from scipy.ndimage import distance_transform_edt as edt; _,ix=edt(~k,return_indices=True); I=I[ix[0],ix[1]]; H=H[ix[0],ix[1]]
# 눈과 어금니는 따로 붙인다(beast.part.js)
C=C; rig.pack('elephant',v,f,u,g,W,B,I.astype(np.float32),np.repeat(H[...,None],3,2).astype(np.float32),0,{'bump':1}); np.savez('/tmp/rig_elephant.npz',v=v,f=f,u=u)
