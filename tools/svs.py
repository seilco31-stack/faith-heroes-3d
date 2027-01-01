# svs.py 태그 [태그2]: 한 장 또는 전후 비교로 모은다 → /tmp/sv_<태그>.jpg
from PIL import Image;import glob,sys
T=sys.argv[1:];F=sorted(glob.glob('/tmp/sv_%s_*.png'%T[0]))
if len(T)>1: F=[x for f in F for x in (f,f.replace('sv_%s_'%T[0],'sv_%s_'%T[1]))]
n=(len(F)+1)//2;W=Image.new('RGB',(2000,560*n))
for i,f in enumerate(F): W.paste(Image.open(f).convert('RGB').resize((1000,560)),((i%2)*1000,i//2*560))
W.save('/tmp/sv_%s.jpg'%T[-1],quality=85)
