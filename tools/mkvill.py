# mk.py(다윗)를 바탕으로 주민용 스크립트 vill.py 를 만든다
s=open('mk.py').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:60]; s=s.replace(a,b,n)
i=s.index("OUT=os.environ"); j=s.index("P=hf.shape(MAC,DET)")
s=s[:i]+'''import json
KEY=sys.argv[2]; YM={'macro/sexM':1,'macro/ageYoungM':1,'macro/caucasianM':.6,'macro/africanM':.25,'macro/asianM':.15}; OM={**YM,'macro/ageYoungM':0,'macro/ageOldM':1}; F_=lambda d:{k[:-1]+'F':v for k,v in d.items()}
CF={
 'manA':dict(M={**YM,'macro/muscleUpM':.35,'macro/heightUpM':.05},D={'head/head-square':.25,'nose/nose-hump-incr':.25},skin='young_caucasian_male2',tint=(.86,.75,.66),hair='short02',hc=(.085,.055,.04),beard=(300,.022,.036),hem=.40,sl=1.55),
 'manB':dict(M={**YM,'macro/ageYoungM':.55,'macro/ageOldM':.25,'macro/weightUpM':.35,'macro/muscleUpM':.2},D={'head/head-round':.3,'nose/nose-hump-incr':.4,'nose/nose-scale-horiz-incr':.2},skin='middleage_caucasian_male',tint=(.88,.77,.68),hair='short02',hc=(.10,.07,.05),beard=(330,.035,.06),hem=.22,sl=1.7,mantle=1),
 'old':dict(M={**OM,'macro/weightDownM':.2,'macro/heightDownM':.12},D={'nose/nose-hump-incr':.4},skin='old_caucasian_male',tint=(.92,.82,.74),hair='short04',hc=(.80,.77,.72),beard=(300,.06,.105),hem=.16,sl=1.7,mantle=1),
 'womA':dict(M=F_({**YM,'macro/cupDownM':.2}),D={'head/head-oval':.4,'eyes/l-eye-scale-incr':.25,'eyes/r-eye-scale-incr':.25},skin='young_caucasian_female2',tint=(.92,.82,.73),hair='bob02',hc=(.12,.075,.05),hem=.10,sl=1.7,fem=1),
 'womB':dict(M=F_({**OM,'macro/weightUpM':.35,'macro/heightDownM':.15,'macro/cupDownM':.0}),D={},skin='old_caucasian_female',tint=(.93,.83,.75),hair='bob02',hc=(.62,.59,.55),hem=.10,sl=1.7,fem=1),
 'boy':dict(M={'macro/sexM':.35,'macro/sexF':.65,'macro/ageYoungF':.65,'macro/ageYoungM':.35,'macro/caucasianM':.35,'macro/caucasianF':.65,'macro/muscleDownM':.3,'macro/muscleDownF':.6,'macro/cupDownF':.65,'macro/weightDownF':.3},D={'head/head-round':.5,'eyes/l-eye-scale-incr':.6,'eyes/r-eye-scale-incr':.6},skin='young_caucasian_male',tint=(.95,.86,.77),hair='short01',hc=(.15,.09,.06),hem=.36,sl=1.2),
}[KEY]
OUT=os.environ.get('OUT','/root/g3d/env/glb/v_%s.glb'%KEY)
MAC={k:v for k,v in CF['M'].items() if k in hf.MO}; DET={k:v for k,v in CF['D'].items() if k in hf.MO}
'''+s[j:]
r("hem=.485*H/1.74; ","hem=CF['hem']*H/1.74; SL=CF['sl']")
r("hid&=P[:,1]>hem+.10","hid&=P[:,1]>hem+.14")
r("(t>L*.62))","(t>L*(SL-.24)))")
r("young_caucasian_male_2k.webp","'+CF['skin']+'_1k.webp") ; s=s.replace("""img(D+'skins/'+CF['skin']+'_1k.webp','skin')""","""img(D+'skins/'+CF['skin']+'_1k.webp','skin')""")
r("np.array([.93,.845,.76],np.float32)","np.array(CF['tint'],np.float32)"); r("tan.scale(1024,1024)","tan.scale(768,768)")
r("    A,E=Vector(cv(sh[s])),Vector(cv(elbow[s])); d=(E-A).normalized(); side=1 if s=='Left' else -1\n    cut(A+d*((E-A).length*.86),d,","    A,E=Vector(cv(sh[s])),Vector(cv(elbow[s])); W_=Vector(cv(BI[s+'Hand'][2])); L0=(E-A).length; side=1 if s=='Left' else -1\n    if SL>1: d=(W_-E).normalized(); q0=E+d*(L0*(SL-1))\n    else: d=(E-A).normalized(); q0=A+d*L0*SL\n    cut(q0,d,")
r("lambda c,side=side,A=A:c.x*side>abs(A.x)+.02)","lambda c,side=side,A=(E if SL>1 else A):c.x*side>abs(A.x)-(.02 if SL>1 else -.02))")
r("cl=img(D+'textures/fabric-cotton.webp','linen'); cln=img(D+'textures/fabric-cotton_n.webp','linen_n','Non-Color')","cl=img(D+'textures/fabric-cotton.webp','linen'); cln=img(D+'textures/fabric-cotton_n.webp','linen_n','Non-Color'); cl.scale(256,256); cln.scale(256,256)")
r("np.clip(E_","np.clip(E_") if 0 else None
# 가죽 끈·가방 빼고, 짚신 끈은 단순하게
i=s.index("parts.append(tube('strap'"); j=s.index("# ---------- sandals"); s=s[:i]+"BAGOFF=1\n"+s[j:]
s=s.replace("nn_=40","nn_=16").replace("m_=48; r=[]","m_=22; r=[]")
i=s.index("    loop(ank+np.array([0,0,.035])"); j=s.index("log('leather')"); s=s[:i]+"    loop(ank+np.array([0,0,.035]),p3,a3,.008,'an1')\n"+s[j:]
r("HAIR=sys.argv[2] if len(sys.argv)>2 else 'culturalibre_hair_02'; hc=(.27,.145,.08)","HAIR=CF['hair']; hc=CF['hc']")
s=s.replace("(.10,.055,.035)),alpha=True,rough=.8","tuple(v*.75 for v in hc)),alpha=True,rough=.8")
s=s.replace("('eyelashes','eyelashes01')","").replace("(('eyebrows','eyebrow010'),)","(('eyebrows','eyebrow010'),)")
r("if '--noband' not in sys.argv: parts.append(","headtop=top\nif 0: parts.append(")
# 곱슬 가닥 부분을 수염으로
i=s.index("# curls: tapered"); j=s.index("bpy.data.objects.remove(full)")
s=s[:i]+'''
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
    front=mv[:,1]<cy-.02; armz=np.abs(mv[:,0])>abs(sh['Left'][0])+.055
    kill=(front&(np.abs(mv[:,0])<.075+.05*np.clip((waist-mv[:,2])/.6,0,1)))|(armz&(mv[:,2]>waist+.02))|(mv[:,2]>neck-.012)
    E2=np.array([e.vertices[:] for e in mo.data.edges]); up_=np.clip((mv[:,2]-(waist-.1))/.3,0,1); off=.011+.022*np.clip((neck-.10-mv[:,2])/.8,0,1); dr_=np.stack([mv[:,0],mv[:,1]-cy],1); dr_/=np.linalg.norm(dr_,axis=1,keepdims=True)+1e-9
    sgn=np.sign((mn[:,:2]*dr_).sum(1).mean()); mn*=sgn; print('mantle sign',sgn); n2=mn.copy(); n2[:,:2]=mn[:,:2]*.6+dr_*.4; mv=mv+n2*off[:,None]; mv=lap(mv,E2,np.ones(len(mv),bool),.5,6); tb=bvh(Tt)
    for i,q in enumerate(mv):
        h=tb.find_nearest(Vector(q))
        if h[0]:
            nn=np.array(h[1])*sgn; e=(q-np.array(h[0]))@nn
            if e<.011: mv[i]=q+nn*(.011-e)
    mo.data.vertices.foreach_set('co',mv.ravel())
    bm=bmesh.new(); bm.from_mesh(mo.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if kill[v.index]],context='VERTS'); bm.to_mesh(mo.data); bm.free(); mo.data.materials.clear(); mo.data.materials.append(mat('mantle',tex=cl,rough=.95,nrm=cln,double=True)); parts.append(mo)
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
log('cover')
'''+s[j:]
r("bpy.data.objects.remove(full)","bzone=zone(verts(body)) if CF.get('beard') else None\nbpy.data.objects.remove(full)")
r("dirt=np.clip((hem+.17","dirt=.6*np.clip((hem+.17")
r("col_=np.array([.60,.47,.31])*","col_=np.array([.92,.90,.86])*")
r("    if p.name=='locks': c4[:,:3]=lockc[:,None]","    if p.name=='beard': c4[:,:3]=lockc[:,None]\n    if p is body and bzone is not None: c4[bzone,:3]=np.array(hc)*1.1+.12")
r("dm.ratio=.5","dm.ratio=.24")
r("        so=p.modifiers.new('s','SOLIDIFY'); so.thickness=.0035; so.offset=1; so.use_rim_only=True","        pass\n    if p.name in('cover','mantle'): p.modifiers.new('d','DECIMATE').ratio=.42 if p.name=='cover' else .26\n    if p.name=='body':\n        g=p.vertex_groups.new(name='lo'); zz=verts(p)[:,2]; g.add([int(i) for i in np.where(zz>BI['Neck'][2][1]+.02)[0]],1,'REPLACE')\n        dm=p.modifiers.new('d','DECIMATE'); dm.ratio=.42; dm.vertex_group='lo'; dm.invert_vertex_group=True; dm.vertex_group_factor=4\n    if p.name in('eyes','cord'): p.modifiers.new('d','DECIMATE').ratio=.35\n    if p.name not in('tunic','cover','mantle','body','eyes','cord','beard','hair','eyebrows'): p.modifiers.new('d','DECIMATE').ratio=.35")
r("if p.name not in('locks','hair','eyes','eyebrows','eyelashes')","if p.name not in('beard','hair','eyes','eyebrows','cover','mantle','cord')")
r("allp=[body,Tt]+[bpy.data.objects[n] for n in('locks','eyes','hair','eyebrows','eyelashes')]","allp=[body,Tt]+[bpy.data.objects[n] for n in('beard','eyes','hair','eyebrows','cover','mantle','cord') if n in bpy.data.objects]\nfor p in allp:\n    for n in('lo','pin'):\n        if n in p.vertex_groups: p.vertex_groups.remove(p.vertex_groups[n])")
r("bs=set(best); bmesh.ops","bs=set(best); SLV=set()\nseen=set()\nfor v0 in bm.verts:\n    if v0 in seen or v0 in bs: continue\n    st_=[v0]; seen.add(v0); comp=[]\n    while st_:\n        v_=st_.pop(); comp.append(v_)\n        for e_ in v_.link_edges:\n            w_=e_.other_vert(v_)\n            if w_ not in seen: seen.add(w_); st_.append(w_)\n    if SL>1 and len(comp)>150 and max(abs(v.co.x) for v in comp)>.3: SLV|=set(comp)\nbs|=SLV; print('sleeve',len(SLV))\nfor v in SLV: v[lay]=1\nbmesh.ops")
r("    w=max(math.exp(-(dz[i]/.03)**2),","    w=1. if Tt.data.attributes['slv'].data[i].value else max(math.exp(-(dz[i]/.03)**2),")
r("for p in parts:\n    if p.name=='tunic':","for p in [body]+parts:\n    if p.name=='tunic':")
r('bm=bmesh.new(); bm.from_mesh(Tt.data)\ndef cut',"bm=bmesh.new(); bm.from_mesh(Tt.data); lay=bm.verts.layers.int.new('slv')\ndef cut")
r("\ntb=bvh(Tt)\n","\nbm=bmesh.new(); bm.from_mesh(Tt.data); L_=bm.verts.layers.int['slv']; bmesh.ops.delete(bm,geom=[v for v in bm.verts if v[L_]],context='VERTS'); tb=BVHTree.FromBMesh(bm); bm.free()\n")
r("context='VERTS'); bm.to_mesh(mo.data)","context='VERTS')\n    for _ in range(14):\n        nw={}\n        for v in bm.verts:\n            be=[e for e in v.link_edges if e.is_boundary]\n            if len(be)==2: nw[v]=v.co*.4+(be[0].other_vert(v).co+be[1].other_vert(v).co)*.3\n        for v,c_ in nw.items(): v.co=c_\n    bm.to_mesh(mo.data)")
open('vill.py','w').write(s)
