# 짐승 만들기: 뼈대를 따라 둥근 근육을 이어 붙여(smooth-min) 한 장의 가죽으로 만들고, 뼈 무게와 털 색을 붙인다
# python3 beast.py lion|camel|goat|hen|bird   -> ../env/beast/<이름>.npz
import sys,math,numpy as np,bpy,bmesh
from skimage.measure import marching_cubes
K=sys.argv[1]; A=np.array
P=[]  # (뼈, 시작, 끝, 반지름1, 반지름2, 부드러움)  또는 타원체
def cap(b,a,c,r,q=None,k=.05): P.append((b,'c',A(a,float),A(c,float),r,r if q is None else q,k))
def ell(b,c,r,k=.06,rx=0): P.append((b,'e',A(c,float),A(r,float),rx,0,k))
def both(f):
    for s in(1,-1): f(s)
B=[] # (이름, 부모, 자리)
def bone(n,p,x): B.append((n,p,x))
eyes=[];cards=[]
if K=='lion':
    bone('root','',(0,1.0,-.55)); bone('spine','root',(0,1.03,-.1)); bone('chest','spine',(0,1.02,.35)); bone('neck','chest',(0,1.12,.62)); bone('head','neck',(0,1.27,.88)); bone('jaw','head',(0,1.17,.95))
    bone('t1','root',(0,1.04,-.84)); bone('t2','t1',(0,.86,-1.02)); bone('t3','t2',(0,.62,-1.10)); bone('t4','t3',(0,.42,-1.18))
    ell('chest',(0,.93,.32),(.225,.31,.42)); ell('spine',(0,.90,-.13),(.195,.235,.44)); ell('root',(0,.95,-.58),(.205,.25,.30)); cap('chest',(0,1.13,.45),(0,1.11,.0),.10,.10,.10); cap('chest',(0,.80,.55),(0,.95,.68),.16,.15,.08)
    cap('neck',(0,1.06,.52),(0,1.22,.84),.20,.145,.08)
    ell('head',(0,1.285,.93),(.135,.140,.18)); cap('head',(0,1.285,1.02),(0,1.225,1.21),.075,.062,.05); ell('head',(0,1.195,1.15),(.082,.062,.115),.035); ell('jaw',(0,1.135,1.09),(.062,.040,.125),.02); both(lambda s:ell('head',(s*.085,1.225,.99),(.055,.07,.09),.05)); both(lambda s:ell('head',(s*.062,1.325,1.03),(.035,.022,.05),.03)); both(lambda s:ell('head',(s*.125,1.405,.86),(.052,.058,.022),.02)); ell('head',(0,1.243,1.247),(.036,.024,.022),.012); both(lambda s:ell('head',(s*.036,1.185,1.20),(.036,.036,.048),.015))
    def L(s):
        n='L' if s>0 else 'R'; X=s*.155
        for a,b_ in(('f',[(X*.95,.92,.44),(X*1.12,.63,.34),(X*1.05,.30,.42),(X*1.05,.075,.44)]),('h',[(X*.85,.93,-.58),(X*1.12,.60,-.42),(X*1.05,.315,-.76),(X*1.05,.075,-.68)])):
            pa='chest' if a=='f' else 'root'
            for i,nm in enumerate(('1','2','3','4')): bone(a+n+nm,pa if i==0 else a+n+str(i),b_[i])
            r=(.125,.088,.056,.047) if a=='f' else (.150,.085,.047,.043)
            for i in range(3): cap(a+n+str(i+1),b_[i],b_[i+1],r[i],r[i+1],.05 if i==0 else .03)
            f=b_[3]; ell(a+n+'4',(f[0],.052,f[2]+.075),(.066,.050,.100),.03)
            for q in(-.042,-.014,.014,.042): ell(a+n+'4',(f[0]+q,.040,f[2]+.150-abs(q)*.6),(.019,.034,.036),.012)
            if a=='f': ell(a+n+'1',(b_[0][0],.86,.42),(.085,.20,.16),.06)
            else: ell(a+n+'1',(b_[0][0],.78,-.54),(.095,.22,.17),.06)
    both(L)
    for a,b_,c,r in(('t1',(0,1.04,-.80),(0,.86,-1.02),.036),('t2',(0,.86,-1.02),(0,.62,-1.10),.024),('t3',(0,.62,-1.10),(0,.42,-1.18),.020),('t4',(0,.42,-1.18),(0,.30,-1.24),.034)): cap(a,b_,c,r,r*.8,.02)
    eyes=[('head',(s*.062,1.292,1.075),.0225,s) for s in(1,-1)]; res=.0125; tri=11000
