#!/bin/bash
# ship.sh "메시지": 완성본을 3D 저장소(main)와 공유 폴더에 저장한다
set -e; cd ~/g3d; (cd env && python3 build.py); python3 mkrel.py
(cd rel && exec python3 -m http.server 8124 >/dev/null 2>&1) & SV=$!; sleep 1; node relcheck.js || { kill $SV; echo '공개판에 오류가 있어 올리지 않음'; exit 1; }; kill $SV
R=~/repo3d; cd $R; git fetch -q; git checkout -q -B main origin/main 2>/dev/null || { git stash -q; git checkout -q -B main origin/main; }
python3 ~/g3d/mirror.py ~/g3d/rel/models models; python3 ~/g3d/mirror.py ~/g3d/rel/audio audio source.txt; python3 ~/g3d/mirror.py ~/g3d/rel/music music; python3 ~/g3d/mirror.py ~/g3d/rel/amb amb; mkdir -p img; python3 ~/g3d/mirror.py ~/g3d/rel/img img; cp ~/g3d/rel/index.html .; cp ~/g3d/game/manifest.webmanifest .; mkdir -p icons; cp ~/g3d/game/icons/*.png icons/
cp ~/g3d/game/index.html tools/game.index.html; cp ~/g3d/*.sh ~/g3d/*.js ~/g3d/mkrel.py ~/g3d/sheet.py ~/g3d/gal.py tools/ 2>/dev/null || true; cp ~/g3d/mk/*.py ~/g3d/mk/*.js tools/; mkdir -p tools/real; cp ~/g3d/mk/real/*.py tools/real/
cp ~/g3d/env/pack_all.sh tools/env/; cp ~/g3d/env/*.py ~/g3d/env/*.js ~/g3d/env/*.css tools/env/; mkdir -p tools/meta; cp -r ~/g3d/meta/* tools/meta/; [ -f ~/g3d/env/SAGA.md ] && cp ~/g3d/env/SAGA.md tools/env/; python3 ~/g3d/mirror.py ~/g3d/env/saga tools/env/saga
cp ~/g3d/gait_full.py tools/; mkdir -p tools/gaitdata; cp ~/g3d/gaitdata/gait.json tools/gaitdata/; cp ~/g3d/audio/*.py ~/g3d/audio/*.json tools/audio/; (cd ~/site2d && git rev-parse HEAD) > audio/source.txt
cp ~/g3d/README3d.md README.md; git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01JkVHTkG7tzXZckgfrZFirm"; git show --stat --format=%h | tail -1; git push -q origin HEAD:main; git log -1 --format='%h %s'
