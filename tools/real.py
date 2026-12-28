"""real.py 이름… : 진짜 사람 얼굴(마이크로소프트 로켓박스, MIT)을 바탕으로, 영화 그림 같은 얼굴을 새로 만든다. 몸·옷·뼈대는 env/glb0 의 것.
  rb/geo/X.json(점) + rb/tex/X_head_*.png(그림) -> 얼굴 다듬기, 붓 느낌 칠하기, 굵은 머리 가닥 -> env/glbR/X.glb"""
import sys,zlib
_a=sys.argv; exec(open('/root/g3d/mk/reface.py').read().split('def run(K)')[0])
import cv2
from scipy.ndimage import map_coordinates
lin=lambda c:np.where(np.asarray(c)<=.04045,np.asarray(c)/12.92,((np.asarray(c)+.055)/1.055)**2.4)
rgb=lambda h:np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
gs=lambda q,c,r:np.exp(-(((q-np.array(c))/np.array(r))**2).sum(-1))
D0=dict(src='Medical_Male_02',hair='743a1f',eye=1.12,brow='3a1d12',iris='6b3a1c',warm=1.,freck=0,blush=1.,st='curl')
T=dict(david=dict(st='big',young=1.,sh=1.,slim=0,eye=1.27,frown=.24,freck=1.,band='b89c72',cloth='8a4432',sash='5a3a22',hair='642f1b'))
_m=dict(eye=1.16,sh=.55,slim=.05,frown=.05,bth=.80,crl=.7,blush=.45,fd=1,vol=2.1,n=300)            # 남자 기본
_o=dict(st='long',eye=1.10,sh=.45,slim=.04,frown=.10,blush=.5,K=.45,wv=.75,n=430,nb=230,bth=.95,brow='77706a') # 어르신
_w=dict(st='fem',fem=1,eye=1.16,sh=.55,slim=.04,frown=0,blush=.75,bth=.36,brow='4a2f22',smile=2.2,tone=1.02)  # 여자
for _b,_d in((_m,dict(
 adam=dict(soft=0.6,bth=.75,crl=.8,src='Male_Adult_08',hair='5a3420',len=1.5,vol=2.3),isaac=dict(soft=0.6,crl=.5,src='Sports_Male_02',hair='4a2e1e',len=1.15,young=.4,stub=.3),jacob=dict(soft=0.4,bth=.85,crl=.65,src='Male_Adult_07',hair='6a4024',len=1.2,stub=.35),
 joseph=dict(soft=0.3,bth=.72,crl=.95,src='Male_Adult_20',hair='3a231a',len=.8,vol=1.9,young=.6,eye=1.22),joshua=dict(crl=.5,src='Business_Male_06',hair='38241b',len=.55,vol=1.15,stub=.6,frown=.14,sh=.45,bth=1.1),
 gideon=dict(crl=1.,src='Sports_Male_04',hair='4e2f1f',len=.72,vol=1.7,stub=.5,frown=.08),samson=dict(soft=0.6,crl=.45,src='Business_Male_05',hair='41291d',len=2.2,vol=2.9,n=360,stub=.5,frown=.17,bth=1.12),
 saul=dict(crl=.6,src='Medical_Male_01',hair='2e1f18',len=.85,vol=1.6,stub=.9,frown=.17,tone=.96),solomon=dict(soft=0.5,crl=.7,src='Male_Adult_16',hair='432a1d',len=1.2,beard=(1.0,.46),bc='38241a',nb=330),
 elijah=dict(soft=0.4,crl=.55,src='Male_Adult_04',hair='6a5342',len=2.1,vol=2.8,n=360,beard=(4.6,.85),nb=250,tone=.92,frown=.12,bth=1.1,brow='3c2a20',bw=.9),elisha=dict(src='Business_Male_04',hair='6b4c36',bald=1,crl=.35,len=.5,vol=.55,beard=(1.6,.5),nb=330),
 jonah=dict(crl=.9,src='Male_Adult_11',hair='754b2b',len=1.1,stub=.5),hezekiah=dict(soft=0.6,crl=.55,src='Business_Male_01',hair='462d1f',len=1.2,stub=.35),jeremiah=dict(soft=0.7,crl=.5,src='Business_Male_03',hair='443025',len=1.6,stub=.6,frown=.05),
 daniel=dict(bth=.7,crl=.8,src='Male_Adult_01',hair='32211b',len=.6,vol=1.4,young=.5,eye=1.2),nehemiah=dict(crl=.5,src='Sports_Male_01',hair='4d3527',len=.6,vol=1.3,beard=(1.1,.46),nb=330),baptist=dict(soft=0.3,crl=.75,src='Male_Adult_06',hair='50311f',len=2.4,vol=3.1,n=380,beard=(3.6,.8),nb=240,frown=.28,tone=.92,bw=1.),
 jesus=dict(soft=1,crl=.55,src='Male_Adult_02',hair='66402a',bc='5a3822',iris='5a3820',brow='33200f',bth=.58,frown=0,blush=.4,tone=.95,len=1.6,vol=1.7,n=360,beard=(1.5,.56),nb=430,eye=1.12,smile=2.6),
 peter=dict(crl=.9,src='Male_Adult_14',hair='74523a',len=.72,vol=1.7,beard=(1.9,.55),nb=330,frown=.08,bth=1.1,tone=.94),paul=dict(crl=.45,src='Male_Adult_13',hair='644a38',len=.6,vol=1.1,rec=1,beard=(3.4,.7),nb=240),
 manA=dict(crl=.6,src='Male_Adult_08',hair='462f22',len=.6,vol=1.2,stub=.6,n=130),manB=dict(crl=.6,src='Male_Adult_14',hair='523b2c',len=.6,vol=1.2,stub=1.,n=130))),
 (_o,dict(moses=dict(src='Male_Adult_05',hl=-2.,hair='a39c90',iris='4f3520',brow='6d665e',tone=.92,ln=153,beard=(9.5,1.15)),noah=dict(src='Business_Male_07',hair='bdb7ab',brow='938d84',iris='4e5a4a',ln=151,beard=(11,1.2),nb=260),
 abraham=dict(src='Medical_Male_03',hair='978f82',ln=152,beard=(8.6,1.1),tone=.94),samuel=dict(src='Male_Adult_03',hair='a8a195',ln=154,beard=(6.5,1.)),old=dict(src='Business_Male_07',hair='b3ada2',ln=156,beard=(5.5,1.2),n=150,nb=120))),
 (_w,dict(deborah=dict(src='Female_Adult_01',hair='5d4a40',brow='463428'),ruth=dict(src='Medical_Female_02',hair='3a2015'),hannah=dict(src='Female_Adult_09',hair='45291c'),esther=dict(src='Business_Female_01',hair='2c1c17',brow='30201a'),
 mary=dict(src='Female_Adult_07',hair='5a3723',tone=1.05),womA=dict(src='Medical_Female_02',hair='4a2e20',brow='4a3020'),womB=dict(src='Female_Adult_09',hair='9a948a',brow='7b736a',age=1,blush=.4,tone=.97))),
 (_m,dict(boy=dict(crl=.9,src='Male_Child_01',hair='5a3622',len=.75,vol=1.9,n=130,sh=.2,young=.6,eye=1.18,frown=0,slim=0,blush=.8,bth=.55,S=.98,smile=2.2)))):
    for _k,_v in _d.items(): T[_k]={**dict(st='big'),**_b,**_v}
VILL=('manA','manB','old','womA','womB','boy')
CN={}
def canon(c):
    """얼굴마다 다른 눈·입 자리를 기준 얼굴(눈 168.6, 입 160.84)에 맞추는 값"""
    k=c['src']
    if k not in CN:
        P,U=soup(k,'_head'); p,u=P.reshape(-1,3),U.reshape(-1,2); e=p[(u[:,1]<.16)&(u[:,0]>.2)&(u[:,0]<.35)&(p[:,0]>0)].mean(0); m=p[(u[:,0]<.2)&(u[:,1]<.41)&(np.abs(p[:,0])<.6)]; m=m[m[:,2]>m[:,2].max()-.25]; fm='Female' in k; sh=np.array([0,168.6,10.59])-np.array([0,e[1],e[2]]) if abs(e[1]-168.6)>1 else np.zeros(3); hb=(json.load(open(G+'rb/geo/%s.json'%k))['b']); hb=np.array([v for n,v in hb.items() if n.endswith('_Head')][0]); kk=3.33/e[0] if 'Child' in k else 1.; sh=np.array([0,168.6,10.59])-np.array([0,e[1],e[2]])*kk if abs(e[1]-168.6)>1 else np.zeros(3); CN[k]=dict(sh=sh,kk=kk,ky=(168.6-160.84)/((e[1]-m[:,1].mean())*kk),hj=hb*kk+sh); print(k,'눈',e.round(2),'입',m[:,1].mean().round(2),'비율',round(CN[k]['ky'],3))
    return CN[k]
