"""Compose a MakeHuman (CC0) character from the humanforge data pack with numpy."""
import gzip,json,struct,numpy as np
R='/root/g3d/dl/hfrepo/assets/human/'
M=json.load(open(R+'manifest.json')); N=M['vertexCount']; S=M['shapes']
B=np.frombuffer(gzip.open(R+S['file']).read(),np.uint8)
def un16(at,n,signed=False):
    v=B[at:at+n].astype(np.int64)|(B[at+n:at+2*n].astype(np.int64)<<8)
    v=np.cumsum(v)&0xffff
    return np.where(v>32767,v-65536,v) if signed else v
def un8(at,n):
    v=np.cumsum(B[at:at+n].astype(np.int64))&0xff
    return np.where(v>127,v-256,v)
BASE=np.stack([S['baseMin'][k]+un16(S['baseOffset']+k*N*2,N)*S['baseScale'][k] for k in range(3)],1)
MO={m['name']:m for m in S['morphs']}
def morph(P,name,w):
    m=MO[name]; n=m['count']; idx=un16(m['offset'],n); at=m['offset']+2*n
    for k in range(3):
        d=un8(at,n) if m['bits']==8 else un16(at,n,True)
        at+=n*(1 if m['bits']==8 else 2); P[idx,k]+=d*m['scale']*w
def shape(macro,detail):
    P=BASE.copy()
    for k,w in list(macro.items())+list(detail.items()):
        if abs(w)>1e-4: morph(P,k,w)
    P[:,1]-=P[M['groundVerts'],1].mean()
    return P
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def glb(f):
    b=gzip.open(R+f).read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); off=28+n
    def acc(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=CT[a['componentType']]; c=NC[a['type']]
        st=v.get('byteStride') or np.dtype(t).itemsize*c; o=off+v.get('byteOffset',0)+a.get('byteOffset',0)
        raw=np.lib.stride_tricks.as_strided(np.frombuffer(b,np.uint8,offset=o)[:],(a['count'],np.dtype(t).itemsize*c),(st,1)).copy()
        x=np.frombuffer(raw.tobytes(),t).reshape(-1,c)
        return x/float(np.iinfo(t).max) if a.get('normalized') else x
    p=j['meshes'][0]['primitives'][0]; d={k:acc(v) for k,v in p['attributes'].items()}
    d['F']=acc(p['indices']).reshape(-1,3).astype(np.int64)
    m=j['materials'][0] if j.get('materials') else {}
    return d
def proxy(P,kind,id):
    m=next(p for p in M['proxies'] if p['kind']==kind and p['id']==id); d=glb(m['file'])
    r=d['_REFS'].astype(int)[:,:3]; w=d['_REFW'][:,:3]
    s=np.array([abs(P[a,k]-P[b,k])/q for k,(a,b,q) in enumerate(m['scale'])])
    d['P']=(P[r]*w[:,:,None]).sum(1)+d['_OFFS'][:,:3]*s; d['J']=d['_JOINTS'].astype(int); d['W']=d['_WEIGHTS'].astype(float); d['UV']=d['TEXCOORD_0']; d['m']=m
    return d
def body():
    d=glb(M['body']['file']); d['J']=d['JOINTS_0'].astype(int); d['W']=d['WEIGHTS_0'].astype(float); d['UV']=d['TEXCOORD_0']; d['mh']=d['_MH'].astype(int)[:,0]
    return d
def bones(P): return [(b['name'],b['parent'],P[b['head']].mean(0),P[b['tail']].mean(0)) for b in M['bones']]
