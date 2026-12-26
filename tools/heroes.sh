cd ~/g3d # 게임 안의 주인공: 서기, 걷기, 달리기
for q in joseph:estate moses:midian joshua:shittim elijah:cherith daniel:babylon; do c=${q%:*}; a=${q#*:}; while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .2; done
CHAR=$c timeout 100 node ${G:-g3.js} /tmp/hh_$c '?new' 520 640 hud "(()=>{let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)}})()" "__dev.warp('$a')" sim:20 "window.H=(a,d,h,ty)=>{const w=__dev.W(),x=w.P.x,z=w.P.z,f=w.P.face+a;__dev.cam([x+Math.sin(f)*d,h,z+Math.cos(f)*d,x,ty,z])};if(__dev.eq&&'$c'=='joseph')try{__dev.eq('cloth','coat')}catch(e){};0" sim:6 "H(.35,3.3,1.5,.9)" shot "H(.45,1.15,1.65,1.5)" shot "H(2.7,3.4,1.6,.9)" shot & done; wait
python3 - <<'P'
from PIL import Image
L=['joseph','moses','joshua','elijah','daniel'];o=Image.new('RGB',(5*390,3*480))
for i,c in enumerate(L):
  for k in range(3): o.paste(Image.open(f'/tmp/hh_{c}{k}.png').convert('RGB').resize((390,480)),(i*390,k*480))
o.save('/tmp/heroes.jpg',quality=88)
P
