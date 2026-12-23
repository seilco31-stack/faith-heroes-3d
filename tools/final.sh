cd ~/g3d # 보여 줄 장면 6장(시험판 파일로)
f(){ c=$1; a=$2; pre=$3; px=$4; pz=$5; face=$6; cam=$7; CHAR=$c timeout 115 node gr.js /tmp/fin_$c '?new' 1280 760 hud "__dev.warp('$a')" "$pre" sim:3 "window.A=__dev.areas()['$a'];(()=>{const P=__dev.W().P;P.x=A[0]+$px;P.z=A[1]+$pz;P.face=$face})()" sim:3 "(()=>{const c=[$cam];__dev.cam([A[0]+c[0],c[1],A[1]+c[2],A[0]+c[3],c[4],A[1]+c[5]])})()" sim:2 shot 2>&1 | grep "^E\|rror"; }
case $1 in
1) f moses redsea "__dev.campf('sea',1)" 0 -9 0.35 "-1.7,1.7,-4.6,.6,1.7,-14" & f joseph estate 0 1.2 -4 0.25 "3.6,1.5,.8,-1.4,1.9,-9" & f joshua jericho 0 -4 24 0.5 "-1.2,1.6,28.4,-1,2.1,10" & wait;;
2) f elijah carmel "__dev.campf('altar',1);__dev.campf('fire',1)" 2.6 -4.6 -2.6 "4.6,1.6,-.6,-1,1.5,-9" & f daniel babylon 0 1.6 -10 0.4 "3.4,1.6,-5.4,-.6,3.2,-20" & f david village 0 0 0 0 "0,1,0,0,1,1" & wait;; esac
