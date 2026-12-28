"""mood.py : 장면 글을 읽어 어울리는 배경음악을 고른다 → env/mood.json {인물:{장면:곡}}. 손으로 정한 것은 FIX. 곡은 2D와 같은 녹음 음악 24곡(FreePD, CC0)"""
import re,json,glob,os,sys
D=json.load(open('/mnt/project-files/faith-heroes-2d/voice_tools/typecast/script.json')); L=D['lines']
R=[('lament',3,r'울었|통곡|슬퍼|슬픔|애통|장사|무덤|죽었|죽으|숨을 거|눈물|잃었|애가|떠나보'),('dread',3,r'재앙|심판|멸하|저주|두려워 떨|피가|범죄|죄를|악한|배반|부인하|팔아|음모|죽이'),('battle',3,r'칼|군대|싸우|싸움|쳐들|병거|진영|무찌|용사|포위'),('storm',4,r'폭풍|풍랑|광풍|지진|우레|회오리|홍수'),('holy',2.2,r'^(하나님|여호와|천사|예수|주의 천사|가브리엘)|영광|성령|하늘이 열'),('prayer',2.5,r'기도|부르짖|간구|엎드려|주여|여호와여|금식|회개'),('joy',2.5,r'웃|기뻐|기쁨|낳|태어|고쳐|나았|일어나 걸'),('festival',3,r'잔치|축제|노래하|춤|나팔 소리|찬양|찬송|호산나'),('sea',2.5,r'배를|배에|바다|갈릴리 호수|그물|물고기'),('palace',2,r'왕궁|왕후|왕좌|궁전|왕이 |왕에게|총리|성전'),('journey',2,r'길을 떠|떠났|길을 나|이르렀|걸어|올라가|내려가|나귀|순례'),('night',2,r'밤|별|꿈|잠'),('desert',2,r'광야|사막|메마|가뭄|목마'),('pastoral',1.2,r'양 떼|밭|이삭|들판|우물|추수|장막|집'),('victory',3,r'이겼|승리|무너졌|구원하|물리쳤|건지셨')]
FIX=json.load(open('mood_fix.json')) if os.path.exists('mood_fix.json') else {}
O={}
for f in sorted(glob.glob('saga/*.js')):
    h=os.path.basename(f)[:-3]
    if h.startswith('_') or h not in D['H']: continue
    s=open(f).read(); C=D['H'][h]['chapters']; o=O[h]={}
    for m in re.finditer(r'(\w+):`([^`]*)`',s[s.index('\n S:{'):]):
        t=[]
        for a,b in re.findall(r'@(\d+):(\d+)',m[2]):
            try: w,x=L[str(C[int(a)-1])][int(b)-1]; t.append((w+'/' if w else '')+x)
            except (IndexError,KeyError): pass
        sc={k:sum(len(re.findall(r,x)) for x in t)*w for k,w,r in R}; k=max(sc,key=sc.get) if t and max(sc.values())>0 else 'journey'
        o[m[1]]=FIX.get(h,{}).get(m[1],k)
        if '-v' in sys.argv: print(h,m[1],o[m[1]],'|',' ; '.join(x[:24] for x in t[:3]),'…',t[-1][:24] if t else '')
json.dump(O,open('mood.json','w'),ensure_ascii=False,separators=(',',':'))
import collections; print(collections.Counter(k for v in O.values() for k in v.values()),sum(map(len,O.values())))
for h in FIX:
    if h not in O: O[h]=FIX[h]
    else:
        bad=[k for k in FIX[h] if k not in O[h]]
        if bad: print('없는 장면',h,bad)
M=[f[:-4] for f in os.listdir('/root/site2d/music') if f.endswith('.mp3')]
print('없는 곡',{k for v in O.values() for k in v.values()}-set(M), '안 쓰는 곡',set(M)-{k for v in O.values() for k in v.values()})
json.dump(O,open('mood.json','w'),ensure_ascii=False,separators=(',',':')); print(os.path.getsize('mood.json'))
