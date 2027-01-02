"""real.py 이름… : 진짜 사람 얼굴(마이크로소프트 로켓박스, MIT)을 바탕으로, 영화 그림 같은 얼굴을 새로 만든다. 몸·옷·뼈대는 env/glb0 의 것.
  rb/geo/X.json(점) + rb/tex/X_head_*.png(그림) -> 얼굴 다듬기, 붓 느낌 칠하기, 굵은 머리 가닥 -> env/glbR/X.glb"""
import sys,zlib
import os
_a=sys.argv; exec(open('/root/g3d/mk/reface.py').read().split('def run(K)')[0])
import cv2
from scipy.ndimage import map_coordinates
lin=lambda c:np.where(np.asarray(c)<=.04045,np.asarray(c)/12.92,((np.asarray(c)+.055)/1.055)**2.4)
rgb=lambda h:np.array([int(h[i:i+2],16)/255 for i in(0,2,4)])
gs=lambda q,c,r:np.exp(-(((q-np.array(c))/np.array(r))**2).sum(-1))
D0=dict(src='Medical_Male_02',hair='743a1f',eye=1.12,brow='3a1d12',iris='6b3a1c',warm=1.,freck=0,blush=1.,st='curl')
T=dict(david=dict(st='big',young=1.,sh=1.,slim=0,eye=1.27,frown=.24,freck=1.,band='b89c72',cloth='8a4432',sash='5a3a22',hair='642f1b'))
# 사람마다 다르게(2026-12-28): 성경 구절이 먼저, 없으면 나이·하던 일·옛 그림 전통. sk 살빛, 얼굴형 값은 shape() 참고
_m=dict(eye=1.10,sh=.55,slim=.03,frown=.05,bth=.80,crl=.7,blush=.40,fd=1,vol=2.1,n=300)            # 남자 기본
_o=dict(st='long',eye=1.02,sh=.40,slim=.02,frown=.10,blush=.45,K=.45,wv=.75,n=430,nb=230,bth=.95,brow='77706a',age_=.9) # 어르신
_w=dict(st='fem',fem=1,eye=1.12,sh=.55,slim=.04,frown=0,blush=.65,bth=.36,brow='4a2f22',smile=2.4,bl=.86)  # 여자
for _b,_d in((_m,dict(
 # 흙(아다마)으로 지으심: 붉은 흙빛 살, 뒤로 넘긴 긴 머리, 수염 없음
 adam=dict(src='Male_Adult_08',sk='b87a52',hair='3a2016',brow='2a1710',st='big',part='back',crl=.45,soft=.8,len=1.75,vol=1.7,n=330,jw=.45,cb=.5,nw=.35,wid=.02,lp=.5,ba=.2,bth=.95),
 # 사십 세(창 25:20), 온순한 사람: 갸름한 얼굴, 옆으로 넘긴 짧은 머리, 단정한 수염
 isaac=dict(src='Sports_Male_02',sk='c7956d',hair='4a3426',bc='46301f',part='side',crl=.35,soft=.7,len=.62,vol=1.3,wid=-.05,cd=.45,nl=.7,ck=-.35,stub=.7,by=.15,sad=.25,age_=.25,eye=1.06),
 # 매끈한 사람(창 27:11): 수염 자국도 없음, 밤색 머리, 가는 콧날, 영리한 눈매
 jacob=dict(src='Male_Adult_07',sk='cd9b75',hair='7a4c2a',brow='54331d',crl=.55,soft=.6,len=1.25,vol=1.6,wid=-.03,nl=.35,nh=.35,nw=-.35,jw=-.5,et=.7,ch=.2,bth=.62,ba=.5,iris='6d5226'),
 # 십칠 세, 용모가 빼어나고 아름다움(창 37:2, 39:6), 수염을 깎음(창 41:14)
 joseph=dict(src='Male_Adult_20',sk='c98f66',hair='1f1512',brow='1c1210',part='fringe',fy=173.6,crl=.95,len=.50,vol=1.35,n=420,lw=.82,young=.9,eye=1.24,sh=.9,jw=-.45,lp=.7,ba=.45,bth=.85,iris='4a2a16'),
 # 군대 지휘관: 짧게 깎은 머리, 네모난 턱, 검은 수염, 그을린 살
 joshua=dict(src='Business_Male_06',sk='b58155',hair='1f1713',brow='1c1310',part='back',crl=.35,len=.30,vol=.55,n=560,lw=.75,jw=.85,ch=.45,br=.6,wid=.03,nw=.2,stub=.85,frown=.13,bth=1.15,age_=.35),
 # 타작하던 농부, 왕자 같은 모습(삿 8:18): 덥수룩한 앞머리, 거뭇한 수염 자국
 gideon=dict(src='Sports_Male_04',sk='bd8455',hair='5a3a22',brow='3d2616',part='fringe',fy=172.9,crl=1.1,len=.72,vol=1.9,n=330,stub=.75,ck=.35,nw=.55,jw=.15,nl=-.3,wid=.02,ba=-.2,es=.4),
 # 머리 일곱 가닥, 삭도를 대지 않음(삿 16:13, 17): 땋은 머리와 덥수룩한 수염, 큰 몸
 samson=dict(src='Business_Male_05',sk='a96c42',hair='2b1a13',brow='20130e',part='back',crl=.25,len=.55,vol=.8,n=520,braid=1,ln=134,jw=1.0,wid=.06,br=.7,nw=.5,cb=.4,beard=(5.2,.85),nb=300,bc='2b1a13',frown=.16,bth=1.25),
 # 키가 어깨 위만큼 더 크고 준수함(삼상 9:2): 검은 머리를 뒤로, 각진 수염
 # 블레셋의 싸움 돋우는 자(삼상 17:4-7): 2D 영상처럼 네모난 얼굴, 짙은 눈썹, 검고 풍성한 수염
 goliath=dict(src=__import__('os').environ.get('GSRC','Male_Adult_21'),sk='a8683f',hair='0f0c0b',brow='0c0908',bc='0f0c0b',part='back',crl=.8,len=1.5,vol=1.5,n=420,jw=.95,wid=.06,br=1.0,nw=.7,nl=.4,nh=.3,cb=.6,eye=1.04,beard=(3.9,1.0),nb=640,bcl=1.25,bth=1.75,frown=.46,age_=.55,blush=.3),
 saul=dict(src='Medical_Male_01',sk='bb8258',hair='17110f',brow='17100d',part='back',crl=.30,soft=.7,len=.85,vol=1.0,n=380,jw=.55,cb=.6,cd=.35,ch=.35,br=.4,nl=.4,beard=(1.5,.42),bsq=1,nb=520,bcl=.8,frown=.17,bth=1.2,ba=.35,age_=.3),
 # 젊은 왕(왕상 3:7): 까마귀같이 검고 굽슬굽슬한 머리(아 5:11), 가는 수염
 solomon=dict(src='Male_Adult_16',sk='c79167',hair='15100f',brow='1a1210',crl=1.0,soft=.5,len=1.2,vol=2.0,n=340,wid=-.02,jw=-.2,lp=.5,nl=.2,et=.4,stub=.95,ba=.6,bth=.8,eye=1.16,iris='3f2413'),
 # 털이 많은 사람(왕하 1:8): 거칠게 뻗친 긴 머리와 수염, 여윈 볼
 elijah=dict(tmp=1,src='Male_Adult_04',sk='94602f',hair='5a4a3c',brow='3a2c22',crl=1.15,len=1.75,vol=2.9,n=430,lw=.8,ck=-1.0,cb=.8,cd=.5,nl=.7,nh=.6,eb=.9,wid=-.03,beard=(6.2,.75),nb=330,bw=1.2,bc='54463a',frown=.14,bth=1.35,age_=.75,eye=1.04),
 # 대머리(왕하 2:23): 둥근 얼굴, 통통한 볼, 짧고 촘촘한 수염
 elisha=dict(src='Business_Male_04',sk='c78f64',hair='6b4c36',bald=1,crl=.4,len=.35,vol=.45,n=420,lw=.7,ck=.9,jw=.45,wid=.07,nw=.5,nl=-.2,cd=-.4,beard=(1.7,.44),nb=480,bcl=.7,bc='5d412d',ba=.3,bth=.75,smile=2.4,age_=.3),
 # 바닷길로 달아난 사람: 두건, 큰 코, 희끗한 짧은 수염, 처진 눈썹
 jonah=dict(src='Male_Adult_11',sk='b07748',hair='6d5b4a',brow='4a3a2c',crl=.7,len=.6,vol=.9,hat='turban',hc_='5f7f8c',th=.85,nl=1.0,nh=.8,nw=.3,ck=.2,cd=.2,beard=(2.2,.52),nb=420,bc='7a6a5a',bcl=.6,sad=.8,age_=.65,eye=1.0),
 # 이십오 세에 왕이 됨(왕하 18:2): 밝은 살빛, 턱선만 따라 난 수염, 물결 머리
 hezekiah=dict(src='Business_Male_01',sk='ca9771',hair='5a3522',brow='41261a',part='side',crl=.6,soft=.6,len=1.0,vol=1.7,wid=-.01,jw=.1,nh=.3,nw=-.2,lp=.25,stub=.85,by=.2,bth=.75,eye=1.14,iris='66512c'),
 # "나는 아이라"(렘 1:6), 눈물의 선지자: 여위고 창백한 얼굴, 힘없이 늘어진 머리, 슬픈 눈썹
 jeremiah=dict(src='Business_Male_03',sk='c29070',hair='33261f',brow='30221b',st='long',ln=155,wv=.35,vol=.8,n=520,lw=.8,ck=-.9,cb=.45,wid=-.07,cd=.35,eb=1.0,nl=.45,nw=-.3,stub=.55,sad=1.15,bth=.7,eye=1.14,frown=0),
 # 흠이 없고 용모가 아름다운 소년(단 1:4), 옛 그림에서도 늘 수염 없는 청년: 단정한 단발
 daniel=dict(src='Male_Adult_01',sk='c9966e',hair='3b2418',brow='332015',part='fringe',fy=173.0,crl=.18,soft=.9,len=.78,vol=1.15,n=460,young=1.,eye=1.20,sh=.9,jw=-.6,wid=-.02,nw=-.35,nl=-.3,ba=.15,bth=.62),
 # 바사 왕의 술 관원(느 1:11): 높은 궁정 모자, 네모나게 다듬은 곱슬 수염
 nehemiah=dict(src='Sports_Male_01',sk='bf8a5e',hair='261b16',brow='231813',part='back',crl=.8,len=.65,vol=1.3,hat='cap',hc_='7d2f2a',caph=8.5,jw=.35,wid=.03,nl=.5,nh=.5,ck=.15,beard=(4.2,.46),bsq=1,bcl=1.1,nb=620,bth=1.05,ba=.4,age_=.4,eye=1.06),
 # 광야에서 산 사람(마 3:4): 햇볕에 탄 살, 여윈 볼, 엉킨 긴 머리와 수염
 baptist=dict(src='Male_Adult_06',sk='8a5530',hair='2e1c13',brow='24150e',crl=.5,soft=.0,len=2.5,vol=2.7,n=420,lw=.72,ck=-.9,cb=.9,eb=.6,wid=-.02,br=.4,nl=.3,beard=(4.6,.62),nb=360,bw=1.1,frown=.14,bth=1.15,eye=1.10),
 # 삼십 세쯤(눅 3:23): 올리브빛 살, 가운데로 넘긴 어깨 길이 머리, 짙은 갈색 수염, 온화한 눈
 jesus=dict(src='Male_Adult_02',sk='bd8a5c',hair='46291a',bc='402618',iris='4f301b',brow='33200f',st='big',crl=.42,soft=1,len=1.7,vol=1.35,n=400,bth=.62,frown=0,by=.15,ba=.2,wid=-.01,nl=.25,cd=.1,beard=(1.6,.36),bpt=.3,nb=700,bcl=.35,eye=1.15,smile=4.2),
 # 옛 그림 전통: 짧은 곱슬의 희끗한 머리, 짧고 둥근 수염, 다부진 어부
 peter=dict(src='Male_Adult_14',sk='a86f45',hair='9b948a',brow='5d5148',part='fringe',fy=175.0,crl=.75,len=.36,vol=.85,n=560,lw=.72,wid=.08,jw=.75,ck=.55,nw=.8,nl=-.1,cd=-.3,br=.4,beard=(1.9,.50),nb=520,bcl=1.1,bc='a39c92',bth=1.15,age_=.7,eye=1.04),
 # 옛 기록과 그림: 벗어진 머리, 맞닿은 눈썹, 굽은 코, 길고 뾰족한 수염
 paul=dict(src='Male_Adult_13',sk='c08e66',hair='2e2019',brow='231712',part='back',crl=.35,len=.42,vol=.7,n=420,lw=.7,rec=1.7,wid=-.04,ck=-.45,nl=.9,nh=1.0,cd=.45,eb=.5,b0=.25,beard=(6.0,.60),bpt=1.0,nb=420,bc='33241b',bth=1.0,age_=.6,eye=1.12),
 manA=dict(crl=.6,src='Male_Adult_08',hair='462f22',len=.6,vol=1.2,stub=.6,n=130,sk='bd8558',nw=.4,jw=.3),manB=dict(crl=.6,src='Male_Adult_14',hair='2f231c',len=.5,vol=.9,stub=1.,n=130,sk='a06a42',wid=.05,ck=.5,nl=.5))),
 # 팔십 세(출 7:7), 눈이 흐리지 않음(신 34:7): 네모난 얼굴, 숱 많은 잿빛 곱슬머리와 물결 수염
 (_o,dict(moses=dict(src='Male_Adult_05',sk='ab7347',st='big',part='back',crl=.9,len=1.35,vol=2.6,n=360,hair='8d857a',iris='4f3520',brow='5c544c',jw=.7,wid=.04,br=.7,nl=.6,nh=.5,cb=.4,bw=1.3,beard=(9.5,.95),nb=300,bth=1.25,age_=1.),
 # 육백 세(창 7:6): 벗어진 이마, 새하얗고 넓은 수염, 깊은 주름
 noah=dict(src='Business_Male_07',sk='c2926e',st='big',part='back',rec=2.4,crl=.6,len=1.25,vol=1.9,n=330,hair='d8d3c8',brow='c4beb2',iris='56646a',ck=.4,nw=.7,nl=.5,wid=.05,eb=.6,beard=(11,1.35),nb=300,bw=1.,bth=1.2,sad=.4,age_=1.2),
 # 칠십오 세(창 12:4), 장막에 산 사람: 끈을 두른 머릿수건, 매부리코, 긴 회색 수염
 abraham=dict(src='Medical_Male_03',sk='a5713f',st='long',ln=157,vol=.5,n=300,hair='9a9185',brow='6e665d',hat='kef',hc_='e2d6bd',hs='8a5a3a',cordc='3a261a',nl=.8,nh=1.0,cd=.4,ck=-.35,cb=.5,beard=(7.2,.85),bpt=.6,nb=330,age_=1.),
 # 늙어 머리가 희어짐(삼상 12:2), 삭도를 대지 않음(삼상 1:11): 곧고 아주 긴 흰 머리, 야윈 얼굴
 samuel=dict(src='Male_Adult_03',sk='c99c7b',ln=143,wv=.25,vol=.8,n=560,lw=.85,hair='c9c6c0',brow='a8a39a',wid=-.07,ck=-.7,cd=.55,cb=.4,nl=.5,nw=-.3,eb=.8,beard=(8.8,.60),bpt=.8,nb=420,bw=.3,bth=.75,sad=.3,age_=1.1,iris='4a5560'),
 old=dict(src='Business_Male_07',sk='bb865c',hair='b3ada2',ln=156,beard=(5.5,1.2),n=150,nb=120,nl=.6,wid=.03))),
 # 이스라엘의 어머니(삿 5:7): 나이 든 강인한 얼굴, 희끗한 머리
 (_w,dict(deborah=dict(src='Female_Adult_01',sk='b67c52',hair='7d7268',brow='4d4038',fh=1.7,jw=.6,cb=.7,nl=.5,nh=.4,wid=.03,age_=.7,bth=.55,ba=.4,eye=1.02,smile=1.4,blush=.35),
 # 모압 여인, 밭에서 일함: 짙은 살빛, 검은 머리가 보임, 둥근 볼
 ruth=dict(src='Medical_Female_02',sk='a56d46',hair='1d1310',brow='1f1511',fh=2.0,ck=.5,wid=.03,nw=.4,lp=.6,bth=.52,es=.3,eye=1.14),
 # 마음이 슬픈 여인(삼상 1:15): 창백하고 갸름한 얼굴, 처진 눈썹
 hannah=dict(src='Female_Adult_09',sk='c99a77',hair='6a4128',brow='5a3b28',fh=1.2,wid=-.05,ck=-.35,cd=.35,sad=.7,eb=.5,age_=.25,nl=.3,eye=1.08,smile=1.0,blush=.4),
 # 용모가 곱고 아리따움(에 2:7), 바사 왕궁: 또렷한 눈매, 검은 머리
 esther=dict(src='Business_Female_01',sk='c79266',hair='14100f',brow='181110',fh=2.2,cb=.6,jw=-.5,et=1.0,lp=.6,ba=.8,bth=.46,eye=1.22,nl=.15,nw=-.3),
 # 갈릴리 나사렛의 어린 처녀(눅 1:27): 앳되고 둥근 얼굴, 갈색 머리
 mary=dict(src='Female_Adult_07',sk='c6946a',hair='52321f',brow='4a2f20',fh=1.3,ck=.45,cd=-.5,jw=-.35,wid=.01,nl=-.4,nw=-.2,eye=1.22,bth=.34),
 womA=dict(src='Medical_Female_02',hair='4a2e20',brow='4a3020',sk='c28d64'),womB=dict(src='Female_Adult_09',hair='9a948a',brow='7b736a',age=1,blush=.4,sk='b98b68',age_=.9,ck=.4,wid=.03))),
    (_m,dict(boy=dict(crl=.9,src='Male_Child_01',hair='3a241a',len=.6,vol=1.5,n=130,sh=.2,young=.6,eye=1.18,frown=0,slim=0,blush=.8,bth=.55,S=.98,smile=2.2,sk='c99168')))):
    for _k,_v in _d.items(): T[_k]={**dict(st='big'),**_b,**_v}
