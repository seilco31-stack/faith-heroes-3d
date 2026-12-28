cd ~/g3d # plays.sh 이름… : 이야기 자동 진행 4개씩
run(){ local c=$1 s=play.js; [ $c = david ] && s=playd.js; CHAR=$c timeout 110 node g3.js /tmp/pl_$c '?new' 480 270 "$(cat $s)" >/tmp/pl_$c.txt 2>&1; echo "$c: $(grep -v 'C WARN' /tmp/pl_$c.txt | tail -n2 | tr '\n' ' ' | tail -c 190)"; }
for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; run $c & done; wait
