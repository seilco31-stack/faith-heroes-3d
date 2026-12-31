from mk import *
import sys
M={'요엘 어르신':('concierge-3','마을 어르신. 느긋하고 정답다.'),'소년 벤':('commercial-12','여덟 살쯤 된 남자아이의 맑고 높은 목소리.'),'꼬마 요압':('commercial-12','여섯 살쯤 된 남자아이의 맑고 높은 목소리. 뛰놀며 까분다.'),'꼬마 아비':('commercial-12','여섯 살쯤 된 남자아이의 맑고 높은 목소리. 뛰놀며 까분다.'),
'노인 나홀':('csagent-12','나이 든 할아버지. 숨이 조금 차고 구수하다.'),'노인 스불론':('csagent-12','나이 든 할아버지. 숨이 조금 차고 구수하다.'),'빨래하는 여인':('techagent-8','시골 마을 아주머니. 수다스럽고 밝다.'),'하역 일꾼':('csagent-8','힘 좋은 시장 일꾼. 털털하다.'),
'언약궤를 멘 제사장':('training-12','엄숙한 제사장. 공손하게 보고한다.'),'하란의 노인':('concierge-3','놀라며 혀를 차는 이웃 노인.'),'종 하나':('concierge-6','싹싹한 젊은 종.'),'셋':('commercial-12','일곱 살쯤 된 남자아이의 맑고 높은 목소리.'),
'이웃 농부':('csagent-6','느긋한 농부.'),'아들':('commercial-12','열 살쯤 된 남자아이의 맑고 높은 목소리.'),'하닥':('assistant-10','왕후를 모시는 공손한 내시.'),'시녀':('storyteller-11','젊은 시녀. 나직하고 다정하다.'),'부라':('storyteller-3','기드온의 젊은 부하. 씩씩하다.'),
'이웃 여인':('assistant-9','정다운 이웃 아주머니.'),'산헤립의 사자':('podcaster-10','거만한 적국의 사자. 으스댄다.'),'야이로':('podcaster-8','딸이 죽어 가는 아버지. 애타게 매달린다.'),'세례 요한':('tutor-9','광야에서 외치는 선지자. 거칠고 뜨겁다.'),
'상인':('csagent-6','항구의 장사꾼. 넉살 좋다.'),'니느웨 노인':('concierge-3','귀가 어두운 노인. 불안하게 되묻는다.'),'니느웨 여인':('commercial-11','수군대는 여인.'),'니느웨 아이':('concierge-4','일곱 살쯤 된 여자아이의 맑고 높은 목소리.'),
'하인':('commercial-10','당황한 젊은 하인.'),'예루살렘 백성':('assistant-10','성읍의 주민. 조심스럽다.'),'금장이':('csagent-6','솜씨 좋은 장인. 허허 웃는다.'),'가난한 백성':('concierge-9','굶주려 지친 백성. 힘없이 간청한다.'),
'함':('commercial-8','노아의 젊은 아들. 감탄이 많다.'),'야벳':('storyteller-3','노아의 막내다운 젊은 아들. 장난스럽다.'),'백부장 율리오':('podcaster-10','로마 백부장. 짧고 단호하다.'),'로마의 형제':('assistant-10','바울을 걱정하는 형제.'),'성전 군인':('csagent-8','성전 군인. 딱딱하게 보고한다.'),
'안디옥 교사':('assistant-12','온화한 교회의 교사.'),'강가의 여인':('commercial-11','온화한 여인.'),'베스도':('advisor-8','로마 총독. 난감해한다.'),'지키는 군인':('csagent-8','무뚝뚝하지만 정이 든 군인.'),'기스':('assistant-12','집안의 아버지. 점잖다.'),'이스라엘 군사':('concierge-6','벅찬 젊은 군사.'),
'겐 사람':('csagent-6','조심스러운 이방 사람.'),'역군':('csagent-8','공사장 일꾼. 뿌듯하다.'),'놋쇠 대장장이 히람':('techagent-11','묵직한 장인.'),'늙은 신하':('concierge-3','왕을 걱정하는 늙은 신하. 간곡하다.'),
'왕의 신하':('podcaster-10','왕의 신하. 예의 바르고 빠르다.'),'주민':('assistant-10','고향 마을의 이웃.'),'집주인남':('assistant-12','시골 마을의 넉넉한 이웃 아저씨.'),'집주인여':('techagent-8','시골 마을의 다정한 이웃 아주머니.'),
'좀도둑':('concierge-9','붙잡힌 좀도둑. 숨이 차고 부끄럽다.'),'할머니':('training-1','허리 굽은 할머니. 느리고 정겹다.'),'아이엄마':('assistant-7','아이를 잃어버린 젊은 어머니.'),'길 잃은 아이':('commercial-12','다섯 살쯤 된 아이. 훌쩍거린다.'),'나그네':('csagent-4','사막을 건너온 지친 나그네.'),'농부':('csagent-6','속상한 농부.'),'경비':('csagent-8','마을 경비병. 엄하다.')}
M['산발랏의 사자']=('podcaster-10','적의 심부름꾼. 매끄럽게 꾀어낸다.')
HM={('elisha','작은아들'):('commercial-12','열 살쯤 된 남자아이의 맑고 높은 목소리.'),('noah','야벳'):('commercial-10','노아의 젊은 아들. 장난스럽다.'),('gideon','종'):('csagent-11','기드온의 조심스러운 종.'),
('david','요나'):('techagent-9','털털한 이웃 목자.'),('david','드보라'):('advisor-7','마을의 넉넉한 아주머니.'),('david','한나'):('tutor-3','마을의 상냥한 여인.'),('david','미리암'):('tutor-8','마을의 밝은 여인.'),('david','르우벤'):('techagent-3','마을의 듬직한 이웃.')}
D=[] # (화자, 글, 여자목소리 표시)
def d(w,*t): D.extend((w,x) for x in t)
exec(open('dv.py').read())
HS={h:find(h,HN[h]) for h in HN if h!='baptist'}; HS['baptist']=('ko-kr-tutor-9','광야에서 외치는 선지자. 거칠고 뜨겁다.',1)
base=lambda s:s.split('이번 대사:')[0].strip()
def cue(t):
    if re.search('제발|도와주|살려|간청',t): return '간절하게 매달리듯.'
    if t.startswith('…') or '……' in t: return '머뭇거리다 낮게.'
    if t.count('!')>=1: return '감정을 실어 생생하게. 악쓰지는 않는다.'
    if t.endswith('?'): return '정말 궁금해서 상대를 보며 묻듯.'
    return '바로 앞 사람에게 말하듯 자연스럽게. 읽는 투가 아니다.'
