# rig.py 이름… : norm → 뼈대·가중치 → game/models/real_<이름>.js  (뼈 이름은 beast.part.js 와 같다)
import numpy as np,sys,json,base64,io,re
from PIL import Image
sys.path.insert(0,'/root/g3d/mk/real'); import norm
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
OUT='/root/g3d/game/models/'
# (y,z) 눈으로 짚은 자리
L={
'sheep':dict(root=(.62,-.42),spine=(.64,-.12),chest=(.62,.18),neck=(.68,.33),head=(.84,.47),jaw=(.74,.55),t=[(.78,-.54),(.72,-.61),(.65,-.67),(.58,-.73)],f=[(.56,.19),(.40,.12),(.22,.18),(.05,.20)],h=[(.58,-.42),(.42,-.34),(.25,-.46),(.05,-.44)],pose={'jaw':-.20,'t1':-.55,'t2':-.3}),
'goat':dict(root=(.62,-.42),spine=(.64,-.12),chest=(.62,.20),neck=(.70,.34),head=(.93,.54),jaw=(.82,.60),t=[(.70,-.58),(.66,-.66),(.63,-.72),(.62,-.78)],f=[(.58,.2),(.44,.14),(.27,.19),(.07,.22)],h=[(.62,-.42),(.45,-.35),(.29,-.51),(.07,-.48)],pose={'jaw':-.18,'t1':.5}),
'camel':dict(root=(1.55,-1.0),spine=(1.6,-.5),chest=(1.6,.05),neck=(1.5,.3),n2=(1.5,.65),n3=(1.8,.92),head=(2.2,1.02),jaw=(2.14,1.13),t=[(1.6,-1.32),(1.4,-1.38),(1.2,-1.40),(1.05,-1.42)],f=[(1.4,.14),(1.1,.0),(.68,-.04),(.1,.08)],h=[(1.45,-1.12),(1.1,-1.08),(.68,-1.34),(.1,-1.2)],pose={'jaw':-.24}),
'horse':dict(root=(1.3,-.72),spine=(1.35,-.2),chest=(1.3,.3),neck=(1.5,.5),head=(1.88,.88),jaw=(1.7,.98),t=[(1.48,-1.05),(1.2,-1.18),(.85,-1.2),(.5,-1.2)],f=[(1.15,.32),(.9,.25),(.53,.36),(.12,.38)],h=[(1.25,-.72),(.95,-.62),(.6,-.97),(.12,-.9)]),
'cow':dict(root=(1.1,-.85),spine=(1.1,-.3),chest=(1.05,.25),neck=(1.15,.5),head=(1.3,.82),jaw=(1.05,.95),t=[(1.38,-1.2),(1.2,-1.3),(1.0,-1.32),(.75,-1.33)],f=[(.95,.3),(.7,.25),(.38,.33),(.08,.38)],h=[(1.0,-.85),(.75,-.82),(.45,-1.17),(.08,-1.13)]),
'deer':dict(root=(.92,-.6),spine=(.95,-.2),chest=(.92,.2),neck=(1.02,.36),head=(1.27,.53),jaw=(1.17,.66),t=[(1.05,-.77),(1.02,-.80),(.98,-.82),(.95,-.83)],f=[(.85,.22),(.64,.12),(.35,.17),(.07,.2)],h=[(.88,-.6),(.62,-.58),(.45,-.83),(.07,-.78)]),
'wolf':dict(root=(.70,-.4),spine=(.72,0.),chest=(.68,.35),neck=(.78,.52),head=(1.0,.76),jaw=(.90,.86),t=[(.8,-.5),(.73,-.65),(.68,-.82),(.65,-1.0)],f=[(.62,.42),(.46,.38),(.22,.47),(.05,.53)],h=[(.68,-.4),(.45,-.3),(.28,-.54),(.05,-.51)],pose={'jaw':-.30,'t1':-.45}),
'fox':dict(root=(.36,-.02),spine=(.37,.1),chest=(.35,.22),neck=(.4,.3),head=(.5,.42),jaw=(.455,.48),t=[(.38,-.12),(.38,-.25),(.38,-.38),(.38,-.5)],f=[(.3,.26),(.22,.235),(.12,.265),(.025,.29)],h=[(.33,-.02),(.22,.01),(.11,-.10),(.025,-.06)],pose={'jaw':-.28,'t1':-.45}),
'donkey':dict(root=(.78,-.48),spine=(.80,-.15),chest=(.78,.18),neck=(.92,.30),head=(1.27,.44),jaw=(1.10,.50),t=[(.80,-.70),(.68,-.735),(.55,-.74),(.45,-.735)],f=[(.72,.27),(.52,.24),(.30,.28),(.07,.32)],h=[(.76,-.48),(.55,-.42),(.33,-.55),(.07,-.46)]),
'hen':dict(bird=1,root=(.2,0),neck=(.30,.10),head=(.405,.10),t1=(.25,-.12),leg=(.13,-.03)),
'dove':dict(bird=1,root=(.13,0),neck=(.20,.125),head=(.262,.165),t1=(.08,-.12),leg=(.06,.055)),
'raven':dict(bird=1,root=(.18,0),neck=(.27,.12),head=(.335,.19),t1=(.12,-.15),leg=(.08,.02)),
}
L['cowthin']=L['cow']
TEX={}   # 이름: 그림 손질
lg=lambda b:len(b)==3 and b[1] in 'LR' and b[2].isdigit()
def seg(p,a,b):
    d=b-a; t=np.clip(((p-a)@d)/max(d@d,1e-12),0,1); return np.linalg.norm(p-a-t[:,None]*d,axis=1)