elif K=='camel':
    bone('root','',(0,1.52,-.62)); bone('spine','root',(0,1.55,-.1)); bone('chest','spine',(0,1.48,.45)); bone('neck','chest',(0,1.42,.80)); bone('n2','neck',(0,1.42,1.18)); bone('n3','n2',(0,1.78,1.45)); bone('head','n3',(0,2.12,1.52)); bone('jaw','head',(0,2.08,1.58))
    bone('t1','root',(0,1.52,-1.02)); bone('t2','t1',(0,1.24,-1.10)); bone('t3','t2',(0,1.02,-1.11)); bone('t4','t3',(0,.86,-1.11))
    ell('chest',(0,1.36,.38),(.29,.40,.46)); ell('spine',(0,1.33,-.08),(.30,.33,.50)); ell('root',(0,1.42,-.66),(.255,.30,.36)); ell('spine',(0,1.70,-.12),(.19,.36,.40),.14); cap('chest',(0,1.05,.58),(0,1.25,.80),.17,.17,.1); ell('chest',(0,.94,.50),(.10,.07,.12),.05)
    cap('neck',(0,1.40,.70),(0,1.42,1.12),.185,.125,.08); cap('n2',(0,1.42,1.12),(0,1.76,1.43),.12,.095,.05); cap('n3',(0,1.76,1.43),(0,2.12,1.50),.092,.082,.04)
    ell('head',(0,2.17,1.58),(.095,.105,.16)); cap('head',(0,2.16,1.66),(0,2.085,1.90),.072,.052,.04); ell('head',(0,2.075,1.915),(.056,.052,.065),.025); ell('jaw',(0,2.035,1.84),(.044,.032,.115),.02); both(lambda s:ell('head',(s*.082,2.29,1.50),(.026,.050,.030),.02)); both(lambda s:ell('head',(s*.066,2.225,1.65),(.036,.026,.048),.03)); ell('head',(0,2.30,1.50),(.06,.05,.09),.05)
    def L(s):
        n='L' if s>0 else 'R'; X=s*.175
        for a,b_ in(('f',[(X,1.30,.46),(X*1.02,.98,.36),(X*.98,.54,.42),(X*.98,.10,.42)]),('h',[(X*.95,1.38,-.64),(X*1.08,1.00,-.46),(X*.95,.62,-.86),(X*.95,.10,-.76)])):
            pa='chest' if a=='f' else 'root'
            for i,nm in enumerate(('1','2','3','4')): bone(a+n+nm,pa if i==0 else a+n+str(i),b_[i])
            r=(.150,.100,.066,.050) if a=='f' else (.175,.105,.064,.048)
            for i in range(3): cap(a+n+str(i+1),b_[i],b_[i+1],r[i],r[i+1],.05 if i==0 else .03)
            f=b_[3]; ell(a+n+'3',(b_[2][0],b_[2][1],b_[2][2]),(.070,.085,.075),.03); ell(a+n+'4',(f[0],.050,f[2]+.055),(.092,.050,.115),.03)
            for q in(-.036,.036): ell(a+n+'4',(f[0]+q,.045,f[2]+.145),(.034,.042,.044),.012)
            if a=='h': ell(a+n+'1',(b_[0][0],1.16,-.60),(.11,.26,.19),.06)
            else: ell(a+n+'1',(b_[0][0],1.18,.42),(.095,.22,.15),.06)
    both(L)
    for a,b_,c,r in(('t1',(0,1.52,-.98),(0,1.24,-1.10),.036),('t2',(0,1.24,-1.10),(0,1.02,-1.11),.024),('t3',(0,1.02,-1.11),(0,.86,-1.11),.022),('t4',(0,.86,-1.11),(0,.70,-1.10),.035)): cap(a,b_,c,r,r*.8,.02)
    eyes=[('head',(s*.084,2.200,1.672),.020,s) for s in(1,-1)]; res=.0165; tri=10000
