# chain.py snake whale : 등뼈 한 줄로 휘는 짐승 (뼈 이름 c0=머리 … cN=꼬리)
import sys,numpy as np; sys.path.insert(0,'/root/g3d/mk/real'); import norm,rig,tone
for k in sys.argv[1:]:
    v,f,u,m,g=norm.norm(k); hi=v[:,2].max(); ln=v[:,2].max()-v[:,2].min(); N,Ln=(26,1.85) if k=='snake' else (9,15.0); s=Ln/ln; v=v.copy(); v[:,2]-=hi; v*=s
    if k=='snake': v[:,1]-=.045; v[:,1]*=1.0
    else: v+=[0,-1.55,7.0]
    z0=v[:,2].max(); d=Ln/(N-1); t=np.clip((z0-v[:,2])/d,0,N-1-1e-6); i=t.astype(int); a=t-i; a=a*a*(3-2*a); W=np.zeros((len(v),N)); r=np.arange(len(v)); W[r,i]=1-a; W[r,i+1]=a
    B=[['c%d'%j,-1,[0.,0.,float(z0-j*d)]] for j in range(N)]; T=norm.image(k); T=np.clip(T**(.70 if k=='snake' else .80)*(np.array([1.12,1.02,.86]) if k=='snake' else np.array([1.05,1.08,1.1])),0,1); T=tone.fill(T,u,f)
    rig.pack(k,v,f,u,g,W,B,T,norm.pic(k,1) if k=='whale' else None)