VILL=('manA','manB','old','womA','womB','boy')
CN={}
def canon(c):
    """얼굴마다 다른 눈·입 자리를 기준 얼굴(눈 168.6, 입 160.84)에 맞추는 값"""
    k=c['src']
    if k not in CN:
        P,U=soup(k,'_head'); p,u=P.reshape(-1,3),U.reshape(-1,2); e=p[(u[:,1]<.16)&(u[:,0]>.2)&(u[:,0]<.35)&(p[:,0]>0)].mean(0); m=p[(u[:,0]<.2)&(u[:,1]<.41)&(np.abs(p[:,0])<.6)]; m=m[m[:,2]>m[:,2].max()-.25]; fm='Female' in k; sh=np.array([0,168.6,10.59])-np.array([0,e[1],e[2]]) if abs(e[1]-168.6)>1 else np.zeros(3); hb=(json.load(open(G+'rb/geo/%s.json'%k))['b']); hb=np.array([v for n,v in hb.items() if n.endswith('_Head')][0]); kk=3.33/e[0] if 'Child' in k else 1.; sh=np.array([0,168.6,10.59])-np.array([0,e[1],e[2]])*kk if abs(e[1]-168.6)>1 else np.zeros(3); CN[k]=dict(sh=sh,kk=kk,ky=(168.6-160.84)/((e[1]-m[:,1].mean())*kk),hj=hb*kk+sh); print(k,'눈',e.round(2),'입',m[:,1].mean().round(2),'비율',round(CN[k]['ky'],3))
    return CN[k]
_sk=None
def skull(V,tmp=0):
    """부푼 머리카락·쪽 찐 머리 모양을 걷어 내고 맨머리로 (새 머리 가닥을 얹기 위해)"""
    global _sk; C=np.array([0,168.,0.])
    if _sk is None: P=soup('Male_Adult_05','_head')[0].reshape(-1,3); P=P[P[:,1]>157]; d=P-C; r=np.linalg.norm(d,axis=1); _sk=(cKDTree(d/r[:,None]),r)
    d=V-C; r=np.linalg.norm(d,axis=1); q,i=_sk[0].query(d/r[:,None],k=4); w=1/(q+.02); lim=(_sk[1][i]*w).sum(1)/w.sum(1)*.985; az=np.degrees(np.arctan2(np.abs(V[:,0]),V[:,2])); rg=(V[:,1]>172)&(V[:,1]<174.4)&(az<50); k_=np.clip(np.median(r[rg]/lim[rg]),1,1.12) if rg.any() else 1.; lim=lim*(k_+(1-k_)*sm((V[:,1]-174)/9)*.75); w=np.maximum(sm((V[:,1]-174.5+tmp*4.5*sm((az-32)/22))/(2+tmp*3)),sm((az-88)/8))*sm((V[:,1]-157)/2); ear=np.exp(-((np.abs(V[:,0])-9)/2.2)**2-((V[:,1]-166.5)/4)**2-((V[:,2]+0.5)/3)**2); w=w*(1-np.clip(ear*1.6,0,1)*(np.abs(V[:,0])<11.2)); nr=np.minimum(r,lim); out=V+(d/r[:,None])*((nr-r)*w)[:,None]; k=(V[:,2]<-9.5)&(V[:,1]<=160); out[k,2]=np.maximum(out[k,2],-8.5); return out
def relax(V,F,n=60):
    """이마 위쪽의 층을 고르게 편다(사진 속 머리가 부풀어 있던 사람만)"""
    u,iv=np.unique(np.round(V,3),axis=0,return_inverse=True); iv=iv.reshape(-1); f=iv[F]; e=np.unique(np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1),axis=0); e=e[e[:,0]!=e[:,1]]; az=np.degrees(np.arctan2(np.abs(u[:,0]),u[:,2])); w=np.maximum(sm((u[:,1]-172.6)/1.6),sm((az-38)/12)*sm((u[:,1]-169.8)/2))*sm((100-az)/15+sm((u[:,1]-175)/2)); w=w[:,None]; dg=np.maximum(np.bincount(e.reshape(-1),minlength=len(u)),1)[:,None]
    for _ in range(n): a=np.zeros_like(u); np.add.at(a,e[:,0],u[e[:,1]]); np.add.at(a,e[:,1],u[e[:,0]]); u=u+(a/dg-u)*w*.6
    return u[iv]
def recede(a,c): return 3.2*c.get('rec',0)*sm((60-a)/25)-(0 if not c.get('bald') else 0)
def look(V,c): q=np.array(V,float); y=q[...,1]; q[...,1]=np.where(y<168.6,168.6+(y-168.6)*canon(c)['ky'],y); return q
# ---------- 머리 그물 읽기·곱게 나누기
def soup(k,mat):
    o=json.load(open(G+'rb/geo/%s.json'%k))['m'][0]; P=np.array(o['P']).reshape(-1,3); U=np.array(o['UV']).reshape(-1,2); i=np.concatenate([np.arange(g['start'],g['start']+g['count']) for g in o['gr'] if o['M'][g['materialIndex']].endswith(mat)]); return P[i].reshape(-1,3,3),U[i].reshape(-1,3,2)
def loop(P,U):
    """한 번 곱게 나누기(루프 방식). 그림 자리는 그대로"""
    V,F=np.unique(np.round(P.reshape(-1,3),3),axis=0,return_inverse=True); F=F.reshape(-1,3); n=len(V); e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); op=np.concatenate([F[:,2],F[:,0],F[:,1]]); k=np.sort(e,1); uq,iv,ct=np.unique(k,axis=0,return_inverse=True,return_counts=True); iv=iv.reshape(-1)
    ru=np.unique(np.c_[F.reshape(-1),np.round(U.reshape(-1,2)*400).astype(int)],axis=0); fix=np.bincount(ru[:,0],minlength=n)>1; fix&=V[:,1]<V[:,1].max()-11   # 이마 위는 매끈하게. 그림이 갈라지는 자리(입술 선 등)는 그대로
    so=np.zeros((len(uq),3)); np.add.at(so,iv,V[op]); mid=(V[uq[:,0]]+V[uq[:,1]])/2; E=np.where(((ct==2)&~(fix[uq[:,0]]&fix[uq[:,1]]))[:,None],.375*(V[uq[:,0]]+V[uq[:,1]])+.125*so,mid)
    val=np.zeros(n); nb=np.zeros((n,3)); [(np.add.at(val,uq[:,i],1),np.add.at(nb,uq[:,i],V[uq[:,1-i]])) for i in(0,1)]; bd=np.zeros(n,bool); bd[uq[ct!=2].reshape(-1)]=True; b=np.where(val==3,3/16,3/(8*np.maximum(val,1)))[:,None]; Vn=np.where((bd|fix)[:,None],V,V*(1-val[:,None]*b)+nb*b)
    m=len(F); ab,bc,ca=E[iv[:m]],E[iv[m:2*m]],E[iv[2*m:]]; a,b_,c=Vn[F[:,0]],Vn[F[:,1]],Vn[F[:,2]]; uab,ubc,uca=(U[:,0]+U[:,1])/2,(U[:,1]+U[:,2])/2,(U[:,2]+U[:,0])/2; st=lambda *x:np.stack(x,1)
    return np.concatenate([st(a,ab,ca),st(ab,b_,bc),st(ca,bc,c),st(ab,bc,ca)]),np.concatenate([st(U[:,0],uab,uca),st(uab,U[:,1],ubc),st(uca,ubc,U[:,2]),st(uab,ubc,uca)])
def weld(P,U):
    k=np.round(np.c_[P.reshape(-1,3),U.reshape(-1,2)*50],3); u,i,inv=np.unique(k,axis=0,return_index=True,return_inverse=True); F=inv.reshape(-1,3); return P.reshape(-1,3)[i],U.reshape(-1,2)[i],F
def normals(V,F):
    u,iv=np.unique(np.round(V,3),axis=0,return_inverse=True); iv=iv.reshape(-1); f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); a=np.zeros((len(u),3)); [np.add.at(a,iv[F[:,j]],f) for j in range(3)]; return nz(a)[iv]