elif K=='goat':
    bone('root','',(0,.66,-.33)); bone('spine','root',(0,.68,-.05)); bone('chest','spine',(0,.66,.20)); bone('neck','chest',(0,.72,.36)); bone('head','neck',(0,.94,.52)); bone('jaw','head',(0,.92,.55))
    bone('t1','root',(0,.76,-.52)); bone('t2','t1',(0,.80,-.58)); bone('t3','t2',(0,.80,-.62)); bone('t4','t3',(0,.79,-.66))
    ell('chest',(0,.60,.18),(.135,.175,.23),.05); ell('spine',(0,.59,-.08),(.15,.165,.28),.05); ell('root',(0,.63,-.34),(.125,.145,.18),.05); cap('chest',(0,.74,.20),(0,.74,-.30),.045,.045,.06); cap('neck',(0,.66,.30),(0,.90,.48),.090,.060,.05)
    ell('head',(0,.955,.55),(.056,.062,.085),.03); cap('head',(0,.95,.60),(0,.895,.715),.044,.030,.03); ell('head',(0,.888,.722),(.031,.028,.034),.015); ell('jaw',(0,.872,.675),(.026,.020,.06),.012); both(lambda s:cap('head',(s*.055,.975,.49),(s*.135,.935,.47),.022,.014,.012)); 
    def horn(s):
        q=[(s*.028,1.005,.525),(s*.040,1.075,.495),(s*.060,1.120,.435),(s*.085,1.130,.365),(s*.108,1.105,.305)]
        for i in range(4): cap('head',q[i],q[i+1],.022-.004*i,.018-.0045*i,.006)
    both(horn); cap('jaw',(0,.865,.655),(0,.79,.65),.020,.006,.012); ell('root',(0,.47,-.30),(.055,.055,.06),.03)
    def L(s):
        n='L' if s>0 else 'R'; X=s*.085
        for a,b_ in(('f',[(X,.60,.22),(X*1.05,.44,.17),(X,.235,.20),(X,.045,.20)]),('h',[(X,.63,-.33),(X*1.12,.45,-.25),(X,.28,-.43),(X,.045,-.39)])):
            pa='chest' if a=='f' else 'root'
            for i,nm in enumerate(('1','2','3','4')): bone(a+n+nm,pa if i==0 else a+n+str(i),b_[i])
            r=(.070,.042,.025,.018) if a=='f' else (.080,.044,.024,.018)
            for i in range(3): cap(a+n+str(i+1),b_[i],b_[i+1],r[i],r[i+1],.025 if i==0 else .015)
            f=b_[3]
            for q in(-.013,.013): cap(a+n+'4',(f[0]+q,.045,f[2]+.004),(f[0]+q,.016,f[2]+.030),.015,.016,.004)
            if a=='h': ell(a+n+'1',(b_[0][0],.54,-.31),(.052,.12,.09),.03)
    both(L)
    for a,b_,c,r in(('t1',(0,.75,-.48),(0,.80,-.58),.024),('t2',(0,.80,-.58),(0,.80,-.62),.022),('t3',(0,.80,-.62),(0,.79,-.66),.018),('t4',(0,.79,-.66),(0,.78,-.69),.012)): cap(a,b_,c,r,r*.8,.01)
    eyes=[('head',(s*.0515,.968,.588),.0115,s) for s in(1,-1)]; res=.0072; tri=7000
