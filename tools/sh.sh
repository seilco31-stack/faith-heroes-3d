#!/bin/bash
# sh.sh 인물 열수 "장 단계 장면:…" … → /tmp/sh_인물.jpg
cd ~/g3d; C=$1; N=$2; shift 2; rm -f /tmp/zz_$C*.png; ./csx.sh $C zz_$C 640 360 "$@" 2>&1 | grep -v '^"\|^[0-9.]*$'; python3 sheet.py /tmp/sh_$C.jpg $N $(ls -v /tmp/zz_$C*.png)
