import bpy,bmesh,numpy as np,sys,math,time
sys.path.insert(0,'/root/g3d/mk'); import hf
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
T0=time.time()
def log(*a): print('%.0fs'%(time.time()-T0),*a,flush=True)
import os
import json
KEY=sys.argv[2]; YM={'macro/sexM':1,'macro/ageYoungM':1,'macro/caucasianM':.6,'macro/africanM':.25,'macro/asianM':.15}; OM={**YM,'macro/ageYoungM':0,'macro/ageOldM':1}; F_=lambda d:{k[:-1]+'F':v for k,v in d.items()}
CF={
 'manA':dict(M={**YM,'macro/muscleUpM':.35,'macro/heightUpM':.05},D={'head/head-square':.25,'nose/nose-hump-incr':.25},skin='young_caucasian_male2',tint=(.86,.75,.66),hair='short02',hc=(.085,.055,.04),beard=(230,.022,.036),hem=.40,sl=1.55),
 'manB':dict(M={**YM,'macro/ageYoungM':.55,'macro/ageOldM':.25,'macro/weightUpM':.35,'macro/muscleUpM':.2},D={'head/head-round':.3,'nose/nose-hump-incr':.4,'nose/nose-scale-horiz-incr':.2},skin='middleage_caucasian_male',tint=(.88,.77,.68),hair='short03',hc=(.10,.07,.05),beard=(260,.035,.06),hem=.22,sl=1.7,mantle=1),
 'old':dict(M={**OM,'macro/weightDownM':.2,'macro/heightDownM':.12},D={'nose/nose-hump-incr':.4},skin='old_caucasian_male',tint=(.92,.82,.74),hair='short04',hc=(.80,.77,.72),beard=(300,.06,.105),hem=.16,sl=1.7,mantle=1),
 'womA':dict(M=F_({**YM,'macro/cupDownM':.2}),D={'head/head-oval':.4,'eyes/l-eye-scale-incr':.25,'eyes/r-eye-scale-incr':.25},skin='young_caucasian_female2',tint=(.92,.82,.73),hair='bob02',hc=(.12,.075,.05),hem=.10,sl=1.7,fem=1),
 'womB':dict(M=F_({**OM,'macro/weightUpM':.35,'macro/heightDownM':.15,'macro/cupDownM':.0}),D={},skin='old_caucasian_female',tint=(.93,.83,.75),hair='bob02',hc=(.62,.59,.55),hem=.10,sl=1.7,fem=1),
 'boy':dict(M={'macro/sexM':.35,'macro/sexF':.65,'macro/ageYoungF':.65,'macro/ageYoungM':.35,'macro/caucasianM':.35,'macro/caucasianF':.65,'macro/muscleDownM':.3,'macro/muscleDownF':.6,'macro/cupDownF':.65,'macro/weightDownF':.3},D={'head/head-round':.5,'eyes/l-eye-scale-incr':.6,'eyes/r-eye-scale-incr':.6},skin='young_caucasian_male',tint=(.95,.86,.77),hair='short01',hc=(.15,.09,.06),hem=.36,sl=1.2),
}[KEY]
OUT=os.environ.get('OUT','/root/g3d/env/glb/v_%s.glb'%KEY)
MAC={k:v for k,v in CF['M'].items() if k in hf.MO}; DET={k:v for k,v in CF['D'].items() if k in hf.MO}
P=hf.shape(MAC,DET); H=P[:14517,1].max(); BN=hf.bones(P); BI={b[0].split(':')[1]:b for b in BN}
names=[b[0].split(':')[1] for b in BN]
cv=lambda p:np.stack([p[...,0],-p[...,2],p[...,1]],-1)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; col=sc.collection
# ---------- armature
ad=bpy.data.armatures.new('rig'); arm=bpy.data.objects.new('rig',ad); col.objects.link(arm); bpy.context.view_layer.objects.active=arm
bpy.ops.object.mode_set(mode='EDIT')
for n,par,h,t in BN:
    e=ad.edit_bones.new(n.split(':')[1]); e.head=cv(h); e.tail=cv(t)
    if par>=0: e.parent=ad.edit_bones[names[par]]
bpy.ops.object.mode_set(mode='OBJECT')
# ---------- helpers
def img(f,name=None,cs=None):
    i=bpy.data.images.load(f); i.name=name or i.name
    if cs: i.colorspace_settings.name=cs
    return i
def mat(name,color=(1,1,1),tex=None,rough=.8,nrm=None,alpha=None,vcol=False,double=False,nstr=1):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Roughness'].default_value=rough; b.inputs['Base Color'].default_value=(*color,1); b.inputs['Metallic'].default_value=0
    if tex:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=tex; nt.links.new(t.outputs[0],b.inputs['Base Color'])
        if alpha: nt.links.new(t.outputs[1],b.inputs['Alpha'])
    if nrm:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=nrm; q=nt.nodes.new('ShaderNodeNormalMap'); q.inputs[0].default_value=nstr
        nt.links.new(t.outputs[0],q.inputs[1]); nt.links.new(q.outputs[0],b.inputs['Normal'])
    m.use_backface_culling=not double
    return m
