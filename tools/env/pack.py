from PIL import Image,ImageFilter;import numpy as np
W=np.zeros((1024,2048,4),np.uint8)
def dil(a):
    rgb=Image.fromarray(a[...,:3]);m=Image.fromarray(((a[...,3]>90)*255).astype(np.uint8));base=Image.composite(rgb,Image.new('RGB',rgb.size),m)
    out=np.array(rgb).astype(float);done=a[...,3]>90
    for r in (2,5,12,40,120):
        w=np.array(m.filter(ImageFilter.BoxBlur(r))).astype(float);c=np.array(base.filter(ImageFilter.BoxBlur(r))).astype(float)
        ok=(w>2)&~done;out[ok]=np.clip(c[ok]/(w[ok][:,None]/255),0,255);done|=ok
    return out.astype(np.uint8)
for i in range(8):
    a=np.array(Image.open(f'/tmp/card{i}.png').convert('RGBA'));al=a[...,3]
    if i<5: al=np.clip(al.astype(int)*1.6,0,255).astype(np.uint8)
    a[...,:3]=dil(a);a[...,3]=al;a[:3,:,3]=0;a[:,:3,3]=0;a[:,-3:,3]=0
    W[(i//4)*512:(i//4)*512+512,(i%4)*512:(i%4)*512+512]=a
im=Image.fromarray(W);im.save('cards.webp',quality=82,alpha_quality=80,exact=True)
b=Image.new('RGBA',im.size,(140,120,90,255));b.alpha_composite(im);b.convert('RGB').save('/tmp/cards.jpg')
