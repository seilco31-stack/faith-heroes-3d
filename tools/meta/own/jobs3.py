import json,sys,re
G='/mnt/project-files/faith-heroes-2d/voice_tools/gemini/'
J=json.load(open(G+'jobs.json')); O=json.load(open('/root/rec3/jobs.json'))
def f(h,w):
    for hh in (h,None):
        for L in (O,J):
            for j in L:
                if (hh is None or j.get('hero',j.get('pack'))==hh) and j['who']==w: return j['voice'],j['style'].split('이번 대사:')[0].strip()
    sys.exit('?? '+h+w)
def fnv(s):
    x=0x811c9dc5; b=s.encode('utf-16-le')
    for i in range(0,len(b),2): x^=b[i]|b[i+1]<<8; x=x*0x01000193&0xffffffff
    return '%08x'%x
V=set(json.load(open('/root/g3d/game/audio/audio.json'))['voice'])
s=open('/root/g3d/game/index.html').read(); S=s.split('\n'); L=[]
# 다윗: 부탁하는 말(offer)
WHO={'jesse':('이새','막내아들에게 일을 맡기는 아버지. 낭독이 아니라 곁에서 말하듯.'),'debora':('드보라','이웃 소년에게 부탁하듯 정답게.'),'jona':('요나','반갑게 부탁하듯, 늑대 걱정을 담아.')}
cur=None
for l in S[1349:1383]:
    m=re.search(r"r\.id==='(\w+)'",l); cur=m[1] if m else cur
    m=re.search(r"return offer\(r,\[(.*)\],'",l)
    if m:
        for t in re.findall(r"'([^']*)'",m[1]): L.append(('david',*WHO[cur][:1],t,WHO[cur][1]))
D='속으로 혼잣말하듯 나직하게, 진심으로.'
for l in S:
    for m in re.finditer(r"think\('([^']{6,})'",l): L.append(('david','다윗',m[1],D))
    for m in re.finditer(r"think\(pickOne\(\[(.*?)\]\)",l):
        for t in re.findall(r"'([^']*)'",m[1]): L.append(('david','다윗',t,D))
i=s.index('var ZT={'); 
for t in re.findall(r":'([^']*)'",s[i:s.index('};',i)]): L.append(('david','다윗',t,D))
i=s.index('var PSALM=[')
for t in re.findall(r"'([^']*)'",s[i:s.index('];',i)]): L.append(('david','다윗',t,'하나님께 올리는 기도처럼 고요하고 깊게.'))
for t in re.findall(r"'([^']*\(시 \d+:\d+\))'",s): L.append(('david','다윗',t,'언덕에 올라 탁 트인 땅을 바라보며 시를 읊듯.'))
# 옛 다섯 인물의 생각 글: 나(1인칭)는 그 인물, 나머지는 해설
NM={'joseph':'요셉','moses':'모세','joshua':'여호수아','elijah':'엘리야','daniel':'다니엘'}
ME=['떨기나무에 불이','지팡이가 뱀이 되었다가','멀리 형들이','형들이 채색옷','미디안 상인들','나는 달아났','사흘 뒤 그는','일곱 해 풍년','"외치라!','시냇물이 차고','여섯 번을','밤새 사자들']
for n,l in enumerate(S,1):
    if 2780<n<3020:
        for t in re.findall(r"\bth:'([^']*)'",l):
            h='moses' if n<2815 else 'joseph' if n<2870 else 'joshua' if n<2925 else 'elijah' if n<2975 else 'daniel'
            me=any(t.startswith(x) for x in ME); L.append((h,NM[h] if me else '',t,'지난 일을 떠올리듯 나직하게.' if me and t[1]!='외' else '온 백성에게 외치듯 힘차게.' if me else '이야기를 이어 가듯 낮고 차분하게.'))
L+=[('isaac','아브라함','내 모든 소유를 맡은 종아, 너에게 맡길 큰일이 있다.','오래 믿은 종에게 무겁고 다정하게.'),('hannah','하나님의 사람','엘리 제사장이여, 여호와의 말씀을 전하러 왔습니다.','엄숙하게.'),('elisha','나아만','요단 강에서 일곱 번 씻으라니… 그만 돌아가자!','자존심이 상해 화가 난 장군.')]
R=[];seen=set()
for h,w,t,st in L:
    k=h+':'+fnv(t)
    if k in V or k in seen: continue
    seen.add(k); v,b=f(h,w); say=re.sub(r'\s*— .*에서$|\s*\(시 \d+:\d+\)$','',t); say=re.sub(r'^"([^"]*)"$',r'\1',say).replace('\n',' ')
    R.append(dict(hero=h,who=w,text=t,tag='',say=say,voice=v,style=b+' 이번 대사: '+st,k='q%03d'%len(R)))
json.dump(R,open('jobs.json','w'),ensure_ascii=False,indent=0)
for j in R: print(j['k'],j['hero'],j['who'],j['voice'][6:],j['say'][:70])
t='마침 잘 왔다! 이것 좀 이웃집에 전해 줄 수 있겠니?'
for k,w,g in (('q087','집주인남',''),('q088','집주인여','\x01f')):
    v,b=f('david',w); R.append(dict(hero='david',who=w,text=t,tag=g,say=t,voice=v,style=b+' 이번 대사: 문을 열고 반갑게 부탁하듯.',k=k))
json.dump(R,open('jobs.json','w'),ensure_ascii=False,indent=0); print(len(R))
