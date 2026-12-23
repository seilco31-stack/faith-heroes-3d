cd ~/g3d # 오가는 사람: 60초를 돌려 이동 거리와 물·벽 빠짐을 본다
for q in joseph:hebron moses:redsea joshua:jericho elijah:carmel daniel:babylon joseph:estate moses:midian joshua:shittim elijah:cherith elijah:zarephath; do c=${q%:*}; a=${q#*:}; while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .2; done
CHAR=$c timeout 100 node g3.js /tmp/wk_$a '?new' 640 420 hud "__dev.warp('$a')" sim:3 "window.w0=__dev.walkers().filter(w=>w.id==='$a');window.p0=w0.map(w=>[w.r.x,w.r.z,0]);0" $(for i in 1 2 3 4 5 6; do echo "sim:120"; echo "w0.forEach((w,i)=>{p0[i][2]+=Math.hypot(w.r.x-p0[i][0],w.r.z-p0[i][1]);p0[i][0]=w.r.x;p0[i][1]=w.r.z})&&0"; done) "'$a '+w0.map((w,i)=>w.r.name+' '+p0[i][2].toFixed(0)+'m y'+w.r.g.position.y.toFixed(1))" "(()=>{const w=w0.sort((a,b)=>b.v-a.v)[1]||w0[0],r=w.r,f=r.face+.6;__dev.cam([r.x+Math.sin(f)*3,1.5+r.g.position.y,r.z+Math.cos(f)*3,r.x,1+r.g.position.y,r.z])})()" sim:2 shot | grep "m y\|^E\|^C" & done; wait
python3 - <<'P'
from PIL import Image
import glob
L=sorted(glob.glob('/tmp/wk_*.png'));o=Image.new('RGB',(5*384,2*252))
for i,f in enumerate(L[:10]): o.paste(Image.open(f).convert('RGB').resize((384,252)),(i%5*384,i//5*252))
o.save('/tmp/wk.jpg',quality=88)
P
