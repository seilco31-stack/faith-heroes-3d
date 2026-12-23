import bpy,bmesh,numpy as np,sys,math,time
sys.path.insert(0,'/root/g3d/mk'); import hf
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
T0=time.time()
def log(*a): print('%.0fs'%(time.time()-T0),*a,flush=True)
import os
OUT=os.environ.get('OUT','/root/g3d/game/models/david.glb')
MAC={'macro/sexM':1,'macro/muscleUpM':.22,'macro/weightDownM':.12,'macro/heightDownM':.05,'macro/ageYoungM':1,'macro/proportionsUpM':.55,'macro/caucasianM':.62,'macro/africanM':.2,'macro/asianM':.18}
DET={'eyes/l-eye-scale-incr':.3,'eyes/r-eye-scale-incr':.3,'nose/nose-hump-incr':.12,'head/head-oval':.3,'chin/chin-width-decr':.15,'mouth/mouth-angles-up':.25,'expr/eyebrows-left-down':.06,'expr/eyebrows-right-down':.06,'expr/mouth-corner-puller':.12}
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
hem=.485*H/1.74; 
tun=hf.proxy(P,'clothes','jalabiya01')
elbow={s:BI[s+'ForeArm'][2] for s in('Left','Right')}; sh={s:BI[s+'Arm'][2] for s in('Left','Right')}
hid=np.zeros(hf.N,bool)
for a,c in tun['m']['deleteVerts']: hid[a:c+1]=True
hid&=P[:,1]>hem+.10
for s in('Left','Right'):
    d=elbow[s]-sh[s]; L=np.linalg.norm(d); d/=L; t=(P-sh[s])@d; side=1 if s=='Left' else -1
    hid&=~((P[:,0]*side>abs(sh[s][0])+.0)&(t>L*.62))
keep=~(hid[mh][b['F']].any(1)); 
tan=img(D+'skins/young_caucasian_male_2k.webp','skin')
px=np.empty(tan.size[0]*tan.size[1]*4,np.float32); tan.pixels.foreach_get(px); px=px.reshape(-1,4)
px[:,:3]=np.clip(px[:,:3]*np.array([.93,.845,.76],np.float32),0,1)          # Mediterranean, sun-tanned
tan.pixels.foreach_set(px.ravel()); tan.scale(1024,1024); tan.pack()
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
    A,E=Vector(cv(sh[s])),Vector(cv(elbow[s])); d=(E-A).normalized(); side=1 if s=='Left' else -1
    cut(A+d*((E-A).length*.86),d,lambda c,side=side,A=A:c.x*side>abs(A.x)+.02)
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
    w=max(math.exp(-(dz[i]/.03)**2),1. if V[i,2]>BI['Neck'][2][1]-.035 else 0.)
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
print('drape move',np.abs(a-V).mean(),a.min(0),a.max(0)); V=a
Tt.data.vertices.foreach_set('co',V.ravel()); Tt.data.update(); log('cloth')
cl=img(D+'textures/fabric-cotton.webp','linen'); cln=img(D+'textures/fabric-cotton_n.webp','linen_n','Non-Color')
linen=mat('linen',tex=cl,rough=.93,nrm=cln,double=True,nstr=.9); Tt.data.materials.append(linen)
Tt.data.polygons.foreach_set('use_smooth',[True]*len(Tt.data.polygons))
JW=(b['J'],b['W']); Bz=cv(BV)
tb=bvh(Tt)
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
parts.append(tube('strap',cen+od*.004,np.tile(nn*.014,(m_,1)),od,leather,thick=.005,follow=lambda vs:near(vs,tv,tj,tw)))
# bag
bmb=bmesh.new(); bmesh.ops.create_cube(bmb,size=1); 
for vv in bmb.verts:
    vv.co=Vector((vv.co.x*.07,vv.co.y*.185,vv.co.z*.165))
    if vv.co.z>0: vv.co.x*=.45; vv.co.y*=.86
bme=bpy.data.meshes.new('bag'); bmb.to_mesh(bme); bmb.free(); bag=bpy.data.objects.new('bag',bme); col.objects.link(bag)
s=bag.modifiers.new('s','SUBSURF'); s.levels=3; bpy.context.view_layer.objects.active=bag; bpy.ops.object.modifier_apply({'object':bag} if 0 else 'EXEC_DEFAULT',modifier='s') if 0 else None
dg=bpy.context.evaluated_depsgraph_get(); me2=bpy.data.meshes.new_from_object(bag.evaluated_get(dg)); bpy.data.objects.remove(bag)
bv=np.array([v.co[:] for v in me2.vertices]); hz=waist-.155; hh=tb.ray_cast(Vector((1,cy+.01,hz)),Vector((-1,0,0))); bx=hh[0].x if hh[0] else .2
flap=(bv[:,2]>-.012)&(bv[:,0]>.0); 
bv2=bv.copy(); bv2[flap,0]+=.007
bv2+=np.array([bx+.024,cy+.01,hz]); F=[]; Ff=[]
for p in me2.polygons:
    q=list(p.vertices); t=[[q[0],q[i],q[i+1]] for i in range(1,len(q)-1)]; (Ff if all(flap[i] for i in q) else F).extend(t)
