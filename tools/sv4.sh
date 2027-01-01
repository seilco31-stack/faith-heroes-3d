#!/bin/bash
# sv4.sh 이름… : 모든 샷을 자막과 함께 찍어 20장씩 /tmp/pg_이름_N.jpg (대사와 장면 맞는지 보기용)
cd ~/g3d; run(){ C=$1; [ -f env/saga/$C.js ] && python3 mkargs.py $C > /tmp/args_$C; mapfile -t L < /tmp/args_$C; rm -f /tmp/za_$C[0-9]* /tmp/pg_$C*; ./csx.sh $C za_$C 480 270 "${L[@]}" 2>&1 | grep -v '^"\|^[0-9.]*$\|^ms'
ls -v /tmp/za_$C[0-9]*.png | split -l 20 -d - /tmp/pl20_$C; i=0; for f in /tmp/pl20_$C*; do python3 sheet.py /tmp/pg_${C}_$i.jpg 4 $(cat $f); i=$((i+1)); rm $f; done; echo $C $(ls /tmp/za_$C[0-9]*.png | wc -l) $i; }
for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; run $c & done; wait
