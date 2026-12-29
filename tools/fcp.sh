cd ~/g3d # fcp.sh 출력 이름… : 고친 컷(/tmp/fq_이름)을 이야기 진행 중에 찍어 한 장으로
O=$1; shift; [ $O = - ] && NOSHEET=1
run(){ local c=$1 s=play.js; [ $c = david ] && s=playd.js; local w=$(python3 -c "
import json;d={}
for l in open('/tmp/fq_$c'):
    a,b=l.split()
    for x in b.split(','): d[a+':'+x.split('.')[0]]=1
print(json.dumps(d))"); CHAR=$c timeout 240 node g3.js /tmp/fp_$c '?new' 640 360 "window.__want=$w,1" "$(cat facechk.js)" "$(cat $s)" "'PIC'+JSON.stringify(__pics)" "JSON.stringify(__face)" "'FIX'+JSON.stringify(Object.fromEntries(Object.entries(__fix).filter(e=>e[1].cam||e[1].none)))" >/tmp/fc_$c.txt 2>&1; }
for c in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; run $c & done; wait
[ -n "$NOSHEET" ] && exit; python3 - $O "$@" <<'P'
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
P
