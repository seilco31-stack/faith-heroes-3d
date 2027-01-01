# gal.py 출력.jpg 소품[:각도:높이:거리] …  소품을 가까이 찍어 한 장으로 모은다
import subprocess,sys,json,base64,io,os
from PIL import Image,ImageDraw
out,ks=sys.argv[1],sys.argv[2:]; A=["sim:2"]
for k in ks:
    q=(k.split(':')+['null']*4)[:4]; A.append("__dev.gal('%s',%s)"%(q[0],','.join(x or 'null' for x in q[1:])))
r=subprocess.run(['node','g3.js','/tmp/gal','','480','360']+A,capture_output=True,text=True,timeout=200,env=dict(os.environ,CHAR=os.environ.get('CHAR','noah'),NOVO='1'))
im=[]; 
for l in r.stdout.split('\n'):
    if l.startswith('"data:'): im.append(Image.open(io.BytesIO(base64.b64decode(json.loads(l).split(',')[1]))).convert('RGB'))
    elif l.strip(): print(l[:300])
if r.stderr: print(r.stderr[:600])
n=5; W=Image.new('RGB',(480*n,360*((len(im)+n-1)//n)))
for i,x in enumerate(im): ImageDraw.Draw(x).text((8,6),ks[i],fill=(255,255,0)); W.paste(x,(i%n*480,i//n*360))
W.save(out,quality=88); print(len(im))
