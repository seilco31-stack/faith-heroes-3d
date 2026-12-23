import sys
from PIL import Image
o,c=sys.argv[1],int(sys.argv[2]);L=[Image.open(f).convert('RGB') for f in sys.argv[3:]];w=1920//c;h=w*L[0].height//L[0].width
W=Image.new('RGB',(w*c,h*(-(-len(L)//c))))
for i,m in enumerate(L): W.paste(m.resize((w,h)),(i%c*w,i//c*h))
W.save(o,quality=88)
