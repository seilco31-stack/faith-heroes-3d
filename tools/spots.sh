cd ~/g3d # 이름난 곳 가까이
s(){ c=$1; shift; n=$1; shift; CHAR=$c timeout 100 node ${G:-g3.js} /tmp/sp_$n '?new' 640 420 hud "window.O=(id,a,b)=>{const A=__dev.areas()[id];__dev.cam([A[0]+a[0],a[1],A[1]+a[2],A[0]+b[0],b[1],A[1]+b[2]])};0" "$@" | grep -v "^ms\|^0$\|^null\|true"; }
s moses a "__dev.warp('redsea')" sim:6 "O('redsea',[8,3,6],[-4,4,30])" shot "O('redsea',[6,2.2,2],[-10,0,-30])" shot "__dev.W().qs;__dev.campf('sea',1)" sim:6 "O('redsea',[1.5,2.4,1],[0,1.4,-20])" shot &
s joshua b "__dev.warp('shittim')" sim:6 "O('shittim',[-2.5,2,14],[-11,1.4,8])" shot "O('shittim',[3.6,1.7,-4.4],[1.8,1,-7])" shot "O('shittim',[-6,1.6,-7],[8,0,-17])" shot &
s joseph c "__dev.warp('estate')" sim:6 "O('estate',[4,1.8,0],[-1,2.2,-12])" shot "(()=>{const q=__dev.W().RW;})()" "O('estate',[-3,2,4],[14,1,-14])" shot & wait
s elijah d "__dev.warp('carmel')" sim:3 "__dev.campf('altar',1);__dev.campf('fire',1)" sim:6 "O('carmel',[3,1.9,-3.6],[0,.9,-8])" shot "O('carmel',[-10,2,0],[-14,1,-4])" shot &
s daniel e "__dev.warp('babylon')" sim:6 "O('babylon',[3,1.8,-10],[-3,4.5,-26])" shot "O('babylon',[8,2,2],[18,3,-12])" shot "O('babylon',[8,1.7,14],[20,2,9])" shot "__dev.warp('den')" sim:6 "O('den',[0,2.2,5.6],[0,.8,-3])" shot & 
s joseph f "__dev.warp('prison')" sim:6 "O('prison',[-3.2,1.9,2.9],[1.5,1.1,-2])" shot "__dev.warp('hebron')" sim:4 "O('hebron',[-3,1.7,11],[-9,1.2,15.5])" shot & wait
python3 - <<'P'
from PIL import Image,os
P
python3 - <<'P'
from PIL import Image
import os
L=[f'/tmp/sp_{n}{k}.png' for n,m in(('a',3),('b',3),('c',2),('d',2),('e',4),('f',2)) for k in range(m)]
o=Image.new('RGB',(4*480,4*315))
for i,f in enumerate(L):
  if os.path.exists(f): o.paste(Image.open(f).convert('RGB').resize((480,315)),(i%4*480,i//4*315))
o.save('/tmp/spots.jpg',quality=88)
P