y=np.stack([bv2[:,0],bv2[:,2],-bv2[:,1]],1); hb=one('Hips')(bv2)
parts+= [obj('bag',y,F,None,*hb,leather),obj('flap',y,Ff,None,*hb,lea2)]
# ---------- sandals
ft=bvh(full)
for s in('Left','Right'):
    sd=1 if s=='Left' else -1; fv=fullV[(fullV[:,2]<.05)&(fullV[:,0]*sd>0)]; c0=fv[:,:2].mean(0); m_=48; r=[]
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
    def loop(o,e1,e2,hw,name,far=.16,nn_=40,zmin=-.004):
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
    loop(ank+np.array([0,0,.035]),p3,a3,.008,'an1'); loop(ank+np.array([0,0,.01])+a3*.012,p3,a3*.8+up*.55,.007,'an2')
    kn=cv(BI[s+'Leg'][2]); up1=ank+(kn-ank)*.34; loop(ank+(kn-ank)*.21,p3*.9+up*.42,a3,.006,'cr1'); loop(ank+(kn-ank)*.21,p3*.9-up*.42,a3,.006,'cr2'); loop(up1,p3,a3,.008,'an3')
log('leather')
# ---------- face & hair
def px_mat(kind,id,**k): return mat(kind,tex=img(D+'textures/%s-%s.webp'%(kind,id),kind),alpha=True,**k)
eye=hf.proxy(P,'eyes','high-poly'); ei=mat('eyes',tex=img(D+'eyes/brownlight.webp','eyes'),rough=.18,alpha=True); parts.append(obj('eyes',eye['P'],eye['F'],eye['UV'],eye['J'],eye['W'],ei))
def tint(name,f,c,g=1.):
    i=img(f,name); p=np.empty(i.size[0]*i.size[1]*4,np.float32); i.pixels.foreach_get(p); p=p.reshape(-1,4); L=p[:,:3].mean(1,keepdims=True); mx=np.percentile(L[p[:,3]>.5],95); p[:,:3]=np.clip((L/mx)**g*np.array(c,np.float32),0,1); i.pixels.foreach_set(p.ravel()); i.pack(); return i
HAIR=sys.argv[2] if len(sys.argv)>2 else 'culturalibre_hair_02'; hc=(.27,.145,.08)
hr=hf.proxy(P,'hair',HAIR); hm=mat('hair',tex=tint('hair',D+'textures/hair-%s.webp'%HAIR,hc),alpha=True,rough=.6,double=True); hairo=obj('hair',hr['P'],hr['F'],hr['UV'],hr['J'],hr['W'],hm); parts.append(hairo)
for k_,i_ in(('eyebrows','eyebrow010'),('eyelashes','eyelashes01')):
    e=hf.proxy(P,k_,i_); parts.append(obj(k_,e['P'],e['F'],e['UV'],e['J'],e['W'],mat(k_,tex=tint(k_,D+'textures/%s-%s.webp'%(k_,i_),(.10,.055,.035)),alpha=True,rough=.8,double=True)))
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
if '--noband' not in sys.argv: parts.append(tube('band',o+q*(c+.0115)[:,None],np.tile([0,0,.0105],(m_,1)),q,leather,thick=.005,follow=one('Head')))
# curls: tapered twisted locks growing out of the short hair
rng=np.random.RandomState(11)
ti=bpy.data.images.new('lock',64,256); s1=rng.rand(64); s1=(s1+np.roll(s1,1))/2; g_=np.linspace(0,1,256)[:,None]
sh_=(.50+.50*s1[None,:])*(.72+.28*np.sin(g_*7+s1[None,:]*1.5)); lk=np.ones((256,64,4),np.float32); lk[:,:,:3]=np.clip(sh_[:,:,None]*np.array([.43,.235,.125])*1.45,0,1); ti.pixels.foreach_set(lk.ravel()); ti.pack()
me=hairo.data; me.calc_loop_triangles(); hv=verts(hairo); tr_=np.array([t.vertices[:] for t in me.loop_triangles]); a_,b_,c_=hv[tr_[:,0]],hv[tr_[:,1]],hv[tr_[:,2]]
ar=np.linalg.norm(np.cross(b_-a_,c_-a_),axis=1); hc0=o.copy(); hc0[2]-=.005; CV=[];CF=[];CU=[];CC=[]
NL=int(os.environ.get('LOCKS','250')); made=0; pts_=[]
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
    L=rng.uniform(.034,.056)*(1.0 if front<.35 else .8); cr=rng.uniform(.005,.0095); tw=rng.choice([-1,1])*rng.uniform(1.0,1.7)*2*math.pi; w0=rng.uniform(.0078,.012); ph=rng.rand()*6; sg=8; tone=rng.uniform(.62,1.18); b0=len(CV); uo=rng.rand()*.5
    lift=rng.uniform(.010,.019)
    for i in range(sg):
        q=i/(sg-1); cen=p-n_*.006+d_*L*q*(1-.18*q)+n_*lift*math.sin(math.pi*min(1,q*1.15))*1.0+(sd_*math.cos(ph+tw*q)+n_*math.sin(ph+tw*q))*cr*q**.6
        w_=w0*(1-q**2.6)*(.55+.45*min(1,q*4))+.0004; ra=ph+tw*q*.5; s2=sd_*math.cos(ra*.35)+n_*math.sin(ra*.35)*.5; o2=np.cross(d_,s2); o2*=np.sign(o2@n_) or 1
        for k_,(x_,h_) in enumerate(((-1,0),(-.45,.62),(.45,.62),(1,0))): CV.append(cen+s2*w_*x_+o2*w_*h_); CU.append((uo+.5*(k_/3),q)); CC.append(tone*(.42+.58*min(1,q*2.2)))
        if i:
            for k_ in range(3): x0=b0+(i-1)*4+k_; CF+=[[x0,x0+4,x0+5],[x0,x0+5,x0+1]]
