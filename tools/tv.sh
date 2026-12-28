cd ~/g3d # tv.sh 이름… : 새 디자인 모델을 얼굴과 온몸으로 찍기 → /tmp/s.jpg
L=(); for k in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; f=env/glbT/h_$k.glb; [ -f $f ] || f=env/glbT/v_$k.glb
HEAD=1 T=/tmp/tv_$k node v3.js "[[480,480,[0.32,1.66,1.35],[0,1.62,0],19],[480,480,[1.3,1.62,0.1],[0,1.60,0],20]]" $f & L+=(/tmp/tv_${k}0.jpg /tmp/tv_${k}1.jpg); done; wait; python3 sheet.py /tmp/s.jpg 4 "${L[@]}"
