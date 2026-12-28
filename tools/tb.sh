cd ~/g3d # tb.sh 이름… : 새 디자인 온몸
L=(); for k in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; f=env/glbT/h_$k.glb; [ -f $f ] || f=env/glbT/v_$k.glb
T=/tmp/tw_$k node v3.js "[[480,760,[0.9,1.15,4.3],[0,0.92,0],27],[480,760,[-2.6,1.2,-3.4],[0,0.92,0],27]]" $f & L+=(/tmp/tw_${k}0.jpg /tmp/tw_${k}1.jpg); done; wait; python3 sheet.py /tmp/s2.jpg ${C:-8} "${L[@]}"
