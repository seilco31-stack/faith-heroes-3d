{ /*CH*/{n:'룻',sub:'모압 여인 · 나오미의 며느리',title:'어머니의 하나님',place:'모압과 베들레헴',look:{tunic:0x5f7f6a,sash:0xb07a3a,cover:0xe6d2b0,hair:0x24160e,skin:0xd2a070},
  intro:['사사들이 다스리던 때, 모압 땅.','나는 룻.\n베들레헴에서 온 집안의 며느리다.','시아버지도, 남편도\n모두 세상을 떠났다.','이제 남은 가족은\n어머니 나오미와 동서 오르바뿐이다.'],
  pray:['"어머니의 백성이 나의 백성이 되고 어머니의 하나님이 나의 하나님이 되시리니." — 룻기 1장에서','"그의 날개 아래에 보호를 받으러 온 네게 온전한 상 주시기를 원하노라." — 룻기 2장에서','"찬송할지로다 여호와께서 오늘 네게 기업 무를 자가 없게 하지 아니하셨도다." — 룻기 4장에서']}/**/:0,
 cl:{linen:[0x6f927a,1,0xc99a4a],cover:0xecd9b8,sash:0xa8622e},
 P:{nao:['나오미','g 6a5f78 c8b8a8 p0','내 딸아, 고맙구나.'],orpa:['오르바','w b0705a d8a070 p1','어머니…'],boaz:['보아스','m a8864a e6dcc6 b m5a3f28','여호와께서 너희와 함께하시기를!'],hand:['사환','m 8a9a6a -','보리 베기가 한창입니다.'],maid:['여종','w 9a7a8a e8dcc0','같이 줍자!'],kin:['가까운 친족','m 6a5a8a 8a5a3a b','무슨 일로 부르셨소?'],eld:['장로들','o 8a7a5a - s','성문에서 재판이 있소.'],wom:['여인들','w c08a5a e8dcc0','이이가 나오미냐?']},
 A:{
  moab:{n:'모압 땅',k:'dry',r:42,sp:[0,16],set:'house -10 -10 6 5 3 0; house 12 -12 6 6 3.2 3; stonepile -16 8 1; stonepile -18 5 1; stonepile -14 5 1; well 8 4 1; fire -6 -4; rock 12 12 1.4',pc:'acacia rocks acacia wheat rocks',bed:[-22,-6],pop:'goat 4 16 14 5; hen 3 -4 -6 3',
   npc:[['nao',-14,9,null,{act:'slump'}],['orpa',-9,4]]},
  beth:{n:'베들레헴 보리밭',k:'town',r:46,sp:[0,20],set:'house -16 14 6 5 3.2 1; house 14 16 6 5 3 3 1; house 22 6 5 5 3 3; wall -30 -18 -5 -18 4.6; wall 5 -18 30 -18 4.6; gate 0 -18 5 5.6; well 6 12 1.1; jar 7.8 11; sheaves -14 -6; sheaves -18 -2; sheaves -10 0; sheaves -20 -10; heap 14 -4 1.1 0 ?#3; heap 18 -7 1 0 ?#3; sheaves 16 -10; fire -12 11; bush 0 -10',pc:'wheat olive wheat olive wheat',shop:[-6,22],bed:[24,16],pop:'hen 4 -12 18 3; goat 3 26 -4 4; bird 6 -14 -4 6',crowd:[[-12,-4],[-16,-8],[-8,2],[8,16],[2,14]],
   npc:[['nao',-13,10.6,null,{id:'nao2'}],['boaz',-6,-4,null,{c:'#2'}],['hand',-11,-9,null,{c:'#2'}],['wom',4,10,null,{c:'#3'}],['kin',3.4,-13,null,{c:'@gate,!wed'}],['boaz',0,-12,null,{id:'boaz3',c:'@gate'}],['eld',-3,-13.6,null,{c:'@gate'}]]}
 },
 C:[
  {n:'어머니를 따라',a:'moab',rw:6,ret:['beth',0,18,3.14],end:'나오미와 룻은 보리 베기를 시작할 즈음에 베들레헴에 도착하였다.',s:[
   {t:'talk',npc:'nao',o:'홀로 슬퍼하는 나오미에게 가기',p:['@1:2'],y:'@1:3'},
   {t:'talk',npc:'nao',o:'어머니의 결심 듣기',p:['@1:4'],y:'@1:7'},
   {t:'collect',kind:'sack',pts:[[-8,-5],[10,-6],[6,2]],l:'길 떠날 짐 챙기기',noun:'짐',o:'길 떠날 짐 챙기기'},
   {t:'talk',npc:'orpa',o:'동서 오르바와 함께 떠나기',p:['@1:6'],y:'함께 가요',cut:'road'},
   {t:'talk',npc:'nao',o:'홀로 가려는 나오미 붙잡기',p:['@1:13'],q:[['@1:14',1,2],['그럼 저도 모압으로 돌아갈게요.',0]],wrong:'@1:17',cut:'vow',go:['beth',0,26,3.14]},
   {t:'reach',a:'beth',at:[0,10],r:5,o:'베들레헴 마을로 들어가기',cut:'mara'}]},
  {n:'보리밭의 이삭',a:'beth',rw:10,ret:['beth',-10,14,3.14],end:'룻은 보리 베기와 밀 베기가 끝날 때까지 이삭을 주우며 시어머니와 함께 살았다.',s:[
   {t:'talk',npc:'nao2',o:'어머니께 밭에 나가겠다고 말하기',p:['오늘은 무엇을 하려느냐?'],y:'@2:1',th:'@2:2'},
   {t:'collect',kind:'sheaf',pts:[[-13,-3],[-9,-7],[-17,-5]],l:'이삭 줍기',noun:'이삭',o:'베는 사람들 뒤에서 이삭 줍기'},
   {t:'talk',npc:'boaz',o:'밭 주인 보아스와 만나기',p:['평안하냐?'],y:'(땅에 엎드려 절한다)',cut:'boaz'},
   {t:'act',at:[-11,-3],r:4,l:'함께 식사하기',o:'곡식 베는 사람들 곁에 앉아 식사하기',cut:'meal'},
   {t:'collect',kind:'sheaf',pts:[[-19,-6],[-7,-1],[-14,-10]],l:'이삭 줍기',noun:'이삭',o:'해가 기울도록 이삭 줍기'},
   {t:'talk',npc:'nao2',o:'주운 보리를 지고 어머니께 돌아가기',p:['내 딸아, 이제 오느냐!'],y:'어머니, 이것 좀 보세요',cut:'epha'},
   {t:'talk',npc:'nao2',o:'어머니의 당부 듣기',p:['@2:26'],q:[['네, 그 밭에만 있겠어요',1,1],['다른 밭에도 가 볼래요',0]],wrong:'@2:27'}]},
  {n:'기업 무를 자',a:'beth',rw:14,end:'오벳은 이새의 아버지요, 이새는 다윗의 아버지이다. 이방 여인 룻은 다윗 왕의 증조할머니가 되었다.',s:[
   {t:'talk',npc:'nao2',o:'어머니의 말씀 듣기',p:['@3:1','@3:2','@3:3'],y:'@3:4',th:'@3:5'},
   {t:'act',at:[11,0],r:4.5,l:'타작마당으로 내려가기',o:'밤, 타작마당으로 조용히 가기',cut:'floor'},
   {t:'talk',npc:'nao2',o:'새벽에 어머니께 돌아가기',p:['@3:15'],y:'@3:16',th:'@3:19',set:'gate'},
   {t:'reach',as:'boaz',at:[2,-9],r:4,o:'보아스가 되어 성문으로 올라가기',cut:'court',set:'wed'},
   {t:'talk',npc:'boaz3',o:'다시 룻이 되어, 보아스와 이야기하기',p:['이제 우리는 한 가족이오.'],y:'어머니의 하나님이 나의 하나님이십니다',cut:'obed'}]}
 ],
 S:{
  i_ruth0:`# at=-14,8 clear=12 title
& me 1.2 1.4 200; nao 0 .4 180 slump; orpa -1.2 1.6 160
@1:0 to:beth,-14,-4 h17 &old=eli,0,0,90 &nao,1.2,.6,90 &man1,2.2,-.4,90 &man2,3,.8,90 +donkey=d1,-1,1.4,1,90 eli>9,2 nao>10,2.6 man1>11,1.6 man2>12,2.8 d1>8,3.4 cam:-3,3,9,2,1.1,.6,3,3,10,7,1.1,2 ~wind:0:.6:9 ~steps:0:.4:7
@1:1 to:moab,-14,8 h18 &me,1.2,1.4,200,cover &nao,0,.4,180,slump &orpa,-1.2,1.6,160,cover cam:-3.6,2,-4,0,.8,.4,-2.8,1.7,-3.2,0,.8,.6 ~wind:0:.5:9`,
  road:`# at=-2,6 clear=14
& me 1.4 .6 90; nao 0 0 90; orpa .2 1.4 90
@1:5 me>9.4,3 nao>8,2.4 orpa>8.2,3.8 cam:4,2,9,2,1.1,1,10,2,9.4,8,1.1,2.4 ~steps:0:.6:7 ~wind:0:.4:7
@1:8 nao^orpa me^nao orpa^nao c:nao
@1:9 c:orpa
@1:10 nao=give c:nao
@1:11 nao=cover c:nao
@1:12 nao=hug orpa=hug orpa@8.2,3.2,200 orpa>0,2/.5 me=cover cam:8.13,1.65,-0.29,9.22,0.92,2.92,8.24,1.61,0.03,9.22,0.92,2.92 ~wind:0:.4:6 ~steps:3:.4:4`,
  vow:`# at=-12,8 clear=12
& me 1.6 .2 -90; nao 0 0 90
@1:15 me=give me@.9,.1,-90 c:me ~harp:.2:.6
@1:16 me=hug nao=hug two:nao
@1:19 nao=0 me=0 nao^90 me^90 nao>10,2 me>10,3.2 cam:-3,2,4,1,1.1,.4,-3.4,2.4,4.6,6,1.1,2 ~steps:0:.6:6 ~wind:0:.4:6
@1:20 to:beth,0,30 &me,.8,0,180 &nao,-.8,0,180 me>.8,-9 nao>-.8,-9 cam:-4.6,2.2,-5,0,1.1,-1.6,-4.6,2.3,-9.5,0,1.1,-6.5 ~birds:0:.5:6`,
  mara:`# at=0,8 clear=12
& me .9 1 180; nao -.7 .6 180; wom 0 -2 0; woman*6 1.6 -2.6 1.8 0; woman2=w9 -2.4 -1.8 30
@1:22 cam:-5,2.4,3.6,0,1.1,-.6,-4,2.2,4,0,1.1,-.6 ~murmur:0:.8:6
@1:24 wom=point c:wom ~murmur:0:.6
@1:25 nao=slump c:nao
@1:26 womans=cover wide ~wind:0:.4:6
@1:21 h18 me=point c:me ~harp:.4:.4`,
  boaz:`# at=-8,-5 clear=13
& me -4 -2 200 work; boaz 6 5 230; hand 1.4 0 60; man*5 -1 -4 2.4 20 work; maid -5.6 -1 160 work
: donkey=d1 7 6 1 230
@2:5 boaz>2.6,1.4 d1>5,3.6 cam:-2,2,5,1.6,1.2,1.4,-1.4,1.9,4.6,1.6,1.3,1 ~steps:0:.5:4 ~hoof:0:.3:4
@2:7 hand^boaz boaz^hand hand=point c:hand
@2:8 boaz@-2.6,-.8,-120 me=0 me@-4,-1.4,60 hand=0 c:boaz
@2:9 me=bow c:me
@2:10 me=kneel c:boaz
@2:11 boaz=raise me=kneel two:boaz ~harp:.2:.6
@2:12 me=pray c:me`,
  meal:`# at=-10,-1 clear=11
& boaz 0 -1 0 sitg; me 1.4 .6 -60 sitg; maid 2.4 -.6 -80 sitg; hand -1.5 .4 60 sitg; man*4 -1 1.8 1.5 160 sitg
: breads 0 .2 1; basket .6 -.1 .9; jar -.5 .3 1; mat .2 .3 1.3
@2:15 boaz=give c:boaz
@2:16 me=eat maid=eat hand=eat cam:3.4,1.8,3.6,.3,.7,0,2.8,1.6,3.0,.6,.7,.1 ~eat:.2:.6 ~murmur:0:.4:6
@2:18 -me -maid me@12,3,0 boaz=0 boaz=point c:boaz
@2:19 h18.5 -boaz -hand -mans &me,0,0,180,work +sheaves,1.6,-1,1 +heap,-.8,-.8,.3 cam:-2.6,1.6,-3,0,.8,-.2,-2.2,1.4,-2.6,0,.8,-.2 ~grain:.2:.7:6 ~crickets:2:.3:4`,
  epha:`# at=-13,9 clear=10 h=19
& nao 0 .4 60; me 5 2 -110
: lampsmall -1 .8 1 0 .1
@2:20 me>1.2,1 nao^me +sack=sk,.7,.4,1.1 nao=raise/.6 cam:3.6,1.8,4,.6,1.0,.6 ~steps:0:.5:4 ~grain:3:.6
@2:21 me=give nao=eat two:nao
@2:22 nao=0 c:nao
@2:23 c:me
@2:24 nao=raise c:nao ~harp:.2:.6
@2:25 me=0 c:me`,
  floor:`# at=14,-1 clear=12 h=20
& boaz .8 .6 -90 work; man*3 -3 -1 1.4 60 work; me -7 5 120
: sheaves -2 -2.6 1; lampstand 2.4 1.6 1; mat .8 1.8 1.4
@3:6 cam:-8.6,1.8,6.4,-1,1.2,0,-8,1.8,6,-1,1.2,0 ~grain:0:.6:6 ~wind:0:.4:6
@3:7 h22.6 -mans boaz=lie boaz@.8,1.8,90 me=kneel cam:-3,2,5,.6,.4,1.6 ~crickets:0:.6:7
@3:8 me=0 me@-3,2.4,90 me>-1.2,1.9 cam:-1,1.7,5,-.2,.5,1.8 ~steps:0:.25:3 ~cloth:3:.5
@3:9 h1 boaz=0 boaz@.8,1.2,-80 boaz=held me=kneel me@-.7,1.4,90 boaz^me c:boaz ~heart:0:.6
@3:10 c:me
@3:11 boaz=0 c:boaz
@3:12 boaz=raise c:boaz
@3:14 h5.4 boaz=give me=0 me=give +sack=sk,-.1,1.4,1,0,.0 cam:2.6,1.7,4.4,0,1,1.3 ~grain:.4:.8:4 ~rooster:4:.4`,
  court:`# at=0,-13 clear=13
& boaz -.9 .4 30 sit; kin 1.4 .6 -30 sit; eld -2.6 1.4 70 sit; man*8 0 3.6 2.6 180; old2 3.2 1.6 -80 sit; old3 -3.4 2.6 100 sit
: flatstone -.9 .3 .5; flatstone 1.4 .5 .5; flatstone -2.6 1.3 .5; flatstone 3.2 1.5 .5; flatstone -3.4 2.5 .5
@3:20 cam:-6,3,8,0,1,1,-5,2.6,7,0,1,1 ~murmur:0:.6:9
@3:21 c:boaz
@3:22 c:kin
@3:23 boaz=give c:boaz
@3:24 kin=pushd c:kin
@3:25 kin=0 boaz=0 kin@.7,.8,-90 boaz@-.6,.8,90 kin=give boaz=give +shoes,.05,.8,1,0,1.05 cam:.2,1.5,3.4,0,1,.8 ~leather:.4:.6 ~cloth:1:.4
@3:26 -shoes boaz=raise boaz^0 c:boaz
@3:27 eld=0 eld=raise c:eld ~cheer:4:.4
@3:28 mans=raise c:eld ~cheer:2:.6`,
  obed:`# at=-13,10 clear=11 h=10
& me 1.6 .2 -90; boaz 2.4 1 -100; nao 0 0 60; woman*5 -1 2.8 1.6 170; wom -2 1 90
: baby=b 1.1 .2 1 0 .9
@3:29 me=hug cam:3.6,1.7,4,1.2,1.1,.4 ~baby:.6:.6 ~harp:.3:.5 ~birds:0:.4:6
@3:30 womans=raise wom=raise c:wom ~cheer:.3:.4
@3:31 wom=give c:wom
@3:32 b@.25,.3,0,.95 nao=hug me=0 nao^30 cam:1.6,1.5,2.4,.1,1.1,.1 ~baby:1:.5 ~kidlaugh:4:.4
@3:33 h18.4 to:beth,-10,2 &me,.9,1,0 &boaz,-.6,1,0 &nao,0,.2,0,hug +baby=b2,.1,.5,1,0,.95 &kid1,2.6,2.6,200,dance cam:-3.6,1.8,6,0,1.1,.6,-4,3.2,8,0,1.2,.6 ~harp:.4:.6
@3:34 to:beth,-8,-6 h17 &boy=kid2,0,0,40 +harp,.4,.4,1 +sheep=s1,1.6,-.6,1,30 +sheep=s2,-1.4,.6,1,60 +sheep=s3,2.6,1,1,-40 kid2=sitg cam:2.8,1.5,4.4,.2,.8,0,3.6,2.6,6.4,0,1,0 ~harp:.2:.8:8 ~sheep:1:.4`
 },
 Q:[[['룻은 나오미에게 누구의 하나님을 섬기겠다고 했나요?','어머니의 하나님','모압의 신','자기 자신'],['나오미가 자기를 부르라고 한 이름 "마라"의 뜻은?','괴로움','기쁨','사랑']],
  [['룻이 밭에서 한 일은 무엇인가요?','떨어진 이삭 줍기','양 치기','우물 파기'],['그 밭의 주인은 누구였나요?','보아스','이새','엘리']],
  [['보아스는 어디에서 장로들과 이 일을 정했나요?','성문','왕궁','우물가'],['룻이 낳은 아들의 이름은 무엇인가요?','오벳','사무엘','다윗']]]
}
