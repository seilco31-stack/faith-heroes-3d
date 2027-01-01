#!/bin/bash
# aud2.sh 인물: 그리지 않고 모든 장면을 돌리며 위치를 점검 (/tmp/args_인물 이 있어야 함: t2.sh 가 만든다)
cd ~/g3d; C=$1; A=("sim:5"); mapfile -t L < /tmp/args_$C
for q in "${L[@]}"; do set -- $q; n=${3%%:*}
A+=("(()=>{const D=__dev;D.CINE.stop();D.flags&&D.flags($1,$2);D.setp&&D.camp&&D.setp($1,$2);if(D.camp().area&&D.camp().area!==D.camp().where)D.warp(D.camp().area);sim(30);if(D.cine())D.CINE.stop();D.CINE.play('$n',D.CINE.step(),function(){});const S={};let g=0;while(g++<9000&&D.cine()){sim(6);const c=D.CINE.ctx();if(!c||c.fin)break;const i=D.CINE.shot();D.aud().forEach(t=>{const k='$n '+i+' '+t.replace(/ ?@.*/,'').replace(/-?[0-9.]+/g,'');S[k]=S[k]||['$1 $2 $n #'+i+' '+t,0];S[k][1]++})}return Object.values(S).map(v=>v[0]+'  x'+v[1]).join('\n')})()"); done
NOVO=1 CHAR=$C timeout 280 node g3.js /tmp/au_$C "" 64 36 "${A[@]}" 2>&1 | grep -v '^""\|^ms\|^C WARN' > /tmp/aud_$C.txt; python3 - $C <<'P'
import sys,json
o=[]
for l in open('/tmp/aud_%s.txt'%sys.argv[1]):
    l=l.strip()
    try: o+=json.loads(l).split('\n')
    except Exception: o.append(l) if l else 0
open('/tmp/aud_%s.txt'%sys.argv[1],'w').write('\n'.join(o)); print(sys.argv[1],len(o))
P
