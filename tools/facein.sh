cd ~/g3d # facein.sh 이름… : 휴대폰 화면 설정으로 게임 안 얼굴을 눈높이에서 찍기 → /tmp/s.jpg
K='window.C=(a,D)=>{const P=__dev.W().P,f=P.face+a;const y=(P.b||0)+1.51;__dev.cam([P.x+Math.sin(f)*D,y,P.z+Math.cos(f)*D,P.x,y,P.z]);return y};let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)};0'
r(){ CHAR=$1 timeout 110 node g3m.js /tmp/pm_$1 '?new' 390 390 hud "$K" "C(.35,.62)" shot "C(-.45,.62)" shot | grep "^E\|^C"; }
L=(); for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; r $c & L+=(/tmp/pm_${c}0.png /tmp/pm_${c}1.png); done; wait; python3 sheet.py /tmp/s.jpg 4 "${L[@]}"
