#!/bin/bash
# aud.sh: 대사 짝 맞추기 → 해설 고르게 → 소리 자르기
cd ~/g3d; python3 audio/match.py /mnt/project-files/faith-heroes-2d/voice_tools/typecast/script.json game/index.html && python3 audio/even.py /root/site2d && python3 audio/sync.py /root/site2d game && echo 끝
