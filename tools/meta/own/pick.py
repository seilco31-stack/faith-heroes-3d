import json,re,difflib,os,shutil
A=json.load(open('asr.json')); n=lambda s:re.sub(r'[^가-힣0-9a-z]','',s.lower()); r=lambda j,k:difflib.SequenceMatcher(None,n(j['say']),n(A[k][0])).ratio()
J=json.load(open('jobs.json'))+json.load(open('jobs2.json')); bad=[]; al=0
for j in J:
    b=j['k']; ln=len(n(j['say']))
    for x in ('_r','_r2','_r3','_r4'):
        k=j['k']+x
        if k in A and r(j,k)>r(j,b)+.03 and A[k][1]<max(3,ln*.42): b=k
    if b!=j['k']: al+=1
    j['take']=b; q=r(j,b)
    if q<.8: bad.append((round(q,2),j['k'],j['who'],j['say'][:60],A[b][0],A[b][1]))
os.makedirs('pack',exist_ok=True); json.dump(J,open('pack/jobs.json','w'),ensure_ascii=False,indent=0)
if not os.path.lexists('pack/takes'): os.symlink('../takes','pack/takes')
print(len(J),'바꿈',al,'의심',len(bad)); [print(*x) for x in sorted(bad)]
