"""2D 게임(믿음의 영웅들)의 성우 녹음과 효과음을 3D 게임으로 가져온다.
쓰는 법: python3 sync.py <2D 폴더 또는 주소> <3D 게임 폴더>      예) python3 tools/audio/sync.py https://seilco31-stack.github.io/-/ .
 - lines.json 의 줄마다 2D 의 녹음 묶음(voice/*.mp3)에서 그 줄만 잘라 audio/voice/ 에 넣는다.
 - sfx.json 의 효과음을 audio/sfx/ 에 넣는다.  결과표는 audio/audio.json, 지난 상태는 audio/state.json.
 - 줄에 adj(음높이 배율, 빠르기 배율, 잰 녹음 길이)가 있으면 그만큼 고르게 맞춘다. 2D 에서 다시 녹음해 길이가 달라지면 쓰지 않는다. adj 는 even.py 가 만든다.
 - 바뀐 것만 다시 만든다. 2D 에서 대사 글자가 바뀌어 짝이 없어지면 예전 소리를 그대로 두고 알려 준다."""
import json,re,sys,os,hashlib,subprocess,tempfile,urllib.request
from concurrent.futures import ThreadPoolExecutor
HERE=os.path.dirname(os.path.abspath(__file__)); SRC,OUT=sys.argv[1],os.path.join(sys.argv[2],'audio')
WEB=SRC.startswith('https://'); TMPD=tempfile.TemporaryDirectory(); TMP=TMPD.name
def fetch(p):
    if not WEB: return open(os.path.join(SRC,p),'rb').read()
    return urllib.request.urlopen(SRC.rstrip('/')+'/'+p,timeout=120).read()
def fnv(s):
    x=0x811c9dc5; b=s.encode('utf-16-le')
    for i in range(0,len(b),2): x^=b[i]|b[i+1]<<8; x=x*0x01000193&0xffffffff
    return '%08x'%x
sha=lambda b:hashlib.sha256(b).hexdigest()[:16]
def load(p,d):
    try: return json.load(open(p))
    except (OSError,ValueError): return d
html=fetch('index.html').decode(); V=json.JSONDecoder().raw_decode(html,html.index('const VMAN=')+11)[0]
L=json.load(open(HERE+'/lines.json')); FX=json.load(open(HERE+'/sfx.json')); FX+=[n for n in (json.load(open(HERE+'/saga_sfx.json')) if os.path.exists(HERE+'/saga_sfx.json') else []) if n not in FX]
old=load(OUT+'/audio.json',{'voice':{},'sfx':{}}); st=load(OUT+'/state.json',{'voice':{},'sfx':{}})
os.makedirs(OUT+'/voice',exist_ok=True); os.makedirs(OUT+'/sfx',exist_ok=True)
packs={}
def pack(i):
    if i not in packs:
        b=fetch('voice/%s.mp3'%V['packs'][i]); f='%s/%d.mp3'%(TMP,i); open(f,'wb').write(b); packs[i]=(f,sha(b))
    return packs[i]
def ff(*a): return subprocess.run(['ffmpeg','-hide_banner','-nostdin','-y',*a],capture_output=True,text=True,check=True).stderr
def sents(t): return [x.strip() for x in re.findall(r'.+?(?:[.!?…]+["\']?(?=\s|$)|$)\s*',t)]
def cut(f,a,d,e):
    for lv,mn in ((-38,.16),(-32,.1),(-26,.06)):
        try: return cut1(f,a,d,e,lv,mn)
        except ValueError as x: err=x
    raise err
def cut1(f,a,d,e,lv,mn):
    """줄 안의 문장 a~b: 글자 수로 어림한 자리에서 가장 가까운 쉼(무음)을 경계로 삼는다."""
    p0,p1,n=e['part']
    if (p0,p1)==(0,n): return a,d
    err=ff('-ss',str(a),'-t',str(d),'-i',f,'-af','silencedetect=n=%ddB:d=%.2f'%(lv,mn),'-f','null','-')
    S=[(float(x),float(y)) for x,y in re.findall(r'silence_start: ([\d.]+)[\s\S]*?silence_end: ([\d.]+)',err)]
    s=sents(e['text2']); tot=sum(map(len,s)); edge=[(0,0)]; acc=0
    for x in s[:-1]:
        acc+=len(x); want=acc/tot*d; c=[q for q in S if q[0]>edge[-1][1] and .3<q[0] and q[1]<d-.2]
        if not c: raise ValueError('쉼 없음')
        b=max(c,key=lambda q:min(q[1]-q[0],1.0)*2-abs((q[0]+q[1])/2-want)/d*6); edge.append(b)
        if abs((b[0]+b[1])/2-want)>d*.16: raise ValueError('경계가 멀다 %.1f/%.1f'%(b[0],want))
    edge.append((d,d)); s0=max(0,edge[p0][1]-.08); s1=min(d,edge[p1][0]+.12); return a+s0,s1-s0
