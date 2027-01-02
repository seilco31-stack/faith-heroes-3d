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
 'joseph':dict(M={**YM,'macro/muscleUpM':.15},D={'head/head-oval':.5,'eyes/l-eye-scale-incr':.3,'eyes/r-eye-scale-incr':.3,'nose/nose-hump-incr':.1,'cheek/l-cheek-bones-incr':.2,'cheek/r-cheek-bones-incr':.2},skin='young_caucasian_male',tint=(.90,.79,.69),hair='culturalibre_hair_02',locks=(300,.045,.075,.9,1),hc=(.075,.045,.03),hem=.16,sl=1.75,mantle=1),
 'moses':dict(M={**YM,'macro/ageYoungM':.25,'macro/ageOldM':.62,'macro/muscleUpM':.4,'macro/heightUpM':.12},D={'head/head-square':.3,'nose/nose-hump-incr':.5,'nose/nose-scale-vert-incr':.2,'cheek/l-cheek-bones-incr':.3,'cheek/r-cheek-bones-incr':.3},skin='middleage_caucasian_male',tint=(.86,.74,.65),hair='culturalibre_hair_02',locks=(420,.08,.15,.7,1.05),hc=(.60,.57,.52),beard=(620,.085,.15),hem=.14,sl=1.7,mantle=1),
 'joshua':dict(M={**YM,'macro/ageYoungM':.7,'macro/ageOldM':.12,'macro/muscleUpM':.75,'macro/heightUpM':.1},D={'head/head-square':.5,'chin/chin-width-incr':.3,'nose/nose-hump-incr':.3},skin='young_caucasian_male2',tint=(.80,.69,.60),hair='culturalibre_hair_02',locks=(260,.028,.046,.8,1),hc=(.06,.04,.03),beard=(460,.024,.042),hem=.46,sl=.95,mantle=1,armor=1),
 'elijah':dict(M={**YM,'macro/ageYoungM':.4,'macro/ageOldM':.42,'macro/muscleUpM':.25,'macro/weightDownM':.35,'macro/heightUpM':.1},D={'nose/nose-hump-incr':.55,'cheek/l-cheek-bones-incr':.5,'cheek/r-cheek-bones-incr':.5,'cheek/l-cheek-volume-decr':.4,'cheek/r-cheek-volume-decr':.4},skin='middleage_caucasian_male',tint=(.78,.67,.58),hair='culturalibre_hair_02',locks=(460,.09,.17,1.0,1.0),hc=(.13,.095,.07),beard=(640,.08,.14),hem=.36,sl=1.3,mantle=1),
 'daniel':dict(M={**YM,'macro/muscleUpM':.1},D={'head/head-oval':.3,'eyes/l-eye-scale-incr':.2,'eyes/r-eye-scale-incr':.2,'nose/nose-hump-incr':.2,'chin/chin-width-decr':.2},skin='young_caucasian_male2',tint=(.92,.81,.71),hair='culturalibre_hair_02',locks=(280,.030,.048,1.0,.9),hc=(.05,.035,.028),hem=.08,sl=1.75),
 'adam':dict(M={**YM,'macro/ageYoungM':1,'macro/ageOldM':0,'macro/muscleUpM':0.6},D={'head/head-oval':.3,'nose/nose-hump-incr':0.2},skin='young_caucasian_male',tint=(0.88, 0.76, 0.65),hair='culturalibre_hair_02',locks=(340, 0.06, 0.1, 0.9, 1),hc=(0.1, 0.06, 0.04),beard=(260, 0.018, 0.03),hem=0.42,sl=1.2),
 'noah':dict(M={**YM,'macro/ageYoungM':0.05,'macro/ageOldM':0.85,'macro/muscleUpM':0.3},D={'head/head-square':.2,'nose/nose-hump-incr':0.4,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3},skin='middleage_caucasian_male',tint=(0.86, 0.75, 0.66),hair='culturalibre_hair_02',locks=(420, 0.08, 0.15, 0.7, 1.05),hc=(0.74, 0.71, 0.66),beard=(680, 0.1, 0.18),hem=0.16,sl=1.7,mantle=1),
 'abraham':dict(M={**YM,'macro/ageYoungM':0.1,'macro/ageOldM':0.75,'macro/muscleUpM':0.3},D={'head/head-oval':.3,'nose/nose-hump-incr':0.6,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3},skin='middleage_caucasian_male',tint=(0.84, 0.72, 0.62),hair='culturalibre_hair_02',locks=(420, 0.07, 0.13, 0.7, 1.05),hc=(0.66, 0.63, 0.58),beard=(640, 0.09, 0.16),hem=0.1,sl=1.75,mantle=1),
 'isaac':dict(M={**YM,'macro/ageYoungM':0.7,'macro/ageOldM':0.2,'macro/muscleUpM':0.2},D={'head/head-oval':.4,'nose/nose-hump-incr':0.4},skin='young_caucasian_male2',tint=(0.88, 0.77, 0.67),hair='culturalibre_hair_02',locks=(300, 0.05, 0.08, 0.9, 1),hc=(0.09, 0.06, 0.045),beard=(460, 0.035, 0.06),hem=0.14,sl=1.7,mantle=1),
 'jacob':dict(M={**YM,'macro/ageYoungM':0.75,'macro/ageOldM':0.15,'macro/muscleUpM':0.3},D={'head/head-oval':.5,'nose/nose-hump-incr':0.35,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3},skin='young_caucasian_male',tint=(0.86, 0.74, 0.64),hair='culturalibre_hair_02',locks=(320, 0.05, 0.09, 0.9, 1),hc=(0.12, 0.075, 0.05),beard=(420, 0.03, 0.05),hem=0.2,sl=1.55,mantle=1),
 'deborah':dict(M=F_({**YM,'macro/ageYoungM':0.4,'macro/ageOldM':0.45,'macro/cupDownM':.2}),D={'head/head-square':.2,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3},skin='middleage_caucasian_female',tint=(0.88, 0.77, 0.68),hair='bob02',hc=(0.14, 0.1, 0.08),hem=.08,sl=1.7,fem=1),
 'gideon':dict(M={**YM,'macro/ageYoungM':0.85,'macro/ageOldM':0.05,'macro/muscleUpM':0.5},D={'head/head-square':.3,'nose/nose-hump-incr':0.2},skin='young_caucasian_male2',tint=(0.82, 0.7, 0.6),hair='culturalibre_hair_02',locks=(280, 0.035, 0.055, 0.9, 1),hc=(0.08, 0.05, 0.035),beard=(380, 0.02, 0.034),hem=0.44,sl=1.2),
 'goliath':dict(M={**YM,'macro/ageYoungM':1,'macro/ageOldM':0,'macro/muscleUpM':1.0,'macro/heightUpM':.3},D={'head/head-square':.5,'chin/chin-width-incr':.4,'nose/nose-hump-incr':0.2},skin='young_caucasian_male2',tint=(0.82, 0.7, 0.59),hair='culturalibre_hair_02',locks=(520, 0.17, 0.3, 1.0, 1.0),hc=(0.07, 0.045, 0.03),beard=(420, 0.03, 0.05),hem=0.46,sl=0.9),
 'samson':dict(M={**YM,'macro/ageYoungM':1,'macro/ageOldM':0,'macro/muscleUpM':1.0,'macro/heightUpM':.3},D={'head/head-square':.5,'chin/chin-width-incr':.4,'nose/nose-hump-incr':0.2},skin='young_caucasian_male2',tint=(0.82, 0.7, 0.59),hair='culturalibre_hair_02',locks=(520, 0.17, 0.3, 1.0, 1.0),hc=(0.07, 0.045, 0.03),beard=(420, 0.03, 0.05),hem=0.46,sl=0.9),
 'ruth':dict(M=F_({**YM,'macro/ageYoungM':1,'macro/ageOldM':0,'macro/cupDownM':.2}),D={'head/head-oval':.5,'eyes/l-eye-scale-incr':0.3,'eyes/r-eye-scale-incr':0.3},skin='young_caucasian_female2',tint=(0.9, 0.79, 0.7),hair='bob02',hc=(0.11, 0.07, 0.045),hem=.08,sl=1.7,fem=1),
 'hannah':dict(M=F_({**YM,'macro/ageYoungM':0.75,'macro/ageOldM':0.15,'macro/cupDownM':.2}),D={'head/head-oval':.3,'cheek/l-cheek-bones-incr':0.2,'cheek/r-cheek-bones-incr':0.2,'eyes/l-eye-scale-incr':0.2,'eyes/r-eye-scale-incr':0.2},skin='young_caucasian_female',tint=(0.9, 0.8, 0.71),hair='bob02',hc=(0.09, 0.06, 0.045),hem=.08,sl=1.7,fem=1),
 'samuel':dict(M={**YM,'macro/ageYoungM':0.3,'macro/ageOldM':0.55,'macro/muscleUpM':0.15},D={'head/head-oval':.4,'nose/nose-hump-incr':0.4,'cheek/l-cheek-bones-incr':0.3,'cheek/r-cheek-bones-incr':0.3},skin='middleage_caucasian_male',tint=(0.88, 0.77, 0.68),hair='culturalibre_hair_02',locks=(480, 0.1, 0.18, 0.9, 1),hc=(0.5, 0.47, 0.43),beard=(600, 0.08, 0.14),hem=0.08,sl=1.75,mantle=1),
 'saul':dict(M={**YM,'macro/ageYoungM':0.7,'macro/ageOldM':0.15,'macro/muscleUpM':0.6,'macro/heightUpM':.5},D={'head/head-square':.5,'nose/nose-hump-incr':0.45},skin='young_caucasian_male2',tint=(0.82, 0.71, 0.61),hair='culturalibre_hair_02',locks=(300, 0.05, 0.08, 0.9, 1),hc=(0.055, 0.04, 0.03),beard=(480, 0.035, 0.06),hem=0.12,sl=1.7,mantle=1),
 'solomon':dict(M={**YM,'macro/ageYoungM':0.8,'macro/ageOldM':0.1,'macro/muscleUpM':0.2},D={'head/head-oval':.3,'nose/nose-hump-incr':0.3,'eyes/l-eye-scale-incr':0.2,'eyes/r-eye-scale-incr':0.2},skin='young_caucasian_male',tint=(0.88, 0.76, 0.66),hair='culturalibre_hair_02',locks=(320, 0.05, 0.08, 0.9, 1),hc=(0.07, 0.045, 0.03),beard=(480, 0.03, 0.05),hem=0.06,sl=1.75,mantle=1),
 'elisha':dict(M={**YM,'macro/ageYoungM':0.6,'macro/ageOldM':0.3,'macro/muscleUpM':0.25},D={'head/head-round':.3,'nose/nose-hump-incr':0.4},skin='middleage_caucasian_male',tint=(0.84, 0.73, 0.63),hair='culturalibre_hair_02',locks=(200, 0.02, 0.032, 0.8, 1.05),hc=(0.16, 0.11, 0.08),beard=(520, 0.04, 0.07),hem=0.3,sl=1.5,mantle=1),
 'jonah':dict(M={**YM,'macro/ageYoungM':0.6,'macro/ageOldM':0.25,'macro/muscleUpM':0.3},D={'head/head-square':.2,'nose/nose-hump-incr':0.5},skin='middleage_caucasian_male',tint=(0.82, 0.7, 0.61),hair='culturalibre_hair_02',locks=(320, 0.05, 0.09, 0.9, 1),hc=(0.16, 0.1, 0.07),beard=(480, 0.045, 0.08),hem=0.32,sl=1.4,mantle=1),
 'hezekiah':dict(M={**YM,'macro/ageYoungM':0.8,'macro/ageOldM':0.1,'macro/muscleUpM':0.2},D={'head/head-oval':.4,'nose/nose-hump-incr':0.35,'cheek/l-cheek-bones-incr':0.2,'cheek/r-cheek-bones-incr':0.2},skin='young_caucasian_male2',tint=(0.9, 0.79, 0.69),hair='culturalibre_hair_02',locks=(300, 0.045, 0.07, 0.9, 1),hc=(0.1, 0.06, 0.04),beard=(440, 0.028, 0.045),hem=0.06,sl=1.75,mantle=1),
 'jeremiah':dict(M={**YM,'macro/ageYoungM':0.6,'macro/ageOldM':0.2,'macro/muscleUpM':0.0,'macro/weightDownM':.4},D={'head/head-oval':.5,'nose/nose-hump-incr':0.4,'cheek/l-cheek-bones-incr':0.5,'cheek/r-cheek-bones-incr':0.5},skin='young_caucasian_male2',tint=(0.86, 0.75, 0.66),hair='culturalibre_hair_02',locks=(380, 0.07, 0.12, 0.9, 1),hc=(0.09, 0.065, 0.05),beard=(440, 0.035, 0.06),hem=0.16,sl=1.7,mantle=1),
 'esther':dict(M=F_({**YM,'macro/ageYoungM':1,'macro/ageOldM':0,'macro/cupDownM':.2}),D={'head/head-oval':.6,'eyes/l-eye-scale-incr':0.35,'eyes/r-eye-scale-incr':0.35,'cheek/l-cheek-bones-incr':0.2,'cheek/r-cheek-bones-incr':0.2},skin='young_caucasian_female2',tint=(0.93, 0.83, 0.74),hair='bob02',hc=(0.05, 0.035, 0.03),hem=.08,sl=1.7,fem=1),
 'nehemiah':dict(M={**YM,'macro/ageYoungM':0.6,'macro/ageOldM':0.25,'macro/muscleUpM':0.4},D={'head/head-square':.4,'nose/nose-hump-incr':0.35},skin='middleage_caucasian_male',tint=(0.86, 0.75, 0.65),hair='culturalibre_hair_02',locks=(260, 0.03, 0.05, 0.8, 1),hc=(0.1, 0.07, 0.055),beard=(500, 0.04, 0.07),hem=0.22,sl=1.6,mantle=1),
 'baptist':dict(M={**YM,'macro/ageYoungM':0.85,'macro/ageOldM':0.05,'macro/muscleUpM':0.5,'macro/weightDownM':.35},D={'head/head-oval':.2,'nose/nose-hump-incr':0.4,'cheek/l-cheek-bones-incr':0.5,'cheek/r-cheek-bones-incr':0.5},skin='young_caucasian_male2',tint=(0.76, 0.64, 0.54),hair='culturalibre_hair_02',locks=(560, 0.13, 0.24, 1.0, 1.0),hc=(0.09, 0.055, 0.035),beard=(640, 0.07, 0.12),hem=0.44,sl=1.0,mantle=1),
 'mary':dict(M=F_({**YM,'macro/ageYoungM':1,'macro/ageOldM':0,'macro/cupDownM':.2}),D={'head/head-oval':.6,'eyes/l-eye-scale-incr':0.25,'eyes/r-eye-scale-incr':0.25},skin='young_caucasian_female2',tint=(0.94, 0.84, 0.75),hair='bob02',hc=(0.13, 0.08, 0.05),hem=.08,sl=1.7,fem=1),
 'jesus':dict(M={**YM,'macro/ageYoungM':0.9,'macro/ageOldM':0.05,'macro/muscleUpM':0.3},D={'head/head-oval':.5,'nose/nose-hump-incr':0.35,'cheek/l-cheek-bones-incr':0.2,'cheek/r-cheek-bones-incr':0.2},skin='young_caucasian_male2',tint=(0.86, 0.75, 0.65),hair='culturalibre_hair_02',locks=(420, 0.10, 0.15, 0.55, 1),hc=(0.22, 0.135, 0.085),beard=(480, 0.018, 0.032),hem=0.08,sl=1.45,mantle=1),
 'peter':dict(M={**YM,'macro/ageYoungM':0.6,'macro/ageOldM':0.25,'macro/muscleUpM':0.6,'macro/weightUpM':.25},D={'head/head-round':.3,'nose/nose-hump-incr':0.3},skin='middleage_caucasian_male',tint=(0.8, 0.69, 0.59),hair='culturalibre_hair_02',locks=(300, 0.035, 0.055, 0.9, 1.05),hc=(0.22, 0.16, 0.12),beard=(520, 0.04, 0.065),hem=0.3,sl=1.45,mantle=1),
 'paul':dict(M={**YM,'macro/ageYoungM':0.5,'macro/ageOldM':0.35,'macro/muscleUpM':0.1,'macro/heightDownM':.2},D={'head/head-oval':.3,'nose/nose-hump-incr':0.7,'cheek/l-cheek-bones-incr':0.4,'cheek/r-cheek-bones-incr':0.4},skin='middleage_caucasian_male',tint=(0.86, 0.75, 0.66),hair='culturalibre_hair_02',locks=(180, 0.018, 0.03, 0.75, 1.08),hc=(0.2, 0.15, 0.12),beard=(540, 0.06, 0.1),hem=0.12,sl=1.7,mantle=1),
 'manA':dict(M={**YM,'macro/muscleUpM':.35,'macro/heightUpM':.05},D={'head/head-square':.25,'nose/nose-hump-incr':.25},skin='young_caucasian_male2',tint=(.86,.75,.66),hair='short02',hc=(.085,.055,.04),beard=(300,.022,.036),hem=.40,sl=1.55),
 'manB':dict(M={**YM,'macro/ageYoungM':.55,'macro/ageOldM':.25,'macro/weightUpM':.35,'macro/muscleUpM':.2},D={'head/head-round':.3,'nose/nose-hump-incr':.4,'nose/nose-scale-horiz-incr':.2},skin='middleage_caucasian_male',tint=(.88,.77,.68),hair='short02',hc=(.10,.07,.05),beard=(330,.035,.06),hem=.22,sl=1.7,mantle=1),
 'old':dict(M={**OM,'macro/weightDownM':.2,'macro/heightDownM':.12},D={'nose/nose-hump-incr':.4},skin='old_caucasian_male',tint=(.92,.82,.74),hair='short04',hc=(.80,.77,.72),beard=(300,.06,.105),hem=.16,sl=1.7,mantle=1),
 'womA':dict(M=F_({**YM,'macro/cupDownM':.2}),D={'head/head-oval':.4,'eyes/l-eye-scale-incr':.25,'eyes/r-eye-scale-incr':.25},skin='young_caucasian_female2',tint=(.92,.82,.73),hair='bob02',hc=(.12,.075,.05),hem=.10,sl=1.7,fem=1),
 'womB':dict(M=F_({**OM,'macro/weightUpM':.35,'macro/heightDownM':.15,'macro/cupDownM':.0}),D={},skin='old_caucasian_female',tint=(.93,.83,.75),hair='bob02',hc=(.62,.59,.55),hem=.10,sl=1.7,fem=1),
 'boy':dict(M={'macro/sexM':.35,'macro/sexF':.65,'macro/ageYoungF':.65,'macro/ageYoungM':.35,'macro/caucasianM':.35,'macro/caucasianF':.65,'macro/muscleDownM':.3,'macro/muscleDownF':.6,'macro/cupDownF':.65,'macro/weightDownF':.3},D={'head/head-round':.5,'eyes/l-eye-scale-incr':.6,'eyes/r-eye-scale-incr':.6},skin='young_caucasian_male',tint=(.95,.86,.77),hair='short01',hc=(.15,.09,.06),hem=.36,sl=1.2),
}[KEY]
OUT=os.environ.get('OUT','/root/g3d/env/glb/h_%s.glb'%KEY)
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
tan=img(D+'skins/'+CF['skin']+'_2k.webp','skin')
px=np.empty(tan.size[0]*tan.size[1]*4,np.float32); tan.pixels.foreach_get(px); px=px.reshape(-1,4)
px[:,:3]=np.clip(px[:,:3]*np.array(CF['tint'],np.float32),0,1)          # Mediterranean, sun-tanned
tan.pixels.foreach_set(px.ravel()); tan.scale(1024,1024); tan.pack()
body=obj('body',BV,b['F'][keep],b['UV'],b['J'],b['W'],mat('skin',tex=tan,rough=.62),weld=True)
full=obj('full',BV,b['F'],None,b['J'],b['W'],weld=True); fullV=verts(full)
log('body',len(body.data.polygons))
# ---------- tunic : cut, belt cinch, drape
Tt=obj('tunic',tun['P'],tun['F'],tun['UV'],tun['J'],tun['W'],weld=True)
bm=bmesh.new(); bm.from_mesh(Tt.data); lay=bm.verts.layers.int.new('slv')
def cut(co,no,sel=lambda v:True):
    g=[f for f in bm.faces if all(sel(v.co) for v in f.verts)]; ed={e for f in g for e in f.edges}; vs={v for f in g for v in f.verts}
    r=bmesh.ops.bisect_plane(bm,geom=list(g)+list(ed)+list(vs),plane_co=co,plane_no=no,clear_outer=True)
