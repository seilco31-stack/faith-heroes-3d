cd ~/g3d # fc.sh 이름: 게임 안 얼굴 크게(앞·옆) → /tmp/s.jpg
K='window.C=(a,D,h,t)=>{const P=__dev.W().P,f=P.face+a;const y=(P.b||0);__dev.cam([P.x+Math.sin(f)*D,y+h,P.z+Math.cos(f)*D,P.x,y+t,P.z]);return y};let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)};0'
CHAR=$1 timeout 110 node g3.js /tmp/fl_$1 '?new' ${2:-800} ${2:-800} hud "$K" "C(.3,.62,1.36,1.42)" shot "C(1.0,.62,1.36,1.42)" shot | grep "^E"; python3 sheet.py /tmp/s.jpg 2 /tmp/fl_${1}0.png /tmp/fl_${1}1.png
