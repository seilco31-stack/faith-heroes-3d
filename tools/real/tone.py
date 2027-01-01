# 그림 색 손질과 물체 나누기
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
EXTRA={}
def comp(f,g,n=None):
    _,G=np.unique(g,return_inverse=True); e=G[f]; _,l=connected_components(coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,2]])),(G.max()+1,)*2),False); return l[e[:,0]]
def tone(k,T):
    L=T.mean(2,keepdims=True)
    if k=='cowthin':   # 여윈 소: 잿빛 도는 누런색
        d=np.clip((.42-L)/.30,0,1); b=np.array([.34,.285,.23])*(.80+1.3*L); return np.clip(T*np.array([.62,.57,.50])*(1-d)+b*d,0,1)
    if k=='cow':   # 검은 얼룩 → 붉은 갈색
        d=np.clip((.42-L)/.30,0,1); b=np.array([.46,.25,.13])*(.55+1.9*L); return T*(1-d)+b*d
    if k=='sheep': return np.clip(T**.85*np.array([1.05,1.0,.92]),0,1)
    if k=='donkey': return np.clip(T**.72*np.array([1.12,1.08,1.04]),0,1)
    if k=='wolf': return np.clip((L*.45+T*.55)**.85*np.array([1.10,1.0,.90]),0,1)
    if k=='deer': return np.clip(T**.72,0,1)
    return T
def pre_camel(v,f,u,m,g):
    l=comp(f,g); c=np.bincount(l); big=c.argmax(); body=l==big; z=v[f][:,:,2].mean(1); y=v[f][:,:,1]; rope=np.array([y[l==i].min()<1.3 and z[l==i].mean()>1.0 for i in range(len(c))])[l]; f2=f[~body&~rope]; v=v.copy(); D=np.interp(v[:,2],[-.85,-.75,-.65,-.55,-.45,-.35,-.25,-.15,-.05,.05,.15,.25,.35,.45,.58],[0,0,.03,.05,.06,.04,-.01,-.06,-.11,-.15,-.17,-.13,-.08,-.03,0]); v[:,1]+=D*ss(1.45,1.95,v[:,1]); global CG; CG=(f2,v.copy()); return v,np.r_[f[body],f2],u,m,g,3*int(body.sum())

def pre_deer(v,f,u,m,g): q=v[f]; a=(q[:,:,1].min(1)>1.368)&(q[:,:,2].min(1)>.50)&(abs(q[:,:,0]).min(1)>.018)|(q[:,:,1].min(1)>1.42); return v,np.r_[f[~a],f[a]],u,m,g,3*int((~a).sum())
def post_deer(v,f,u,W,B):
    i=[b[0] for b in B].index('head'); W=W.copy(); q=v[:,1]>1.38; W[q]=0; W[q,i]=1; return W

# --- 나귀: 사진으로 뜬 모델이라 몸이 비스듬하고 고개를 돌리고 걷는 중이다 → 바로 세운다
def rot(v,y,c=(0,0,0)):
    a,b=np.cos(y),np.sin(y); q=v-np.array(c); return np.stack([a*q[:,0]+b*q[:,2],q[:,1],-b*q[:,0]+a*q[:,2]],1)+np.array(c)
def pre_donkey(v,f,u,m,g):
    v=rot(v,-.18); q=(v[:,1]>.6)&(v[:,1]<.95)&(v[:,2]>-.6)&(v[:,2]<.1); x=(np.percentile(v[q,0],2)+np.percentile(v[q,0],98))/2; v=v-[x+.03,0,0]; return v,f,u,m,g,0
def legs(v,f,g,ys):
    out=[]; _,G=np.unique(g,return_inverse=True)
    for y in ys:
        q=abs(v[f][:,:,1].mean(1)-y)<.04; F=G[f[q]]; n=G.max()+1; _,l=connected_components(coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),(n,n)),False); L=l[F[:,0]]; c=v[f[q]].mean(1); out.append([((c[L==i].min(0)+c[L==i].max(0))/2) for i in np.unique(L) if (L==i).sum()>40])
    return out