cut(Vector((0,0,hem)),Vector((0,0,-1)))
for s in('Left','Right'):
    A,E=Vector(cv(sh[s])),Vector(cv(elbow[s])); W_=Vector(cv(BI[s+'Hand'][2])); L0=(E-A).length; side=1 if s=='Left' else -1
    if SL>1: d=(W_-E).normalized(); q0=E+d*(L0*(SL-1))
    else: d=(E-A).normalized(); q0=A+d*L0*SL
    cut(q0,d,lambda c,side=side,A=(E if SL>1 else A):c.x*side>abs(A.x)-(.02 if SL>1 else -.02))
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
bs=set(best); SLV=set()
seen=set()
for v0 in bm.verts:
    if v0 in seen or v0 in bs: continue
    st_=[v0]; seen.add(v0); comp=[]
    while st_:
        v_=st_.pop(); comp.append(v_)
        for e_ in v_.link_edges:
            w_=e_.other_vert(v_)
            if w_ not in seen: seen.add(w_); st_.append(w_)
    if SL>1 and len(comp)>150 and max(abs(v.co.x) for v in comp)>.3: SLV|=set(comp)
bs|=SLV; print('sleeve',len(SLV))
for v in SLV: v[lay]=1
bmesh.ops.delete(bm,geom=[v for v in bm.verts if v not in bs],context='VERTS')
bm.to_mesh(Tt.data); bm.free()
waist=BI['Spine'][2][1]+.055; V=verts(Tt); armx=abs(sh['Left'][0])*.95
fb=bvh(full); cz=0.
def ring(z,tree,n=96,tilt=0,cx=0,cy=None,out=0,far=.6,smooth=3):
    cy=-BI['Spine1'][2][2] if cy is None else cy; pts=[]
    for i in range(n):
        a=2*math.pi*i/n; d=Vector((math.sin(a),-math.cos(a),0)); o=Vector((cx,cy,z+0)); h=tree.ray_cast(o+d*far,-d,far)
        pts.append((h[0]-o).length if h[0] else np.nan)
    r=np.array(pts); 
    if np.isnan(r).any(): r=np.where(np.isnan(r),np.nanmean(r),r)
    for _ in range(smooth): r=(np.roll(r,1)+2*r+np.roll(r,-1))/4
    return r+out,cy
