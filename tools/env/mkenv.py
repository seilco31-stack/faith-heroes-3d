# Poly Haven(CC0) 모델을 웹용으로 가볍게: python3 mkenv.py <out dir> <key...>
import bpy,bmesh,sys,glob,os,random,math,numpy as np
from mathutils import Matrix,Vector
PH=os.path.expanduser('~/g3d/dl/ph/'); OUT=sys.argv[1]; keys=sys.argv[2:]
N='models-nature'
# key: path, pick(objects), target tris per object, texture size, options
J={
 'tree':dict(p=N+'-2/island_tree_01',tex=512,tree=(3000,4600)),
 'treeFar':dict(p=N+'-2/island_tree_01',tex=256,tree=(700,1300)),
 'grass':dict(p=N+'-2/grass_medium_02',pick=['_c','_d','_e'],t=150,tex=512,cards=1),
 'grassG':dict(p=N+'-2/grass_medium_01',pick=['tall_a','tall_b','mid_b'],t=110,tex=512,cards=1),
 'flower':dict(p=N+'-2/flower_gazania',pick=['_c_','_d_'],t=420,tex=512,cards=1),
 'flower2':dict(p=N+'-2/flower_empodium',pick=['_d_','_a_'],t=240,tex=512,cards=1),
 'rockA':dict(p=N+'-3/moon_rock_02',t=700,tex=512,norm=1),'rockB':dict(p=N+'-3/moon_rock_03',t=700,tex=512,norm=1),'rockC':dict(p=N+'-3/moon_rock_04',t=700,tex=512,norm=1),
 'rubble':dict(p=N+'-5/sand_rocks_small_01',t=3500,tex=1024),
 'bush':dict(p=N+'-3/othonna_cerarioides',pick=['_d','_e'],t=1500,tex=512,cards=1),
 'shrub':dict(p=N+'-5/shrub_02',pick=['_b','_d'],t=1500,tex=512,cards=1),
 'bun':dict(p='models-food-and-kitchen/hamburger_buns',pick=['_01'],t=260,tex=256),
 'pome':dict(p='models-food-and-kitchen/food_pomegranate_01',t=360,tex=256),
 'apple':dict(p='models-food-and-kitchen/food_apple_01',t=260,tex=256),
 'onion':dict(p='models-food-and-kitchen/yellow_onion',t=260,tex=256),
 'bowl':dict(p='models-food-and-kitchen/wooden_bowl_01',t=500,tex=256),
 'pot':dict(p='models-food-and-kitchen/ceramic_pot',t=900,tex=512),
 'brass':dict(p='models-food-and-kitchen/brass_pot_02',t=700,tex=256),
 'basket':dict(p='models-containers-and-storage/wicker_basket_01',t=1800,tex=512),
 'basket2':dict(p='models-containers-and-storage/wicker_basket_02',pick=['base'],t=1800,tex=512),
 'bucket':dict(p='models-containers-and-storage/wooden_bucket_01',t=1500,tex=512),
 'tub':dict(p='models-containers-and-storage/wooden_bucket_02',t=1500,tex=512),
 'chest':dict(p='models-containers-and-storage/treasure_chest',t=4000,tex=512),
 'vase':dict(p='models-decor-and-art/ceramic_vase_02',t=900,tex=512),'vase2':dict(p='models-decor-and-art/ceramic_vase_04',t=900,tex=512),
 'stool':dict(p='models-furniture/wooden_stool_02',t=700,tex=512),'table':dict(p='models-furniture/wooden_table_02',t=300,tex=512),
 'firepit':dict(p='models-architecture/stone_fire_pit',t=1500,tex=512),
}
def sel(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
def tris(o): return sum(len(p.vertices)-2 for p in o.data.polygons)
def dec(o,t):
    n=tris(o)
    if n<=t: return
    sel(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.object.mode_set(mode='OBJECT')
    m=o.modifiers.new('d','DECIMATE'); m.ratio=t/n; bpy.ops.object.modifier_apply(modifier='d')
def islands(me):
    nv=len(me.vertices); par=np.arange(nv)
    e=np.empty(len(me.edges)*2,int); me.edges.foreach_get('vertices',e); e=e.reshape(-1,2)
    while True:
        a=par[e[:,0]]; b=par[e[:,1]]; lo=np.minimum(a,b); q=par.copy(); np.minimum.at(q,a,lo); np.minimum.at(q,b,lo); q=q[q]
        if (q==par).all(): break
        par=q
    while True:
        q=par[par]
        if (q==par).all(): return par
        par=q
def thin(o,t,seed=1,grow=.5):
    """잎 조각(떨어진 섬)을 골라 남기고 그만큼 키움"""
    me=o.data; lab=islands(me); n=tris(o)
    if n<=t: return
    ls=np.array([p.vertices[0] for p in me.polygons]); pl=lab[ls]
    ids,cnt=np.unique(pl,return_counts=True); rng=np.random.default_rng(seed)
    order=rng.permutation(len(ids)); w=cnt[order]*(n/len(me.polygons)); keep=ids[order[np.cumsum(w)<=t]]
    if len(keep)<3: return dec(o,t)
    f=(len(ids)/len(keep))**grow
    kv=np.isin(lab,keep); co=np.empty(len(me.vertices)*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    c=np.zeros_like(co); num=np.bincount(lab,minlength=len(co))
    for k in range(3): c[:,k]=np.bincount(lab,co[:,k],minlength=len(co))[lab]/num[lab]
    f=min(f,2.6); co=c+(co-c)*f
    me.vertices.foreach_set('co',co.ravel())
    bm=bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm,geom=[v for v in bm.verts if not kv[v.index]],context='VERTS'); bm.to_mesh(me); bm.free()
    print('   islands',len(ids),'->',len(keep),'x%.2f'%f)
for key in keys:
    j=J[key]; bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=glob.glob(PH+j['p']+'/1k/*.gltf')[0])
    obs=[o for o in bpy.data.objects if o.type=='MESH']
    if 'pick' in j:
        for o in obs[:]:
            if not any((q in o.name if q[-1]=='_' or q[0]!='_' else o.name.endswith(q)) for q in j['pick']): obs.remove(o); bpy.data.objects.remove(o)
    for o in list(bpy.data.objects):
        if o.type!='MESH': bpy.data.objects.remove(o)
    if j.get('tree'):
        o=obs[0]; sel(o); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.separate(type='MATERIAL'); bpy.ops.object.mode_set(mode='OBJECT')
        obs=[o for o in bpy.data.objects if o.type=='MESH']
        for o in obs:
            print('  ',o.data.materials[0].name,tris(o))
            if o.data.materials[0].name.endswith('leaves'): thin(o,j['tree'][1],3,.42)
            elif 'branch' in o.data.materials[0].name: thin(o,j['tree'][1]//6,4,.2)
            else: dec(o,j['tree'][0])
    else:
        for o in obs:
            if j.get('cards'): thin(o,j['t'],2,.35)
            else: dec(o,j['t']//(len(obs) if 'pick' not in j else 1))
    if 'pick' not in j and not j.get('tree') and len(obs)>1:
        sel(obs[0]); [o.select_set(True) for o in obs]; bpy.ops.object.join(); obs=[bpy.context.view_layer.objects.active]
    for i,o in enumerate(obs):
        sel(o); o.location.x=o.location.y=0
        bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
        if j.get('norm'):
            s=1/max(o.dimensions); o.data.transform(Matrix.Scale(s,4)); 
        for p in o.data.polygons: p.use_smooth=True
    for m in bpy.data.materials:
        if not m.use_nodes: continue
        for nd in list(m.node_tree.nodes):
            if nd.type=='TEX_IMAGE' and '_arm' in nd.image.name: m.node_tree.nodes.remove(nd)
        b=[n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED']
        if b: b[0].inputs['Roughness'].default_value=.45 if key=='brass' else .9; b[0].inputs['Metallic'].default_value=.6 if key=='brass' else 0
    for im in bpy.data.images:
        if im.size[0]>j['tex']: im.scale(j['tex'],int(im.size[1]*j['tex']/im.size[0]))
    bpy.ops.object.select_all(action='SELECT')
    f=f'{OUT}/{key}.glb'
    bpy.ops.export_scene.gltf(filepath=f,export_format='GLB',export_image_format='WEBP',export_image_quality=80,export_animations=False)
    print('@@',key,[(o.name[-14:],tris(o),[round(v,2) for v in o.dimensions]) for o in bpy.data.objects if o.type=='MESH'],os.path.getsize(f)//1000,'KB')
