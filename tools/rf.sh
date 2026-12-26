cd ~/g3d # rf.sh 이름… : 얼굴 새로 만들고 /tmp/f1.jpg 로 보기
for k in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; python3 mk/reface.py $k 2>&1 | grep -i "error\|삼각형\|line\|뿌리" & done; wait
L=(); for k in "$@"; do [ -f env/glb0/v_$k.glb ] && L+=(v_$k) || L+=($k); done; [ -n "$NOPIC" ] || HEAD=1 ./faces.sh /tmp/f1.jpg "${L[@]}"
