import numpy as np
from PIL import Image,ImageDraw
def tex(p): return np.asarray(Image.open(p).convert('RGB')).astype(np.float32)/255
def render(v,f,u,T,view='side',S=420,box=None,n=260000,grid=True,m=None,seed=0,lab=''):
    """v: y위 z앞. side=오른쪽(-x)에서 보면 z가 왼→오, front, top"""
    rg=np.random.default_rng(seed); a,b,c=v[f[:,0]],v[f[:,1]],v[f[:,2]]; N=np.cross(b-a,c-a); ar=np.linalg.norm(N,axis=1)+1e-12; N=N/ar[:,None]
    t=rg.choice(len(f),n,p=ar/ar.sum()); r1=np.sqrt(rg.random(n)); r2=rg.random(n); w=np.stack([1-r1,r1*(1-r2),r1*r2],1)
    P=(v[f[t]]*w[...,None]).sum(1); 
    if callable(T): C=T(t,(u[f[t]]*w[...,None]).sum(1))
    else:
        q=(u[f[t]]*w[...,None]).sum(1)%1; C=T[((1-q[:,1])*(T.shape[0]-1)).astype(int),(q[:,0]*(T.shape[1]-1)).astype(int)]
    ax={'side':(2,1,0,1),'front':(0,1,2,1),'top':(2,0,1,1),'left':(2,1,0,-1)}[view]
    X,Y,D=P[:,ax[0]],P[:,ax[1]],P[:,ax[2]]*ax[3]
    lo=v.min(0);hi=v.max(0)
    if box is None: m0=max((hi-lo).max(),1e-6)*1.06; cx=(lo+hi)/2; box=(cx[ax[0]]-m0/2,cx[ax[1]]-m0/2,m0)
    x=((X-box[0])/box[2]*S).astype(int); y=(S-1-(Y-box[1])/box[2]*S).astype(int); ok=(x>=0)&(x<S)&(y>=0)&(y<S)
    L=.45+.6*np.abs(N[t]@np.array([.35,.75,.55])); C=np.clip(C*L[:,None],0,1); o=np.argsort(D); o=o[ok[o]]
    im=np.full((S,S,3),.85,np.float32); im[y[o],x[o]]=C[o]; I=Image.fromarray((im*255).astype(np.uint8)); d=ImageDraw.Draw(I)
    if grid:
        st=10**np.floor(np.log10(box[2]/4)); st=st*(2 if box[2]/st>25 else 1)
        k=np.ceil(box[0]/st)*st
        while k<box[0]+box[2]: X0=(k-box[0])/box[2]*S; d.line([X0,0,X0,S],fill=(255,80,80) if abs(k)<1e-6 else (120,160,200)); d.text((X0+1,S-11),f'{k:.4g}',fill='black'); k+=st
        k=np.ceil(box[1]/st)*st
        while k<box[1]+box[2]: Y0=S-1-(k-box[1])/box[2]*S; d.line([0,Y0,S,Y0],fill=(255,80,80) if abs(k)<1e-6 else (120,160,200)); d.text((1,Y0+1),f'{k:.4g}',fill='black'); k+=st
    d.text((4,4),lab,fill='red'); return I
