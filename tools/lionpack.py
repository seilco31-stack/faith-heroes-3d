# 줄인 사자에 그림을 다시 입혀 게임 파일로: python3 -I mk/lionpack.py  -> game/models/lion.js
# 머리 살갗은 털 빛으로 물들이고(원본은 털 카드로 덮는 분홍 살갗), 갈기는 불꽃 같은 주황을 가라앉힌다
import json,struct,io,base64,numpy as np
from PIL import Image,ImageFilter
D='/root/g3d/dl/lion/'
def rd(f):
    b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+n]),b[28+n:]
j0,B0=rd(D+'l2.glb'); j,B=rd(D+'lion_s.glb')
def img0(name):
    i=[x for x in j0['images'] if x['name']==name][0]; v=j0['bufferViews'][i['bufferView']]; o=v.get('byteOffset',0); return Image.open(io.BytesIO(B0[o:o+v['byteLength']]))
def webp(im,q=82):
    o=io.BytesIO(); im.save(o,'WEBP',quality=q,method=6); return o.getvalue()
def head(im):
    a=np.asarray(im.convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(np.float32)/255; L=a@[.3,.59,.11]; mx=a.max(2); mn=a.min(2); sat=(mx-mn)/(mx+1e-4)
    tan=np.array([.80,.63,.40]); t=tan*np.clip(L/.60,0,1.28)[...,None]; red=(sat>.42)&(L<.42)&(a[...,0]>a[...,1]*1.5)   # 입 안·혀·코의 붉은 살
    w=np.clip((L-.22)/.18,0,1)*np.where(red,.25,1.)*.88; o=a*(1-w[...,None])+t*w[...,None]; return Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)).resize((768,768),Image.LANCZOS)
def mane(im,sz):
    im=im.convert('RGBA'); a=np.asarray(im).astype(np.float32)/255; rgb=a[...,:3]; L=(rgb@[.3,.59,.11])[...,None]; gold=np.array([.62,.44,.24]); rgb=L+(rgb-L)*.55; rgb=rgb*.75+gold*L*1.5*.25; rgb=rgb+np.array([.150,.092,.050])*(1-np.clip(L/.35,0,1))
    al=Image.fromarray((a[...,3]*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(.8)); al=np.clip(np.asarray(al).astype(np.float32)/255*1.25,0,1)
    # 투명한 자리의 색도 털 빛으로 채워 가장자리가 검게 뜨지 않게
    o=np.dstack([np.clip(rgb,0,1),al]); o=Image.fromarray((o*255).astype(np.uint8)); return o.resize(sz,Image.LANCZOS)
NEW={'male_lion_head_basecolor':webp(head(img0('male_lion_head_basecolor')),84),'male_lion_body_basecolor':webp(img0('male_lion_body_basecolor').convert('RGB').resize((1024,1024),Image.LANCZOS),84),
 'male_lion_mane_atlas_basecolor':webp(mane(img0('male_lion_mane_atlas_basecolor'),(1024,1024)),80),'male_lion_body_fur_atlas':webp(mane(img0('male_lion_body_fur_atlas'),(1024,512)),80),
 'male_lion_eye_basecolor_4k':webp(img0('male_lion_eye_basecolor_4k').convert('RGB').resize((256,128)),85)}
# 그림을 바꿔 끼우며 다시 묶는다
iv={im['bufferView']:im for im in j['images']}; out=[]; off=0
for k,v in enumerate(j['bufferViews']):
    o=v.get('byteOffset',0); d=B[o:o+v['byteLength']]
    if k in iv:
        im=iv[k]
        if im['name'] in NEW: d=NEW[im['name']]; im['mimeType']='image/webp'
        print(im['name'],len(d))
    v['byteOffset']=off; v['byteLength']=len(d); d+=b'\0'*((4-len(d)%4)%4); out.append(d); off+=len(d)
for m in j['materials']:
    m.pop('extensions',None)
    if m.get('alphaMode')=='MASK': m['alphaCutoff']=.3
j.pop('extensionsUsed',None); j['buffers']=[{'byteLength':off}]; j['asset']['copyright']='3D model by Animal Animator (animalanimator.com), attribution required. Reduced for this game.'
t=json.dumps(j,separators=(',',':')).encode(); t+=b' '*((4-len(t)%4)%4); g=b'glTF'+struct.pack('<II',2,28+len(t)+off)+struct.pack('<I',len(t))+b'JSON'+t+struct.pack('<I',off)+b'BIN\0'+b''.join(out)
open(D+'lion_g.glb','wb').write(g); open('/root/g3d/game/models/lion.js','w').write('window.LION_GLB="'+base64.b64encode(g).decode()+'";'); print('glb',len(g))
head(img0('male_lion_head_basecolor')).save('/tmp/lhead.jpg')
