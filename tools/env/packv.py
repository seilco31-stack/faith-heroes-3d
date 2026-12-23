# 주민 glb 6개의 정점 자료를 작은 숫자형으로 줄여 game/models/vill.js 로 묶는다
import json,struct,base64,numpy as np
D={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def q(path):
    b=open(path,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]; out=bytearray(); bv=[]
    def rd(i):
        a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; t=D[a['componentType']]; c=N[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride')
        if st and st!=c*np.dtype(t).itemsize: return np.stack([np.frombuffer(B,t,c,o+k*st) for k in range(a['count'])])
        return np.frombuffer(B,t,a['count']*c,o).reshape(-1,c)
    def put(d,target=None,stride=None):
        while len(out)%4: out.append(0)
        v={'buffer':0,'byteOffset':len(out),'byteLength':len(d)}
        if stride: v['byteStride']=stride
        if target: v['target']=target
        out.extend(d); bv.append(v); return len(bv)-1
    done={}; S={}
    for m in j['meshes']:
        for p in m['primitives']:
            p['attributes'].pop('TANGENT',None); p['attributes'].pop('COLOR_1',None)
            for k,i in p['attributes'].items(): S[i]=k
            S[p['indices']]='IDX'
    if 'animations' in j: del j['animations']
    for s in j['skins']: S[s['inverseBindMatrices']]='IBM'
    A=[]; M={}
    for i,k in S.items():
        a=dict(j['accessors'][i]); x=rd(i).copy(); a.pop('byteOffset',None); a.pop('normalized',None); c=x.shape[1]
        if k=='NORMAL': y=np.zeros((len(x),4),np.int8); y[:,:3]=np.round(x*127); a.update(componentType=5120,normalized=True)
        elif k.startswith('WEIGHTS') and a['componentType']==5126: x=x/np.maximum(x.sum(1,keepdims=True),1e-9); y=np.round(x*255).astype(np.int32); y[np.arange(len(y)),y.argmax(1)]+=255-y.sum(1); y=y.astype(np.uint8); a.update(componentType=5121,normalized=True)
        elif k.startswith('COLOR'):
            x=x.astype(np.float32)/{5126:1,5123:65535,5121:255}[a['componentType']]; y=np.full((len(x),4),255,np.uint8); y[:,:3]=np.round(np.clip(x[:,:3],0,1)*255); a.update(componentType=5121,normalized=True,type='VEC4')
        elif k.startswith('TEXCOORD') and x.min()>=0 and x.max()<=1: y=np.round(x*65535).astype(np.uint16); a.update(componentType=5123,normalized=True)
        else: y=x
        for z in('min','max'):
            if k!='POSITION': a.pop(z,None)
        a['bufferView']=put(y.tobytes(),34963 if k=='IDX' else None if k=='IBM' else 34962,None if k in('IDX','IBM') else y.shape[1]*y.dtype.itemsize); M[i]=len(A); A.append(a)
    for m in j['meshes']:
        for p in m['primitives']: p['attributes']={k:M[i] for k,i in p['attributes'].items()}; p['indices']=M[p['indices']]
    for s in j['skins']: s['inverseBindMatrices']=M[s['inverseBindMatrices']]
    for im in j['images']: v=j['bufferViews'][im['bufferView']]; im['bufferView']=put(B[v['byteOffset']:v['byteOffset']+v['byteLength']])
    while len(out)%4: out.append(0)
    j['accessors']=A; j['bufferViews']=bv; j['buffers']=[{'byteLength':len(out)}]
    for e in('extensionsUsed','extensionsRequired'): j[e]=sorted(set(j.get(e,[]))|{'KHR_mesh_quantization'})
    t=json.dumps(j,separators=(',',':')).encode(); t+=b' '*(-len(t)%4)
    r=struct.pack('<III',0x46546C67,2,28+len(t)+len(out))+struct.pack('<II',len(t),0x4E4F534A)+t+struct.pack('<II',len(out),0x004E4942)+bytes(out); print(path,len(b)//1000,'->',len(r)//1000,{im['name']:bv[im['bufferView']]['byteLength'] for im in j['images']}); return r
W={k:base64.b64encode(q(f'glb/v_{k}.glb')).decode() for k in('manA','manB','old','womA','womB','boy')}
open('../game/models/vill.js','w').write('window.VILL_GLB='+json.dumps(W,separators=(',',':'))+';\nwindow.ANIMAL_GLB='+json.dumps({k:base64.b64encode(open(f'anim/{k}.glb','rb').read()).decode() for k in('donkey','sheep')})+';')
