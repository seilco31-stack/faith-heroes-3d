# 주인공 한 명씩 따로 묶는다(고른 인물만 내려받게): game/models/h_<이름>.js
import base64,re
src=open('packv.py').read(); exec(src[:src.index("W={k:")])
for k in('joseph','moses','joshua','elijah','daniel'):
    open(f'../game/models/h_{k}.js','w').write('window.HERO_GLB="'+base64.b64encode(q(f'glb/h_{k}.glb')).decode()+'";')
