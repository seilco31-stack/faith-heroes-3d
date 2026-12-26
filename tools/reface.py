"""reface.py 이름… : 만들어 둔 인물 glb 의 얼굴만 새로 만든다. 옷과 몸은 그대로 둔다.
  1) 얼굴 모양(눈, 코, 턱, 입)을 더 또렷하게  2) 피부 2048 그림에 머리선, 수염 자리, 눈가를 부드럽게 칠함  3) 머리카락과 수염을 가는 가닥 카드로 심음
  원본 env/glb0/X.glb -> env/glb/X.glb"""
import sys,os,json,struct,io,re,math,zlib,numpy as np
sys.path.insert(0,'/root/g3d/mk'); import hf
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter
from PIL import Image,ImageDraw
G='/root/g3d/'; nz=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-12); sm=lambda t:(lambda u:u*u*(3-2*u))(np.clip(t,0,1))
# ---------- 인물 설정 읽기
src=open(G+'mk/hero.py').read(); ns={}; a=src.index("YM={"); exec(src[a:src.index('\n',a)].replace("KEY=sys.argv[2]; ",""),ns); a=src.index("CF={\n"); exec("CF={\n"+src[a+5:src.index("}[KEY]",a)]+"}",ns); CFS=ns['CF']
dv=open(G+'mk/mk.py').read(); q={}; exec(re.search(r"^MAC=.*$",dv,re.M).group(0),q); m=re.search(r"^DET=.*$",dv,re.M); exec(m.group(0) if m else "DET={}",q)
CFS['david']=dict(M=q['MAC'],D=q['DET'],skin='young_caucasian_male',tint=(.90,.80,.70),hc=(.20,.105,.06))
two=lambda k,v:{k%'l':v,k%'r':v}
LID=lambda c:{'expr/eye-left-closure':c,'expr/eye-right-closure':c}
BRW=lambda v:{'expr/eyebrows-left-inner-up':v,'expr/eyebrows-right-inner-up':v}
MEN={**two('eyes/%s-eye-scale-incr',.50),**two('eyes/%s-eye-height2-incr',.12),**LID(.16),**BRW(.16),'head/head-oval':.35,'head/head-scale-horiz-decr':.42,'forehead/forehead-scale-vert-decr':.25,'chin/chin-height-incr':.12,'chin/chin-bones-incr':.15,'nose/nose-width1-decr':.30,'nose/nose-nostrils-width-decr':.35,'nose/nose-point-width-decr':.35,'nose/nose-scale-horiz-decr':.30,'nose/nose-scale-vert-decr':.22,'nose/nose-scale-depth-decr':.12,'chin/chin-prominent-incr':.12,'chin/chin-width-decr':.10,**two('cheek/%s-cheek-bones-incr',.06),'mouth/mouth-lowerlip-volume-decr':.60,'mouth/mouth-angles-up':.52,'expr/mouth-corner-puller':.17,'mouth/mouth-scale-horiz-incr':.08,'neck/neck-scale-horiz-incr':.20,'eyebrows/eyebrows-trans-up':.25,'eyebrows/eyebrows-angle-up':.05}
WOM={**two('eyes/%s-eye-scale-incr',.66),**two('eyes/%s-eye-height2-incr',.12),**LID(.20),**two('eyes/%s-eye-trans-in',.18),**BRW(.14),'head/head-oval':.60,'head/head-scale-horiz-decr':.34,**two('eyes/%s-eye-corner1-up',.12),'nose/nose-scale-horiz-decr':.50,'nose/nose-width1-decr':.35,'nose/nose-point-width-decr':.50,'nose/nose-nostrils-width-decr':.45,'nose/nose-scale-vert-decr':.32,'nose/nose-scale-depth-decr':.20,'nose/nose-point-up':.22,'chin/chin-width-decr':.40,'forehead/forehead-scale-vert-decr':.15,**two('cheek/%s-cheek-volume-incr',.14),'mouth/mouth-lowerlip-volume-incr':.04,'mouth/mouth-upperlip-volume-incr':.10,'mouth/mouth-angles-up':.32,'expr/mouth-corner-puller':.10,'mouth/mouth-scale-horiz-decr':.12,'eyebrows/eyebrows-trans-up':.10}
KID={**LID(.05),**BRW(.1),**two('eyes/%s-eye-scale-incr',.95),'head/head-round':.4,'nose/nose-scale-horiz-decr':.3,'nose/nose-scale-vert-decr':.2,'mouth/mouth-angles-up':.5,'expr/mouth-corner-puller':.14,'mouth/mouth-lowerlip-volume-incr':.2,'chin/chin-width-decr':.2}
# 머리 모양: s 짧은 곱슬, m 어깨까지, l 긴 머리 / 끝 높이(어깨 기준), 곱슬 정도
STY=dict(david=('s',.050,1.2),joseph=('m',-.00,.7),joshua=('s',.040,.8),daniel=('s',.045,.8),gideon=('s',.050,1.),elisha=('s',.034,.6),peter=('s',.046,1.2),nehemiah=('s',.042,.8),paul=('s',.030,.5),
 adam=('m',-.01,1.),isaac=('m',.03,.7),jacob=('m',.0,.9),samson=('l',-.16,1.),saul=('m',.02,.8),solomon=('m',.01,.9),jonah=('m',.02,1.),hezekiah=('m',.02,.7),jeremiah=('m',-.01,.8),jesus=('m',-.035,.8),baptist=('l',-.09,1.3),elijah=('m',-.05,1.2),
 moses=('m',-.03,.8),noah=('m',-.03,.9),abraham=('m',-.01,.7),samuel=('m',-.03,.7),manA=('s',.040,.9),manB=('s',.036,.8),old=('m',.03,.6),boy=('s',.042,.8))
