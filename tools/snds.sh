#!/bin/bash
# snds.sh 인물…: 장면마다 목소리가 나는지 한 줄 요약 (셋씩 동시에)
cd ~/g3d; for h in "$@"; do while [ $(jobs -rp | wc -l) -ge 3 ]; do sleep .5; done
(timeout 110 node snd.js $h > /tmp/snd_$h.txt 2>&1; python3 - $h <<'P'
import sys,json
h=sys.argv[1];t=open('/tmp/snd_%s.txt'%h).read()
try: d=json.loads(t[t.index('{'):]);print(h,'목소리',d['vo'],'없음',len(d['novo']),d['novo'][:3],'문제',d['bad'][:5])
except Exception as e: print(h,e,t[:300])
P
) & done; wait
