# bash shots.sh tag "x,y,z,lx,ly,lz" ... : 여러 장면을 나눠 동시에 찍고 한 장으로
tag=$1; shift; i=0; for v in "$@"; do timeout 115 node g2.js /tmp/s_${tag}_$i "$Q" ${W:-1100} ${H:-620} hud "$PRE" "window.__dev.cam([$v])" sim:3 shot 2>&1 | grep -v "^ms" & i=$((i+1)); [ $((i%3)) = 0 ] && wait; done; wait
python3 - $tag $i <<'P'
import sys;from PIL import Image
t,n=sys.argv[1],int(sys.argv[2]);I=[Image.open(f'/tmp/s_{t}_{i}0.png').convert('RGB') for i in range(n)];w,h=I[0].size;c=2 if n>1 else 1
o=Image.new('RGB',(w*c,h*-(-n//c)));[o.paste(im,(i%c*w,i//c*h)) for i,im in enumerate(I)];o.save(f'/tmp/s_{t}.jpg',quality=88)
P
