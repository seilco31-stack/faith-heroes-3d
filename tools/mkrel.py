import shutil,os
p='game/index.html'; s=open(p).read()
if '몸짓 고르기' not in s:
    s=s.replace("<li><em>공격 버튼</em>적이 다가오면 나타남</li>'","<li><em>공격 버튼</em>적이 다가오면 나타남</li><li><em>몸짓 버튼</em>앉기 · 기도 · 춤 · 나귀 부르기</li>'").replace("<li><em>P / K</em>메뉴(저장) / 소리</li>'","<li><em>P / K</em>메뉴(저장) / 소리</li><li><em>Q</em>몸짓 고르기 (앉기 · 기도 · 춤 · 나귀 부르기)</li>'"); open(p,'w').write(s)
s=s.replace('<title>다윗의 길 — 베들레헴 모험 시범판</title>','<title>믿음의 길 — 3D 새 모습 시험판</title>\n<meta name="claude:search" content="성경 인물이 되어 자유롭게 걷고 대화하고 임무를 하는 웹 3D 오픈월드 게임의 시험판. 다윗, 요셉, 모세, 여호수아, 엘리야, 다니엘과 주민, 동물, 여섯 주인공의 땅을 실사풍으로 새로 만들었다.">')
for a,b in [("../npm/node_modules/three/build/three.min.js","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"),("../npm/node_modules/three/examples","https://cdn.jsdelivr.net/npm/three@0.128.0/examples")]: s=s.replace(a,b)
assert 'node_modules' not in s
open('rel/index.html','w').write(s)
for f in 'models nature people world vill david beast h_joseph h_moses h_joshua h_elijah h_daniel'.split(): shutil.copy(f'game/models/{f}.js','rel/models/')
open('rel/models/CREDITS.txt','w').write('''3D models by Quaternius (https://quaternius.com) - CC0 1.0: sheep, wolf, donkey, trees, rocks
Ground, stone, wood, cloth, sky, olive tree, rocks, plants, food, pottery, furniture: Poly Haven (https://polyhaven.com) - CC0 1.0, reduced for this game
David, Joseph, Moses, Joshua, Elijah, Daniel and townspeople: built from MakeHuman / MPFB data (CC0 1.0, makehumancommunity.org) as packed by humanforge (MIT code: github.com/abdulrehman043/humanforge); tunic base from humanforge (MIT, (c) 2026 humanforge contributors); belts, sandals, bag, curls, beards, head covers, cloaks made for this game
Lion, camel, goat, hen, birds, and the buildings, terrain and water of every land: made for this game
''')
shutil.rmtree('rel/audio',ignore_errors=True); shutil.copytree('game/audio','rel/audio')
open('rel/audio/CREDITS.txt','w').write("""Voices: recorded for the 2D game (Typecast voices), cut line by line by tools/audio/sync.py
Sound effects: made for the 2D game from CC0 recordings (github.com/Robj1925/free-sfx-library, and the CC0 clips of github.com/karolpiczak/ESC-50)
""")
# 시험판(아티팩트)용 묶음: relp/ = index.html + audio/audio.json + 인물별 pack_*.json
import json,base64,glob
shutil.rmtree('relp',ignore_errors=True); os.makedirs('relp/audio'); shutil.copy('rel/index.html','relp/'); shutil.copy('rel/audio/CREDITS.txt','relp/audio/')
P={}
for f in glob.glob('rel/audio/*/*.mp3'):
    n=os.path.basename(f)[:-4]; k,n=('sfx',n) if '/sfx/' in f else n.split('_'); P.setdefault(k,{})[n]=base64.b64encode(open(f,'rb').read()).decode()
for k,v in P.items(): json.dump(v,open(f'relp/audio/pack_{k}.json','w'),separators=(',',':'))
m=json.load(open('rel/audio/audio.json')); m['pack']=1; json.dump(m,open('relp/audio/audio.json','w'),separators=(',',':'))
