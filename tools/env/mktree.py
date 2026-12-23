# 올리브나무: 잎 뭉치를 사진처럼 구워 카드로 심기. python3 mktree.py <out>
import bpy,sys,os,glob,math,numpy as np
from mathutils import Vector
exec(open(os.path.dirname(os.path.abspath(__file__))+'/mkenv.py').read().split('for key in keys:')[0].replace("keys=sys.argv[2:]","keys=[]"))
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=glob.glob(PH+N+'-2/island_tree_01/1k/*.gltf')[0])
o=[o for o in bpy.data.objects if o.type=='MESH'][0]; sel(o)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
P={o.data.materials[0].name.replace('island_tree_01','') or 'trunk':o for o in bpy.data.objects if o.type=='MESH'}
def arr(o):
    a=np.empty(len(o.data.vertices)*3,np.float32); o.data.vertices.foreach_get('co',a); return a.reshape(-1,3)
L=arr(P['_leaves']); rng=np.random.default_rng(5)
S=bpy.context.scene; S.render.engine='CYCLES'; S.cycles.samples=12; S.cycles.device='CPU'; S.render.film_transparent=True
S.render.resolution_x=S.render.resolution_y=512; S.view_settings.view_transform='Standard'; S.cycles.max_bounces=2; S.cycles.transparent_max_bounces=24
for k in ('_leaves','_branches'):
    m=P[k].data.materials[0]; nt=m.node_tree; im=[n for n in nt.nodes if n.type=='TEX_IMAGE' and 'diff' in n.image.name][0]
    out=[n for n in nt.nodes if n.type=='OUTPUT_MATERIAL'][0]; em=nt.nodes.new('ShaderNodeEmission'); tr=nt.nodes.new('ShaderNodeBsdfTransparent'); mx=nt.nodes.new('ShaderNodeMixShader')
    # 안쪽 잎은 어둡게(깊이감)
    ao=nt.nodes.new('ShaderNodeAmbientOcclusion'); ao.samples=6; ao.inputs['Distance'].default_value=.35
    mul=nt.nodes.new('ShaderNodeMixRGB'); mul.blend_type='MULTIPLY'; mul.inputs[0].default_value=.75
    nt.links.new(im.outputs[0],mul.inputs[1]); nt.links.new(ao.outputs[1],mul.inputs[2]); nt.links.new(mul.outputs[0],em.inputs[0])
    nt.links.new(im.outputs[1],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(em.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],out.inputs[0])
P['trunk'].hide_render=True
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); S.collection.objects.link(cam); S.camera=cam; cam.data.type='ORTHO'; R=.62; cam.data.ortho_scale=R*2
atlas=np.zeros((1024,1024,4),np.float32)
# 가장 빽빽한 가장자리 네 곳
c0=L.mean(0); cand=L[rng.integers(0,len(L),600)]; dens=np.array([(np.abs(L[::40]-p).max(1)<R*.6).sum() for p in cand]); order=np.argsort(-dens); chosen=[]
for i in order:
    if all(np.linalg.norm(cand[i]-q)>1.0 for q in chosen): chosen.append(cand[i])
    if len(chosen)==4: break