CV=np.array(CV); jj,ww=one('Head')(CV); locks=obj('locks',np.stack([CV[:,0],CV[:,2],-CV[:,1]],1),CF,CU,jj,ww,mat('locks',tex=ti,rough=.5,double=True)); parts.append(locks); lockc=np.array(CC)
bpy.data.objects.remove(full)
# ---------- cloth tint
tv=verts(Tt); nrm_=np.array([v.normal[:] for v in Tt.data.vertices]); E_=np.array([e.vertices[:] for e in Tt.data.edges]); cur=np.zeros(len(tv)); nn_=np.zeros(len(tv))
for a_,b_ in((0,1),(1,0)): np.add.at(cur,E_[:,a_],((tv[E_[:,b_]]-tv[E_[:,a_]])*nrm_[E_[:,a_]]).sum(1)); np.add.at(nn_,E_[:,a_],1)
cur/=np.maximum(nn_,1); cur=lap(cur[:,None],E_,np.ones(len(cur),bool),.6,4)[:,0]; cur=np.clip(cur/np.percentile(np.abs(cur),90),-1,1)
rng=np.random.RandomState(3); no=lap(rng.rand(len(tv),1)-.5,E_,np.ones(len(tv),bool),.7,60)[:,0]; no/=np.abs(no).max()
dirt=np.clip((hem+.17-tv[:,2])/.17+no*.35,0,1)**1.5
col_=np.array([.60,.47,.31])*(1-.30*np.clip(cur,0,1)+.06*np.clip(-cur,0,1)+.07*no)[:,None]; col_=col_*(1-dirt[:,None]*.5)+np.array([.26,.165,.085])*dirt[:,None]*.5
for p in [body]+parts:
    at=p.data.color_attributes.new('Col','FLOAT_COLOR','POINT'); n_=len(p.data.vertices); c4=np.ones((n_,4),np.float32)
    if p is Tt: c4[:,:3]=col_
    if p.name=='locks': c4[:,:3]=lockc[:,None]
    at.data.foreach_set('color',c4.ravel())
# ---------- finish
for p in parts:
    if p.name=='tunic':
        dm=p.modifiers.new('d','DECIMATE'); dm.ratio=.5
        so=p.modifiers.new('s','SOLIDIFY'); so.thickness=.0035; so.offset=1; so.use_rim_only=True
allp=[body]+parts
dg=bpy.context.evaluated_depsgraph_get()
for p in allp:
    if p.modifiers: 
        me=bpy.data.meshes.new_from_object(p.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg); p.modifiers.clear(); p.data=me
bpy.ops.object.select_all(action='DESELECT')
for p in parts: 
    if p.name not in('locks','hair','eyes','eyebrows','eyelashes'): p.select_set(True)
for p in allp: 
    p.location.z=0; 
bpy.context.view_layer.objects.active=Tt
for p in bpy.context.selected_objects:
    if not p.data.uv_layers: 
        l=p.data.uv_layers.new(name='UVMap')
bpy.ops.object.join(); Tt.name='clothes'
allp=[body,Tt]+[bpy.data.objects[n] for n in('locks','eyes','hair','eyebrows','eyelashes')]
for p in allp: p.parent=arm; m=p.modifiers.new('a','ARMATURE'); m.object=arm
arm.location.z=.014
tris=0
for p in allp: p.data.calc_loop_triangles(); tris+=len(p.data.loop_triangles); print(p.name,len(p.data.loop_triangles))
print('TRIS',tris)
bpy.ops.export_scene.gltf(filepath=OUT,export_format='GLB',export_image_format='WEBP',export_image_quality=82,export_yup=True,export_animations=False,export_apply=False,export_tangents=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_active_vertex_color_when_no_material=True)
import os; log('done',os.path.getsize(OUT)/1e6)