def bones_donkey(v,f,g,bones,C):
    global BK; B=bones('donkey',v,C); S=legs(v,f,g,(.05,.15,.33)); nm=[b[0] for b in B]; BK={}
    for a in 'fh':
        for s,q in((1,'L'),(-1,'R')):
            P=[]
            for c in S:
                k=[p for p in c if (p[2]>-.1)==(a=='f')]; k.sort(key=lambda p:p[0]*s); P.append(k[-1])
            i=nm.index(a+q+'1'); hip=C[a][0]; x=P[2][0]*.95; B[i][2]=[x,hip[0],hip[1]]; w=P[2].copy(); w[1]=.33; kn=(np.array(B[i][2])*.5+w*.5); kn[2]+=(.05 if a=='h' else -.03); B[i+1][2]=kn.tolist(); B[i+2][2]=w.tolist(); ft=P[0].copy(); ft[1]=.07; B[i+3][2]=ft.tolist(); print(a+q,np.round(B[i][2],2),np.round(w,2),np.round(ft,2))
    X=lambda n,x:B[nm.index(n)][2].__setitem__(0,x)
    X('neck',.03); X('head',.14); X('jaw',.22); return B
def fin_donkey(v,f,g,W,B):
    import rig; nm=[b[0] for b in B]; tgt={'f':rig.L['donkey']['f'][3],'h':rig.L['donkey']['h'][3]}; P={}
    for a in 'fh':
        for s,q in((1,'L'),(-1,'R')):
            i=nm.index(a+q+'1'); h=np.array(B[i][2]); ft=np.array(B[i+3][2]); tz=tgt[a][1]-h[2]; d=ft-h; a0=np.arctan2(d[2],-d[1]); a1=np.arctan2(tz,-d[1]); r=-(a1-a0); xt=s*.135-h[0]; az=np.arctan2(xt,-d[1])-np.arctan2(d[0],-d[1]); P[a+q+'1']=(r*1.0,0,az); P[a+q+'4']=(-r,0,-az); print(a+q,round(r,2),round(az,2))
    P['neck']=(0,-.35,.03); P['head']=(0,.35-HY,-.03)
    v=rig.skin(v,W,B,P); x0=v[v[:,1]>1.45,0].mean(); print('귀 x',x0,'주둥이 x',v[MZ,0].mean())
    for a in 'fh':
        for q in 'LR':
            i=nm.index(a+q+'1'); w=W[:,i:i+4].sum(1); m=W[:,i+3]>.5; lo=np.percentile(v[m,1],3); h=B[i][2][1]; t=np.clip((h-v[:,1])/(h-lo),0,1)*w; v=v-np.stack([t*0,t*lo,t*0],1); 
            for j in range(4): B[i+j][2][1]-=lo*min(1,max(0,(h-B[i+j][2][1])/(h-lo)))
    for b in B:
        if b[0] in('neck','head','jaw','root','spine','chest') or b[0][0]=='t': b[2][0]=0.0
    return v
