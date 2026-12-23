#!/bin/bash
# 컷신 사진: cs.sh 인물 장 단계 장면이름 "0.6 1.3 ..." 출력이름 [W H]
cd ~/g3d; W=${7:-960}; H=${8:-540}
A=(); A+=("sim:5" "(()=>{const D=__dev;D.CINE.stop();const s=D.setp($2,$3);D.warp&&D.camp().area&&D.camp().area!==D.camp().where&&D.warp(D.camp().area);sim(40)})()" "(()=>{if(!__dev.cine()){__dev.CINE.go('$4')}sim(2);return __dev.CINE.at()})()")
for f in $5; do A+=("(()=>{let g=0;while(g++<500&&__dev.CINE.at()<$f)sim(1);return +__dev.CINE.at().toFixed(2)})()" shot); done
CHAR=$1 timeout 170 node gm.js /tmp/$6 "" $W $H "${A[@]}" 2>&1 | tail -30