def rx(a):
    if np.ndim(a):
        x,y,z=a; cy,sy,cz,sz=np.cos(y),np.sin(y),np.cos(z),np.sin(z); return np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]])@rx(x)@np.array([[cz,-sz,0],[sz,cz,0],[0,0,1.]])
    c,s=np.cos(a),np.sin(a); return np.array([[1,0,0],[0,c,-s],[0,s,c]])
def bones(k,v,C):
    B=[]; P=lambda n:[b[0] for b in B].index(n)
    def add(n,p,x,yz): B.append([n,P(p) if p else -1,[float(x),float(yz[0]),float(yz[1])]])
    if C.get('bird'):
        add('root',None,0,C['root']); add('neck','root',0,C['neck']); add('head','neck',0,C['head']); add('t1','root',0,C['t1'])
        y,z=C['leg']
        for s,q in((1,'L'),(-1,'R')):
            m=(v[:,0]*s>0)&(v[:,1]<y*.55)&(abs(v[:,2]-z)<.12); add('l'+q,None,v[m,0].mean(),(y,z))
        return B
    add('root',None,0,C['root']); add('spine','root',0,C['spine']); add('chest','spine',0,C['chest']); add('neck','chest',0,C['neck']); p='neck'
    for n in('n2','n3'):
        if n in C: add(n,p,0,C[n]); p=n
    add('head',p,0,C['head']); add('jaw','head',0,C['jaw']); p='root'
    for i,q in enumerate(C['t']): add(f't{i+1}',p,0,q); p=f't{i+1}'
    for a,pa in(('f','chest'),('h','root')):
        for s,q in((1,'L'),(-1,'R')):
            p=pa; xs=[]
            for y,z in C[a]:
                m=(v[:,0]*s>0)&(abs(v[:,1]-y)<.05*C['root'][0]+.01)&(abs(v[:,2]-z)<.14*C['root'][0]); xs.append(v[m,0].mean() if m.sum()>3 else np.nan)
            if np.isnan(xs[3]): m=(v[:,0]*s>0)&(v[:,1]<C[a][3][0]*1.5)&(abs(v[:,2]-C[a][3][1])<.3*C['root'][0]); xs[3]=v[m,0].mean()
            if np.isnan(xs[2]): print('자리 확인',k,a,q); xs[2]=xs[3]
            xs[1]=xs[2]*1.02 if np.isnan(xs[1]) else .5*xs[1]+.5*xs[2]; xs[0]=xs[2]*.95
            for i,(y,z) in enumerate(C[a]): add(f'{a}{q}{i+1}',p,xs[i],(y,z)); p=f'{a}{q}{i+1}'
    return B
