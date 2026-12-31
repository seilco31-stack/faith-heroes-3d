import json,re,collections
G='/mnt/project-files/faith-heroes-2d/voice_tools/gemini/'; J=json.load(open(G+'jobs.json')); A=json.load(open('/tmp/sil.json'))
P=collections.defaultdict(collections.Counter); W=collections.defaultdict(collections.Counter); ST={}
for j in J:
    P[(j['pack'],j['who'])][j['voice']]+=1; W[j['who']][j['voice']]+=1; ST.setdefault((j['pack'],j['who']),j['style'])
N='ko-kr-storyteller-1'
HN=dict(david='다윗',joseph='요셉',moses='모세',joshua='여호수아',elijah='엘리야',daniel='다니엘',adam='아담',noah='노아',abraham='아브라함',isaac='이삭',jacob='야곱',deborah='드보라',gideon='기드온',samson='삼손',ruth='룻',hannah='한나',samuel='사무엘',saul='사울',solomon='솔로몬',elisha='엘리사',jonah='요나',hezekiah='히스기야',jeremiah='예레미야',esther='에스더',nehemiah='느헤미야',baptist='세례 요한',mary='마리아',jesus='예수',peter='베드로',paul='바울')
AL={'환관장 아스부나스':'환관장','시기하는 총리':'총리와 고관','친위대장 보디발':'보디발','아버지 야곱':'야곱','애굽 왕 바로':'바로','장인 이드로':'이드로','형 아론':'아론','백성의 장로':'장로','사르밧의 과부':'사르밧 과부','아합 왕':'아합','예수님':'예수','아하수에로 왕':'아하수에로','학자 에스라':'에스라','백부장 율리오':'율리오'}
def find(h,w):
    for x in (w,AL.get(w)):
        if x and (h,x) in P: return P[(h,x)].most_common(1)[0][0],ST[(h,x)],1
    for x in (w,AL.get(w)):
        if x and x in W: return W[x].most_common(1)[0][0],next(s for (p,q),s in ST.items() if q==x),2
    return None
if __name__=='__main__':
    print({h:(find(h,HN[h]) or ['?'])[0] for h in HN})
    miss=collections.OrderedDict(); two={}
    for h,L in A.items():
        for w,t,s in L:
            if s=='intro': continue
            f=find(h,w)
            if not f: miss.setdefault((h,w),t)
            elif f[2]==2: two[(h,w)]=f[0]
    print('다른 묶음',two); print('없음',len(miss)); [print(k,v) for k,v in miss.items()]
    V={v['id']:(v['gender'],v['pitch'],re.sub(r' from .*?\. Speaks',' |',v['description'])[:110]) for v in json.load(open(G+'voices.json'))}; [print(k,v,sum(1 for j in J if j['voice']==k)) for k,v in V.items() if k.startswith('ko')]
    print(collections.Counter(type(j['i']).__name__ for j in J)); print(ST[('hannah','한나')])