# --- 말: 얼룩을 지우고 밤색 말로, 갈기를 심는다
def bake(v,f,u,S,n):
    """UV 그림 위에 각 점의 3차원 자리를 찍는다"""
    P=np.full((S,S,3),np.nan,np.float32); px=np.stack([u[:,0]*(S-1),(1-u[:,1])*(S-1)],1)
    for t in f:
        a,b,c=px[t]; x0,y0=np.floor(px[t].min(0)).astype(int)-1; x1,y1=np.ceil(px[t].max(0)).astype(int)+1; x0=max(x0,0);y0=max(y0,0);x1=min(x1,S-1);y1=min(y1,S-1)
        if x1<x0 or y1<y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1)); d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d)<1e-9: continue
        w1=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d; w2=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/d; w0=1-w1-w2; k=(w0>-.35)&(w1>-.35)&(w2>-.35)
        q=w0[...,None]*v[t[0]]+w1[...,None]*v[t[1]]+w2[...,None]*v[t[2]]; P[Y[k],X[k]]=q[k]
    return P
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def pre_horse(v,f,u,m,g):
    u=u.copy(); vm=np.zeros(len(v),int); vm[f[:,0]]=m; vm[f[:,1]]=m; vm[f[:,2]]=m
    u=u-np.floor(u); a=vm==0; u[a]=[.9,.05]; b=vm==2; U=u[b].copy(); u[b]=np.stack([.82+(np.clip(U[:,0],.27,.73)-.27)/.46*.16,.35+U[:,1]*.62],1); e=vm==3; U=u[e].copy(); u[e]=np.stack([.82+U[:,0]*.16,.13+U[:,1]*.16],1); c=vm==1; u[c]=np.stack([u[c][:,0]*.8,u[c][:,1]],1)
    # 갈기: 목덜미 선을 따라 가닥을 심어 한쪽(-x)으로 넘긴다
    bv=v[c]; rg=np.random.default_rng(5); V=[];U2=[];F=[];o=len(v)
    zs=np.linspace(.22,.93,36); cr=[]
    for z in zs: q=bv[(abs(bv[:,2]-z)<.07)&(abs(bv[:,0])<.07)&(bv[:,1]>1.3)]; cr.append(q[:,1].max())
    cr=np.convolve(np.pad(cr,2,'edge'),np.ones(5)/5,'valid')
    def half(y,z):
        q=bv[(abs(bv[:,1]-y)<.045)&(abs(bv[:,2]-z)<.07)]; return abs(q[:,0]).max() if len(q)>2 else .05
    for n in range(190):
        t=rg.random(); z=.24+t*.68; y=np.interp(z,zs,cr); fl=n%19==0; sd=-1 if rg.random()<.86 else 1; L=rg.uniform(.20,.34)*(1-.35*abs(t-.5)*2); w=rg.uniform(.022,.04); x0=rg.uniform(-.008,.012); pr=None; dz=rg.uniform(-.05,.02); tx=rg.uniform(.84,.96); up=rg.uniform(.012,.03)
        for j in range(5):
            s=j/4; yy=y+up*(1-s)**2*1.0+.012-L*s**1.25*1.0; yy=yy if j else y+.005; hw=half(min(yy,y-.02),z+dz*s) if j else 0; xx=x0 if j==0 else sd*max((hw+.012+.01*rg.random())*min(1,(s*2.2)),.02); zz=z+dz*s-.05*s; ww=w*(1-.75*s**2)
            for k in(-1,1): V.append([xx,yy,zz+k*ww*.5]); U2.append([tx+k*.012,.95-.55*s])
            if j: b0=o+len(V)-4; F+= [[b0,b0+1,b0+2],[b0+1,b0+3,b0+2]]
    for n in range(16):   # 이마 갈기
        x0=rg.uniform(-.045,.045); tx=rg.uniform(.84,.96); L=rg.uniform(.13,.2)
        for j in range(4):
            s=j/3; zz=.93+.16*s+.02*rg.random(); yy=2.05-L*s-.0*s; q=bv[(abs(bv[:,1]-yy)<.03)&(abs(bv[:,0]-x0)<.04)]; zz=(q[:,2].max()+.012) if len(q) and j else .93
            for k in(-1,1): V.append([x0+k*.014*(1-.7*s),yy,zz]); U2.append([tx+k*.012,.95-.5*s])
            if j: b0=o+len(V)-4; F+= [[b0,b0+1,b0+2],[b0+1,b0+3,b0+2]]
    V=np.array(V); v=np.r_[v,V]; u=np.r_[u,np.array(U2)]; f=np.r_[f,np.array(F)]; m=np.r_[m,np.full(len(F),4)]; g=np.r_[g,10**9+np.arange(len(V))]; global HN; HN=(o,V); return v,f,u,m,g,0
