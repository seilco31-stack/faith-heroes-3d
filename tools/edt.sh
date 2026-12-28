# edt.sh 이름 'JS설정'… : 한 사람에게 값을 바꿔 가며 → /tmp/t_이름.jpg
cd ~/g3d; h=$1; shift; a=("sim:4" "__dev.MT.open('face');0" "[...document.querySelectorAll('.sk-heroes button')].find(b=>b.querySelector('img').src.includes('h_$h.')).click();0" "wait:3500" "sim:3")
for j in "$@"; do a+=("window.F=__dev.FACE;$j;__dev.MT.draw();0" "wait:900" "sim:2" "{const c=document.querySelector('.sk-cv');draw();(window.__s=window.__s||[]).push(c.toDataURL('image/png'));0}"); done; a+=("__s.join('|')"); node meta/lb.js /tmp/t_$h isaac 1100 720 "${a[@]}" > /tmp/t_$h.txt 2>&1
python3 - $h <<'P'
import sys,base64,re; h=sys.argv[1]; t=open(f'/tmp/t_{h}.txt').read(); print(re.sub(r'"data:.*','',t).replace('0\n','')[:500]); L=re.findall(r'base64,([A-Za-z0-9+/=]+)',t)
for i,b in enumerate(L): open(f'/tmp/t_{h}_{i}.png','wb').write(base64.b64decode(b))
P
python3 sheet.py /tmp/t_$h.jpg ${C:-6} $(ls /tmp/t_${h}_*.png | sort -V)
