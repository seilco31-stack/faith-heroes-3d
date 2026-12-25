{ /*CH*/{n:'세례 요한',sub:'사가랴의 아들 · 외치는 소리',title:'그 이름은 요한',place:'유대 광야',look:{tunic:0x8a6a44,sash:0x3a2416,hair:0x24170e,beard:true,mantle:0x6a4e30,skin:0xc8925e},
  intro:['유대 광야, 요단 골짜기가 내려다보이는 언덕.','나는 요한.\n제사장 사가랴의 아들이다.','아버지와 어머니는\n내가 태어난 밤 이야기를 자주 들려주셨다.','사백 년의 침묵 끝에\n하나님이 다시 말씀하신 이야기를.'],
  pray:['"광야에서 외치는 자의 소리." — 누가복음 3장에서','"보라 세상 죄를 지고 가는 하나님의 어린 양이로다." — 요한복음 1장에서','"그는 흥하여야 하겠고 나는 쇠하여야 하리라." — 요한복음 3장에서']}/**/:0,
 cl:{linen:[0x94744a,1,0x3a2416],mantle:[0x75573a,1,0x3a2818],sash:0x3a2416},
 P:{zac:['사가랴','o f0e8d6 - m2f4a7d','그 이름은 요한이라.'],eli:['엘리사벳','g 7a6a8a e0d0b8','주께서 큰 긍휼을 베푸셨단다.'],shep:['목동','m 8a7a5a 5a4a3a','빈 들은 밤에 별이 많지요.'],angel:['천사','m ffffff - p0 ae2c878','……'],mary:['마리아','w 6a86a8 e8dcc8','평안하세요!'],kin:['친족 어른','m 6a5a8a 8a5a3a b','아기 이름을 정합시다.'],one:['무리 가운데 한 사람','m b08a4a 5c3a2a b','우리가 무엇을 해야 합니까?'],tax:['세리','m 5a7a5a - b m2a4a3a a c9a03a','선생님, 저도 돌이킬 수 있습니까?'],sol:['군인','m 7a2a22 7a7a82 a8a8a92','우리는 무엇을 해야 합니까?'],lev:['레위인','m f0e8d6 d8c8a0 b','네가 누구냐?'],jes:['예수님','m f0e8d4 - p0 b m7a3f38 h3a2416','……'],and:['안드레','m 5a7a8a - b','선생님, 말씀하십시오.'],dis:['요한의 제자','m 8a7a5a 6a5a4a b','선생님.'],her:['헤롯','m 6a2a4a - b c m3a1a3a a d9b04a','……']},
 guard:{tunic:0x7a2a22,cover:0x8a8a92,sash:0xc9a03a},
 A:{
  wil:{n:'유대 광야',k:'wild',r:42,sp:[0,18],set:'cave -8 -10 1.2; rock 8 -8 2; rock 14 2 1.8; rock -14 4 1.7; fire 2 2; mat -2 3 1; bush 6 6; rock 0 -16 2.4',pc:'rocks acacia rocks rocks',shop:[12,14],bed:[-2,3],pop:'goat 4 14 12 5; bird 5 0 0 9',npc:[['shep',3,8,null,{c:'#1'}]]},
  hill:{n:'유대 산골 · 사가랴의 집',k:'hill',r:40,sp:[0,16],set:'house 0 -10 9 7 3.6 0 1; house -15 -2 6 5 3 1; house 15 -4 6 5 3 3; well 7 4 1; fire -6 2; bigtree -12 12 1; jar 4 -5.6; jar -4 -5.8; wheat 12 10',pc:'olive oak olive rocks',shop:[-6,16],bed:[-15,3],pop:'hen 5 4 0 3; goat 3 -20 10 4; bird 5 0 4 8',crowd:[[8,8],[-9,6]],npc:[['zac',2,-3,null,{c:'#1'}],['eli',-2.4,-3.4,null,{c:'#1'}]]},
  holy:{n:'성소 안',k:'city',like:'hall',room:[12,18,7],rr:5,sp:[0,6],set:'veil 0 -6.4 1.2; menorah -3.4 -2 1.2; table 3.6 -2 .8; breads 3.6 -2 1 0; incense 0 -4 1',npc:[]},
  tem:{n:'예루살렘 성전 뜰',k:'city',r:40,sp:[0,20],set:'temple 0 -18 1; pillar -3.4 -6 5; pillar 3.4 -6 5; altar -9 4 1.2; altarfire -9 4 1.2',pc:'columns palms',npc:[]},
  jor:{n:'요단 강',k:'green',r:48,sp:[0,20],set:'river 0 -4 1; rock -12 5 1.7; rock 13 6 1.5; bush -7 3.6; bush 8 3.4; bush -16 2; bigtree 18 10 1; tentbig -18 16 1; fire -12 15',pc:'palms rocks palms olive rocks',shop:[16,20],bed:[-18,16.6],pop:'bird 8 0 -2 10; goat 3 20 18 4',crowd:[[-6,8],[6,9],[-9,11],[10,12],[-3,14],[4,15]],
   npc:[['one',-3,5,null,{c:'#2,!share'}],['tax',3,5.4,null,{c:'#2,@share,!tax'}],['sol',5,7,null,{c:'#2,@tax,!came'}],['lev',-2,9,null,{c:'#2,@came'}],['and',3,8,null,{c:'#3,!go'}],['dis',-3,9,null,{c:'#3,@go'}]]},
  cell:{n:'헤롯의 감옥',k:'city',like:'prison',room:[9,9,4],rr:2.8,sp:[0,1.5],set:'mat -2.4 -2 1; jar 2.6 -2.6 .8',npc:[['dis',.8,-.4,null,{id:'dis2',c:'#3'}]]},
  pal:{n:'헤롯의 궁',k:'city',like:'hall',room:[18,18,6.6],rr:8,sp:[0,6],set:'throne 0 -5.6 1.2; torch -4 -6 1; torch 4 -6 1; banquet -5 1 .9 90; banquet 5 1 .9 90',npc:[]},
  gal:{n:'갈릴리',k:'green',r:34,sp:[0,12],set:'house -12 -6 6 5 3 1; house 12 -6 6 5 3 3; bigtree 0 -14 1',pc:'olive wheat olive',npc:[]}
 },
 C:[
  {n:'그 이름은 요한',a:'wil',rw:10,ret:['wil',0,16,3.14],end:'하나님의 새 말씀을 기다리던 사백 년이 끝나 가고 있었다.',s:[
   {t:'collect',kind:'wood',pts:[[9,4],[-9,6],[6,-4]],l:'마른 나무 줍기',noun:'나무',o:'광야에서 불 피울 나무 줍기'},
   {t:'talk',npc:'shep',o:'목동과 이야기하기',p:['요한, 당신은 왜 집을 두고 이런 빈 들에서 지내시오?'],y:'내가 태어난 이야기를 들려드리지요',cut:'zac',go:['hill',0,12,3.14]},
   {t:'talk',a:'hill',npc:'eli',o:'(지난날) 어머니의 이야기 듣기',p:['네 아버지가 말을 못 하게 되신 뒤, 내게 기적이 일어났단다.'],y:'어머니, 그다음은요?',cut:'mary'},
   {t:'talk',a:'hill',npc:'zac',o:'(지난날) 아버지에게 이름의 뜻 듣기',p:['사람들은 모두 네 이름을 사가랴라 하자고 했지. 내가 서판에 무엇이라 썼겠느냐?'],q:[['요한입니다',1,2],['사가랴입니다',0]],wrong:'(천사가 일러 준 이름이 있었다고 하셨다.)',cut:'name',go:['wil',0,10,3.14]},
   {t:'act',a:'wil',at:[4,-2],r:4,l:'빈 들에서 기도하기',o:'요단 골짜기를 바라보며 기도하기',cut:'wait'}]},
  {n:'광야의 외치는 소리',a:'wil',rw:14,ret:['jor',0,16,3.14],end:'"내가 보았기에, 이분이 하나님의 아들이심을 증언한다."',s:[
   {t:'act',at:[2,4],r:4,l:'하나님의 말씀에 귀 기울이기',o:'빈 들에서 하나님의 말씀 듣기',cut:'word',go:['jor',0,18,3.14]},
   {t:'act',a:'jor',at:[0,4],r:4,l:'회개하라고 외치기',o:'요단 강가에서 외치기',cut:'preach'},
   {t:'talk',a:'jor',npc:'one',o:'무리의 물음에 대답하기',p:['@2:13'],y:'@2:14',set:'share'},
   {t:'talk',a:'jor',npc:'tax',o:'세리의 물음에 대답하기',p:['@2:16'],q:[['@2:18',1,3],['너 같은 사람은 돌아가라',0]],wrong:'(누구든지 돌이키면 하나님께 나아올 수 있다.)',set:'tax'},
   {t:'talk',a:'jor',npc:'sol',o:'군인의 물음에 대답하기',p:['@2:19'],y:'@2:20',cut:'jesus',set:'came'},
   {t:'talk',a:'jor',npc:'lev',o:'예루살렘에서 온 레위인에게 대답하기',p:['@2:32'],y:'@2:33'},
   {t:'talk',a:'jor',npc:'lev',o:'자신이 누구인지 말하기',p:['@2:34'],q:[['@2:35',1,3],['내가 바로 그리스도다',0]],wrong:'(나는 그분보다 앞서 보냄 받은 사람일 뿐이다.)',cut:'lamb'}]},
  {n:'그는 흥하여야 하겠고',a:'jor',rw:16,ret:['jor',0,16,3.14],end:'예수께서는 요한을 "켜서 비추는 등불"이라고 하셨다.',s:[
   {t:'talk',npc:'and',o:'제자 안드레와 이야기하기',p:['@3:2'],q:[['저분을 따라가라',1,3],['내 곁에 있어라',0]],wrong:'(내 일은 사람들이 저분께 가도록 길을 여는 것이다.)',cut:'follow',set:'go'},
   {t:'talk',npc:'dis',o:'속상해하는 제자의 말 듣기',p:['@3:9'],y:'@3:11',cut:'joy'},
   {t:'act',at:[8,12],r:5,l:'헤롯에게 옳은 말 하기',o:'헤롯의 잘못을 꾸짖기',cut:'herod',go:['cell',0,1.4,3.14]},
   {t:'talk',a:'cell',npc:'dis2',o:'찾아온 제자에게 부탁하기',p:['@3:20'],y:'@3:21',cut:'ask'},
   {t:'act',a:'cell',at:[0,-1],r:3,l:'감옥에서 감사 기도하기',o:'감옥에서 감사 기도하기',cut:'lampend'}]}
 ],
 S:{
  i_baptist0:`# at=3,4 clear=13 title
& me 0 0 200
@1:0 me=gaze cam:-4,2.4,5,0,1.4,-1,-3,2.2,4,0,1.8,-4 ~wind:0:.8:9`,
  zac:`# area=hill at=0,0 clear=12 h=9
& zac -.6 0 60; eli .7 .2 -70
@1:1 cam:-3,1.9,4,0,1.3,0,-2.5,1.8,3.4,0,1.3,0 ~birds:0:.4:8
@1:2 eli=pray cam:2.4,1.7,2.6,0,1.35,0,2,1.6,2.2,0,1.4,0 ~harp:0:.4:8
@1:3 -eli to:holy,0,0 h12 &zac,0,4,180 zac>0,0 cam:-2.6,2,5.6,0,1.4,0,-2,1.8,3.4,0,1.4,-2 ~steps:0:.4:4 ~harp:.4:.3
@1:4 c:zac
@1:6 zac=look cam:-.6,1.8,3.4,-1.4,1.3,-3,.6,1.8,3.2,1.4,1.3,-3 ~fire:0:.3:9
@1:7 zac=work zac>0,-2 fx:smoke,0,1.2,-4,.9 fx:glow,1.6,3,-4,5,.8 &angel,1.5,-4,-30,raise cam:-2.4,1.8,1.4,.6,1.4,-3.4,-2,1.7,.8,.7,1.45,-3.4 ~holy:0:.8:7
@1:8 zac=0 zac=cover c:zac ~heart:0:.6
@1:9 zac=0 angel=0 angel=give c:angel ~holy:0:.5:9
@1:11 cam:.4,1.6,-.2,1.4,1.5,-4,.6,1.6,-.7,1.4,1.55,-4 ~holy:0:.5:9
@1:12 zac=give c:zac
@1:13 angel=raise c:angel ~holy:0:.6:8
@1:14 angel=point cam:-1.8,1.7,-.4,.7,1.4,-3,-1.5,1.65,-.8,.8,1.4,-3 ~holy:0:.5:9
@1:16 -angel fx:none to:tem,0,10 h10 &zac,0,-3,0,wave &man*10,0,2,3,180,look cam:-3.4,2,4,0,1.4,-2,-2.8,1.9,3,0,1.4,-3 ~murmur:0:.7:7`,
  mary:`# area=hill at=0,0 clear=12 h=10
& eli 0 -2 0 work; mary 5 8 220
@1:19 cam:-2.8,1.8,1.6,0,1.2,-2,-2.4,1.7,1,0,1.2,-2 ~birds:0:.4:8
@1:20 eli=0 eli=pray c:eli ~harp:0:.5
@1:23 eli=0 mary>.9,-.7 eli^mary cam:-3.4,2,5.4,1,1.2,2,-3,1.9,4,.4,1.2,-.4 ~steps:0:.6:6 ~birds:0:.4
@1:24 mary=wave mary^eli c:mary
@1:26 mary=0 eli=hug c:eli ~harp:0:.6:9 ~holy:.6:.3
@1:27 eli=0 eli=raise cam:2.6,1.7,1.4,.4,1.3,-1.3,2.2,1.6,.9,.4,1.35,-1.3 ~harp:0:.5:9
@1:29 eli=0 mary=hug eli=hug cam:-3.6,2.2,3,.4,1.2,-1.4,-4.2,2.5,4,.4,1.2,-1.4 ~wind:0:.3 ~birds:0:.4`,
  name:`# area=hill at=0,0 clear=12 h=10
& zac -1 -1.8 40; eli 1 -2 -30; kin .2 .8 180; woman*4 -2.6 1.2 1.2 150; man*5 2.6 1.2 1.4 200
: swaddle=bb 1 -1.72 1 90 1.0
@1:30 eli=hug womans=clap cam:-3.6,2,4,0,1.2,-1,-3,1.9,3,.3,1.2,-1.2 ~baby:.4:.7 ~cheer:1:.5
@1:32 womans=0 c:kin
@1:33 c:eli
@1:36 zac=work +letter=lt,-.8,-1.45,1.6,0,1.1 cam:.2,1.7,.4,-.9,1.2,-1.8,0,1.6,0,-.9,1.2,-1.8 ~wood:.3:.4 ~scroll:1:.4
@1:37 kin=raise mans=look womans=raise cam:3,1.9,-3.6,.2,1.2,.8,2.6,1.8,-3.2,.2,1.2,.8 ~murmur:0:.8
@1:38 -lt zac=0 zac=raise fx:glow,0,5,-2,8,.5 c:zac ~harp:0:.6 ~holy:.4:.5
@1:40 kin=0 mans=pray womans=pray cam:-2.6,1.7,1.4,-.6,1.4,-1.8,-2.2,1.6,.8,-.7,1.45,-1.8 ~harp:0:.5:9
@1:42 zac=0 zac^eli zac=give cam:.2,1.7,.9,.2,1.25,-1.8,.1,1.6,.4,.2,1.25,-1.8 ~baby:.4:.4 ~harp:0:.5:9
@1:43 h6.6 zac=raise cam:3.4,2.2,3.4,0,1.3,-1.6,4,3,4.4,0,1.5,-1.6 ~holy:0:.6:9 ~rooster:.4:.4`,
  wait:`# at=4,-2 clear=10 h=18.4
& me 0 0 200 gaze
@1:44 cam:-3,2,3.6,0,1.4,0,-2.6,1.8,3,0,1.6,-1 ~wind:0:.6:9
@1:45 me=0 me=look cam:2.6,1.7,-2.4,0,1.45,0,2.2,1.6,-2,0,1.5,0 ~wind:0:.5:9
@1:46 me=raise c:me ~harp:0:.5:8
@1:47 cam:0,2.4,4,0,1.6,-3,0,3.6,6,0,1.4,-6 fx:glow,-3,6,-14,16,.5 ~wind:0:.6:9 ~holy:.6:.5`,
  i_baptist1:`# area=pal at=0,0 clear=9 h=12 title
& her 0 -4.4 0 sit; guard2 -2.6 -3.4 30; guard3 2.6 -3.4 -30; man*6 -3 1 1.6 60
@2:0 her@0,-4.5,0,.5 cam:-3,2.4,5,0,1.4,-3,-2.4,2.2,3.6,0,1.4,-3.6 ~murmur:0:.5:9
@2:1 -her -guard2 -guard3 -mans to:wil,2,4 h6.6 &me,0,0,180,kneel cam:3.4,2,3.4,0,1,0,3,1.8,2.8,0,1,0 fx:glow,0,7,-5,11,.5 ~wind:0:.6 ~holy:.4:.6:6`,
  word:`# at=2,4 clear=11 h=7.6
& me 0 0 180
@2:2 fx:glow,0,7,-5,11,.5 me=raise cam:-3,2,-3.4,0,1.4,0,-2.6,1.9,-3,0,1.5,0 ~holy:0:.7:9 ~wind:0:.3
@2:3 me=0 me=point c:me ~wind:0:.5:9
@2:4 fx:none me=0 me=eat +jar=j1,.7,-.3,.7 cam:1.8,1.2,-2.2,0,.7,0,1.5,1.1,-1.8,0,.75,0 ~locust:.2:.5 ~flies:1:.4
@2:5 -j1 me=0 me=look cam:-3.6,2.4,4,0,1.3,0,-3,2.2,3.4,0,1.4,-1 ~wind:0:.5:9
@2:6 me=0 me>3,-8 cam:-3,2,4,0,1.3,-1,-2.6,2,1,1,1.3,-5 ~steps:0:.6:6`,
  preach:`# at=0,5 clear=12 h=9
& me 0 -2 0; man*12 -1 4 3.4 180; woman*6 5 3 2 200; tax 3 2.4 -140; sol 4.4 1.6 -120
@2:7 me=raise cam:-4,2.2,6.4,0,1.4,-1,-3.4,2,5.4,0,1.4,-2 ~river:0:.6:9 ~birds:0:.4:9
@2:8 cam:4.6,3,-5,0,1.1,4,5,3.4,-6,0,1.1,4 ~murmur:0:.6:8 ~steps:0:.4
@2:9 me=point c:me ~wind:0:.3
@2:10 me=0 me=point cam:2.4,1.6,1,0,1.45,-2,2,1.55,.4,0,1.5,-2 +stonepile=sp,-1.4,-1.4,.7
@2:11 -sp mans=slump womans=hug c:me ~chop:.4:.7 ~thunderfar:2:.4
@2:12 mans=0 womans=0 -mans &man*8,3,3,3,180 to:jor,0,2 &me,0,-3.4,90 me@0,-3.4,90,-.6 &one,1.1,-3.4,-90,bow one@1.1,-3.4,-90,-.6 me=give cam:-3,1.8,1,.5,.8,-3.4,-2.4,1.6,.2,.5,.8,-3.4 ~splash:.4:.8 ~river:0:.7:8`,
  jesus:`# at=0,4 clear=12 h=10
& me -.8 0 60; man*10 -4 3 2.8 160; woman*5 5 4 1.8 210; jes 7 5 -110
@2:21 mans=look cam:-3,2,-3.4,-.6,1.2,1.4,-2.6,1.9,-3,-.6,1.2,1.4 ~murmur:0:.7:7
@2:22 me=raise c:me ~river:0:.4:9
@2:23 me=0 me^jes jes>.8,.6 cam:-2,1.9,-3,2,1.3,1.6,-1.6,1.8,-2.6,.4,1.3,.5 ~steps:0:.5:6 ~harp:.4:.5:8
@2:24 me=bow me=0/1.4 c:me
@2:25 jes^me jes=give c:jes ~harp:0:.4:8
@2:26 jes=0 to:jor,0,-3.4 &jes,.5,0,90 jes@.5,0,-90,-.6 &me,-.5,0,90,give me@-.5,0,90,-.6 -mans -womans cam:-2.6,1.7,3.8,0,.9,0,-2,1.5,3,0,.9,0 ~splash:.4:.7 ~river:0:.7
@2:27 me=0 jes=raise jes@.5,0,-90,-.55 fx:glow,.3,7,-2,12,1 +dove=dv,2.4,-1.4,1.4,-60,5 dv>.5,0,1.55 cam:-3,1.5,3.4,.2,1.05,0,-2.6,1.3,3,.2,1.2,0 ~holy:0:.9:9 ~harp:1:.6 ~splash:.2:.5
@2:28 me=kneel me@-.5,0,90,-.45 cam:3.2,1.3,3.4,.2,1,0,3.8,1.2,4.6,.2,1.6,0 ~holy:0:.9:9
@2:30 -dv -glow to:wil,0,8 &jes,0,2,180 -me jes>0,-8 cam:-3.4,2.2,6,0,1.3,1,-3.4,2.4,5,0,1.3,-5 ~wind:0:.8:7 ~steps:0:.4:5`,
  lamb:`# at=0,6 clear=12 h=10
& me 0 0 0; lev 1.2 1.8 200; man*8 -3 3 2.4 160; and 2.4 .4 -110; jes 9 -1 -90
@2:36 me=point cam:-2.4,1.8,3.4,0,1.4,0,-2,1.7,2.8,0,1.45,0
@2:38 h8.4 -lev me=0 me^90 jes>4,-.6 cam:-3,1.9,1.4,3,1.3,-.6,-2.4,1.8,1.1,3,1.3,-.6 ~harp:0:.5:8 ~birds:0:.4:8
@2:39 me=point c:me ~holy:.2:.5 ~harp:0:.4
@2:40 me=0 me=raise cam:6.4,1.8,1.6,1.6,1.3,-.4,6,1.7,1.4,1.8,1.35,-.4 ~harp:0:.5:9
@2:41 me=0 me=raise jes=look cam:-1.6,1.7,1.8,1.4,1.4,-.4,-1.8,1.8,2.2,1.4,1.45,-.4 fx:glow,4,6,-1,9,.4 ~holy:0:.6:8`,
  i_baptist2:`# at=0,8 clear=12 h=8.4 title
& me -.6 0 60; and .8 .4 60; dis -.8 1.4 60; jes 8 -2 -90
@3:0 jes>4,-3 cam:-3.6,2.2,4,1,1.3,-.6,-3,2,3.2,1.4,1.3,-.8 ~river:0:.5:9 ~birds:0:.4:9
@3:1 me=point c:me ~harp:0:.5:7`,
  follow:`# at=0,8 clear=12 h=9
& me -.6 0 60 give; and .8 .4 120; dis=d2 1.4 1.2 120; jes 5 -2 90
@3:3 c:me ~harp:0:.4:8
@3:4 me=0 me=look jes>12,-3 and>8,-1.4 d2>7,-.6 cam:-3,2,2.4,1.6,1.3,-.8,-3,2.2,2.6,4,1.3,-1.4 ~steps:0:.6:7 ~harp:0:.5:8
@3:5 -jes -me -d2 to:gal,0,2 &and,-.6,0,90,point &man4,1,.2,-90 cam:-2.6,1.8,3.2,.2,1.3,0,-2.2,1.7,2.6,.2,1.3,0 ~birds:0:.4
@3:7 -and -man4 to:jor,0,2 &me,0,-3.4,90,give me@0,-3.4,90,-.6 &one,1.1,-3.4,-90,bow one@1.1,-3.4,-90,-.6 &man*8,1,3,2.6,180 cam:4,2.2,2.4,.4,.8,-3.2,3.4,2,1.6,.4,.8,-3.2 ~river:0:.7:9 ~splash:.4:.6`,
  joy:`# at=-3,9 clear=11 h=16
& me -.7 0 80; dis .8 .2 -90; man4 1 1.3 -120
@3:10 cam:-3,2,3.6,0,1.3,.2,-2.4,1.8,3,0,1.35,.2 ~river:0:.5:9
@3:12 me=raise c:me ~harp:0:.6:9
@3:13 h18.4 me=0 me=look fx:glow,-2,6,-8,14,.5 cam:2.2,1.6,-1.6,-.6,1.45,0,1.8,1.55,-1.2,-.6,1.5,0 ~harp:0:.5:8 ~holy:.6:.5`,
  herod:`# area=pal at=0,0 clear=9 h=12
& her 0 -4.4 0 sit; woman2 1.7 -4 -10; guard2 -2.6 -3.4 30; guard3 2.6 -3.4 -30; me 0 1 180
@3:14 her@0,-4.5,0,.5 cam:-3,2,2.4,.4,1.4,-3.4,-2.4,1.9,1.6,.5,1.4,-3.8 ~murmur:0:.4:6
@3:15 me=point c:me
@3:16 her=point guard2>-.8,.6 guard3>.8,.6 me=0 me=bound cam:2.8,2,-2.6,0,1.3,.6,2.4,1.9,-2.2,0,1.3,.8 ~steps:.2:.7:3 ~chain:1.6:.8
@3:17 her=0 -me -guard2 -guard3 her=look c:her ~thunderfar:.4:.4
@3:18 -her -woman2 to:cell,0,0 h12 &me,0,0,0,sitg &dis,1.6,.6,-100,point cam:-2.4,1.9,3,.4,.9,0,-2,1.8,2.6,.4,.9,0 ~drip:0:.5:8 ~chain:0:.4
@3:19 me=0 me=raise c:me ~harp:0:.5:9`,
  ask:`# at=0,0 clear=6 h=12
& me -.4 -.4 60; dis 1 .4 -110; man4 1.8 1 -120
@3:22 dis>3,3 man4>3.4,3 cam:-2.2,1.8,-2,.4,1.2,.4,-2,1.7,-1.6,.6,1.2,.8 ~steps:.2:.6:3 ~gate:2:.5
@3:23 dis@1,.4,-110 man4@1.8,1,-120 cam:-2.4,1.9,2.8,.4,1.2,.2,-2,1.8,2.3,.4,1.2,.2 ~steps:0:.5:2
@3:24 dis=give c:dis
@3:25 -me -dis -man4 to:gal,0,2 h10 &jes,0,0,20,give &man5=bl,1.1,.8,-130,raise &man6=lm,-1.6,1.2,60,dance &kid2,-.6,1.4,160,cheer &woman*5,2.6,1.8,1.4,-130,pray cam:-3,2,4.6,0,1.3,.4,-2.4,1.9,3.8,0,1.3,.4 ~harp:0:.7:9 ~holy:.4:.6 ~cheer:2:.5
@3:27 -jes -bl -lm -kid2 -womans to:cell,0,0 h12 &me,-.4,-.4,60,look &dis,1,.4,-110,give cam:-2.2,1.7,1.8,.2,1.3,0,-1.8,1.6,1.4,.2,1.35,0 ~drip:0:.3
@3:28 me=0 c:me ~harp:0:.4`,
  lampend:`# at=0,0 clear=6 h=12
& me 0 -.6 0 kneel
@3:29 fx:glow,0,3.4,-3,6,.5 me=0 me=raise c:me ~harp:0:.6:8 ~holy:.4:.5
@3:30 -me to:pal,0,0 &her,0,-4.4,0,sit her@0,-4.5,0,.5 &man*8,-3.4,1,1.8,90,clap &man*8=m2,3.4,1,1.8,-90,clap &woman2,1,-2,180 cam:-2.6,2.2,4.4,.2,1.3,-3,-2,2,3.4,.3,1.3,-3.6 ~tamb:0:.5:7 ~laugh:.4:.5 ~thunderfar:3:.5
@3:31 mans=0 m2=0 her=slump c:her ~heart:.2:.6
- t4 -her -mans -m2 -woman2 to:cell,0,0 +lampsmall=lm,0,0,1.6,0,.1 fx:dark,.2 cam:.8,1,2.4,0,.4,0,.5,.7,1.7,0,.3,0 ~wind:0:.5
@3:32 fx:none -lm to:wil,-6,-3 h18.2 &dis,0,0,180,slump &man*5,0,1,1.6,180,slump cam:3.6,2.2,5,0,1.1,-1,4,2.6,6,0,1.4,-2 ~wind:0:.7:8
@3:33 -dis -mans to:gal,0,2 h18 &jes,0,0,180,look cam:-2.2,1.7,-2.6,0,1.5,0,-1.8,1.65,-2.1,0,1.55,0 ~wind:0:.4 ~waves:0:.3
@3:34 jes=0 -jes to:jor,0,6 h6.6 +lampsmall=lm,0,1.2,2.4,0,0 fx:glow,0,5,-14,18,.7 cam:.8,1,4,0,.6,0,0,2.4,5.4,0,1.6,-4 ~river:0:.6:9 ~harp:0:.7:9 ~holy:.8:.5`
 },
 Q:[[['사가랴가 말을 못 하게 된 까닭은 무엇인가요?','천사의 말을 믿지 못해서','병이 들어서','화가 나서'],['사가랴가 서판에 쓴 이름은 무엇인가요?','요한','사가랴','엘리야']],
  [['요한이 입은 옷은 무엇으로 만든 것인가요?','낙타털','비단','세마포'],['요한은 예수님을 보고 무엇이라 했나요?','하나님의 어린 양','나의 제자','이스라엘의 장군']],
  [['요한은 제자들이 예수님께 가는 것을 어떻게 여겼나요?','크게 기뻐했다','화를 냈다','막았다'],['예수님은 요한을 무엇이라고 하셨나요?','켜서 비추는 등불','높은 산','큰 바다']]]
}
