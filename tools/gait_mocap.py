import numpy as np,sys,re,json
def load(f):
    t=open(f).read().split('MOTION'); J=[];st=[];ch=[]
    for l in t[0].split('\n'):
        w=l.split()
        if not w: continue
        if w[0] in('ROOT','JOINT'): J.append(dict(n=w[1],p=st[-1] if st else -1)); cur=len(J)-1
        elif w[0]=='End': J.append(dict(n=J[cur]['n']+'_e',p=cur,c=[])); cur=len(J)-1
        elif w[0]=='{': st.append(cur)
        elif w[0]=='}': st.pop()
        elif w[0]=='OFFSET': J[cur]['o']=np.array(list(map(float,w[1:])))
        elif w[0]=='CHANNELS': J[cur]['c']=w[2:]
    L=t[1].strip().split('\n'); dt=float(L[1].split(':')[1]); D=np.array([list(map(float,l.split())) for l in L[2:]])[1:]
    n=len(D); P={};R=[];k=0
    for j in J:
        r=np.tile(np.eye(3),(n,1,1)); o=np.tile(j['o'],(n,1))
        for c in j['c']:
            v=D[:,k];k+=1
            if 'position' in c: o=o.copy(); o[:,'XYZ'.index(c[0])]=v if j['p']<0 else o[:,'XYZ'.index(c[0])]
            else:
                a=np.radians(v);m=np.tile(np.eye(3),(n,1,1));i='XYZ'.index(c[0]);b,d=(i+1)%3,(i+2)%3
                m[:,b,b]=m[:,d,d]=np.cos(a);m[:,b,d]=-np.sin(a);m[:,d,b]=np.sin(a);r=r@m
        if j['p']<0: R.append(r);P[j['n']]=o
        else: R.append(R[j['p']]@r);P[j['n']]=P[J[j['p']]['n']]+np.einsum('nij,nj->ni',R[j['p']],o)
    return P,dt
nz=lambda v:v/np.linalg.norm(v,axis=-1,keepdims=True)
def ana(f):
    P,dt=load(f);
    v=np.gradient(P['Hips'],axis=0);v[:,1]=0
    w=15;ker=np.ones(2*w+1)/(2*w+1);v=np.stack([np.convolve(v[:,i],ker,'same') for i in range(3)],1)
    fz=nz(v);up=np.tile([0,1.,0],(len(v),1));fx=np.cross(up,fz)
    B=np.stack([fx,up,fz],1);T=lambda a:np.einsum('nij,nj->ni',B,a)
    leg=np.linalg.norm(P['LeftUpLeg'][0]-P['LeftLeg'][0])+np.linalg.norm(P['LeftFoot'][0]-P['LeftLeg'][0])
    spd=np.linalg.norm(v,axis=1).mean()/dt/leg*.83
    # phase: game: left thigh forward = max around ph=1.2 ; use foot L-R along z
    d=T(P['LeftFoot']-P['RightFoot'])[:,2]
    pk=[i for i in range(10,len(d)-10) if d[i]==d[max(0,i-20):i+21].max() and d[i]>0]
    out=[];N=16
    X=nz(P['LeftArm']-P['RightArm']);U=P['Neck']-P['Spine'];Z=nz(np.cross(X,U));Y=np.cross(Z,X);C=np.stack([X,Y,Z],1);TC=lambda a:np.einsum('nij,nj->ni',C,a)
    S={}
    for s in('Left','Right'):
        S[s+'u']=TC(nz(P[s+'ForeArm']-P[s+'Arm']));S[s+'f']=TC(nz(P[s+'Hand']-P[s+'ForeArm']))
        S[s+'ub']=T(nz(P[s+'ForeArm']-P[s+'Arm']));S[s+'fb']=T(nz(P[s+'Hand']-P[s+'ForeArm']))
    S['chx']=T(X);S['chy']=T(Y);S['hx']=T(nz(P['LeftUpLeg']-P['RightUpLeg']))
    res={k:[] for k in S}
    for a,b in zip(pk,pk[1:]):
        for k in S:
            t=a+(b-a)*np.arange(N)/N; res[k].append(np.stack([np.interp(t,range(len(d)),S[k][:,i]) for i in range(3)],1))
    return {k:np.mean(v,0) for k,v in res.items()},spd,len(pk)-1,(np.mean(np.diff(pk))*dt if len(pk)>1 else 0)
if __name__=='__main__':
    for f in sys.argv[1:]:
        r,s,n,T=ana(f);print('##',f,'speed %.2f cycles %d period %.2f'%(s,n,T))
        if n<1: continue
        for sd in('Left','Right'):
            for q in('','b'):
                u,g=r[sd+'u'+q],r[sd+'f'+q];sw=np.degrees(np.arctan2(u[:,2],-u[:,1]));ab=np.degrees(np.arcsin(np.clip(u[:,0]*(1 if sd=='Left' else -1),-1,1)));el=np.degrees(np.arccos(np.clip((nz(u)*nz(g)).sum(1),-1,1)))
                print(sd,q or 'c','sw',sw[::2].astype(int),'ab',ab[::2].astype(int),'el',el[::2].astype(int),'fx',np.round(g[::2,0]*(1 if sd=='Left' else -1),2))
        print('chest yaw',np.degrees(np.arctan2(-r['chx'][:,2],r['chx'][:,0]))[::2].astype(int),'hip yaw',np.degrees(np.arctan2(-r['hx'][:,2],r['hx'][:,0]))[::2].astype(int))
