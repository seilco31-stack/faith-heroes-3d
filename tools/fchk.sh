cd ~/g3d # fchk.sh 이름… : 이야기 자동 진행 + 장면마다 얼굴이 보이는지 잰다 → /tmp/fc_이름.json
run(){ local c=$1 s=play.js; [ $c = david ] && s=playd.js; CHAR=$c timeout 200 node g3.js /tmp/fc_$c '?new' 640 360 "$(cat facechk.js)" "$(cat $s)" "JSON.stringify(__face)" "'FIX'+JSON.stringify(Object.fromEntries(Object.entries(__fix).filter(e=>e[1].cam||e[1].none)))" >/tmp/fc_$c.txt 2>&1; echo "$c: $(grep -v 'C WARN' /tmp/fc_$c.txt | grep -v FIX | tail -n3 | cut -c1-110 | tr '\n' ' ')"; }
for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; run $c & done; wait