def post_horse(v,f,u,W,B):
    o,V=HN; W=W.copy(); from scipy.spatial import cKDTree; t=cKDTree(v[:o]); cr=V.copy(); cr[:,0]*=.6; _,i=t.query(cr); W[o:]=W[i]; nm=[b[0] for b in B]
    return W
def img_horse(v,f,u):
    import norm; from scipy.ndimage import gaussian_filter as G; S=1024; o=HN[0]; body=(u[f][:,:,0].max(1)<.801)&(f.max(1)<o); ub=u.copy(); ub[:,0]/=.8; P=bake(v,f[body],ub,S,0); T=norm.pic('horse',2); I=np.array(__import__('PIL.Image',fromlist=['x']).fromarray((T*255).astype(np.uint8)).resize((S,S)))/255.
    rg=np.random.default_rng(2); n1=G(rg.normal(size=(S,S)),(1,3)); n1/=n1.std(); n2=G(rg.normal(size=(S,S)),30); n2/=n2.std(); n3=G(rg.normal(size=(S,S)),8); n3/=n3.std()
    y=np.nan_to_num(P[...,1],nan=1.3); z=np.nan_to_num(P[...,2],nan=0); x=np.nan_to_num(P[...,0],nan=0); b=np.array([.40,.235,.13]); C=b*(1+.055*n1+.07*n2+.04*n3)[...,None]; C*= (.86+.28*ss(1.0,1.6,y))[...,None]
    bl=np.array([.060,.045,.038])*(1+.10*n1)[...,None]; k=1-ss(.50,.92,y); k=np.maximum(k,ss(1.10,1.27,z)*.85); k=np.maximum(k,ss(2.08,2.15,y)*.7); C=C*(1-k[...,None])+bl*k[...,None]
    wh=ss(.0,.10,.075-abs(x))*ss(.98,1.02,z)*ss(1.66,1.74,y)*0; 
    h=1-ss(.045,.075,y); C=C*(1-h[...,None])+np.array([.16,.13,.10])*h[...,None]
    dk=I.mean(2)<.2; C[dk]=C[dk]*.35
    O=np.zeros((S,1280,3)); O[:,:1024]=C; 
    st=G(rg.normal(size=(S,256)),(14,.7)); st/=st.std(); H=np.array([.085,.060,.045])*(1+.38*st)[...,None]; O[:,1024:]=H
    e=np.array(__import__('PIL.Image',fromlist=['x']).fromarray((norm.pic('horse',6)*255).astype(np.uint8)).resize((205,164)))/255.; y0=int(S*(1-.29)); x0=int(1280*.82); O[y0:y0+164,x0:x0+205]=np.array([.07,.035,.018]); O[int(S*.9):int(S*.99),1100:1240]=[.16,.13,.10]; return O.astype(np.float32)

def post_camel(v,f,u,W,B):   # 안장과 굴레는 다리를 따라 움직이지 않게
    nm=[b[0] for b in B]; q=np.unique(CG[0]); W=W.copy(); hd=v[q,2]>.85; W[q]=0; W[q[hd],nm.index('head')]=1; r=q[~hd]; t=np.clip((v[r,2]+.1)/.5,0,1); W[r,nm.index('spine')]=1-t; W[r,nm.index('chest')]=t; return W
