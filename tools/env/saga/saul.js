{ /*CH*/{n:'사울',sub:'기스의 아들 · 이스라엘 첫 왕',title:'순종이 제사보다',place:'기브아',look:{tunic:0x6a2f34,sash:0xc9a03a,hair:0x1c120c,beard:true,mantle:0x3f2a4c,skin:0xc9965f},
  intro:['베냐민 땅, 기브아.','나는 사울.\n기스의 아들이다.','사람들은 내 키가 크고\n모습이 준수하다고 말한다.','하지만 나는 가장 작은 지파의\n가장 작은 집안 사람일 뿐이다.'],
  pray:['"하나님이 너와 함께 하시느니라." — 사무엘상 10장에서','"여호와께서 오늘 이스라엘 중에 구원을 베푸셨음이니라." — 사무엘상 11장에서','"순종이 제사보다 낫고 듣는 것이 숫양의 기름보다 나으니." — 사무엘상 15장에서']}/**/:0,
 tall:1.17,
 cl:{linen:[0x73343a,2,0x3a1a1e,0xc9a03a],mantle:[0x453056,1,0xc9a03a],sash:0xc9a03a},
 P:{sam:['사무엘','o e0d6bc - m6a5a48 z1.02 Hsamuel','여호와의 말씀을 들으십시오.'],kish:['기스','o 9a7a4a 5a3a2a b m5a4a3a','내 아들아, 부탁한다.'],serv:['종','m 9a8a5a -','어디든 따라가겠습니다.'],elder:['장로','o 8a6a4a 5a3a2a b m4a4a5a s','왕이 있어야 합니다.'],girl:['소녀','w b0605a e8c890 p1 z.94','물 길으러 가는 길이에요.'],peo:['백성','m b08a4a 5c3a2a b','왕이시여!'],jon:['요나단','m 4a6a8a - m2f3f5a','아버지, 준비되었습니다.'],mess:['전령','m 8a8a5a d8c8a8','야베스에서 왔습니다.'],pass:['어떤 사람','m 8a8a5a d8c8a8','무슨 일이십니까?'],agag:['아각','m 7a2a3a - b c m2a2a3a','……'],ken:['겐 사람','m a8844a 5a6a3a b','길을 떠나겠습니다.'],sol:['이스라엘 군사','m 6a5a4a 4a4a52 b','명령만 내리십시오.']},
 guard:{tunic:0x4a5a3a,cover:0x7a3a2a,sash:0xb08a3a},
 A:{
  gib:{n:'기브아',k:'hill',r:42,sp:[0,18],set:'house -10 -6 7 6 3.6 0 1; house 12 -8 6 5 3 3; house 18 6 5 5 3 3 1; tower -18 8 3; well 6 4 1; jar 7.6 3; fire -4 2; trough 10 8 1; yoke -14 14 1; plough -11 15 1; bigtree 2 -18 1',pc:'olive wheat oak wheat rocks',shop:[14,18],bed:[-14,2],pop:'goat 4 -16 18 5; hen 4 4 -2 3; sheep 4 20 -4 5',crowd:[[9,10],[-6,10],[14,0]],
   npc:[['kish',-4,-1,null,{c:'#1'}],['serv',4,9,null,{c:'#1'}],['peo',3,1,null,{c:'#2'}],['mess',7,9,null,{c:'#2,!called'}],['sol',-6,10,null,{c:'#2'}],['sam',-1,7,null,{c:'#3',id:'seer3'}],['sol',5,7,null,{c:'#3',id:'sol3'}]]},
  zuph:{n:'숩 땅의 성읍',k:'town',r:42,sp:[0,20],set:'wall -24 -6 -4 -6 4.4; wall 4 -6 24 -6 4.4; gate 0 -6 4 5.2; well 8 8 1.1; trough 11 8 1; house -10 -16 6 5 3 0 1; house 10 -17 6 5 3.2 0; altar 0 -20 1; longtable -5 -21 1; fire 5 -20; house -15 8 6 5 3 1',pc:'palms olive cart olive palms',shop:[-9,14],bed:[-14,14],pop:'goat 4 16 14 5; hen 4 -6 6 3; camel 3 18 0 4',crowd:[[-8,2],[10,-1],[-4,-12],[5,-13]],
   npc:[['serv',2,18,null,{id:'serv2'}],['girl',5,8],['sam',1,-10,null,{id:'seer'}]]},
  gil:{n:'길갈',k:'dry',r:44,sp:[0,22],set:'altar 0 -10 1.1; stonepile 9 -9 1; tentbig -16 -8 1; tentbig 17 -4 1; tentbig -20 8 .9; tentbig 22 10 .9; fire 6 4; fire -10 4; sheep 13 11 9 0 ?#3; rock 20 -18 1.6; pillarstone 12 -18 1.2',pc:'palms rocks acacia palms rocks',shop:[-14,18],bed:[17,-3.4],pop:'sheep 5 -4 14 4; bird 5 0 0 6; camel 3 24 0 4',crowd:[[-8,8],[-5,6],[9,2],[-12,0],[5,12]],
   npc:[['peo',4,12,null,{id:'peo2',c:'#2'}],['jon',-4,12,null,{c:'#2'}],['sol',6,8,null,{id:'sol2',c:'#2'}],['sam',-1,-5,null,{id:'seer4',c:'#2,!wait'}],['sam',0,6,null,{id:'seer5',c:'#3'}]]},
  ama:{n:'아말렉 광야',k:'dry',r:44,sp:[0,22],set:'tentbig -12 -8 1; tentbig 4 -14 1; tentbig 15 -6 1; tentbig 22 8 .9; tentbig -22 4 .9; fire -4 -4; fire 9 -9; sheep -14 12 8; well 12 10 1; rock -8 16 1.5; rock 24 -18 1.8',pc:'acacia rocks acacia rocks',shop:[-20,18],bed:[-12,-6.4],pop:'camel 7 0 -20 9; goat 5 18 14 5',crowd:[[-6,18],[6,19],[-3,20]],
   npc:[['ken',-4,8],['sol',4,17,null,{id:'sol4'}]]}
 },
 C:[
  {n:'왕을 구하는 백성',a:'gib',rw:8,ret:['gib',0,14,3.14],end:'사울이 기브아 집으로 갈 때에 하나님께 마음이 감동된 용사들이 그와 함께 갔다.',s:[
   {t:'talk',npc:'kish',o:'아버지 기스에게 가기',p:['암나귀들이 길을 잃었구나. 종 하나를 데리고 가서 찾아오너라.'],y:'네, 다녀오겠습니다',cut:'lost'},
   {t:'reach',at:[-22,20],r:6,o:'들에 나가 암나귀 찾기'},
   {t:'reach',at:[22,16],r:6,o:'동쪽 언덕 찾아보기',th:'@1:9'},
   {t:'talk',npc:'serv',o:'종과 이야기하기',p:['@1:10'],y:'@1:11',cut:'silver',go:['zuph',0,17,3.14]},
   {t:'talk',a:'zuph',npc:'girl',o:'물 길으러 나온 소녀에게 길 묻기',p:['@1:17','@1:18'],y:'고맙소. 어서 올라가겠소',cut:'gate'},
   {t:'talk',a:'zuph',npc:'seer',o:'성읍에 올라가 선견자 만나기',p:['@1:25'],q:[['@1:26',1,3],['역시 내가 왕이 될 사람이지',0]],wrong:'(나는 가장 작은 지파의 작은 사람이다. 겸손히 듣자.)',cut:'oil'},
   {t:'talk',a:'zuph',npc:'seer',o:'사무엘이 알려 주는 표징 듣기',p:['@1:28','@1:29','@1:30','@1:31'],y:'말씀하신 대로 하겠습니다',cut:'spirit'},
   {t:'act',a:'zuph',at:[-12,2],r:4.5,l:'짐 보따리 사이에 숨기',o:'왕을 뽑는 날, 짐 사이로 몸을 숨기기',cut:'king'}]},
  {n:'암몬을 물리치다',a:'gib',rw:12,ret:['gil',0,18,3.14],end:'여호와께서 자기 마음에 합한 사람을 구하여 백성의 지도자로 세우셨다.',s:[
   {t:'talk',npc:'peo',o:'우는 백성에게 까닭 묻기',p:['@2:3'],y:'그들을 구하러 가자',cut:'call',set:'called'},
   {t:'collect',kind:'sack',pts:[[-8,12],[4,-4],[13,13]],l:'군사 물자 모으기',noun:'물자',o:'베섹으로 모일 군사들의 물자 모으기'},
   {t:'talk',npc:'sol',o:'군사들에게 명령하기',p:['온 이스라엘이 한 사람같이 모였습니다!'],y:'@2:7',cut:'jabesh',go:['gib',0,14,3.14]},
   {t:'talk',a:'gib',npc:'peo',o:'승리한 백성의 요구 듣기',p:['@2:10'],q:[['@2:11',1,3],['그래, 나를 무시한 자들을 벌하라',0]],wrong:'(이 승리는 내가 아니라 여호와께서 주신 것이다.)',cut:'gilgal',go:['gil',0,16,3.14]},
   {t:'talk',a:'gil',npc:'seer4',o:'길갈에서 사무엘의 말 듣기',p:['@2:13'],y:'(고개를 숙이고 듣는다)',cut:'renew',set:'wait'},
   {t:'talk',a:'gil',npc:'jon',o:'아들 요나단과 블레셋을 막을 준비하기',p:['아버지, 블레셋 수비대를 쳤습니다. 큰 싸움이 될 것입니다.'],y:'나팔을 불어라',cut:'phil'},
   {t:'act',a:'gil',at:[0,-6.4],r:4,l:'번제 드리기',o:'흩어지는 군사들을 보며 제단으로 가기',cut:'offer'}]},
  {n:'순종이 제사보다',a:'gib',rw:16,end:'사울의 이야기는 우리에게 묻는다. 나는 하나님의 말씀을 끝까지 따르고 있는가?',s:[
   {t:'talk',npc:'seer3',o:'사무엘이 전하는 명령 듣기',p:['@3:1'],y:'명령을 따르겠습니다'},
   {t:'talk',npc:'sol3',o:'군사들을 모으기',p:['군사가 모두 모였습니다.'],y:'들라임으로 가자',cut:'count',go:['ama',0,20,3.14]},
   {t:'talk',a:'ama',npc:'ken',o:'겐 사람들을 먼저 떠나보내기',p:['우리는 이스라엘과 다투지 않습니다.'],y:'@3:3',cut:'amalek'},
   {t:'act',a:'ama',at:[-14,9],r:5,l:'남겨 둔 양 떼 보기',o:'백성이 남긴 좋은 양들 쪽으로 가기',cut:'spare',go:['gil',0,16,3.14]},
   {t:'talk',a:'gil',npc:'seer5',o:'길갈로 찾아온 사무엘 맞이하기',p:['왕이여.'],y:'@3:11',cut:'obey'}]}
 ],
 S:{
  i_saul0:`# at=0,6 clear=12 title
& me 1 0 -20; kish -.8 -.8 40; serv 2.2 .4 -40
@1:0 to:zuph,0,2 h16 &sam,0,-1,0 &elder,.8,1.4,190 &man*6,0,3.2,2.2,180 -me -kish -serv cam:-4,2.2,-3.4,0,1.1,1,-3.4,2,-3,0,1.1,1 ~murmur:0:.5:7
@1:1 elder=give c:elder
@1:5 elder=point mans=raise c:elder ~murmur:0:.7
@1:6 -mans -elder sam@0,0,180 sam=raise fx:glow,0,6,-5,12,.4 cam:-1.95,1.66,-2.91,0,1.3,-0.13,-1.76,1.66,-2.63,0,1.3,-0.11 ~holy:0:.7:4
@1:7 -sam to:gib,0,6 h9 fx:glow,0,6,-5,12,.01 &me,0,0,0 &man*5,-3.4,1.6,1.8,90 me>0,5 cam:2.6,1.4,8.4,0,1.2,1,2.2,1.4,9.4,0,1.2,5 ~birds:0:.5:8 ~steps:0:.4:5`,
  lost:`# at=-2,2 clear=12
& me .8 .6 -120; kish -1 0 60; serv 2 1.6 -120
@1:8 kish=point cam:2.8,1.8,4,-.2,1.1,.2,2.4,1.7,3.6,-.2,1.1,.2 ~donkey:.4:.6
- t3.6 kish=0 me^30 serv^30 me>4,8 serv>3,8.6 cam:-1,1.9,12,2,1.1,3,0,2,14,3,1.1,6 ~steps:0:.5:4`,
  silver:`# at=4,9 clear=12
& me -.6 0 70; serv .9 .4 -110
@1:12 serv=give +coins,.35,.25,.5,0,1.0 c:serv ~coins:.6:.6
@1:13 -coins to:zuph,0,18 &me,-.6,0,180 &serv,.8,.3,180 me>-.6,-8 serv>.8,-8 cam:-4,2.2,-9,0,1.1,-1,-3.6,2,-10,0,1.1,-4 ~steps:0:.6:7 ~birds:0:.3
@1:14 me@0,0,60 serv@1.4,.6,-120 me=talk c:me`,
  gate:`# at=2,4 clear=12
& me 0 0 180; serv 1.2 .8 180; sam 0 -14 0
@1:19 me>-1,-4.6 serv>.4,-4.0 sam@-2,-12,0 sam>-2,-7.6 cam:-4.4,2.0,-1.6,-1.8,1.1,-7,-4.0,1.9,-2.4,-1.8,1.15,-7 ~steps:0:.5:6
@1:20 -me -serv sam@0,-13,180 sam=pray fx:glow,0,6,-18,12,.4 h21 cam:2.8,1.8,-16.5,0,1.1,-13 ~holy:0:.6:5
@1:21 cam:-1.95,1.67,-15.9,0,1.3,-13.11,-1.76,1.66,-15.62,0,1.31,-13.11 ~holy:0:.7:9
@1:22 h11 sam=0 sam@0,-6.2,0 &me,.2,-4,180 &serv,1.8,-2.8,190 cam:1.5,1.6,-7.2,.2,1.5,-4 ~holy:0:.4:5
@1:23 c:me
@1:24 sam=give c:sam`,
  oil:`# at=0,-13 clear=11
& sam 0 -.6 30; me .5 .5 200 kneel; serv 40 0 0
: horn=hn .05 -.05 .8 0 1.45
@1:27 sam=pour fx:glow,0,5,0,14,.8 cam:1.85,1.57,-2.25,0.45,1.25,0.37,1.71,1.56,-1.99,0.45,1.25,0.38 ~oilpour:.4:.9 ~holy:1:.7:8`,
  spirit:`# at=0,12 clear=13
& me -1 0 0; sam -1.4 -1.6 0; man*5 2 8 1.8 200 dance; old2 3 6.6 200 raise
: harp 4 7 1; lampstand 40 0 1
@1:32 me>-.4,2.6 fx:glow,0,6,0,12,.5 cam:2.4,1.7,5.4,-.4,1.2,1.6 ~steps:0:.4:4 ~holy:.6:.5:6
@1:33 -lampstand me@1,5.4,20 me=raise mans=raise cam:-0.3,2.02,7.13,1.05,1.79,5.52,-0.17,2.02,6.97,1.04,1.8,5.51 ~harp:0:.8:8 ~tamb:.4:.7 ~clap:.6:.5
@1:34 &peo,-3,3.4,60,point c:peo ~murmur:0:.5`,
  king:`# at=0,6 clear=13
& sam 0 -1.6 0; man*14 0 4.4 3.8 180; peo 1.2 1.4 200; me -12 -4 80 sitg
: sack=k1 -11.2 -3.4 1.4; sack=k2 -12.8 -3.4 1.3; sack=k3 -11.4 -4.8 1.4; basket -12.6 -4.8 1.5; sack=k4 -10.6 -4.2 1.2
@1:35 sam=raise cam:3.6,2.2,-4.6,0,1.1,1,3.2,2,-4.2,0,1.1,1 ~murmur:0:.6:9
@1:36 cam:-9,1.7,-1.6,-12,.6,-4,-9.6,1.5,-2,-12,.6,-4 ~holy:0:.5:4 ~heart:.4:.5
@1:37 me=0 me@.9,-1.4,0 sam=point sam^40 cam:-1.3,1.5,.9,.6,1.4,-1.4 ~steps:0:.3:2
@1:38 sam=0 mans=cheer peo=cheer +crown=cw,.9,-1.4,1,0,1.76 cam:-3,2.4,-4.4,0,1.3,2 ~cheer:0:1 ~shofar:.8:.7
@1:39 -cw mans=0 peo=0 to:gib,0,10 h17 &me,0,2,180 &guard*5,0,4.4,1.8,180 me>0,-5 guards>0,-3 cam:-4,2.2,-6,0,1.1,0,-3.6,2,-8,0,1.1,-3 ~march:0:.6:8`,
  i_saul1:`# at=2,2 clear=12 title
& me 14 8 -120; mess 0 0 0; man*6 .6 2.8 2 180; woman*4 -2.6 2.2 1.4 140
@2:0 to:ama,0,6 h16 &guard*12,0,0,4,0 &man3=naha,0,3.4,0,point -mess -mans -womans cam:-5,2.4,9,0,1.1,1,-4,2.2,8,0,1.2,1 ~march:0:.6:9 ~wind:0:.4:9
@2:1 -guards -naha to:gib,2,2 h10 &mess,0,0,0,cover &man*6,.6,2.8,2,180,cover &woman*4,-2.6,2.2,1.4,140,cover &me,8,6,-120 me>3.4,3 cam:-3.6,2,-2.6,.6,1,1.8 ~murmur:0:.8:6 ~wind:0:.3:6
@2:2 c:me`,
  call:`# at=0,10 clear=12
& me 0 0 0; mess 1.6 1 -120; man*8 0 4.4 2.8 180
: yoke 1.6 -.6 1
@2:4 me=look fx:glow,0,6,-2,12,.6 cam:1.6,1.1,2.8,0,1.5,0,1.3,1,2.4,0,1.6,0 ~holy:0:.6:4 ~gale:.6:.4
@2:5 me=raise c:me ~shout:.2:.6
@2:6 to:gil,0,8 &me,0,0,0,point &man*16,0,4.6,4.6,180,raise &guard*8,0,10,4,180 cam:-4,3,-4,0,1,4,-4,3.6,-5.4,0,1,5 ~march:0:.8:7 ~shofar:.4:.8`,
  jabesh:`# at=0,10 clear=13
& me 0 0 180; man*8 0 2.6 3 180
@2:8 -me -mans to:zuph,0,0 &man*5,0,2,2,20,cheer &woman*4,-2.6,1.4,1.4,40,clap &mess,1.2,4,200 cam:-3.4,2.2,6.4,0,1,2 ~cheer:.2:.8
@2:9 -mans -womans -mess to:ama,0,12 h6.8 &me,0,0,180,point &man*14,0,3.4,4.4,180 mans>>0,-14 me>>0,-12 &guard*8,2,-12,4,0,flee guards>>10,-24 fx:dust cam:-7,3,-8,0,1,-3,-9,3.4,-13,1,1,-10 ~shofar:0:.9 ~run:.4:.9 ~shout:.6:.9 ~clash:2:.7`,
  gilgal:`# area=gib at=0,6 clear=13
& sam -1 -2.6 10; me 1.2 -2.4 -20; man*14 0 3.6 4 180; peo .8 .4 190
@2:12 sam=point c:sam ~murmur:0:.4
@2:24 to:gil,0,-4 h18 &sam,-1.2,-3.6,0,raise &me,.6,-3.4,0,raise &man*12,0,2.6,3.8,180,cheer &woman*4,-4,1,1.4,150,dance +crown=cw,.6,-3.4,1,0,1.84 cam:4,2.4,5,0,1.2,-1.4,3.2,2.2,3.6,0,1.3,-2 ~cheer:0:.9 ~tamb:.3:.6 ~shofar:.8:.6`,
  renew:`# at=0,-2 clear=13
& sam -1 -2.6 10; me 1.2 -2.4 -20; man*14 0 3.6 4 180; peo .8 .4 190
@2:14 sam=give c:sam
@2:15 peo=raise mans=raise c:peo ~murmur:.2:.6
@2:16 sam=point c:sam
@2:17 sam=raise cam:0.76,1.63,-0.6,-0.87,1.36,-2.56,0.6,1.63,-0.8,-0.88,1.36,-2.55
@2:18 fx:clouds,13,1 fx:dark,.4 fx:rain fx:bolt shake mans=cover peo=cover cam:4.6,2.4,-5.6,0,1.3,1.4,4,2.2,-5,0,1.3,1.4 ~thunder:0:1 ~rain:.4:.8:8
@2:19 peo=kneel mans=kneel cam:-2,1.4,-2.2,.7,.8,.5 ~rain:0:.6:8 ~thunderfar:.6:.5
@2:20 fx:norain fx:none fx:noclouds sam=0 sam=give c:sam ~wind:0:.3:8
@2:21 sam=pray c:sam ~harp:.2:.5 cam:0.5,1.62,-0.85,-0.88,1.39,-2.57,0.36,1.62,-1.02,-0.88,1.39,-2.57`,
  phil:`# at=0,4 clear=13
& me 0 0 0 trump; jon 1.6 .4 0; man*10 0 4.6 3.6 180
: horn=hn 0 0 1
@2:25 hn!me cam:-3,1.7,3,0,1.4,0,-2.6,1.6,2.6,0,1.45,0 ~shofar:.2:1 ~shofar:2.4:.8 ~murmur:3:.4
@2:26 -hn -me -jon -mans to:ama,0,4 fx:dust &guard*18,0,0,6,0 guards>0,5 cam:-7,3,11,0,1,2,-6,2.8,10,0,1,4 ~march:0:.9:8 ~chariot:.4:.8 ~hoof:1:.6
@2:27 -guards to:gil,0,2 h17 &me,0,0,150 me=look &man*10,4,4,2.8,60 mans>12,12 cam:-3.2,1.8,-3,.8,1.1,1.6,-2.8,1.7,-2.6,.8,1.1,1.8 ~wind:0:.6:8 ~steps:.6:.5:5`,
  offer:`# at=0,-6 clear=12
& me 0 0 180; sol 1.8 .4 -140; man4 -1.8 .6 140; sam 2 14 180
@2:28 me=point me^30 c:me
@2:29 me^180 me=raise fx:smoke,0,1.4,-4,1 +bigfire=bf,0,-4,.5,0,1.0 sam>.8,3 cam:-4,2.2,-1,0,1.2,1,-3.6,2,-2,.4,1.2,2 ~bigfire:.2:.7:6 ~steps:1:.4:4
@2:30 me=0 me^0 sam^180 sam=point c:sam
@2:31 me=slump sam=0 sam^20 sam>4,12 cam:-2.2,1.6,-2.6,.4,1.2,1,-2.6,1.8,-3.4,.8,1.2,3 ~wind:0:.5:9 ~steps:0:.4:5`,
  i_saul2:`# at=-3,4 clear=12 title
& me .9 0 -60; sam -.8 -.2 60; guard*4 3.6 1.4 1.6 -90
@3:0/1 cam:3.4,1.9,4.4,0,1.2,0,3,1.8,4,0,1.2,0 ~wind:0:.3:6`,
  count:`# at=0,12 clear=13
& me 0 0 0; guard*12 0 5 4 180; man*12 1 9 5 180
@3:2 me=point cam:-3.4,2.4,-4,0,1.1,4,-4,3.4,-6,0,1.1,6 ~march:0:.9:7 ~shofar:.4:.7`,
  amalek:`# at=-2,6 clear=13
& me 0 0 180; ken -2.4 -1 90; man4 -3 .4 90; woman2 -3.4 -.6 90; kid3 -2.6 .6 90; man*12 0 5 4 180
: camel=c1 -4.6 -.2 1 90
@3:4 ken>12,1 man4>11,2.4 woman2>10.6,1 kid3>11.4,2 c1>9.6,1.6 cam:-4,2.4,6,1,1,0,-3,2.4,7,4,1,0 ~hoof:0:.5:4 ~steps:0:.5:4 ~wind:0:.4:9`,
  spare:`# at=-9,8 clear=13
& me .4 0 -70; sol -1.4 .6 90; agag 2.6 1.6 -90 bound; guard2 3.6 2 -100; guard3 2.4 2.8 -120
: ram=r1 -2.2 -1 1.1 40; sheep=s1 -3 .6 1 80; sheep=s2 -3.4 -1 1 20; lamb=l1 -2.4 1.6 1 90
@3:5 sol=point me=look cam:2.8,1.9,-4.4,-.6,.9,.6,2.2,1.8,-4,-.6,.9,.6 ~sheep:.2:.8 ~lamb:1.6:.6 ~cow:3:.4
@3:6 -sol -agag -guard2 -guard3 -r1 -s1 -s2 -l1 -me to:gib,0,12 h20.4 &sam,0,0,180,kneel fx:glow,0,6,-6,13,.5 cam:-1.95,1.19,-2.91,0,0.82,-0.12,-1.76,1.18,-2.63,0,0.83,-0.12 ~holy:0:.7:8
@3:7 sam=cover cam:1.92,1.56,-2.95,0,1.2,-0.2,1.73,1.55,-2.68,0,1.2,-0.2 ~wind:0:.5:7 ~crickets:0:.3:7
@3:9 fx:glow,0,6,-6,13,.01 h6.6 sam=0 sam@0,8,60 &pass,1.4,8.6,-120,point c:pass ~rooster:0:.4
@3:10 -pass to:gil,0,12 h9 &sam,0,2,180 sam>0,-4 cam:-3,2,-6,0,1.1,0,-2.6,1.9,-6.4,0,1.1,-2 ~steps:0:.6:4`,
  obey:`# at=0,4 clear=12
& me .8 0 -60; sam -.8 .6 120; man*5 -3.4 -3 2 30
: sheep=s1 4 2 1 -80; sheep=s2 5 1 1 -40; sheep=s3 4.6 3 1 60
@3:12 sam=point c:sam ~sheep:.1:.9 ~cow:1:.6
@3:13 me=give c:me
@3:14 sam=raise c:sam
@3:15 sam=0 sam=point c:sam
@3:16 sam=give cam:.6,1.45,2.9,-.7,1.35,.6,.3,1.4,2.5,-.7,1.4,.6 ~harp:.2:.5
@3:17 me=look sam=0 two:me ~wind:0:.4:4
@3:18 sam=point c:sam ~thunderfar:.4:.5
@3:19 me=cover c:me
@3:20 sam=0 sam^-120 c:sam
@3:21 me=0 sam>-2.2,1.4 me>-1.2,1 me=grab cam:-4,1.7,3.8,-1.6,1.1,1.2 ~steps:0:.4:2 ~tear:2:1
@3:22 me=0 sam^me sam=point +linen=ln,-1.4,.9,.4 c:sam
@3:23 c:sam ~wind:0:.4:7
@3:24 me=give c:me
@3:25 -ln me=0 to:gil,0,-6 &me,.6,.2,180,kneel &sam,-1,1,180 &man*8,0,4.4,3,180,kneel cam:-1.35,1.57,-2.73,0.6,1.21,0.06,-1.16,1.57,-2.45,0.6,1.21,0.07 ~fire:0:.4:5
@3:26 -mans to:gib,0,8 h18 -sam &me,0,0,180 me>0,-7 cam:3,2,5,0,1,-2,3.4,2.4,5.6,0,1,-5 ~steps:0:.4:7 ~wind:0:.5:9
@3:28 -me to:zuph,0,0 h18 &sam,0,0,20,slump fx:glow,0,7,-6,13,.4 cam:-2.0,1.6,2.4,0,.42,0,-2.6,2.2,3.6,0,.42,0 ~holy:0:.6:9 ~wind:0:.4:9`
 },
 Q:[[['사울이 처음 집을 나선 까닭은 무엇인가요?','잃어버린 암나귀를 찾으려고','왕이 되려고','싸우러 가려고'],['왕으로 뽑힌 날 사울은 어디에 숨어 있었나요?','짐 보따리 사이','우물 속','산꼭대기']],
  [['암몬을 이긴 뒤 사울은 누가 구원하셨다고 했나요?','여호와','자기 자신','요나단'],['사울이 기다리지 못하고 한 일은?','번제를 드렸다','집으로 갔다','성을 쌓았다']],
  [['사무엘이 제사보다 낫다고 한 것은 무엇인가요?','순종','금','양 떼'],['사울은 왜 명령을 다 지키지 않았다고 말했나요?','백성을 두려워해서','길을 잃어서','잠들어서']]]
}