rb,cy=ring(waist,fb,out=.012)
dz=V[:,2]-waist; k=np.exp(-(dz/.045)**2)*(np.abs(V[:,0])<.26)
ang=np.arctan2(V[:,0],-(V[:,1]-cy))%(2*math.pi); tr=np.interp(ang,np.linspace(0,2*math.pi,97),np.r_[rb,rb[0]]); rr=np.hypot(V[:,0],V[:,1]-cy)
nr=rr+(np.minimum(tr,rr)-rr)*k; V[:,0]*=nr/rr; V[:,1]=cy+(V[:,1]-cy)*nr/rr
low=V[:,2]<waist-.03; 
Tt.data.vertices.foreach_set('co',V.ravel()); Tt.data.update()
pin=Tt.vertex_groups.new(name='pin')
for i in range(len(V)):
    w=1. if Tt.data.attributes['slv'].data[i].value else max(math.exp(-(dz[i]/.03)**2),1. if V[i,2]>BI['Neck'][2][1]-.035 else 0.)
    if w>.05: pin.add([i],min(1,w),'REPLACE')
full.modifiers.new('c','COLLISION'); full.collision.thickness_outer=.004; full.collision.cloth_friction=8
c=Tt.modifiers.new('cloth','CLOTH'); st=c.settings; st.quality=7; st.mass=.25; st.vertex_group_mass='pin'; st.tension_stiffness=18; st.compression_stiffness=12; st.shear_stiffness=6; st.bending_stiffness=1.2; st.shrink_min=-.02; st.air_damping=2
c.collision_settings.distance_min=.004; c.collision_settings.collision_quality=3
FR=int(sys.argv[1]) if len(sys.argv)>1 else 45
c.point_cache.frame_end=FR; sc.frame_end=FR
for f in range(1,FR+1): sc.frame_set(f)
dg=bpy.context.evaluated_depsgraph_get(); ev=Tt.evaluated_get(dg); a=np.empty(len(ev.data.vertices)*3); ev.data.vertices.foreach_get('co',a)
Tt.modifiers.clear(); Tt.vertex_groups.remove(Tt.vertex_groups['pin']); 
a=a.reshape(-1,3); E_=np.array([e.vertices[:] for e in Tt.data.edges]); fc=np.zeros(len(a)); 
from collections import Counter
ce=Counter(tuple(sorted(k)) for p in Tt.data.polygons for k in p.edge_keys); be=np.array([k for k,v in ce.items() if v==1]); isb=np.zeros(len(a),bool); isb[be.ravel()]=True
def lap(a,E,mask,lam,it):
    for _ in range(it):
        s_=np.zeros_like(a); n_=np.zeros(len(a)); np.add.at(s_,E[:,0],a[E[:,1]]); np.add.at(s_,E[:,1],a[E[:,0]]); np.add.at(n_,E[:,0],1); np.add.at(n_,E[:,1],1)
        m_=mask&(n_>0); a=a.copy(); a[m_]+=lam*(s_[m_]/n_[m_,None]-a[m_])
    return a
