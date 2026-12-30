#!/bin/bash
# aud.sh: 2D 새 녹음을 3D 줄마다 잘라 넣는다. 새 해설은 높이가 고르므로 even.py(adj)는 쓰지 않는다(12-30).
# 3D 대사 글자를 바꿨으면 먼저 audio/script2d.py → audio/match.py 를 돌리고, 전에 있던 줄이 빠지지 않는지 비교할 것
cd ~/g3d; python3 audio/sync.py /root/site2d game && echo 끝
