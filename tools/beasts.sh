cd ~/g3d
# 짐승 가까이: 다니엘 굴의 사자, 미디안의 낙타·염소·닭
CHAR=daniel timeout 100 node ${G:-g3.js} /tmp/b_l '?new' 800 520 hud "__dev.warp('den')" sim:12 "window.L=__dev.bst().make('lion');0" "(()=>{const w=__dev.areas().den,x=w[0],z=w[1];const g=L.g;g.position.set(x,0,z+1.2);g.rotation.y=.9;let s=window.scene0||0;const e=__dev.sc();e.add(g);for(let i=0;i<40;i++)L.pose(.033,1.3);__dev.cam([x+2.6,1.5,z+3.6,x,.8,z+1.2])})()" shot "(()=>{const w=__dev.areas().den,x=w[0],z=w[1];for(let i=0;i<14;i++)L.pose(.033,1.3);__dev.cam([x-2.4,1.0,z+3.2,x,.85,z+1.2])})()" shot "(()=>{for(let i=0;i<60;i++)L.pose(.033,6.4)})()" shot "(()=>{for(let i=0;i<120;i++)L.pose(.033,0,'lie')})()" shot &
CHAR=moses timeout 100 node ${G:-g3.js} /tmp/b_m '?new' 800 520 hud "__dev.warp('midian')" sim:12 "window.K=(k,n,sp,a,cx)=>{const e=__dev.sc(),A=__dev.areas().midian,x=A[0]+3,z=A[1]+1;if(window.L)e.remove(L.g);window.L=__dev.bst().make(k);L.g.position.set(x,0,z);L.g.rotation.y=.9;e.add(L.g);for(let i=0;i<n;i++)L.pose(.033,sp,a);__dev.cam([x+cx[0],cx[1],z+cx[2],x,cx[3],z])};0" "K('camel',50,1.4,null,[3.6,1.9,4.6,1.2])" shot "K('camel',120,0,'lie',[-3.6,1.6,4.2,.8])" shot "K('goat',46,.9,null,[1.1,.8,1.6,.55])" shot "K('goat',90,0,'eat',[-1.1,.8,1.6,.45])" shot "K('hen',30,.3,null,[.5,.45,.7,.2])" shot "K('bird',30,0,null,[.35,.3,.5,.12])" shot & wait
python3 - <<'P'
from PIL import Image
o=Image.new('RGB',(4*480,3*312))
for i,f in enumerate([f'/tmp/b_l{k}.png' for k in range(4)]+[f'/tmp/b_m{k}.png' for k in range(6)]): o.paste(Image.open(f).convert('RGB').resize((480,312)),(i%4*480,i//4*312))
o.save('/tmp/beasts.jpg',quality=88)
P
