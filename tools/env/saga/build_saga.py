# 대본 파일 saga/<이름>.js 의 '@장:줄(/a-b)' 를 2D 대본 글자로 바꿔 game/models/s_<이름>.js 로 만들고, 인물 목록과 녹음 짝(audio/saga_lines.json)을 만든다
import json,re,glob,os,sys
ACTS=set('. clasp hug cover eat sitg sit pour sling throw trump shade pushd point give pull raise pray kneel bow lie look talk wave work cheer clap dance drop flee grab held bound slump up spin fall gaze'.split())
_t=open('saga.part.js').read()+open('saga_land.part.js').read()
PROPS=set(re.findall(r'(\w+):function\(g',_t))|set(re.findall(r'PR\.(\w+)=function',_t))|set(re.findall(r'^  (\w+):(?:function|palmAt|bedAt)',_t,re.M))|set('chariot palm rock bush stall bed fire lamp pillar throne sheep wheat flock well cart granary columns garden fountain pool obelisk statue camp olive oak acacia rocks palms jar donkey horse wolf cow cowthin snake camel goat lion bird ram hen dove'.split())
LSHOW={('nehemiah','3',3):'',('paul','2',30):''}   # (인물, 장, 줄) → 사람 이름표로 녹음됐지만 글은 해설인 줄
SHOW={('abraham','1','사라'):'사래'}   # (인물, 장, 2D 이름표) → 화면에 보일 이름. 소리는 2D 이름표로 찾는다
def _saga():
    D=json.load(open('/root/g3d/audio/script_now.json')); out=[]; chars={}; fx=set(); order='adam noah abraham isaac jacob joseph moses joshua deborah gideon samson ruth hannah samuel saul david solomon elijah elisha jonah hezekiah jeremiah daniel esther nehemiah baptist mary jesus peter paul'.split()
    sents=lambda t:[x.strip() for x in re.findall(r'.+?(?:[.!?…]+["\']?(?=\s|$)|$)\s*',t)]
    done=[]
    for k in order:
        f='saga/%s.js'%k
        if not os.path.exists(f): continue
        src=open(f).read(); ch=D['H'][k]['chapters']; used={}
        def line(m):
            c,i,a,b=m.group(1),m.group(2),m.group(3),m.group(4); w,t=D['lines'][str(ch[int(c)-1])][int(i)]; s=sents(t); n=len(s); A,B=(0,n) if a is None else (int(a)-1,int(b or a))
            x=t if (A,B)==(0,n) else ' '.join(s[A:B]); assert x,(k,m.group(0)); used[x]={'hero':k,'text':x,'who2':w,'text2':t,'part':[A,B,n]}; return LSHOW.get((k,c,int(i)),SHOW.get((k,c,w),w)),x
        q=lambda x:json.dumps(x,ensure_ascii=False)
        # 장면 줄: `@1:3 …` 은 SAY 표로, 대화 줄 '@1:3' 은 글자로
        say={}
        def sc(m): w,x=line(m); say[m.group(0)]=[w,x]; return m.group(0)
        parts=re.split(r'(`[^`]*`)',src)
        for j,p in enumerate(parts):
            if p.startswith('`'): re.sub(r'@(\d):(\d+)(?:/(\d)(?:-(\d))?)?',sc,p); fx|=set(re.findall(r'~([a-z0-9]+)',p))
            else: parts[j]=re.sub(r"'@(\d):(\d+)(?:/(\d)(?:-(\d))?)?'",lambda m:q(line(m)[1]),p)
        js=''.join(parts); g=re.search(r'/\*CH\*/(\{.*?\})/\*\*/',js,re.S); chars[k]=g.group(1); js=js.replace(g.group(0)+':0,','')
        ids={}
        for am in re.finditer(r"\n  (\w+):\{n:'(.*?)(?=\n  \w+:\{n:'|\n \},\n C:)",src,re.S):
            for nm in re.finditer(r"\['(\w+)',-?[\d.]+,-?[\d.]+(.*?)\](?=[,\]])",am.group(2)):
                i=re.search(r"id:'(\w+)'",nm.group(2)); i=i.group(1) if i else nm.group(1)
                if i in ids: print(k,'같은 사람 이름표 두 번:',i)
                ids[i]=am.group(1)
                if i in ('jesse','saul','saul2','samuel','eliab','envoy','jona','debora','naomi'): print(k,'다윗 이야기가 쓰는 이름표라 말을 걸 수 없음:',i)
        for pm in re.finditer(r"[,{]set:'([^']*)'",src):
            for w in pm.group(1).split(';'):
                if w.strip() and len(w.split())>2 and w.split()[0] not in PROPS: print(k,'없는 붙박이:',w)
        for pm in re.finditer(r"pop:'([^']*)'",src):
            for w in pm.group(1).split(';'):
                if w.split()[0] not in ('camel','goat','sheep','hen','bird','lion'): print(k,'풀어놓을 수 없는 짐승:',w)
        for m in re.finditer(r'\n  (\w+):`([^`]*)`',src):
            for w in re.findall(r'(?<=\s)\+([a-z0-9]+)',m.group(2))+[x.split()[0].split('=')[0] for ln in m.group(2).split('\n') if ln[:1]==':' for x in ln[1:].split(';') if x.strip()]:
                if w not in PROPS: print(k,m.group(1),'없는 소품:',w)
            nm=re.findall(r'(?<=\s)([a-z0-9]+)=([a-z]\w*)(?=[ ,])',''.join(ln for ln in m.group(2).split('\n') if ln[:1]==':')); d={}
            for a,b in nm:
                if d.setdefault(b,a)!=a: print(k,m.group(1),'이름표 겹침:',b)
            for ln in m.group(2).split('\n'):
                acts=re.findall(r'(?<=\s)\w+=([a-z]+)(?=[\s/]|$)',ln) if ln[:1] in '@-' else [x.split()[4] for x in ln[1:].split(';') if len(x.split())>4 and '*' not in x] if ln[:1]=='&' else []
                for a in acts:
                    if a not in ACTS: print(k,m.group(1),'모르는 몸짓:',a)
        area=None
        for cm in re.finditer(r"\{n:'[^']*',a:'(\w+)'|\{t:'talk'(?:,a:'(\w+)')?,npc:'(\w+)'",src[src.index(' C:['):src.index('\n S:{')]):
            if cm.group(1): area=cm.group(1); continue
            a=cm.group(2) or area
            if ids.get(cm.group(3))!=a: print(k,'대화 상대가 그 땅에 없음:',cm.group(3),a,ids.get(cm.group(3)))
        open('../game/models/s_%s.js'%k,'w').write('window.SAGA='+js.strip().rstrip(';')+';\nSAGA.id='+q(k)+'; SAGA.L='+q(say)+';\n'); out+=used.values(); done.append(k)
    json.dump(out,open('../audio/saga_lines.json','w'),ensure_ascii=False,indent=0); json.dump(sorted(fx),open('../audio/saga_sfx.json','w'))
    six=set('joseph moses joshua david elijah daniel'.split()); od=[k for k in order if k in six or k in done]
    return done,'var _MC={'+',\n'.join(k+':'+chars[k] for k in done)+'}; for(var _k in _MC) CHARS[_k]=_MC[_k]; ORDER='+json.dumps(od)+';'
_dn,_cs=_saga()
def _put(s,a,b,x): i=s.index(a)+len(a); return s[:i]+x+s[s.index(b,i):]
s=_put(s,'/*C0*/','/*C1*/',_cs); s=_put(s,'/*C2*/','/*C3*/','var six=/^(joseph|moses|joshua|elijah|daniel)$/, saga=/^(%s)$/;'%'|'.join(_dn)); s=_put(s,'/*S0*/','/*S1*/','\n'+open('saga_land.part.js').read()); print('대본',len(_dn),'명')
