#!/bin/bash
# sh5.sh 인물: /tmp/args_인물 의 모든 샷을 찍어 모은다
cd ~/g3d; C=$1; mapfile -t L < /tmp/args_$C; rm -f /tmp/za_$C*; ./csx.sh $C za_$C 480 270 "${L[@]}" 2>&1 | grep -v '^"\|^[0-9.]*$\|^ms'; python3 sheet.py /tmp/all_$C.jpg 7 $(ls -v /tmp/za_$C*.png); echo $C $(ls /tmp/za_$C*.png | wc -l)