a=lap(a,be,isb,.5,14); a=lap(a,E_,~isb,.5,3)
_sx=abs(sh['Left'][0]); _sl=np.array([d.value for d in Tt.data.attributes['slv'].data])>0; _m=(np.abs(a[:,0])>_sx-.075)&(a[:,2]>waist+.10)&~_sl&~isb; a=lap(a,E_,_m,.5,40); _t=bvh(full)
_m2=(np.abs(a[:,0])>_sx-.02)&isb&(a[:,2]>waist+.1)&~_sl; a[_m2,0]-=np.sign(a[_m2,0])*.006
for i_ in np.where(_m)[0]:
    h=_t.find_nearest(Vector(a[i_]))
    if h[0]:
        e=(Vector(a[i_])-h[0]).dot(h[1])
        if e<.007: a[i_]=np.array(Vector(a[i_])+h[1]*(.007-e))
print('drape move',np.abs(a-V).mean(),a.min(0),a.max(0)); V=a
Tt.data.vertices.foreach_set('co',V.ravel()); Tt.data.update(); log('cloth')
cl=img(D+'textures/fabric-cotton.webp','linen'); cln=img(D+'textures/fabric-cotton_n.webp','linen_n','Non-Color'); cl.scale(256,256); cln.scale(256,256)
linen=mat('linen',tex=cl,rough=.93,nrm=cln,double=True,nstr=.9); Tt.data.materials.append(linen)
Tt.data.polygons.foreach_set('use_smooth',[True]*len(Tt.data.polygons))
JW=(b['J'],b['W']); Bz=cv(BV)
bm=bmesh.new(); bm.from_mesh(Tt.data); L_=bm.verts.layers.int['slv']; bmesh.ops.delete(bm,geom=[v for v in bm.verts if v[L_]],context='VERTS'); tb=BVHTree.FromBMesh(bm); bm.free()
# ---------- ribbons / leather
wool=img(D+'textures/fabric-jersey.webp','wool')
leather=mat('leather',(.115,.045,.018),rough=.68,double=True); sash=mat('sash',(.23,.045,.026),tex=None,rough=.92,double=True); lea2=mat('leather_dark',(.05,.022,.011),rough=.72,double=True)
def tube(name,center,wide,out,m,J=None,closed=True,thick=.004,follow=None):
    """ribbon: center (n,3), wide (n,3) half-width vectors, out (n,3) unit outward"""
    n=len(center); vs=[]
    for i in range(n):
        for s,o in((-1,0),(-1,.7),(-.6,1),(.6,1),(1,.7),(1,0)): vs.append(center[i]+wide[i]*s+out[i]*thick*o)
    F=[]
    for i in range(n if closed else n-1):
        j=(i+1)%n
        for k in range(5): a0,a1,b0,b1=i*6+k,i*6+k+1,j*6+k,j*6+k+1; F+=[[a0,b0,b1],[a0,b1,a1]]
    vs=np.array(vs); yup=np.stack([vs[:,0],vs[:,2],-vs[:,1]],1); jj,ww=follow(vs) if follow else near(vs,Bz,*JW)
    return obj(name,yup,F,None,jj,ww,m)
def one(b): return lambda vs:(np.tile([names.index(b),0,0,0],(len(vs),1)),np.tile([1.,0,0,0],(len(vs),1)))
R,cy=ring(waist,tb,out=.001,smooth=4); n=len(R); an=np.arange(n)*2*math.pi/n; dr=np.stack([np.sin(an),-np.cos(an),0*an],1)
parts=[Tt]
for q,(z0,hw,ex) in enumerate(((.0,.021,.002),(-.018,.012,.006),(.017,.011,.005))):
    wob=.004*np.sin(an*2+q)+.003*np.sin(an*5+q*2)
    cen=dr*(R+ex)[:,None]+np.array([0,cy,waist+z0])+np.stack([0*an,0*an,wob],1)
    parts.append(tube('belt%d'%q,cen,np.tile([0,0,hw],(n,1)),dr,sash,thick=.007,follow=one('Spine')))
# hanging sash ends
for q,(x0,L,sw) in enumerate(((.035,.25,.10),(.062,.20,-.05))):
    m_=14; cen=[]; 
    for i in range(m_):
        t=i/(m_-1); z=waist-.005-L*t; x=x0+sw*.12*t+.006*math.sin(t*5+q); h=tb.ray_cast(Vector((x,-1,z)),Vector((0,1,0))); y=(h[0].y if h[0] else cen[-1][1])-.006-.004*q; cen.append([x,y if i==0 else min(y,cen[-1][1]+.004),z])
    parts.append(tube('end%d'%q,np.array(cen),np.array([[.017+.005*i/m_,0,0] for i in range(m_)]),np.tile([0,-1.,0],(m_,1)),sash,closed=False,thick=.005,follow=lambda vs:(np.tile([names.index('Hips'),names.index('LeftUpLeg'),0,0],(len(vs),1)),np.stack([1-np.clip((waist-vs[:,2])*2,0,.5),np.clip((waist-vs[:,2])*2,0,.5),0*vs[:,0],0*vs[:,0]],1))))
