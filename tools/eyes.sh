cd ~/g3d
sed 's/^python3 - .*//' spots.sh >/dev/null
s(){ c=$1; shift; n=$1; shift; CHAR=$c timeout 100 node ${G:-g3.js} /tmp/sq_$n '?new' 640 420 hud "window.O=(id,a,b)=>{const A=__dev.areas()[id];__dev.cam([A[0]+a[0],a[1],A[1]+a[2],A[0]+b[0],b[1],A[1]+b[2]])};0" "$@" | grep -iv "^ms\|^0$\|^null\|true"; }
s moses a "__dev.warp('redsea')" sim:6 "O('redsea',[1.5,2.4,1],[0,1.4,-20])" "__dev.campf('sea',1)" sim:20 shot "O('redsea',[0,1.2,-10],[-1,1.2,-30])" shot &
s daniel b "__dev.warp('den')" sim:6 "O('den',[0,2.2,5.0],[0,.8,-3])" shot "(()=>{const w=__dev.W(),l=__dev.bst().list.filter(b=>b.B&&b.g).map(b=>[Math.hypot(b.g.matrixWorld.elements[12]-w.P.x,b.g.matrixWorld.elements[14]-w.P.z),b]).sort((a,b)=>a[0]-b[0])[0][1],p={x:l.g.matrixWorld.elements[12],z:l.g.matrixWorld.elements[14]},r=Math.atan2(l.g.matrixWorld.elements[8],l.g.matrixWorld.elements[10]);__dev.cam([p.x+Math.sin(r+.5)*2.4,1.3,p.z+Math.cos(r+.5)*2.4,p.x,.75,p.z])})()" shot &
s elijah c "__dev.warp('carmel')" sim:3 "__dev.campf('altar',1);__dev.campf('fire',1)" sim:16 "O('carmel',[2.4,1.7,-4],[0,1.1,-8])" shot "O('carmel',[5,2,10],[-10,2,-20])" shot & wait
python3 - <<'P'
from PIL import Image
import os
o=Image.new('RGB',(3*640,2*420))
for i,c in enumerate('abc'):
  for k in range(2):
    f=f'/tmp/sq_{c}{k}.png'
    if os.path.exists(f): o.paste(Image.open(f).convert('RGB').resize((640,420)),(i*640,k*420))
o.save('/tmp/eyes.jpg',quality=88)
P