EY=np.array([3.35,168.4,9.6])
def sculpt(V,c,U=None):
    """얼굴 다듬기(cm): 눈을 키우고 눈썹뼈·코·턱을 또렷하게"""
    V=V.copy(); s=np.where(V[:,:1]>=0,1,-1); mn=1-.85*c.get('fem',0); fk_=min(1,c.get('frown',.34)/.34); q=look(V,c)*np.c_[s[:,0],np.ones(len(V)),np.ones(len(V))]; fr=sm((q[:,2]-3)/4)[:,None]; d=np.zeros_like(q); k=c['eye']-1
    r=np.linalg.norm((q-EY)/np.array([1,1,1.4]),axis=1); w=sm((4.2-r)/2.4)[:,None]; d+=(q-EY)*k*w
    g=lambda c_,r_,v:gs(q,c_,r_)[:,None]*np.array(v)
    d0=d; d=np.zeros_like(q)
    d+=g((1.7,170.6,12),(1.5,1.1,3),(0,-.34*fk_+.10*(1-fk_),.28*fk_+.10))+g((4.6,170.8,10.5),(1.6,1.1,3),(.05,.16,.12))                   # 눈썹뼈
    d+=g((0,164.6,14.8),(1.9,1.7,2.4),(0,.10,.32))+g((1.5,164.0,13),(1.,1.,2),(.16,0,0))+g((.8,168.0,12.4),(.8,2.4,2),(.07,0,.18)) # 코
    d+=g((6.1,159.4,4.5),(2.4,2.4,3.5),(.42,-.10,.1))+g((0,156.6,11),(2.6,1.7,3),(0,-.18,.42))+g((5.6,165.3,8.6),(2.,1.5,2.5),(.20,.12,.15))-g((5.2,161.8,8.6),(1.8,1.7,2.5),(.22,0,.12)) # 턱, 광대, 볼
    d=d0+d*mn
    d+=g((2.5,161.4,11.5),(.9,.8,2),(.08,.13*c.get('smile',1),-.05)); 
    sk=np.ones(len(V)) if U is None else 1.-((U[:,1]<.2)&(U[:,0]>.19)&(U[:,0]<.36)); fw=c.get('frown',.34)
    d+=sk[:,None]*fw*(g((2.6,169.45,10.8),(1.9,.60,2.2),(0,-.42,.10))+g((1.5,170.3,12),(1.3,1.1,3),(-.22,-.30,.22))+g((3.4,167.3,10.5),(1.6,.55,2),(0,.16,.05)))   # 찌푸린 눈썹, 무거운 눈꺼풀
    yg=c.get('young',0)
    if yg:
        d+=yg*(g((5.6,162.6,8.6),(2.6,2.6,3.5),(.38,.05,.42))+g((0,164.5,14.8),(1.4,1.3,2),(0,.06,-.30))+g((1.25,164.1,13.6),(1.0,1.0,1.8),(.24,0,.12))-g((6.4,158.6,4),(2.6,2.4,4),(.46,-.10,0))+g((0,161.0,13),(2.2,.9,2.5),(0,0,.10)))
    if c.get('sh'): d[:,1]+=c['sh']*np.interp(q[:,1],[148,152,156.5,163.8,168],[1.15,1.6,2.3,.85,0])*np.clip((q[:,2]+6)/8,0,1)*sk
    d+=shape(q,c)*sk[:,None]
    V+=d*np.c_[s[:,0],np.ones(len(V)),np.ones(len(V))]; n=sm((171.5-V[:,1])/9)*sm((V[:,1]-152)/5); V[:,0]*=1-c.get('slim',.07)*n; V[:,0]*=1+c.get('wid',0)*sm((178-V[:,1])/6)*sm((V[:,1]-152)/6); return V
def shape(q,c):
    """사람마다 다른 얼굴형(값 1 = 뚜렷하게 다름). jw 턱 너비, ck 볼살, cb 광대, nl 코 길이, nh 매부리, nw 콧방울, ch 턱 끝 앞으로, cd 턱 끝 아래로, br 눈썹뼈, lp 입술, es 눈 사이, et 눈꼬리 올림, fh 이마 높이, eb 눈 밑 꺼짐"""
    g=lambda c_,r_,v:gs(q,c_,r_)[:,None]*np.array(v); w=lambda k:c.get(k,0); d=np.zeros_like(q); x,y,z=q[:,0],q[:,1],q[:,2]
    d+=w('jw')*(g((6.3,159.2,4.2),(2.6,2.8,4.2),(.95,-.12,.15))+g((3.2,156.8,9.5),(2.2,1.8,3),(.45,0,0)))+w('ck')*g((5.3,161.9,8.4),(2.1,2.3,3),(.55,0,.45))+w('cb')*g((5.7,165.6,8.4),(2.1,1.4,2.8),(.42,.08,.32))
    d+=w('nl')*(g((0,164.1,14.6),(1.7,1.5,2.6),(0,-.55,.25))+g((0,166.4,13.6),(1.1,1.8,2.2),(0,-.15,.12)))+w('nh')*(g((0,167.2,13.2),(1.0,1.15,2.),(0,0,.55))+g((0,163.9,15),(1.1,.8,1.6),(0,-.28,-.06)))+w('nw')*(g((1.6,164.0,12.9),(1.1,1.1,2.),(.48,0,.05))+g((.7,164.6,14.6),(1.,1.1,1.8),(.22,0,.05)))
    d+=w('ch')*g((0,156.6,11),(2.4,1.8,3),(0,0,.75))+w('cd')*g((0,156.2,9),(4.,2.6,5),(0,-1.0,0))+w('br')*g((2.6,170.4,11.4),(3.2,.9,3),(0,-.10,.48))+w('lp')*(g((0,160.2,12.8),(2.3,.6,2),(0,-.14,.28))+g((0,161.6,13),(2.3,.6,2),(0,.10,.22)))
    d[:,0]+=w('es')*.34*gs(q,(3.3,168.6,10.4),(2.4,2.1,3.2)); k=gs(q,(3.35,168.5,10),(2.7,1.5,3)); d[:,1]+=w('et')*k*(x-3.35)*.16; d+=w('eb')*g((3.2,166.6,10.8),(1.9,.7,2.2),(0,0,-.32)); d[:,1]+=w('fh')*1.1*sm((y-171.5)/6)*sm((z+4)/8)
    return d
# ---------- 그림 자리마다 얼굴 좌표 구하기
def bake(P,U,S):
    pm=np.full((S,S,3),np.nan,np.float32); uv=np.stack([U[...,0]*S,(1-U[...,1])*S],-1)
    for p,t in zip(P,uv):
        x0,y0=np.floor(t.min(0)).astype(int)-1; x1,y1=np.ceil(t.max(0)).astype(int)+1; X,Y=np.meshgrid(np.arange(max(0,x0),min(S,x1+1)),np.arange(max(0,y0),min(S,y1+1))); a,b,c=t; d=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(d)<1e-9 or not X.size: continue
        l0=((b[1]-c[1])*(X+.5-c[0])+(c[0]-b[0])*(Y+.5-c[1]))/d; l1=((c[1]-a[1])*(X+.5-c[0])+(a[0]-c[0])*(Y+.5-c[1]))/d; l2=1-l0-l1; ok=(l0>-.05)&(l1>-.05)&(l2>-.05); pm[Y[ok],X[ok]]=l0[ok][:,None]*p[0]+l1[ok][:,None]*p[1]+l2[ok][:,None]*p[2]
    return pm
def kuwa(A,r):
    """붓으로 칠한 듯한 거르기: 네 귀퉁이 가운데 가장 고른 쪽의 색"""
    A=A.astype(np.float32); L=A.mean(-1); k=(r+1,r+1); out=np.zeros_like(A); best=np.full(L.shape,1e9,np.float32)
    for an in((0,0),(r,0),(0,r),(r,r)):
        m=cv2.blur(A,k,anchor=an); v=cv2.blur(L*L,k,anchor=an)-cv2.blur(L,k,anchor=an)**2; w=v<best; best=np.where(w,v,best); out[w]=m[w]
    return out
