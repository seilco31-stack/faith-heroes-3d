#!/bin/bash
# mg.sh 놀이번호(0~9) W H 초... : 놀이를 열어 사진을 찍는다 (봇 없이)
cd /root/g3d; i=$1; W=$2; H=$3; shift 3; S=(); for n in "$@"; do S+=("sim:$((n*30))" "$(cat meta/bot.js | head -0)0" shot); done
timeout 118 node meta/lb.js /tmp/mg_${i}_ ${CHAR:-moses} $W $H sim:3 "__dev.MT.play(__dev.MINI.L[$i]);0" wait:${WT:-1800} sim:12 shot "document.querySelector('#mini .card .pri').click();$(cat meta/bot.js)" "${S[@]}" 2>&1