else: # hen / bird
    H=K=='hen'
    bone('root','',(0,.20,0)); bone('neck','root',(0,.26,.07)); bone('head','neck',(0,.335,.105)); bone('wL','root',(.07,.24,.03)); bone('wR','root',(-.07,.24,.03)); bone('t1','root',(0,.25,-.12))
    if H:
        ell('root',(0,.205,0),(.082,.086,.135),.04); ell('root',(0,.20,.08),(.07,.075,.07),.04); cap('neck',(0,.23,.085),(0,.33,.11),.050,.028,.03); ell('head',(0,.348,.118),(.027,.028,.034),.015); cap('head',(0,.345,.145),(0,.336,.172),.012,.003,.004)
        for i in range(4): ell('head',(0,.380+(.007 if i in(1,2) else 0),.098+i*.013),(.0045,.013,.009),.004)
        ell('head',(0,.318,.142),(.007,.014,.008),.004); cap('t1',(0,.24,-.10),(0,.355,-.205),.050,.018,.04); 
    else:
        ell('root',(0,.115,0),(.052,.052,.115),.03,-.28); cap('neck',(0,.14,.06),(0,.175,.095),.040,.030,.02); ell('head',(0,.188,.112),(.027,.026,.034),.012); cap('head',(0,.185,.14),(0,.178,.183),.011,.003,.004); cap('t1',(0,.095,-.09),(0,.070,-.235),.030,.014,.03)
    both(lambda s:ell('wL' if s>0 else 'wR',(s*(.074 if H else .048),(.215 if H else .125),(-.02 if H else -.035)),((.016 if H else .013),(.052 if H else .036),(.095 if H else .125)),.01,-.15 if H else -.25))
    def lg(s):
        y=.13 if H else .075; cap('root',(s*.032,y+.02,.0),(s*.034,.012,.012),.011 if H else .006,.0065 if H else .005,.008)
        for d in((-.6,1),(0,1.1),(.6,1),(0,-.7)): cap('root',(s*.034,.008,.012),(s*.034+d[0]*.028,.007,.012+d[1]*.032),.0055,.0035,.003)
    both(lg); z=.022 if H else .021; eyes=[('head',(s*z,.352 if H else .193,.128 if H else .122),.0055,s) for s in(1,-1)]; res=.0042 if H else .0036; tri=2600
def dist(X,p):
    if p[1]=='c':
        a,b=p[2],p[3]; ab=b-a; t=np.clip(((X-a)@ab)/max(ab@ab,1e-9),0,1); return np.linalg.norm(X-a-t[...,None]*ab,axis=-1)-(p[4]+(p[5]-p[4])*t)
    Y=X-p[2]; rx=p[4]
    if rx: c,s=math.cos(rx),math.sin(rx); Y=np.stack([Y[...,0],Y[...,1]*c-Y[...,2]*s,Y[...,1]*s+Y[...,2]*c],-1)
    q=np.linalg.norm(Y/p[3],axis=-1); g=np.linalg.norm(Y/p[3]**2,axis=-1); return q*(q-1)/np.maximum(g,1e-6)
def sdf(X):
    d=None
    for p in P:
        e=dist(X,p)
        if d is None: d=e; continue
        k=p[6]; h=np.clip(.5+.5*(d-e)/k,0,1); d=d+(e-d)*h-k*h*(1-h)
    return d
def eyeP(e):
    p=A(e[1],float); r=e[2]; o=A([e[3]*1.,.12,.35 if K in('lion',) else .15]); o/=np.linalg.norm(o)
    for t in np.linspace(-.05,.12,341):
        if sdf((p+o*t)[None])[0]>-r*.45: return (e[0],tuple(p+o*t),r,e[3])
    return e