FM=[None]
def post_donkey(v,f,u,W,B):  # 꼬리가 몸에 붙어 있어 따로 움직이지 않는다
    nm=[b[0] for b in B]; W=W.copy(); r=nm.index('root')
    for i in range(1,5): j=nm.index(f't{i}'); W[:,r]+=W[:,j]; W[:,j]=0
    global HY,MZ; E=v[v[:,1]>1.45].mean(0); q=np.where((v[:,1]<1.25)&(v[:,1]>1.0)&(v[:,2]>.2))[0]; s=(v[q]-E)@np.array([.7,0,.7]); MZ=q[s>np.percentile(s,92)]; d=v[MZ].mean(0)-E; HY=np.arctan2(d[0],d[2]); d[1]=0; d/=np.linalg.norm(d); print('고개',round(HY,2),E,v[MZ].mean(0))
    J=np.array([E[0],1.16,E[2]-.02]); n=d*.75+np.array([0,.66,0]); s=(v-J)@n; h=ss(-.08,.08,s)*(v[:,1]>.97); hi,ni,ji=nm.index('head'),nm.index('neck'),nm.index('jaw'); o=W.sum(1)-W[:,hi]-W[:,ni]-W[:,ji]; kk=(v[:,1]>.97)&(v[:,2]>.15); jw=W[:,ji]*(h>.95); a=(1-np.where(kk,o,0)); W[kk,hi]=(h*a)[kk]; W[kk,ni]=((1-h)*a)[kk]; W[kk,ji]=0; zz=kk&(h>.6); W[zz]=0; W[zz,hi]=h[zz]; W[zz,ni]=1-h[zz]; print('남의 가중치',o[kk&(h>.9)].max())
    for b in B:
        if b[0]=='head': b[2]=[float(E[0]),1.25,float(E[2])-.02]
        if b[0]=='jaw': b[2]=[float(E[0]),1.10,float(E[2])+.05]
        if b[0]=='neck': b[2]=[float(E[0])*.5,.92,.28]
    _,G=np.unique(np.round(v/.0013).astype(int),axis=0,return_inverse=True); G=G.ravel(); q=abs(v[f][:,:,1].mean(1)-.56)<.04; F=G[f[q]]; n=G.max()+1; _,l=connected_components(coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),(n,n)),False); L=l[F[:,0]]; c=v[f[q]].mean(1)
    for i in np.unique(L):
        k=c[L==i]
        if len(k)>25 and k[:,2].mean()<-.6: x,z=k[:,0].mean(),k[:,2].mean(); print('꼬리',len(k),x,z,np.ptp(k[:,0]),np.ptp(k[:,2])); lw=np.clip((.52-v[:,1])/.15,0,1); T=(v[:,0]>x-.055)&(v[:,0]<x+.055+.055*lw)&(v[:,2]<z+.045+.05*lw)&(v[:,1]>.24)&(v[:,1]<.95); W[T]=0; W[T,r]=1; n=T[f].sum(1); FM[0]=~((n>0)&(n<3)&(v[f][:,:,1].mean(1)<.50))
    return W