NS=ST[('adam','')] if ('adam','') in ST else next(s for (p,w),s in ST.items() if W[w].most_common(1)[0][0]==N)
out=[]; seen=set(); skip=[]
def add(h,w,t,say,v,s,tag=''):
    if (h,t+tag) in seen: return
    seen.add((h,t+tag)); say=re.sub(r'\s+',' ',say.replace('\n',' ').replace('⏎',' ')).replace('"','').strip()
    if not re.search('[가-힣]',say): skip.append((h,w,t)); return
    out.append(dict(hero=h,who=w,text=t,tag=tag,say=say,voice=v if v.startswith('ko') else 'ko-kr-'+v,style=s))
def spk(h,w,t,tag=''):
    if not re.search('[가-힣]',re.sub(r'\([^)]*\)','',t)): skip.append((h,w,t)); return
    f=HM[(h,w)] if (h,w) in HM else M[w] if w in M else find(h,w)
    if not f: print('목소리 없음',h,w,t); f=(N,'x',0)
    add(h,w,t,re.sub(r'\([^)]*\)','',t),f[0],base(f[1])+' 이번 대사: '+cue(t),tag)
IN='이번 대사: 게임의 첫머리에서 자기 이야기를 조용히 들려주듯, 진심을 담아. 낭독하지 않는다.'
A['david']=[['',x,'intro'] for x in ['유다 땅, 베들레헴.','나는 다윗.\n이새의 여덟 아들 가운데 막내다.','형들이 집안의 일을 맡는 동안\n나는 들에서 아버지의 양을 친다.','아무도 눈여겨보지 않는 목동.\n그러나 주님은 사람의 중심을 보신다.']]+A['david']
for h,L in A.items():
    n=0
    for w,t,s in L:
        if s=='intro':
            if n==0 or h=='jesus': add(h,'',t,t,N,base(NS)+' 이번 대사: 이야기의 막을 여는 첫마디. 낮고 고요하게.')
            else: add(h,HN[h],t,t,HS[h][0],base(HS[h][1])+' '+IN)
            n+=1
        elif s.startswith('wrong') and t.startswith('(') and t.endswith(')'): add(h,HN[h],t,t[1:-1],HS[h][0],base(HS[h][1])+' 이번 대사: 마음속으로 혼자 하는 생각. 작고 낮게 스스로에게 말하듯.')
        else: spk(h,w,t)
for w,t in D:
    if w=='집주인': spk('david','집주인남',t); spk('david','집주인여',t,'\x01f')
    elif w=='해설': add('david','',t,t,N,base(NS)+' 이번 대사: 나직하게.')
    else: spk('david',w,t)
for i,j in enumerate(out): j['k']='o%03d'%i
json.dump(out,open('jobs.json','w'),ensure_ascii=False,indent=0)
print(len(out),sum(len(j['say']) for j in out)); [print('건너뜀',x) for x in skip]
