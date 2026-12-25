# 대본 보기: python3 ln.py 인물 [장]  -> "장:번호 누가| 말"
import json,sys
D=json.load(open('/mnt/project-files/faith-heroes-2d/voice_tools/typecast/script.json')); h=sys.argv[1]
for n,c in enumerate(D['H'][h]['chapters'],1):
    print('##',n,D['C'][str(c)]['title'])
    for i,(w,t) in enumerate(D['lines'][str(c)]): print('%d:%d %s|%s'%(n,i,w,t))
