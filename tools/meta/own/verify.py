# 받은 녹음을 받아쓰기로 대조 → asr.json {키:[받아쓴 글, 길이초, f0, 폭, rms]}   python3 verify.py [동시 수]
import json,sys,os,base64,subprocess,time,re,concurrent.futures as cf;sys.path.insert(0,'/home/user/rec');import gb,meas
D='/root/rec3/';A=json.load(open(D+'asr.json')) if os.path.exists(D+'asr.json') else {}
todo=[f[:-5] for f in os.listdir(D+'takes') if f.endswith('.flac') and f[:-5] not in A]
def one(k):
    f=D+f'takes/{k}.flac';w=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','wav','-'],capture_output=True,check=True).stdout
    open(f'/tmp/v_{k}.wav','wb').write(w);ft=meas.feat(f'/tmp/v_{k}.wav');os.remove(f'/tmp/v_{k}.wav')
    m=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-b:a','32k','-f','mp3','-'],capture_output=True,check=True).stdout
    b={'contents':[{'parts':[{'inlineData':{'mimeType':'audio/mp3','data':base64.b64encode(m).decode()}},{'text':'이 한국어 음성을 들리는 그대로 한글로 받아쓰세요. 받아쓴 글만 한 줄로 출력하고 다른 말은 하지 마세요.'}]}],'generationConfig':{'temperature':0}}
    for t in range(6):
        try:
            r=gb.call('v1beta/models/gemini-3.5-flash-lite:generateContent',b,timeout=60);return k,[''.join(p.get('text','') for p in r['candidates'][0]['content'].get('parts',[])).strip()]+[round(x,2) for x in ft]
        except Exception as e:
            if '429' in str(e) or '50' in str(e)[:3]:time.sleep(8+4*t);continue
            return k,['!ERR '+str(e)[:80]]+[round(x,2) for x in ft]
    return k,None
t0=time.time();n=0
with cf.ThreadPoolExecutor(int(sys.argv[1]) if len(sys.argv)>1 else 8) as ex:
    for k,v in ex.map(one,todo):
        if v:A[k]=v;n+=1
        if n%100==0:json.dump(A,open(D+'asr.json','w'),ensure_ascii=False)
        if time.time()-t0>float(os.environ.get('MAXS',95)):break
json.dump(A,open(D+'asr.json','w'),ensure_ascii=False);print('받아씀',n,'남음',len(todo)-n,round(time.time()-t0))
