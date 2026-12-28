cd ~/g3d # facein3.sh 이름… : 게임 안에서 얼굴 가까이와 온몸 걷는 모습 → /tmp/s.jpg
K='window.C=(a,D,h,t)=>{const P=__dev.W().P,f=P.face+a;const y=(P.b||0);__dev.cam([P.x+Math.sin(f)*D,y+h,P.z+Math.cos(f)*D,P.x,y+t,P.z]);return y};let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)};0'
r(){ CHAR=$1 timeout 110 node g3m.js /tmp/pm_$1 '?new' 390 390 hud "$K" "C(.35,.95,1.55,1.5)" shot "C(-.5,3.4,1.3,.88)" shot | grep "^E\|^C"; }
L=(); for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; r $c & L+=(/tmp/pm_${c}0.png /tmp/pm_${c}1.png); done; wait; python3 sheet.py /tmp/s.jpg 4 "${L[@]}"
