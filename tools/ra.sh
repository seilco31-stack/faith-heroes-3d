cd ~/g3d # ra.sh 이름… : 새 얼굴 만들기 (동시에 4개)
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'python3 mk/real.py {} 2>&1 | grep "목\|삼각\|rror" | tr "\n" " "'
