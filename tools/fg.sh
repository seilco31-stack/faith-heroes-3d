cd ~/g3d # fg.sh 이름… : 목 뒤·옆·앞 가까이
L=(); for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done
K=$(grep "^K=" fe.sh | sed "s/^K='//; s/'$//"); CHAR=$c timeout 100 node g3.js /tmp/fg_$c '?new' 480 480 hud "$K" "C(3.1,.6)" shot "C(2.0,.6)" shot "C(-.9,.6)" shot 2>&1 | grep "^E" & L+=(/tmp/fg_${c}{0,1,2}.png); done; wait; python3 sheet.py /tmp/s.jpg 6 "${L[@]}"