_sk=None
def skull(V):
    """부푼 머리카락·쪽 찐 머리 모양을 걷어 내고 맨머리로 (새 머리 가닥을 얹기 위해)"""
    global _sk; C=np.array([0,168.,0.])
    if _sk is None: P=soup('Male_Adult_05','_head')[0].reshape(-1,3); P=P[P[:,1]>157]; d=P-C; r=np.linalg.norm(d,axis=1); _sk=(cKDTree(d/r[:,None]),r)
    d=V-C; r=np.linalg.norm(d,axis=1); q,i=_sk[0].query(d/r[:,None],k=4); w=1/(q+.02); lim=(_sk[1][i]*w).sum(1)/w.sum(1)*.985; az=np.degrees(np.arctan2(np.abs(V[:,0]),V[:,2])); w=np.maximum(sm((V[:,1]-174.5)/2),sm((az-88)/8))*sm((V[:,1]-157)/2); ear=np.exp(-((np.abs(V[:,0])-9)/2.2)**2-((V[:,1]-166.5)/4)**2-((V[:,2]+0.5)/3)**2); w=w*(1-np.clip(ear*1.6,0,1)*(np.abs(V[:,0])<11.2)); nr=np.minimum(r,lim); out=V+(d/r[:,None])*((nr-r)*w)[:,None]; k=(V[:,2]<-9.5)&(V[:,1]<=160); out[k,2]=np.maximum(out[k,2],-8.5); return out
def recede(a,c): return 3.2*c.get('rec',0)*sm((60-a)/25)-(0 if not c.get('bald') else 0)
def look(V,c): q=np.array(V,float); y=q[...,1]; q[...,1]=np.where(y<168.6,168.6+(y-168.6)*canon(c)['ky'],y); return q
# ---------- 머리 그물 읽기·곱게 나누기
def soup(k,mat):
    o=json.load(open(G+'rb/geo/%s.json'%k))['m'][0]; P=np.array(o['P']).reshape(-1,3); U=np.array(o['UV']).reshape(-1,2); i=np.concatenate([np.arange(g['start'],g['start']+g['count']) for g in o['gr'] if o['M'][g['materialIndex']].endswith(mat)]); return P[i].reshape(-1,3,3),U[i].reshape(-1,3,2)
def loop(P,U):
    """한 번 곱게 나누기(루프 방식). 그림 자리는 그대로"""
    V,F=np.unique(np.round(P.reshape(-1,3),3),axis=0,return_inverse=True); F=F.reshape(-1,3); n=len(V); e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); op=np.concatenate([F[:,2],F[:,0],F[:,1]]); k=np.sort(e,1); uq,iv,ct=np.unique(k,axis=0,return_inverse=True,return_counts=True); iv=iv.reshape(-1)
    ru=np.unique(np.c_[F.reshape(-1),np.round(U.reshape(-1,2)*400).astype(int)],axis=0); fix=np.bincount(ru[:,0],minlength=n)>1   # 그림이 갈라지는 자리(입술 선 등)는 그대로
    so=np.zeros((len(uq),3)); np.add.at(so,iv,V[op]); mid=(V[uq[:,0]]+V[uq[:,1]])/2; E=np.where(((ct==2)&~(fix[uq[:,0]]&fix[uq[:,1]]))[:,None],.375*(V[uq[:,0]]+V[uq[:,1]])+.125*so,mid)
    val=np.zeros(n); nb=np.zeros((n,3)); [(np.add.at(val,uq[:,i],1),np.add.at(nb,uq[:,i],V[uq[:,1-i]])) for i in(0,1)]; bd=np.zeros(n,bool); bd[uq[ct!=2].reshape(-1)]=True; b=np.where(val==3,3/16,3/(8*np.maximum(val,1)))[:,None]; Vn=np.where((bd|fix)[:,None],V,V*(1-val[:,None]*b)+nb*b)
    m=len(F); ab,bc,ca=E[iv[:m]],E[iv[m:2*m]],E[iv[2*m:]]; a,b_,c=Vn[F[:,0]],Vn[F[:,1]],Vn[F[:,2]]; uab,ubc,uca=(U[:,0]+U[:,1])/2,(U[:,1]+U[:,2])/2,(U[:,2]+U[:,0])/2; st=lambda *x:np.stack(x,1)
    return np.concatenate([st(a,ab,ca),st(ab,b_,bc),st(ca,bc,c),st(ab,bc,ca)]),np.concatenate([st(U[:,0],uab,uca),st(uab,U[:,1],ubc),st(uca,ubc,U[:,2]),st(uab,ubc,uca)])
def weld(P,U):
    k=np.round(np.c_[P.reshape(-1,3),U.reshape(-1,2)*50],3); u,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); F=inv.reshape(-1,3); return P.reshape(-1,3)[i],U.reshape(-1,2)[i],F
def normals(V,F):
    u,iv=np.unique(np.round(V,3),axis=0,return_inverse=True); iv=iv.reshape(-1); f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); a=np.zeros((len(u),3)); [np.add.at(a,iv[F[:,j]],f) for j in range(3)]; return nz(a)[iv]
EY=np.array([3.35,168.4,9.6])
def sculpt(V,c,U=None):
    """얼굴 다듬기(cm): 눈을 키우고 눈썹뼈·코·턱을 또렷하게"""
    V=V.copy(); s=np.where(V[:,:1]>=0,1,-1); mn=1-.85*c.get('fem',0); fk_=min(1,c.get('frown',.34)/.34); q=look(V,c)*np.c_[s[:,0],np.ones(len(V)),np.ones(len(V))]; fr=sm((q[:,2]-3)/4)[:,None]; d=np.zeros_like(q); k=c['eye']-1
    r=np.linalg.norm((q-EY)/np.array([1,1,1.4]),axis=1); w=sm((4.2-r)/2.4)[:,None]; d+=(q-EY)*k*w
    g=lambda c_,r_,v:gs(q,c_,r_)[:,None]*np.array(v)
    d0=d; d=np.zeros_like(q)
    d+=g((1.7,170.6,12),(1.5,1.1,3),(0,-.34*fk_+.10*(1-fk_),.28*fk_+.10))+g((4.6,170.8,10.5),(1.6,1.1,3),(.05,.16,.12))                   # 눈썹뼈
    d+=g((0,164.6,14.8),(1.9,1.7,2.4),(0,.10,.32))+g((1.5,164.0,13),(1.,1.,2),(.16,0,0))+g((.8,168.0,12.4),(.8,2.4,2),(.07,0,.18)) # 코
    d+=g((6.1,159.4,4.5),(2.4,2.4,3.5),(.42,-.10,.1))+g((0,156.6,11),(2.6,1.7,3),(0,-.18,.42))+g((5.6,165.3,8.6),(2.,1.5,2.5),(.20,.12,.15))-g((5.2,161.8,8.6),(1.8,1.7,2.5),(.22,0,.12)) # 턱, 광대, 볼
    d=d0+d*mn
    d+=g((2.5,161.4,11.5),(.9,.8,2),(.08,.13*c.get('smile',1),-.05)); 
    sk=np.ones(len(V)) if U is None else 1.-((U[:,1]<.2)&(U[:,0]>.19)&(U[:,0]<.36)); fw=c.get('frown',.34)
    d+=sk[:,None]*fw*(g((2.6,169.45,10.8),(1.9,.60,2.2),(0,-.42,.10))+g((1.5,170.3,12),(1.3,1.1,3),(-.22,-.30,.22))+g((3.4,167.3,10.5),(1.6,.55,2),(0,.16,.05)))   # 찌푸린 눈썹, 무거운 눈꺼풀
    yg=c.get('young',0)
    if yg:
        d+=yg*(g((5.6,162.6,8.6),(2.6,2.6,3.5),(.38,.05,.42))+g((0,164.5,14.8),(1.4,1.3,2),(0,.06,-.30))+g((1.25,164.1,13.6),(1.0,1.0,1.8),(.24,0,.12))-g((6.4,158.6,4),(2.6,2.4,4),(.46,-.10,0))+g((0,161.0,13),(2.2,.9,2.5),(0,0,.10)))
    if c.get('sh'): d[:,1]+=c['sh']*np.interp(q[:,1],[148,152,156.5,163.8,168],[1.15,1.6,2.3,.85,0])*np.clip((q[:,2]+6)/8,0,1)*sk
    V+=d*np.c_[s[:,0],np.ones(len(V)),np.ones(len(V))]; n=sm((171.5-V[:,1])/9)*sm((V[:,1]-152)/5); V[:,0]*=1-c.get('slim',.07)*n; return V