eyes=[eyeP(e) for e in eyes]
pts=np.concatenate([np.stack([p[2]-(p[3] if p[1]=='e' else p[4]),p[2]+(p[3] if p[1]=='e' else p[4])]) for p in P]+[np.stack([p[3]-p[5],p[3]+p[5]]) for p in P if p[1]=='c'])
lo=pts.min(0)-res*4; hi=pts.max(0)+res*4; ax=[np.arange(lo[i],hi[i],res) for i in range(3)]
G=np.empty([len(a) for a in ax],np.float32)
YZ=np.stack(np.meshgrid(ax[1],ax[2],indexing='ij'),-1)
for i,x in enumerate(ax[0]): G[i]=sdf(np.concatenate([np.full(YZ.shape[:2]+(1,),x),YZ],-1))
V,F,_,_=marching_cubes(G,0,spacing=(res,)*3); V=V+lo; F=F[:,::-1]
me=bpy.data.meshes.new('b'); me.from_pydata(V.tolist(),[],F.tolist()); ob=bpy.data.objects.new('b',me); bpy.context.collection.objects.link(ob)
hd=A([b[2] for b in B if b[0]=='head'][0]); R_={'lion':.30,'camel':.34,'goat':.15}.get(K,.05); fr=lambda r:r*(1+1.1*np.exp(-(r/R_)**2)); r_=np.linalg.norm(V-hd,axis=1); me.vertices.foreach_set('co',(hd+(V-hd)*(fr(r_)/np.maximum(r_,1e-9))[:,None]).ravel()); me.update()
m=ob.modifiers.new('d','DECIMATE'); m.ratio=min(1,tri/len(F)); m.use_collapse_triangulate=True; m.use_symmetry=False
bpy.context.view_layer.update(); ev=ob.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); V=A([v.co[:] for v in ev.vertices]); V0=V; rs_=np.linalg.norm(V-hd,axis=1); g_=np.linspace(0,6,60000); rr=np.interp(rs_,fr(g_),g_); V=hd+(V-hd)*(rr/np.maximum(rs_,1e-9))[:,None]; F=A([p.vertices[:] for p in ev.polygons if len(p.vertices)==3])
f0=V[F]; n=np.cross(f0[:,1]-f0[:,0],f0[:,2]-f0[:,0]); vol=(f0[:,0]*n).sum()
if vol<0: F=F[:,::-1]
nm=[b[0] for b in B]; D=np.full((len(V),len(B)),9.)
for p in P: i=nm.index(p[0]); D[:,i]=np.minimum(D[:,i],dist(V,p))
s_={'lion':.035,'camel':.05,'goat':.018}.get(K,.012); W=np.exp(-np.maximum(D-D.min(1,keepdims=True),0)/s_); J=np.argsort(-W,1)[:,:4]; W=np.take_along_axis(W,J,1); W[W<.03]=0; W/=W.sum(1,keepdims=True)
# 이웃과 섞어 관절을 부드럽게
E=np.unique(np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1),axis=0); WW=np.zeros((len(V),len(B))); np.put_along_axis(WW,J,W,1)
for _ in range(5 if K in('lion','camel','goat') else 1):
    S=np.zeros_like(WW); n_=np.zeros(len(V)); np.add.at(S,E[:,0],WW[E[:,1]]); np.add.at(S,E[:,1],WW[E[:,0]]); np.add.at(n_,E[:,0],1); np.add.at(n_,E[:,1],1); WW=.5*WW+.5*S/n_[:,None]