# shoulder strap of the shepherd's bag: slice plane right shoulder -> left hip
sR=Vector(cv(P[BI and mh[0]]))if 0 else None
A=np.array([-.105,cy,BI['Neck'][2][1]-.01]); Bp=np.array([.19,cy,waist-.10]); C=(A+Bp)/2; u=(A-Bp)/np.linalg.norm(A-Bp); v=np.array([0,-1.,0]); nn=np.cross(u,v)
cen=[];od=[]; m_=110
for i in range(m_):
    a=2*math.pi*i/m_; d=u*math.cos(a)+v*math.sin(a); h=tb.ray_cast(Vector(C+d*.7),Vector(-d),.7); cen.append(np.array(h[0]) if h[0] else (cen[-1] if cen else C+d*.2)); od.append(d)
cen=np.array(cen); od=np.array(od)
for _ in range(5): cen=(np.roll(cen,1,0)+2*cen+np.roll(cen,-1,0))/4
tv=verts(Tt); 
tj=np.zeros((len(tv),4),int); tw=np.zeros((len(tv),4)); gi={g.index:names.index(g.name) for g in Tt.vertex_groups}
for i,vv in enumerate(Tt.data.vertices):
    l=sorted(((g.weight,gi[g.group]) for g in vv.groups),reverse=True)[:4]
    for q,(w,j) in enumerate(l): tj[i,q]=j; tw[i,q]=w
tw/=np.maximum(tw.sum(1,keepdims=True),1e-6)
BAGOFF=1
# ---------- sandals
ft=bvh(full)
for s in('Left','Right'):
    sd=1 if s=='Left' else -1; fv=fullV[(fullV[:,2]<.05)&(fullV[:,0]*sd>0)]; c0=fv[:,:2].mean(0); m_=22; r=[]
    ank=cv(BI[s+'Foot'][2]); toe=cv(BI[s+'ToeBase'][2]); ax=(toe-ank)[:2]; ax/=np.linalg.norm(ax); pr=np.array([-ax[1],ax[0]])
    for i in range(m_):
        a=2*math.pi*i/m_; d=np.array([math.cos(a),math.sin(a)]); r.append(((fv[:,:2]-c0)@d).max())
    # support function -> hull outline
    hull=[]; 
    for i in range(m_):
        a=2*math.pi*i/m_; d=np.array([math.cos(a),math.sin(a)]); hull.append(fv[((fv[:,:2]-c0)@d).argmax(),:2]+d*.007)
    hull=np.array(hull); 
    for _ in range(2): hull=(np.roll(hull,1,0)+2*hull+np.roll(hull,-1,0))/4
    zb,zt=-.014,.004; vs=[[*p,zb] for p in hull]+[[*p,zt] for p in hull]+[[*c0,zb],[*c0,zt]]; F=[]
    for i in range(m_): j=(i+1)%m_; F+=[[i,j,m_+j],[i,m_+j,m_+i],[2*m_,j,i],[2*m_+1,m_+i,m_+j]]
    vs=np.array(vs,float); prog=((vs[:,:2]-ank[:2])@ax)/np.linalg.norm((toe-ank)[:2])
    tw_=np.clip((prog-.85)*4,0,1); jw=(np.tile([names.index(s+'Foot'),names.index(s+'ToeBase'),0,0],(len(vs),1)),np.stack([1-tw_,tw_,0*tw_,0*tw_],1))
    parts.append(obj('sole'+s,np.stack([vs[:,0],vs[:,2],-vs[:,1]],1),F,None,*jw,lea2,smooth=False))
    def loop(o,e1,e2,hw,name,far=.16,nn_=16,zmin=-.004):
        e1=np.array(e1,float); e1/=np.linalg.norm(e1); e2=np.array(e2,float); e2/=np.linalg.norm(e2); w=np.cross(e1,e2); c=[];q=[]
        for i in range(nn_):
            a=2*math.pi*i/nn_; d=e1*math.cos(a)+e2*math.sin(a); h=ft.ray_cast(Vector(o+d*far),Vector(-d),far); 
            if h[0] is None or (np.array(h[0])-o)@d<0: c.append(c[-1] if c else o+d*.03)
            else: c.append(np.array(h[0]))
            q.append(d)
        c=np.array(c); q=np.array(q)
        for _ in range(2): c=(np.roll(c,1,0)+2*c+np.roll(c,-1,0))/4
        c=c+q*.0015; c[:,2]=np.maximum(c[:,2],zmin); parts.append(tube(name+s,c,np.tile(w*hw,(nn_,1)),q,leather,thick=.0035))
    up=np.array([0,0,1.]); p3=np.array([*pr,0]); a3=np.array([*ax,0]); fl=toe-ank
    mid=lambda t,z:np.array([*(ank[:2]+(toe-ank)[:2]*t),z])
    loop(mid(.98,.022),p3,up,.010,'st1'); loop(mid(.62,.035),p3,up+a3*.25,.009,'st2')
    loop(ank+np.array([0,0,.035]),p3,a3,.008,'an1')
log('leather')
# ---------- face & hair
def px_mat(kind,id,**k): return mat(kind,tex=img(D+'textures/%s-%s.webp'%(kind,id),kind),alpha=True,**k)
eye=hf.proxy(P,'eyes','high-poly'); ei=mat('eyes',tex=img(D+'eyes/brownlight.webp','eyes'),rough=.18,alpha=True); parts.append(obj('eyes',eye['P'],eye['F'],eye['UV'],eye['J'],eye['W'],ei))
def tint(name,f,c,g=1.):
    i=img(f,name); p=np.empty(i.size[0]*i.size[1]*4,np.float32); i.pixels.foreach_get(p); p=p.reshape(-1,4); L=p[:,:3].mean(1,keepdims=True); mx=np.percentile(L[p[:,3]>.5],95); p[:,:3]=np.clip((L/mx)**g*np.array(c,np.float32),0,1); i.pixels.foreach_set(p.ravel()); i.pack(); return i
HAIR=CF['hair']; hc=CF['hc']
hr=hf.proxy(P,'hair',HAIR); hm=mat('hair',tex=tint('hair',D+'textures/hair-%s.webp'%HAIR,hc),alpha=True,rough=.6,double=True); hairo=obj('hair',hr['P'],hr['F'],hr['UV'],hr['J'],hr['W'],hm); parts.append(hairo)
for k_,i_ in(('eyebrows','eyebrow010'),):
    e=hf.proxy(P,k_,i_); parts.append(obj(k_,e['P'],e['F'],e['UV'],e['J'],e['W'],mat(k_,tex=tint(k_,D+'textures/%s-%s.webp'%(k_,i_),tuple(v*.75 for v in hc)),alpha=True,rough=.8,double=True)))
# headband
hd=cv(BI['Head'][2]); top=fullV[:,2].max(); hbv=bvh(hairo); o=np.array([0,hd[1]-.012,top-.075]); m_=72; c=[];q=[]; tl=.16
for i in range(m_):
    a=2*math.pi*i/m_; d=np.array([math.sin(a),-math.cos(a),0]); d[2]=-tl*d[1]; d/=np.linalg.norm(d); r=.07
    for t in(hbv,ft):
        h=t.ray_cast(Vector(o+d*.3),Vector(-d),.3)
        if h[0]: r=max(r,(np.array(h[0])-o)@d)
    c.append(r); q.append(d)
c=np.array(c); q=np.array(q); c=np.minimum(c,np.median(c)*1.3)
for _ in range(8): c=(np.roll(c,1)+2*c+np.roll(c,-1))/4
headtop=top
if 0: parts.append(tube('band',o+q*(c+.0115)[:,None],np.tile([0,0,.0105],(m_,1)),q,leather,thick=.005,follow=one('Head')))

