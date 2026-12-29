#!/bin/bash
# 한 인물의 여러 장면을 한 번에: csx.sh 인물 출력이름 W H "장 단계 장면:0.6,1.5 " ...
cd ~/g3d; CH=$1; OUT=$2; W=$3; H=$4; shift 4; A=("sim:5")
for q in "$@"; do set -- $q; n=${3%%:*}; ts=${3#*:}
A+=("(()=>{const D=__dev;D.CINE.stop();D.flags&&D.flags($1,$2);D.setp&&D.camp&&($1>=0)&&D.setp($1,$2);if($1>=0&&D.camp().area&&D.camp().area!==D.camp().where)D.warp(D.camp().area);sim(30)})()" "(()=>{if(__dev.cine())__dev.CINE.stop();__dev.CINE.play('$n',$1<0?null:__dev.CINE.step(),function(){});sim(2);return '$n '+__dev.CINE.at()})()")
for f in ${ts//,/ }; do A+=("(()=>{let g=0;while(g++<700&&__dev.CINE.at()<$f)sim(1);return +__dev.CINE.at().toFixed(2)})()" shot); done; done
NOVO=1 CHAR=$CH timeout 290 node g3.js /tmp/$OUT "" $W $H "${A[@]}" 2>&1 | tail -60
