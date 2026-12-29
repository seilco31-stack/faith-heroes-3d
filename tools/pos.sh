#!/bin/bash
# pos.sh 인물 장면… : "장 단계 장면:컷들" 인자를 만든다 (F=.6 컷 안의 때, 여러 개면 F=".3 .8")
python3 - "$@" <<'P'
import re,sys,os
h=sys.argv[1]; s=open('/root/g3d/env/saga/%s.js'%h).read(); C=s[s.index(' C:['):s.index('\n S:{')]; ch=re.split(r"\n  \{n:'",C)[1:]; pos={}; F=[float(x) for x in os.environ.get('F','.6').split()]
for i,c in enumerate(ch):
    pos['i_%s%d'%(h,i)]=(i,0)
    for j,st in enumerate(re.findall(r"\{t:'.*",c)):
        for n in re.findall(r"(?:cut|pre):'(\w+)'",st): pos[n]=(i,j)
for m in re.finditer(r'\n  (\w+):`([^`]*)`',s):
    if len(sys.argv)>2 and m[1] not in sys.argv[2:] or m[1] not in pos: continue
    n=sum(1 for l in m[2].split('\n') if l.strip()[:1] in '@-' and l.strip()); print('%d %d %s:%s'%(*pos[m[1]],m[1],','.join('%.2f'%(k+f) for k in range(n) for f in F)))
P
