#!/bin/bash
# one.sh 인물 장면 "4.3 4.8" : 한 장면의 몇 순간만 찍는다 (정수 = 몇 번째 샷, 소수 = 그 샷 안의 자리) → /tmp/zr_인물_장면N.png
cd ~/g3d; c=$1; set -- $c $2 "$3" $(grep " $2:" /tmp/args_$1 | head -1 | awk '{print $1,$2}'); rm -f /tmp/zr_$1_$2*; A=("sim:5" "(()=>{const D=__dev;D.CINE.stop();D.setp($4,$5);if(D.camp().area&&D.camp().area!==D.camp().where)D.warp(D.camp().area);sim(30);if(D.cine())D.CINE.stop();D.CINE.play('$2',D.CINE.step(),function(){});sim(2)})()")
for t in $3; do A+=("(()=>{let g=0;while(g++<6000&&__dev.CINE.at()<$t)sim(1);return 0})()" shot); done; CHAR=$c NOVO=1 timeout 100 node g3.js /tmp/zr_$1_$2 "" ${W:-480} ${H:-270} "${A[@]}" >/dev/null 2>&1
