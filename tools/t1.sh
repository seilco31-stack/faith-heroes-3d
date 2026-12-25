#!/bin/bash
# t1.sh 인물: 끝까지 플레이해 보고, 모든 장면을 샷마다 한 장씩 찍어 /tmp/all_인물_N.jpg 로 모은다
cd ~/g3d; C=$1; (CHAR=$C timeout 110 node g3.js /tmp/pl_$C '?new' 480 270 "$(cat play.js)" 2>&1 | tail -4) &
python3 - $C > /tmp/args_$C <<'P'
import re,sys
s=open('/root/g3d/env/saga/%s.js'%sys.argv[1]).read(); C=s[s.index(' C:['):s.index('\n S:{')]; ch=re.split(r"\n  \{n:'",C)[1:]; pos={}
for i,c in enumerate(ch):
    pos['i_%s%d'%(sys.argv[1],i)]=(i,0)
    for j,st in enumerate(re.findall(r"\{t:'.*",c)):
        for n in re.findall(r"(?:cut|pre):'(\w+)'",st): pos[n]=(i,j)
for m in re.finditer(r'\n  (\w+):`([^`]*)`',s):
    n=sum(1 for l in m.group(2).split('\n') if l.strip()[:1] in '@-' and l.strip())
    p=pos.get(m.group(1)); 
    if p is None: print('안 쓰는 장면',m.group(1),file=sys.stderr); continue
    print('%d %d %s:%s'%(p[0],p[1],m.group(1),','.join('%.1f'%(k+.6) for k in range(n))))
for k in pos:
    if '\n  %s:`'%k not in s and not k.startswith('i_'): print('없는 장면',k,file=sys.stderr)
P
mapfile -t L < /tmp/args_$C; H=$(( (${#L[@]}+1)/2 )); rm -f /tmp/za_$C* /tmp/zb_$C*
./csx.sh $C za_$C 480 270 "${L[@]:0:$H}" 2>&1 | grep -v '^"\|^[0-9.]*$' & ./csx.sh $C zb_$C 480 270 "${L[@]:$H}" 2>&1 | grep -v '^"\|^[0-9.]*$' & wait
python3 sheet.py /tmp/all_$C.jpg 7 $(ls -v /tmp/za_$C*.png) $(ls -v /tmp/zb_$C*.png)
