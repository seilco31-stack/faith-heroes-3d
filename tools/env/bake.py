# 재질·하늘을 웹용 webp로 굽고 models/world.js 로 묶기
import os,glob,base64,json,numpy as np
from PIL import Image,ImageEnhance
PH=os.path.expanduser('~/g3d/dl/ph/');os.makedirs('tex',exist_ok=True)
T={'wall':('medieval_blocks_05',1024,.80,1.12),'wall2':('old_stone_wall',1024,.85,1.25),'rubbleW':('stone_wall',1024,.8,1.1),'plaster':('sandstone_cracks',1024,.55,1.05),
 'dirt':('dirt_floor',1024,.62,1.08),'dry':('dry_ground_rocks',1024,.62,1.15),'grass':('forrest_ground_01',1024,.72,1.0),'cobble':('cobblestone_floor_01',1024,.9,1.15),
 'rock':('marble_rock_02',1024,.8,1.0),'cliff':('rock_boulder_dry',1024,.9,1.05),'plank':('brown_planks_09',1024,.9,1.0),'plankD':('brown_planks_03',512,1,1.0),'bark':('bark_brown_01',512,.7,1.0),'cloth':('caban',512,0,1)}
for k,(n,s,sat,br) in T.items():
    d=glob.glob(PH+'*/'+n+'/1k')[0]; f=lambda m:Image.open(glob.glob(f'{d}/{n}_{m}_1k.jpg')[0]).convert('RGB').resize((s,s),Image.LANCZOS)
    a=np.asarray(f('diff')).astype(np.float32); ao=np.asarray(f('arm'))[...,:1].astype(np.float32)/255
    a=np.clip(a*(.35+.65*ao)*br,0,255).astype(np.uint8); im=ImageEnhance.Color(Image.fromarray(a)).enhance(sat)
    im.save(f'tex/{k}_d.webp',quality=78); f('nor_gl').save(f'tex/{k}_n.webp',quality=72)
import bpy
im=bpy.data.images.load(PH+'hdris-pure-skies/kloofendal_48d_partly_cloudy_puresky/kloofendal_48d_partly_cloudy_puresky_2k.hdr')
w,h=im.size; a=np.empty(w*h*4,np.float32); im.pixels.foreach_get(a); a=a.reshape(h,w,4)[::-1,:,:3]
y,x=np.unravel_index(a.sum(-1).argmax(),(h,w)); print('sun u,v',x/w,y/h, 'median',np.median(a[:h//2],axis=(0,1)))
a=a[:int(h*.53)]; e=.62/np.percentile(a,80); b=a*e; b=b/(1+b*.38); b=np.clip(b,0,1); s=np.where(b<.0031308,b*12.92,1.055*b**(1/2.4)-.055)
Image.fromarray((np.clip(s,0,1)*255).astype(np.uint8)).save('tex/sky.webp',quality=88)
Image.fromarray((np.clip(s,0,1)*255).astype(np.uint8)).save('/tmp/sky.jpg')
