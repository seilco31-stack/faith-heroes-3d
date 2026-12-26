cd ~/g3d/env # 얼굴을 바꾼 뒤 게임용 파일로 모두 묶기 (다윗은 줄이지 않고 그대로)
ls glb/h_*.glb | sed 's/.*h_//;s/.glb//' > /tmp/hh; split -n l/3 /tmp/hh /tmp/hh_; for f in /tmp/hh_a?; do python3 packh.py $(cat $f) & done; python3 packv.py & wait
python3 -c "
import base64
open('../game/models/david.js','w').write('window.DAVID_GLB=\"'+base64.b64encode(open('../game/models/david.glb','rb').read()).decode()+'\";')"