hd=cv(BI['Head'][2]); hbv=bvh(hairo); o=np.array([0,hd[1]-.012,headtop-.075])
CF0=CF
# curls: tapered twisted locks growing out of the short hair
rng=np.random.RandomState(11)
ti=bpy.data.images.new('lock',64,256); s1=rng.rand(64); s1=(s1+np.roll(s1,1))/2; g_=np.linspace(0,1,256)[:,None]
sh_=(.50+.50*s1[None,:])*(.72+.28*np.sin(g_*7+s1[None,:]*1.5)); lk=np.ones((256,64,4),np.float32); lk[:,:,:3]=np.clip(sh_[:,:,None]*np.minimum(np.array(CF0['hc'])*2.6,[.80,.77,.71]),0,1); ti.pixels.foreach_set(lk.ravel()); ti.pack()
me=hairo.data; me.calc_loop_triangles(); hv=verts(hairo); tr_=np.array([t.vertices[:] for t in me.loop_triangles]); a_,b_,c_=hv[tr_[:,0]],hv[tr_[:,1]],hv[tr_[:,2]]
ar=np.linalg.norm(np.cross(b_-a_,c_-a_),axis=1); hc0=o.copy(); hc0[2]-=.005; CV=[];CFl=[];CU=[];CC=[]
NL,l0_,l1_,crl,wd=CF0['locks']; made=0; pts_=[]
brow=cv(BI['Head'][2])[2]; 
while made<NL:
    t=rng.choice(len(ar),p=ar/ar.sum()); u_,v_=rng.rand(2); 
    if u_+v_>1: u_,v_=1-u_,1-v_
    p=a_[t]+(b_[t]-a_[t])*u_+(c_[t]-a_[t])*v_; n_=p-hc0; n_/=np.linalg.norm(n_)
    front=-n_[1]; zmin=o[2]+.030 if front>.35 else o[2]-.055 if front<-.1 else o[2]-.02
    if p[2]<zmin or any(np.linalg.norm(p-q_)<.0105 for q_ in pts_): 
        if rng.rand()<.97: continue
        if p[2]<zmin: continue
    pts_.append(p); made+=1
    dn=np.array([0,0,-1.]); tan_=dn-n_*(dn@n_); 
    if np.linalg.norm(tan_)<.25: tan_=np.array([rng.randn(),-.8+rng.randn()*.6,0]); tan_-=n_*(tan_@n_)
    tan_/=np.linalg.norm(tan_); sw=np.cross(n_,tan_); an_=rng.randn()*.75; d_=tan_*math.cos(an_)+sw*math.sin(an_); sd_=np.cross(n_,d_)
    L=rng.uniform(l0_,l1_)*(1.0 if front<.05 else .36 if l1_>.07 else .8); cr=rng.uniform(.005,.0095)*crl; tw=rng.choice([-1,1])*rng.uniform(1.0,1.7)*2*math.pi; w0=rng.uniform(.0078,.012)*wd; ph=rng.rand()*6; sg=8; tone=rng.uniform(.62,1.18); b0=len(CV); uo=rng.rand()*.5
    lift=rng.uniform(.010,.019)
    if l1_>.07 and KEY not in('david','joseph','moses','joshua','elijah','daniel'):      # 긴 머리: 앞쪽 가닥은 옆과 뒤로 넘기고, 얼굴을 지나는 가닥은 심지 않는다
        if front>-.05:
            dn=np.array([(1 if p[0]>=0 else -1)*(1.1 if abs(p[0])>.012 else 1.1*rng.choice([-1,1])),.75,-.45]); d_=dn-n_*(dn@n_)*.95; d_/=np.linalg.norm(d_); sd_=np.cross(n_,d_); L=rng.uniform(l0_,l1_)*.8
        bad=False
        for q in np.linspace(.15,1,8):
            cen=p+d_*L*q*(1-.18*q)+n_*lift*math.sin(math.pi*min(1,q*1.15))-np.array([0,0,L*.55*q*q])
            if cen[1]<o[1]-.035 and abs(cen[0])<.082 and cen[2]<o[2]+.022: bad=True
        if bad: 
            made-=1; miss=globals().get('miss',0)+1
            if miss>40000: break
            continue
    for i in range(sg):
        q=i/(sg-1); cen=p-n_*.006+d_*L*q*(1-.18*q)+n_*lift*math.sin(math.pi*min(1,q*1.15))-np.array([0,0,L*.55*q*q if l1_>.07 else 0])+(sd_*math.cos(ph+tw*q)+n_*math.sin(ph+tw*q))*cr*q**.6
        w_=w0*(1-q**2.6)*(.55+.45*min(1,q*4))+.0004; ra=ph+tw*q*.5; s2=sd_*math.cos(ra*.35)+n_*math.sin(ra*.35)*.5; o2=np.cross(d_,s2); o2*=np.sign(o2@n_) or 1
        for k_,(x_,h_) in enumerate(((-1,0),(-.45,.62),(.45,.62),(1,0))): CV.append(cen+s2*w_*x_+o2*w_*h_); CU.append((uo+.5*(k_/3),q)); CC.append(tone*(.42+.58*min(1,q*2.2)))
        if i:
            for k_ in range(3): x0=b0+(i-1)*4+k_; CFl+=[[x0,x0+4,x0+5],[x0,x0+5,x0+1]]
CV=np.array(CV); jj,ww=one('Head')(CV); locks=obj('locks',np.stack([CV[:,0],CV[:,2],-CV[:,1]],1),CFl,CU,jj,ww,mat('locks',tex=ti,rough=.5,double=True)); parts.append(locks); lockh=np.array(CC)
CF=CF0
rng=np.random.RandomState(11); lockc=None; EY=np.array([eye['P'][:,0]*0,-eye['P'][:,2],eye['P'][:,1]]).T.mean(0); hs=(headtop-EY[2])/.118
fme=bpy.data.objects['full'].data; fme.calc_loop_triangles(); hv=verts(bpy.data.objects['full']); tr_=np.array([t.vertices[:] for t in fme.loop_triangles]); a_,b_,c_=hv[tr_[:,0]],hv[tr_[:,1]],hv[tr_[:,2]]
hc0=np.array([0,hd[1]+.0,EY[2]-.02]); beardv=np.zeros(len(hv),bool)
def zone(p):
    z=(p[...,2]-EY[2])/hs; fy=(p[...,1]-hd[1])/hs; ax=np.abs(p[...,0])/hs
    jaw=(z<-.052)&(z>-.135)&(fy<-.012)&(ax<.078)&~((ax<.030)&(z>-.092)&(z<-.066)); cheek=(z<-.012)&(z>-.06)&(ax>.056)&(fy<-.018)&(fy>-.055); mus=(z<-.046)&(z>-.064)&(ax<.034)&(fy<-.05)
    return jaw&~((z>-.066)&(ax<.045)&(z<-.040)&False)&((z<-.066)|(ax>.040))|cheek|mus
