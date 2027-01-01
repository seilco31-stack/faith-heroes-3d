# h_daniel.js 에 나이 든 다니엘의 수염(바울 모델의 수염)을 숨겨서 덧붙인다. packh.py 로 다니엘을 다시 묶은 뒤에 한 번 돌릴 것
import json,struct,base64
def load(id):
    s=open(f'../game/models/h_{id}.js').read(); b=base64.b64decode(s[s.index('"')+1:s.rindex('"')]); n=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+n]),bytearray(b[28+n:])
j,b=load('daniel'); q,d=load('paul'); assert not any(m['name']=='beardold' for m in j['materials'])
mi=[i for i,m in enumerate(q['meshes']) if any(q['materials'][p['material']]['name']=='beard' for p in m['primitives'])][0]
P=[p for p in q['meshes'][mi]['primitives'] if q['materials'][p['material']]['name']=='beard'][0]
SZ={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def copy(ai,dy=0):
    a=dict(q['accessors'][ai]); v=q['bufferViews'][a['bufferView']]; es=SZ[a['componentType']]*NC[a['type']]; st=v.get('byteStride',es); o=v.get('byteOffset',0)+a.get('byteOffset',0); raw=bytearray(b''.join(bytes(d[o+i*st:o+i*st+es])+b'\0'*((-es)%4 if 'target' not in v or v.get('target')!=34963 else 0) for i in range(a['count'])))
    if dy:
        for i in range(a['count']): y=struct.unpack_from('<f',raw,i*12+4)[0]; struct.pack_into('<f',raw,i*12+4,y+dy)
        a['min']=[a['min'][0],a['min'][1]+dy,a['min'][2]]; a['max']=[a['max'][0],a['max'][1]+dy,a['max'][2]]
    while len(b)%4: b.append(0)
    nv={'buffer':0,'byteOffset':len(b),'byteLength':len(raw)}
    if v.get('target'): nv['target']=v['target']
    if v.get('target')!=34963: nv['byteStride']=es+(-es)%4
    b.extend(raw); j['bufferViews'].append(nv); a.pop('byteOffset',None); a['bufferView']=len(j['bufferViews'])-1; j['accessors'].append(a); return len(j['accessors'])-1
at={k:copy(v,-.012 if k=='POSITION' else 0) for k,v in P['attributes'].items()}
if at['POSITION'] is None: raise SystemExit
pr={'attributes':at,'material':len(j['materials'])}
if 'indices' in P: pr['indices']=copy(P['indices'])
j['materials'].append({'name':'beardold','doubleSided':True,'pbrMetallicRoughness':{'baseColorFactor':[.6,.57,.5,1],'metallicFactor':0,'roughnessFactor':.8}})
j['meshes'].append({'name':'beardold','primitives':[pr]})
src=[i for i,n in enumerate(j['nodes']) if 'skin' in n and 'mesh' in n][0]; qn=[n for n in q['nodes'] if n.get('mesh')==mi][0]
nd={k:v for k,v in qn.items() if k not in('mesh','children')}; nd.update(name='beardold',mesh=len(j['meshes'])-1,skin=j['nodes'][src]['skin']); j['nodes'].append(nd); ni=len(j['nodes'])-1
par=[n for n in j['nodes'] if src in n.get('children',[])]
(par[0]['children'] if par else j['scenes'][0]['nodes']).append(ni)
while len(b)%4: b.append(0)
j['buffers'][0]['byteLength']=len(b); t=json.dumps(j,separators=(',',':'),ensure_ascii=False).encode(); t+=b' '*(-len(t)%4)
g=struct.pack('<III',0x46546C67,2,28+len(t)+len(b))+struct.pack('<II',len(t),0x4E4F534A)+t+struct.pack('<II',len(b),0x004E4942)+bytes(b)
open('../game/models/h_daniel.js','w').write('window.HERO_GLB="'+base64.b64encode(g).decode()+'";'); print('수염 덧붙임',len(g))
