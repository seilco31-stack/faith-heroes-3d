# 풀·꽃·덤불을 원본 그대로 옆에서 찍어 카드 그림(4x2, 칸 512)으로. python3 mkcards.py out.webp
import bpy,sys,os,glob,math,random,numpy as np
from mathutils import Vector,Euler
from PIL import Image
PH=os.path.expanduser('~/g3d/dl/ph/models-nature')
C=[ # path, names, count, spread(m), view width(m), view height
 ('-2/grass_medium_02',['_c','_d','_e'],34,.34,.95),('-2/grass_medium_01',['mid_a','mid_b','tall_a','tall_b','tall_c'],40,.30,.8),
 ('-2/grass_medium_02',['_b','_d','_e'],16,.26,.8),('-2/flower_gazania',['_e_','_f_','_g_','_h_'],7,.2,.72),
 ('-2/flower_empodium',['_a_','_b_','_c_'],9,.18,.7),('-3/othonna_cerarioides',['_c'],1,0,1.5),
 ('-3/othonna_cerarioides',['_a'],1,0,2.05),('-3/othonna_cerarioides',['_b'],1,0,1.85)]
W=Image.new('RGBA',(2048,1024)); only=[int(x) for x in sys.argv[2].split(',')] if len(sys.argv)>2 else range(8)
for ci in only:
    p,names,n,spr,vw=C[ci]; random.seed(ci+3)
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=glob.glob(PH+p+'/1k/*.gltf')[0])
    S=bpy.context.scene; src=[]
    for o in list(bpy.data.objects):
        if o.type=='MESH' and any((q in o.name) if q[-1]=='_' or q[0]!='_' else o.name.endswith(q) for q in names): src.append(o); o.hide_render=True
        else: bpy.data.objects.remove(o)
    for i in range(n):
        o=src[i%len(src)].copy(); S.collection.objects.link(o); o.hide_render=False
        a=random.uniform(0,6.28); r=spr*math.sqrt(random.random()) if n>1 else 0; o.location=(math.cos(a)*r,math.sin(a)*r*.6,0); o.rotation_mode='XYZ'; o.rotation_euler=(0,0,random.uniform(0,6.28))
        if n>1: s=random.uniform(.85,1.35); o.scale=[v*s for v in o.scale]
    if n==1: o.location=(-(sum(v[0] for v in o.bound_box)/8),0,0); o.rotation_euler=(0,0,0)
    S.render.engine='CYCLES'; S.cycles.samples=10; S.render.film_transparent=True; S.render.resolution_x=S.render.resolution_y=512; S.view_settings.view_transform='Standard'; S.cycles.max_bounces=1; S.cycles.transparent_max_bounces=24
    for m in bpy.data.materials:
        nt=m.node_tree; ims=[x for x in nt.nodes if x.type=='TEX_IMAGE' and 'diff' in x.image.name]
        if not ims: continue
        out=[x for x in nt.nodes if x.type=='OUTPUT_MATERIAL'][0]; em=nt.nodes.new('ShaderNodeEmission'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); mx=nt.nodes.new('ShaderNodeMixShader')
        ao=nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.samples=6; ao.inputs['Distance'].default_value=vw*.12; mu=nt.nodes.new('ShaderNodeMixRGB'); mu.blend_type='MULTIPLY'; mu.inputs[0].default_value=.6
        nt.links.new(ims[0].outputs[0],mu.inputs[1]); nt.links.new(ao.outputs[1],mu.inputs[2]); nt.links.new(mu.outputs[0],em.inputs[0])
        sep=nt.nodes.new('ShaderNodeSeparateColor'); sep.mode='HSV'; gt=nt.nodes.new('ShaderNodeMath'); gt.operation='GREATER_THAN'; gt.inputs[1].default_value=.012; nt.links.new(ims[0].outputs[0],sep.inputs[0]); nt.links.new(sep.outputs[2],gt.inputs[0]); nt.links.new(gt.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(em.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],out.inputs[0])
    cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera=cam; cam.data.type='ORTHO'; cam.data.ortho_scale=vw
    cam.location=(0,-6,vw*.5-.01+.0); cam.rotation_euler=(math.pi/2-.0,0,0)
    f=f'/tmp/card{ci}.png'; S.render.filepath=f; bpy.ops.render.render(write_still=True)
    print('@@',ci,p)
