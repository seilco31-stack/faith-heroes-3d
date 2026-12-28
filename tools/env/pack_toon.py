# 새 디자인(glbT)을 게임용으로 묶기: python3 pack_toon.py 이름…
import base64,sys,os
src=open('packv.py').read(); exec(src[:src.index("W={k:")])
for k in [a for a in sys.argv[1:] if a!='-v']:
    f=f'glbT/h_{k}.glb'; d=open(f,'rb').read() if k=='david' else q(f); o='david' if k=='david' else 'h_'+k
    open(f'../game/models/{o}.js','w').write(('window.DAVID_GLB="' if k=='david' else 'window.HERO_GLB="')+base64.b64encode(d).decode()+'";'); print(k,len(d)//1000,'KB')

if '-v' in sys.argv or len(sys.argv)<2: src2=src[src.index("W={k:"):].replace("glb/v_","glbT/v_"); exec(src2)