for i,p in enumerate(chosen):
    d=Vector(p-c0); d.normalize(); cam.location=Vector(p)+d*2; cam.rotation_euler=d.to_track_quat('Z','Y').to_euler(); cam.data.clip_start=2-R*.55; cam.data.clip_end=2+R*.6
    S.render.filepath=f'/tmp/leaf{i}.png'; bpy.ops.render.render(write_still=True)
    im=bpy.data.images.load(f'/tmp/leaf{i}.png'); a=np.array(im.pixels[:],np.float32).reshape(512,512,4)
    yy,xx=np.mgrid[-1:1:512j,-1:1:512j]; r=np.sqrt(xx**2+yy**2)+.09*np.sin(np.arctan2(yy,xx)*7+i*2)+.05*np.sin(np.arctan2(yy,xx)*17+i); a[...,3]*=np.clip((.97-r)/.16,0,1)
    atlas[(i//2)*512:(i//2)*512+512,(i%2)*512:(i%2)*512+512]=a
# 투명한 곳에 잎 색을 채워 가장자리 흰 테 방지
m=atlas[...,3]>.5; atlas[~m,:3]=atlas[m][:,:3].mean(0)
im=bpy.data.images.new('leafatlas',1024,1024,alpha=True); im.pixels.foreach_set(atlas.ravel()); im.filepath_raw='/tmp/leafatlas.png'; im.file_format='PNG'; im.save()
im=bpy.data.images.load('/tmp/leafatlas.png')
trunk=P['trunk']; bpy.data.objects.remove(P['_leaves']); bpy.data.objects.remove(P['_branches']); bpy.data.objects.remove(cam)
def kmeans(k):
    X=L[rng.integers(0,len(L),12000)]; C=X[rng.permutation(len(X))[:k]].copy()
    for _ in range(9):
        a=np.concatenate([((x[:,None]-C[None])**2).sum(-1).argmin(1) for x in np.array_split(X,12)])
        for j in range(k):
            if (a==j).any(): C[j]=X[a==j].mean(0)
    return C
for key,k,sz,tt,ts in (('tree',300,.62,2600,512),('treeFar',85,1.02,420,256)):
    C=kmeans(k); V=[];F=[];UV=[];NN=[]
    for j,c in enumerate(C):
        d=Vector(c-c0); d.z=d.z*1.3+.25; d.normalize()
        n=(d+Vector(rng.normal(0,.55,3))).normalized(); u=n.cross(Vector((0,0,1))).normalized(); v=n.cross(u); an=rng.uniform(0,6.28); u,v=u*math.cos(an)+v*math.sin(an),v*math.cos(an)-u*math.sin(an)
        s=sz*rng.uniform(.8,1.2); q=j%4; b=len(V); x0,y0=(q%2)*.5,(q//2)*.5
        for (sx,sy) in ((-1,-1),(1,-1),(1,1),(-1,1)):
            V.append(Vector(c)+u*sx*s+v*sy*s); UV.append((x0+(sx*.5+.5)*.5,y0+(sy*.5+.5)*.5)); NN.append((d*1.0+(u*sx+v*sy)*.35+Vector((0,0,.25))).normalized())
        F.append((b,b+1,b+2,b+3))
    me=bpy.data.meshes.new('leaves'); me.from_pydata(V,[],F); uv=me.uv_layers.new(name='UVMap')
    for l in me.loops: uv.data[l.index].uv=UV[l.vertex_index]
    for p in me.polygons: p.use_smooth=True
    me.normals_split_custom_set_from_vertices(NN)
    m=bpy.data.materials.new('leaves'); m.use_nodes=True; nt=m.node_tree; b=[n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'][0]; t=nt.nodes.new('ShaderNodeTexImage'); t.image=im
    nt.links.new(t.outputs[0],b.inputs['Base Color']); nt.links.new(t.outputs[1],b.inputs['Alpha']); b.inputs['Roughness'].default_value=.9; me.materials.append(m)
    lo=bpy.data.objects.new('leaves',me); S.collection.objects.link(lo)
    tk=trunk.copy(); tk.data=trunk.data.copy(); S.collection.objects.link(tk); tk.hide_render=False; dec(tk,tt)
    for p in tk.data.polygons: p.use_smooth=True
    for nd in list(tk.data.materials[0].node_tree.nodes):
        if nd.type=='TEX_IMAGE' and '_arm' in nd.image.name: tk.data.materials[0].node_tree.nodes.remove(nd)
    for i2 in bpy.data.images:
        if i2.size[0]>512 and 'atlas' not in i2.name: i2.scale(512,512)
    bpy.ops.object.select_all(action='DESELECT'); lo.select_set(True); tk.select_set(True)
    if key=='treeFar': im.scale(512,512); 
    f=f'{OUT}/{key}.glb'; bpy.ops.export_scene.gltf(filepath=f,use_selection=True,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_animations=False)
    print('@@',key,tris(tk),tris(lo),os.path.getsize(f)//1000); bpy.data.objects.remove(lo); bpy.data.objects.remove(tk)
