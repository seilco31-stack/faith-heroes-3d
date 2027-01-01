#!/bin/bash
# tst.sh 출력.jpg "인물 장면 4.3 4.8" … : 몇 장면만 찍어 한 장으로 모은다 (4개씩 함께)
cd ~/g3d; O=$1; shift; F=(); for q in "$@"; do h=${q%% *}; [ -f env/saga/$h.js ] && python3 mkargs.py $h > /tmp/args_$h 2>/dev/null; done
for q in "$@"; do while [ $(jobs -r | wc -l) -ge ${J:-4} ]; do sleep .2; done; read h s t <<< "$q"; ./one.sh $h $s "$t" & done; wait
for q in "$@"; do read h s t <<< "$q"; F+=($(ls -v /tmp/zr_${h}_${s}[0-9]*.png)); done; python3 sheet.py $O ${COL:-4} "${F[@]}"; echo ${#F[@]}
