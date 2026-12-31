import json,gb
J=json.load(open('jobs.json'))
open('b.jsonl','w').write('\n'.join(json.dumps({'key':j['k'],'request':gb.req(j['say'],j['voice'],j['style'])},ensure_ascii=False) for j in J))
f=gb.upload('b.jsonl','own3d'); r=gb.create('gemini-3.8-flash-tts',f,'own3d'); print(r['name']); open('batch.txt','w').write(r['name'])
