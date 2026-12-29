# fcr.py 이름… : 얼굴 검사 결과에서 문제인 컷만 뽑는다
import json,sys,re,collections
for h in sys.argv[1:]:
    t=open('/tmp/fc_%s.txt'%h).read(); m=[l for l in t.split('\n') if l.startswith('"[')]
    if not m: print(h,'결과 없음'); continue
    D=json.loads(json.loads(m[-1])); G=collections.OrderedDict()
    for r in D: G.setdefault((r[0],r[1],r[3]),[]).append(r)
    bad=[]; by=collections.defaultdict(list)
    for k,L in G.items():
        L.sort(key=lambda r:r[2]); r=L[0]; pr=any(re.match('pray|kneel|bow|raise|clasp|cover',x[4]) for x in L); ok=any(x[5] for x in L); by[(k[0],k[2])].append((pr,ok))
        if pr and not ok and max(x[9] for x in L)>4.5 and abs(r[7])<1: bad.append(k+(r[4],'dot',r[6],'xy',r[7],r[8],'크기',r[9],r[10],r[12]))
    print('##',h,len(D),'컷에서 기도 자세',sum(any(re.match('pray|kneel|bow|raise|clasp|cover',x[4]) for x in L) for L in G.values()),'안 보임',len(bad))
    for b in bad: print('  ',*b)
