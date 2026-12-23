# vill.py 를 바탕으로 다른 주인공 다섯 명을 만드는 hero.py 를 쓴다: python3 mkhero.py && OUT=... python3 hero.py 45 moses
s=open('vill.py').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:70]; s=s.replace(a,b,n)
r("CF={\n","""CF={
 'joseph':dict(M={**YM,'macro/muscleUpM':.15},D={'head/head-oval':.5,'eyes/l-eye-scale-incr':.3,'eyes/r-eye-scale-incr':.3,'nose/nose-hump-incr':.1,'cheek/l-cheek-bones-incr':.2,'cheek/r-cheek-bones-incr':.2},skin='young_caucasian_male',tint=(.90,.79,.69),hair='culturalibre_hair_01',hc=(.075,.045,.03),hem=.16,sl=1.75,mantle=1),
 'moses':dict(M={**YM,'macro/ageYoungM':.25,'macro/ageOldM':.62,'macro/muscleUpM':.4,'macro/heightUpM':.12},D={'head/head-square':.3,'nose/nose-hump-incr':.5,'nose/nose-scale-vert-incr':.2,'cheek/l-cheek-bones-incr':.3,'cheek/r-cheek-bones-incr':.3},skin='middleage_caucasian_male',tint=(.86,.74,.65),hair='bob02',hc=(.60,.57,.52),beard=(620,.085,.15),hem=.14,sl=1.7,mantle=1),
 'joshua':dict(M={**YM,'macro/ageYoungM':.7,'macro/ageOldM':.12,'macro/muscleUpM':.75,'macro/heightUpM':.1},D={'head/head-square':.5,'chin/chin-width-incr':.3,'nose/nose-hump-incr':.3},skin='young_caucasian_male2',tint=(.80,.69,.60),hair='short02',hc=(.06,.04,.03),beard=(460,.024,.042),hem=.46,sl=.95,mantle=1,armor=1),
 'elijah':dict(M={**YM,'macro/ageYoungM':.4,'macro/ageOldM':.42,'macro/muscleUpM':.25,'macro/weightDownM':.35,'macro/heightUpM':.1},D={'nose/nose-hump-incr':.55,'cheek/l-cheek-bones-incr':.5,'cheek/r-cheek-bones-incr':.5,'cheek/l-cheek-volume-decr':.4,'cheek/r-cheek-volume-decr':.4},skin='middleage_caucasian_male',tint=(.78,.67,.58),hair='bob02',hc=(.13,.095,.07),beard=(640,.08,.14),hem=.36,sl=1.3,mantle=1),
 'daniel':dict(M={**YM,'macro/muscleUpM':.1},D={'head/head-oval':.3,'eyes/l-eye-scale-incr':.2,'eyes/r-eye-scale-incr':.2,'nose/nose-hump-incr':.2,'chin/chin-width-decr':.2},skin='young_caucasian_male2',tint=(.92,.81,.71),hair='short03',hc=(.05,.035,.028),hem=.08,sl=1.75),
""")
r("'/root/g3d/env/glb/v_%s.glb'","'/root/g3d/env/glb/h_%s.glb'")
s=s.replace("_1k.webp','skin')","_2k.webp','skin')"); r("tan.scale(768,768)","tan.scale(1024,1024)")
r("dm.ratio=.24","dm.ratio=.5"); r("dm.ratio=.42; dm.vertex_group","dm.ratio=.6; dm.vertex_group"); r("ratio=.42 if p.name=='cover' else .26","ratio=.5")
# 갑옷: 몸통 옷을 한 겹 부풀려 만든다
r("# ---------- 머리 덮개","""if CF.get('armor'):
    ao=Tt.copy(); ao.data=Tt.data.copy(); ao.name='armor'; col.objects.link(ao); av=verts(ao); an=np.array([v.normal[:] for v in ao.data.vertices]); nk_=BI['Neck'][2][1]; dr_=np.stack([av[:,0],av[:,1]-cy],1); dr_/=np.linalg.norm(dr_,axis=1,keepdims=True)+1e-9
    sg_=np.sign((an[:,:2]*dr_).sum(1).mean()); shx=abs(sh['Left'][0]); kl=(av[:,2]>nk_-.035-.25*np.clip(.06-np.abs(av[:,0]),0,1))|(av[:,2]<waist-.16)|(np.abs(av[:,0])>shx+.012); E2=np.array([e.vertices[:] for e in ao.data.edges])
    a2=lap(av,E2,np.ones(len(av),bool),.6,10); a2=a2+an*sg_*.013; tb=bvh(Tt)
    for i,q in enumerate(a2):
        h=tb.find_nearest(Vector(q))
        if h[0]:
            nn=np.array(h[1])*sg_; e=(q-np.array(h[0]))@nn
            if e<.010: a2[i]=q+nn*(.010-e)
    ao.data.vertices.foreach_set('co',a2.ravel()); bm=bmesh.new(); bm.from_mesh(ao.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[v for v in bm.verts if kl[v.index]],context='VERTS')
    for _ in range(12):
        nw={}
        for v in bm.verts:
            be=[e for e in v.link_edges if e.is_boundary]
            if len(be)==2: nw[v]=v.co*.4+(be[0].other_vert(v).co+be[1].other_vert(v).co)*.3
        for v,c_ in nw.items(): v.co=c_
    bm.to_mesh(ao.data); bm.free(); ao.data.materials.clear(); ao.data.materials.append(mat('armor',(.35,.24,.14),rough=.6,double=True)); parts.append(ao)
# ---------- 머리 덮개""")
r("log('cover')","for n_ in('cover','cord'):\n    for p in [p for p in parts if p.name==n_]: parts.remove(p); bpy.data.objects.remove(p)\nlog('cover')")
s=s.replace("'cover','mantle')","'cover','mantle','armor')").replace("'cover','mantle','body'","'cover','mantle','armor','body'").replace("'cover','mantle','cord'","'cover','mantle','armor','cord'")
open('hero.py','w').write(s)
# --- 머리카락: 다윗처럼 곱슬 가닥을 심는다 / 어깨 주름 펴기 / 갑옷과 망토 겹침
s=open('hero.py').read(); m=open('mk.py').read()
i=m.index("# curls: tapered"); j=m.index("bpy.data.objects.remove(full)",i); c=m[i:j]
def q(a,b):
    global c
    assert a in c,a[:60]; c=c.replace(a,b)