# 수염: 0 없음, s 까칠하게 비치는 정도, t 짧게 다듬음, f 조금 도톰함, e 어르신 (12-26 "수염이 너무 많아")
BD=dict(isaac='0',jeremiah='0',adam='s',jonah='s',gideon='s',jacob='s',joshua='t',jesus='f',samson='t',solomon='t',hezekiah='t',nehemiah='t',peter='t',saul='t',elisha='t',manA='s',paul='f',elijah='f',baptist='f',manB='t',noah='e',abraham='e',moses='e',samuel='e',old='e')
BL=dict(t=(.007,.012),f=(.011,.021),e=(.022,.050))
VAR=['nose/nose-scale-vert-%s','nose/nose-hump-%s','head/head-scale-horiz-%s','head/head-scale-vert-%s','chin/chin-height-%s','chin/chin-width-%s','mouth/mouth-scale-horiz-%s','cheek/l-cheek-volume-%s|cheek/r-cheek-volume-%s','nose/nose-scale-depth-%s','eyebrows/eyebrows-angle-up~down']
def beauty(K,cf):
    base=KID if K=='boy' else WOM if cf.get('fem') else MEN; D=dict(cf['D']); rng=np.random.RandomState(zlib.crc32(K.encode())%9999); old=cf['M'].get('macro/ageOldM',cf['M'].get('macro/ageOldF',0))
    for k,v in base.items(): D[k]=max(D.get(k,0),v) if 'eye-scale' in k else D.get(k,0)*.35+v
    D['nose/nose-hump-incr']=min(D.get('nose/nose-hump-incr',0),.05 if not cf.get('fem') else 0.)
    for v in VAR:
        w=rng.uniform(-.26,.26)*(.8 if K!='boy' else .4)
        if '~' in v: n=['eyebrows/eyebrows-angle-up' if w>0 else 'eyebrows/eyebrows-angle-down']
        else: n=[x%('incr' if w>0 else 'decr') for x in v.split('|')]
        for x in n: D[x]=D.get(x,0)+abs(w)
    return {k:v for k,v in D.items() if k in hf.MO}
