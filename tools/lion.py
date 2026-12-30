# 사자(Animal Animator, 출처 표시 필요)를 게임에 맞게 가볍게: python3 mk/lion.py  -> dl/lion/lion_s.glb
import bpy,bmesh,sys,random,os
SRC='/root/g3d/dl/lion/l2.glb'; OUT='/root/g3d/dl/lion/lion_s.glb'
BODY=float(os.environ.get('BODY','.085')); MANE=float(os.environ.get('MANE','.2')); FUR=float(os.environ.get('FUR','.14'))
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=SRC)
random.seed(4)
for o in list(bpy.data.objects):
    if o.type!='MESH': continue
    n=o.name; bpy.context.view_layer.objects.active=o; print(n,len(o.data.polygons),[m.name for m in o.data.materials])
    if 'fur_cards' in n:
        bpy.data.objects.remove(o,do_unlink=True); continue
    if 'cards' in n:
        keep=MANE if 'mane' in n else FUR; bm=bmesh.new(); bm.from_mesh(o.data); bm.verts.ensure_lookup_table(); seen=set(); kill=[]
        for v in bm.verts:
            if v.index in seen: continue
            st=[v]; comp=[]; seen.add(v.index)
            while st:
                a=st.pop(); comp.append(a)
                for e in a.link_edges:
                    b=e.other_vert(a)
                    if b.index not in seen: seen.add(b.index); st.append(b)
            if random.random()>keep: kill+=comp
            else:
                # 남긴 다발은 넓혀서 성긴 자리를 메운다
                c=sum((q.co for q in comp),comp[0].co*0)/len(comp); k=1.4 if 'mane' in n else 1.6
                for q in comp: q.co=c+(q.co-c)*k
        bmesh.ops.delete(bm,geom=kill,context='VERTS'); bm.to_mesh(o.data); bm.free()
    elif n=='male_lion':
        while len(o.data.uv_layers)>1: o.data.uv_layers.remove(o.data.uv_layers[-1])
        m=o.modifiers.new('d','DECIMATE'); m.ratio=BODY; bpy.ops.object.modifier_apply(modifier='d')
    elif 'eye' in n:
        m=o.modifiers.new('d','DECIMATE'); m.ratio=.12; bpy.ops.object.modifier_apply(modifier='d')
    elif 'claws' in n or 'tongue' in n:
        m=o.modifiers.new('d','DECIMATE'); m.ratio=.15; bpy.ops.object.modifier_apply(modifier='d')
    print('  ->',len(o.data.polygons))
SZ={'body_basecolor':1024,'head_basecolor':512,'mane_atlas_basecolor':768,'fur_atlas':512,'eye':128,'tongue_basecolor':128,'claw_basecolor':64}
for im in bpy.data.images:
    s=[v for k,v in SZ.items() if k in im.name]; print(im.name,im.size[:])
    if s and im.size[0]>s[0]: im.scale(s[0],s[0]*im.size[1]//im.size[0])
for mt in bpy.data.materials:
    if not mt.node_tree: continue
    nt=mt.node_tree
    for nd in list(nt.nodes):
        if nd.type=='NORMAL_MAP': nt.nodes.remove(nd)
    b=[x for x in nt.nodes if x.type=='BSDF_PRINCIPLED']
    if b:
        for inp in ('Roughness','Metallic','Specular IOR Level','Coat Weight','Sheen Weight'):
            if inp in b[0].inputs:
                for l in list(b[0].inputs[inp].links): nt.links.remove(l)
        b[0].inputs['Roughness'].default_value=.85
        if 'Coat Weight' in b[0].inputs: b[0].inputs['Coat Weight'].default_value=0
        if 'Sheen Weight' in b[0].inputs: b[0].inputs['Sheen Weight'].default_value=0
    for nd in list(nt.nodes):
        if nd.type=='TEX_IMAGE' and not any(o.links for o in nd.outputs): nt.nodes.remove(nd)
for a in list(bpy.data.actions):
    if not any(k in a.name for k in ('Walk','Idle','Roar','Run')): bpy.data.actions.remove(a)
print([a.name for a in bpy.data.actions])
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='AUTO',export_jpeg_quality=82,export_animations=True,export_animation_mode='ACTIONS',export_force_sampling=True,export_optimize_animation_size=True,export_yup=True,export_skins=True,export_morph=False,export_tangents=False)
print('크기',os.path.getsize(OUT))