def obj(name,V,F,UV=None,J=None,W=None,m=None,weld=False,smooth=True):
    """V in y-up metres. UV per vertex."""
    V=np.asarray(V,float); F=np.asarray(F)
    if weld:
        _,first,inv=np.unique(np.round(V,5),axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1)
        V2,F2=V[first],inv[F]; ok=(F2[:,0]!=F2[:,1])&(F2[:,1]!=F2[:,2])&(F2[:,0]!=F2[:,2]); F=F[ok]; F2=F2[ok]
        if J is not None: J,W=J[first],W[first]
    else: V2,F2=V,F
    me=bpy.data.meshes.new(name); me.from_pydata(cv(V2).tolist(),[],F2.tolist()); 
    if UV is not None:
        l=me.uv_layers.new(name='UVMap'); lv=np.asarray(F).reshape(-1); u=np.asarray(UV)[lv].copy(); u[:,1]=1-u[:,1]
        if len(me.loops)==len(lv): l.data.foreach_set('uv',u.astype(np.float32).ravel())
        else: raise Exception('loops')
    o=bpy.data.objects.new(name,me); col.objects.link(o)
    if J is not None: skin(o,J,W)
    if m: me.materials.append(m)
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    return o
def skin(o,J,W):
    g={}
    for i,(j,w) in enumerate(zip(J,W)):
        for a,b in zip(j,w):
            if b>.004: g.setdefault(int(a),[]).append((i,float(b)))
    for a,l in g.items():
        vg=o.vertex_groups.get(names[a]) or o.vertex_groups.new(name=names[a])
        for i,b in l: vg.add([i],b,'REPLACE')
def verts(o):
    a=np.empty(len(o.data.vertices)*3); o.data.vertices.foreach_get('co',a); return a.reshape(-1,3)
def bvh(o): 
    bm=bmesh.new(); bm.from_mesh(o.data); t=BVHTree.FromBMesh(bm); bm.free(); return t
def near(pts,refV,J,W):
    from mathutils.kdtree import KDTree
    k=KDTree(len(refV)); [k.insert(v,i) for i,v in enumerate(refV)]; k.balance(); ix=[k.find(p)[1] for p in pts]; return J[ix],W[ix]
# ---------- body
b=hf.body(); mh=b['mh']; BV=P[mh]
D=hf.R
hem=CF['hem']*H/1.74; SL=CF['sl']
tun=hf.proxy(P,'clothes','jalabiya01')
elbow={s:BI[s+'ForeArm'][2] for s in('Left','Right')}; sh={s:BI[s+'Arm'][2] for s in('Left','Right')}
hid=np.zeros(hf.N,bool)
for a,c in tun['m']['deleteVerts']: hid[a:c+1]=True
hid&=P[:,1]>hem+.14
for s in('Left','Right'):
    d=elbow[s]-sh[s]; L=np.linalg.norm(d); d/=L; t=(P-sh[s])@d; side=1 if s=='Left' else -1
    hid&=~((P[:,0]*side>abs(sh[s][0])+.0)&(t>L*(SL-.24)))
keep=~(hid[mh][b['F']].any(1)); 
tan=img(D+'skins/'+CF['skin']+'_1k.webp','skin')
px=np.empty(tan.size[0]*tan.size[1]*4,np.float32); tan.pixels.foreach_get(px); px=px.reshape(-1,4)
px[:,:3]=np.clip(px[:,:3]*np.array(CF['tint'],np.float32),0,1)          # Mediterranean, sun-tanned
tan.pixels.foreach_set(px.ravel()); tan.scale(768,768); tan.pack()
body=obj('body',BV,b['F'][keep],b['UV'],b['J'],b['W'],mat('skin',tex=tan,rough=.62),weld=True)
full=obj('full',BV,b['F'],None,b['J'],b['W'],weld=True); fullV=verts(full)
log('body',len(body.data.polygons))
# ---------- tunic : cut, belt cinch, drape
Tt=obj('tunic',tun['P'],tun['F'],tun['UV'],tun['J'],tun['W'],weld=True)
bm=bmesh.new(); bm.from_mesh(Tt.data)
def cut(co,no,sel=lambda v:True):
    g=[f for f in bm.faces if all(sel(v.co) for v in f.verts)]; ed={e for f in g for e in f.edges}; vs={v for f in g for v in f.verts}
    r=bmesh.ops.bisect_plane(bm,geom=list(g)+list(ed)+list(vs),plane_co=co,plane_no=no,clear_outer=True)
cut(Vector((0,0,hem)),Vector((0,0,-1)))
for s in('Left','Right'):
    A,E=Vector(cv(sh[s])),Vector(cv(elbow[s])); W_=Vector(cv(BI[s+'Hand'][2])); L0=(E-A).length; side=1 if s=='Left' else -1
    if SL>1: d=(W_-E).normalized(); q0=E+d*(L0*(SL-1))
    else: d=(E-A).normalized(); q0=A+d*L0*SL
    cut(q0,d,lambda c,side=side,A=(E if SL>1 else A):c.x*side>abs(A.x)-(.02 if SL>1 else -.02))

print('EL',[(cv(sh[q]),cv(elbow[q]),cv(BI[q+'Hand'][2])) for q in('Left','Right')])
print('mx',max(v.co.x for v in bm.verts),len(bm.verts))
seen=set(); best=[]
for v0 in bm.verts:
    if v0 in seen: continue
    st_=[v0]; seen.add(v0); comp=[]
    while st_:
        v_=st_.pop(); comp.append(v_)
        for e_ in v_.link_edges:
            w_=e_.other_vert(v_)
            if w_ not in seen: seen.add(w_); st_.append(w_)
    if len(comp)>len(best): best=comp
bs=set(best); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v not in bs],context='VERTS')
bm.to_mesh(Tt.data); bm.free()

V=verts(Tt);print('after',V.max(0),len(V));import sys;sys.exit()