def paint(c,P0,U0,rng):
    S=2048; A=np.asarray(Image.open(G+'rb/tex/%s_head_color.png'%c['src']).convert('RGB')).astype(np.float32)/255; pm=bake(P0,U0,S//2); pm=np.stack([cv2.resize(np.nan_to_num(pm[...,i],nan=-999),(S,S),interpolation=cv2.INTER_NEAREST) for i in range(3)],-1); on=pm[...,1]>-900; q=pm.copy(); q[...,0]=np.abs(q[...,0]); x,y,z=q[...,0],q[...,1],q[...,2]; v=np.mgrid[0:S,0:S][0]/S; uu=np.mgrid[0:S,0:S][1]/S; q=look(q,c); y=q[...,1]; face=on&~((v>.585)&(uu<.225))&(v<.80)
    # 사진 속 눈썹을 지운다(눈썹은 따로 얹는 판에 입힌다)
    rg=(x<6.8)&(y>169.35)&(y<172.3)&(z>3.5)&(v<.45)&on; r0,r1=np.where(rg.any(1))[0][[0,-1]]; c0,c1=np.where(rg.any(0))[0][[0,-1]]; sl=(slice(r0-40,r1+40),slice(c0-40,c1+40)); a_=A[sl].copy(); l_=a_.mean(-1); bg=cv2.GaussianBlur(cv2.morphologyEx(cv2.GaussianBlur(l_,(0,0),2),cv2.MORPH_CLOSE,np.ones((75,45),np.uint8)),(0,0),10); dk=(((bg-l_)/bg>.055)&rg[sl]).astype(np.uint8); dk=cv2.dilate(cv2.morphologyEx(dk,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),np.ones((15,15),np.uint8)); h2,w2=dk.shape[0]//2,dk.shape[1]//2; sm_=cv2.inpaint((cv2.resize(a_,(w2,h2),interpolation=cv2.INTER_AREA)*255).astype(np.uint8),cv2.resize(dk,(w2,h2),interpolation=cv2.INTER_NEAREST),7,cv2.INPAINT_TELEA); f_=cv2.GaussianBlur(cv2.resize(sm_,(dk.shape[1],dk.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255,(0,0),5); f_*=(1+.018*rng.normal(0,1,dk.shape))[...,None]; mk_=cv2.GaussianBlur(dk.astype(np.float32),(0,0),5)[...,None]; A=A.copy(); A[sl]=a_*(1-mk_)+f_*mk_
    RL=float(os.environ.get('REAL',0)); K=kuwa(kuwa(A,7),5); k=c.get('K',.62)*(1-RL)*face[...,None]; B=A*(1-k)+K*k; L=B.mean(-1,keepdims=True)
    if c.get('beard') or c.get('stub'):   # 사진 속 수염 자리
        yb=np.interp(np.degrees(np.arctan2(x,z)),[0,12,25,40,55,70,80,90],[159.7,159.5,159.6,160.6,162.4,165.2,167.5,168])+(np.interp(np.degrees(np.arctan2(x,z)),[0,14,30,50,70],[-.2,.5,1.3,1.4,0]) if c.get('beard',(1,))[0]<4 else 0); bdm=np.maximum.reduce([sm((yb-y)/1.2+.3)*sm((y-152.5)/3)*sm((86-np.degrees(np.arctan2(x,z)))/8),sm((3.9-x)/.8)*sm((.62-np.abs(y-162.72+.05*x*x)+.05*x)/.5)*(z>7),(np.exp(-((x-3.55)/.62)**2-((y-160.9)/1.7)**2)+.8*np.exp(-(x/.8)**2-((y-159.6)/.5)**2))*(z>7)*(c.get('beard',(1,))[0]<4)*.95])*face
    else: bdm=None
    # 머리카락 자리: 어둡고 위쪽·뒤쪽
    hl=np.interp(np.degrees(np.arctan2(x,z)),[0,20,35,50,62,75,90,110,140,180],[177.6,177.4,176.6,174.5,171.5,168.,167.5,165.5,158.5,156.5])+c.get('hl',0)*(np.arctan2(x,z)<1.4)+recede(np.degrees(np.arctan2(x,z)),c); hm=sm((y-hl)/1.6+.5)*face; hm=hm*sm((171.8-y)/1.6) if c.get('bald') else hm; hm=cv2.GaussianBlur(hm.astype(np.float32),(0,0),5); hc=rgb(c['hair']); lh=np.median(L[...,0][hm>.8]) if (hm>.8).any() else .24; H=(np.clip(L/max(lh,.05),.35,1.6)*.45+.40)*hc*.62; 
    md=np.median(B[(np.abs(x-4.5)<1.5)&(np.abs(y-165)<1.5)&(z>4)&face],0); tg=rgb(c['sk']) if c.get('sk') else np.array([.803,.560,.402]); sk=B*(1+(tg/md-1)*.9)*c.get('tone',1.); print('살빛',md.round(3)); sk=np.clip(sk,0,1); m_=sk.mean(-1,keepdims=True); sk=np.clip(m_+(sk-m_)*1.04,0,1)
    if not c.get('fem'):   # 관자놀이에 남은 새까만 사진 머리를 이 사람 머리색으로
        tk=face&(np.degrees(np.arctan2(x,z))>36)&(y>164.5)&(z>-4)&(z<9)&(sk.mean(-1)<tg.mean()*c.get('tone',1.)*.55); tk=cv2.GaussianBlur(cv2.morphologyEx(tk.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((31,31),np.uint8)).astype(np.float32),(0,0),7)[...,None]*(1-hm[...,None]); l_=L/max(float(np.median(L[tk[...,0]>.5])) if (tk>.5).any() else .1,.03); sk=sk*(1-tk)+np.maximum(sk*.9,hc*.60*(np.clip(l_,.5,1.5)*.3+.45))*tk
    fh=face&(y>170.8)&(hm<.35)&(z>4)&(x<7.2)&((sk.mean(-1)<tg.mean()*c.get('tone',1.)*.72)|(y>174.5)&(sk.mean(-1)<tg.mean()*.85)); fh=cv2.GaussianBlur(cv2.dilate(fh.astype(np.uint8),np.ones((25,25),np.uint8)).astype(np.float32),(0,0),9)*sm((y-170.9)/.7); g0=tg*c.get('tone',1.)*(1+.03*cv2.resize(rng.normal(0,1,(S//8,S//8)).astype(np.float32),(S,S)))[...,None]; sk=sk*(1-fh[...,None])+g0*fh[...,None]   # 이마로 내려온 사진 속 머리카락 지우기
    def tint(mask,col,mul=True): nonlocal sk; m=np.clip(mask,0,1)[...,None]*face[...,None]*(1-.55*RL if mul else 1); sk=sk*(1-m)+(sk*np.array(col) if mul else np.asarray(col))*m
    if c['blush']: b=c['blush']; tint(b*.34*np.exp(-((x-4.6)/3.0)**2-((y-165.6)/2.2)**2)*(z>4),(1.02,.56,.50)); tint(b*.24*gs(q,(0,164.6,14.6),(1.7,1.4,3)),(1.04,.58,.50)); tint(b*.5*sm((x-8.6)/.8)*sm((3.4-np.abs(y-166.4))/1.)*(z<4)*(z>-4),(1.12,.66,.58))
    tint(.35*np.exp(-((x-3.35)/2.1)**2-((y-168.3)/1.2)**2)*(z>5),(.80,.62,.58)); tint(.30*sm((158.6-y)/3)*sm((z-1)/4),(.74,.66,.62)) # 눈가, 턱 밑
    if c['freck']:
        n=230; fx=np.clip(np.abs(rng.normal(3.0,2.1,n)),0,7); fy=rng.normal(165.9,1.25,n); idx=np.where(face&(z>5)&(np.abs(y-166)<4)); Q=np.stack([pm[idx][:,0],y[idx]],-1); t=cKDTree(np.stack([fx*np.where(rng.rand(n)<.5,1,-1),fy],-1)); rr=rng.uniform(.03,.075,n); d,i=t.query(Q); M=np.zeros((S,S),np.float32); M[idx]=sm((rr[i]-d)/.05+.5)*rng.uniform(.15,.55,n)[i]; tint(M*c['freck'],(.70,.44,.32))
    if c.get('young') or c.get('fd'):   # 이목구비를 또렷하게: 코 옆 그늘, 콧등 빛, 콧방울, 입술, 눈구멍 그늘
        e2=lambda cx,cy,rx,ry:np.exp(-((x-cx)/rx)**2-((y-cy)/ry)**2)*(z>5)
        tint(.62*e2(1.55,167.3,.45,2.0),(.66,.48,.42)); tint(.55*e2(1.75,164.0,.42,.75),(.60,.40,.36)); tint(.55*e2(0,163.55,1.3,.28),(.55,.36,.32)); tint(.45*e2(0,166.5,.42,2.4),(1.16,1.13,1.10)); tint(.5*e2(0,164.9,.55,.45),(1.18,1.12,1.10)); tint(.45*e2(2.3,169.6,1.5,.45),(.62,.46,.42)); tint(.40*e2(3.3,166.75,1.4,.30),(.72,.52,.48))
        fz_=c.get('fz',1.); lp=np.exp(-(x/2.35)**4)*sm((1.15-np.abs(y-160.85))/.3)*(z>8); tint(lp*.60,(.84,.66,.62)); tint(.5*e2(0,159.2,1.6,.35),(.70,.54,.48)); tint(.35*e2(0,160.25,1.1,.25),(1.18,1.14,1.12))
    hole=(~on)&(uu>.35)&(uu<.65)&(v>.24)&(v<.32); up_=cv2.GaussianBlur(np.roll(hole,-7,0).astype(np.float32),(0,0),4); tint(np.clip(up_*1.5,0,1)*.9,(.16,.09,.07)); tint(np.clip(cv2.GaussianBlur(np.roll(hole,6,0).astype(np.float32),(0,0),6),0,1)*.45,(.62,.36,.32))   # 속눈썹 선
    fw=c.get('frown',.34)*.35; tint(fw*.55*np.exp(-((x-.62-.06*(y-171))/.12)**2)*sm((172.6-y)/.8)*sm((y-169.6)/.6)*(z>9),(.58,.42,.36)); tint((.5-.35*c.get('fem',0))*np.exp(-((y-160.78+.03*x*x)/.10)**2)*sm((2.5-x)/.5)*(z>10),(.45,.28,.25))
    if bdm is not None: bdm=cv2.GaussianBlur(bdm.astype(np.float32),(0,0),6); bt=cv2.resize(np.asarray(Image.open(G+'rb/tex/Male_Adult_19_head_color.png').convert('RGB')),(S,S)).astype(np.float32).mean(-1)/255; bl=cv2.GaussianBlur(bt,(0,0),25); tint(bdm*(.93 if c.get('beard') else .62*c['stub']),np.clip(rgb(c.get('bc',c['hair']))*(.85*np.clip(bt/np.maximum(bl,.03),.4,2.2)[...,None]),0,1),False)   # 진짜 수염 사진의 결
    ag=c.get('age_',0)
    if ag:   # 주름: 이마, 눈꼬리, 팔자, 눈 밑
        ln=lambda f,m,wd=.10:np.exp(-((y-f)/wd)**2)*m*(z>3); wr=np.zeros((S,S),np.float32)
        for h_,a_ in((172.9,.45),(174.1,.65),(175.3,.55)): wr=np.maximum(wr,a_*ln(h_+.10*np.sin(x*1.3+h_)-.02*x*x,sm((6.6-x)/1.5),.11))
        for j_ in range(4): wr=np.maximum(wr,.5*ln(168.6+(j_-1.5)*.32*(x-5.0)+(j_-1.5)*.25,sm((x-5.4)/.5)*sm((6.9-x)/.9),.08))
        wr=np.maximum(wr,1.0*np.exp(-((x-(1.95+.34*(164.4-y)))/.15)**2)*sm((164.6-y)/.5)*sm((y-160.0)/.8)*(z>5)); wr=np.maximum(wr,.8*ln(166.5+.10*(x-3.3)**2,sm((1.9-np.abs(x-3.2))/.6),.11)); wr=np.maximum(wr,.6*np.exp(-((x-.55)/.10)**2)*sm((172.0-y)/.5)*sm((y-169.8)/.5)*(z>8))
        wr=cv2.GaussianBlur(wr.astype(np.float32),(0,0),2.2); tint(np.clip(wr*1.1,0,1)*ag,(.56,.42,.36)); hi=np.roll(wr,-9,0); tint(np.clip(hi-wr,0,1)*ag*.5,(1.16,1.13,1.10)); tint(ag*.35*np.exp(-((x-4.9)/1.5)**2-((y-162.6)/1.7)**2)*(z>4),(.78,.66,.60))
    if c.get('fem'): lp=np.exp(-(x/2.3)**4)*sm((1.05-np.abs(y-160.75))/.35)*(z>9)*sm(((sk[...,0]-sk[...,1])-.18)/.1); tint(lp*.7,(1.02,.72,.72))
    nb_=face&(pm[...,1]>151)&(pm[...,1]<155)&(np.abs(pm[...,0])<4)&(pm[...,2]>0); nk_=np.median(sk[nb_],0); tint(sm((156.2-pm[...,1])/3.2),nk_,False)   # 목 아래쪽은 몸 살빛과 같게
    out=sk*(1-hm[...,None])+H*hm[...,None]; out=np.where(face[...,None],out,A)
    # 눈동자: 갈색으로, 조금 크게
    uy,ux=np.mgrid[0:S,0:S]/S; cx,cy_=.2625,.9315; r=np.hypot(ux-cx,uy-cy_); k=1.24; mx=((ux-cx)/np.where(r<.030,k,1)+cx)*S; my=((uy-cy_)/np.where(r<.030,k,1)+cy_)*S; big=cv2.remap(A,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR); e=(r<.075)[...,None]; iris=sm((.0218-r)/.002)[...,None]; pl=big.mean(-1,keepdims=True); ir=rgb(c['iris']); eb=np.clip(big*np.array([1.05,1.0,.95])*1.04,0,1); out=np.where(e,eb*(1-iris)+np.clip(pl/.40*ir*.85,0,1)*iris,out)
    if RL: hl_=np.exp(-(((ux-cx+.0085)/.0042)**2+((uy-cy_+.0085)/.0036)**2))[...,None]*.92+np.exp(-(((ux-cx-.007)/.0022)**2+((uy-cy_-.008)/.002)**2))[...,None]*.45; rim_=sm((r-.0195)/.003)[...,None]*sm((.0235-r)/.002)[...,None]*.35; out=np.where(e,np.clip(out*(1-rim_)*(1-hl_)+hl_,0,1),out)
    return np.clip(out,0,1),hm,pm
def sweep(pts,rad,nrm,flat,u0,m=7):
    """머리 한 가닥: 납작한 관에 결 그림을 입힌다"""
    pts=np.asarray(pts,float); L=len(pts); t=nz(np.gradient(pts,axis=0)); n=nz(nrm-t*(nrm*t).sum(1,keepdims=True)); b=np.cross(t,n); a=np.linspace(0,2*np.pi,m+1); r=np.asarray(rad)[:,None,None]
    N=np.cos(a)[None,:,None]*b[:,None]*flat+np.sin(a)[None,:,None]*n[:,None]; V=pts[:,None]+r*(np.cos(a)[None,:,None]*b[:,None]+flat*np.sin(a)[None,:,None]*n[:,None]); s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))]; UV=np.stack([np.broadcast_to(u0+a/(2*np.pi)*.5,(L,m+1)),np.broadcast_to((s/9.)[:,None],(L,m+1))],-1)
    i=(np.arange(L-1)[:,None]*(m+1)+np.arange(m)[None]).reshape(-1); F=np.concatenate([np.stack([i,i+m+1,i+1],1),np.stack([i+1,i+m+1,i+m+2],1)]); V=V.reshape(-1,3); N=nz(N.reshape(-1,3)); f=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); 
    if (f*N[F[:,0]]).sum()<0: F=F[:,[0,2,1]]
    return V,N,UV.reshape(-1,2),F
def hairtex(col,rng,S=512,sc=((1,.55),(3,.9),(9,1.),(24,.6)),warm=1):
    W0=bool(warm); c=rgb(col); n=rng.rand(S); h=np.zeros((S,S)); 
    for r_,w in sc:
        a=rng.rand(4,S); a=np.stack([gaussian_filter(r,r_,mode='wrap') for r in a]); a=(a-a.mean())/a.std(); y=np.linspace(0,4,S,endpoint=False); i=y.astype(int); f=(y-i)[:,None]; f=f*f*(3-2*f); h+=w*(a[i%4]*(1-f)+a[(i+1)%4]*f)
    h/=h.std(); L=np.clip(.94+.13*h,.5,1.5)[...,None]; warm=warm*np.clip((h-.6)/1.6,0,1)[...,None]; T_=np.clip(c*L*(1-warm)+np.clip(c*1.45+np.array([.05,.02,.0]),0,1)*warm,0,1); g=np.gradient(h,axis=1); N=np.dstack([-g*.9,np.zeros_like(g),np.ones_like(g)]); N=nz(N)*.5+.5
    if W0 and float(os.environ.get('REAL',0)):   # 가닥 사이가 비쳐 보이게: 가는 결을 따라 틈을 내고 가장자리는 흩어지게
        f_=rng.rand(4,S); f_=np.stack([gaussian_filter(r,1.6,mode='wrap') for r in f_]); f_=(f_-f_.mean())/f_.std(); y=np.linspace(0,4,S,endpoint=False); i=y.astype(int); t=(y-i)[:,None]; t=t*t*(3-2*t); fz=f_[i%4]*(1-t)+f_[(i+1)%4]*t; xx=np.linspace(0,1,S)[None,:]; edge=np.clip(np.minimum(xx,1-xx)/.16,0,1); al=np.clip((fz+.55+1.5*(edge-1))*3+.5,0,1)*np.ones((S,1)); T4=np.dstack([T_,al]); return Image.fromarray((T4*255).astype('u1'),'RGBA'),Image.fromarray((N*255).astype('u1'))
    return Image.fromarray((T_*255).astype('u1')),Image.fromarray((N*255).astype('u1'))
def curls(V,F,c,rng):
    """곱슬머리: 뿌리에서 부풀어 나와 끝이 말리는 굵은 가닥(cm)"""
    N=normals(V,F); C=np.array([0,170.,0.]); t=cKDTree(V); out=[]; X_=lambda p:np.abs(p[0])
    def line(a): return np.interp(a,[0,20,35,50,62,75,90,110,140,180],[177.4,177.2,176.2,173.8,171.2,169.,168.5,164.5,158.5,157.2])
    n=c.get('n',560); i=np.arange(n)+.5; y=1-i/n*1.62; ph=np.pi*(1+5**.5)*i; R_=np.sqrt(np.clip(1-y*y,0,1)); dirs=np.stack([R_*np.sin(ph),y,R_*np.cos(ph)],-1); cen=V[F].mean(1); cd=nz(cen-C); FN=nz(N[F].mean(1)); roots=[]
    for d in dirs:
        j=np.argmax(cd@d); p=cen[j]; a=np.degrees(np.arctan2(abs(p[0]),p[2]))
        if p[1]>line(a)-.9: roots.append((p,FN[j],a))
    band=lambda p:174.3-2.8*(1-np.cos(np.arctan2(p[0],p[2])))/2
    vol=c.get('vol',2.6)
    def skin_(q): dd,jj=t.query(q); return (q-V[jj])@N[jj],N[jj],V[jj]
    for ri,(p,nn,a) in enumerate(roots):
        by=band(p); up=p[1]>by; front=a<62 and p[2]>0
        if c.get('band') and abs(p[1]-by)<.5: continue
        wisp=ri%3==2; L=(rng.uniform(8,12.5) if up else rng.uniform(5.5,9))*c.get('len',1.); nb=not c.get('band'); wisp=wisp and not(nb and ri%2); seg=(9 if wisp else 12)+(3 if nb else 0); th=np.arctan2(p[0],p[2])+rng.normal(0,.35); side=1 if p[0]>=0 else -1
        if front and p[1]>by: th=side*(rng.uniform(-.2,1.35) if c.get('band') else rng.uniform(1.1,1.6)); L*=rng.uniform(.55,.95) if c.get('band') else 1.1
        out_=np.array([np.sin(th),0,np.cos(th)]); layer=rng.uniform(.25,1.)*vol*(1.25 if p[1]>177 else 1); dirn=nz(nn*rng.uniform(.8,1.3)+out_*.6+rng.normal(0,.2,3)); sp=p-nn*.4; ax=nz(np.cross(dirn,[0,1,.01])); hand=rng.choice([-1,1]); phs=rng.rand()*6.28; tw=rng.uniform(.55,1.25)*6.283; cr=rng.uniform(.5,1.15)*c.get('curl',1.); pts=[]
        for s_ in range(seg+1):
            u=s_/seg
            if s_: dirn=nz(dirn+np.array([0,-1,0])*((.30 if up else .26) if not nb else .40)+out_*(.10 if not nb else .03)); sp=sp+dirn*L/seg
            h_,nn_,v_=skin_(sp); lo=layer*min(1,.25+u*2.2); 
            if up and c.get('band') and abs(sp[1]-band(sp))<2.: lo=max(lo,2.1)
            if h_<lo: sp=sp+nn_*(lo-h_)*.8
            elif h_>lo+1.2: sp=sp-nn_*(h_-lo-1.2)*(.55 if not nb or sp[1]>163 else 0)
            A=tw*u+phs; b1=nz(np.cross(dirn,ax)); r_=cr*min(1,u*1.8)*(.75+.55*u); q=sp+(ax*np.cos(A)*hand+b1*np.sin(A)*.8)*r_; h2,n2,_=skin_(q); q=q+n2*max(0,.35-h2)
            if front and q[1]<170.9 and abs(q[0])<5.2 and q[2]>5: q=q*np.array([1,0,1])+np.array([0,170.9+.0*q[1],0])+nz(q*np.array([1,0,1]))*0
            if not c.get('band') and q[2]>0 and q[1]<176.5:   # 얼굴은 가리지 않게
                am=np.degrees(np.arctan2(abs(q[0]),q[2])); lm=np.interp(q[1],[150,168,173,176.5],[60,62,52,20]); r=np.hypot(q[0],q[2])
                if am<lm: q=np.array([side*r*np.sin(np.radians(lm)),q[1],r*np.cos(np.radians(lm))])
            pts.append(q)
        pts=np.array(pts); w=(rng.uniform(.30,.48) if wisp else rng.uniform(.85,1.30))*(1 if not nb else 1.12)
        rad=w*np.interp(np.linspace(0,1,seg+1),[0,.15,.5,.8,1],[.6,1,.95,.55,.03]); M=sweep(pts,rad,nz(pts-C),.5 if wisp else .38,rng.choice([0,.25,.5,.75]),3 if wisp else 6); sh=np.repeat(np.interp(np.linspace(0,1,seg+1),[0,.3,1],[.20,.70,1.35]),(3 if wisp else 6)+1)*rng.uniform(.75,1.2)*(.55+.45*layer/vol); out.append((M,sh[:,None]*np.ones(3)))
    return out,band
def bigcurls(V,F,c,rng):
    """크고 부드럽게 말리는 곱슬(cm): 넓고 납작한 타래가 바깥으로 부풀었다가 끝에서 둥글게 말린다. 머리띠 위·아래로 나뉜다"""
    N=normals(V,F); C=np.array([0,170.,0.]); t=cKDTree(V); cen=V[F].mean(1); cd=nz(cen-C); FN=nz(N[F].mean(1)); out=[]; band=lambda p:173.9-2.6*(1-np.cos(np.arctan2(p[0],p[2])))/2
    line=lambda a:np.interp(a,[0,20,35,50,62,75,90,110,140,180],[177.6,177.4,176.2,173.0,170.6,168.8,168.3,164.,158.5,157.2]); n=c.get('n',470); bd=bool(c.get('band')); fc=sm((float(c.get('len',1))-.9)/.6); i=np.arange(n)+.5; y=1-1.62*(i/n)**1.12; ph=np.pi*(1+5**.5)*i; R_=np.sqrt(np.clip(1-y*y,0,1)); over=0
    for ri,d in enumerate(np.stack([R_*np.sin(ph),y,R_*np.cos(ph)],-1)):
        j=np.argmax(cd@d); p=cen[j]; a=np.degrees(np.arctan2(abs(p[0]),p[2])); nn=FN[j]
        if p[1]<line(a)+recede(a,c)-.6 or (bd and abs(p[1]-band(p))<1.1) or (c.get('bald') and p[1]>171.): continue
        up=p[1]>band(p) if bd else p[1]>167; side=1 if p[0]>=0 else -1; small=ri%(3 if not c.get('soft') else 6)==2; th=np.arctan2(p[0],p[2])+rng.normal(0,.45); front=a<55
        if front and up: th=side*(rng.uniform(.5,1.9) if bd else rng.uniform(1.15,2.3))
        part=c.get('part')
        if part=='side' and a<80 and up: side=1; th=rng.uniform(1.1,1.9) if p[0]>-3.2 else rng.uniform(-1.9,-1.1); side=1 if p[0]>-3.2 else -1
        if part=='back' and a<100 and p[1]>169: th=np.arctan2(p[0],p[2])*.45+side*rng.uniform(2.2,2.9)
        if part=='fringe' and a<62 and p[1]>171: th=np.arctan2(p[0],p[2])*.8+rng.normal(0,.35)
        out_=np.array([np.sin(th),0,np.cos(th)]); fall=bd and up and front and p[1]<178.5 and over<5 and rng.rand()<.35; over+=fall
        if fall: out_=nz(np.array([p[0]*.12+rng.normal(0,.25),0,1.]))
        L=rng.uniform(8.5,12.) if up else rng.uniform(6.5,10.); 
        if fall: L=rng.uniform(6.5,8.5)
        L=L*c.get('len',1.)*(1 if up or c.get('len',1)<1.2 else .75); lt=c.get('n',470)<200; seg=(7 if small else 9) if lt else (10 if small else 13) if not bd else (11 if small else 15); lay=(rng.uniform(.35,1.) if ri%4 else .3)*c.get('vol',2.5)*(c.get('topv',1.) if p[1]>176 else 1.); top=np.clip((p[1]-176)/5,0,1); dirn=nz(nn*rng.uniform(1.0,1.5)+out_*.55+np.array([0,.35*top,0])); sp=p-nn*.4; pts=[]; turn=rng.uniform(.75,1.25)*(1.25 if small else 1); r1=rng.uniform(.9,1.7)*(.75 if small else 1)*c.get('crl',1.)*min(1,c.get('len',1)+.15); hand=rng.choice([-1,1]); grav=rng.uniform(.13,.24) if up and not fall else rng.uniform(.20,.32)
        for k in range(seg+1):
            u=k/seg
            if k: dirn=nz(dirn+np.array([0,-1,0])*grav*(1 if bd else 1+.55*fc)+out_*(.05 if bd else .03)+rng.normal(0,.03,3)); sp=sp+dirn*L/seg
            dd,jj=t.query(sp); h_=(sp-V[jj])@N[jj]; lo=lay*min(1,.3+u*2.4)
            if bd and up and abs(sp[1]-band(sp))<2.3: lo=max(lo,2.7)
            if h_<lo: sp=sp+N[jj]*(lo-h_)*.8
            elif h_>lo+1.5 and (bd or sp[1]>162): sp=sp-N[jj]*(h_-lo-1.5)*.5
            # 끝으로 갈수록 크게 말리는 고리
            ax=nz(np.cross(dirn,N[jj]+1e-4)); nr=np.cross(ax,dirn); A=6.283*turn*max(0,u-.12); rr=r1*sm((u-.08)/.5); q=sp+(ax*np.sin(A)*hand+nr*(1-np.cos(A))*.55)*rr; d2,j2=t.query(q); q=q+N[j2]*max(0,.5-(q-V[j2])@N[j2])
            if q[2]>3 and q[1]<171.4 and abs(q[0])<5.6: q[1]=171.4+rng.uniform(0,.05)
            fy=c.get('fy',173.2)
            if part=='fringe' and q[2]>2 and abs(q[0])<7.4: q[1]=max(q[1],fy+.10*abs(q[0])*0+.22*np.sin(ri*2.4)-.03*q[0]**2+rng.uniform(0,.05))
            elif not bd and q[2]>0 and q[1]<178.5:   # 얼굴은 가리지 않게
                am=np.degrees(np.arctan2(abs(q[0]),q[2])); lm=np.interp(q[1],[150,166,172,176,178.5],[58,63,54,34,0]); r=np.hypot(q[0],q[2])
                if am<lm: q=np.array([side*r*np.sin(np.radians(lm)),q[1],r*np.cos(np.radians(lm))])
            pts.append(q)
        pts=np.array(pts); uu=np.linspace(0,1,seg+1); w=(rng.uniform(.42,.70) if small else rng.uniform(1.05,1.65))*c.get('lw',1.)*(1.45 if lt else 1. if bd else 1.18+.42*c.get('soft',0)); rad=w*np.interp(uu,[0,.12,.40,.65,.85,1],[.6 if bd else .22,.95,1.,.80 if not bd else .74,.44 if not bd else .36,.02]); m=(3 if small else 5) if lt else (4 if small else 7 if bd else 6)
        M=sweep(pts,rad,nz(pts-C),.42 if small else .34 if bd else .27-.07*c.get('soft',0),rng.choice([0,.25,.5,.75]),m); sh=np.repeat(np.interp(uu,[0,.25,.6,1],[.22,.62,1.05,1.3] if bd else [.42,.78,1.05,1.2]),m+1)*rng.uniform(.75,1.2)*(.5+.5*lay/c.get('vol',2.5)); out.append((M,sh[:,None]*np.ones(3)))
    return out,band
def longhair(V,F,c,rng,body):
    """가운데로 넘겨 어깨까지 내려오는 물결 머리(cm). body: 어깨에 닿지 않게 할 점과 방향"""
    N=normals(V,F); C=np.array([0,170.,0.]); BP=np.r_[V,body[0]]; BN_=np.r_[N,body[1]]; t=cKDTree(BP); cen=V[F].mean(1); cd=nz(cen-C); FN=nz(N[F].mean(1)); out=[]
    line=lambda a:np.interp(a,[0,20,35,50,62,75,90,110,140,180],[177.8,177.5,176.4,174.0,171.6,169.6,169.,166.,162.,160.])+c.get('hl',0)*(a<80); n=c.get('n',620); i=np.arange(n)+.5; y=1-i/n*1.35; ph=np.pi*(1+5**.5)*i; R_=np.sqrt(np.clip(1-y*y,0,1)); vol=c.get('vol',1.5)
    for ri,d in enumerate(np.stack([R_*np.sin(ph),y,R_*np.cos(ph)],-1)):
        j=np.argmax(cd@d); p=cen[j]; a0=np.degrees(np.arctan2(abs(p[0]),p[2]))
        if p[1]<line(a0)-.6: continue
        side=1 if p[0]>=0 else -1; wisp=ri%4==3; end=c.get('ln',150)+rng.uniform(-2.5,4); seg=(8 if wisp else 10) if c.get('n',620)<200 else (9 if wisp else 13); L=(p[1]-end)*1.22+abs(p[0])*.15; layer=rng.uniform(.25,1)*vol; az=np.radians(max(a0,rng.uniform(74,96)) if a0<90 else a0)+rng.normal(0,.08); out_=np.array([side*np.sin(az),0,np.cos(az)]); sp=p-FN[j]*.3; to=out_+np.array([0,-.9,0]); tn=to-FN[j]*(to@FN[j]); fr=np.clip((66-a0)/30,0,1)*(p[1]<181.2); bk=np.array([side*.75,.16,-.70]); bk=bk-FN[j]*(bk@FN[j]); dirn=nz((nz(tn)*(1-fr)+nz(bk)*fr)*1.2+FN[j]*(.22+.02*fr)); L*=1+.12*fr; phs=rng.rand()*6.28; wv=c.get('wv',.6)*rng.uniform(.7,1.3); wl=rng.uniform(9,15); pts=[]; s_l=0
        for k in range(seg+1):
            u=k/seg
            if k: dirn=nz(dirn+np.array([0,-1,0])*(.55 if s_l>2.6*fr else .12)+np.array([side*.12,0,-.05])*fr); st=L/seg; sp=sp+dirn*st; s_l+=st
            dd,jj=t.query(sp); h_=(sp-BP[jj])@BN_[jj]; lo=min(layer,.3+u*4); sp=sp+BN_[jj]*np.clip(lo-h_,0,1.0)*(.9 if dd<3 else 0)
            rh=np.hypot(sp[0],sp[2]+1.5); rx=np.interp(sp[1],[148,154,160,168,176],[13.5,11.0,10.6,11.4,12.])+layer*.5
            if rh>rx: f_=.55*(1-rx/rh); sp=sp-np.array([sp[0],0,sp[2]+1.5])*f_
            am=np.degrees(np.arctan2(abs(sp[0]),sp[2])); lim=68 if sp[1]<171.5 else np.interp(sp[1],[171.5,175,177.5],[66,46,0])
            if sp[2]>0 and am<lim and sp[1]<177 and s_l>4*fr: r=np.hypot(sp[0],sp[2]); w_=np.radians(lim); sp=np.array([side*r*np.sin(w_),sp[1],r*np.cos(w_)])
            tg_=nz(np.cross([0,1,0],nz(sp*np.array([1,0,1])+1e-6))); w1=wv*min(1,s_l/7); q=sp+tg_*np.sin(s_l/wl*6.283+phs)*w1+nz(sp*np.array([1,0,1]))*(np.cos(s_l/wl*6.283+phs)*.5+.5)*w1*.6; pts.append(q)
        pts=np.array(pts); w=(rng.uniform(.28,.42) if wisp else rng.uniform(.85,1.35))*c.get('lw',1.); lt=c.get('n',620)<200; w*=1.5 if lt else 1.12; m=3 if wisp or lt else 5; uu=np.linspace(0,1,seg+1); rad=w*np.interp(uu,[0,.12,.6,.88,1],[.6,1,.95,.55,.04]); M=sweep(pts,rad,nz(pts*np.array([1,.0,1])+np.array([0,1e-3,0])+(np.array([0,6,0]) if p[1]>178 else 0)),.5 if wisp else .34,rng.choice([0,.25,.5,.75]),m); sh=np.repeat(np.interp(uu,[0,.25,1],[.45,.85,1.2]),m+1)*rng.uniform(.75,1.2)*(.55+.45*layer/vol); out.append((M,sh[:,None]*np.ones(3)))
    return out
def fhair(V,F,c,rng):
    """머릿수건 앞으로 보이는 가운데 가르마 머리"""
    N=normals(V,F); az=np.degrees(np.arctan2(V[:,0],V[:,2])); out=[]; W_=c['fh']*1.6+1.2
    line=lambda a:np.interp(a,[0,20,35,50,62,75,90],[177.4,177.0,175.6,172.6,169.6,166.4,163.])
    for side in(-1,1):
        for k in range(26):
            t_=(k+.5)/26*.86; A=np.linspace(-1.8,84,15); pts=[]; nn=[]
            for a in A:
                y=line(a)+t_*W_*np.interp(a,[0,40,84],[1.0,1.15,.9]); w=np.exp(-((az-side*a)/7)**2-((V[:,1]-y)/.9)**2)+1e-12; w=w*(V[:,2]>-3); w/=w.sum(); n_=nz((N*w[:,None]).sum(0)); q=(V*w[:,None]).sum(0); q[1]=y; pts.append(q+n_*(.62*(1-.4*t_)+.26*np.sin(t_*3.14)+rng.uniform(0,.06))); nn.append(n_)
            P=gaussian_filter(np.array(pts),(.8,0),mode='nearest'); nn=np.array(nn); u=np.linspace(0,1,15); P=P+np.array([0,1,0])*(.10*np.sin(u*9+t_*5))[:,None]; M=sweep(P,.52*np.interp(u,[0,.1,1],[.6,1,.9]),nn,.42,rng.choice([0,.25,.5,.75]),5); out.append((M,np.repeat(np.interp(u,[0,.15,1],[.55,1.,.95]),6)[:,None]*rng.uniform(.8,1.15)*np.ones(3)))
    return out
def braids(V,F,c,rng,body):
    """일곱 가닥으로 땋은 머리(삿 16:13): 뒤통수에서 등과 가슴으로"""
    BP=np.r_[V,body[0]]; BN_=np.r_[normals(V,F),body[1]]; t=cKDTree(BP); out=[]
    for bi,az in enumerate(np.radians([-104,-128,-153,180,153,128,104])):
        d=np.array([np.sin(az),0,np.cos(az)]); s=V[np.abs(V[:,1]-167)<1.2]; r=(s@d).max(); sp=np.array([0,168.5,0])+d*(r+1.0); pts=[sp]; end=c.get('ln',136)+rng.uniform(-2,2); fw=1 if abs(np.degrees(az))<110 else 0
        while sp[1]>end and len(pts)<60:
            sp=sp+np.array([d[0]*.10,-1.,(.42*fw if sp[1]<157 else 0)]); dd,jj=t.query(sp); h_=(sp-BP[jj])@BN_[jj]; sp=sp+BN_[jj]*np.clip(1.25-h_,0,1.2)*(dd<4); pts.append(sp)
        P=np.array(pts); P=gaussian_filter(P,(1.6,0),mode='nearest'); n=len(P)*3; u=np.linspace(0,1,n); P=np.stack([np.interp(u,np.linspace(0,1,len(P)),P[:,i]) for i in range(3)],-1); T_=nz(np.gradient(P,axis=0)); o=nz(np.tile(d,(n,1))-T_*(T_@d)[:,None]); b=np.cross(T_,o); sc_=np.interp(u,[0,.1,.86,.93,1],[.8,1,.72,.40,.75])
        for k in range(3):
            A=np.arange(n)/3*1.25+k*2.094; Q=P+(b*(np.sin(A)*.78)[:,None]+o*(np.sin(2*A)*.42)[:,None])*sc_[:,None]; M=sweep(Q,.80*sc_*np.where(u>.985,.2,1),o,.72,.25*k,6); out.append((M,np.repeat(.72+.40*(np.sin(2*A)*.5+.5),7)[:,None]*np.ones(3)))
    return out
def ring(V,y,pad=0,m=96):
    """머리 둘레(위에서 본 모양)"""
    a=np.linspace(0,2*np.pi,m,endpoint=False); s=V[np.abs(V[:,1]-y)<1.2]; from scipy.ndimage import uniform_filter1d as uf
    D=np.stack([np.sin(a),0*a,np.cos(a)],-1); r=np.array([((s@d)[(nz(s*np.array([1,0,1])+1e-9)@d)>.95]).max(initial=0) if len(s) else 0 for d in D]); r=np.maximum(r,1.); return a,D,uf(r,9,mode='wrap')+pad
def turban(V,c,rng):
    """둘둘 감은 두건: 비스듬히 엇갈려 감긴 천 띠와 속모자"""
    out=[]; a,D,r=ring(V,175.); tl=c.get('ty',0); H_=c.get('th',1.); m=len(a)
    for k,(y,pd,rad,tilt) in enumerate(((174.6,.9,1.7,.8),(175.9,1.5,1.9,-1.1),(177.5,1.6,2.0,1.2),(179.2,1.2,2.0,-1.0),(180.9,.1,2.0,.7))):
        y=174.6+(y-174.6)*H_; _,_,rr=ring(V,min(y,178.5)); rr=rr if y<178.6 else rr*np.interp(y,[178.5,183],[1,.80]); P=D*(rr+pd)[:,None]+np.array([0,1,0])*(y+tl+tilt*np.sin(a+k)-1.9*(1-np.cos(a))/2*(1-k*.12))[:,None]; P=np.r_[P,P[:1]]; a2=np.r_[a,2*np.pi]; o=nz(np.r_[D,D[:1]]+np.array([0,.25+.15*k,0])); M=sweep(P,rad*(1+.07*np.sin(a2*7+k)+.05*np.sin(a2*16+2*k)),o,.62,.2*k,11); out.append((M,np.full((len(M[0]),3),.92+.05*(k%3))))
    top=[]; u=np.linspace(0,1,9); _,_,rr=ring(V,178.); yt=183.0+2.0*(H_-.9)+tl
    P=np.concatenate([D*(rr*np.sin(v*np.pi/2)*.92)[:,None]+np.array([0,178.+(yt-178+1.6)*np.cos(v*np.pi/2),0]) for v in u]); F=[]
    for i in range(8):
        for j in range(m): q,w=i*m+j,i*m+(j+1)%m; F+=[[q,q+m,w],[w,q+m,w+m]]
    F=np.array(F); N=normals(P,F); F,N=(F,N) if (N@np.array([0,1.,0])).mean()>0 else (F[:,[0,2,1]],-N); out.append(((P,N,np.stack([P[:,0]/9,P[:,2]/9],-1),F),np.full((len(P),3),.85))); return out
def cap(V,c,rng):
    """바사 궁정의 높은 모자(세로 주름), 또는 낮은 둥근 모자"""
    a,D,r=ring(V,174.8,.9,144); h=c.get('caph',9.); L=[]; vs=np.linspace(0,1,16); tall=h>6
    for v in vs:
        y=174.0-1.6*(1-np.cos(a))/2+h*v if tall else 174.0-1.6*(1-np.cos(a))/2*(1-v)+(184.2-174.0)*np.sin(v*np.pi/2); k=(1+.10*v) if tall else np.cos(v*np.pi/2)**.62+.001; fl=1+(.018*np.sign(np.sin(a*30))*sm(v*6)*sm((1-v)*6) if tall else .012*np.sin(a*8)); L.append(D*(r*k*fl)[:,None]+np.array([0,1,0])*(y*np.ones_like(a))[:,None])
    if tall:
        for k in(.75,.4,.02): L.append(D*(r*1.10*k)[:,None]+np.array([0,1,0])*(174.0-1.6*(1-np.cos(a))/2+h+.5*(1-k))[:,None])
    m=len(a); P=np.concatenate(L); F=np.array([f for i in range(len(L)-1) for j in range(m) for f in([i*m+j,i*m+(j+1)%m,i*m+m+j],[i*m+(j+1)%m,i*m+m+(j+1)%m,i*m+m+j])]); N=normals(P,F); 
    if ((N*np.tile(D,(len(L),1))).sum(1)).mean()<0: F=F[:,[0,2,1]]; N=-N
    U=np.stack([np.tile(a/6.283*4,len(L)),P[:,1]/9],-1); out=[((P,N,U,F),np.ones((len(P),3)))]; P=np.r_[L[0],L[0][:1]]+np.array([0,.7,0]); a2=np.r_[a,6.283]; M=sweep(P,np.full(len(P),.95),np.r_[D,D[:1]],.5,.1,9); out.append((M,np.full((len(M[0]),3),1.12))); return out
def kef(V,c,rng,body):
    """머리에서 어깨로 늘어뜨린 천과 끈"""
    m=120; a=np.linspace(0,2*np.pi,m,endpoint=False); D=np.stack([np.sin(a),0*a,np.cos(a)],-1); da=np.degrees(np.minimum(a,2*np.pi-a)); end=np.interp(da,[0,48,60,72,95,180],[174.4,173.9,171.0,c.get('ke',147.),146.,143.]); C=np.array([0,172.,-1.]); t=cKDTree(np.r_[V,body[0]]); BP=np.r_[V,body[0]]; rs={}
    from scipy.ndimage import uniform_filter1d as uf
    for y in range(150,184): rs[y]=ring(V,y,0,m)[2]
    top=V[:,1].max(); n=34; L=[]
    for i in range(n+1):
        v=i/n; y=top+1.4-(top+1.4-end)*np.clip(v,0,1)**1.35; r=np.zeros(m)
        for j in range(m):
            yy=y[j]; k=int(np.clip(yy,150,183)); rh=rs[k][j]+1.35 if yy<top-1 else np.sqrt(max(0,1-((yy-(top-7))/8.4)**2))*rs[int(top-7)][j]*1.04+1.2*v; mx=rs[170][j]+1.4; r[j]=rh if yy>168 else max(rh,mx+np.interp(yy,[143,152,168],[5.2,2.6,0])*(.7 if da[j]<100 else .85))
        fo=np.interp(y,[145,160,172,177],[.75,.45,.12,0]); r=r+fo*np.sin(a*17+.4*np.sin(a*5))*(da>50); L.append(D*r[:,None]+np.array([0,1,0])*y[:,None])
    P=np.stack(L); P=uf(uf(P,3,axis=0,mode='nearest'),3,axis=1,mode='wrap'); P=P.reshape(-1,3); q=P; bt=cKDTree(body[0])
    for _ in range(3): dd,jj=bt.query(q); h_=((q-body[0][jj])*body[1][jj]).sum(1); q=q+body[1][jj]*(np.clip(1.3-h_,0,2.5)*(dd<7))[:,None]
    P=q; F=np.array([f for i in range(n) for j in range(m) for f in([i*m+j,i*m+m+j,i*m+(j+1)%m],[i*m+(j+1)%m,i*m+m+j,i*m+m+(j+1)%m])]); N=normals(P,F)
    if (N*np.tile(D,(n+1,1))).sum(1).mean()<0: F=F[:,[0,2,1]]; N=-N
    k=len(P); s=.45; F2=F[:,[0,2,1]]+k; U=np.stack([np.tile(a/6.283*6,n+1),P[:,1]/12],-1); sh=np.r_[np.ones(k),np.full(k,.62)]; out=[((np.r_[P,P-N*s],np.r_[N,-N],np.r_[U,U],np.r_[F,F2]),sh[:,None]*np.ones(3))]; cd_=[]
    if c.get('cordc'):
        a,D,r=ring(V,175.6,2.0)
        for y0 in(175.4,176.7): P=D*r[:,None]+np.array([0,1,0])*(y0-1.7*(1-np.cos(a))/2)[:,None]; P=np.r_[P,P[:1]]; M=sweep(P,.62*(1+.12*np.sin(np.arange(len(P))*1.6)),np.r_[D,D[:1]],1.,.1,7); cd_.append((M,np.ones((len(M[0]),3))))
    return out,cd_
def beard(V,F,c,rng,body):
    """수염 가닥: 길이 L, 굵기 w"""
    L0,w0=c['beard']; N=normals(V,F); q=look(V[F].mean(1),c); FN=nz(N[F].mean(1)); P=V[F].mean(1); x,y,z=np.abs(q[:,0]),q[:,1],q[:,2]; az=np.degrees(np.arctan2(x,z)); yb=np.interp(az,[0,12,25,40,55,70,80],[159.3,159.1,159.2,160.0,161.6,164.2,166.5]); t=cKDTree(np.r_[V,body[0]]); BP=np.r_[V,body[0]]; BN_=np.r_[N,body[1]]; ar=np.linalg.norm(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),axis=1); out=[]
    lo=(y<yb)&(y>(154.8 if L0>2.5 else 156.3))&(az<(80 if L0>4 else 60))&(FN[:,2]>-.5); mu=(np.abs(y-162.75)<.45)&(x<3.1)&(x>.05)&(z>9)
    def pick(m,n): i=np.where(m)[0]; return rng.choice(i,n,p=ar[i]/ar[i].sum())
    for j,ms in [(j,0) for j in pick(lo,c.get('nb',330))]+([(j,1) for j in pick(mu,64)] if L0>4 else []):
        p=P[j]; side=np.sign(p[0]) or 1; fr=np.clip(1-az[j]/75,0,1); L=(L0*(.35+.75*fr) if not ms else min(1.5+.25*L0,3.6))*rng.uniform(.75,1.15); L=L*(1+c.get('bpt',0)*(1.1*np.exp(-(p[0]/2.2)**2)-.45)) if not ms else L; L=max(.8,L-(p[1]-156.5)*.35*0) if not c.get('bsq') or ms else max(.8,(p[1]-(156.2-L0))*rng.uniform(.72,1.06)); seg=8 if L>4 else 5 if c.get('bcl') else 4; dirn=nz(FN[j]*((.55 if L0>4 else .18) if not ms else .35)+np.array([-.05*p[0]*fr,-1,.12])*.8) if not ms else nz(np.array([side*(.9+.1*abs(p[0])),-.42-.10*abs(p[0]),0])+FN[j]*.25); sp=p-FN[j]*.15; pts=[]; phs=rng.rand()*6.28; am=.10*L*rng.uniform(.3,1)*c.get('bw',.6); lay=rng.uniform(.15,.7 if L0>4 else .45)
        for k in range(seg+1):
            u=k/seg
            if k: dirn=nz(dirn+(np.array([-.02*p[0],-1,0.])+np.array([-.16*c.get('bpt',0)*p[0],0,0]) if not ms else np.array([0,-.55 if abs(sp[0])>2.6 else -.12,0]))*.34); sp=sp+dirn*L/seg
            dd,jj=t.query(sp); h_=(sp-BP[jj])@BN_[jj]; sp=sp+BN_[jj]*np.clip(lay*min(1,.4+u*2)-h_,0,1.)*(dd<3); kc=c.get('bcl',0); pts.append(sp+np.array([np.sin(u*5+phs),0,.4*np.cos(u*5+phs)])*am*u+kc*.34*np.array([np.sin(u*11+phs),.3*np.cos(u*11+phs),.6*np.cos(u*11+phs)])*min(1,u*3))
        pts=np.array(pts); uu=np.linspace(0,1,seg+1); w=w0*rng.uniform(.6,1.1)*(.62 if ms else 1); rad=w*np.interp(uu,[0,.2,.6,1],[.75,1,.8,.04]); m=4 if L0>4 else 3; M=sweep(pts,rad,np.tile(nz(FN[j]*.4+np.array([p[0]*.08,0,1])),(seg+1,1)),.42,rng.choice([0,.25,.5,.75]),m); sh=np.repeat(np.interp(uu,[0,.3,1],[.6,.9,1.15]),m+1)*rng.uniform(.8,1.2); out.append((M,sh[:,None]*np.ones(3)))
    return out
