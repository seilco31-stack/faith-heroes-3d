"""zoo.py : 노아·아담 장면에 나오는 사슴·암사슴·여우(Quaternius, CC0)에서 걷기와 서기 동작만 남겨 game/models/zoo.js 로 묶는다"""
import json,struct,base64,sys
SRC='/root/g3d/dl/zoo/'; CS={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def slim(f,keep):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+n]); B=b[28+n:]
    j['animations']=[a for a in j['animations'] if a['name'] in keep]; assert len(j['animations'])==len(keep),[a['name'] for a in j['animations']]
    A=j['accessors']; V=j['bufferViews']; out=bytearray(); nv=[]; na=[]; m={}
    def acc(i):
        if i in m: return m[i]
        a=dict(A[i]); v=V[a['bufferView']]; s=CS[a['componentType']]*NC[a['type']]; st=v.get('byteStride',s); o=v.get('byteOffset',0)+a.get('byteOffset',0); d=b''.join(B[o+k*st:o+k*st+s] for k in range(a['count']))
        while len(out)%4: out.append(0)
        pad=(4-s%4)%4 if v.get('target')==34962 else 0
        if pad: d=b''.join(d[k*s:k*s+s]+b'\0'*pad for k in range(a['count']))
        q={'buffer':0,'byteOffset':len(out),'byteLength':len(d)}
        if v.get('target'): q['target']=v['target']
        if pad: q['byteStride']=s+pad
        out.extend(d); nv.append(q); a['bufferView']=len(nv)-1; a.pop('byteOffset',None); na.append(a); m[i]=len(na)-1; return m[i]
    for me in j['meshes']:
        for p in me['primitives']:
            p['attributes']={k:acc(i) for k,i in p['attributes'].items() if not k.startswith('TEXCOORD')}
            if 'indices' in p: p['indices']=acc(p['indices'])
    for s in j.get('skins',[]):
        if 'inverseBindMatrices' in s: s['inverseBindMatrices']=acc(s['inverseBindMatrices'])
    for a in j['animations']:
        for s in a['samplers']: s['input']=acc(s['input']); s['output']=acc(s['output'])
    j['accessors']=na; j['bufferViews']=nv; j['buffers']=[{'byteLength':len(out)}]
    t=json.dumps(j,separators=(',',':')).encode(); t+=b' '*(-len(t)%4); out+=b'\0'*(-len(out)%4)
    return struct.pack('<4sIIII',b'glTF',2,20+len(t)+8+len(out),len(t),0x4E4F534A)+t+struct.pack('<II',len(out),0x004E4942)+bytes(out), [ (x.get('name'),x['pbrMetallicRoughness'].get('baseColorFactor')) for x in j['materials']]
O={}
for k in ('stag','deer','fox'):
    d,mt=slim(SRC+k+'.glb',['Walk','Idle']); O[k]=base64.b64encode(d).decode(); print(k,len(d),mt)
open('/root/g3d/game/models/zoo.js','w').write('/* Quaternius(quaternius.com), CC0 1.0 */\nwindow.ZOO_GLB='+json.dumps(O)+';')