def weights(k,v,f,g,B,C):
    nm=[b[0] for b in B]; X=np.array([b[2] for b in B]); H=C['root'][0]; n=len(v); D=np.full((n,len(B)),1e9)
    kid={'root':'spine','spine':'chest','chest':'neck','neck':'n2' if 'n2' in C else 'head','n2':'n3','n3':'head','t1':'t2','t2':'t3','t3':'t4'}
    R={'root':.34,'spine':.38,'chest':.36,'neck':.22,'n2':.16,'n3':.14,'head':.16,'jaw':.07}
    bird=C.get('bird')
    for i,b in enumerate(nm):
        a=X[i]; r=R.get(b,.05)*H
        if b in kid and kid[b] in nm: e=X[nm.index(kid[b])]
        elif b=='head': e=a+[0,-.10*H,.28*H] if not bird else a+[0,0,.15*H]
        elif b=='jaw': e=a+[0,-.12*H,.18*H]
        elif b in('t4',) or b=='t1': e=a+(a-X[nm.index('t3')] if b=='t4' else np.array([0,-.3*H,-.6*H]))
        elif lg(b) and b[2]!='4': e=X[i+1]
        elif lg(b): e=a+[0,-a[1],.1*H]
        elif b[0]=='l': e=np.array([a[0],0,a[2]+.1*H])
        else: e=a
        if b[0]=='t': r=.07*H
        if lg(b): r={'1':.15,'2':.085,'3':.06,'4':.06}[b[2]]*H
        if b=='root': a=a+[0,0,-.25*H]
        D[:,i]=seg(v,a,e)/r
        if lg(b) or b in('lL','lR'):
            s=1 if b[1]=='L' else -1; D[v[:,0]*s<-.004*H,i]=1e3
            if lg(b):
                zf=C['f'][0][1]; zh=C['h'][0][1]; mid=(zf+zh)/2; D[(v[:,2]<mid) if b[0]=='f' else (v[:,2]>mid),i]=1e3
        if b=='jaw':      # 입 선 아래만
            q=C.get('mouth'); D[v[:,1]>a[1]+.02*H+(v[:,2]-a[2])*JW.get(k,-.25),i]=1e3; D[v[:,2]<a[2]-.05*H,i]=1e3
    W=1/np.maximum(D,.05)**5
    if not bird:
        # 다리 아래쪽은 다리 뼈만, 꼬리는 꼬리 뼈만
        leg=[i for i,b in enumerate(nm) if lg(b)]; oth=[i for i in range(len(nm)) if i not in leg]; by=C['f'][1][0]*.92; t=np.clip((v[:,1]-by*.75)/(by*.3),0,1); far=(v[:,2]<C['h'][0][1]-.42*H) if k!='camel' else np.zeros(n,bool)
        hd=v[:,2]>C['f'][0][1]+.45*H
        for i in oth:
            if nm[i][0]!='t': W[~hd,i]*=t[~hd]
        for i in leg: W[hd,i]=0
        W=tails(k,v,f,g,W,nm,C)
    else:
        for i,b in enumerate(nm):
            if b in('lL','lR'): W[:,i]*=(v[:,1]<C['leg'][0])*50*(v[:,2]>C['leg'][1]-LZ.get(k,.07))
            else: W[(v[:,1]<C['leg'][0]*.5)&(v[:,2]>C['leg'][1]-LZ.get(k,.07)),i]=0
    W/=W.sum(1,keepdims=True)+1e-12
    # 붙은 꼭짓점끼리 고르게
    _,G=np.unique(g,return_inverse=True); m=G.max()+1; S=np.zeros((m,W.shape[1])); c=np.bincount(G,minlength=m)
    np.add.at(S,G,W); S/=c[:,None]; e=G[f]; r=np.concatenate([e[:,0],e[:,1],e[:,2]]); q=np.concatenate([e[:,1],e[:,2],e[:,0]]); A=coo_matrix((np.ones(len(r)*2),(np.r_[r,q],np.r_[q,r])),(m,m)).tocsr(); dg=np.asarray(A.sum(1)).ravel()+1e-9
    ji=nm.index('jaw') if 'jaw' in nm else -1
    for it in range(8 if not bird else 4):
        N=(A@S)/dg[:,None]; S0=S; S=.5*S+.5*N
        if ji>=0 and it>1: S[:,ji]=S0[:,ji]; S/=S.sum(1,keepdims=True)
    return S[G]
LZ={'hen':.10}
JW={'sheep':-.25,'goat':-.25,'camel':-.2,'wolf':-.2,'fox':-.25}
def tails(k,v,f,g,W,nm,C):
    H=C['root'][0]; y,z=C['t'][0]; ti=[i for i,b in enumerate(nm) if b[0]=='t']; T=np.array([(0,)+q for q in C['t']]); T=np.r_[T,[2*T[-1]-T[-2]]]
    d=np.min([seg(v,T[i],T[i+1]) for i in range(4)],0); isT=(v[:,2]<z+.02*H)&(d<TR.get(k,.10)*H)&(abs(v[:,0])<.14*H)
    for i in range(len(nm)):
        if i in ti: W[~isT,i]*=.0
        else: W[isT&(v[:,2]<z-.03*H),i]=0
    return W
