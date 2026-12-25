"""해설 목소리의 음높이와 빠르기가 줄마다 튀는 것을 잔잔하게 맞춘다(lines.json 의 adj).
쓰는 법: python3 even.py <2D 폴더>      adj 없이 잘라 낸 소리를 재므로 먼저 adj 를 지우고 sync.py 를 임시 폴더에 돌린다. praat-parselmouth 필요."""
import json,os,sys,subprocess,tempfile,math,statistics as st
import numpy as np, parselmouth
H=os.path.dirname(os.path.abspath(__file__)); P=H+'/lines.json'; L=json.load(open(P))
for e in L: e.pop('adj',None)
json.dump(L,open(P,'w'),ensure_ascii=False,indent=0)
import re
def fnv(s):
    x=0x811c9dc5; b=s.encode('utf-16-le')
    for i in range(0,len(b),2): x^=b[i]|b[i+1]<<8; x=x*0x01000193&0xffffffff
    return '%08x'%x
html=open(sys.argv[1]+'/index.html').read(); V=json.JSONDecoder().raw_decode(html,html.index('const VMAN=')+11)[0]['lines']
with tempfile.TemporaryDirectory() as T:
    subprocess.run([sys.executable,H+'/sync.py',sys.argv[1],T],check=True); R=[]
    for e in L:
        f='%s/audio/voice/%s_%s.mp3'%(T,e['hero'],fnv(e['text']))
        if e['who2'] or not os.path.exists(f): continue
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','24000','-'],capture_output=True).stdout,np.float32).astype(float)
        p=parselmouth.Sound(a,24000).to_pitch(.01,80,400).selected_array['frequency']; voiced=np.abs(a)>.01; n=len(re.findall('[가-힣]',e['text']))
        q=e['text'].count(',')+len(re.findall(r'[.!?] ',e['text'])); R.append((e,float(np.median(p[p>0])),n/(len(a)/24000-.35*q)))
m,v=156.0,5.3      # 기준은 고정(인물이 늘어도 예전 줄의 소리가 바뀌지 않게). 지금 값은 아래에 찍는다
print('가운데 %.0fHz %.2f자/초'%(st.median(r[1] for r in R),st.median(r[2] for r in R))); print('해설 %d줄, 가운데 높이 %.0fHz, 빠르기 %.1f자/초'%(len(R),m,v))
for e,f,s in R:
    d=12*math.log2(m/f)*.75; d=max(-2,min(2,d)); t=max(.92,min(1.09,(v/s)**.6)); e['adj']=[round(2**(d/12),4),round(t,4),V[fnv(e['who2']+'\u0001'+e['text2'])][2]]
json.dump(L,open(P,'w'),ensure_ascii=False,indent=0)
