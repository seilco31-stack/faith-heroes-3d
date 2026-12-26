"""gait_full.py : CMU 동작 기록(bvh)에서 걷기·달리기 한 바퀴의 온몸 각도를 뽑아 푸리에 계수로 만든다 (골반, 허리, 머리, 허벅지, 무릎, 발목, 발 끝, 뜨는 높이).
좌우를 뒤집어 합치므로 두 발이 똑같이 고르다. 위상 p=π/2 가 앞발이 가장 앞에 나간 때."""
import sys,json,numpy as np; sys.path.insert(0,'/root/repo3d/tools'); import gait_mocap as G
nz=G.nz; N=32
def frames(f):
    P,dt=G.load(f); h=P['Hips']; v=np.gradient(h,axis=0); v[:,1]=0; n=len(h); w=min(20,n//6)
    v=np.stack([np.convolve(np.pad(v[:,i],w,'edge'),np.ones(2*w+1)/(2*w+1),'valid') for i in range(3)],1)
    leg=np.linalg.norm(P['LeftUpLeg'][0]-P['LeftLeg'][0])+np.linalg.norm(P['LeftFoot'][0]-P['LeftLeg'][0]); spd=np.median(np.linalg.norm(v,axis=1))/dt/leg*.83
    fz=nz(v); up=np.tile([0,1.,0],(n,1)); B=np.stack([np.cross(up,fz),up,fz],1); W=lambda a:np.einsum('nij,nj->ni',B,a)
    q={}; hx=W(nz(P['LeftUpLeg']-P['RightUpLeg'])); q['hy']=np.arctan2(-hx[:,2],hx[:,0]); q['hr']=np.arcsin(hx[:,1])
    cx=W(nz(P['LeftArm']-P['RightArm'])); q['cy']=np.arctan2(-cx[:,2],cx[:,0]); q['cr']=np.arcsin(cx[:,1])
    t=W(nz(P['Neck']-P['Spine'])); q['tp']=np.arctan2(t[:,2],t[:,1]); hd=W(nz(P['Head_e'] if 'Head_e' in P else P['Head']-P['Neck'])); 
    y=np.stack([hx, nz(up-hx*hx[:,1:2]), np.cross(hx,nz(up-hx*hx[:,1:2]))],1); H=lambda a:np.einsum('nij,nj->ni',y,W(a))
    L={}
    for s,k in(('Left',1),('Right',-1)):
        a=H(nz(P[s+'Leg']-P[s+'UpLeg'])); b=H(nz(P[s+'Foot']-P[s+'Leg'])); ft=W(nz(P[s+'ToeBase']-P[s+'Foot'])); te=W(nz(P[s+'ToeBase_e']-P[s+'ToeBase'])) if s+'ToeBase_e' in P else ft
        F=np.arctan2(a[:,2],-a[:,1]); sh=np.arctan2(b[:,2],-b[:,1]); L[s]=dict(F=F,K=F-sh,ab=np.arcsin(np.clip(a[:,0]*k,-1,1)),ft=np.arctan2(-ft[:,1],ft[:,2]),toe=np.arctan2(-te[:,1],te[:,2]),y=np.minimum(P[s+'Foot'][:,1],P[s+'ToeBase'][:,1]+.0)/leg,sh=b[:,0]*k)
    d=W(P['LeftFoot']-P['RightFoot'])[:,2]/leg; q['bob']=h[:,1]/leg; q['lat']=np.einsum('ni,ni->n',h,B[:,0])/leg
    return q,L,d,dt,spd,n
def steps(f):
    q,L,d,dt,spd,n=frames(f); ad=np.abs(d); w=int(.18/dt); pk=[i for i in range(3,n-3) if ad[i]==ad[max(0,i-w):i+w+1].max() and ad[i]>.45]; out=[]
    for a,b in zip(pk,pk[1:]):
        if d[a]*d[b]>=0: continue
        k=1 if d[a]>0 else -1; t=a+(b-a)*np.arange(N//2)/(N//2); I=lambda x:np.interp(t,range(n),x)
        lead,tr=(L['Left'],L['Right']) if k>0 else (L['Right'],L['Left']); leg={}
        for c in lead: leg[c]=np.roll(np.r_[I(lead[c]),I(tr[c])],N//4)
        g={}
        for c in('hy','hr','cy','cr','lat'):
            x=I(q[c])*k; 
            if c=='lat': x=x-np.linspace(x[0],-0+x[-1],len(x))*0-x.mean()
            g[c]=np.roll(np.r_[x,-x],N//4)
        for c in('tp','bob'): x=I(q[c]); g[c]=np.roll(np.r_[x,x],N//4)
        out.append((leg,g,2*(b-a)*dt))
    return out,spd
def fit(x,H=5):
    c=np.fft.rfft(x)/len(x); return [round(float(c[0].real),4)]+[round(float(v),4) for h in range(1,H+1) for v in(2*c[h].real,-2*c[h].imag)]
def ev(c): p=np.arange(N)*2*np.pi/N; return c[0]+sum(c[2*h-1]*np.cos(h*p)+c[2*h]*np.sin(h*p) for h in range(1,(len(c)+1)//2))
if __name__=='__main__':
    R={}
    for nm,fs in(('walk',['07_01','08_01','35_01','02_01']),('run',['09_01','16_35','35_17','02_03'])):
        S=[]
        for f in fs:
            o,spd=steps('/tmp/cmu/'+f+'.bvh'); print(nm,f,'%.2f m/s'%spd,'걸음',len(o),['%.2f'%x[2] for x in o]); 
            if o: S.append(({k:np.mean([x[0][k] for x in o],0) for k in o[0][0]},{k:np.mean([x[1][k] for x in o],0) for k in o[0][1]}))
            for x in S[-1:]:
                dg=lambda a:np.degrees(a)[::4].astype(int).tolist(); print('  F',dg(x[0]['F']),'K',dg(x[0]['K']),'ft',dg(x[0]['ft']),'ab',dg(x[0]['ab'])); print('  hy',dg(x[1]['hy']),'hr',dg(x[1]['hr']),'cy',dg(x[1]['cy']),'tp',dg(x[1]['tp']),'bob',np.round(x[1]['bob'][::4],3))
        R[nm]=S
    def mix(nm,ws):
        S=R[nm]; o={}; 
        for i,ks in((0,('F','K','ab','ft')),(1,('hy','hr','cy','cr','tp','bob','lat'))):
            for k in ks: o[k]=sum(w*(s[i][k]-(s[i][k].mean() if k in('lat',) else 0)) for w,s in zip(ws,S))/sum(ws)
        o['ft']=o['ft']-np.median(np.sort(o['ft'])[4:10]) if 0 else o['ft']-np.radians(16); o['K']=o['K']-max(0,o['K'].min()-np.radians(3)); return o
    W=mix('walk',[1.7,.6,.3,.2]); U=mix('run',[1.4,1,.6,0]); out={}
    for n,o in(('W',W),('R',U)):
        out[n]={k:fit(v,5 if k in('F','K','ft') else 3) for k,v in o.items()}
        for k in o: print(n,k,np.degrees(ev(out[n][k]))[::2].astype(int).tolist() if k not in('bob','lat') else np.round(ev(out[n][k])[::2],3).tolist())
    json.dump(out,open('gaitdata/gait.json','w'),separators=(',',':')); print(len(json.dumps(out)))