from scipy.ndimage import distance_transform_edt
def fill(T,u,f,n=2):
    """조각 사이 빈 곳(검은 틈)을 가까운 색으로 메운다"""
    S=T.shape[0]; w=T.shape[1]; k=1
    if S>1024: k=S//1024
    U=u-np.floor(u.min(0)); U=U%1.0 if U.max()>1.01 else U
    P=cover(U,f,S//k,w//k,n); _,ix=distance_transform_edt(~P,return_indices=True); T2=T[::k,::k][:S//k,:w//k]; return T2[ix[0],ix[1]]
def cover(u,f,H,W,n):
    from PIL import Image,ImageDraw
    I=Image.new('L',(W,H)); d=ImageDraw.Draw(I); p=np.stack([u[:,0]*(W-1),(1-u[:,1])*(H-1)],1)
    for t in f: d.polygon([tuple(p[i]) for i in t],fill=255)
    from scipy.ndimage import binary_erosion
    return binary_erosion(np.asarray(I)>0,iterations=n) if n else np.asarray(I)>0
def img_camel(v,f,u):
    import norm; T=norm.image('camel'); S=T.shape[0]; k=max(1,S//1024); T=T[::k,::k]; S=T.shape[0]; P=bake(v,f[:len(f)-len(CG[0])],u,S,0); L=T.mean(2); y,z=P[...,1],P[...,2]; q=(z>-.5)&(z<.2)&(y>1.0)&(y<1.75)&((L<.30)|((z>-.36)&(z<-.10))); from scipy.ndimage import binary_dilation as D; q=D(q,iterations=5); _,ix=distance_transform_edt(q|np.isnan(y),return_indices=True); T=T.copy(); T[q]=T[ix[0],ix[1]][q]; from scipy.ndimage import gaussian_filter as GF; B=GF(T,(9,9,0)); T[q]=B[q]; return T

def img_hen(v,f,u):   # 붉은 갈색 암탉: 겹겹이 포갠 깃털을 몸 겉면을 따라 그린다
    import norm; T=norm.image('hen'); S=1024; T=T[::max(1,T.shape[0]//S),::max(1,T.shape[1]//S)][:S,:S]; U=u-np.floor(u.min(0)); U=U%1.0 if U.max()>1.01 else U
    P=bake(v,f,U,S,0); bad=np.isnan(P[...,0]); _,ix=distance_transform_edt(bad,return_indices=True); P=P[ix[0],ix[1]]; T=T[ix[0],ix[1]]; x,y,z=P[...,0],P[...,1],P[...,2]
    L=T.mean(2); red=ss(.18,.34,T[...,0]-T[...,1])*ss(.30,.33,y)*ss(.05,.07,z); eye=(np.abs(y-.415)<.02)&(z>.10)&(L<.35)
    # s: 깃이 누운 방향(목은 아래로, 몸은 꼬리 쪽으로), c: 둘레
    neck=ss(.25,.33,y)*ss(.0,.05,z); tail=ss(-.10,-.14,z); leg=1-ss(.085,.125,y); rng=np.random.RandomState(3)
    def fe(s,c,p,w):   # 둥근 깃 포개기: 가장자리까지의 거리와 깃마다 다른 수
        best=np.full(s.shape,-1e9); K=np.zeros(s.shape); D=np.zeros(s.shape); M=np.zeros(s.shape); r0=np.floor(s/p)
        for d in(1,0,-1,-2):   # 앞쪽(머리 쪽) 줄이 위에 온다
            r=r0+d; q=c/w+.5*(r%2); i=np.floor(q); lx=(q-i-.5)*2; ly=(s-r*p)/p; tip=2.05-.62*lx**2; inn=(ly>=0)&(ly<tip)&(r>-1e8); pr=-r; up=inn&(pr>best); best=np.where(up,pr,best); D=np.where(up,(tip-ly)/2.05,D); M=np.where(up,lx,M); K=np.where(up,np.mod(np.sin(r*12.99+i*78.23)*43758.5,1),K)
        return D,M,K
    a=np.arctan2(x,y-.24); bd,bm,bk=fe(-z*.92+(.30-y)*.25,a*.11,.0125,.0165); nd,nm,nk=fe(-y+np.abs(z)*.2,np.arctan2(x,z-.05)*.055,.012,.0068); td,tm,tk=fe(-z*.5+y*.9,x,.035,.014)
    def col(d,m,k,base,edge,quill): q=(1-ss(.02,.17,d))[...,None]; h=np.exp(-(m/.10)**2)[...,None]*.35; barb=(.5+.5*np.sin((d*26+np.abs(m)*9)))[...,None]; c=np.array(base)*(.80+.38*k[...,None]+.10*barb); c=c*(1-h)+np.array(quill)*h; return c*(1-q*.45)+np.array(edge)*q*.45
    B=col(bd,bm,bk,[.42,.25,.14],[.13,.065,.035],[.68,.43,.24]); N=col(nd,nm,nk,[.55,.33,.16],[.30,.16,.08],[.74,.52,.29]); E=col(td,tm,tk,[.17,.10,.065],[.05,.035,.03],[.30,.18,.10])
    bel=(1-ss(.13,.20,y))[...,None]*.45; B=B*(1-bel)+np.array([.66,.45,.28])*(.8+.3*bk[...,None])*bel
    O=B*(1-neck[...,None])+N*neck[...,None]; O=O*(1-tail[...,None])+E*tail[...,None]; G=np.array([.62,.50,.27])*(.75+.35*np.sin(y*900)[...,None]**2); O=O*(1-leg[...,None])+G*leg[...,None]
    R=np.array([.62,.09,.07])*(.7+.6*L[...,None]); O=O*(1-red[...,None])+R*red[...,None]; bk_=(ss(.158,.166,z)*ss(.38,.385,y))[...,None]; O=O*(1-bk_)+np.array([.55,.40,.20])*bk_; er=np.hypot(y-.438,z-.124); sd=np.abs(x)>.008; f0=((1-ss(.014,.022,er))*sd)[...,None]; O=O*(1-f0)+np.array([.55,.10,.08])*f0; e1=((1-ss(.0058,.0066,er))*sd)[...,None]; O=O*(1-e1)+np.array([.62,.30,.06])*e1; e2=((1-ss(.0032,.0038,er))*sd)[...,None]; O=O*(1-e2)+.02*e2; return np.clip(O,0,1)
def pre_cowthin(v,f,u,m,g):
    v=v.copy(); x,y,z=v.T; b=ss(-1.28,-1.0,z)*(1-ss(.35,.75,z))*ss(.45,.75,y); ax=abs(x); sg=np.sign(x)
    fl=ss(-.85,-.60,z)*(1-ss(.1,.35,z)); up=1-ss(.62,1.05,y)      # 옆구리, 배
    k=1-b*(.42+.22*fl*ss(-.9,-.4,z)*(1-ss(-.4,.0,z)))*(1-.35*ss(1.25,1.42,y)); nx=x*k
    ny=y+fl*up*.27*(1-np.clip(ax/.3,0,1)*.3)                        # 배가 등에 붙는다
    rib=np.sin((z+.15*(1.2-y))*2*np.pi/.135); rw=ss(-.55,-.40,z)*(1-ss(.10,.25,z))*ss(.75,.9,y)*(1-ss(1.22,1.34,y)); nx=nx+sg*rib*.034*rw
    sp=np.exp(-(ax/.05)**2)*ss(1.25,1.4,y)*ss(-1.1,-.9,z)*(1-ss(.3,.5,z)); ny=ny+.045*sp      # 등뼈
    hb=np.exp(-((z+.78)/.10)**2-((y-1.30)/.09)**2); nx=nx+sg*.10*hb*(ax>.1)                  # 엉덩뼈
    ud=(z<-.45)&(z>-1.0)&(y<.95)&(ax<.16)&(y>.42); ny=np.where(ud&(y<.80),.80+(y-.80)*.25,ny)     # 젖통이 말랐다
    nk=ss(.4,.6,z)*(1-ss(.72,.9,z)); nx=nx*(1-.30*nk); return np.stack([nx,ny,z],1),f,u,m,g,0

def img_cowthin(v,f,u):
    import norm; T=tone('cowthin',norm.image('cowthin')); k=max(1,T.shape[0]//1024); T=T[::k,::k].copy(); S=T.shape[0]; P=np.nan_to_num(bake(v,f,u,S,0)); x,y,z=P[...,0],P[...,1],P[...,2]
    rib=np.sin((z+.15*(1.2-y))*2*np.pi/.135); rw=ss(-.60,-.42,z)*(1-ss(.12,.28,z))*ss(.72,.85,y)*(1-ss(1.24,1.36,y))*(abs(x)>.04); T*=(1-rw*(.34-.34*rib))[...,None]
    fl=np.exp(-((z+.62)/.10)**2-((y-1.08)/.16)**2)*(abs(x)>.04); T*=(1-.5*fl)[...,None]; return T

def img_dove(v,f,u):   # 가슴에 남은 검은 점 지우기
    import norm; T=tone('dove',norm.image('dove')); k=max(1,T.shape[0]//1024); T=T[::k,::k].copy(); U=u-np.floor(u.min(0)); U=U%1.0 if U.max()>1.01 else U; P=bake(v,f,U,T.shape[0],0); y,z=P[...,1],P[...,2]; H=np.nanmax(y); from scipy.ndimage import binary_dilation as D
    q=D((y>H*.22)&(y<H*.66)&(z>-.06)&(T.mean(2)<.42),iterations=3); _,ix=distance_transform_edt(q|np.isnan(y),return_indices=True); T[q]=T[ix[0],ix[1]][q]; return T
