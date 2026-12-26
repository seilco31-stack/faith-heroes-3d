cd ~/g3d # 주민 가까이: 한 땅에서 가까운 순서로 여섯 명
i=0; for q in moses:redsea joshua:jericho elijah:carmel daniel:babylon; do c=${q%:*}; a=${q#*:}; while [ $(jobs -r | wc -l) -ge 3 ]; do sleep .2; done
CHAR=$c timeout 100 node ${G:-g3.js} /tmp/np_$c '?new' 480 560 hud "(()=>{let g=0;while(__dev.cine()&&g++<40){__dev.CINE.stop();sim(5)}})()" "__dev.warp('$a')" sim:8 "window.N=k=>{const w=__dev.W();const L=__dev.figs().filter(f=>f.g.visible&&f.g.parent&&f!==w.P&&Math.hypot(f.g.position.x-w.P.x,f.g.position.z-w.P.z)>1).sort((a,b)=>Math.hypot(a.g.position.x-w.P.x,a.g.position.z-w.P.z)-Math.hypot(b.g.position.x-w.P.x,b.g.position.z-w.P.z));const f=L[k],p=f.g.position,r=f.g.rotation.y+.5;__dev.cam([p.x+Math.sin(r)*2.7,1.45,p.z+Math.cos(r)*2.7,p.x,.95,p.z]);return f.o&&f.o.name||''}" "N(0)" sim:14 shot "N(2)" sim:14 shot "N(4)" sim:14 shot "N(6)" sim:14 shot & done; wait
python3 - <<'P'
from PIL import Image
L=['moses','joshua','elijah','daniel'];o=Image.new('RGB',(8*240,2*560//2*2))
o=Image.new('RGB',(8*245,2*286))
for i,c in enumerate(L):
  for k in range(4): o.paste(Image.open(f'/tmp/np_{c}{k}.png').convert('RGB').resize((245,286)),((i%2*4+k)*245,i//2*286))
o.save('/tmp/npcs.jpg',quality=90)
P
