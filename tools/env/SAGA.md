# 새 인물 이야기 자료(saga) 쓰는 법

인물마다 `saga/<이름>.js` 하나. `python3 build.py` 가 `game/models/s_<이름>.js`, 인물 목록, 녹음 짝(`audio/saga_lines.json`)을 만든다. 파일이 있는 인물만 고르는 화면에 나온다.
대사는 2D 대본의 `장:줄` 번호로 쓴다(`python3 ln.py <이름>` 으로 번호를 본다). 글자가 2D와 같아서 성우 목소리가 저절로 붙는다.

## 자료 모양
- `/*CH*/{n,sub,title,place,look,intro,pray}/**/:0` 인물 소개, `cl` 주인공 옷(천, 겉옷, 띠).
- `P:{이름표:[이름, 모습, 평소 말, 다른 이름]}` 모습: `m|w|k|o|g 옷색 머리천색|-` 뒤에 `b`수염 `s`지팡이 `c`왕관 `n`맨머리 `pN`무늬 `m색`겉옷 `a색`띠 `h색`머리 `z크기`.
- `A:{땅:{n,k,r,sp,riv,sea,set,pc,pop,crowd,snd,npc}}` 땅. `set`은 `종류 x z 크기 각도 ?조건;`, npc 이름표는 인물 안에서 하나뿐이어야 한다(같은 사람이 여러 땅에 나오면 `{id:'lot2'}`).
- `C:[{n,a,rw,end,ret,s:[임무]}]` 임무: `talk act voice collect defeat reach`. `cut` 장면, `set` 표시 켜기, `go` 다음 자리.
- `S:{장면:\`…\`}` 장면. 첫 줄 `# at=x,z clear=r`, `:` 소품, `&` 사람, 그 뒤 한 줄에 한 컷 `@장:줄 …` 또는 `- t4 …`.
- `Q` 장마다 문제 둘.
- 조건: `#1` 장, `@표시`, `!표시`. 표시는 장이 바뀌면 지워진다.

## 시험
- `t1.sh <이름>` 끝까지 자동 플레이 + 모든 컷 사진(`/tmp/all_<이름>.jpg`). 끝에 "끝"이 나와야 한다. `WARN 카메라 막힘` 은 직접 정한 카메라 자리에 물건이 있다는 뜻.
- `aud.sh` 목소리와 효과음 만들기, `snds.sh <이름…>` 장면마다 목소리가 실제로 나는지.
- `ship.sh "메시지"` 저장소와 사이트에 올리기.
- 공통 코드를 고쳤으면 옛 여섯 인물도 `play.js`(다윗은 `playd.js`)로 다시 돌려 볼 것. 전역 이름이 겹치면 다른 인물에서 멈춘다(LKIND 사고).

## 뒤에 더해진 것 (4묶음까지)
- 땅: `like:'hall'|'dhouse'|'prison'|'den'`, `room:[너비,깊이,높이]`, `rr` 걸을 수 있는 반지름, `wall:'glaze'` 바사 궁 벽, `nobone:1` 뼈 없는 굴. 땅 이름으로 `court`, `hall` 은 피할 것.
- 사람 이름표로 쓰면 안 되는 것(옛 인물과 겹침): jesse saul saul2 samuel eliab envoy jona debora naomi, 그리고 man woman kid guard old pri angel(천사는 P에 직접 정하면 됨).
- 옷 무늬 번호(`cl` 둘째 값)는 1 이상. 0이면 옷이 아예 안 보인다.
- `to:땅` 뒤에는 앞 장면 사람이 모두 사라진다. 다시 나오는 사람은 `&이름,x,z,방향,동작` 으로 세운다. `python3 lint.py 인물…` 이 빠진 이름을 찾아 준다(`--fix` 는 `이름@자리` 를 고쳐 준다).
- 늦게 하는 행동 `/.35` 는 컷 길이에 대한 비율(0~1)이다. 초가 아니다.
- 바다: `fx:flat,-.6` 을 쓰면 배와 사람이 깊은 곳에서도 물 높이에 있다. 물 위에 선 발 높이는 y .3, 배 안은 .65, 물에 빠진 모습은 -.65.
- 지붕 위: `me@x,z,방향,3.62` 다음 `me@x,z,방향,.12/.1` (지붕을 밟은 뒤 높이를 뺀다).
- `fx:none` 만 빛과 어둠을 지운다. 밤은 h 18.8~19, 20 이상은 너무 어둡다. 앉은 사람은 `c:` 대신 카메라를 직접 낮게.

## 짐승 행렬·방주·기도 얼굴 (12-29)
- `parade:빠르기,간격,이미 온 길;짐승,짐승+다른짐승,…;x,z|x,z|…;in|out` 둘씩 줄지어 걷는다. in 은 길 끝 문으로 사라지고 out 은 나와 흩어진다. stag deer fox 는 models/zoo.js(노아만 받음), elephant 는 코드로 만든 것.
- `fx:ramp,x,문쪽 바닥 z,꼭대기 z,높이` 방주 발판을 밟고 오른다. `fx:shut` 문이 닫힘(`fx:shut,1` 처음부터 닫힘). 소품 `arkroom` 방주 안, `dove`·`dovebr`(감람 잎을 문 비둘기).
- 짐승 다리는 실제로 움직인 거리만큼 걷는다(K.stride). 따로 할 일 없음.
- 기도 자세: `clasp`(서서 두 손 모음), `kneel`(무릎 꿇고 두 손 모음), `pray`(두 팔 듦). `bow` 는 얼굴이 가려지니 꼭 엎드려야 할 때만.
- 얼굴 검사: `bash fchk.sh 이름…` 다음 `python3 fcr.py 이름…`. 기도하는데 뒷모습뿐인 컷을 찾아 준다. `fcapply.py` 가 앞쪽 카메라를 대본에 넣고 `fcp.sh`·`sheetp.py` 로 사진 확인. 십자가·언약궤처럼 봐야 할 것이 있으면 그대로 둔다.

## 무릎·앉기·눕기와 바닥 (12-30)
- VL.lift(vill.part.js)가 kneel·bow·sitg·eat·slump·lie 때 발밑의 양탄자·돗자리·침상 높이를 재서 올린다. 새 바닥 소품은 그냥 두면 되고, 물속에서는 kneel을 쓰지 말 것(머리까지 잠김).
- 자세 확인: kn.sh 인물 [동작] (앞·옆·뒤 세 장). 모든 무릎 컷: fcp.sh + sheetk.py.
- 사자: models/lion.js (mk/lion.py → mk/lionpack.py). CREDITS의 Animal Animator 표시를 지우지 말 것.

## 3D 에만 있는 글의 녹음 (12-31)
- 여는 글, 짧은 대화, 지나가는 사람 말은 2D 에 없어서 따로 녹음했다. 표는 tools/audio/own.json, 소리는 audio/voice/ 에 함께 있다. sync.py 는 own.json 의 줄을 지우지 않는다.
- 새 글을 넣었으면: `sil.js`(주인공별 무음 줄), `vill.js`(지나가는 사람)로 소리 없는 줄을 찾고, tools/meta/own/ 의 도구로 녹음한 뒤 `audio/own.py <작업 폴더> game` → `aud.sh`.
- 같은 글을 남자, 여자, 아이가 다 말하면 글 뒤에 \x01f(여자), \x01k(아이)를 붙인 열쇠로 따로 둔다(sound.part.js 의 alt).
- 여는 글 시험: `CHAR=인물 node intro.js`.
