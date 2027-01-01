#!/bin/bash
# t2.sh 인물: 모든 장면을 샷마다 한 장씩 (플레이 없이) → /tmp/all_인물.jpg
cd ~/g3d; C=$1; sed -n "/^python3 - /,/^P$/p" t1.sh > /tmp/t2_$C.sh; bash -c "$(sed "s/\$C/$C/g" /tmp/t2_$C.sh)"
mapfile -t L < /tmp/args_$C; rm -f /tmp/za_$C*; ./csx.sh $C za_$C 480 270 "${L[@]}" 2>&1 | grep -v '^"\|^[0-9.]*$\|^ms'
python3 sheet.py /tmp/all_$C.jpg 7 $(ls -v /tmp/za_$C*.png); echo $C $(ls /tmp/za_$C*.png | wc -l)
