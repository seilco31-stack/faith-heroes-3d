"""data2d.json(2D 게임의 카드·스킨·도전과제) + 3D 장 이름 -> game/models/meta.js (window.META)"""
import json,re,os
R=os.path.dirname(os.path.abspath(__file__)); D=json.load(open(R+'/data2d.json')); G=R+'/../game/models/'; E=R+'/../env/saga/'
ORD='adam noah abraham isaac jacob joseph moses joshua deborah gideon samson ruth hannah samuel saul david solomon elijah elisha jonah hezekiah jeremiah daniel esther nehemiah baptist mary jesus peter paul'.split()
Z=' (풀어 쓴 말)'
# 3D 장이 2D 장과 다른 인물: (이름, 복습 문제[정답, 오답, 오답], 말씀, 어디) 또는 (이름, 2D 장 번호)
OV={
 'david':[('기름 부음을 받은 목동',['사무엘이 다윗에게 기름을 붓자 어떤 일이 일어났나요?',['여호와의 영이 다윗에게 크게 임하셨다','다윗이 곧바로 왕궁으로 이사했다','형들이 다윗을 왕으로 모셨다']],'사람은 외모를 보거니와 나 여호와는 중심을 보느니라','사무엘상 16:7'),
          ('왕의 수금 연주자',['사울 왕이 괴로워할 때 다윗은 무엇을 했나요?',['수금을 타서 왕을 시원하게 했다','칼춤을 추었다','먼 나라의 의사를 불렀다']],'다윗이 수금을 들고 손으로 타면, 사울이 시원하여 나아졌다.','사무엘상 16:23'+Z),('엘라 골짜기의 거인',0)],
 'joseph':[('채색옷',0),('보디발의 집과 감옥',1),('바로의 꿈',['바로가 꿈을 풀어 달라고 했을 때 요셉은 무엇이라고 했나요?',['내가 아니라 하나님이 바로에게 편안한 대답을 하실 것입니다','나는 애굽에서 가장 지혜로운 사람입니다','꿈은 아무 뜻이 없습니다']],'내가 아니라 하나님께서 바로에게 편안한 대답을 하실 것입니다.','창세기 41:16'+Z)],
 'moses':[('불타는 떨기나무',0),('내 백성을 보내라',1),('홍해',2)],
 'joshua':[('강하고 담대하라',['하나님이 여호수아에게 어디로 가든지 함께하겠다고 하시며 주신 말씀은?',['강하고 담대하라','혼자서 싸우라','광야에 머물라']],'강하고 담대하라. 네가 어디로 가든지 네 하나님 여호와가 너와 함께하느니라.','여호수아 1:9'+Z),('요단 강을 건너다',0),('여리고 성',1)],
 'elijah':[('그릿 시냇가',0),('갈멜 산의 불',1),('손바닥만 한 구름',['큰비가 내리기 전, 바다에서 먼저 보인 것은 무엇인가요?',['사람 손만 한 작은 구름','일곱 빛깔 무지개','커다란 배']],'바다에서 사람의 손만 한 작은 구름이 일어나더니, 하늘이 캄캄해지고 큰비가 내렸다.','열왕기상 18:44–45'+Z)],
 'daniel':[('뜻을 정하다',0),('금지된 기도',['기도하면 벌을 받는다는 것을 알고도 다니엘은 어떻게 했나요?',['전에 하던 대로 하루 세 번 기도했다','창문을 닫고 숨었다','왕에게 대신 기도했다']],'다니엘은 전에 하던 대로 하루 세 번씩 무릎을 꿇고 기도하며 그의 하나님께 감사하였다.','다니엘 6:10'+Z),('사자 굴',2)]}
HB={'elijah':['열왕기상','열왕기상','열왕기상'],'moses':['출애굽기']*3}
CL=dict(joseph=dict(linen=[0xf0e0bc,1,0x9c3b26],mantle=[0xffffff,4,0xffffff],sash=0x8a3b24),moses=dict(linen=[0xb89a70,1,0x6b3a2a],mantle=[0x7a3f2c,2,0x2c1a14,0xb58a4a],sash=0x3a2618),joshua=dict(linen=[0xb8763a,1,0x6a2016],mantle=[0x8f2018,1,0xc99a3a],armor=[0x8a6a3a,5,0x8a6230,0x5a3a1c],sash=0x3a2214),elijah=dict(linen=[0x8f7a5c,1,0x4a3826],mantle=[0x6a5038,6,0x3a2a1a],sash=0x2a1a10),daniel=dict(linen=[0x2f5688,7,0xd6a53a,0xd6a53a],mantle=[0x6a2f4a,7,0xd6a53a,0xd6a53a],sash=0xc9973c),david=dict())
EX=json.load(open(R+'/exact.json'))   # 개역개정 본문 그대로인 구절(인물|장 또는 V)
H={}
for k in ORD:
    d=D['h'][k]; T=[]
    if k in OV: names=None
    else:
        s=open(E+k+'.js').read(); C=s[s.index(' C:['):s.index('\n S:{')]; names=re.findall(r"\n?  ?\{n:'([^']*)'",C); assert len(names)==3,(k,names)
        m=re.search(r'cl:(\{.*?\})(?=,\s*\n|\s*,\s*\w+:|\},?\n)',s).group(1); CL[k]=json.loads(re.sub(r'0x([0-9a-f]+)',lambda q:str(int(q.group(1),16)),re.sub(r'(\w+):',r'"\1":',m)))
    for i in range(3):
        if names:
            c=d['ch'][i]
            if names[i]!=c['t']: print('이름 다름',k,i,names[i],'|',c['t'])
            T.append([names[i],c['q'],c['end']['v'],c['end']['c'],c['sub']])
        else:
            o=OV[k][i]
            if len(o)==2: c=d['ch'][o[1]]; T.append([o[0],c['q'],c['end']['v'],c['end']['c'],''])
            else: T.append([o[0],o[1],o[2],o[3],''])
    for i in range(3):
        if '%s|%d'%(k,i+1) in EX: T[i][2],T[i][3]=EX['%s|%d'%(k,i+1)]
    H[k]=dict(n=d['name'],v=EX.get(k+'|V') or d['verse'],ch=T,bk=HB.get(k) or D['hb'][k][:3])
MO={'m_goliath':('david',2),'m_sea':('moses',2),'m_carmel':('elijah',1),'m_jericho':('joshua',2),'m_den':('daniel',2),'m_fish':('jonah',0),'m_esther':('esther',2),'m_tomb':('jesus',2),'m_damascus':('paul',0)}
A=[]
for a in D['ach']:
    a=list(a[:5])
    if a[0] in MO: h,i=MO[a[0]]; a[2]='%s %d장 마치기'%(H[h]['n'],i+1); a.append([h,i])
    A.append(a)
M=dict(o=ORD,h=H,cl=CL,books=D['books'],skins={k:D['skins'][k] for k in ORD},tier=D['tier'],titles=D['titles'],bgs=D['bgs'],ach=A,eras=[dict(e,h=[x for x in e['h'] if x in ORD]) for e in D['eras']])
s='window.META='+json.dumps(M,ensure_ascii=False,separators=(',',':'))+';\n'; open(G+'meta.js','w').write(s); print(len(s)//1000,'KB, 스킨',sum(len(v)+1 for v in M['skins'].values()),'업적',len(A),{json.dumps(x[5]) for v in M['skins'].values() for x in v if len(x)>5})
cov={b for h in H.values() for c in h['bk'] for b in c.split('|')}; print('이야기로 열리는 권',len(cov)); print([a[2] for a in A][16:30])
