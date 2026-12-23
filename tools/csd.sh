#!/bin/bash
# 다윗 장면 사진: csd.sh 출력 W H "땅 장면:0.6,1.5" ... (땅: village hall valley house)
cd ~/g3d; OUT=$1; W=$2; H=$3; shift 3; A=("sim:5" "(()=>{let g=0;if(__dev.cine())__dev.CINE.stop();sim(3)})()")
for q in "$@"; do set -- $q; n=${2%%:*}; ts=${2#*:}
A+=("(()=>{if(__dev.cine())__dev.CINE.stop();__dev.warp('$1');sim(12);if(__dev.cine())__dev.CINE.stop();__dev.CINE.play('$n',null,function(){});sim(2);return '$n '+__dev.CINE.at()})()")
for f in ${ts//,/ }; do A+=("(()=>{let g=0;while(g++<700&&__dev.CINE.at()<$f)sim(1);return +__dev.CINE.at().toFixed(2)})()" shot); done; done
CHAR=david timeout 290 node g3.js /tmp/$OUT "" $W $H "${A[@]}" 2>&1 | tail -60
