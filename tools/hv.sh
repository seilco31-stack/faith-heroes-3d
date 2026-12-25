cd ~/g3d
V='[[300,560,[0.5,1.05,4.6],[0,0.88,0],24],[300,560,[-2.8,1.2,-3.4],[0,0.88,0],24],[420,560,[0.3,1.66,1.2],[0,1.56,0],26]]'
for k in "$@"; do while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .3; done; T=/tmp/hv_$k node v3.js "$V" env/glb/h_$k.glb & done; wait
python3 - "$@" <<'P'
import sys;from PIL import Image
I=[Image.open(f'/tmp/hv_{k}.jpg') for k in sys.argv[1:]];w,h=I[0].size;n=(len(I)+1)//2;o=Image.new('RGB',(w*2,h*n))
for r,im in enumerate(I): o.paste(im,(r%2*w,r//2*h))
o.save('/tmp/hv.jpg',quality=88)
P
