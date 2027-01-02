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
for f in glob.glob('rel/models/[hs]_*.js')+glob.glob('rel/models/real_*.js')+glob.glob('rel/models/zoo.js'): os.remove(f)
for f in 'models lion meta nature people world vill david beast h_joseph h_moses h_joshua h_elijah h_daniel h_goliath'.split()+['h_'+k for k in ON]+['s_'+k for k in ON]+[os.path.basename(x)[:-3] for x in sorted(glob.glob('game/models/real_*.js'))]: shutil.copy(f'game/models/{f}.js','rel/models/')
open('rel/models/CREDITS.txt','w').write('''Lion (black-maned lion, rigged and animated): 3D model by Animal Animator (https://animalanimator.com) - creative attribution required; reduced and recoloured for this game
3D models by Quaternius (https://quaternius.com) - CC0 1.0: trees, rocks
Animals below: Creative Commons Attribution 4.0 (CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). All were reduced, reshaped, recoloured and re-rigged for this game
- Sheep: "Sheep" by hendrikReyneke (https://sketchfab.com/3d-models/none-67abff7459f34afca11e3effab62c761)
- Goat: "Goat" by hendrikReyneke (https://sketchfab.com/3d-models/none-2624ac2ce2364930ba2d5f70eb7aa1ea)
- Camel: "camel" by omarme37 (https://sketchfab.com/3d-models/none-44ef2ea4b50a49e395e5e3ebbdc99f98)
- Donkey: "Donkey" by heileh (https://sketchfab.com/3d-models/none-eb00752a9ef54ce6aacd6885e0cb915e)
- Horse: "Horse" by GentryHS EAST (https://sketchfab.com/3d-models/none-2ce016d576474d5787dd95ea84e0a4dd)
- Cow: "Cow Skin" by GSCreations (https://sketchfab.com/3d-models/none-f79f2bc987f94c9ead02a36844e7c48b)
- Hen: "Brother Jacob" by grs (https://sketchfab.com/3d-models/none-e214a0869b6848e98fab75b067042079)
- Raven: "Crow" by zixisun02 (https://sketchfab.com/3d-models/none-45a169ef98804f06a9b7a4af1a04d6f9)
- Snake: "Snake Animate" by yaman.serhan (https://sketchfab.com/3d-models/none-b386cde691a5419b847b2730ac652371)
- Deer: "deer_full body" by zcxsad1 (https://sketchfab.com/3d-models/none-2205809f7e61444db62640b2d02c89f3)
- Whale: "Game-ready Humpback Whale" by Allie2k (https://sketchfab.com/3d-models/none-da07e3ff73914ff28d2b8cf9da794036)
- Wolf: "wolf animated" by Paleo Modelist (https://sketchfab.com/3d-models/none-79bd16a8c36a45c78ccd13b84b7ca99c)
- Fox: "Fox" by Alexei Ostapenko (https://sketchfab.com/3d-models/none-4e37c303f8a241aaa2511bd9f3019273)
Dove: "Dove Roman white" by darwinmuseum.ru (https://sketchfab.com/3d-models/none-cc36e7c5445a4270b301f7ef938e671a) - CC0 1.0
Elephant: made for this game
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

The buildings, terrain and water of every land: made for this game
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
