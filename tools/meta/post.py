"""tmp/art/*.png -> game/img/*.webp : 살짝 번지는 빛, 가장자리 어둡게, 색을 따뜻하게. 쓰는 법: python3 meta/post.py [이름 앞부분…]"""
import sys,glob,os
from PIL import Image,ImageFilter,ImageChops,ImageEnhance
R=os.path.dirname(os.path.abspath(__file__))+'/..'; OUT=R+'/game/img/'; os.makedirs(OUT,exist_ok=True)
SZ={'r':(320,320,80),'h':(320,320,80),'s':(248,278,78),'v':(640,360,76),'g':(480,270,76),'a':(180,180,78),'b':(480,270,76)}; V={}
def vig(w,h):
    if (w,h) not in V:
        m=Image.radial_gradient('L').resize((w,h),Image.BICUBIC); V[w,h]=Image.merge('RGB',[m.point(lambda p:255-int(max(0,p-105)*.62))]*3)
    return V[w,h]
n=0
for f in sorted(glob.glob(R+'/tmp/art/*.png')):
    b=os.path.basename(f)[:-4]
    if sys.argv[1:] and not any(b.startswith(a) for a in sys.argv[1:]): continue
    k=b[0]; w,h,q=SZ[k]; im=Image.open(f).convert('RGB').resize((w,h),Image.LANCZOS)
    if k in 'vgb':
        s=im.resize((w//4,h//4)).point(lambda p:max(0,p-150)*2).filter(ImageFilter.GaussianBlur(6)).resize((w,h),Image.BICUBIC); im=ImageChops.screen(im,s.point(lambda p:int(p*.35)))
    if k!='a': im=ImageChops.multiply(im,vig(w,h))
    im=ImageEnhance.Color(ImageEnhance.Contrast(im).enhance(1.06)).enhance(1.05); im.save(OUT+b+'.webp',quality=q,method=6); n+=1
print(n,'장', sum(os.path.getsize(x) for x in glob.glob(OUT+'*.webp'))//1024,'KB')