def trim(P,F,it=14):
    """옷 가장자리의 들쭉날쭉한 끝을 부드럽게 (가장자리 점만 이웃 가장자리 쪽으로 옮긴다)"""
    u,iv=np.unique(np.round(P,4),axis=0,return_inverse=True); iv=iv.reshape(-1); f=iv[F]; e=np.sort(np.concatenate([f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]),1); q,ct=np.unique(e,axis=0,return_counts=True); b=q[(ct==1)&(q[:,0]!=q[:,1])]; X=u.copy(); dg=np.bincount(b.reshape(-1),minlength=len(u)); mv=dg==2
    for _ in range(it): a=np.zeros_like(X); np.add.at(a,b[:,0],X[b[:,1]]); np.add.at(a,b[:,1],X[b[:,0]]); X[mv]=X[mv]*.5+a[mv]/2*.5
    d=X-u; l=np.linalg.norm(d,axis=1,keepdims=True); d*=np.minimum(1,2.5/np.maximum(l,1e-6))
    # 가장자리 가까운 안쪽 점도 조금 따라가게
    if b.size: t=cKDTree(u[mv]); dd,j=t.query(u); w=np.clip(1-dd/3.,0,1)**2; d=np.where(mv[:,None],d,d[np.where(mv)[0][j]]*w[:,None])
    return P+d[iv]
