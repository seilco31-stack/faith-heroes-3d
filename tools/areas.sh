cd ~/g3d
# areas.sh prefix  -> composites /tmp/$1.jpg
a(){ c=$1; shift; s=(); for id in "$@"; do s+=("__dev.warp('$id')" sim:6 "V('$id',0)" sim:1 shot "V('$id',1)" sim:1 shot); done
CHAR=$c timeout 118 node ${G:-g3.js} /tmp/w_$c '?new' 760 480 hud "window.V=(id,k)=>{const A=__dev.areas()[id],x=A[0],z=A[1],r=A[2],s=A[4]||[0,3];if(A[3]){__dev.cam(k?[x-r*.8,2.6,z-r*.6,x+1,1,z+1]:[x,2.6,z+r*.85,x,1,z-2])}else if(k){__dev.cam([x+s[0]+7,2.6,z+s[1]+6,x+s[0]-6,1.2,z+s[1]-9])}else __dev.cam([x,r*.42,z+r*.95,x,0,z-r*.15])};0" "${s[@]}" 2>&1 | grep -v "^ms\|^0$\|true"; }
a joseph hebron estate court & a moses midian redsea court & a joshua shittim jericho & wait
a elijah cherith carmel & a daniel babylon dhouse den & wait
python3 - $1 <<'P'
import sys
from PIL import Image
L=[('joseph',i) for i in range(6)]+[('moses',i) for i in range(4)]+[('joshua',i) for i in range(4)]+[('elijah',i) for i in range(4)]+[('daniel',i) for i in range(6)]
o=Image.new('RGB',(4*480,6*303))
for k,(c,i) in enumerate(L):
  try:o.paste(Image.open(f'/tmp/w_{c}{i}.png').convert('RGB').resize((480,303)),(k%4*480,k//4*303))
  except Exception as e: print(e)
o.save(f'/tmp/{sys.argv[1]}.jpg',quality=88)
P