q("NL=int(os.environ.get('LOCKS','250'))","NL,l0_,l1_,crl,wd=CF0['locks']"); c=c.replace("CF=[]","CFl=[]").replace("CF+=","CFl+=").replace("CV,CF,CU","CV,CFl,CU").replace(",1),CF,CU",",1),CFl,CU").replace("CF,CU,jj","CFl,CU,jj")
q("np.array([.43,.235,.125])*1.45","np.array(CF0['hc'])*2.6"); q("lockc=np.array(CC)","lockh=np.array(CC)")
q("L=rng.uniform(.034,.056)*(1.0 if front<.35 else .8); cr=rng.uniform(.005,.0095)","L=rng.uniform(l0_,l1_)*(1.0 if front<.05 else .5 if l1_>.07 else .8); cr=rng.uniform(.005,.0095)*crl"); q("w0=rng.uniform(.0078,.012)","w0=rng.uniform(.0078,.012)*wd")
q("n_=p-hc0;","n_=p-hc0;"); q("+n_*lift*math.sin(math.pi*min(1,q*1.15))*1.0","+n_*lift*math.sin(math.pi*min(1,q*1.15))-np.array([0,0,L*.55*q*q if l1_>.07 else 0])")
c="hd=cv(BI['Head'][2]); hbv=bvh(hairo); o=np.array([0,hd[1]-.012,headtop-.075])\nCF0=CF\n"+c
k=s.index("rng=np.random.RandomState(11); lockc=None"); s=s[:k]+c+"CF=CF0\n"+s[k:]
s=s.replace("    if p.name=='beard': c4","    if p.name=='locks': c4[:,:3]=lockh[:,None]\n    if p.name=='beard': c4",1)
s=s.replace("('beard','hair','eyes','eyebrows'","('beard','locks','hair','eyes','eyebrows'").replace("'eyes','cord','beard','hair'","'eyes','cord','beard','locks','hair'").replace("for n in('beard','eyes'","for n in('beard','locks','eyes'")
import re
for k_,v in dict(joseph="'culturalibre_hair_02',locks=(300,.045,.075,.9,1)",moses="'culturalibre_hair_02',locks=(420,.08,.15,.7,1.05)",joshua="'culturalibre_hair_02',locks=(260,.028,.046,.8,1)",elijah="'culturalibre_hair_02',locks=(460,.09,.17,1.0,1.0)",daniel="'culturalibre_hair_02',locks=(280,.030,.048,1.0,.9)").items():
    p=s.index(" '%s':dict("%k_); e=s.index("hair='",p); f=s.index("'",e+6)+1; s=s[:e]+"hair="+v+s[f:]
a="print('drape move'"; assert a in s
s=s.replace(a,"""_sx=abs(sh['Left'][0]); _sl=np.array([d.value for d in Tt.data.attributes['slv'].data])>0; _m=(np.abs(a[:,0])>_sx-.075)&(a[:,2]>waist+.10)&~_sl&~isb; a=lap(a,E_,_m,.5,40); _t=bvh(full)
_m2=(np.abs(a[:,0])>_sx-.02)&isb&(a[:,2]>waist+.1)&~_sl; a[_m2,0]-=np.sign(a[_m2,0])*.006
for i_ in np.where(_m)[0]:
    h=_t.find_nearest(Vector(a[i_]))
    if h[0]:
        e=(Vector(a[i_])-h[0]).dot(h[1])
        if e<.007: a[i_]=np.array(Vector(a[i_])+h[1]*(.007-e))
"""+a,1)
s=s.replace("a2=a2+an*sg_*.013","a2=a2+an*sg_*.016").replace("(av[:,2]<waist-.16)","(av[:,2]<waist+.004)").replace("if e<.010: a2[i]=q+nn*(.010-e)","if e<.014: a2[i]=q+nn*(.014-e)")
s=s.replace("kill=(front&(np","kill=((mv[:,1]<cy+.055)&bool(CF.get('armor')))|(front&(np").replace("n2[:,:2]=mn[:,:2]*.6+dr_*.4; mv=mv+n2*off[:,None]","n2[:,:2]=mn[:,:2]*.6+dr_*.4; off=off+(.022 if CF.get('armor') else 0); mv=mv+n2*off[:,None]").replace("            if e<.011: mv[i]=q+nn*(.011-e)","            e_=.034 if CF.get('armor') else .011\n            if e<e_: mv[i]=q+nn*(e_-e)")
open('hero.py','w').write(s)
s=open('hero.py').read()
s=s.replace("abs(sh['Left'][0])+.055","abs(sh['Left'][0])+(.012 if 'joseph'!=KEY else .012)").replace("np.array(CF0['hc'])*2.6","np.minimum(np.array(CF0['hc'])*2.6,[.80,.77,.71])").replace(".5 if l1_>.07 else .8",".36 if l1_>.07 else .8")
open('hero.py','w').write(s)
