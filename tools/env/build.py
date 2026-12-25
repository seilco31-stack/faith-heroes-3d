import json,base64,glob,os,re
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
use='tree treeFar rockA rockB rockC rubble bun pome apple onion bowl pot basket basket2 bucket tub chest vase vase2 stool table firepit'.split()
W={'tex':{os.path.basename(f)[:-5]:b(f) for f in glob.glob('tex/*.webp') if 'sky' not in f and not f.endswith('bark_n.webpx')},'sky':b('tex/sky.webp'),'cards':b('cards.webp'),'glb':{k:b(f'glb/{k}.glb') for k in use}}
open('../game/models/world.js','w').write('window.WORLD_ASSETS='+json.dumps(W,separators=(',',':'))+';')
p='../game/index.html'; s=open(p).read(); i=s.index('/*W0*/'); j=s.index('/*W1*/'); s=s[:i]+'/*W0*/\n'+open('world.part.js').read().replace('/*LANDS*/',open('lands.part.js').read())+open('vill.part.js').read()+open('beast.part.js').read()+(open('free.part.js').read() if os.path.exists('free.part.js') else '')+open('cine.part.js').read().replace('/*SCENES*/',open('scenes.part.js').read()+open('story.part.js').read().replace('/*STORY1*/',open('story1.part.js').read()).replace('/*STORY2*/',open('story2.part.js').read()+open('saga.part.js').read()))+open('sound.part.js').read()+s[j:]
import subprocess; exec(open('saga/build_saga.py').read()); s=s.replace('shake(0.25);','shake(0.12,0.3);'); open(p,'w').write(s); print(os.path.getsize('../game/models/world.js')//1000,'KB')