TR={'horse':.16,'wolf':.17,'fox':.25,'sheep':.10,'cow':.06,'camel':.06}
def skin(v,W,B,pose):
    nm=[b[0] for b in B]; M=[]; 
    for i,b in enumerate(B):
        r=rx(pose.get(b[0],0)); T=np.eye(4); T[:3,:3]=r; x=np.array(b[2]); T[:3,3]=x-r@x; M.append(M[b[1]]@T if b[1]>=0 else T)
    h=np.c_[v,np.ones(len(v))]; out=np.einsum('nb,bij,nj->ni',W,np.array(M),h)[:,:3]
    for i,b in enumerate(B): b[2]=(M[i]@np.r_[b[2],1])[:3].tolist()
    return out
def normals(v,f,g):
    _,G=np.unique(g,return_inverse=True); n=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); S=np.zeros((G.max()+1,3)); [np.add.at(S,G[f[:,i]],n) for i in range(3)]; S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-12; return S[G]
b64=lambda a:base64.b64encode(a.tobytes()).decode()
def pack(k,v,f,u,g,W,B,im,nim=None,gear=0,extra={}):
    o=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,o,1); w/=w.sum(1,keepdims=True); w=np.round(w*255).astype(np.uint8); s=np.abs(v).max()/32000; u=u-np.floor(u.min(0)); um=u.max(0)
    if (um>1.01).any(): u=u%1.0
    D=dict(s=s,v=b64(np.round(v/s).astype('<i2')),n=b64(np.round(normals(v,f,g)*127).astype('i1')),u=b64(np.round(np.clip(u,0,1)*65535).astype('<u2')),f=b64(f.astype('<u2')),w=b64(w),j=b64(o.astype('u1')),b=[[q[0],q[1],[round(x,4) for x in q[2]]] for q in B],gear=int(gear),**extra)
    def enc(a,sz,q):
        I=Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)); I=I.resize((sz,round(sz*I.height/I.width)),Image.LANCZOS) if I.width>sz else I; b=io.BytesIO(); I.save(b,'WEBP',quality=q,method=6); return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
    D['t']=enc(im,1024,80)
    if nim is not None: D['nm']=enc(nim,512,78)
    s='(window.REAL=window.REAL||{}).%s=%s;'%(k,json.dumps(D,separators=(',',':'))); open(f'{OUT}real_{k}.js','w').write(s); print(k,len(v),len(f),'KB',len(s)//1024,'tex',len(D['t'])//1024,len(D.get('nm',''))//1024)
NRM={'sheep':1,'goat':1,'hen':2,'dove':1,'raven':2,'deer':2,'fox':2}
if __name__=='__main__':
    import tone
    for k in sys.argv[1:]:
        v,f,u,m,g=norm.norm(k); C=L[k]; gear=0
        if hasattr(tone,'pre_'+k): v,f,u,m,g,gear=getattr(tone,'pre_'+k)(v,f,u,m,g)
        _,gp=np.unique(np.round(v/(C['root'][0]*.0016)).astype(int),axis=0,return_inverse=True); gp=gp.ravel(); g=gp if k!='horse' else g
        B=getattr(tone,'bones_'+k)(v,f,g,bones,C) if hasattr(tone,'bones_'+k) else bones(k,v,C); W=weights(k,v,f,g,B,C)
        if hasattr(tone,'post_'+k): W=getattr(tone,'post_'+k)(v,f,u,W,B)
        if k=='donkey' and tone.FM[0] is not None: f=f[tone.FM[0]]
        v=skin(v,W,B,C.get('pose',{})); v=getattr(tone,'fin_'+k)(v,f,g,W,B) if hasattr(tone,'fin_'+k) else v
        im0=v; im=getattr(tone,'img_'+k)(v,f,u) if hasattr(tone,'img_'+k) else tone.tone(k,norm.image(k)); nim=norm.pic(k,NRM[k]) if k in NRM else None
        V0=v
        if k!='horse': im=tone.fill(im,u,f,0 if k=='donkey' else 2); nim=tone.fill(nim,u,f) if nim is not None else None
        pack(k,v,f,u,g,W,B,im,nim,gear,getattr(tone,'EXTRA',{}).get(k,{})); np.savez(f'/tmp/rig_{k}.npz',v=v,f=f,u=u,W=W,X=np.array([b[2] for b in B]),n=np.array([b[0] for b in B]))
