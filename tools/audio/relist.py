"""2D 대본이 바뀐 뒤 lines.json 을 다시 만들면서, 아직 게임에 있는 글이 빠지지 않게 옛 줄을 이어 붙인다: python3 relist.py <옛 lines.json> <match.py 가 만든 뒤>"""
import json,sys
O=json.load(open(sys.argv[1])); N=json.load(open('lines.json')); H=open('../game/index.html').read().replace("\\'","'")
t={(e['hero'],e['text']) for e in N}
for e in O:
    if e['hero'] in ('david','joseph','moses','joshua','elijah','daniel') and (e['hero'],e['text']) not in t and "'"+e['text']+"'" in H: N.append(e); print('이어 붙임',e['hero'],e['text'][:40])
a={(e['hero'],e['text2'],tuple(e['part'])):e['adj'] for e in O if 'adj' in e}
for e in N:
    k=(e['hero'],e['text2'],tuple(e['part']))
    if k in a: e['adj']=a[k]
json.dump(N,open('lines.json','w'),ensure_ascii=False,indent=0); print(len(O),'->',len(N))