# ---------- 그림 자리마다 얼굴 좌표 구하기
def bake(P,U,S):
    pm=np.full((S,S,3),np.nan,np.float32); uv=np.stack([U[...,0]*S,(1-U[...,1])*S],-1)
    for p,t in zip(P,uv):
        x0,y0=np.floor(t.min(0)).astype(int)-1; x1,y1=np.ceil(t.max(0)).astype(int)+1; X,Y=np.meshgrid(np.arange(max(0,x0),min(S,x1+1)),np.arange(max(0,y0),min(S,y1+1))); a,b,c=t; d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9 or not X.size: continue
        l0=((b[1]-c[1])*(X+.5-c[0])+(c[0]-b[0])*(Y+.5-c[1]))/d; l1=((c[1]-a[1])*(X+.5-c[0])+(a[0]-c[0])*(Y+.5-c[1]))/d; l2=1-l0-l1; ok=(l0>-.05)&(l1>-.05)&(l2>-.05); pm[Y[ok],X[ok]]=l0[ok][:,None]*p[0]+l1[ok][:,None]*p[1]+l2[ok][:,None]*p[2]
    return pm
def kuwa(A,r):
    """붓으로 칠한 듯한 거르기: 네 귀퉁이 가운데 가장 고른 쪽의 색"""
    A=A.astype(np.float32); L=A.mean(-1); k=(r+1,r+1); out=np.zeros_like(A); best=np.full(L.shape,1e9,np.float32)
    for an in((0,0),(r,0),(0,r),(r,r)):
        m=cv2.blur(A,k,anchor=an); v=cv2.blur(L*L,k,anchor=an)-cv2.blur(L,k,anchor=an)**2; w=v<best; best=np.where(w,v,best); out[w]=m[w]
    return out