if CF.get('beard'):
    NL,l0,l1=CF['beard']; ti=bpy.data.images.new('lock',32,128); s1=rng.rand(32); s1=(s1+np.roll(s1,1))/2; g_=np.linspace(0,1,128)[:,None]; lk=np.ones((128,32,4),np.float32); lk[:,:,:3]=np.clip(((.55+.6*s1[None,:])*(.8+.2*np.sin(g_*9+s1[None,:]*2)))[:,:,None]*np.array(hc)*1.25,0,1); ti.pixels.foreach_set(lk.ravel()); ti.pack()
    cen_=(a_+b_+c_)/3; ok_=zone(cen_); a_,b_,c_=a_[ok_],b_[ok_],c_[ok_]; ar=np.linalg.norm(np.cross(b_-a_,c_-a_),axis=1); print('beard tris',ok_.sum()); CV=[];CFc=[];CU=[];CC=[]
    for _ in range(NL):
        t=rng.choice(len(ar),p=ar/ar.sum()); u_,v_=rng.rand(2)
        if u_+v_>1: u_,v_=1-u_,1-v_
        p=a_[t]+(b_[t]-a_[t])*u_+(c_[t]-a_[t])*v_; n_=np.cross(b_[t]-a_[t],c_[t]-a_[t]); n_/=np.linalg.norm(n_)+1e-9
        if n_@(p-hc0)<0: n_=-n_
        z=(p[2]-EY[2])/hs; fy=(p[1]-hd[1])/hs; mus=z>-.066 and abs(p[0])<.036*hs; chk=z>-.06 and not mus
        dn=np.array([np.sign(p[0])*(.9 if mus else -.12)+rng.randn()*.18,-.25 if not chk else 0,-1.]); d_=dn-n_*(dn@n_)*(.9 if (chk or mus) else .55); d_/=np.linalg.norm(d_); sd_=np.cross(n_,d_); sd_/=np.linalg.norm(sd_)
        L=rng.uniform(l0,l1)*(.42 if mus else .38 if chk else (.55+.45*min(1,max(0,-fy-.03)/.05)))*hs; w0=rng.uniform(.0045,.0085)*hs*(.8 if mus else 1); b0=len(CV); uo=rng.rand()*.6; tone=rng.uniform(.65,1.2); wv=rng.uniform(-.004,.004); sg=4
        for i in range(sg):
            q=i/(sg-1); cen=p-n_*.003+d_*L*q+n_*(.0055*math.sin(math.pi*min(1,q*1.3)))+sd_*wv*math.sin(q*5)+np.array([0,0,-.012*q*q*(l1/.06)]); w_=w0*(1-q**2.2)+.0004
            for k_,(x_,h_) in enumerate(((-1,0),(0,.55),(1,0))): CV.append(cen+sd_*w_*x_+n_*w_*h_); CU.append((uo+.4*(k_/2),q)); CC.append(tone*(.6+.4*min(1,q*2)))
            if i:
                for k_ in range(2): x0=b0+(i-1)*3+k_; CFc+=[[x0,x0+3,x0+4],[x0,x0+4,x0+1]]
    CV=np.array(CV); jj,ww=one('Head')(CV); locks=obj('beard',np.stack([CV[:,0],CV[:,2],-CV[:,1]],1),CFc,CU,jj,ww,mat('beard',tex=ti,rough=.62,double=True)); parts.append(locks); lockc=np.array(CC)
# ---------- 겉옷(망토): 옷 뒤와 옆을 두껍게 한 겹 더
if CF.get('mantle'):
    mo=Tt.copy(); mo.data=Tt.data.copy(); mo.name='mantle'; col.objects.link(mo); mv=verts(mo); mn=np.array([v.normal[:] for v in mo.data.vertices]); neck=BI['Neck'][2][1]
    front=mv[:,1]<cy-.02; armz=np.abs(mv[:,0])>abs(sh['Left'][0])+(.012 if 'joseph'!=KEY else .012)
    kill=((mv[:,1]<cy+.055)&bool(CF.get('armor')))|(front&(np.abs(mv[:,0])<.075+.05*np.clip((waist-mv[:,2])/.6,0,1)))|(armz&(mv[:,2]>waist+.02))|(mv[:,2]>neck-.012)
    E2=np.array([e.vertices[:] for e in mo.data.edges]); up_=np.clip((mv[:,2]-(waist-.1))/.3,0,1); off=.011+.022*np.clip((neck-.10-mv[:,2])/.8,0,1); dr_=np.stack([mv[:,0],mv[:,1]-cy],1); dr_/=np.linalg.norm(dr_,axis=1,keepdims=True)+1e-9
    sgn=np.sign((mn[:,:2]*dr_).sum(1).mean()); mn*=sgn; print('mantle sign',sgn); n2=mn.copy(); n2[:,:2]=mn[:,:2]*.6+dr_*.4; off=off+(.022 if CF.get('armor') else 0); mv=mv+n2*off[:,None]; mv=lap(mv,E2,np.ones(len(mv),bool),.5,6); tb=bvh(Tt)
    for i,q in enumerate(mv):
        h=tb.find_nearest(Vector(q))
        if h[0]:
            nn=np.array(h[1])*sgn; e=(q-np.array(h[0]))@nn
            e_=.034 if CF.get('armor') else .011
            if e<e_: mv[i]=q+nn*(e_-e)
    mo.data.vertices.foreach_set('co',mv.ravel())
    bm=bmesh.new(); bm.from_mesh(mo.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if kill[v.index]],context='VERTS')
    for _ in range(14):
        nw={}
        for v in bm.verts:
            be=[e for e in v.link_edges if e.is_boundary]
            if len(be)==2: nw[v]=v.co*.4+(be[0].other_vert(v).co+be[1].other_vert(v).co)*.3
        for v,c_ in nw.items(): v.co=c_
    bm.to_mesh(mo.data); bm.free(); mo.data.materials.clear(); mo.data.materials.append(mat('mantle',tex=cl,rough=.95,nrm=cln,double=True)); parts.append(mo)
if CF.get('armor'):
    ao=Tt.copy(); ao.data=Tt.data.copy(); ao.name='armor'; col.objects.link(ao); av=verts(ao); an=np.array([v.normal[:] for v in ao.data.vertices]); nk_=BI['Neck'][2][1]; dr_=np.stack([av[:,0],av[:,1]-cy],1); dr_/=np.linalg.norm(dr_,axis=1,keepdims=True)+1e-9
    sg_=np.sign((an[:,:2]*dr_).sum(1).mean()); shx=abs(sh['Left'][0]); kl=(av[:,2]>nk_-.035-.25*np.clip(.06-np.abs(av[:,0]),0,1))|(av[:,2]<waist+.004)|(np.abs(av[:,0])>shx+.012); E2=np.array([e.vertices[:] for e in ao.data.edges])
    a2=lap(av,E2,np.ones(len(av),bool),.6,10); a2=a2+an*sg_*.016; tb=bvh(Tt)
    for i,q in enumerate(a2):
        h=tb.find_nearest(Vector(q))
        if h[0]:
            nn=np.array(h[1])*sg_; e=(q-np.array(h[0]))@nn
            if e<.014: a2[i]=q+nn*(.014-e)
    ao.data.vertices.foreach_set('co',a2.ravel()); bm=bmesh.new(); bm.from_mesh(ao.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if kl[v.index]],context='VERTS')
    for _ in range(12):
        nw={}
        for v in bm.verts:
            be=[e for e in v.link_edges if e.is_boundary]
            if len(be)==2: nw[v]=v.co*.4+(be[0].other_vert(v).co+be[1].other_vert(v).co)*.3
        for v,c_ in nw.items(): v.co=c_
    bm.to_mesh(ao.data); bm.free(); ao.data.materials.clear(); ao.data.materials.append(mat('armor',(.35,.24,.14),rough=.6,double=True)); parts.append(ao)
# ---------- 머리 덮개: 천을 머리 위에 떨어뜨려 자연스럽게
W0,D0=(.86,.80) if CF.get('fem') else (.74,.66); nx,ny=54,50; yf=EY[1]-.048*hs; zt=headtop+.012; gv=[];gf=[];gu=[]
for j_ in range(ny):
    for i_ in range(nx): gv.append((-W0/2+W0*i_/(nx-1),zt,-(yf+D0*j_/(ny-1)))); gu.append((i_/(nx-1)*3,j_/(ny-1)*3))
for j_ in range(ny-1):
    for i_ in range(nx-1): a=j_*nx+i_; gf+=[[a,a+1,a+nx+1],[a,a+nx+1,a+nx]]
cov=obj('cover',np.array(gv),gf,gu,None,None,mat('cover',tex=cl,rough=.93,nrm=cln,double=True))
cp=cov.vertex_groups.new(name='pin')
for i_,q in enumerate(gv):
    if math.hypot(q[0],-q[2]-hd[1]+.02)<.05: cp.add([i_],1,'REPLACE')
