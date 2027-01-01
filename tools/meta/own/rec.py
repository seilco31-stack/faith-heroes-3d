import json,sys,base64,subprocess,time,os
sys.path.insert(0,'/root/rec3'); import gb
T=0
import sys as _s
for j in [q for q in json.load(open("/root/rec5/jobs.json")) if q["k"] in _s.argv[1:]]:
    o='/root/rec5/takes/%s.flac'%j['k']
    if os.path.exists(o): continue
    for t in range(4):
        try:
            r=gb.call('v1beta/models/gemini-3.8-flash-tts:generateContent',gb.req(j['say'],j['voice'],j['style']),timeout=90); p=r['candidates'][0]['content']['parts'][0]; a=p.get('inlineData') or p['inline_data']
            subprocess.run(['ffmpeg','-v','error','-y','-i','-','-c:a','flac',o],input=base64.b64decode(a['data']),check=True); T+=r.get('usageMetadata',{}).get('candidatesTokenCount',0); break
        except Exception as e: print(j['k'],str(e)[:200]); time.sleep(8)
    time.sleep(3)
print('토큰',T)
