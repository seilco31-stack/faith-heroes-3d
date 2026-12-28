cd ~/g3d # tv.sh 이름… : 새 디자인 모델을 얼굴과 온몸으로 찍기 → /tmp/s.jpg
L=(); for k in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; f=env/glbR/h_$k.glb; [ -f $f ] || f=env/glbR/v_$k.glb
HEAD=1 T=/tmp/rv_$k node v3.js "[[480,480,[0.32,1.66,1.35],[0,1.60,0],17],[480,480,[1.3,1.62,0.5],[0,1.60,0],18]]" $f & L+=(/tmp/rv_${k}0.jpg /tmp/rv_${k}1.jpg); done; wait; python3 sheet.py /tmp/s.jpg ${C:-2} "${L[@]}"
