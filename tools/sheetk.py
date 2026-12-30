# sheetk.py 출력 이름… : fcp 결과 사진을 여섯 칸씩 모은다
import json,sys,base64,io
from PIL import Image,ImageDraw
I=[]
for h in sys.argv[2:]:
    l=[l for l in open('/tmp/fc_%s.txt'%h) if l.startswith('"PIC')]
    if not l: print(h,'없음'); continue
    for k,v in json.loads(json.loads(l[-1])[3:]).items():
        im=Image.open(io.BytesIO(base64.b64decode(v.split(',')[1]))).convert('RGB').resize((384,216)); ImageDraw.Draw(im).text((4,4),h+' '+k,fill=(255,255,0)); I.append(im)
n=5; S=Image.new('RGB',(384*n,216*((len(I)+n-1)//n)))
for i,im in enumerate(I): S.paste(im,(384*(i%n),216*(i//n)))
S.save('/tmp/%s.jpg'%sys.argv[1]); print(len(I),'장')
