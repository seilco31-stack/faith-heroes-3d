V='[[380,700,[0,1.05,4.4],[0,0.88,0],26],[380,700,[-2.6,1.2,-3.4],[0,0.88,0],26],[560,700,[0.35,1.62,1.25],[0,1.52,0],26]]'
for k in "$@"; do T=/tmp/vc_$k HIDE='^hair$' node v3.js "$V" env/glb/v_$k.glb & T=/tmp/vu_$k HIDE='cover|cord' node v3.js "$V" env/glb/v_$k.glb & wait; done
python3 - "$@" <<'P'
import sys;from PIL import Image
I=[[Image.open(f'/tmp/v{c}_{k}.jpg') for c in 'cu'] for k in sys.argv[1:]];w,h=I[0][0].size;o=Image.new('RGB',(w*2,h*len(I)))
for r,q in enumerate(I):
  for c,im in enumerate(q): o.paste(im,(c*w,r*h))
o.save('/tmp/vv.jpg',quality=88)
P
