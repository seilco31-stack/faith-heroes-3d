cd ~/g3d # big.sh 이름… : 얼굴을 크게 찍어 /tmp/s.jpg 로 모은다
L=(); i=0; for k in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; f=env/glb/h_$k.glb; [ $k = david ] && f=game/models/david.glb; [ -f $f ] || f=env/glb/v_$k.glb; x=0.25; [ $((i%2)) = 1 ] && x=0; i=$((i+1))
HEAD=1 HIDE=$([[ $k =~ ruth|mary|esther|deborah|hannah|wom ]] && echo '^hair$' || echo '^$') T=/tmp/big_$k node v3.js "[[600,600,[$x,1.62,1.0],[0,1.575,0],19]]" $f & L+=(/tmp/big_$k.jpg); done; wait; python3 sheet.py /tmp/s.jpg 4 "${L[@]}"
