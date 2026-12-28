cd ~/g3d # fd.sh 이름 높이 거리 : 눈높이에 맞춘 시안 사진 /tmp/fz_이름{0,1,2}.png
K='window.C=(a,D,h,t)=>{const P=__dev.W().P,f=P.face+a;const y=(P.b||0);__dev.cam([P.x+Math.sin(f)*D,y+h,P.z+Math.cos(f)*D,P.x,y+t,P.z]);return y};let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)};0'
CHAR=$1 timeout 100 node g3.js /tmp/fz_$1 '?new' 900 900 hud "$K" "C(.3,.50,$2,$2-.03)" shot "C(-.95,.50,$2,$2-.03)" shot "C(.35,2.6,1.35,.95)" shot | grep "^E"
