#!/bin/bash
# nc.sh 인물 출력 "장 단계 장면:시각,.." ... : 장면마다 따로 나란히(4개씩) 찍어 한 장으로 모은다
cd ~/g3d; C=$1 O=$2; shift 2; rm -f /tmp/${O}_*.png; i=0
for q in "$@"; do while [ $(jobs -r|wc -l) -ge 4 ]; do sleep .2; done; ./csx.sh $C ${O}_$(printf %02d $i)_ ${W:-640} ${H:-360} "$q" 2>&1 | grep -i "error\|WARN\|^E\|없음" & i=$((i+1)); done; wait
python3 sheet.py /tmp/$O.jpg ${N:-4} $(ls -v /tmp/${O}_*.png)
