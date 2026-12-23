# 짐승 5종을 game/models/beast.js 로
import numpy as np,json,base64
b=lambda a:base64.b64encode(a.tobytes()).decode(); O={}
for k in('lion','camel','goat','hen','bird'):
    z=np.load(f'beast/{k}.npz',allow_pickle=True); V=z['V'].astype(np.float64); s=np.abs(V).max()/32767; w=np.round(z['W']*255).astype(np.uint8)
    lin=np.clip(z['C'],0,1)
    O[k]={'s':s,'v':b(np.round(V/s).astype(np.int16)),'f':b(z['F'].astype(np.uint16)),'j':b(z['J'].astype(np.uint8)),'w':b(w),'c':b((lin*255).astype(np.uint8)),'b':z['B'].tolist(),'e':np.array(z['E'],float).round(4).tolist()}
open('../game/models/beast.js','w').write('window.BEASTS='+json.dumps(O,separators=(',',':'))+';')
