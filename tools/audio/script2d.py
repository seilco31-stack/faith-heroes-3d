"""2D 새 녹음 목록(jobs.json)에서 옛 여섯 인물의 대본을 뽑아 match.py 가 읽는 꼴로 만든다: python3 script2d.py jobs.json out.json"""
import json,sys
J=json.load(open(sys.argv[1])); H={h:{'chapters':[]} for h in ['david','joseph','moses','joshua','elijah','daniel']}; L={}
for j in J:
    if j['pack'] in H and isinstance(j['i'],int):
        c=str(j['ch']); 
        if c not in H[j['pack']]['chapters']: H[j['pack']]['chapters'].append(c)
        L.setdefault(c,[]).append([j['who'],j['text']])
json.dump({'H':H,'lines':L},open(sys.argv[2],'w'),ensure_ascii=False)