UP=np.array([0,.014,0])  # 신발 두께만큼 올려 둔 높이
# ---------- glb 읽고 쓰기
CT=hf.CT; NC={**hf.NC,'MAT4':16}
class GLB:
    def __init__(s,f):
        b=open(f,'rb').read(); n=struct.unpack('<I',b[12:16])[0]; s.j=json.loads(b[20:20+n]); s.B=b[28+n:]; s.new=[]
    def rd(s,i):
        a=s.j['accessors'][i]; v=s.j['bufferViews'][a['bufferView']]; t=np.dtype(CT[a['componentType']]); c=NC[a['type']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride') or t.itemsize*c
        return np.lib.stride_tricks.as_strided(np.frombuffer(s.B,np.uint8,offset=o),(a['count'],t.itemsize*c),(st,1)).copy().view(t).reshape(-1,c)
    def bv(s,d): s.j['bufferViews'].append({'buffer':0,'byteLength':len(d),'_d':bytes(d)}); return len(s.j['bufferViews'])-1
    def add(s,x,ty,norm=False,target=None):
        x=np.ascontiguousarray(x); ct={np.dtype('f4'):5126,np.dtype('u1'):5121,np.dtype('u2'):5123,np.dtype('u4'):5125}[x.dtype]; a={'bufferView':s.bv(x.tobytes()),'componentType':ct,'count':len(x) if ty!='SCALAR' else x.size,'type':ty}
        if norm: a['normalized']=True
        if ty=='VEC3': a['min']=x.min(0).tolist(); a['max']=x.max(0).tolist()
        s.j['accessors'].append(a); return len(s.j['accessors'])-1
    def img(s,im,name,q=88):
        f=io.BytesIO(); im.save(f,'WEBP',quality=q,method=5); s.j['images'].append({'name':name,'mimeType':'image/webp','bufferView':s.bv(f.getvalue())}); k=len(s.j['images'])-1
        s.j['textures'].append({'sampler':0,'extensions':{'EXT_texture_webp':{'source':k}}} if 'EXT_texture_webp' in s.j.get('extensionsUsed',[]) else {'sampler':0,'source':k}); return len(s.j['textures'])-1
    def prims(s): return [(n,p,s.j['materials'][p['material']]['name']) for n in s.j['nodes'] if 'mesh' in n for p in s.j['meshes'][n['mesh']]['primitives']]
    def drop(s,names):
        ids=[i for i,n in enumerate(s.j['nodes']) if 'mesh' in n and all(s.j['materials'][p['material']]['name'] in names for p in s.j['meshes'][n['mesh']]['primitives'])]
        for n in s.j['nodes']+s.j['scenes']:
            for k in('children','nodes'):
                if k in n: n[k]=[c for c in n[k] if c not in ids]
        for i in ids: s.j['nodes'][i]={'name':'_','_dead':1}
    def mesh(s,name,P,N,UV,C,J,W,F,mat,skin,parent):
        at={'POSITION':s.add((P+UP).astype('f4'),'VEC3'),'NORMAL':s.add(N.astype('f4'),'VEC3'),'TEXCOORD_0':s.add(UV.astype('f4'),'VEC2'),'COLOR_0':s.add(np.c_[C,np.ones(len(C))].astype('f4'),'VEC4'),'JOINTS_0':s.add(J.astype('u1'),'VEC4'),'WEIGHTS_0':s.add(W.astype('f4'),'VEC4')}
        s.j['meshes'].append({'name':name,'primitives':[{'attributes':at,'indices':s.add(F.astype('u4').reshape(-1),'SCALAR'),'material':mat}]}); s.j['nodes'].append({'name':name,'mesh':len(s.j['meshes'])-1,'skin':skin}); parent.append(len(s.j['nodes'])-1)
    def save(s,f):
        j=s.j; # 안 쓰는 노드·메시·재질·그림·자료 버리기
        live=[i for i,n in enumerate(j['nodes']) if not n.get('_dead')]; mp={o:i for i,o in enumerate(live)}; j['nodes']=[j['nodes'][i] for i in live]
        for n in j['nodes']+j['scenes']:
            for k in('children','nodes'):
                if k in n: n[k]=[mp[c] for c in n[k]]
                if k in n and not n[k]: del n[k]
        for q in j['skins']: q['joints']=[mp[c] for c in q['joints']]; 
        for q in j['skins']:
            if 'skeleton' in q: q['skeleton']=mp[q['skeleton']]
        j.pop('animations',None)
        def keep(arr,used): u=sorted(used); m={o:i for i,o in enumerate(u)}; j[arr]=[j[arr][i] for i in u]; return m
        m=keep('meshes',{n['mesh'] for n in j['nodes'] if 'mesh' in n})
        for n in j['nodes']:
            if 'mesh' in n: n['mesh']=m[n['mesh']]
        pr=[p for q in j['meshes'] for p in q['primitives']]; m=keep('materials',{p['material'] for p in pr})
        for p in pr: p['material']=m[p['material']]
        tx=[t for q in j['materials'] for t in(q.get('pbrMetallicRoughness',{}).get('baseColorTexture'),q.get('normalTexture'),q.get('pbrMetallicRoughness',{}).get('metallicRoughnessTexture')) if t]; m=keep('textures',{t['index'] for t in tx})
        for t in tx: t['index']=m[t['index']]
        g=lambda t:t['extensions']['EXT_texture_webp'] if 'extensions' in t else t
        m=keep('images',{g(t)['source'] for t in j['textures']}); 
        for t in j['textures']: g(t)['source']=m[g(t)['source']]
        us={i for p in pr for i in list(p['attributes'].values())+[p['indices']]}|{q['inverseBindMatrices'] for q in j['skins']}; m=keep('accessors',us)
        for p in pr: p['attributes']={k:m[i] for k,i in p['attributes'].items()}; p['indices']=m[p['indices']]
        for q in j['skins']: q['inverseBindMatrices']=m[q['inverseBindMatrices']]
        m=keep('bufferViews',{a['bufferView'] for a in j['accessors']}|{i['bufferView'] for i in j['images']})
        for a in j['accessors']+j['images']: a['bufferView']=m[a['bufferView']]
        out=bytearray()
        for v in j['bufferViews']:
            d=v.pop('_d',None); d=s.B[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']] if d is None else d
            while len(out)%4: out.append(0)
            v['byteOffset']=len(out); out+=d
        while len(out)%4: out.append(0)
        j['buffers']=[{'byteLength':len(out)}]; t=json.dumps(j,separators=(',',':')).encode(); t+=b' '*(-len(t)%4)
        open(f,'wb').write(struct.pack('<III',0x46546C67,2,28+len(t)+len(out))+struct.pack('<II',len(t),0x4E4F534A)+t+struct.pack('<II',len(out),0x004E4942)+out)
# ---------- 가닥 그림: 네 칸, 칸마다 가는 머리카락 다발
def strands(col,seed=3,n=70,S=512):
    rng=np.random.RandomState(seed); k=2; im=Image.new('RGBA',(S*k,S*k),(0,0,0,0)); d=ImageDraw.Draw(im); cw=S*k//4
    for c in range(4):
        for i in range(n):
            x0=rng.uniform(.10,.90); x1=.5+(x0-.5)*rng.uniform(.35,.95)+rng.normal()*.05; L=rng.uniform(.70,1.) if i>12 else 1.; b=rng.uniform(.50,1.15)*(1.25 if rng.rand()<.12 else 1); w=rng.uniform(1.6,3.4); t0=rng.uniform(0,.13) if i>8 else rng.uniform(0,.04); ph=rng.rand()*6; am=rng.uniform(0,.03); T=None
            T=np.linspace(t0,L,26); X=(c+np.clip(x0+(x1-x0)*T**1.4+am*np.sin(T*9+ph),.03,.97))*cw; Y=T*(S*k-1)
            for a_ in range(25):
                t=T[a_]; v=b*(.62+.45*min(1,t*2.2)); d.line([X[a_],Y[a_],X[a_+1],Y[a_+1]],fill=tuple(int(min(255,255*q_*v)) for q_ in col)+(255,),width=max(1,int(round(w*(1-.55*(t/L)**3)*k))))
    A=np.asarray(im.resize((S,S),Image.BOX)).astype(float); al=A[...,3:]/255; rgb=A[...,:3]*1.0
    pre=np.stack([gaussian_filter((np.asarray(im.resize((S,S),Image.BOX)).astype(float)[...,i]*al[...,0]),6) for i in range(3)],-1)/(gaussian_filter(al[...,0],6)[...,None]+1e-4); rgb=rgb*(al>.02)+pre*(al<=.02); A=np.dstack([np.clip(rgb,0,255),np.clip(al*1.35,0,1)*255]); return Image.fromarray(A.astype('u1'),'RGBA')
def run(K):
    f=('h_%s'%K if K not in('manA','manB','old','womA','womB','boy') else 'v_%s'%K); vil=f[0]=='v'; I=G+'env/glb0/%s.glb'%f; cf=CFS[K]; fem=bool(cf.get('fem')); kid=K=='boy'; hero=not vil
    g=GLB(I); g.j.setdefault('extensionsUsed',[]); mac={k:v for k,v in cf['M'].items() if k in hf.MO}; det={k:v for k,v in cf['D'].items() if k in hf.MO}
    P0=hf.shape(mac,det); P1=hf.shape(mac,beauty(K,cf)); b=hf.body(); mh=b['mh']; BN=hf.bones(P0); hj=[x[2] for x in BN if x[0].endswith(':Head')][0]; nk=[x[2] for x in BN if x[0].endswith(':Neck')][0]
    P1[:,1]-=(P1[mh][np.argsort(P0[mh][:,1])[:200],1].mean()-P0[mh][np.argsort(P0[mh][:,1])[:200],1].mean()); fade=sm((P0[:,1]-(nk[1]-.03))/.05)[:,None]; P1=P0+(P1-P0)*fade
    # --- 몸 메시의 머리 옮기기
    node,pr,_=[q for q in g.prims() if q[2]=='skin'][0]; V=g.rd(pr['attributes']['POSITION']).astype(float)-UP; F=g.rd(pr['indices']).reshape(-1,3).astype(int); BV=P0[mh]; t=cKDTree(BV); head=V[:,1]>nk[1]-.06; dd,ix=t.query(V[head],k=3)
    w=1/(dd+1e-5); w[dd[:,0]<3e-4]=[1,0,0]; w/=w.sum(1,keepdims=True); V2=V.copy(); V2[head]+=((P1-P0)[mh][ix]*w[:,:,None]).sum(1); print(K,'머리 점',head.sum(),'어긋남 %.4f'%dd[:,0].max(),'옮김 %.4f'%np.abs(V2-V).max())
    u,inv=np.unique(np.round(V,5),axis=0,return_inverse=True); inv=inv.reshape(-1); fn=np.cross(V2[F[:,1]]-V2[F[:,0]],V2[F[:,2]]-V2[F[:,0]]); acc=np.zeros((len(u),3)); [np.add.at(acc,inv[F[:,i]],fn) for i in range(3)]; e_=np.unique(np.sort(np.concatenate([inv[F[:,[0,1]]],inv[F[:,[1,2]]],inv[F[:,[2,0]]]]),1),axis=0); nm_=nz(acc)
    for _ in range(5): a2=nm_*1.; np.add.at(a2,e_[:,0],nm_[e_[:,1]]); np.add.at(a2,e_[:,1],nm_[e_[:,0]]); nm_=nz(a2)
    Nn=nz(nz(acc)*.42+nm_*.58)[inv]; N0=g.rd(pr['attributes']['NORMAL']).astype(float); N2=np.where(head[:,None],Nn,N0)
    pr['attributes']['POSITION']=g.add((V2+UP).astype('f4'),'VEC3'); pr['attributes']['NORMAL']=g.add(N2.astype('f4'),'VEC3'); skin=node['skin']; jl=[g.j['nodes'][i]['name'] for i in g.j['skins'][skin]['joints']]; HJ=[i for i,n in enumerate(jl) if re.sub('mixamorig:?','',n)=='Head'][0]; CJ=[i for i,n in enumerate(jl) if re.sub('mixamorig:?','',n)=='Spine2'][0]
    # --- 기준점
    eye=hf.proxy(P1,'eyes','high-poly'); E=eye['P'].mean(0); top=P1[mh][:,1].max(); hs=(top-E[1])/.118; ex=np.abs(eye['P'][:,0]).mean(); zc=hj[2]+.012*hs; R=lambda p:(np.stack([p[...,0]/hs,(p[...,1]-E[1])/hs,(p[...,2]-zc)/hs],-1))
    BF=b['F']; HV=P1[mh]; hf_=(HV[BF][:,:,1].min(1)>nk[1]-.03)
    # 입 높이: 얼굴 가운데 앞쪽 점에서 찾기
    rng=np.random.RandomState(7+zlib.crc32(K.encode())%97)
    def scalp(q,soft=.006):
        """머리카락이 나는 자리 0~1. q: 머리 크기로 맞춘 좌표"""
        x,y,z=np.abs(q[...,0]),q[...,1],q[...,2]; az=np.degrees(np.arctan2(x,z)); hl=np.interp(az,[0,18,32,44,54,62,70,80,90,102,118,150,180],[.058,.058,.055,.042,.026,.006,-.026,-.026,.006,-.004,-.045,-.072,-.076] if not fem else [.064,.062,.058,.046,.032,.012,-.012,-.010,.012,-.004,-.050,-.080,-.086]); return sm((y-hl)/soft*.5+.5)
    def beardm(q,soft=.007,paint=False):
        x,y,z=np.abs(q[...,0]),q[...,1],q[...,2]; az=np.degrees(np.arctan2(x,z))
        up=np.interp(x,[0,.012,.026,.036,.050,.060,.068,.078],[-.0480,-.0485,-.052,-.060,-.064,-.054,-.036,-.012]); lo=np.interp(az,[0,30,55,75,90],[-.150,-.140,-.120,-.095,-.06]); m=sm((up-y)/soft*.5+.5)*sm((y-lo)/.012)*sm((88-az)/8)
        lip=((x/.0275)**2+((y+.0725)/.0115)**2); 
        if paint: lip=((x/.0265)**2+((y+.0725)/np.where(y>-.0725,.0082,.0098))**2); return m*sm((lip-.85)/.55)
        return m*sm((lip-1)/.35)
    # --- 피부 그림
    S=2048 if hero else 1024; im=Image.open(hf.R+'skins/'+cf['skin']+'_2k.webp').convert('RGB').resize((S,S),Image.LANCZOS); T=np.asarray(im).astype(np.float32)/255; tint=np.array(cf['tint'],np.float32); T=np.clip(T*(tint*.92+.10),0,1); T=T**.96; gy=T.mean(-1,keepdims=True); T=np.clip(gy+(T-gy)*.90,0,1)
    pm=np.full((S,S,3),np.nan,np.float32); UV=b['UV']*S
    for f3 in BF[hf_]:
        a,b_,c=UV[f3]; x0,y0=np.floor(np.minimum(np.minimum(a,b_),c)).astype(int)-1; x1,y1=np.ceil(np.maximum(np.maximum(a,b_),c)).astype(int)+1
        if x1-x0>S*.3 or y1-y0>S*.3: continue
        X,Y=np.meshgrid(np.arange(max(0,x0),min(S,x1+1)),np.arange(max(0,y0),min(S,y1+1))); d=(b_[1]-c[1])*(a[0]-c[0])+(c[0]-b_[0])*(a[1]-c[1])
        if abs(d)<1e-9: continue
        l0=((b_[1]-c[1])*(X+.5-c[0])+(c[0]-b_[0])*(Y+.5-c[1]))/d; l1=((c[1]-a[1])*(X+.5-c[0])+(a[0]-c[0])*(Y+.5-c[1]))/d; l2=1-l0-l1; e=-.25; ok=(l0>e)&(l1>e)&(l2>e); v=HV[f3]; pm[Y[ok],X[ok]]=(l0[ok][:,None]*v[0]+l1[ok][:,None]*v[1]+l2[ok][:,None]*v[2])
    on=~np.isnan(pm[...,0]); q=R(pm[on].astype(float)); H_=T[on].astype(float); hc=np.array(cf['hc']); old=max(cf['M'].get('macro/ageOldM',0),cf['M'].get('macro/ageOldF',0))
    x,y,z=q.T; front=sm((z-.02)/.03); ne=rng.rand(S//2,S//2); ne=gaussian_filter(ne,.5); ne=(ne-ne.mean())/ne.std(); ne=np.asarray(Image.fromarray(ne.astype('f4')).resize((S,S),Image.BICUBIC))[on]
    ey=np.exp(-(((np.abs(x)-ex/hs)/.020)**2+((y-.004)/.012)**2)); H_*=(1-.09*ey*front)[:,None]; lash=np.exp(-(((np.abs(x)-ex/hs)/.017)**2+((y-.0055)/.0035)**2))*front; H_*=(1-.38*lash*(1.2 if fem else .8))[:,None]
    ch=np.exp(-(((np.abs(x)-.043)/.018)**2+((y+.033)/.016)**2))*front; no=np.exp(-((x/.012)**2+((y+.036)/.012)**2))*front; H_*=1+np.outer(ch*(.05 if fem else .025)+no*.0,[.7,-.55,-.45])
    ct=np.exp(-(((np.abs(x)-.052)/.016)**2+((y+.055)/.016)**2))*front; H_*=(1-.03*ct)[:,None]; lp=np.exp(-((x/.024)**4+((y+.0725)/.0085)**4))*front; H_*=1+np.outer(lp*(1. if fem else .15),[.04,-.16,-.11])
    # 나이 주름: 이마, 눈가, 눈 밑, 팔자
    ag=0 if kid else np.clip(old,0,1)*(.8 if fem else 1.); ax=np.abs(x); wr=np.zeros(len(x)); gl=np.zeros(len(x)); er=ex/hs
    def crease(d,w,a): nonlocal wr,gl; wr+=a*np.exp(-(d/w)**2); gl+=a*.5*np.exp(-((d-w*1.9)/(w*1.5))**2)
    for i,yy in enumerate([.034,.0425,.0505]): crease(y-(yy+.0022*np.sin(x*95+i*1.7)+.0012*np.sin(x*230+i)-ax*.06),.0011,ag*.62*np.exp(-(ax/(.036-.004*i))**4)*(.8+.2*np.sin(x*140+i*2)))
    for an in (-.55,-.18,.2,.55):
        dx,dy=ax-(er+.0165),y-.001; al=dx*np.cos(an)+dy*np.sin(an); crease(-dx*np.sin(an)+dy*np.cos(an)+al*al*3,.0008,ag*.55*sm(al/.004)*sm((.017-al)/.008))
    for k_,yy in ((.8,-.0135),(.55,-.0185)): crease(y-(yy+((ax-er)/.022)**2*.006),.0011,ag*k_*.6*np.exp(-((ax-er)/.017)**4))
    tt_=np.clip((-.040-y)/.030,0,1)
    nl=ax-(.0195+.0165*tt_**.8); aa=((.02 if fem else .035)+ag*.55)*sm((-.036-y)/.008)*sm((y+.074)/.010); wr+=aa*np.exp(-(nl/.0022)**2); gl+=aa*.4*np.exp(-((nl-.005)/.004)**2)
    for i in (-1,1): crease(x-i*.0052,.0010,ag*.45*np.exp(-((y-.020)/.007)**4))
    if kid: wr*=0; gl*=0
    H_*=1-np.outer(np.clip(wr*front,0,.85),[.40,.50,.52]); H_*=1+(np.clip(gl*front,0,1)*.16)[:,None]
    hk=np.clip(hc*(1.0 if old<.5 else .85),0,1)
    s_=scalp(q,.016)*np.clip(.93+.06*ne,.3,1); H_=H_*(1-s_[:,None])+hk*s_[:,None]
    if not fem and not kid:
        bm=beardm(q,.030 if BD.get(K,'0') in '0s' else .024,True)*np.clip(.80+.10*ne,0,1)*(1 if BD.get(K,'0')=='e' else .62+.45*np.exp(-(x/.030)**2))*{'0':.05,'s':.20,'t':(.50 if K in ('jesus','solomon','nehemiah','peter') else .34) if hero else .30,'f':.60,'e':.66 if hero else .5}[BD.get(K,'0')]; H_=H_*(1-bm[:,None])+hk*bm[:,None]
    T[on]=np.clip(H_,0,1); T=np.clip(T,0,1); tex=g.img(Image.fromarray((T*255).astype('u1')),'skin',86 if hero else 82); mt=g.j['materials'][pr['material']]; mt['pbrMetallicRoughness']['baseColorTexture']={'index':tex}; mt['pbrMetallicRoughness']['roughnessFactor']=.58
    if K=='david':   # 머리띠를 좁아진 머리에 맞춘다
        for nd_,pp,nn_ in g.prims():
            Q=g.rd(pp['attributes']['POSITION']).astype(float); up=(Q[:,1]>E[1]+.02)&(np.abs(Q[:,0])<.2)
            if nn_=='leather' and up.any(): c_=(Q[up].min(0)+Q[up].max(0))/2; print('머리띠',up.sum(),np.ptp(Q[up],axis=0).round(3)); Q[up,0]=c_[0]+(Q[up,0]-c_[0])*.90; Q[up,2]=c_[2]+(Q[up,2]-c_[2])*.95; pp['attributes']['POSITION']=g.add(Q.astype('f4'),'VEC3')
    # 예전 모델에 점마다 칠해 둔 수염·머리 그늘 지우기
    if 'COLOR_0' in pr['attributes']:
        c0=g.rd(pr['attributes']['COLOR_0']).astype(float); c0=c0/{'f':1,'H':65535,'B':255}.get(g.rd(pr['attributes']['COLOR_0']).dtype.char,1); qv=R(V2); fc=head&(qv[:,1]>-.17); print(K,'점 색',c0[fc][:,:3].min(0).round(2),c0[fc][:,:3].max(0).round(2)); C1=np.ones((len(c0),3)); C1[:]=c0[:,:3]; k=np.where(head,sm((qv[:,1]+.19)/.05),0)[:,None]; C1=C1*(1-k)+k*np.maximum(C1,.93); pr['attributes']['COLOR_0']=g.add(C1.astype('f4'),'VEC3')
    # --- 눈, 눈썹, 속눈썹
    drop=['hair','locks','beard','eyebrows','eyes','eyelashes','band']; g.drop(drop)
    par=[n for n in g.j['nodes']+g.j['scenes'] if g.j['nodes'].index(node) in n.get('children',n.get('nodes',[]))][0]; par=par.get('children',par.get('nodes'))
    mats={m['name']:i for i,m in enumerate(g.j['materials'])}
    def mm(name,tx,ro,mask=None,blend=False,col=(1,1,1)):
        m={'name':name,'doubleSided':name!='eyes','pbrMetallicRoughness':{'baseColorTexture':{'index':tx},'metallicFactor':0,'roughnessFactor':ro,'baseColorFactor':[*col,1]}}
        if mask: m['alphaMode']='MASK'; m['alphaCutoff']=mask
        if blend: m['alphaMode']='BLEND'
        g.j['materials'].append(m); return len(g.j['materials'])-1
    def put(kind,id,mat,push=0,dec=None):
        d=hf.proxy(P1,kind,id) if kind!='eyes' else eye; F_=d['F']; Q=d['P'].copy(); fn=np.cross(Q[F_[:,1]]-Q[F_[:,0]],Q[F_[:,2]]-Q[F_[:,0]]); n=np.zeros_like(Q); [np.add.at(n,F_[:,i],fn) for i in range(3)]; n=nz(n); 
        if kind=='eyebrows': n=nz(n*.2+np.array([0,.35,1])); Q[:,2]+=.0008
        o=np.zeros((len(Q),4)); o[:,0]=HJ; w=np.zeros((len(Q),4)); w[:,0]=1; g.mesh(kind,Q,n,d['UV'],np.ones((len(Q),3)),o,w,F_,mat,skin,par)
    ei=Image.open(hf.R+'eyes/brownlight.webp').convert('RGBA'); A=np.asarray(ei).astype(float); sat=(A[...,:3].max(-1)-A[...,:3].min(-1))/(A[...,:3].max(-1)+1); k=np.clip((sat-.15)/.25,0,1)[...,None]; A[...,:3]=A[...,:3]*(1-k)*np.array([.97,.95,.93])+A[...,:3]*k*np.array([1.02,.85,.71]); put('eyes','high-poly',mm('eyes',g.img(Image.fromarray(A.astype('u1'),'RGBA'),'eyes',90),.12,blend=True))
    bi={'fem':'eyebrow011'}.get('fem') if fem else 'eyebrow010'; bi='eyebrow001' if fem else 'eyebrow010'
    def tinted(fn,c,gm=1.): A=np.asarray(Image.open(hf.R+'textures/'+fn).convert('RGBA')).astype(float)/255; L=A[...,:3].mean(-1); mx=np.percentile(L[A[...,3]>.5],95) if (A[...,3]>.5).any() else 1; A[...,:3]=np.clip((L/mx)[...,None],0,1)*np.clip(np.array(c),0,1); return Image.fromarray((A*255).astype('u1'),'RGBA')
    def fadeA(im_,k): A=np.asarray(im_).astype(float); A[...,3]*=k; return Image.fromarray(A.astype('u1'),'RGBA')
    put('eyebrows',bi,mm('eyebrows',g.img(tinted('eyebrows-%s.webp'%bi,hc*(1. if old<.5 else .8)),'eyebrows',88),.8,blend=True)); ls='eyelashes02' if fem else 'eyelashes01'; put('eyelashes',ls,mm('eyelashes',g.img(fadeA(tinted('eyelashes-%s.webp'%ls,(.05,.035,.03)),.70 if fem else .45),'eyelashes',85),.8,blend=True))
    # --- 머리카락과 수염
    tr=HV[BF[hf_]]; ar=np.linalg.norm(np.cross(tr[:,1]-tr[:,0],tr[:,2]-tr[:,0]),axis=1); vn=np.zeros_like(HV); fnn=np.cross(HV[BF[:,1]]-HV[BF[:,0]],HV[BF[:,2]]-HV[BF[:,0]]); [np.add.at(vn,BF[:,i],fnn) for i in range(3)]
    uu,iv=np.unique(np.round(HV,5),axis=0,return_inverse=True); iv=iv.reshape(-1); ac=np.zeros((len(uu),3)); np.add.at(ac,iv,vn); vn=nz(ac)[iv]
    near=HV[:,1]>nk[1]-.32; KV,KN=HV[near],vn[near]; kt=cKDTree(KV)
    # 귀는 충돌에서 뺀다
    def surf(p): d,i=kt.query(p,k=4); w=1/(d+1e-4); w/=w.sum(-1,keepdims=True); n=nz((KN[i]*w[...,None]).sum(-2)); c=(KV[i]*w[...,None]).sum(-2); return c,n
    tex=strands(np.clip(hc*np.interp(hc.mean(),[.04,.15,.5],[2.9,1.9,1.15]),0,1),seed=5); tj=None
    def sample(fn,n,gap):
        pick=[]; pts=np.zeros((0,3)); m=ar/ar.sum(); 
        for _ in range(60):
            t_=rng.choice(len(ar),n*3,p=m); r=rng.rand(n*3,2); r=np.where(r.sum(1,keepdims=True)>1,1-r,r); p=tr[t_,0]+(tr[t_,1]-tr[t_,0])*r[:,:1]+(tr[t_,2]-tr[t_,0])*r[:,1:]; p=p[rng.rand(len(p))<fn(R(p))]
            for a in p:
                if not len(pick) or np.min(np.linalg.norm(np.array(pick)-a,axis=1))>gap: pick.append(a)
                if len(pick)>=n: return np.array(pick)
            gap*=.95
        return np.array(pick)
    def cards(name,roots,dirs,Ls,lay,wid,seg,wave,grav,rules,ro,tone,tight=0.,back=.006,sh=.012,flow=None):
        n=len(roots); p=roots.copy(); d=nz(dirs); c0,n0=surf(p); d=nz(d-n0*(d*n0).sum(1,keepdims=True)*.6); p=p-d*back; pth=[p+n0*.0012]; nr=[n0]; ph=rng.rand(n)*6.28; fr=rng.uniform(.75,1.3,n)
        if flow is not None: ph=flow+rng.normal(0,.45,n); fr=rng.normal(1,.05,n)

        for i in range(1,seg+1):
            t=i/seg; step=(Ls/seg)[:,None]; c,nn=surf(p); d=d-nn*np.clip((d*nn).sum(1,keepdims=True),None,0)*1.; d=nz(d+np.array([0,-1.,0])*(grav*step/.02)); p=p+d*step
            c,nn=surf(p); e=((p-c)*nn).sum(1); want=np.maximum(lay*np.minimum(1,t*2.4),np.where(p[:,1]<nk[1]-.03,sh,0)); k=np.clip(want-e,0,None); p=p+nn*k[:,None]
            if tight: k=np.clip(e-want*1.25,0,.03)*tight; p=p-nn*k[:,None]
            if rules: p=rules(p)
            pth.append(p.copy()); nr.append(nn)
        P_=np.stack(pth,1); N_=np.stack(nr,1); T_=np.gradient(P_,axis=1); T_=nz(T_); Sd=nz(np.cross(T_,N_)); tt=np.linspace(0,1,seg+1)[None,:]; ln=np.abs(Ls)[:,None]
        wv=wave[:,None]*np.minimum(1,tt*2)*np.sin(ph[:,None]+tt*ln/.030*2*np.pi/1.6*fr[:,None]); wv2=wave[:,None]*.55*np.minimum(1,tt*2)*np.cos(ph[:,None]*1.7+tt*ln/.030*2*np.pi/1.6*fr[:,None]); P_=P_+Sd*wv[...,None]+N_*np.abs(wv2)[...,None]
        tw=rng.uniform(-.45,.45,n)[:,None]*tt; Wd=(wid[:,None]*(1-.35*tt**2)); S2=nz(Sd*np.cos(tw)[...,None]+N_*np.sin(tw)[...,None]); O2=nz(np.cross(S2,T_)); O2*=np.sign((O2*N_).sum(-1,keepdims=True)+1e-9)
        out=[P_-S2*Wd[...,None],P_+O2*(Wd*.38)[...,None],P_+S2*Wd[...,None]]; co=[nz(N_*.75+O2*.35-S2*.45),nz(N_*.75+O2*.45),nz(N_*.75+O2*.35+S2*.45)]
        VV=np.stack(out,2).reshape(-1,3); NN=np.stack(co,2).reshape(-1,3); colm=rng.randint(0,4,n); fl=rng.rand(n)<.5; us=np.array([0.02,.5,.98]); U=np.zeros((n,seg+1,3,2)); U[...,0]=(colm[:,None,None]+np.where(fl[:,None,None],1-us,us))/4; U[...,1]=tt[...,None]*.985+.005
        C=(tone[:,None]*(.50+.50*np.minimum(1,tt*2.6)))[...,None]*np.ones(3); C=np.repeat(np.clip(C,0,1),3,axis=1).reshape(-1,3) if False else np.clip(np.broadcast_to(C[:,:,None,0:1],(n,seg+1,3,3)),0,1).reshape(-1,3)
        base=(np.arange(n)*(seg+1)*3)[:,None,None]+(np.arange(seg)*3)[None,:,None]+np.arange(2)[None,None,:]; a=base.reshape(-1); FF=np.concatenate([np.stack([a,a+3,a+4],1),np.stack([a,a+4,a+1],1)])
        fnm=np.cross(VV[FF[:,1]]-VV[FF[:,0]],VV[FF[:,2]]-VV[FF[:,0]]); flip=(fnm*NN[FF[:,0]]).sum(1)<0; FF[flip]=FF[flip][:,[0,2,1]]
        J=np.zeros((len(VV),4)); J[:,0]=HJ; J[:,1]=CJ; w1=np.clip((nk[1]+.02-VV[:,1])/.10,0,.75)*(VV[:,2]<9); W=np.zeros((len(VV),4)); W[:,0]=1-w1; W[:,1]=w1
        nonlocal tj
        if tj is None: tj=g.img(tex,'hair',84)
        g.mesh(name,VV,NN,U.reshape(-1,2),C,J,W,FF,mm(name,tj,ro,mask=.38),skin,par); return len(FF)
    _r=sample(lambda q:scalp(q)>.55,300,.01); _q=R(_r); print('뿌리 높이',np.histogram(_q[:,1],bins=[-.1,-.05,0,.03,.06,.08,.1,.12])[0], '층', np.round(((_r-surf(_r)[0])*surf(_r)[1]).sum(1)[:5],4))
    style=STY.get(K,('f',0,.5)); tri=0; shoulder=nk[1]-.045; X=np.array([1.,0,0]); Y=np.array([0,1.,0]); Z=np.array([0,0,1.])
    def face(p):
        q=R(p); x,y,z=q.T; bad=(z>.018)&(y<.050)&(y>-.20); lim=np.interp(y,[-.2,-.12,-.05,.0,.05],[.060,.070,.079,.080,.066]); s=np.where(p[:,0]>=0,1,-1); nx=np.where(bad&(np.abs(x)<lim),s*lim,x); p=p.copy(); p[:,0]=nx*hs; return p
    nm='locks' if hero else 'hair'
    if style[0]=='s':
        n=620 if hero else 260; r=sample(lambda q:scalp(q)>.6,n,.0085*hs if hero else .012*hs); q=R(r); n=len(r); sx=np.where(q[:,0]+rng.normal(0,.012,n)>=0,1,-1)[:,None]; fw=sm((q[:,2]-.01)/.05)[:,None]; tp=sm((q[:,1]-.05)/.04)[:,None]
        d=X*sx*(.55*tp+.10)+Z*(-.75*fw-.25+.15*(1-tp))+Y*(.12*fw*tp-1.*(1-tp))+rng.normal(0,.20,(n,3)); L=style[1]*rng.uniform(.75,1.25,n)*(.62+.38*tp[:,0])*np.where(q[:,1]<-.0,.55,1); lay=rng.uniform(.003,.014,n)*(.45+.55*tp[:,0]); 
        tri+=cards(nm,r,d,L,lay,(.0085 if hero else .013)*hs*rng.uniform(.8,1.2,n),5 if hero else 3,.0050*style[2]*rng.uniform(.6,1.4,n),  .30,None,.72,np.clip(.52+lay/.014*.5+rng.normal(0,.08,n),.35,1.1))
    elif style[0] in 'ml' or fem:
        n=520 if hero else 240; r=sample(lambda q:scalp(q)>.55,n,.0085*hs if hero else .012*hs); q=R(r); n=len(r); sx=np.where(q[:,0]+rng.normal(0,.004,n)>=0,1,-1)[:,None]; tp=sm((q[:,1]-.03)/.05)[:,None]; fw=sm((q[:,2]-.0)/.05)[:,None]
        end=shoulder+(style[1] if not fem else -.13); end=np.maximum(end,nk[1]-.012) if not fem else end; end=end+rng.normal(0,.013,n); ln=np.clip((r[:,1]-end),.05,.6)*1.0+.055*tp[:,0]; back=(1-fw)
        d=(X*sx*(1.0*tp+.12)+Z*(-.60*fw-.40*(1-tp)*1.)+Y*(.18*fw*tp-1.1*(1-tp)) if fem else X*sx*(.62*tp+.10)+Z*(-1.25*fw-.45*(1-tp))+Y*(.30*fw-1.1*(1-tp)*(1-fw)))+rng.normal(0,.10,(n,3)); lay=rng.uniform(.005,.017,n)*(1 if not fem else .75)*(.65+.35*tp[:,0])
        tri+=cards('hair' if fem or not hero else nm,r,d,ln,lay,(.0105 if hero else .016)*hs*rng.uniform(.8,1.25,n),8 if hero else 5,.0085*style[2]*rng.uniform(.7,1.3,n),.42 if fem else .30,face,.72,np.clip(.55+lay/.017*.45+rng.normal(0,.08,n),.35,1.1),tight=.8 if fem else .55,back=.012,flow=None if fem else np.abs(q[:,0])*38+q[:,2]*30+q[:,1]*20)
        if fem:   # 머릿수건 앞으로 보이는 앞머리
            k=(q[:,2]>.030)&(q[:,1]>.02); r2=r[k]; m_=len(r2); tri+=cards('locks',r2,d[k],np.full(m_,.075)*rng.uniform(.8,1.2,m_),np.full(m_,.0035),.010*hs*rng.uniform(.8,1.2,m_),5,np.full(m_,.0012),.12,face,.5,np.clip(rng.normal(.8,.1,m_),.5,1),tight=.8)
    if BD.get(K,'0')=='e':
        l0,l1=(.008,.015) if K=='jesus' else BL[BD[K]]; lg=BD[K]=='e'; n=(1000 if hero else 380) if not lg else (640 if hero else 260); r=sample(lambda q:beardm(q)>.55,n,(.0052 if lg else .0036 if hero else .0058)*hs if hero or not lg else .008*hs); q=R(r); n=len(r); mu=(q[:,1]>-.066)&(np.abs(q[:,0])<.034); ck=(q[:,1]>-.066)&~mu; s=np.where(r[:,0]>=0,1,-1)[:,None]; c,nn=surf(r)
        d=np.where(mu[:,None],X*s*1.0-Y*(.50+8*np.clip(np.abs(q[:,:1])-.012,0,.03))+nn*.12,-Y+X*s*-.10+nn*(.10 if lg else .10)+Z*(.18 if lg else .10))+rng.normal(0,.16,(n,3)); cen=np.exp(-(q[:,0]/.035)**2)
        L=rng.uniform(l0,l1,n)*np.where(mu,0,np.where(ck,.45,.60+.40*cen))+np.where(mu,rng.uniform(.016,.026,n)*{'t':.50,'f':.75,'e':1.}[BD[K]],0); lay=np.where(mu,.0040,rng.uniform(.0015,.005,n))+(.010*cen*(~mu)*(l1/.1) if lg else 0)
        q_=lambda p:(p[:,1]-E[1])/hs
        fz=sm((q[:,2]-.022)/.030)
        if lg: L=np.where(mu,L,np.minimum(L,.012+.06*fz*(.35+.65*cen))*(.75+.25*fz))
        def chest(p): 
            if not lg: return p
            y=(p[:,1]-nk[1]); p=p.copy(); tz=chz+.026+.10*np.clip(-y,0,.2); p[:,2]+=np.clip(tz-p[:,2],0,None)*sm((.05-y)/.06)*fz*.12; lim=np.interp(q_(p),[-.30,-.20,-.13,-.10,-.06],[.020,.042,.060,.078,.12])*hs; over=np.abs(p[:,0])-lim; p[:,0]-=np.sign(p[:,0])*np.clip(over,0,None)*.85; return p
        chz=HV[(np.abs(HV[:,0])<.03)&(np.abs(HV[:,1]-nk[1])<.02),2].max()
        tri+=cards('beard',r,d,L,lay,(.0046 if hero else .0080)*hs*rng.uniform(.8,1.25,n)*(1.2 if lg else {'t':.52,'f':.72}[BD[K]]),(6 if hero else 4) if lg else 2,(.0022 if not lg else .0036)*rng.uniform(.4,1.3,n)*(1-.7*np.exp(-((q[:,1]+.085)/.012)**2)*cen),.22 if lg else .05,chest,.75,np.clip((.80 if lg else 1.15)+rng.normal(0,.13,n)-(0 if lg else .0),.5,1.5),back=.003,sh=.004)
    g.save(G+'env/glb/%s.glb'%f if K!='david' else G+'game/models/david.glb'); print(K,'삼각형',tri,os.path.getsize(G+'env/glb/%s.glb'%f if K!='david' else G+'game/models/david.glb')//1000,'KB')
for k in sys.argv[1:]: run(k)
