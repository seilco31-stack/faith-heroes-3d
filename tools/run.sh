cd ~/g3d # 실제 조작으로 걷기·달리기: 옆에서 4장씩
K='window.K=(c,d)=>dispatchEvent(new KeyboardEvent(d?"keydown":"keyup",{code:c,key:c==="KeyW"?"w":"Shift",shiftKey:true,bubbles:true}));window.C=(a)=>{const P=__dev.W().P,f=P.face+a;__dev.cam([P.x+Math.sin(f)*3.4,1.2+(P.b||0),P.z+Math.cos(f)*3.4,P.x,.95+(P.b||0),P.z])};0'
r(){ CHAR=$1 timeout 110 node ${G:-g3.js} /tmp/rn_$1 '?new' 420 460 hud "$K" "(()=>{let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)}const d=document.querySelector('#dlg');return [__dev.cine(),__dev.st().ui,__dev.st().act]})()" "K('KeyW',1)" sim:25 "C(1.45)" shot sim:6 "C(-1.45)" shot sim:6 "C(.35)" shot "K('ShiftLeft',1)" sim:25 "C(1.45)" shot sim:4 "C(-1.45)" shot sim:4 "C(.4)" shot sim:3 "C(2.7)" shot "'$1 '+__dev.W().P.speed" 2>&1 | grep "$1\|^E\|rror"; }
for c in david joseph moses joshua elijah daniel; do while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .2; done; r $c & done; wait
python3 - <<'P'
from PIL import Image
import os
o=Image.new('RGB',(7*270,6*296))
for j,c in enumerate('david joseph moses joshua elijah daniel'.split()):
  for i in range(7):
    f=f'/tmp/rn_{c}{i}.png'
    if os.path.exists(f): o.paste(Image.open(f).convert('RGB').resize((270,296)),(i*270,j*296))
o.save('/tmp/rn.jpg',quality=88)
P
