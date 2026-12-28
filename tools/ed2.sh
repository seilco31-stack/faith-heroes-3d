# ed.sh 이름… : 꾸미기 화면 얼굴만 크게 → /tmp/s2.jpg (C=칸). JS= 바꿀 값
cd ~/g3d; a=("sim:4" "__dev.MT.open('face');0"); for h in "$@"; do a+=("[...document.querySelectorAll('.sk-heroes button')].find(b=>b.querySelector('img').src.includes('h_$h.')).click();${JS:-0}" "wait:${T:-1300}" "sim:3" "draw();(()=>{const c=document.querySelector('.sk-cv');(window.__s=window.__s||[]).push(c.toDataURL('image/png'))})()"); done; rm -f /tmp/e2_*.png
a+=("Promise.all(__s.map(s=>fetch(s).then(r=>r.blob()))).then(()=>__s.join('|'))"); node meta/lb2.js /tmp/e2 isaac 1100 720 "${a[@]}" > /tmp/e2.txt 2>&1; python3 - "$@" <<'P'
import sys,base64,re; t=open('/tmp/e2.txt').read(); print(re.sub(r'"data:.*','',t)[:600]); L=re.findall(r'base64,([A-Za-z0-9+/=]+)',t)
for n,b in zip(sys.argv[1:],L): open(f'/tmp/e2_{n}.png','wb').write(base64.b64decode(b))
P
python3 sheet.py /tmp/s2.jpg ${C:-4} $(for h in "$@"; do echo /tmp/e2_$h.png; done)
