cd ~/g3d # 얼굴 가까이: faces.sh 출력.jpg [인물…]  (정면과 반옆)
O=$1; shift; V='[[330,400,[0.0,1.62,0.95],[0,1.575,0],22],[330,400,[0.62,1.62,0.72],[0,1.575,0],22]]'
f(){ G=env/glb/h_$1.glb; [ $1 = david ] && G=game/models/david.glb; [ -f env/glb/$1.glb ] && G=env/glb/$1.glb; T=/tmp/fc_$1 HIDE=$( [[ $1 =~ ruth|mary|esther|deborah|hannah|v_ ]] && echo '^hair$' || echo '^$') timeout 60 node v3.js "$V" $G; }
for k in "$@"; do while [ $(jobs -r | wc -l) -ge 4 ]; do sleep .2; done; f $k & done; wait
python3 - $O "$@" <<'P'
import sys;from PIL import Image,ImageDraw
K=sys.argv[2:];n=min(5,len(K));o=Image.new('RGB',(660*n,400*((len(K)+n-1)//n)))
for i,k in enumerate(K):
    o.paste(Image.open(f'/tmp/fc_{k}.jpg'),(i%n*660,i//n*400)); ImageDraw.Draw(o).text((i%n*660+6,i//n*400+4),k,fill=(255,0,0))
if o.width>2000: o=o.resize((2000,o.height*2000//o.width))
o.save(sys.argv[1],quality=90)
P
