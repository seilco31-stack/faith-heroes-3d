"""3D 대사 가운데 2D 성우 녹음을 쓸 수 있는 줄을 찾아 lines.json 을 만든다. (2D 대본 script.json 이 있는 곳에서만 실행)
쓰는 법: python3 match.py <2D script.json> <3D index.html(개발용)>   글자가 똑같은 줄(또는 이어진 문장 일부)만 짝이 된다."""
import json,re,sys,os
D=json.load(open(sys.argv[1])); html=open(sys.argv[2]).read()
def sents(t): return [x.strip() for x in re.findall(r'.+?(?:[.!?…]+["\']?(?=\s|$)|$)\s*',t)]
lit=set(x.replace("\\'","'") for x in re.findall(r"'((?:[^'\\\n]|\\.)*[가-힣](?:[^'\\\n]|\\.)*)'",html))
out=[]
for hero in ['david','joseph','moses','joshua','elijah','daniel']:
    seen=set()
    for ch in D['H'][hero]['chapters']:
        for who,text in D['lines'][str(ch)]:
            s=sents(text); n=len(s)
            for a in range(n):
                for b in range(a+1,n+1):
                    t=text if (a,b)==(0,n) else ' '.join(s[a:b])
                    if t in lit and t not in seen and len(t)>=5: seen.add(t); out.append({'hero':hero,'text':t,'who2':who,'text2':text,'part':[a,b,n]})
SG=os.path.join(os.path.dirname(os.path.abspath(__file__)),'saga_lines.json')
if os.path.exists(SG): out+=json.load(open(SG))      # 나머지 인물: env/saga 의 '@장:줄' 표시에서 build.py 가 만든다
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'lines.json'),'w'),ensure_ascii=False,indent=0)
print(len(out),'줄,',sum(len(x['text']) for x in out),'자')
