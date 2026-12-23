# 믿음의 길 — 성경 인물 3D 오픈월드 RPG

다윗, 요셉, 모세, 여호수아, 엘리야, 다니엘 여섯 사람의 이야기를 직접 걸어 다니며 만나는 3D 게임입니다.

- 실행: `index.html`을 웹 서버로 엽니다. 예: `python3 -m http.server 8000` 실행 뒤 `http://localhost:8000`
- 인터넷 연결이 필요합니다(three.js를 CDN에서 불러옵니다).

| 폴더 | 내용 |
|---|---|
| `index.html`, `models/` | 완성된 게임 |
| `tools/game.index.html` | 개발용 원본 |
| `tools/env/` | 땅, 주민, 동물, 이야기 장면 코드(`*.part.js`)와 `build.py` |
| `tools/*.py` | 인물 모델 제작 스크립트 |
| `tools/*.js`, `*.sh` | 자동 플레이와 화면 확인 도구 |
| `shots/` | 화면 사진 |

3D 재료 출처는 `models/CREDITS.txt`에 있습니다.