def run(K):
    c={**D0,**T[K]}; rng=np.random.RandomState(zlib.crc32(K.encode())%9999); f=('v_%s' if K in VILL else 'h_%s')%K; lite=K in VILL; g=GLB(G+'env/glb0/%s.glb'%f); g.j.setdefault('extensionsUsed',[]); cf=CFS[K]; mo=lambda d:{a:b for a,b in d.items() if a in hf.MO}
    BN=hf.bones(hf.shape(mo(cf['M']),mo(cf['D']))); hj=[x[2] for x in BN if x[0].endswith(':Head')][0]; P0,U0=soup(c['src'],'_head'); P0=P0*canon(c)['kk']+canon(c)['sh']; P0=skull(P0.reshape(-1,3)).reshape(P0.shape) if c['st'] not in('curl','big') or not c.get('band') else P0; P1,U1=(P0,U0) if lite else loop(P0,U0); V,U,F=weld(P1,U1); V=relax(V,F) if c.get('tmp') else V; Vf=V.copy(); V=sculpt(V,c,U); N=normals(V,F)
    SC=c.get('S',1.06)/100; off=np.array([0,hj[1],hj[2]-.006]); W=lambda p:(p-canon(c)['hj'])*SC+off
    if c.get('fem') and not lite: m_=V[F].mean(1); F=F[~((np.abs(m_[:,0])>9.0)&(m_[:,2]<-2)|(m_[:,2]<-9.6)|(m_[:,1]<159)&((m_[:,2]<-6.5)|(np.abs(m_[:,0])>8.2)))]
    F=F[V[F][:,:,1].max(1)>151.2]   # 옷깃 아래로 내려온 가슴 자락은 뺀다
    tex,hm,pm=paint(c,P0,U0,rng); S=tex.shape[0]
    # 몸 살갗은 같은 그림의 빈자리에 작게 넣는다
    node,pr,_=[q for q in g.prims() if q[2]=='skin'][0]; skin=node['skin']; jl=[re.sub('mixamorig:?','',g.j['nodes'][i]['name']) for i in g.j['skins'][skin]['joints']]; HJ,NJ,SJ=jl.index('Head'),jl.index('Neck'),jl.index('Spine2')
    im=g.j['images'][g.j['textures'][g.j['materials'][pr['material']]['pbrMetallicRoughness']['baseColorTexture']['index']].get('source',g.j['textures'][g.j['materials'][pr['material']]['pbrMetallicRoughness']['baseColorTexture']['index']].get('extensions',{}).get('EXT_texture_webp',{}).get('source'))]; bv=g.j['bufferViews'][im['bufferView']]; B=Image.open(io.BytesIO(g.B[bv.get('byteOffset',0):bv.get('byteOffset',0)+bv['byteLength']])).convert('RGB'); bs=int(S*.235); B=np.asarray(B.resize((bs,bs),Image.LANCZOS)).astype(np.float32)/255
    nk=(np.abs(pm[...,0])<4)&(pm[...,1]>150)&(pm[...,1]<154)&(pm[...,2]>2); nc=tex[nk].mean(0); bm=np.median(B[B.sum(-1)>.5],0); B=np.clip(B/bm,.6,1.35)*nc; ox,oy=int(S*.62),int(S*.76); tex[oy:oy+bs,ox:ox+bs]=B
    nm=np.asarray(Image.open(G+'rb/tex/%s_head_normal.png'%c['src']).convert('RGB').resize((1024,1024),Image.LANCZOS)).copy(); nm[int(1024*.735):,int(1024*.36):]=(128,128,255)
    BV=g.rd(pr['attributes']['POSITION']).astype(float)-UP; BF_=g.rd(pr['indices']).reshape(-1,3).astype(int); q=V[np.unique(F)]; q=q[q[:,1]<162]; az=np.degrees(np.arctan2(q[:,0],q[:,2])); A_=np.arange(-180,181,10); D_=lambda a:np.abs((az-a+180)%360-180); lo_=np.array([q[D_(a)<12][:,1].min() if (D_(a)<12).any() else 152. for a in A_]); lo_=np.maximum(lo_,np.maximum(np.roll(lo_,1),np.roll(lo_,-1))*.5+lo_*.5); ba=np.degrees(np.arctan2(BV[:,0],BV[:,2]-hj[2])); cut=np.interp(ba,A_,(lo_+1.8-canon(c)['hj'][1])*SC); cut=np.clip(cut,-.062,np.interp(np.abs(ba),[0,50,90,180],[-.012,-.008,.012,.035])); print('목',lo_[[0,9,18]].round(1)); BF_=BF_[~((BV[BF_][:,:,1]>(hj[1]+cut)[BF_]).any(1))]; pr['indices']=g.add(BF_.astype('u4').reshape(-1),'SCALAR'); bu=g.rd(pr['attributes']['TEXCOORD_0']).astype(float); bu=np.stack([(ox+np.clip(bu[:,0],0,1)*bs)/S,(oy+np.clip(bu[:,1],0,1)*bs)/S],-1); pr['attributes']['TEXCOORD_0']=g.add(bu.astype('f4'),'VEC2'); n=len(BV); pr['attributes']['COLOR_0']=g.add(np.ones((n,4),'f4'),'VEC4')
    tx=g.img(Image.fromarray((tex*255).astype('u1')).resize((1024,1024) if lite else (S,S),Image.LANCZOS),'skin',88); nx=g.img(Image.fromarray(nm).resize((512,512) if lite else (1024,1024),Image.LANCZOS),'skin_n',88); mt=g.j['materials'][pr['material']]; mt['pbrMetallicRoughness'].update(baseColorTexture={'index':tx},roughnessFactor=.50); mt['normalTexture']={'index':nx,'scale':.8}
    if float(os.environ.get('REAL',0)): mt['pbrMetallicRoughness']['roughnessFactor']=.44; mt['normalTexture']['scale']=1.0; [m_.setdefault('extras',{}).update(real=1) for m_ in g.j['materials']]
    g.drop(['hair','locks','beard','eyebrows','eyes','eyelashes']); par=[n for n in g.j['nodes']+g.j['scenes'] if g.j['nodes'].index(node) in n.get('children',n.get('nodes',[]))][0]; par=par.get('children',par.get('nodes')); tri=0
    def put(name,V,N,U,F,C,mat):
        nonlocal tri; y=V[:,1]; J=np.zeros((len(V),4)); w_=np.zeros((len(V),4)); J[:,0]=HJ; J[:,1]=NJ; J[:,2]=SJ; a=sm((157.5-y)/5.5); b=sm((151.5-y)/3.5) if name=='skin' else 0*y; w_[:,2]=b; w_[:,1]=a*(1-b); w_[:,0]=1-w_[:,1]-w_[:,2]; tri+=len(F); g.mesh(name,W(V),N,U,C,J,w_,F,mat,skin,par)
    Vs=V-N*(.55*sm((V[:,1]-np.interp(np.abs(np.degrees(np.arctan2(V[:,0],V[:,2]))),[0,20,35,50,62,75,90],[177.4,177.0,175.6,172.6,169.6,166.4,163.])-.9)/.8)*(V[:,2]>-3))[:,None] if c.get('fh') and not lite else V   # 앞머리 밑 살은 조금 안으로
    put('skin',Vs,N,np.stack([U[:,0],1-U[:,1]],-1),F,np.ones((len(V),3)),pr['material'])
    # 눈썹 판: 이마 살갗을 떠서 0.05cm 띄운다. 그림 자리 = 얼굴 좌표(가로 x/8, 세로 (174.5-y)/8)
    q=look(Vf,c); bf=F[((q[:,2]>3)&(np.abs(q[:,0])<7.4)&(q[:,1]>167.6)&(q[:,1]<173.6)&(U[:,1]>.55))[F].all(1)]; ii,bi=np.unique(bf,return_inverse=True); g.j['materials'].append({'name':'brow','alphaMode':'BLEND','pbrMetallicRoughness':{'baseColorFactor':[.1,.06,.04,1],'metallicFactor':0,'roughnessFactor':.9}}); put('brow',V[ii]+N[ii]*.05,N[ii],np.clip(np.stack([np.abs(q[ii,0])/8,(174.5-q[ii,1])/8],-1),0,1),bi.reshape(-1,3),np.ones((len(ii),3)),len(g.j['materials'])-1); print('눈썹 판',len(bf))
    tt=np.array(UP)+off-canon(c)['hj']*SC; g.j['scenes'][0]['extras']={'fc':[SC,*[round(float(v_),5) for v_ in np.broadcast_to(tt,(3,))]],'sk':c.get('sk','cd8f67'),'hair':c['hair'],'bc':c.get('bc',c['hair']),'brow':c['brow'],'beard':1 if c.get('beard') else 0,'wid':c.get('wid',0)}
    # 속눈썹 카드만 골라 쓴다
    ls_=c['src'] if os.path.exists(G+'rb/tex/%s_opacity_color.png'%c['src']) and 'Child' not in c['src'] else ('Medical_Female_02' if c.get('fem') else 'Medical_Male_02'); c0=c; c={**c,'src':ls_}; P2,U2=soup(ls_,'_opacity'); P2=P2*canon(c)['kk']+canon(c)['sh']; cc=P2.mean(1); k=(np.abs(np.abs(cc[:,0])-3.4)<2.2)&(np.abs(cc[:,1]-168.5)<1.6)&(cc[:,2]>8); 
    if k.any():
        v,u,f_=weld(P2[k],U2[k]); v=sculpt(v,c); al=np.asarray(Image.open(G+'rb/tex/%s_opacity_color.png'%c['src']).resize((1024,1024),Image.LANCZOS)).copy(); u=np.stack([u[:,0],1-u[:,1]],-1); a0=np.floor(u.min(0)*1024).astype(int)-2; a1=np.ceil(u.max(0)*1024).astype(int)+2; a0=np.clip(a0,0,1023); cr=al[a0[1]:a1[1],a0[0]:a1[0]].copy(); cr[...,:3]=(26,15,11); u=(u*1024-a0)/(np.array([cr.shape[1],cr.shape[0]])); g.j['materials'].append({'name':'eyelashes','doubleSided':True,'alphaMode':'BLEND','pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(Image.fromarray(cr),'lash',90)},'metallicFactor':0,'roughnessFactor':.8}}); put('eyelashes',v,normals(v,f_),u,f_,np.ones((len(v),3)),len(g.j['materials'])-1); print('속눈썹',len(f_))
    c=c0
    def merge(L): 
        o=[[],[],[],[],[]]; b=0
        for (v,n,u,f_),t_ in L: o[0].append(v); o[1].append(n); o[2].append(u); o[3].append(f_+b); o[4].append(np.ones((len(v),3))*t_); b+=len(v)
        return [np.concatenate(x) for x in o]
    ht,hn=hairtex(c['hair'],rng); g.j['materials'].append({'name':'hair' if lite else 'locks',**({'alphaMode':'MASK','alphaCutoff':.45,'doubleSided':True} if float(os.environ.get('REAL',0)) else {}),'normalTexture':{'index':g.img(hn,'hair_n',85),'scale':.9},'pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(ht,'hair',88)},'metallicFactor':0,'roughnessFactor':.52 if c['st']=='big' and c.get('band') else .66}}); hmid=len(g.j['materials'])-1
    bp,bn_=[],[]
    for nd,pp,nn in g.prims():
        if nn in('linen','mantle'): bp.append((g.rd(pp['attributes']['POSITION']).astype(float)-UP-off)/SC+canon(c)['hj']); bn_.append(g.rd(pp['attributes']['NORMAL']).astype(float))
    body=(np.concatenate(bp),np.concatenate(bn_)); k=body[0][:,1]>120; body=(body[0][k],body[1][k])
    if c['st']=='curl': L,band=curls(V,F,c,rng)
    elif c['st']=='big': L,band=bigcurls(V,F,c,rng)
    elif lite and c.get('fem'): L=longhair(V,F,{**c,'n':150,'vol':1.2,'wv':.5,'ln':150},rng,body)
    elif c['st']=='long': L=longhair(V,F,c,rng,body)
    else: L=[]
    if c.get('braid'): L=L+braids(V,F,c,rng,body)
    if c.get('fh') and not lite: L=fhair(V,F,c,rng)
    if c.get('hat')=='kef': L=[]
    elif c.get('hat'): L=[x for x in L if x[0][0][:,1].max()<(172.6 if x[0][0][:,2].mean()>0 else 171.4)]
    if L: v,n,u,f_,cl=merge(L); put('locks',v,n,u,f_,cl,hmid)
    g.j['materials'].append({**json.loads(json.dumps(g.j['materials'][hmid])),'name':'beard'}); bmid=len(g.j['materials'])-1
    if c.get('beard'): v,n,u,f_,cl=merge(beard(V,F,c,rng,body)); put('beard',v,n,u,f_,cl*(lin(rgb(c['bc']))/lin(rgb(c['hair'])) if c.get('bc') else 1),bmid)
    def cloth(L,col,nm_,rep=(1.6,.6),st=None):
        v,n,u,f_,cl=merge(L); bt,bn=hairtex(col,rng,sc=((3,.35),(9,.8),(22,1.),(40,.7)),warm=0)
        if float(os.environ.get('REAL',0)):   # 손으로 짠 양털 천: 가로세로 실이 번갈아 보이고, 실 굵기가 고르지 않다
            S_=512; yy,xx=np.mgrid[0:S_,0:S_]; p_=4; n1,n2=rng.rand(2,S_,S_); th_=gaussian_filter(n1,(.5,7),mode='wrap'); tv_=gaussian_filter(n2,(7,.5),mode='wrap'); th_=(th_-th_.mean())/th_.std(); tv_=(tv_-tv_.mean())/tv_.std(); ck=((yy//p_+xx//p_)%2).astype(bool); bump=np.where(ck,np.sin((yy%p_+.5)/p_*np.pi),np.sin((xx%p_+.5)/p_*np.pi)); big=gaussian_filter(rng.rand(S_,S_),30,mode='wrap'); big=(big-big.mean())/big.std(); tone=1+.10*np.where(ck,th_,tv_)+.07*big+.16*(bump-.6); T_=np.clip(rgb(col)*tone[...,None],0,1); h_=bump*1.0+.25*np.where(ck,th_,tv_); gy,gx=np.gradient(h_); bt=Image.fromarray((T_*255).astype('u1')); bn=Image.fromarray(((nz(np.dstack([-gx*1.1,gy*1.1,np.ones_like(gx)]))*.5+.5)*255).astype('u1')); rep=(rep[0]*3.2,rep[1]*3.2)
        if st: A=np.asarray(bt).astype(np.float32); X_=np.arange(512); m_=np.isin((X_//16)%8,(0,3)); A[:,m_]=A[:,m_]*.25+255*rgb(st)*.75; bt=Image.fromarray(A.astype('u1'))
        g.j['materials'].append({'name':nm_,'doubleSided':True,'normalTexture':{'index':g.img(bn,nm_+'_n',85),'scale':.9},'pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(bt,nm_,85)},'metallicFactor':0,'roughnessFactor':.95}}); put(nm_,v,n,u*np.array(rep),f_,cl,len(g.j['materials'])-1)
    if c.get('hat')=='turban': cloth(turban(V,c,rng),c['hc_'],'headwear')
    if c.get('hat')=='cap': cloth(cap(V,c,rng),c['hc_'],'headwear')
    if c.get('hat')=='kef':
        a_,b_=kef(V,c,rng,body); cloth(a_,c['hc_'],'headwear',(1,1),c.get('hs'))
        if b_: cloth(b_,c['cordc'],'headwear2')
    for nd,pp,nn in g.prims():   # 머릿수건을 새 머리에 맞춰 넓힌다
        if nn not in('cover','cord'): continue
        q=(g.rd(pp['attributes']['POSITION']).astype(float)-UP-off)/SC+canon(c)['hj']; t=cKDTree(V); cb_=c.get('fh',0); 
        for _ in range(3): dd,jj=t.query(q); h_=((q-V[jj])*N[jj]).sum(1); q=q+N[jj]*(np.clip(1.0+.75*(cb_>0)-h_,0,3)*(dd<6))[:,None]
        FF=g.rd(pp['indices']).reshape(-1,3).astype(int)
        if cb_ and nn=='cover':   # 앞머리가 보이게 천을 뒤로
            aa=np.degrees(np.arctan2(np.abs(q[:,0]),q[:,2]+1.)); ed=np.interp(aa,[0,20,35,50,62,75,86],[177.4,177.0,175.6,172.6,169.6,166.0,160.])+(cb_*1.6+1.2)*.60; fr_=(aa<84)&(q[:,1]>158); FF=FF[~((q[:,1]<ed)&fr_)[FF].any(1)]; pp['indices']=g.add(FF.astype('u4').reshape(-1),'SCALAR'); q=trim(q,FF,10)
        ac=pp['attributes']; ac['POSITION']=g.add((W(q)+UP).astype('f4'),'VEC3'); ac['NORMAL']=g.add(normals(q,FF).astype('f4'),'VEC3')
    if c.get('band'):   # 꼬아 묶은 천 머리띠
        a=np.linspace(0,2*np.pi,97); t=cKDTree(V); base=[]
        for A in a:
            d=np.array([np.sin(A),0,np.cos(A)]); y=band(d); s=V[np.abs(V[:,1]-y)<1.4]; h=s@d; base.append(np.array([0,y,0])+d*0+(d*(h[(nz(s*np.array([1,0,1]))@d)>.97].max()+1.35)))
        base=np.array(base); r0=np.hypot(base[:,0],base[:,2]); from scipy.ndimage import uniform_filter1d as uf; r1=uf(r0[:-1],9,mode='wrap'); r1=np.r_[r1,r1[:1]]; base[:,[0,2]]*=(r1/r0)[:,None]; o_=nz(base*np.array([1,0,1])); Bd=[]
        for j,ph in enumerate((0.,np.pi)): n_=5; p=base+np.array([0,1,0])*(1.0*np.sin(a*n_+ph)+.12*np.sin(a*11+ph))[:,None]+o_*(.42*np.cos(a*n_+ph))[:,None]; Bd.append((sweep(p,1.45*(1+.07*np.sin(a*13+ph)+.05*np.sin(a*29+2*ph)),nz(o_+np.array([0,1,0])*(.35*np.cos(a*n_+ph))[:,None]),.42,.25*j,11),(.86+.20*(np.cos(a*n_+ph)*.5+.5)).repeat(12)[:,None]*np.ones(3)))
        v,n,u,f_,cl=merge(Bd); bt,bn=hairtex(c['band'],rng,sc=((3,.35),(9,.8),(22,1.),(40,.7)),warm=0); g.j['materials'].append({'name':'headband','normalTexture':{'index':g.img(bn,'band_n',85),'scale':1.3},'pbrMetallicRoughness':{'baseColorTexture':{'index':g.img(bt,'band',85)},'metallicFactor':0,'roughnessFactor':.95}}); put('headband',v,n,u*np.array([1.6,.6]),f_,cl,len(g.j['materials'])-1)
        for nd,pp,nn in g.prims():     # 예전 가죽 띠는 뺀다
            if nn=='leather': Q=g.rd(pp['attributes']['POSITION']).astype(float)-UP; q=g.rd(pp['indices']).reshape(-1,3).astype(int); q=q[~(Q[q][:,:,1]>hj[1]+.05).all(1)]; pp['indices']=g.add(q.astype('u4').reshape(-1),'SCALAR')
    if c.get('cloth'):
        S_=512; n1,n2=rng.rand(2,S_,S_); th_=gaussian_filter(n1,(.6,5),mode='wrap'); tv_=gaussian_filter(n2,(7,.6),mode='wrap'); yy,xx=np.mgrid[0:S_,0:S_]; wv_=np.where((yy//4+xx//4)%2,th_/th_.std()-th_.mean()/th_.std(),tv_/tv_.std()-tv_.mean()/tv_.std()); big=gaussian_filter(rng.rand(S_,S_),26,mode='wrap'); big=(big-big.mean())/big.std(); T_=np.clip(rgb(c['cloth'])*(1+.09*wv_+.09*big)[...,None],0,1); h_=wv_*.5+np.sin(yy*np.pi/4)*np.sin(xx*np.pi/4)*.5; gy,gx=np.gradient(h_); Nn=nz(np.dstack([-gx*.9,gy*.9,np.ones_like(gx)]))*.5+.5
        RLc=float(os.environ.get('REAL',0))
        if RLc:   # 손으로 짠 양털 천: 가로세로 실이 또렷하고 굵기가 고르지 않다
            p_=4; t1=gaussian_filter(n1,(.5,7),mode='wrap'); t2=gaussian_filter(n2,(7,.5),mode='wrap'); t1=(t1-t1.mean())/t1.std(); t2=(t2-t2.mean())/t2.std(); ck=((yy//p_+xx//p_)%2).astype(bool); bump=np.where(ck,np.sin((xx%p_+.5)/p_*np.pi),np.sin((yy%p_+.5)/p_*np.pi)); T_=np.clip(rgb(c['cloth'])*(1+.07*np.where(ck,t1,t2)+.06*big+.22*(bump-.65))[...,None],0,1); h_=bump+.2*np.where(ck,t1,t2); gy,gx=np.gradient(h_); Nn=nz(np.dstack([-gx*1.2,gy*1.2,np.ones_like(gx)]))*.5+.5
        for nd,pp,nn in g.prims():
            if nn=='linen': pp['attributes']['TEXCOORD_0']=g.add((g.rd(pp['attributes']['TEXCOORD_0']).astype(float)*(4.2 if RLc else 2.6)).astype('f4'),'VEC2')
            if nn=='linen' and RLc:   # 늘어진 주름: 허리띠에 모였다가 아래로 퍼지는 세로 골, 가슴에는 얕게
                rdx=lambda i_:(np.frombuffer(g.j['bufferViews'][g.j['accessors'][i_]['bufferView']]['_d'],'f4').reshape(-1,3) if '_d' in g.j['bufferViews'][g.j['accessors'][i_]['bufferView']] else g.rd(i_)); Vl=rdx(pp['attributes']['POSITION']).astype(float); Nl=rdx(pp['attributes']['NORMAL']).astype(float); Fl=g.rd(pp['indices']).reshape(-1,3).astype(int); y_=Vl[:,1]; y0,y1=y_.min(),y_.max(); t_=(y_-y0)/(y1-y0); az_=np.arctan2(Vl[:,0],Vl[:,2]); wst=.58; dn=np.clip((wst-t_)/wst,0,1); up_=np.clip((t_-wst)/(1-wst),0,1); amp=.024*np.sin(np.clip(dn*1.25,0,1)*np.pi*.5+.2)*(t_<wst)+.010*np.sin(up_*np.pi)*(t_>=wst); arm=np.abs(Vl[:,0])>.19; amp=np.where(arm,0.,amp)*float(os.environ.get("FOLD",1)); ph=az_*7+2.2*np.sin(az_*3+1.3)+(t_-wst)*2.5*np.sin(az_*5); d_=amp*(np.sin(ph)*.75+.35*np.sin(ph*2.3+1.)); d_=np.where(t_>=wst-.04,np.maximum(d_,0),d_); rd_=np.stack([Vl[:,0],0*Vl[:,0],Vl[:,2]],-1); rd_=rd_/np.maximum(np.linalg.norm(rd_,axis=1,keepdims=True),1e-4); Vn=Vl+np.where(arm[:,None],Nl,rd_)*d_[:,None]; key=np.round(Vl*2e4).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); fn=np.cross(Vn[Fl[:,1]]-Vn[Fl[:,0]],Vn[Fl[:,2]]-Vn[Fl[:,0]]); acc=np.zeros((inv.max()+1,3)); [np.add.at(acc,inv[Fl[:,k]],fn) for k in range(3)]; Nn2=nz(acc[inv]); Nn2=np.where((Nn2*Nl).sum(1,keepdims=True)<0,-Nn2,Nn2); g.B=bytearray(g.B) if not isinstance(g.B,bytearray) else g.B
                for key_,arr in(('POSITION',Vn),('NORMAL',Nn2)):   # 뒤 단계가 같은 자리에서 다시 읽으므로 제자리에 덮어쓴다
                    ac=g.j['accessors'][pp['attributes'][key_]]; bv_=g.j['bufferViews'][ac['bufferView']]; assert not bv_.get('byteStride') or bv_['byteStride']==12; o_=bv_.get('byteOffset',0)+ac.get('byteOffset',0); d__=arr.astype('<f4').tobytes(); g.B[o_:o_+len(d__)]=d__
                    if key_=='POSITION': ac['min']=arr.min(0).tolist(); ac['max']=arr.max(0).tolist()
        ct,cn=g.img(Image.fromarray((T_*255).astype('u1')),'cloth',88),g.img(Image.fromarray((Nn*255).astype('u1')),'cloth_n',85)
        for m in g.j['materials']:
            if m['name']=='linen': m['pbrMetallicRoughness'].update(baseColorTexture={'index':ct},baseColorFactor=[1,1,1,1],roughnessFactor=1.); m['normalTexture']={'index':cn,'scale':1.}
            if m['name']=='sash': m['pbrMetallicRoughness']['baseColorFactor']=[*lin(rgb(c['sash'])).tolist(),1]
    # 옷 손질(cm)
    cl={nn:pp for nd,pp,nn in g.prims() if nn in('linen','mantle')}; X={}
    for nn,pp in cl.items(): X[nn]=(trim((g.rd(pp['attributes']['POSITION']).astype(float)-UP)*100,g.rd(pp['indices']).reshape(-1,3).astype(int)),g.rd(pp['attributes']['NORMAL']).astype(float),g.rd(pp['indices']).reshape(-1,3).astype(int))
    for nn,(P_,N_,F_) in X.items(): cl[nn]['attributes']['POSITION']=g.add((P_/100+UP).astype('f4'),'VEC3')
    os.makedirs(G+'env/glbR',exist_ok=True); p=G+'env/glbR/%s.glb'%f; g.save(p); print(K,'삼각형',tri,os.path.getsize(p)//1000,'KB')
if __name__=='__main__':
    for k in _a[1:]: run(k)
