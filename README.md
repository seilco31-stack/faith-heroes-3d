# 믿음의 길 — 성경 인물 3D 오픈월드 RPG

성경 인물들의 이야기를 직접 걸어 다니며 만나는 3D 게임입니다.

- 바로 하기: https://seilco31-stack.github.io/faith-heroes-3d/
- 직접 실행: `index.html`을 웹 서버로 엽니다. 예: `python3 -m http.server 8000` 실행 뒤 `http://localhost:8000`
- 인터넷 연결이 필요합니다(three.js를 CDN에서 불러옵니다).

| 폴더 | 내용 |
|---|---|
| `index.html`, `models/` | 완성된 게임 |
| `img/` | 카드, 스킨, 미니게임 그림(게임 속 3D로 그린 것) |
| `audio/` | 성우 목소리(`voice/`)와 효과음(`sfx/`), 목록표 `audio.json` |
| `tools/audio/` | 2D 게임의 소리를 가져오는 도구(`sync.py`)와 대사 짝 목록(`lines.json`) |
| `tools/game.index.html` | 개발용 원본 |
| `tools/env/` | 땅, 주민, 동물, 이야기 장면 코드(`*.part.js`)와 `build.py` |
| `tools/env/saga/` | 새 인물 이야기 자료(인물마다 파일 하나: 땅, 임무, 장면, 문제) |
| `tools/env/stage·meta·mini.part.js`, `meta.css` | 로비 무대, 컬렉션·도전과제·스킨·상점, 3D 미니게임 10개 |
| `tools/meta/` | 카드 자료를 만드는 `gen.py`, 그림을 그리는 `art.js`·`artpage.js`·`post.py`, 화면 확인 `lb.js`, 놀이 시험 `mg.sh`·`bot.js` |
| `tools/*.py` | 인물 모델 제작 스크립트 |
| `tools/*.js`, `*.sh` | 자동 플레이와 화면 확인 도구 |
| `shots/` | 화면 사진 |

3D 재료 출처는 `models/CREDITS.txt`에 있습니다.

## 소리 갱신

목소리와 효과음은 2D 게임 저장소(`seilco31-stack/-`)의 녹음을 씁니다. `.github/workflows/sync-audio.yml`이 세 시간마다 2D 저장소를 보고, 바뀐 소리만 `audio/`에 저장합니다. Actions 탭에서 바로 실행할 수도 있습니다.
3D 대사는 2D 대본과 글자가 똑같을 때만 목소리가 납니다. 3D 대사를 새로 맞춘 뒤에는 `tools/audio/match.py`로 `lines.json`을 다시 만드세요.
