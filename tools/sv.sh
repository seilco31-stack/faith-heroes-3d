# sv.sh 태그 인물 땅 "x,z,높이,보는x,보는z,보는높이" …: 땅 좌표로 카메라를 놓고 찍는다 → /tmp/sv_태그_인물_땅_0.png
cd ~/g3d; T=$1; H=$2; A=$3; shift 3; S=(); for c in "$@"; do S+=("(()=>{const D=__dev,A=(D.areas()||{})['$A']||[0,0],c=[$c];D.cam([A[0]+c[0],c[2],A[1]+c[1],A[0]+c[3],c[5],A[1]+c[4]]);return 1})()" sim:2 shot); done
CHAR=$H NOVO=1 timeout 115 node g3.js /tmp/sv_${T}_${H}_${A}_ "${Q:-?new}" ${W:-1000} ${HH:-560} "(()=>{if(__dev.cine())__dev.CINE.stop();if('$A'!=='village')__dev.warp('$A');return 1})()" sim:20 hud "${S[@]}" 2>&1 | grep "^E\|WARN\|rror" | head -3; true