man={'voice':{},'sfx':{}}; new={'voice':{},'sfx':{}}; changed=[]; warn=[]
def one(e):
    k=e['hero']+':'+fnv(e['text']); m=V['lines'].get(fnv(e['who2']+'\u0001'+e['text2'])); f=k.replace(':','_')+'.mp3'; path=OUT+'/voice/'+f
    if not m: return k,old['voice'].get(k),st['voice'].get(k),None,'2D 녹음에 없음: '+e['text'][:30]
    pf,ph=pack(m[0]); A=e.get('adj'); A=A if A and abs(A[2]-m[2])<.002 else None; sig=sha(json.dumps([ph,m[1:],e['part'],3]+([A] if A else [])).encode())
    if st['voice'].get(k)==sig and os.path.exists(path): return k,old['voice'][k],sig,None,None
    try: a,d=cut(pf,m[1],m[2],e)
    except ValueError as x: return k,None,None,None,'%s: %s'%(x,e['text'][:30])
    tune='rubberband=pitch=%.4f:tempo=%.4f:formant=preserved:pitchq=quality,'%(A[0],A[1]) if A else ''
    ff('-ss','%.3f'%a,'-t','%.3f'%(d+.05),'-i',pf,'-af',tune+'afade=t=in:d=0.015,areverse,afade=t=in:d=0.03,areverse','-ac','1','-ar','24000','-b:a','56k','-map_metadata','-1',path)
    d/=A[1] if A else 1; return k,[round(d,2),sha(open(path,'rb').read())[:6]],sig,f,None
for e in L:                                                  # 묶음은 먼저 한 번씩 받아 둔다
    m=V['lines'].get(fnv(e['who2']+'\u0001'+e['text2']))
    if m: pack(m[0])
with ThreadPoolExecutor(os.cpu_count() or 2) as X:
    for k,v,sig,f,w in X.map(one,L):
        if v: man['voice'][k]=v; new['voice'][k]=sig
        if f: changed.append(f)
        if w: warn.append(w)
for n in FX:
    path=OUT+'/sfx/'+n+'.mp3'
    try: b=fetch('sfx/'+n+'.mp3')
    except OSError: warn.append('효과음 없음: '+n); b=open(path,'rb').read() if os.path.exists(path) else None
    if b is None: continue
    h=sha(b)
    if st['sfx'].get(n)!=h or not os.path.exists(path): open(path,'wb').write(b); changed.append(n)
    man['sfx'][n]=h[:6]; new['sfx'][n]=h
OWN=load(HERE+'/own.json',{})                                # 3D 에만 있는 글은 따로 녹음해 audio/voice 에 넣어 두었다(own.py). 2D 에 같은 줄이 생기면 2D 것을 쓴다
for k,v in OWN.items():
    if k not in man['voice'] and os.path.exists(OUT+'/voice/'+k.replace(':','_')+'.mp3'): man['voice'][k]=v; new['voice'][k]='own:'+v[1]
for d in ('voice','sfx'):
    keep={k.replace(':','_')+'.mp3' for k in man[d]}
    for f in os.listdir(OUT+'/'+d):
        if f not in keep: os.remove(OUT+'/'+d+'/'+f); changed.append('-'+f)
json.dump(man,open(OUT+'/audio.json','w'),separators=(',',':'),sort_keys=True); json.dump(new,open(OUT+'/state.json','w'),indent=0,sort_keys=True)
print('목소리 %d, 효과음 %d, 바뀐 파일 %d'%(len(man['voice']),len(man['sfx']),len(changed))); print('\n'.join('! '+w for w in warn))
