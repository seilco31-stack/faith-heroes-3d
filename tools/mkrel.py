import shutil,os
p='game/index.html'; s=open(p).read()
if '몸짓 고르기' not in s:
    s=s.replace("<li><em>공격 버튼</em>적이 다가오면 나타남</li>'","<li><em>공격 버튼</em>적이 다가오면 나타남</li><li><em>몸짓 버튼</em>앉기 · 기도 · 춤 · 나귀 부르기</li>'").replace("<li><em>P / K</em>메뉴(저장) / 소리</li>'","<li><em>P / K</em>메뉴(저장) / 소리</li><li><em>Q</em>몸짓 고르기 (앉기 · 기도 · 춤 · 나귀 부르기)</li>'"); open(p,'w').write(s)
s=s.replace('<title>다윗의 길 — 베들레헴 모험 시범판</title>','<title>믿음의 길 — 3D 새 모습 시험판</title>\n<meta name="claude:search" content="성경 인물이 되어 자유롭게 걷고 대화하고 임무를 하는 웹 3D 오픈월드 게임의 시험판. 아담부터 바울까지 성경 인물들과 주민, 동물, 주인공들의 땅을 실사풍으로 새로 만들었다.">')
for a,b in [("../npm/node_modules/three/build/three.min.js","https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"),("../npm/node_modules/three/examples","https://cdn.jsdelivr.net/npm/three@0.128.0/examples")]: s=s.replace(a,b)
assert 'node_modules' not in s
open('rel/index.html','w').write(s)
import glob,re
ON=re.search(r'/\*C2\*/[\s\S]*?saga=/\^\(([a-z0-9|]*)\)',s).group(1).split('|')      # 지금 고를 수 있는 새 인물
for f in glob.glob('rel/models/[hs]_*.js'): os.remove(f)
for f in 'models lion zoo meta nature people world vill david beast h_joseph h_moses h_joshua h_elijah h_daniel'.split()+['h_'+k for k in ON]+['s_'+k for k in ON]: shutil.copy(f'game/models/{f}.js','rel/models/')
open('rel/models/CREDITS.txt','w').write('''Lion (black-maned lion, rigged and animated): 3D model by Animal Animator (https://animalanimator.com) - creative attribution required; reduced and recoloured for this game
3D models by Quaternius (https://quaternius.com) - CC0 1.0: sheep, wolf, donkey, stag, deer, fox, trees, rocks
Ground, stone, wood, cloth, sky, olive tree, rocks, plants, food, pottery, furniture: Poly Haven (https://polyhaven.com) - CC0 1.0, reduced for this game
David, Joseph, Moses, Joshua, Elijah, Daniel, the other Bible heroes and townspeople: built from MakeHuman / MPFB data (CC0 1.0, makehumancommunity.org) as packed by humanforge (MIT code: github.com/abdulrehman043/humanforge); tunic base from humanforge (MIT, (c) 2026 humanforge contributors); belts, sandals, bag, curls, beards, head covers, cloaks made for this game
Faces of the heroes and townspeople: based on Microsoft Rocketbox avatars (https://github.com/microsoft/Microsoft-Rocketbox), reshaped and repainted for this game. License:

MIT License

Copyright (c) 2020 Microsoft

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Lion, camel, goat, hen, birds, and the buildings, terrain and water of every land: made for this game
''')
shutil.rmtree('rel/img',ignore_errors=True); shutil.copytree('game/img','rel/img')
shutil.rmtree('rel/amb',ignore_errors=True); shutil.copytree('game/amb','rel/amb')
shutil.rmtree('rel/music',ignore_errors=True); shutil.copytree('game/music','rel/music'); shutil.copy('/root/site2d/music/CREDITS.txt','rel/music/')
shutil.rmtree('rel/audio',ignore_errors=True); shutil.copytree('game/audio','rel/audio')
open('rel/audio/CREDITS.txt','w').write("""Voices: recorded for the 2D game (AI voices made with Google Gemini TTS), cut line by line by tools/audio/sync.py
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
