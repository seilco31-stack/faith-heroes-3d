# norm.py : 내려받은 모델을 게임 좌표(y 위, +z 앞, 왼쪽 +x, 발바닥 y=0, 미터)로 세운다
import numpy as np
from PIL import Image
R='/root/g3d/dl/real/'
X2Z=np.array([[0,0,-1],[0,1,0],[1,0,0.]]); I3=np.eye(3)
# 이름: (파일, 회전, 키(미터: 전체 높이), 버릴 물체)
CFG={'sheep':('sheep',I3,.95,[]),'goat':('goat',I3,1.10,[]),'camel':('camel',X2Z,2.35,[]),'donkey':('donkey16',X2Z,1.62,[]),'horse':('horse4',I3,2.15,[]),'cow':('cow4',I3,1.60,[]),
 'cowthin':('cow4',I3,1.60,[]),
 'hen':('hen5',np.array([[1,0,0],[0,0,1],[0,-1,0.]]),.46,[]),'dove':('dove3',None,.30,[0]),'raven':('raven3',I3,None,[]),'deer':('deer13',I3,1.95,[]),'wolf':('wolf1',X2Z,1.18,[]),'fox':('fox1',np.array([[1,0,0],[0,0,-1],[0,1,0.]]),.62,[]),'whale':('whale1',I3,None,[]),'snake':('snake8',I3,None,[])}
TEXN={'horse':None}
def norm(k):
    n,M,H,drop=CFG[k]
    if k=='wolf':
        z=np.load('/root/g3d/dl/real/wolf_bind.npz'); v,f,u,m,g=z['v'],z['f'],z['u'],z['m'],z['g']
    else:
        z=np.load(R+n+'.npz'); v,f,u,m,g=z['v'].astype(float),z['f'],z['u'],z['m'],z['g']
    keep=~np.isin(m,drop)
    if k=='dove':
        keep&=~(v[f][:,:,1].max(1)<41)
        d=np.array([-.40,0,-.18]); d/=np.linalg.norm(d); M=np.array([np.cross([0,1,0],d),[0,1,0],d])   # 머리 쪽을 +z 로
    if k=='donkey': keep&=~(v[f][:,:,1].min(1)<.0)
    f=f[keep];m=m[keep]; us=np.unique(f); ix=-np.ones(len(v),int); ix[us]=np.arange(len(us)); v,u,g,f=v[us],u[us],g[us],ix[f]; v=v@M.T
    lo,hi=v.min(0),v.max(0); s=(H/(hi[1]-lo[1])) if H else 1
    if k=='raven': s=.62/(hi[2]-lo[2])
    if k=='whale': s=1.
    if k=='snake': s=1.
    v=(v-[ (lo[0]+hi[0])/2, lo[1], 0])*s; v[:,2]-=(v[:,2].min()+v[:,2].max())/2
    return v,f,u,m,g
DOVE=0
def pic(k,i): return np.asarray(Image.open(f'{R}{CFG[k][0]}_{i}.png').convert('RGB')).astype(np.float32)/255
def image(k):
    n=CFG[k][0]; return np.asarray(Image.open(f'{R}{n}_0.png').convert('RGB')).astype(np.float32)/255
