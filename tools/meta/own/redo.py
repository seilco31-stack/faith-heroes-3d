# redo.py 묶음번호 jobs파일 기준: 비율이 낮은 줄을 두 번 더 녹음할 b<N>.jsonl
import json,re,difflib,sys,gb
N,F,TH=sys.argv[1],sys.argv[2],float(sys.argv[3]); J=json.load(open(F)); A=json.load(open('asr.json')); n=lambda s:re.sub(r'[^가-힣0-9a-z]','',s.lower())
R=[]
for j in J:
    if j['k'] not in A or difflib.SequenceMatcher(None,n(j['say']),n(A[j['k']][0])).ratio()<TH:
        for x in ('_r','_r2') if j['k'] in A else ('',): R.append((j['k']+x,j['say'],j['voice'],j['style']+(' 발음은 첫 글자부터 또렷하게.' if x else '')))
open('b%s.jsonl'%N,'w').write('\n'.join(json.dumps({'key':k,'request':gb.req(t,v,s)},ensure_ascii=False) for k,t,v,s in R))
r=gb.create('gemini-3.8-flash-tts',gb.upload('b%s.jsonl'%N,'own3d'+N),'own3d'+N); open('batch%s.txt'%N,'w').write(r['name']); print(len(R),r['name'])
