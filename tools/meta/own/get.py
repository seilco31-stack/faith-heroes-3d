import gb,json,base64,subprocess
s=gb.status(open('batch.txt').read().strip()); f=s['response']['responsesFile']; r=gb.call('download/v1beta/%s:download?alt=media'%f,raw=True,timeout=600); ok=tok=0
for l in r:
    if not l.strip(): continue
    d=json.loads(l)
    try: p=d['response']['candidates'][0]['content']['parts'][0]; a=p.get('inlineData') or p['inline_data']; subprocess.run(['ffmpeg','-v','error','-y','-i','-','-c:a','flac','takes/%s.flac'%d['key']],input=base64.b64decode(a['data']),check=True); ok+=1; tok+=d['response'].get('usageMetadata',{}).get('candidatesTokenCount',0)
    except Exception as e: print(d.get('key'),str(d)[:200])
print('받음',ok,'토큰',tok)