def paint(c,P0,U0,rng):
    S=2048; A=np.asarray(Image.open(G+'rb/tex/%s_head_color.png'%c['src']).convert('RGB')).astype(np.float32)/255; pm=bake(P0,U0,S//2); pm=np.stack([cv2.resize(np.nan_to_num(pm[...,i],nan=-999),(S,S),interpolation=cv2.INTER_NEAREST) for i in range(3)],-1); on=pm[...,1]>-900; q=pm.copy(); q[...,0]=np.abs(q[...,0]); x,y,z=q[...,0],q[...,1],q[...,2]; v=np.mgrid[0:S,0:S][0]/S; uu=np.mgrid[0:S,0:S][1]/S; q=look(q,c); y=q[...,1]; face=on&~((v>.585)&(uu<.225))&(v<.80)
    K=kuwa(kuwa(A,7),5); k=c.get('K',.62)*face[...,None]; B=A*(1-k)+K*k; L=B.mean(-1,keepdims=True)
    if c.get('beard') or c.get('stub'):   # 사진 속 수염 자리
        yb=np.interp(np.degrees(np.arctan2(x,z)),[0,12,25,40,55,70,80,90],[159.7,159.5,159.6,160.6,162.4,165.2,167.5,168])+(np.interp(np.degrees(np.arctan2(x,z)),[0,14,30,50,70],[-.2,.5,1.3,1.4,0]) if c.get('beard',(1,))[0]<4 else 0); bdm=np.maximum.reduce([sm((yb-y)/1.2+.3)*sm((y-152.5)/3)*sm((86-np.degrees(np.arctan2(x,z)))/8),sm((3.9-x)/.8)*sm((.62-np.abs(y-162.72+.05*x*x)+.05*x)/.5)*(z>7),(np.exp(-((x-3.55)/.62)**2-((y-160.9)/1.7)**2)+.8*np.exp(-(x/.8)**2-((y-159.6)/.5)**2))*(z>7)*(c.get('beard',(1,))[0]<4)*.95])*face
    else: bdm=None
    # 머리카락 자리: 어둡고 위쪽·뒤쪽
    hl=np.interp(np.degrees(np.arctan2(x,z)),[0,20,35,50,62,75,90,110,140,180],[177.6,177.4,176.6,174.5,171.5,168.,167.5,165.5,158.5,156.5])+c.get('hl',0)*(np.arctan2(x,z)<1.4)+recede(np.degrees(np.arctan2(x,z)),c); hm=sm((y-hl)/1.6+.5)*face; hm=hm*sm((171.8-y)/1.6) if c.get('bald') else hm; hm=cv2.GaussianBlur(hm.astype(np.float32),(0,0),5); hc=rgb(c['hair']); lh=np.median(L[...,0][hm>.8]) if (hm>.8).any() else .24; H=(np.clip(L/max(lh,.05),.35,1.6)*.45+.40)*hc*.80; 
    md=np.median(B[(np.abs(x-4.5)<1.5)&(np.abs(y-165)<1.5)&(z>4)&face],0); tg=np.array([.803,.560,.402]); sk=B*(1+(tg/md-1)*.9)*c.get('tone',1.); print('살빛',md.round(3)); sk=np.clip(sk,0,1); m_=sk.mean(-1,keepdims=True); sk=np.clip(m_+(sk-m_)*1.04,0,1)
    fh=face&(y>170.8)&(hm<.35)&(z>4)&(x<7.2)&((sk.mean(-1)<tg.mean()*c.get('tone',1.)*.72)|(y>174.5)&(sk.mean(-1)<tg.mean()*.85)); fh=cv2.GaussianBlur(cv2.dilate(fh.astype(np.uint8),np.ones((25,25),np.uint8)).astype(np.float32),(0,0),9)*sm((y-170.9)/.7); g0=tg*c.get('tone',1.)*(1+.03*cv2.resize(rng.normal(0,1,(S//8,S//8)).astype(np.float32),(S,S)))[...,None]; sk=sk*(1-fh[...,None])+g0*fh[...,None]   # 이마로 내려온 사진 속 머리카락 지우기
    def tint(mask,col,mul=True): nonlocal sk; m=np.clip(mask,0,1)[...,None]*face[...,None]; sk=sk*(1-m)+(sk*np.array(col) if mul else np.asarray(col))*m
    if c['blush']: b=c['blush']; tint(b*.34*np.exp(-((x-4.6)/3.0)**2-((y-165.6)/2.2)**2)*(z>4),(1.02,.56,.50)); tint(b*.24*gs(q,(0,164.6,14.6),(1.7,1.4,3)),(1.04,.58,.50)); tint(b*.5*sm((x-8.6)/.8)*sm((3.4-np.abs(y-166.4))/1.)*(z<4)*(z>-4),(1.12,.66,.58))
    tint(.35*np.exp(-((x-3.35)/2.1)**2-((y-168.3)/1.2)**2)*(z>5),(.80,.62,.58)); tint(.30*sm((158.6-y)/3)*sm((z-1)/4),(.74,.66,.62)) # 눈가, 턱 밑
    if c['freck']:
        n=230; fx=np.clip(np.abs(rng.normal(3.0,2.1,n)),0,7); fy=rng.normal(165.9,1.25,n); idx=np.where(face&(z>5)&(np.abs(y-166)<4)); Q=np.stack([pm[idx][:,0],y[idx]],-1); t=cKDTree(np.stack([fx*np.where(rng.rand(n)<.5,1,-1),fy],-1)); rr=rng.uniform(.03,.075,n); d,i=t.query(Q); M=np.zeros((S,S),np.float32); M[idx]=sm((rr[i]-d)/.05+.5)*rng.uniform(.15,.55,n)[i]; tint(M*c['freck'],(.70,.44,.32))
    if c.get('young') or c.get('fd'):   # 이목구비를 또렷하게: 코 옆 그늘, 콧등 빛, 콧방울, 입술, 눈구멍 그늘
        e2=lambda cx,cy,rx,ry:np.exp(-((x-cx)/rx)**2-((y-cy)/ry)**2)*(z>5)
        tint(.62*e2(1.55,167.3,.45,2.0),(.66,.48,.42)); tint(.55*e2(1.75,164.0,.42,.75),(.60,.40,.36)); tint(.55*e2(0,163.55,1.3,.28),(.55,.36,.32)); tint(.45*e2(0,166.5,.42,2.4),(1.16,1.13,1.10)); tint(.5*e2(0,164.9,.55,.45),(1.18,1.12,1.10)); tint(.45*e2(2.3,169.6,1.5,.45),(.62,.46,.42)); tint(.40*e2(3.3,166.75,1.4,.30),(.72,.52,.48))
        fz_=c.get('fz',1.); lp=np.exp(-(x/2.35)**4)*sm((1.15-np.abs(y-160.85))/.3)*(z>8); tint(lp*.60,(.84,.66,.62)); tint(.5*e2(0,159.2,1.6,.35),(.70,.54,.48)); tint(.35*e2(0,160.25,1.1,.25),(1.18,1.14,1.12))
    # 진한 눈썹
    ppc=160; I=np.zeros((8*ppc,8*ppc),np.uint8); ts=c.get('bth',1.); lift=.62*c.get('fem',0)+.25*(1-min(1,c.get('frown',.34)/.34))
    for _ in range(int(900*ts)):
        u=rng.rand(); fk=min(1,c.get('frown',.34)/.34); cy=np.interp(u,[0,.2,.45,.7,1],np.array([169.45,169.85,170.5,170.85,170.05])*fk+np.array([170.25,170.50,170.75,170.60,169.65])*(1-fk))+lift*(1-u*.6); th=np.interp(u,[0,.1,.4,.75,1],[.42,.66,.62,.42,.06])*ts*(1.12 if c.get('young') else 1); x_=1.0+4.9*u; y_=cy+rng.uniform(-1,1)*th; an=np.interp(u,[0,.2,.5,1],[.85+.4*fk,.45+.3*fk,.15+.2*fk,-.45])+rng.normal(0,.16)-.35*(y_-cy)/max(th,.05); l=rng.uniform(.45,.85)*np.interp(u,[0,1],[.85,.8]); t_=np.linspace(0,1,7); px=(x_+l*(t_-.4)*np.cos(an-.45*t_)); py=(y_+l*(t_-.4)*np.sin(an-.45*t_)); pp=np.stack([px*ppc,(174-py)*ppc],-1)
        for j in range(6): cv2.line(I,tuple(int(v_*16) for v_ in pp[j]),tuple(int(v_*16) for v_ in pp[j+1]),int(rng.uniform(150,255)),[5,7,7,5,3,2][j],cv2.LINE_AA,4)
    I=cv2.GaussianBlur(I,(0,0),1.6); bm=cv2.remap(I,(x*ppc).astype(np.float32),((174-y)*ppc).astype(np.float32),cv2.INTER_LINEAR).astype(np.float32)/255*(z>5); ob=sm((.95+.3*(ts<.9)-np.abs(y-170.35)-.3)/.4)*sm((x-1)/.3)*sm((6.2-x)/.5)*(z>5)*sm((L[...,0]*-1+.50)/.12); tint(ob*.9,np.median(sk[(np.abs(x-3)<1)&(np.abs(y-173)<.6)&face],0),False); tint(cv2.GaussianBlur(bm.astype(np.float32),(0,0),9)*.45,(.55,.42,.38)); tint(bm*.95,rgb(c['brow'])*.75,False)
    hole=(~on)&(uu>.35)&(uu<.65)&(v>.24)&(v<.32); up_=cv2.GaussianBlur(np.roll(hole,-7,0).astype(np.float32),(0,0),4); tint(np.clip(up_*1.5,0,1)*.9,(.16,.09,.07)); tint(np.clip(cv2.GaussianBlur(np.roll(hole,6,0).astype(np.float32),(0,0),6),0,1)*.45,(.62,.36,.32))   # 속눈썹 선
    fw=c.get('frown',.34); tint(fw*.55*np.exp(-((x-.62-.06*(y-171))/.12)**2)*sm((172.6-y)/.8)*sm((y-169.6)/.6)*(z>9),(.58,.42,.36)); tint((.5-.35*c.get('fem',0))*np.exp(-((y-160.78+.03*x*x)/.10)**2)*sm((2.5-x)/.5)*(z>10),(.45,.28,.25))
    if bdm is not None: bdm=cv2.GaussianBlur(bdm.astype(np.float32),(0,0),6); bt=cv2.resize(np.asarray(Image.open(G+'rb/tex/Male_Adult_19_head_color.png').convert('RGB')),(S,S)).astype(np.float32).mean(-1)/255; bl=cv2.GaussianBlur(bt,(0,0),25); tint(bdm*(.93 if c.get('beard') else .62*c['stub']),np.clip(rgb(c.get('bc',c['hair']))*(.85*np.clip(bt/np.maximum(bl,.03),.4,2.2)[...,None]),0,1),False)   # 진짜 수염 사진의 결
    if c.get('fem'): lp=np.exp(-(x/2.3)**4)*sm((1.05-np.abs(y-160.75))/.35)*(z>9)*sm(((sk[...,0]-sk[...,1])-.18)/.1); tint(lp*.7,(1.02,.72,.72))
    nb_=face&(pm[...,1]>151)&(pm[...,1]<155)&(np.abs(pm[...,0])<4)&(pm[...,2]>0); nk_=np.median(sk[nb_],0); tint(sm((156.2-pm[...,1])/3.2),nk_,False)   # 목 아래쪽은 몸 살빛과 같게
    out=sk*(1-hm[...,None])+H*hm[...,None]; out=np.where(face[...,None],out,A)
    # 눈동자: 갈색으로, 조금 크게
    uy,ux=np.mgrid[0:S,0:S]/S; cx,cy_=.2625,.9315; r=np.hypot(ux-cx,uy-cy_); k=1.24; mx=((ux-cx)/np.where(r<.030,k,1)+cx)*S; my=((uy-cy_)/np.where(r<.030,k,1)+cy_)*S; big=cv2.remap(A,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR); e=(r<.075)[...,None]; iris=sm((.0218-r)/.002)[...,None]; pl=big.mean(-1,keepdims=True); ir=rgb(c['iris']); eb=np.clip(big*np.array([1.05,1.0,.95])*1.04,0,1); out=np.where(e,eb*(1-iris)+np.clip(pl/.40*ir*.85,0,1)*iris,out)
    return np.clip(out,0,1),hm,pm
def sweep(pts,rad,nrm,flat,u0,m=7):
    """머리 한 가닥: 납작한 관에 결 그림을 입힌다"""
    pts=np.asarray(pts,float); L=len(pts); t=nz(np.gradient(pts,axis=0)); n=nz(nrm-t*(nrm*t).sum(1,keepdims=True)); b=np.cross(t,n); a=np.linspace(0,2*np.pi,m+1); r=np.asarray(rad)[:,None,None]
    N=np.cos(a)[None,:,None]*b[:,None]*flat+np.sin(a)[None,:,None]*n[:,None]; V=pts[:,None]+r*(np.cos(a)[None,:,None]*b[:,None]+flat*np.sin(a)[None,:,None]*n[:,None]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))]; UV=np.stack([np.broadcast_to(u0+a/(2*np.pi)*.5,(L,m+1)),np.broadcast_to((s/9.)[:,None],(L,m+1))],-1)
    i=(np.arange(L-1)[:,None]*(m+1)+np.arange(m)[None]).reshape(-1); F=np.concatenate([np.stack([i,i+m+1,i+1],1),np.stack([i+1,i+m+1,i+m+2],1)]); V=V.reshape(-1,3); N=nz(N.reshape(-1,3)); f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); 
    if (f*N[F[:,0]]).sum()<0: F=F[:,[0,2,1]]
    return V,N,UV.reshape(-1,2),F
def hairtex(col,rng,S=512,sc=((1,.55),(3,.9),(9,1.),(24,.6)),warm=1):
    c=rgb(col); n=rng.rand(S); h=np.zeros((S,S)); 
    for r_,w in sc:
        a=rng.rand(4,S); a=np.stack([gaussian_filter(r,r_,mode='wrap') for r in a]); a=(a-a.mean())/a.std(); y=np.linspace(0,4,S,endpoint=False); i=y.astype(int); f=(y-i)[:,None]; f=f*f*(3-2*f); h+=w*(a[i%4]*(1-f)+a[(i+1)%4]*f)
    h/=h.std(); L=np.clip(.94+.13*h,.5,1.5)[...,None]; warm=warm*np.clip((h-.6)/1.6,0,1)[...,None]; T_=np.clip(c*L*(1-warm)+np.clip(c*1.45+np.array([.05,.02,.0]),0,1)*warm,0,1); g=np.gradient(h,axis=1); N=np.dstack([-g*.9,np.zeros_like(g),np.ones_like(g)]); N=nz(N)*.5+.5; return Image.fromarray((T_*255).astype('u1')),Image.fromarray((N*255).astype('u1'))
def curls(V,F,c,rng):
    """곱슬머리: 뿌리에서 부풀어 나와 끝이 말리는 굵은 가닥(cm)"""
    N=normals(V,F); C=np.array([0,170.,0.]); t=cKDTree(V); out=[]; X_=lambda p:np.abs(p[0])
    def line(a): return np.interp(a,[0,20,35,50,62,75,90,110,140,180],[177.4,177.2,176.2,173.8,171.2,169.,168.5,164.5,158.5,157.2])
    n=c.get('n',560); i=np.arange(n)+.5; y=1-i/n*1.62; ph=np.pi*(1+5**.5)*i; R_=np.sqrt(np.clip(1-y*y,0,1)); dirs=np.stack([R_*np.sin(ph),y,R_*np.cos(ph)],-1); cen=V[F].mean(1); cd=nz(cen-C); FN=nz(N[F].mean(1)); roots=[]
    for d in dirs:
        j=np.argmax(cd@d); p=cen[j]; a=np.degrees(np.arctan2(abs(p[0]),p[2]))
        if p[1]>line(a)-.9: roots.append((p,FN[j],a))
    band=lambda p:174.3-2.8*(1-np.cos(np.arctan2(p[0],p[2])))/2
    vol=c.get('vol',2.6)
    def skin_(q): dd,jj=t.query(q); return (q-V[jj])@N[jj],N[jj],V[jj]
    for ri,(p,nn,a) in enumerate(roots):
        by=band(p); up=p[1]>by; front=a<62 and p[2]>0
        if c.get('band') and abs(p[1]-by)<.5: continue
        wisp=ri%3==2; L=(rng.uniform(8,12.5) if up else rng.uniform(5.5,9))*c.get('len',1.); nb=not c.get('band'); wisp=wisp and not(nb and ri%2); seg=(9 if wisp else 12)+(3 if nb else 0); th=np.arctan2(p[0],p[2])+rng.normal(0,.35); side=1 if p[0]>=0 else -1
        if front and p[1]>by: th=side*(rng.uniform(-.2,1.35) if c.get('band') else rng.uniform(1.1,1.6)); L*=rng.uniform(.55,.95) if c.get('band') else 1.1
        out_=np.array([np.sin(th),0,np.cos(th)]); layer=rng.uniform(.25,1.)*vol*(1.25 if p[1]>177 else 1); dirn=nz(nn*rng.uniform(.8,1.3)+out_*.6+rng.normal(0,.2,3)); sp=p-nn*.4; ax=nz(np.cross(dirn,[0,1,.01])); hand=rng.choice([-1,1]); phs=rng.rand()*6.28; tw=rng.uniform(.55,1.25)*6.283; cr=rng.uniform(.5,1.15)*c.get('curl',1.); pts=[]
        for s_ in range(seg+1):
            u=s_/seg
            if s_: dirn=nz(dirn+np.array([0,-1,0])*((.30 if up else .26) if not nb else .40)+out_*(.10 if not nb else .03)); sp=sp+dirn*L/seg
            h_,nn_,v_=skin_(sp); lo=layer*min(1,.25+u*2.2); 
            if up and c.get('band') and abs(sp[1]-band(sp))<2.: lo=max(lo,2.1)
            if h_<lo: sp=sp+nn_*(lo-h_)*.8
            elif h_>lo+1.2: sp=sp-nn_*(h_-lo-1.2)*(.55 if not nb or sp[1]>163 else 0)
            A=tw*u+phs; b1=nz(np.cross(dirn,ax)); r_=cr*min(1,u*1.8)*(.75+.55*u); q=sp+(ax*np.cos(A)*hand+b1*np.sin(A)*.8)*r_; h2,n2,_=skin_(q); q=q+n2*max(0,.35-h2)
            if front and q[1]<170.9 and abs(q[0])<5.2 and q[2]>5: q=q*np.array([1,0,1])+np.array([0,170.9+.0*q[1],0])+nz(q*np.array([1,0,1]))*0
            if not c.get('band') and q[2]>0 and q[1]<176.5:   # 얼굴은 가리지 않게
                am=np.degrees(np.arctan2(abs(q[0]),q[2])); lm=np.interp(q[1],[150,168,173,176.5],[60,62,52,20]); r=np.hypot(q[0],q[2])
                if am<lm: q=np.array([side*r*np.sin(np.radians(lm)),q[1],r*np.cos(np.radians(lm))])
            pts.append(q)
        pts=np.array(pts); w=(rng.uniform(.30,.48) if wisp else rng.uniform(.85,1.30))*(1 if not nb else 1.12)
        rad=w*np.interp(np.linspace(0,1,seg+1),[0,.15,.5,.8,1],[.6,1,.95,.55,.03]); M=sweep(pts,rad,nz(pts-C),.5 if wisp else .38,rng.choice([0,.25,.5,.75]),3 if wisp else 6); sh=np.repeat(np.interp(np.linspace(0,1,seg+1),[0,.3,1],[.20,.70,1.35]),(3 if wisp else 6)+1)*rng.uniform(.75,1.2)*(.55+.45*layer/vol); out.append((M,sh[:,None]*np.ones(3)))
    return out,band
def bigcurls(V,F,c,rng):
    """크고 부드럽게 말리는 곱슬(cm): 넓고 납작한 타래가 바깥으로 부풀었다가 끝에서 둥글게 말린다. 머리띠 위·아래로 나뉜다"""
    N=normals(V,F); C=np.array([0,170.,0.]); t=cKDTree(V); cen=V[F].mean(1); cd=nz(cen-C); FN=nz(N[F].mean(1)); out=[]; band=lambda p:173.9-2.6*(1-np.cos(np.arctan2(p[0],p[2])))/2
    line=lambda a:np.interp(a,[0,20,35,50,62,75,90,110,140,180],[177.6,177.4,176.2,173.0,170.6,168.8,168.3,164.,158.5,157.2]); n=c.get('n',470); bd=bool(c.get('band')); fc=sm((float(c.get('len',1))-.9)/.6); i=np.arange(n)+.5; y=1-1.62*(i/n)**1.12; ph=np.pi*(1+5**.5)*i; R_=np.sqrt(np.clip(1-y*y,0,1)); over=0
    for ri,d in enumerate(np.stack([R_*np.sin(ph),y,R_*np.cos(ph)],-1)):
        j=np.argmax(cd@d); p=cen[j]; a=np.degrees(np.arctan2(abs(p[0]),p[2])); nn=FN[j]
        if p[1]<line(a)+recede(a,c)-.6 or (bd and abs(p[1]-band(p))<1.1) or (c.get('bald') and p[1]>171.): continue
        up=p[1]>band(p) if bd else p[1]>167; side=1 if p[0]>=0 else -1; small=ri%(3 if not c.get('soft') else 6)==2; th=np.arctan2(p[0],p[2])+rng.normal(0,.45); front=a<55
        if front and up: th=side*(rng.uniform(.5,1.9) if bd else rng.uniform(1.15,2.3))
        out_=np.array([np.sin(th),0,np.cos(th)]); fall=bd and up and front and p[1]<178.5 and over<5 and rng.rand()<.35; over+=fall
        if fall: out_=nz(np.array([p[0]*.12+rng.normal(0,.25),0,1.]))
        L=rng.uniform(8.5,12.) if up else rng.uniform(6.5,10.); 
        if fall: L=rng.uniform(6.5,8.5)
        L=L*c.get('len',1.)*(1 if up or c.get('len',1)<1.2 else .75); lt=c.get('n',470)<200; seg=(7 if small else 9) if lt else (10 if small else 13) if not bd else (11 if small else 15); lay=(rng.uniform(.35,1.) if ri%4 else .3)*c.get('vol',2.5); top=np.clip((p[1]-176)/5,0,1); dirn=nz(nn*rng.uniform(1.0,1.5)+out_*.55+np.array([0,.35*top,0])); sp=p-nn*.4; pts=[]; turn=rng.uniform(.75,1.25)*(1.25 if small else 1); r1=rng.uniform(.9,1.7)*(.75 if small else 1)*c.get('crl',1.)*min(1,c.get('len',1)+.15); hand=rng.choice([-1,1]); grav=rng.uniform(.13,.24) if up and not fall else rng.uniform(.20,.32)
        for k in range(seg+1):
            u=k/seg
            if k: dirn=nz(dirn+np.array([0,-1,0])*grav*(1 if bd else 1+.55*fc)+out_*(.05 if bd else .03)+rng.normal(0,.03,3)); sp=sp+dirn*L/seg
            dd,jj=t.query(sp); h_=(sp-V[jj])@N[jj]; lo=lay*min(1,.3+u*2.4)
            if bd and up and abs(sp[1]-band(sp))<2.3: lo=max(lo,2.7)
            if h_<lo: sp=sp+N[jj]*(lo-h_)*.8
            elif h_>lo+1.5 and (bd or sp[1]>162): sp=sp-N[jj]*(h_-lo-1.5)*.5
            # 끝으로 갈수록 크게 말리는 고리
            ax=nz(np.cross(dirn,N[jj]+1e-4)); nr=np.cross(ax,dirn); A=6.283*turn*max(0,u-.12); rr=r1*sm((u-.08)/.5); q=sp+(ax*np.sin(A)*hand+nr*(1-np.cos(A))*.55)*rr; d2,j2=t.query(q); q=q+N[j2]*max(0,.5-(q-V[j2])@N[j2])
            if q[2]>3 and q[1]<171.4 and abs(q[0])<5.6: q[1]=171.4+rng.uniform(0,.05)
            if not bd and q[2]>0 and q[1]<178.5:   # 얼굴은 가리지 않게
                am=np.degrees(np.arctan2(abs(q[0]),q[2])); lm=np.interp(q[1],[150,166,172,176,178.5],[58,63,54,34,0]); r=np.hypot(q[0],q[2])
                if am<lm: q=np.array([side*r*np.sin(np.radians(lm)),q[1],r*np.cos(np.radians(lm))])
            pts.append(q)
        pts=np.array(pts); uu=np.linspace(0,1,seg+1); w=(rng.uniform(.42,.70) if small else rng.uniform(1.05,1.65))*(1.45 if lt else 1. if bd else 1.18+.42*c.get('soft',0)); rad=w*np.interp(uu,[0,.12,.40,.65,.85,1],[.6 if bd else .22,.95,1.,.80 if not bd else .74,.44 if not bd else .36,.02]); m=(3 if small else 5) if lt else (4 if small else 7 if bd else 6)
        M=sweep(pts,rad,nz(pts-C),.42 if small else .34 if bd else .27-.07*c.get('soft',0),rng.choice([0,.25,.5,.75]),m); sh=np.repeat(np.interp(uu,[0,.25,.6,1],[.22,.62,1.05,1.3] if bd else [.42,.78,1.05,1.2]),m+1)*rng.uniform(.75,1.2)*(.5+.5*lay/c.get('vol',2.5)); out.append((M,sh[:,None]*np.ones(3)))
    return out,band
def longhair(V,F,c,rng,body):
    """가운데로 넘겨 어깨까지 내려오는 물결 머리(cm). body: 어깨에 닿지 않게 할 점과 방향"""
    N=normals(V,F); C=np.array([0,170.,0.]); BP=np.r_[V,body[0]]; BN_=np.r_[N,body[1]]; t=cKDTree(BP); cen=V[F].mean(1); cd=nz(cen-C); FN=nz(N[F].mean(1)); out=[]
    line=lambda a:np.interp(a,[0,20,35,50,62,75,90,110,140,180],[177.8,177.5,176.4,174.0,171.6,169.6,169.,166.,162.,160.])+c.get('hl',0)*(a<80); n=c.get('n',620); i=np.arange(n)+.5; y=1-i/n*1.35; ph=np.pi*(1+5**.5)*i; R_=np.sqrt(np.clip(1-y*y,0,1)); vol=c.get('vol',1.5)
    for ri,d in enumerate(np.stack([R_*np.sin(ph),y,R_*np.cos(ph)],-1)):
        j=np.argmax(cd@d); p=cen[j]; a0=np.degrees(np.arctan2(abs(p[0]),p[2]))
        if p[1]<line(a0)-.6: continue
        side=1 if p[0]>=0 else -1; wisp=ri%4==3; end=c.get('ln',150)+rng.uniform(-2.5,4); seg=(8 if wisp else 10) if c.get('n',620)<200 else (9 if wisp else 13); L=(p[1]-end)*1.22+abs(p[0])*.15; layer=rng.uniform(.25,1)*vol; az=np.radians(max(a0,rng.uniform(74,96)) if a0<90 else a0)+rng.normal(0,.08); out_=np.array([side*np.sin(az),0,np.cos(az)]); sp=p-FN[j]*.3; to=out_+np.array([0,-.9,0]); tn=to-FN[j]*(to@FN[j]); fr=np.clip((66-a0)/30,0,1)*(p[1]<181.2); bk=np.array([side*.55,.55,-.75]); bk=bk-FN[j]*(bk@FN[j]); dirn=nz((nz(tn)*(1-fr)+nz(bk)*fr)*1.2+FN[j]*(.25+.22*fr)); L*=1+.12*fr; phs=rng.rand()*6.28; wv=c.get('wv',.6)*rng.uniform(.7,1.3); wl=rng.uniform(9,15); pts=[]; s_l=0
        for k in range(seg+1):
            u=k/seg
            if k: dirn=nz(dirn+np.array([0,-1,0])*(.55 if s_l>2.6*fr else .12)+np.array([side*.12,0,-.05])*fr); st=L/seg; sp=sp+dirn*st; s_l+=st
            dd,jj=t.query(sp); h_=(sp-BP[jj])@BN_[jj]; lo=min(layer,.3+u*4); sp=sp+BN_[jj]*np.clip(lo-h_,0,1.0)*(.9 if dd<3 else 0)
            rh=np.hypot(sp[0],sp[2]+1.5); rx=np.interp(sp[1],[148,154,160,168,176],[13.5,11.0,10.6,11.4,12.])+layer*.5
            if rh>rx: f_=.55*(1-rx/rh); sp=sp-np.array([sp[0],0,sp[2]+1.5])*f_
            am=np.degrees(np.arctan2(abs(sp[0]),sp[2])); lim=68 if sp[1]<171.5 else np.interp(sp[1],[171.5,175,177.5],[66,46,0])
            if sp[2]>0 and am<lim and sp[1]<177 and s_l>4*fr: r=np.hypot(sp[0],sp[2]); w_=np.radians(lim); sp=np.array([side*r*np.sin(w_),sp[1],r*np.cos(w_)])
            tg_=nz(np.cross([0,1,0],nz(sp*np.array([1,0,1])+1e-6))); w1=wv*min(1,s_l/7); q=sp+tg_*np.sin(s_l/wl*6.283+phs)*w1+nz(sp*np.array([1,0,1]))*(np.cos(s_l/wl*6.283+phs)*.5+.5)*w1*.6; pts.append(q)
        pts=np.array(pts); w=(rng.uniform(.28,.42) if wisp else rng.uniform(.85,1.35))*c.get('lw',1.); lt=c.get('n',620)<200; w*=1.5 if lt else 1.12; m=3 if wisp or lt else 5; uu=np.linspace(0,1,seg+1); rad=w*np.interp(uu,[0,.12,.6,.88,1],[.6,1,.95,.55,.04]); M=sweep(pts,rad,nz(pts*np.array([1,.0,1])+np.array([0,1e-3,0])+(np.array([0,6,0]) if p[1]>178 else 0)),.5 if wisp else .34,rng.choice([0,.25,.5,.75]),m); sh=np.repeat(np.interp(uu,[0,.25,1],[.45,.85,1.2]),m+1)*rng.uniform(.75,1.2)*(.55+.45*layer/vol); out.append((M,sh[:,None]*np.ones(3)))
    return out
def beard(V,F,c,rng,body):
    """수염 가닥: 길이 L, 굵기 w"""
    L0,w0=c['beard']; N=normals(V,F); q=look(V[F].mean(1),c); FN=nz(N[F].mean(1)); P=V[F].mean(1); x,y,z=np.abs(q[:,0]),q[:,1],q[:,2]; az=np.degrees(np.arctan2(x,z)); yb=np.interp(az,[0,12,25,40,55,70,80],[159.3,159.1,159.2,160.0,161.6,164.2,166.5]); t=cKDTree(np.r_[V,body[0]]); BP=np.r_[V,body[0]]; BN_=np.r_[N,body[1]]; ar=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1); out=[]
    lo=(y<yb)&(y>(154.8 if L0>2.5 else 156.3))&(az<(80 if L0>4 else 60))&(FN[:,2]>-.5); mu=(np.abs(y-162.75)<.45)&(x<3.1)&(x>.05)&(z>9)
    def pick(m,n): i=np.where(m)[0]; return rng.choice(i,n,p=ar[i]/ar[i].sum())
    for j,ms in [(j,0) for j in pick(lo,c.get('nb',330))]+([(j,1) for j in pick(mu,64)] if L0>4 else []):
        p=P[j]; side=np.sign(p[0]) or 1; fr=np.clip(1-az[j]/75,0,1); L=(L0*(.35+.75*fr) if not ms else min(1.5+.25*L0,3.6))*rng.uniform(.75,1.15); seg=8 if L>4 else 4; dirn=nz(FN[j]*((.55 if L0>4 else .18) if not ms else .35)+np.array([-.05*p[0]*fr,-1,.12])*.8) if not ms else nz(np.array([side*(.9+.1*abs(p[0])),-.42-.10*abs(p[0]),0])+FN[j]*.25); sp=p-FN[j]*.15; pts=[]; phs=rng.rand()*6.28; am=.10*L*rng.uniform(.3,1)*c.get('bw',.6); lay=rng.uniform(.15,.7 if L0>4 else .45)
        for k in range(seg+1):
            u=k/seg
            if k: dirn=nz(dirn+(np.array([-.02*p[0],-1,0.]) if not ms else np.array([0,-.55 if abs(sp[0])>2.6 else -.12,0]))*.34); sp=sp+dirn*L/seg
            dd,jj=t.query(sp); h_=(sp-BP[jj])@BN_[jj]; sp=sp+BN_[jj]*np.clip(lay*min(1,.4+u*2)-h_,0,1.)*(dd<3); pts.append(sp+np.array([np.sin(u*5+phs),0,.4*np.cos(u*5+phs)])*am*u)
        pts=np.array(pts); uu=np.linspace(0,1,seg+1); w=w0*rng.uniform(.6,1.1)*(.62 if ms else 1); rad=w*np.interp(uu,[0,.2,.6,1],[.75,1,.8,.04]); m=4 if L0>4 else 3; M=sweep(pts,rad,np.tile(nz(FN[j]*.4+np.array([p[0]*.08,0,1])),(seg+1,1)),.42,rng.choice([0,.25,.5,.75]),m); sh=np.repeat(np.interp(uu,[0,.3,1],[.6,.9,1.15]),m+1)*rng.uniform(.8,1.2); out.append((M,sh[:,None]*np.ones(3)))
    return out
def trim(P,F,it=14):
    """옷 가장자리의 들쭉날쭉한 끝을 부드럽게 (가장자리 점만 이웃 가장자리 쪽으로 옮긴다)"""
    u,iv=np.unique(np.round(P,4),axis=0,return_inverse=True); iv=iv.reshape(-1); f=iv[F]; e=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1); q,ct=np.unique(e,axis=0,return_counts=True); b=q[(ct==1)&(q[:,0]!=q[:,1])]; X=u.copy(); dg=np.bincount(b.reshape(-1),minlength=len(u)); mv=dg==2
    for _ in range(it): a=np.zeros_like(X); np.add.at(a,b[:,0],X[b[:,1]]); np.add.at(a,b[:,1],X[b[:,0]]); X[mv]=X[mv]*.5+a[mv]/2*.5
    d=X-u; l=np.linalg.norm(d,axis=1,keepdims=True); d*=np.minimum(1,2.5/np.maximum(l,1e-6))
    # 가장자리 가까운 안쪽 점도 조금 따라가게
    if b.size: t=cKDTree(u[mv]); dd,j=t.query(u); w=np.clip(1-dd/3.,0,1)**2; d=np.where(mv[:,None],d,d[np.where(mv)[0][j]]*w[:,None])
    return P+d[iv]
