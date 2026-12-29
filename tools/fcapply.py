# fcapply.py 이름… : 얼굴 검사가 찾은 앞쪽 카메라 자리를 대본에 넣는다
import json,re,sys
f2=lambda x:('%.2f'%x).rstrip('0').rstrip('.') if x else '0'
for h in sys.argv[1:]:
    m=[l for l in open('/tmp/fc_%s.txt'%h) if l.startswith('"FIX')]; F=json.loads(json.loads(m[-1])[3:]); p='/root/g3d/env/saga/%s.js'%h
    try: s=open(p).read()
    except OSError: print(h,'옛 대본',json.dumps(F)); continue
    out=[]; Q=[]
    for key,v in F.items():
        n,i=key.split(':'); i=int(i); M=re.search(r'\n  '+n+r':`([^`]*)`',s)
        if 'none' in v or not M or h=='noah': print(h,key,v,'건너뜀'); continue
        L=M[1].split('\n'); at=re.search(r'at=(-?[\d.]+),(-?[\d.]+)',L[0]); ox,oz=(float(at[1]),float(at[2])) if at else (0,0); k=-1
        for j,l in enumerate(L):
            if l.strip()[:1] not in '@-' or not l.strip(): continue
            k+=1; t=re.search(r'(?:^| )to:\w+(?:,(-?[\d.]+),(-?[\d.]+))?',l)
            if t: ox,oz=(float(t[1]),float(t[2])) if t[1] else (0,0)
            if k==i: break
        c=[x-(ox if q%3==0 else oz if q%3==2 else 0) for q,x in enumerate(v['cam'])]; tok='cam:'+','.join(f2(round(x,2)) for x in c); old=re.search(r'(?<= )cam:\S+',L[j])
        L[j]=re.sub(r'(?<= )cam:\S+',tok,L[j],count=1) if old else L[j]+' '+tok
        s=s[:M.start(1)]+'\n'.join(L)+s[M.end(1):]; Q.append(key); out.append(key+('' if old else '+'))
    open(p,'w').write(s); print(h,*out)
    g={}
    for q in Q: a,b=q.split(':'); g.setdefault(a,[]).append(b+'.6')
    open('/tmp/fq_%s'%h,'w').write('\n'.join(a+' '+','.join(b) for a,b in g.items()))