cbm=bmesh.new()
for q in [bpy.data.objects['full'],Tt]+([bpy.data.objects['mantle']] if CF.get('mantle') else []): cbm.from_mesh(q.data)
bmesh.ops.delete(cbm,geom=[v for v in cbm.verts if v.co.z<waist-.05 or abs(v.co.x)>.30],context='VERTS')
cme=bpy.data.meshes.new('colm'); cbm.to_mesh(cme); cbm.free(); colo=bpy.data.objects.new('colm',cme); col.objects.link(colo)
dd=colo.modifiers.new('d','DECIMATE'); dd.ratio=.25; bpy.context.view_layer.update(); m2=bpy.data.meshes.new_from_object(colo.evaluated_get(bpy.context.evaluated_depsgraph_get())); colo.modifiers.clear(); colo.data=m2; print('coll',len(m2.polygons))
for q in bpy.data.objects:
    for md in list(q.modifiers):
        if md.type=='COLLISION': q.modifiers.remove(md)
colo.modifiers.new('c','COLLISION'); colo.collision.use_culling=False; colo.collision.thickness_outer=.009; colo.collision.cloth_friction=20
c=cov.modifiers.new('cloth','CLOTH'); st=c.settings; st.quality=6; st.mass=.22; st.vertex_group_mass='pin'; st.tension_stiffness=14; st.compression_stiffness=10; st.shear_stiffness=4; st.bending_stiffness=.6; st.air_damping=2.5; c.collision_settings.distance_min=.005
c.point_cache.frame_end=60; sc.frame_end=60
for f in range(1,61): sc.frame_set(f)
dg=bpy.context.evaluated_depsgraph_get(); ev=cov.evaluated_get(dg); a=np.empty(len(ev.data.vertices)*3); ev.data.vertices.foreach_get('co',a); a=a.reshape(-1,3); cov.modifiers.clear(); cov.vertex_groups.clear(); bpy.data.objects.remove(colo); log('coversim')
E2=np.array([e.vertices[:] for e in cov.data.edges]); a=lap(a,E2,np.ones(len(a),bool),.5,2)
on=a-np.array([0,hd[1],EY[2]]); on/=np.linalg.norm(on,axis=1,keepdims=True); a+=on*.004; cov.data.vertices.foreach_set('co',a.ravel()); cov.data.update()
nk=BI['Neck'][2][1]; tt=np.clip((a[:,2]-(nk-.03))/.09,0,1); tt=tt*tt*(3-2*tt); skin(cov,np.tile([names.index('Head'),names.index('Spine2'),0,0],(len(a),1)),np.stack([tt,1-tt,0*tt,0*tt],1)); parts.append(cov)
if not CF.get('fem'):
    cb=bvh(cov); c=[];q=[]; m_=36; o=np.array([0,hd[1]-.012,EY[2]+.052*hs])
    for i in range(m_):
        an_=2*math.pi*i/m_; d=np.array([math.sin(an_),-math.cos(an_),0]); d[2]=-.12*d[1]; d/=np.linalg.norm(d); h=cb.ray_cast(Vector(o+d*.3),Vector(-d),.3); c.append((np.array(h[0])-o)@d if h[0] else .1); q.append(d)
    c=np.array(c); q=np.array(q); c=np.minimum(c,np.median(c)*1.25)
    for _ in range(3): c=(np.roll(c,1)+2*c+np.roll(c,-1))/4
    parts.append(tube('cord',o+q*(c+.002)[:,None],np.tile([0,0,.009],(m_,1)),q,mat('cord',(.05,.03,.02),rough=.9,double=True),thick=.008,follow=one('Head')))
for n_ in('cover','cord'):
    for p in [p for p in parts if p.name==n_]: parts.remove(p); bpy.data.objects.remove(p)
log('cover')
bzone=zone(verts(body)) if CF.get('beard') else None
bpy.data.objects.remove(full)
# ---------- cloth tint
tv=verts(Tt); nrm_=np.array([v.normal[:] for v in Tt.data.vertices]); E_=np.array([e.vertices[:] for e in Tt.data.edges]); cur=np.zeros(len(tv)); nn_=np.zeros(len(tv))
for a_,b_ in((0,1),(1,0)): np.add.at(cur,E_[:,a_],((tv[E_[:,b_]]-tv[E_[:,a_]])*nrm_[E_[:,a_]]).sum(1)); np.add.at(nn_,E_[:,a_],1)
cur/=np.maximum(nn_,1); cur=lap(cur[:,None],E_,np.ones(len(cur),bool),.6,4)[:,0]; cur=np.clip(cur/np.percentile(np.abs(cur),90),-1,1)
rng=np.random.RandomState(3); no=lap(rng.rand(len(tv),1)-.5,E_,np.ones(len(tv),bool),.7,60)[:,0]; no/=np.abs(no).max()
dirt=.6*np.clip((hem+.17-tv[:,2])/.17+no*.35,0,1)**1.5
col_=np.array([.92,.90,.86])*(1-.30*np.clip(cur,0,1)+.06*np.clip(-cur,0,1)+.07*no)[:,None]; col_=col_*(1-dirt[:,None]*.5)+np.array([.26,.165,.085])*dirt[:,None]*.5
for p in [body]+parts:
    at=p.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); n_=len(p.data.vertices); c4=np.ones((n_,4),np.float32)
    if p is Tt: c4[:,:3]=col_
    if p.name=='locks': c4[:,:3]=lockh[:,None]
    if p.name=='beard': c4[:,:3]=lockc[:,None]
    if p is body and bzone is not None: c4[bzone,:3]=np.array(hc)*1.1+.12
    at.data.foreach_set('color',c4.ravel())
# ---------- finish
for p in [body]+parts:
    if p.name=='tunic':
        dm=p.modifiers.new('d','DECIMATE'); dm.ratio=.5
        pass
    if p.name in('cover','mantle','armor'): p.modifiers.new('d','DECIMATE').ratio=.5
    if p.name=='body':
        g=p.vertex_groups.new(name='lo'); zz=verts(p)[:,2]; g.add([int(i) for i in np.where(zz>BI['Neck'][2][1]+.02)[0]],1,'REPLACE')
        dm=p.modifiers.new('d','DECIMATE'); dm.ratio=.6; dm.vertex_group='lo'; dm.invert_vertex_group=True; dm.vertex_group_factor=4
    if p.name in('eyes','cord'): p.modifiers.new('d','DECIMATE').ratio=.35
    if p.name not in('tunic','cover','mantle','armor','body','eyes','cord','beard','locks','hair','eyebrows'): p.modifiers.new('d','DECIMATE').ratio=.35
allp=[body]+parts
dg=bpy.context.evaluated_depsgraph_get()
for p in allp:
    if p.modifiers: 
        me=bpy.data.meshes.new_from_object(p.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg); p.modifiers.clear(); p.data=me
bpy.ops.object.select_all(action='DESELECT')
for p in parts: 
    if p.name not in('beard','locks','hair','eyes','eyebrows','cover','mantle','armor','cord'): p.select_set(True)
for p in allp: 
    p.location.z=0; 
bpy.context.view_layer.objects.active=Tt
for p in bpy.context.selected_objects:
    if not p.data.uv_layers: 
        l=p.data.uv_layers.new(name='UVMap')
bpy.ops.object.join(); Tt.name='clothes'
allp=[body,Tt]+[bpy.data.objects[n] for n in('beard','locks','eyes','hair','eyebrows','cover','mantle','armor','cord') if n in bpy.data.objects]
for p in allp:
    for n in('lo','pin'):
        if n in p.vertex_groups: p.vertex_groups.remove(p.vertex_groups[n])
for p in allp: p.parent=arm; m=p.modifiers.new('a','ARMATURE'); m.object=arm
arm.location.z=.014
tris=0
for p in allp: p.data.calc_loop_triangles(); tris+=len(p.data.loop_triangles); print(p.name,len(p.data.loop_triangles))
print('TRIS',tris)
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_yup=True,export_animations=False,export_apply=False,export_tangents=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_active_vertex_color_when_no_material=True)
import os; log('done',os.path.getsize(OUT)/1e6)
