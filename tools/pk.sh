cd ~/g3d/env; printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'python3 pack_real.py {} | tail -1'