J=np.argsort(-WW,1)[:,:4]; W=np.take_along_axis(WW,J,1); W/=W.sum(1,keepdims=True)
# --- 털 색
x,y,z=V.T; c=np.zeros((len(V),3)); own=A(nm)[D.argmin(1)]; ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1)); mix=lambda a,b,t:a+(A(b)-a)*np.clip(t,0,1)[:,None]
def spot(p,r,s=1): return np.exp(-(np.linalg.norm(V*[1,1,1]-A(p),axis=1)/r)**2*s)
def eyeM(r): return sum(spot(e[1],r) for e in eyes)
if K=='lion':
    c[:]=(.66,.51,.33); c=mix(c,(.82,.72,.55),ss(.80,.62,y)*(np.abs(x)<.17)*(z>-.8)); c=mix(c,(.54,.40,.25),ss(1.05,1.2,y)*(z<.7)*.6); c=mix(c,(.86,.76,.60),ss(1.225,1.17,y)*(z>1.0)); c=mix(c,(.05,.035,.03),spot((0,1.250,1.268),.026)*1.6); c=mix(c,(.09,.05,.035),np.exp(-((y-1.158)/.010)**2)*(z>1.04)*(z<1.235)); c=mix(c,(.16,.09,.05),eyeM(.027)*1.2); c=mix(c,(.28,.15,.07),(own=='t4')*1.); c=mix(c,(.30,.17,.09),sum(spot((s*.125,1.41,.885),.035) for s in(1,-1))*.8); c=mix(c,(.12,.07,.04),ss(.035,.012,y)*.7)
elif K=='camel':
    c[:]=(.64,.51,.36); c=mix(c,(.42,.30,.19),ss(1.75,2.0,y)*(z<.4)); c=mix(c,(.42,.27,.14),spot((0,1.15,.95),.22)*1.1); c=mix(c,(.72,.56,.38),ss(1.1,.8,y)); c=mix(c,(.36,.23,.13),spot((0,2.33,1.48),.08)); c=mix(c,(.10,.06,.04),eyeM(.032)*1.2); c=mix(c,(.16,.10,.07),np.exp(-((y-2.052)/.008)**2)*(z>1.80)*.9); c=mix(c,(.12,.07,.05),sum(spot((s*.030,2.095,1.965),.013) for s in(1,-1))*1.2); c=mix(c,(.30,.19,.11),(own=='t4')*1.)
elif K=='goat':
    c[:]=(.10,.075,.06); c=mix(c,(.46,.30,.19),ss(.89,.95,y)*(z>.45)*.55); c=mix(c,(.60,.52,.42),spot((0,.88,.74),.05)); c=mix(c,(.36,.29,.22),((y>.99)&(z<.56))*(np.abs(x)>.012)*1.); c=mix(c,(.03,.02,.02),ss(.040,.03,y)); c=mix(c,(.42,.33,.26),spot((0,.47,-.30),.07)); c=mix(c,(.02,.015,.01),eyeM(.014))
elif K=='hen':
    c[:]=(.42,.26,.15); c=mix(c,(.60,.42,.23),ss(.27,.32,y)*(z>.03)); c=mix(c,(.10,.07,.06),ss(-.13,-.18,z)); red=(y>.374)|((np.abs(x)<.010)&(y<.329)&(z>.133)&(y>.30)); c[red]=(.62,.05,.04); c=mix(c,(.72,.50,.22),(z>.150)*1.); c=mix(c,(.66,.46,.22),(y<.105)*1.); c=mix(c,(.28,.13,.07),sum(np.exp(-((np.abs(x)-.09)/.012)**2) for _ in(1,))*.7)
else:
    c[:]=(1,1,1); c=mix(c,(.55,.50,.46),(z>.150)*1.); c=mix(c,(.6,.45,.42),(y<.055)*1.)
o=[[b[0],nm.index(b[1]) if b[1] else -1,[round(float(q),4) for q in b[2]]] for b in B]
np.savez(f'../env/beast/{K}.npz',V=V,F=F,J=J,W=W,C=c,B=np.array(o,object),E=np.array([[nm.index(e[0]),*e[1],e[2]] for e in eyes]),allow_pickle=True); print(K,len(V),len(F),V.min(0).round(2),V.max(0).round(2))