def run(K):
    c={**D0,**T[K]}; rng=np.random.RandomState(zlib.crc32(K.encode())%9999); f=('v_%s' if K in VILL else 'h_%s')%K; lite=K in VILL; g=GLB(G+'env/glb0/%s.glb'%f); g.j.setdefault('extensionsUsed',[]); cf=CFS[K]; mo=lambda d:{a:b for a,b in d.items() if a in hf.MO}
    BN=hf.bones(hf.shape(mo(cf['M']),mo(cf['D']))); hj=[x[2] for x in BN if x[0].endswith(':Head')][0]; P0,U0=soup(c['src'],'_head'); P0=P0*canon(c)['kk']+canon(c)['sh']; P0=skull(P0.reshape(-1,3)).reshape(P0.shape) if c['st'] not in('curl','big') or not c.get('band') else P0; P1,U1=(P0,U0) if lite else loop(P0,U0); V,U,F=weld(P1,U1); V=sculpt(V,c,U); N=normals(V,F)
    SC=c.get('S',1.06)/100; off=np.array([0,hj[1],hj[2]-.006]); W=lambda p:(p-canon(c)['hj'])*SC+off
    if c.get('fem') and not lite: m_=V[F].mean(1); F=F[~((np.abs(m_[:,0])>9.0)&(m_[:,2]<-2)|(m_[:,2]<-9.6)|(m_[:,1]<159)&((m_[:,2]<-6.5)|(np.abs(m_[:,0])>8.2)))]
    F=F[V[F][:,:,1].max(1)>151.2]   # 옷깃 아래로 내려온 가슴 자락은 뺀다
    tex,hm,pm=paint(c,P0,U0,rng); S=tex.shape[0]
    # 몸 살갗은 같은 그림의 빈자리에 작게 넣는다
    node,pr,_=[q for q in g.prims() if q[2]=='skin'][0]; skin=node['skin']; jl=[re.sub('mixamorig:?','',g.j['nodes'][i]['name']) for i in g.j['skins'][skin]['joints']]; HJ,NJ,SJ=jl.index('Head'),jl.index('Neck'),jl.index('Spine2')
    im=g.j['images'][g.j['textures'][g.j['materials'][pr['material']]['pbrMetallicRoughness']['baseColorTexture']['index']].get('source',g.j['textures'][g.j['materials'][pr['material']]['pbrMetallicRoughness']['baseColorTexture']['index']].get('extensions',{}).get('EXT_texture_webp',{}).get('source'))]; bv=g.j['bufferViews'][im['bufferView']]; B=Image.open(io.BytesIO(g.B[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB'); bs=int(S*.235); B=np.asarray(B.resize((bs,bs),Image.LANCZOS)).astype(np.float32)/255
    nk=(np.abs(pm[...,0])<4)&(pm[...,1]>150)&(pm[...,1]<154)&(pm[...,2]>2); nc=tex[nk].mean(0); bm=np.median(B[B.sum(-1)>.5],0); B=np.clip(B/bm,.6,1.35)*nc; ox,oy=int(S*.62),int(S*.76); tex[oy:oy+bs,ox:ox+bs]=B
    nm=np.asarray(Image.open(G+'rb/tex/%s_head_normal.png'%c['src']).convert('RGB').resize((1024,1024),Image.LANCZOS)).copy(); nm[int(1024*.735):,int(1024*.36):]=(128,128,255)
    BV=g.rd(pr['attributes']['POSITION']).astype(float)-UP; BF_=g.rd(pr['indices']).reshape(-1,3).astype(int); q=V[np.unique(F)]; q=q[q[:,1]<162]; az=np.degrees(np.arctan2(q[:,0],q[:,2])); A_=np.arange(-180,181,10); D_=lambda a:np.abs((az-a+180)%360-180); lo_=np.array([q[D_(a)<12][:,1].min() if (D_(a)<12).any() else 152. for a in A_]); lo_=np.maximum(lo_,np.maximum(np.roll(lo_,1),np.roll(lo_,-1))*.5+lo_*.5); ba=np.degrees(np.arctan2(BV[:,0],BV[:,2]-hj[2])); cut=np.interp(ba,A_,(lo_+1.8-canon(c)['hj'][1])*SC); cut=np.clip(cut,-.062,np.interp(np.abs(ba),[0,50,90,180],[-.012,-.008,.012,.035])); print('목',lo_[[0,9,18]].round(1)); BF_=BF_[~((BV[BF_][:,:,1]>(hj[1]+cut)[BF_]).any(1))]; pr['indices']=g.add(BF_.astype('u4').reshape(-1),'SCALAR'); bu=g.rd(pr['attributes']['TEXCOORD_0']).astype(float); bu=np.stack([(ox+np.clip(bu[:,0],0,1)*bs)/S,(oy+np.clip(bu[:,1],0,1)*bs)/S],-1); pr['attributes']['TEXCOORD_0']=g.add(bu.astype('f4'),'VEC2'); n=len(BV); pr['attributes']['COLOR_0']=g.add(np.ones((n,4),'f4'),'VEC4')
    tx=g.img(Image.fromarray((tex*255).astype('u1')).resize((1024,1024) if lite else (S,S),Image.LANCZOS),'skin',88); nx=g.img(Image.fromarray(nm).resize((512,512) if lite else (1024,1024),Image.LANCZOS),'skin_n',88); mt=g.j['materials'][pr['material']]; mt['pbrMetallicRoughness'].update(baseColorTexture={'index':tx},roughnessFactor=.50); mt['normalTexture']={'index':nx,'scale':.8}
    g.drop(['hair','locks','beard','eyebrows','eyes','eyelashes']); par=[n for n in g.j['nodes']+g.j['scenes'] if g.j['nodes'].index(node) in n.get('children',n.get('nodes',[]))][0]; par=par.get('children',par.get('nodes')); tri=0
    def put(name,V,N,U,F,C,mat):
        nonlocal tri; y=V[:,1]; J=np.zeros((len(V),4)); w_=np.zeros((len(V),4)); J[:,0]=HJ; J[:,1]=NJ; J[:,2]=SJ; a=sm((157.5-y)/5.5); b=sm((151.5-y)/3.5) if name=='skin' else 0*y; w_[:,2]=b; w_[:,1]=a*(1-b); w_[:,0]=1-w_[:,1]-w_[:,2]; tri+=len(F); g.mesh(name,W(V),N,U,C,J,w_,F,mat,skin,par)
    put('skin',V,N,np.stack([U[:,0],1-U[:,1]],-1),F,np.ones((len(V),3)),pr['material'])
    # 속눈썹 카드만 골라 쓴다
    ls_=c['src'] if os.path.exists(G+'rb/tex/%s_opacity_color.png'%c['src']) and 'Child' not in c['src'] else ('Medical_Female_02' if c.get('fem') else 'Medical_Male_02'); c0=c; c={**c,'src':ls_}; P2,U2=soup(ls_,'_opacity'); P2=P2*canon(c)['kk']+canon(c)['sh']; cc=P2.mean(1); k=(np.abs(np.abs(cc[:,0])-3.4)<2.2)&(np.abs(cc[:,1]-168.5)<1.6)&(cc[:,2]>8); 
    if k.any():
        v,u,f_=weld(P2[k],U2[k]); v=sculpt(v,c); al=np.asarray(Image.open(G+'rb/tex/%s_opacity_color.png'%c['src']).resize((1024,1024),Image.LANCZOS)).copy(); u=np.stack([u[:,0],1-u[:,1]],-1); a0=np.floor(u.min(0)*1024).astype(int)-2; a1=np.ceil(u.max(0)*1024).astype(int)+2; a0=np.clip(a0,0,1023); cr=al[a0[1]:a1[1],a0[0]:a1[0]].copy(); cr[...,:3]=(26,15,11); u=(u*1024-a0)/(np.array([cr.shape[1],cr.shape[0]])); g.j['materials'].append({'name':'eyelashes','doubleSided':True,'alphaMode':'BLEND','pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(Image.fromarray(cr),'lash',90)},'metallicFactor':0,'roughnessFactor':.8}}); put('eyelashes',v,normals(v,f_),u,f_,np.ones((len(v),3)),len(g.j['materials'])-1); print('속눈썹',len(f_))
    c=c0
    def merge(L): 
        o=[[],[],[],[],[]]; b=0
        for (v,n,u,f_),t_ in L: o[0].append(v); o[1].append(n); o[2].append(u); o[3].append(f_+b); o[4].append(np.ones((len(v),3))*t_); b+=len(v)
        return [np.concatenate(x) for x in o]
    ht,hn=hairtex(c['hair'],rng); g.j['materials'].append({'name':'hair' if lite else 'locks','normalTexture':{'index':g.img(hn,'hair_n',85),'scale':.9},'pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(ht,'hair',88)},'metallicFactor':0,'roughnessFactor':.52 if c['st']=='big' and c.get('band') else .66}}); hmid=len(g.j['materials'])-1
    bp,bn_=[],[]
    for nd,pp,nn in g.prims():
        if nn in('linen','mantle'): bp.append((g.rd(pp['attributes']['POSITION']).astype(float)-UP-off)/SC+canon(c)['hj']); bn_.append(g.rd(pp['attributes']['NORMAL']).astype(float))
    body=(np.concatenate(bp),np.concatenate(bn_)); k=body[0][:,1]>120; body=(body[0][k],body[1][k])
    if c['st']=='curl': L,band=curls(V,F,c,rng)
    elif c['st']=='big': L,band=bigcurls(V,F,c,rng)
    elif lite and c.get('fem'): L=longhair(V,F,{**c,'n':150,'vol':1.2,'wv':.5,'ln':150},rng,body)
    elif c['st']=='long': L=longhair(V,F,c,rng,body)
    else: L=[]
    if L: v,n,u,f_,cl=merge(L); put('locks',v,n,u,f_,cl,hmid)
    g.j['materials'].append({**json.loads(json.dumps(g.j['materials'][hmid])),'name':'beard'}); bmid=len(g.j['materials'])-1
    if c.get('beard'): v,n,u,f_,cl=merge(beard(V,F,c,rng,body)); put('beard',v,n,u,f_,cl*(lin(rgb(c['bc']))/lin(rgb(c['hair'])) if c.get('bc') else 1),bmid)
    for nd,pp,nn in g.prims():   # 머릿수건을 새 머리에 맞춰 넓힌다
        if nn not in('cover','cord'): continue
        q=(g.rd(pp['attributes']['POSITION']).astype(float)-UP-off)/SC+canon(c)['hj']; t=cKDTree(V)
        for _ in range(3): dd,jj=t.query(q); h_=((q-V[jj])*N[jj]).sum(1); q=q+N[jj]*(np.clip(1.0-h_,0,3)*(dd<6))[:,None]
        ac=pp['attributes']; ac['POSITION']=g.add((W(q)+UP).astype('f4'),'VEC3'); ac['NORMAL']=g.add(normals(q,g.rd(pp['indices']).reshape(-1,3).astype(int)).astype('f4'),'VEC3')
    if c.get('band'):   # 꼬아 묶은 천 머리띠
        a=np.linspace(0,2*np.pi,97); t=cKDTree(V); base=[]
        for A in a:
            d=np.array([np.sin(A),0,np.cos(A)]); y=band(d); s=V[np.abs(V[:,1]-y)<1.4]; h=s@d; base.append(np.array([0,y,0])+d*0+(d*(h[(nz(s*np.array([1,0,1]))@d)>.97].max()+1.35)))
        base=np.array(base); r0=np.hypot(base[:,0],base[:,2]); from scipy.ndimage import uniform_filter1d as uf; r1=uf(r0[:-1],9,mode='wrap'); r1=np.r_[r1,r1[:1]]; base[:,[0,2]]*=(r1/r0)[:,None]; o_=nz(base*np.array([1,0,1])); Bd=[]
        for j,ph in enumerate((0.,np.pi)): n_=5; p=base+np.array([0,1,0])*(1.0*np.sin(a*n_+ph)+.12*np.sin(a*11+ph))[:,None]+o_*(.42*np.cos(a*n_+ph))[:,None]; Bd.append((sweep(p,1.45*(1+.07*np.sin(a*13+ph)+.05*np.sin(a*29+2*ph)),nz(o_+np.array([0,1,0])*(.35*np.cos(a*n_+ph))[:,None]),.42,.25*j,11),(.86+.20*(np.cos(a*n_+ph)*.5+.5)).repeat(12)[:,None]*np.ones(3)))
        v,n,u,f_,cl=merge(Bd); bt,bn=hairtex(c['band'],rng,sc=((3,.35),(9,.8),(22,1.),(40,.7)),warm=0); g.j['materials'].append({'name':'headband','normalTexture':{'index':g.img(bn,'band_n',85),'scale':1.3},'pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(bt,'band',85)},'metallicFactor':0,'roughnessFactor':.95}}); put('headband',v,n,u*np.array([1.6,.6]),f_,cl,len(g.j['materials'])-1)
        for nd,pp,nn in g.prims():     # 예전 가죽 띠는 뺀다
            if nn=='leather': Q=g.rd(pp['attributes']['POSITION']).astype(float)-UP; q=g.rd(pp['indices']).reshape(-1,3).astype(int); q=q[~(Q[q][:,:,1]>hj[1]+.05).all(1)]; pp['indices']=g.add(q.astype('u4').reshape(-1),'SCALAR')
    if c.get('cloth'):
        S_=512; n1,n2=rng.rand(2,S_,S_); th_=gaussian_filter(n1,(.6,5),mode='wrap'); tv_=gaussian_filter(n2,(7,.6),mode='wrap'); yy,xx=np.mgrid[0:S_,0:S_]; wv_=np.where((yy//4+xx//4)%2,th_/th_.std()-th_.mean()/th_.std(),tv_/tv_.std()-tv_.mean()/tv_.std()); big=gaussian_filter(rng.rand(S_,S_),26,mode='wrap'); big=(big-big.mean())/big.std(); T_=np.clip(rgb(c['cloth'])*(1+.09*wv_+.09*big)[...,None],0,1); h_=wv_*.5+np.sin(yy*np.pi/4)*np.sin(xx*np.pi/4)*.5; gy,gx=np.gradient(h_); Nn=nz(np.dstack([-gx*.9,gy*.9,np.ones_like(gx)]))*.5+.5
        for nd,pp,nn in g.prims():
            if nn=='linen': pp['attributes']['TEXCOORD_0']=g.add((g.rd(pp['attributes']['TEXCOORD_0']).astype(float)*2.6).astype('f4'),'VEC2')
        ct,cn=g.img(Image.fromarray((T_*255).astype('u1')),'cloth',88),g.img(Image.fromarray((Nn*255).astype('u1')),'cloth_n',85)
        for m in g.j['materials']:
            if m['name']=='linen': m['pbrMetallicRoughness'].update(baseColorTexture={'index':ct},baseColorFactor=[1,1,1,1],roughnessFactor=1.); m['normalTexture']={'index':cn,'scale':1.}
            if m['name']=='sash': m['pbrMetallicRoughness']['baseColorFactor']=[*lin(rgb(c['sash'])).tolist(),1]
    # 옷 손질(cm)
    cl={nn:pp for nd,pp,nn in g.prims() if nn in('linen','mantle')}; X={}
    for nn,pp in cl.items(): X[nn]=(trim((g.rd(pp['attributes']['POSITION']).astype(float)-UP)*100,g.rd(pp['indices']).reshape(-1,3).astype(int)),g.rd(pp['attributes']['NORMAL']).astype(float),g.rd(pp['indices']).reshape(-1,3).astype(int))
    for nn,(P_,N_,F_) in X.items(): cl[nn]['attributes']['POSITION']=g.add((P_/100+UP).astype('f4'),'VEC3')
    os.makedirs(G+'env/glbR',exist_ok=True); p=G+'env/glbR/%s.glb'%f; g.save(p); print(K,'삼각형',tri,os.path.getsize(p)//1000,'KB')
if __name__=='__main__':
    for k in _a[1:]: run(k)
