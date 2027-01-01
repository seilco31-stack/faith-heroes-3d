{ /*CH*/{n:'요나',sub:'아밋대의 아들 · 선지자',title:'니느웨로 가라',place:'욥바',look:{tunic:0x8a9a8a,sash:0x8a4a2a,hair:0x3a2618,beard:true,mantle:0x3f5a6a,skin:0xcb9562},
  intro:['이스라엘 땅.','나는 요나.\n아밋대의 아들, 선지자다.','하나님이 내게 말씀하셨다.\n원수의 도시 니느웨로 가라고.','나는… 가고 싶지 않다.'],
  pray:['"나는 히브리 사람이요 바다와 육지를 지으신 하늘의 하나님 여호와를 경외하는 자로라." — 요나 1장에서','"구원은 여호와께 속하였나이다." — 요나 2장에서','"주께서는 은혜로우시며 자비로우시며." — 요나 4장에서']}/**/:0,
 cl:{linen:[0x93a291,1,0x9a5a30],mantle:[0x44606f,1,0xc9b68a],sash:0x8a4a2a},
 P:{cap:['선장','m 3f4f6a - b m6a4a30','바다가 부르는군.'],crew:['선원','m 8a6a4a - b','짐을 실읍시다!'],crew2:['선원들','m 6a7a8a 8a3a2a b','어서 타시오.'],merch:['상인','m a8703a 5a3a6a b','다시스로 가는 배라오.'],nin:['니느웨 사람','m 6a4a7a - b m8a3a2a','낯선 사람이군.'],king:['왕','m 5a2a5a - b c m8a2a2a','……'],nino:['니느웨 노인','o 7a6a5a - s','무슨 외침이오?'],ninw:['니느웨 여인','w 8a4a5a d0b080 p1','저 사람이 뭐라고 했지?'],kid:['니느웨 아이','k b8803a','아저씨는 어디서 왔어요?']},
 guard:{tunic:0x5a3a5a,cover:0x8a6a2a,sash:0xc9a03a},
 A:{
  gath:{n:'이스라엘 언덕 마을',k:'hill',r:38,sp:[0,16],set:'house -10 -6 6 5 3.2 0 1; house 12 -8 6 5 3 3; house 18 7 5 5 3 3; well 6 4 1; fire -4 2; writing -6 0 1; bigtree 0 -16 1',pc:'olive wheat oak rocks olive',shop:[14,16],bed:[-14,2],pop:'goat 4 -14 16 5; hen 4 6 0 3; sheep 4 22 -6 5',crowd:[[9,10],[-6,10]],
   npc:[]},
  joppa:{n:'욥바 항구',k:'shore',r:42,sp:[0,20],sea:14,snd:'waves',set:'ship 0 -22 1 90; boat -20 -20.5 1 30; boat 20 -21 1 -20; house -14 8 6 5 3 1; house 15 10 6 5 3 3 1; house 24 0 5 5 3 3; planks 0 -12 1.2; net -8 -10 1.2; net 9 -11 1.2; jar 6 -8; sack 5 -6 1; sack 6 -6.6 1; bigbaskets -6 -5 1; fire -10 2',pc:'palms rocks palms rocks palms',shop:[-6,12],bed:[-14,14],pop:'bird 9 0 -10 10; hen 3 10 6 3; camel 3 22 14 4',crowd:[[-6,2],[8,0],[10,-6],[-12,-6]],
   npc:[['merch',4,9],['cap',2,-9],['crew',-4,-8]]},
  hold:{n:'배 밑층',k:'shore',room:[16,20,6],rr:3.2,sp:[0,4],snd:'shipcreak',set:'hold 0 0 1; sack -2.8 -3 1.1; sack -2.4 -4 1; bigjar 2.8 -2.4 1; bigjar 2.9 -3.4 1; mat -.6 -1.6 1.2; lampsmall 1.8 1.6 1; basket 2.8 2.6 1.2; sack -2.9 3 1',npc:[['cap',1.4,-1,null,{id:'cap2',c:'@storm'}]]},
  sea:{n:'큰 바다',k:'dry',r:34,sp:[0,10],set:'',pc:'',deep:1,npc:[]},
  belly:{n:'물고기 뱃속',k:'shore',room:[34,40,14],rr:5.4,sp:[0,6],snd:'deepsea',set:'belly 0 0 1; bones 3 -3 .6; net -3 4 1; planks -3.4 -3 .8',npc:[]},
  nin:{n:'니느웨',k:'city',r:46,sp:[0,24],set:'wall -34 12 -5 12 5.4; wall 5 12 34 12 5.4; gate 0 12 5 6; palace 0 -26; house -16 0 7 6 4 1 1; house 17 -2 7 6 4 3 1; house -17 -14 7 6 3.6 1; house 18 -16 7 6 3.6 3; pillar -5 -14 4.6; pillar 5 -14 4.6; throne 0 -15; fire -8 -8; fire 8 -8; well 9 4 1.1; statue -9 6',pc:'palms stall cart palms stall',shop:[-14,8],bed:[14,8],pop:'camel 3 24 4 4; goat 3 -24 6 4; bird 6 0 0 9',crowd:[[-8,2],[7,0],[-5,-6],[5,-8],[12,-6],[-12,-6]],
   npc:[['nin',3,4],['nino',-6,3],['ninw',8,-3],['kid',-3,-2]]},
  hill:{n:'니느웨 동쪽 언덕',k:'dry',r:36,sp:[0,14],set:'booth 0 -4 1.1; gourd 0 -4.4 1.1 0 ?@grow,!dry; gourddry 0 -4.4 1.1 0 ?@dry; city -8 -44 1.4; rock 10 -8 1.4; rock -12 -6 1.6; logs 7 4 1',pc:'acacia rocks acacia rocks',pop:'goat 4 16 8 5; bird 4 0 -10 8',npc:[]}
 },
 C:[
  {n:'다시스로 가는 배',a:'gath',rw:8,ret:['belly',0,5,3.14],end:'바다가 잠잠하였다. 여호와께서 큰 물고기를 예비하사 요나를 삼키게 하셨다.',s:[
   {t:'voice',at:[-6,4],r:4,l:'하나님의 말씀 듣기',who:'하나님의 음성',o:'마당에서 하나님의 말씀 듣기',p:['@1:1'],y:'(니느웨라니…)',th:'@1:2'},
   {t:'collect',kind:'sack',pts:[[-8,8],[8,8],[4,-4]],l:'짐 싸기',noun:'짐',o:'몰래 떠날 짐 챙기기',go:['joppa',0,18,3.14]},
   {t:'talk',a:'joppa',npc:'merch',o:'욥바 항구에서 배 알아보기',p:['저기 큰 배가 오늘 다시스로 떠난다오. 땅끝까지 가는 배지.'],y:'@1:4'},
   {t:'talk',a:'joppa',npc:'cap',o:'선장에게 뱃삯 주기',p:['다시스까지 가겠소? 뱃삯은 선불이오.'],y:'여기 뱃삯이 있소',cut:'sail',go:['hold',0,3,3.14]},
   {t:'act',a:'hold',at:[-.6,-1.6],r:2.4,l:'누워 잠자기',o:'배 밑층에 내려가 눕기',cut:'storm',set:'storm'},
   {t:'talk',a:'hold',npc:'cap2',o:'깨우러 온 선장의 말 듣기',p:['@1:10'],y:'(벌떡 일어난다)',cut:'lots'},
   {t:'talk',a:'hold',npc:'cap2',o:'어떻게 해야 할지 말하기',p:['@1:18'],who:1,q:[['@1:20',1,3],['다 같이 기다려 봅시다',0]],wrong:'@1:19',cut:'cast'}]},
  {n:'물고기 뱃속에서',a:'belly',rw:12,ret:['nin',0,22,3.14],end:'요나는 이번에는 도망하지 않았다. 여호와의 말씀대로 일어나 니느웨로 갔다.',s:[
   {t:'reach',at:[0,-4],r:2.6,o:'캄캄한 뱃속을 더듬어 걷기',th:'@2:2'},
   {t:'act',at:[0,0],r:3,l:'하나님께 부르짖기',o:'무릎을 꿇고 하나님께 부르짖기',cut:'cry'},
   {t:'act',at:[2,-3],r:3,l:'계속 기도하기',o:'하나님을 바라보며 기도하기',cut:'deep'},
   {t:'act',at:[0,2],r:3,l:'감사하며 기도하기',o:'감사의 기도 드리기',cut:'land',go:['joppa',0,-4,3.14]},
   {t:'voice',a:'joppa',at:[0,2],r:4,l:'하나님의 말씀 듣기',who:'하나님의 음성',o:'바닷가에서 두 번째 말씀 듣기',p:['@2:14'],q:[['이번에는 말씀대로 가겠습니다',1,3],['다른 배를 찾아보겠습니다',0]],wrong:'@2:15',cut:'togo'}]},
  {n:'니느웨',a:'nin',rw:16,end:'하나님은 니느웨 사람들을 아끼셨다. 요나보다 더 큰 이가 여기 있다.',s:[
   {t:'reach',at:[0,6],r:4,o:'성문을 지나 니느웨로 들어가기',cut:'cry40'},
   {t:'talk',npc:'nin',o:'니느웨 사람에게 전하기',p:['@3:3'],y:'하나님 앞에서 돌이키시오',cut:'fast'},
   {t:'talk',npc:'nino',o:'거리의 노인에게 전하기',p:['무엇이라고 외쳤소? 다시 말해 주시오.'],y:'@3:0',cut:'king',go:['hill',0,12,3.14]},
   {t:'voice',a:'hill',at:[2,6],r:4,l:'하나님께 말하기',who:'하나님의 음성',o:'성읍 동쪽 언덕에서 하나님께 말하기',p:['@3:14'],y:'(대답하지 않고 돌아앉는다)'},
   {t:'act',a:'hill',at:[0,-1.6],r:3.4,l:'초막 그늘에 앉기',o:'초막에 앉아 성읍을 바라보기',cut:'gourd',set:'dry'},
   {t:'voice',a:'hill',at:[0,-1],r:4,l:'하나님의 물음 듣기',who:'하나님의 음성',o:'하나님의 물음에 대답하기',p:['@3:18'],y:'@3:19',cut:'end'}]}
 ],
 S:{
  i_jonah0:`# at=-4,6 clear=12 title
& me 0 0 0
@1:0 cam:-3.4,2,4,0,1.1,0,-2.6,1.8,3.2,0,1.2,0 ~wind:0:.4:5 ~birds:0:.4:5`,
  sail:`# at=0,-10 clear=13 hide=ship
& me 0 3 180; cap 1.6 .6 -30; crew -2 0 60 work; man*5 3 2 2.4 180 work
: ship=sh 0 -12 1 90
@1:3 me=give cam:-5,2.6,7.6,0,1.4,-3,-4,2.4,6.6,0,1.8,-5 ~coins:.6:.7 ~waves:0:.6:9 ~birds:0:.4:8
@1:5 -me -cap -crew -mans sh>36,-26 cam:-8,3,6,4,2,-12,-8,3.4,6,14,2,-18 ~waves:0:.8:6 ~shipcreak:.6:.6
@1:6 to:hold,-.6,-1.6 &me,0,0,0,lie me@0,0,0,.2 cam:1.9,1.5,2.6,0,.4,-.3,1.5,1.3,2.2,0,.4,-.3 ~shipcreak:0:.7:6 ~sleep:.8:.5`,
  storm:`# area=sea at=0,0 clear=0 h=17.6
: ship=sh 0 0 1 20
@1:7 fx:water,.75,.75,1,.3 fx:clouds,16,1 fx:dark,.25 cam:-14,5,16,0,3,0,-13,5,15,0,3,0 ~wind:0:.8:5 ~waves:0:.6:5
@1:8 fx:rain fx:dark,.4 fx:water,.8,1.1,3,.8 fx:bolt shake cam:13,4,16,0,3,0,11,3.6,14,0,3,0 ~storm:0:.9:9 ~thunder:.2:1 ~waves:0:.8:9 ~shipcreak:1:.7
@1:11 sh@0,0,0 &crew,0,0,20,point crew@0,1.6,20,1.6 &man*5,-1,0,1.3,90,throw mans@-1,-.6,90,1.6 shake cam:3.4,4,7.4,0,2.6,.8,3.2,3.8,7,0,2.6,.8 ~shout:.1:.7 ~storm:0:.6:6
@1:12 -crew +jar=j1,2.6,0,1,0,2.4 +sack=s1,2.4,1.6,1,0,2.4 j1>5.4,.6,-.6 s1>5.6,2,-.6 cam:7,4,8,1,2.2,0,6.6,3.8,7.4,1,2.2,0 fx:bolt ~thunder:.4:.9 ~splash:1.6:.9 ~storm:0:.7:7
@1:25 mans=raise cam:2.08,3.17,3.04,-0.71,2.8,1.09,1.8,3.16,2.84,-0.69,2.8,1.09 shake ~storm:0:.9:6 ~murmur:.4:.5
@1:9 to:hold,-.6,-1.6 &me,0,0,0,lie me@0,0,0,.2 &cap,1.8,-.4,-90 cap^me shake cam:2.2,1.7,3.4,.7,.9,-.2,1.9,1.6,3,.7,.9,-.2 ~shipcreak:0:.9:9 ~sleep:.3:.4`,
  lots:`# area=sea at=0,0 clear=0 h=17.6
& me .5 0 -40; crew -.9 1 120; cap 1.1 1.7 200; man*4 -.6 -1.6 1.1 0
: ship=sh 0 0 1
@1:13 fx:water,.9,.9,1,.8 fx:clouds,15,1 fx:rain fx:dark,.35 me@.5,.2,-40,1.6 crew@-.9,1.2,120,1.6 cap@1.1,1.8,200,1.6 mans@-.8,-1.6,0,1.6 cam:3.6,4.2,7.4,0,2.5,.6,3.2,4,6.8,0,2.5,.6 ~storm:0:.7:6 ~murmur:.4:.5
@1:14 crew=point cam:2.6,3.3,2.0,-.8,2.9,1.2 ~stone:.2:.3 ~storm:0:.4:9
@1:15 me=raise cam:-1.4,3.1,2.6,.5,2.95,.2 ~storm:0:.4:8
@1:16 mans=cover cam:3.2,3.8,6,0,2.5,.4 ~thunderfar:.3:.7 ~storm:0:.5:8
@1:17 crew=cover cam:2.4,3.2,2.2,-.8,2.9,1.2 fx:bolt ~thunder:.2:.9 ~storm:0:.5:5`,
  cast:`# area=sea at=0,0 clear=0 h=17.6
& me .9 0 90; crew .2 1.2 120; crew2 .2 -1 60; man*5 -.8 .4 1.2 90
: ship=sh 0 0 1
@1:21 fx:water,1,1,1,1.0 fx:clouds,15,1 fx:rain fx:dark,.35 me@.6,-1.6,0,1.6 crew@-1,1.4,90,1.6 crew2@.9,1.4,-90,1.6 mans@-.8,.6,0,1.6 crew=pull crew2=pull mans=pull shake cam:-9,4.2,10,0,2.4,0,-8.4,4,9.4,0,2.4,0 ~oar:.2:.7 ~storm:0:.9:8 ~waves:0:.8:8
@1:22 crew=raise crew2=raise mans=pray me@1.1,0,90,1.6 cam:-1.6,3.6,5,.4,2.7,.4 fx:bolt ~thunder:.3:.8 ~storm:0:.5:8
@1:23 crew=pushd crew2=pushd mans=0 me=flee me@2.4,0,90,1.5 me@3.4,0,90,.1/.18 fx:norain/.4 fx:noclouds/.4 fx:none/.4 fx:water,1,.8,2,.12/.4 cam:7,3.6,6,1.4,1.8,0,7.4,3.6,6.4,1.4,1.8,0 ~splash:1.6:1 ~plunge:1.8:.8 ~wind:3:.3:5
@1:24 -me -crew2 crew=kneel mans=kneel h17.6 +whale=wh,2,-20,1.0,90,-.4 wh>16,-14,.2 cam:7,4.4,5,7,.6,-16,8,4.6,5,12,.6,-15 ~whale:.4:1 ~waves:0:.4:9 ~harp:4:.4`,
  i_jonah1:`# area=sea at=0,0 clear=0 h=18 title
@2:0 fx:water,3.2,3.2,1,.3 +whale=wh,-10,-6,1,90,3.6 wh>8,-4,3.0 cam:0,6,14,-2,3,-4,0,5.6,13,5,3,-4 ~whale:.3:1 ~waves:0:.7:6
@2:1 to:belly,0,2 fx:nowater h12 fx:dark,.25 &me,0,0,0,lie me@0,0,0,.2 cam:2.6,1.8,4.2,0,.6,0,2,1.4,3.2,0,.5,0 ~deepsea:0:.8:8 ~drip:1:.6 ~heart:2:.6`,
  cry:`# at=0,0 clear=0 h=12
& me 0 0 20 kneel
@2:3 fx:dark,.2 me=pray me=kneel cam:-3.4,2.6,5,0,1.2,0,-2.8,2.2,4.2,0,1,0 ~deepsea:0:.7:6 ~drip:.6:.6
@2:4 me=raise fx:glow,0,5,-3,9,.35 c:me ~deepsea:0:.5:9 ~harp:.4:.5
@2:5 me=cover to:sea,0,0 fx:none fx:water,9,9,1,.3 &me,0,0,0,raise me@0,0,0,4 fx:blue,.55 cam:3,4.6,6,0,5,0,2.6,6.4,5,0,5.2,0 ~bubble:0:.8:8 ~deepsea:0:.8:8`,
  deep:`# at=2,-3 clear=0 h=12
& me 0 0 0 pray
@2:6 fx:dark,.2 fx:glow,0,6,4,10,.4 me=0 me=raise cam:-1.6,1.3,2.8,0,1.6,0,-1.4,1.2,2.4,0,1.7,0 ~deepsea:0:.5:8 ~harp:.2:.5
@2:7 me=slump cam:3.4,3.4,3.4,0,.8,0,3,2.8,3,0,.8,0 ~deepsea:0:.7:9 ~bubble:1:.5
@2:8 me=0 me=pray c:me ~heart:0:.4 ~harp:.3:.5`,
  land:`# at=0,2 clear=0 h=12
& me 0 0 0 pray
@2:9 fx:dark,.2 cam:-2.2,1.7,3.4,0,1.2,0 ~deepsea:0:.6:7
@2:10 me=0 me=raise fx:glow,0,5,0,12,.8 c:me ~harp:.1:.7 ~holy:1:.5:8
@2:11 to:joppa,0,-8 h6.6 fx:none fx:water,.35,.12,5,.2 +whale=wh,0,-12,1,0,.2 &me,0,-5,20,slump me@0,-4,20 me>0,1.4/.35 wh>0,-20,-1/.6 cam:7,3.4,9,0,1,-3,6.4,3,8.4,0,.9,-1 shake ~whale:.1:1 ~splash:.8:1 ~waves:0:.8:7
@2:12 -wh fx:nowater me=lie me@0,1.4,20 me=sitg/.5 cam:2.4,1.4,4.4,0,.5,1.4,2,1.3,4,0,.7,1.4 ~waves:0:.6:6 ~birds:.6:.5`,
  togo:`# at=0,2 clear=12
& me 0 0 0
@2:16 me>1,14 cam:4,2,12,0,1.1,3,5,2.2,17,0,1.1,8 ~steps:0:.6:6 ~birds:0:.4:6
@2:17 to:hill,0,10 h16 &me,0,2,180 me>0,-5 cam:-4,2.4,6,0,1.4,-6,-3.6,3.2,4,0,2,-16 ~wind:0:.5:9 ~steps:0:.4:7
@2:18 me@0,-3,0 me=look c:me ~wind:0:.3
@2:19 h18.4 me@0,-5,180 cam:3,1.4,0,0,1.8,-9,2.6,1.4,-1,0,3,-12 ~harp:.2:.7:9`,
  i_jonah2:`# at=0,18 clear=12 title
& me 0 2 180
@3:2 me>0,-5 cam:-7,2.2,6,0,2.4,-6,-6,2.4,4,0,3,-8 ~murmur:0:.5:8 ~steps:0:.5:7`,
  cry40:`# at=0,5 clear=12
& me 0 0 20; man*7 0 4.6 3.4 180; woman*4 -4 2 1.4 110; kid*2 3.4 2.6 1 230
@3:0 me=raise c:me ~shout:.2:.6
@3:1 me=0 me=point me>4,-7 mans=look cam:-4.6,2.4,-7,1,1.1,0,-3.6,2.4,-8,2,1.1,-3 ~murmur:0:.7:6 ~steps:0:.4:5`,
  fast:`# at=2,3 clear=12
& nin 0 0 20; man*8 0 3.4 3 180; woman*4 -3.4 1.4 1.4 110; me 5 -1 -60
@3:4 mans=slump womans=cover cam:-3.6,2,-3.4,0,1,1.8,-3,1.9,-2.8,0,1,2 ~murmur:0:.6:6
@3:5 nin=raise c:nin
@3:6 nin=kneel mans=kneel womans=kneel +linen=l1,-1.4,1,1 +linen=l2,1.6,1.2,1 fx:dust cam:3.6,3,-4,0,.7,2 ~cloth:.3:.7 ~wind:0:.4:6`,
  king:`# at=0,-13 clear=13
& king 0 -1.6 0; guard2 -2.4 -1 20; guard3 2.4 -1 -20; nin .8 2 190
@3:7 nin=give cam:-3.6,2.2,5.6,0,1.4,-1,-3,2,4.8,0,1.4,-1 ~steps:0:.4:3 ~murmur:0:.4:8
@3:8 king>0,1.4 nin@2,2.4,-120 king=slump/.5 +heap=ash,0,1.2,.35/.45 king=sitg/.6 cam:3.4,2,5,0,.9,1,2.8,1.8,4.4,0,.7,1.2 ~cloth:.6:.8 ~steps:0:.4:3
@3:9 king=0 king=raise c:king
@3:10 king=give c:king
@3:11 -king -nin -guard2 -guard3 to:nin,0,2 h18 &man*12,0,2,4.4,180,kneel &woman*5,-5,1,1.6,150,pray +goat=g1,4.6,2,1,200 +sheep=g2,5.4,1,1,180 fx:glow,0,9,-4,16,.8 cam:0,6.4,-9,0,.8,3,0,5.4,-8,0,.8,3 ~holy:0:.7:9 ~harp:.4:.6
@3:12 to:hill,0,8 h9 &me,0,0,180 me=point cam:3,1.7,3.4,0,1.2,0,2.6,1.6,3,0,1.2,0 ~wind:0:.5:9
@3:13 me^0 me=slump c:me`,
  gourd:`# at=0,-3 clear=11 hide=gourd h=8
& me 0 .2 0 sitg
@3:15 +gourd=gd,0,-1.4,.05 gd%1.15 cam:4,2,5.4,0,1.3,0,3.4,1.9,4.6,0,1.3,0 ~harp:.4:.6 ~birds:0:.4:9 ~leaves:.6:.5
@3:16 h12 -gd +gourddry=gx,0,-1.4,1.15 fx:light,.12 fx:dust me=slump cam:-2.8,1.6,4,0,1,0,-2.4,1.5,3.4,0,.9,0 ~gale:.6:.6:8 ~flies:0:.3:3
@3:17 me=cover c:me ~wind:0:.5:5`,
  end:`# at=0,-1 clear=11 hide=gourd h=17
& me 0 0 180
@3:20 cam:-3,1.9,3.4,0,1.5,-2,-2.6,2.6,4.4,0,2.4,-8 fx:glow,0,9,-26,20,.5 ~holy:0:.6:9 ~harp:.4:.5
@3:21 to:nin,0,0 h9 &kid*6,0,2,2.4,180,dance &woman*4,-3,1,1.4,120,clap &man*4,3.4,1.4,1.4,240,wave +sheep=s1,2,3.4,1,40 +goat=g1,-1.6,4,1,100 cam:-4,2.2,8,0,.9,1,-3.4,2,7,0,.9,1 ~kidlaugh:.1:.7 ~birds:0:.4:7 ~harp:0:.6
@3:22 to:hill,0,4 h18.6 &me,0,0,200 me=look cam:2.4,1.5,3,0,1.4,0,3.4,2.4,5,0,1.6,0 ~harp:0:.7:9 ~wind:0:.3:8`
 },
 Q:[[['요나는 하나님이 가라고 하신 니느웨 대신 어디로 가려고 했나요?','다시스','예루살렘','애굽'],['폭풍이 칠 때 요나는 무엇을 하고 있었나요?','배 밑층에서 자고 있었다','노를 젓고 있었다','물고기를 잡고 있었다']],
  [['요나는 물고기 뱃속에 며칠 있었나요?','밤낮 삼 일','하루','열흘'],['요나가 물고기 뱃속에서 한 일은?','하나님께 기도했다','잠만 잤다','노래를 만들었다']],
  [['니느웨 사람들은 요나의 말을 듣고 어떻게 했나요?','하나님을 믿고 금식했다','요나를 쫓아냈다','비웃었다'],['하나님이 요나에게 그늘을 주려고 준비하신 것은?','박넝쿨','장막','큰 바위']]]
}
