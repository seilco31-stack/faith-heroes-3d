{ /*CH*/{n:'솔로몬',sub:'다윗의 아들 · 지혜의 왕',title:'듣는 마음',place:'예루살렘',look:{tunic:0xf0e6cc,sash:0xc9a03a,hair:0x1c120a,beard:true,mantle:0x5a2f6a,skin:0xdaa878},
  intro:['예루살렘, 다윗의 왕궁.','나는 솔로몬.\n다윗 왕의 아들이다.','아버지는 이제 늙으셨고\n나라의 앞날이 내 어깨에 놓이려 한다.','나는 아직 어리다.\n이 많은 백성을 어떻게 다스릴까.'],
  pray:['"누가 주의 이 많은 백성을 재판할 수 있사오리이까 듣는 마음을 종에게 주사." — 열왕기상 3장에서','"하늘과 하늘들의 하늘이라도 주를 용납하지 못하겠거든 하물며 내가 건축한 이 성전이오리이까." — 열왕기상 8장에서','"너는 청년의 때에 너의 창조주를 기억하라." — 전도서 12장에서']}/**/:0,
 cl:{linen:[0xf0e6cc,1,0xc9a03a],mantle:[0x5a2f6a,2,0x3a1a4a,0xd9b04a],sash:0xc9a03a},
 P:{nat:['나단','o 7a7a5a - b s m4a4a3a','하나님의 뜻대로 하십시오.'],zad:['제사장 사독','m f0e8d6 e8dcc0 b m3a5a8a','기름 뿔을 가져왔습니다.'],serv:['신하','m 6a5a8a 8a5a3a b m3a3a5a','왕이여, 말씀하십시오.'],peo:['백성','m b08a4a 5c3a2a b','만세!'],wo1:['여인','w 6a7a5a d8c8a8','내 아이를 살려 주세요.'],wo2:['다른 여인','w 8a4a4a c0a080 p1','저 아이는 내 아이예요.'],env:['히람의 사신','m 3a6a6a a8322a b m2a4a5a','두로 왕께서 문안하십니다.'],smith:['놋쇠 대장장이 히람','m 6a4a3a - b','놋 일이라면 맡겨 주십시오.'],work:['역군','m 9a8a6a -','돌은 떠 온 곳에서 다 다듬었습니다.'],queen:['스바 여왕','w b0682a e8b84a p2','당신의 지혜를 들으러 왔습니다.'],jero:['여로보암','m 5a6a4a - b m3a4a2a','성을 고치는 일을 하고 있습니다.'],ahi:['아히야','o 8a8a7a - b s m3a5a7a','여호와의 말씀을 들으라.'],elder2:['늙은 신하','o 6a5a4a 8a6a4a b s','왕이여, 돌아보십시오.'],lad:['젊은이','k 8a9a6a z.88','어떻게 살아야 할까요?'],preach:['전도자','o e8dcc0 - b m5a2f6a','헛되고 헛되도다.']},
 guard:{tunic:0x7a2f2a,cover:0xc9a03a,sash:0xe8dcc0},
 A:{
  jer:{n:'예루살렘 왕궁 앞',k:'city',r:44,sp:[0,22],set:'palace 0 -20; pillar -6 -9 4.8; pillar 6 -9 4.8; lamp -6 -7; lamp 6 -7; house -17 0 7 6 4 1 1; house 18 -2 7 6 4 3 1; house -18 15 6 5 3.4 1; house 18 14 6 5 3.4 3 1; well 8 6 1.1; fountain -7 6; wall -34 -30 34 -30 5',pc:'palms stall cart palms olive',shop:[-12,20],bed:[13,16],pop:'hen 4 10 12 3; bird 7 0 0 9; camel 3 24 8 4; goat 3 -24 6 4',crowd:[[-8,2],[8,0],[-4,12],[5,12],[12,6]],
   npc:[['nat',3,3,null,{c:'#1,!king'}],['serv',-3,-4,null,{c:'#1,@king'}],['serv',-3,2,null,{id:'serv3',c:'#3'}],['elder2',5,4,null,{c:'#3,@old'}],['env',4,6,null,{c:'#2'}]]},
  gih:{n:'기혼 샘',k:'green',r:34,sp:[0,14],set:'cistern 0 -6 1.3; rock -6 -9 1.6; rock 6 -9 1.4; bigtree -12 0 1; bush 4 -8',pc:'olive palms olive rocks',crowd:[[-6,2],[6,2]],npc:[]},
  gib:{n:'기브온 산당',k:'hill',r:38,sp:[0,18],set:'stairs 60 60 1; altar 0 -8 1.5; altarfire 0 -8 1.5; tentbig -16 2 1; tentbig 16 2 1; fire -8 8; torch -5 -4 1; torch 5 -4 1; bigtree 18 -14 1; rock -18 -14 1.8',pc:'oak rocks olive oak',bed:[16,3.4],shop:[-16,16],pop:'sheep 6 12 12 5; goat 5 -10 14 4; bird 5 0 -4 7',crowd:[[-6,2],[7,3],[-9,-2]],npc:[]},
  rule:{n:'왕의 재판 자리',k:'city',like:'hall',room:[22,24,7],rr:9.6,sp:[0,8],set:'throne 0 -8 1.3; pillar -6 -5 6.9; pillar 6 -5 6.9; pillar -6 2 6.9; pillar 6 2 6.9; torch -4 -8 1; torch 4 -8 1',npc:[['wo1',-1.8,0,null,{c:'#1'}],['wo2',1.8,.4,null,{c:'#1'}],['queen',0,1,null,{c:'#3'}]]},
  site:{n:'성전 터',k:'hill',r:42,sp:[0,22],set:'scaffold -8 -14 1.4; scaffold 8 -14 1.4; wallnew 0 -18 1.6; pillar -4 -10 2; logs 14 2 1.2; logs 17 -4 1.2; planks -14 0 1.3; stonepile -16 -8 1.4; stonepile 18 8 1.2; tentbig -18 12 1; fire 8 10; clay 10 -2 1; column 4 -10 .5',pc:'olive rocks oak olive',shop:[14,18],bed:[-18,12.6],pop:'goat 3 20 14 4; hen 3 6 14 3; camel 3 -20 4 4',crowd:[[-6,-6],[6,-6],[12,6],[-11,4],[2,-8]],
   npc:[['work',-5,4],['smith',7,3]]},
  temp:{n:'여호와의 성전',k:'city',r:46,sp:[0,24],set:'temple 0 -20 1; altar 0 0 1.7; altarfire 0 0 1.7; bronzesea -10 -4 1.2; pillar -3.4 -8 5; pillar 3.4 -8 5; lamp -8 -9; lamp 8 -9; wall -30 24 -6 24 4; wall 6 24 30 24 4; menorah 9 -4 1.2',pc:'columns palms columns palms',pop:'bird 8 0 6 10',crowd:[[-8,10],[8,10],[-5,14],[5,14],[12,4],[-14,8]],shop:[-18,18],bed:[18,18],npc:[]},
  hall:{n:'성전 안',k:'city',like:'hall',room:[16,24,8],rr:7,sp:[0,8],set:'veil 0 -9 1.4; menorah -5 -4 1; menorah -5 -1 1; menorah -5 2 1; menorah 5 -4 1; menorah 5 -1 1; menorah 5 2 1; incense 0 -6 1; table 3 5 .8; breads 3 5 1 0',npc:[]},
  road:{n:'예루살렘 밖 들길',k:'dry',r:32,sp:[0,12],set:'city 0 -48 1.3; rock 7 -3 1.4; bush -5 -4; rock -9 5 1.2',pc:'olive rocks acacia',npc:[]}
 },
 C:[
  {n:'지혜를 구하다',a:'jer',rw:10,ret:['jer',0,20,3.14],end:'온 이스라엘이 하나님의 지혜가 왕 안에 있음을 보았다.',s:[
   {t:'talk',npc:'nat',o:'선지자 나단의 말 듣기',p:['@1:2'],y:'아버지의 명을 따르겠습니다',cut:'crown',set:'king'},
   {t:'talk',npc:'serv',o:'다윗 왕의 유언 듣기',p:['@1:7','@1:8','@1:9'],y:'그 말씀을 마음에 새기겠다',th:'@1:10',go:['gib',0,16,3.14]},
   {t:'collect',a:'gib',kind:'wood',pts:[[-10,4],[10,6],[12,-6]],l:'제사에 쓸 나무 모으기',noun:'나무',o:'기브온 산당에서 제사 준비하기',cut:'offer'},
   {t:'voice',a:'gib',at:[4,8],r:4,l:'꿈속의 음성에 대답하기',who:'하나님의 음성',o:'밤, 장막 곁에서 하나님의 음성 듣기',p:['@1:14'],q:[['듣는 마음을 주십시오',1,4],['큰 부자가 되게 해 주십시오',0],['적을 다 이기게 해 주십시오',0]],wrong:'(이 많은 백성을 바르게 다스리려면 무엇이 가장 필요할까?)',cut:'dream',go:['rule',0,6,3.14]},
   {t:'talk',a:'rule',npc:'wo1',o:'두 여인의 사연 듣기',p:['@1:25'],y:'다른 이의 말도 들어 보자'},
   {t:'talk',a:'rule',npc:'wo2',o:'다른 여인의 말 듣기',p:['@1:26'],y:'@1:27',cut:'judge'}]},
  {n:'성전을 짓다',a:'jer',rw:14,ret:['jer',0,20,3.14],end:'절기를 지킨 백성은 여호와께서 베푸신 모든 은혜 때문에 기뻐하며 돌아갔다.',s:[
   {t:'talk',npc:'env',o:'두로 왕 히람의 사신에게 부탁하기',p:['두로 왕 히람의 인사를 전합니다. 무엇을 도와 드릴까요?'],y:'@2:1',cut:'cedar',go:['site',0,20,3.14]},
   {t:'talk',a:'site',npc:'work',o:'성전 터의 역군 만나기',p:['돌은 뜬 곳에서 다 다듬어 왔습니다. 그래서 여기서는 망치 소리가 나지 않습니다.'],y:'정성을 다해 주게',cut:'build'},
   {t:'collect',a:'site',kind:'stone',pts:[[12,-9],[-12,4],[16,4],[-4,8]],l:'다듬은 돌 살피기',noun:'돌',o:'다듬은 돌 살펴보기'},
   {t:'talk',a:'site',npc:'smith',o:'놋쇠 대장장이 히람 만나기',p:['기둥 둘과 놋 바다를 부어 만들겠습니다.'],y:'하나님의 집에 어울리게 만들어 주오',cut:'bronze',go:['temp',0,20,3.14]},
   {t:'act',a:'temp',at:[0,6],r:4,l:'언약궤를 맞이하기',o:'완공된 성전 앞에서 언약궤 맞이하기',cut:'ark'},
   {t:'act',a:'temp',at:[0,4.6],r:3.6,l:'하늘을 향하여 손을 펴고 기도하기',o:'제단 앞에서 온 백성과 기도하기',cut:'prayer'}]},
  {n:'스바 여왕과 마지막 때',a:'jer',rw:16,end:'하나님을 경외하고 그 명령들을 지킬지니라. 이것이 사람의 본분이니라.',s:[
   {t:'talk',npc:'serv3',o:'신하의 소식 듣기',p:['스바의 여왕께서 낙타에 금과 향품을 싣고 오셨습니다. 궁 안에서 기다리십니다.'],y:'곧 가서 맞이하겠다',cut:'cara',go:['rule',0,6,3.14]},
   {t:'talk',a:'rule',npc:'queen',o:'스바 여왕의 어려운 질문에 대답하기',p:['지혜의 시작은 무엇입니까?'],q:[['@3:11',1,3],['많은 금과 군사입니다',0]],wrong:'(지혜는 어디에서 오는가. 하나님께 구하던 밤을 떠올리자.)',cut:'queen',set:'old',go:['jer',0,14,3.14]},
   {t:'talk',a:'jer',npc:'elder2',o:'늙은 신하의 근심 듣기',p:['@3:14'],y:'(대답하지 못한다)',cut:'fallen'},
   {t:'act',a:'jer',at:[0,-6],r:5,l:'지난날 돌아보기',o:'왕궁 앞에 서서 지난날을 돌아보기',cut:'tear'}]}
 ],
 S:{
  i_solomon0:`# at=0,2 clear=13 title
& me 0 0 180
@1:0 &man3=ado,0,-4,0,raise &man*6,0,-1,2.2,180,cheer -me cam:-4,2.4,5,0,1.6,-3,-3.4,2.2,4,0,1.6,-3 ~cheer:.4:.7 ~shofar:0:.3
@1:1 -ado -mans to:rule,0,-6 h12 &old2=dav,0,-1.6,0,sit dav@0,-1.8,0,.5 &nat,-1.4,.8,150,give &woman3=bath,1.4,.8,-150,pray cam:3,2,4.4,0,1.3,-.8,2.4,1.9,3.6,0,1.3,-.8 ~fire:0:.4:8`,
  crown:`# at=0,8 clear=13
& me 0 0 180; nat -2 -.6 180; zad 2 -.6 180
@1:3 to:gih,0,-2 +donkey=dk,2.6,-.6,1,-40 &me,0,0,20,kneel &zad,-.6,-.9,20,pour &nat,1.4,-1,-30,raise &man*8,0,4,2.8,180 +horn=hn,-.25,-.35,.8,0,1.45 cam:3,1.8,3,0,1,0,2.4,1.6,2.4,0,1,0 fx:glow,0,5,0,9,.5 ~oilpour:.6:.9 ~holy:1:.4
@1:4 -hn zad=0 me=0 me=raise nat=cheer mans=cheer &peo,1.4,2,200,cheer c:peo ~cheer:0:.9
@1:5 -zad -nat -mans -peo -dk to:jer,0,12 +donkey=d2,1,1,1.1,180 &me,0,1,180 &man*10,0,5,3,180,cheer &woman*5,-3,3.4,1.6,170,dance me>0,-9 d2>1,-9 mans>0,-6 womans>-3,-7 cam:-5,2.6,-8,0,1.1,0,-5,3,-13,0,1.1,-5 ~cheer:0:.9:7 ~trumpets:.4:.8 ~tamb:1:.6`,
  offer:`# at=0,-3 clear=13
& me 0 0 180; man*8 0 4 3 180; pri2 -2.4 -2 120; pri3 2.4 -2 -120
@1:12 me=raise cam:-1.95,1.58,-2.92,0,1.21,-0.13,-1.76,1.57,-2.64,0,1.21,-0.14 ~fire:0:.7:9
@1:13 mans=kneel me=kneel fx:smoke,0,-5,1.2,1 cam:2.41,1.15,-0.59,0.9,0.79,2.46,2.26,1.15,-0.29,0.9,0.79,2.46 ~bigfire:0:.6:5 ~sheep:.4:.4
@1:21 -mans -pri2 -pri3 to:gib,16,4 h21 &me,0,0,90,lie +mat,0,0,1.3 cam:2.4,1.7,2.4,0,.3,0,2,1.4,2,0,.4,0 fx:glow,0,5,-2,9,.4 ~crickets:0:.6:6 ~holy:1:.5`,
  dream:`# at=4,8 clear=11 h=21
& me 0 0 180 kneel
@1:15 fx:glow,0,6,-5,14,.7 cam:-1.4,1.3,-2.4,0,1,0 ~holy:0:.5:8
@1:16 me=pray cam:1.95,1.58,-2.92,0,1.21,-0.13,1.75,1.57,-2.64,0,1.22,-0.12 ~holy:0:.4:8
@1:17 me=raise c:me ~harp:.2:.6 ~holy:0:.5:8
@1:19 fx:glow,0,6,-5,16,1 high ~holy:0:.8:9 ~harp:1:.5
@1:20 me=pray cam:-1.95,1.58,-2.92,0,1.22,-0.13,-1.76,1.58,-2.64,0,1.22,-0.13 ~holy:0:.7:9
@1:22 h6 -glow me=0 me=sitg cam:2,1.4,2.4,0,.8,0 ~rooster:.4:.6 ~birds:1:.4
@1:24 to:jer,0,2 h11 +banquet=b1,-3,0,.8,90 +banquet=b2,3,0,.8,90 &me,0,-2.4,0,give &man*8,0,1.4,3,180,eat &woman*4,3.6,3,1.4,220,clap cam:-4.4,2.6,6.4,0,1,0,-3.8,2.4,5.6,0,1,0 ~murmur:0:.6:6 ~harp:.2:.6 ~cheer:1:.4`,
  judge:`# at=0,-3 clear=12
& me 0 -3.6 0 sit; wo1 -1.6 1.2 160; wo2 1.6 1.2 200; guard2 -2.6 -2.4 40; guard3 2.6 -2.4 -40; man*5 0 4.6 2.4 180
: baby=bb 0 .3 1 90 .1; mat 0 .3 .9
@1:28 me@0,-3.9,0,.5 me=point guard3>.7,.2 +sword=sw,.7,.4,1.1,0,1.2 c:me ~sword:.6:.9
@1:29 wo1=cover cam:-3.2,1.7,3,-.6,1.1,.8 ~baby:.2:.8 ~heart:0:.6
@1:30 wo1=kneel wo1>-.4,.6 wo1^me c:wo1 ~baby:.4:.5
@1:31 -sw guard3=0 me=give c:me ~harp:.4:.5
@1:32 bb@-.5,.9,20,.95 wo1=0 wo1@-.6,.7,20 wo1=hug mans=bow cam:3.6,2.2,4.6,0,1.1,-.6,3,2,4,0,1.1,-1 ~murmur:0:.5 ~harp:0:.6:7 ~baby:3:.3`,
  i_solomon1:`# at=0,2 clear=13 title
& me -.6 0 60; env 1.4 .4 -90; serv -2 -1 40
@2:0 cam:3.6,2,4.4,.2,1.2,0,3,1.9,3.8,.2,1.2,0 ~murmur:0:.4:4 ~birds:0:.4:4`,
  cedar:`# at=0,2 clear=13
& me -.6 0 60; env 1.4 .4 -90; serv -2 -1 40
@2:2 env=raise c:env
@2:3 env=0 env=give me=give +sack=s1,.4,1.4,1 +jar=j1,-.2,1.6,1 +logs=l1,3.4,3,1 cam:-3,1.9,3.6,.4,1,.6 ~grain:.4:.5 ~wood:1.4:.6
@2:4 to:gib,0,9 -me -env -serv &man*6,0,0,3,90,work +logs=q1,3,1,1.2,20 +logs=q2,-3,2,1.2,70 cam:-6,2.6,7,0,1,0,-5,2.4,6,0,1,0 ~treefall:.6:.9 ~chop:0:.8 ~chop:1.6:.7 ~saw:2.4:.6`,
  build:`# at=0,-6 clear=13
& me 0 4 180; man*12 0 -1 5 180 work; man2=c1 -3 1 90; man4=c2 -1.4 1 90
: planks=pk -2.2 1 .8 90 1
@2:5 c1>4,1 c2>5.6,1 pk>4.8,1,1 me=point cam:-6,3,8,0,1.6,-2,-5.4,2.8,7,1,1.6,-2 ~steps:0:.6:6 ~rope:.6:.5 ~murmur:0:.4:7
@2:6 cam:5,2.4,3.4,0,2,-6,4.4,2.8,2.6,0,2.4,-7 ~wind:0:.3:6
@2:8 me=0 me=look fx:glow,0,9,-10,18,.6 cam:-2.2,1.4,7,0,1.7,3,-1.8,1.3,6.6,0,2,2.6 ~holy:0:.7:9 ~harp:.6:.4
@2:9 -me -mans -c1 -c2 -pk to:hall,0,0 h12 &me,0,4,180 &man2,-3,-1,-90,work me>0,1 cam:3.6,2.4,6.6,0,1.6,-2,2.6,2.2,5,0,1.6,-3 ~steps:0:.4:4 ~harp:.4:.5`,
  bronze:`# at=7,0 clear=13
& me -.8 2 60; smith .8 2 -60; man*3 2.4 0 1.4 200 work
: bigfire=bf 1 -1.4 .7
@2:12 smith=work cam:-3.4,2,5.4,.4,1.1,0 ~anvil:.2:.8 ~hammer:1.4:.7 ~fire:0:.7:8 ~pour:2.6:.4
@2:13 -me -smith -mans -bf to:temp,-10,2 h15 &me,2,1,-120 &smith,.8,1.4,-160,point cam:4,2.6,5,0,1.2,-5,3.4,2.4,4,0,1.2,-6 ~splash:.4:.5
@2:14 -me -smith to:hall,0,0 &me,0,3.4,180,look cam:-2.6,1.8,6.4,0,1.5,-3,-2,2,5,0,1.5,-5 ~harp:0:.5:9
@2:10 -me to:temp,0,14 h9 &man*10,0,2,4,180,cheer &me,0,-1,180,raise cam:-5,3,10,0,3.4,-18,-3,2.6,8,0,3.8,-18 ~cheer:.2:.8 ~trumpets:.6:.7`,
  ark:`# at=0,10 clear=13
& me 3 0 -120; pri1 -1.4 6 180; pri2 1.4 6 180; pri3 -1.4 7.4 180; pri4 1.4 7.4 180; man*8 6 4 2.6 230; woman*6 -6 4 2 130
: arkbox=ak 0 6.7 1 90 .5
@2:16 pri1>-2.4,-3 pri2>2,-3 pri3>-2.4,-1.6 pri4>2,-1.6 ak>0,-1.8,.5 mans=bow womans=bow me=raise cam:-4.6,2.6,9.6,0,1.3,2,-4,2.4,6,0,1.3,-1 ~steps:0:.6:7 ~harp:0:.6:7 ~trumpets:.4:.5
@2:17 -mans -womans -me -pri1 -pri2 -pri3 -pri4 -ak to:hall,0,-3 h12 fx:dark,.1 +arkbox=a2,0,-3.6,1.1 fx:glow,0,2,-4,7,.6 cam:2.4,1.8,1.4,0,1,-3.6,1.8,1.5,.6,0,1,-3.6 ~holy:0:.5:8
@2:18 -a2 to:temp,0,-6 h10 fx:clouds,60 fx:smoke,0,-3,2.6,1 fx:smoke,-3,-4,2.4,1 fx:smoke,3,-4,2.4,1 fx:glow,0,4,-6,20,1 &pri1,-2,4,0,cover &pri2,2,4,0,cover &pri3,0,5,0,bow pri1>-3,8 pri2>3,8 cam:0,2.4,14,0,3,-6,0,2.6,12.6,0,3.4,-6 ~holy:0:.9:9 ~wind:.4:.6:7 ~thunderfar:.6:.3`,
  prayer:`# at=0,5 clear=13
& me 0 0 0; man*14 0 6 4.4 180; woman*8 -7 6 2.4 160
@2:20 me=raise cam:-2.94,1.58,1.82,0,1.21,0.12,-2.65,1.57,1.65,0,1.21,0.14 ~wind:0:.3:6
@2:21 c:me ~harp:0:.6:9
@2:22 cam:.6,1.1,3,0,1.7,0,.4,1,2.6,0,1.9,0 ~harp:0:.6:9
@2:23 mans=kneel womans=kneel me=kneel me^180 cam:1.95,1.11,-2.91,0,0.75,-0.13,1.75,1.11,-2.63,0,0.74,-0.12 ~harp:0:.6:9 ~holy:1:.3
@2:25 me=0 me^0 me=raise c:me
@2:27 me=give c:me
@2:29 mans=0 womans=0 mans=cheer womans=dance me=raise fx:birds,8 fx:smoke,0,-6,1,1 cam:-5,3.4,13,0,2,-2,-6,4.2,15,0,2.6,-6 ~cheer:0:.9:7 ~tamb:.3:.7 ~trumpets:1:.6
@2:30 -mans -womans to:rule,2,2 h12 &me,0,0,0,kneel fx:glow,0,5,-3,12,.6 cam:-2.4,1.7,3.2,0,1.1,0,-2,1.5,2.7,0,1.3,0 ~holy:0:.8:9`,
  cara:`# at=0,14 clear=13
& me 0 -18 0
: camel=k1 -2 2 1 180; camel=k2 1 5 1 180; camel=k3 -1 8.6 1 180
@3:0 &queen,0,0,180 &guard2,-1.4,1,180 &guard3,1.6,1,180 queen>0,-7 guard2>-1.4,-6 guard3>1.6,-6 k1>-2,-4 k2>1,-2 k3>-1,2 cam:-5,2.2,-9,0,1.2,-1,-4.6,2,-11,0,1.2,-5 ~camels:.2:.8 ~steps:0:.6:7 ~murmur:0:.4:7
@3:1 k1@-4,-3,100 k2@4,-3,-100 k3@-3,1,120 queen=point +coins=c1,1.4,-5.6,1.4 +sack=s1,2.2,-5.2,1 +basket=s2,-1.4,-5,1 cam:3,1.8,-10.6,0,1.1,-5.6,2.6,1.7,-10,0,1.1,-5.6 ~coins:.6:.7 ~camels:2:.4`,
  queen:`# at=0,-2 clear=12
& me -.8 -2.6 20; queen .9 -1.4 -150; woman3 2.6 .6 -150; woman4 -2.4 1 160; guard2 -3.4 -3 40; guard3 3.4 -3 -40
@3:2 me=give cam:3.4,1.9,2.6,0,1.2,-2,3,1.8,2,0,1.2,-2 ~harp:0:.4:7
@3:3 queen=give c:queen
@3:4 queen=raise c:queen ~harp:.2:.4
@3:5 queen=0 queen=give me=0 me=give +coins=c1,.2,-1.8,1.4 +sack=s1,.9,-.6,1 +basket=s2,-.4,-.8,1 woman3=bow woman4=bow cam:-3.4,2.2,2.6,.2,.9,-1.6 ~coins:.3:.8
@3:6 -queen -woman3 -woman4 -c1 -s1 -s2 me@0,-6.2,0,.5 me=sit +lion=l1,-1.6,-5,.9,30 +lion=l2,1.6,-5,.9,-30 +lion=l3,-1.6,-3.4,.9,30 +lion=l4,1.6,-3.4,.9,-30 cam:0,2.2,3.4,0,1.5,-6,0,2,2,0,1.5,-6 ~harp:.2:.4
@3:8 -l1 -l2 -l3 -l4 &man*8,0,-.6,2.6,180 &woman*4,3,0,1.4,220 me=give cam:-4,2.4,4.4,0,1.2,-3,-3.4,2.2,3.8,0,1.2,-3 ~murmur:0:.5:6
@3:12 c:me ~harp:.2:.6`,
  fallen:`# at=0,2 clear=13 h=18.4
& me 0 0 180 slump; elder2 1.6 .8 -140
@3:17 -elder2 +asherah=a1,-3,-4,1.1 +baal=b1,3,-4,1 &woman*5,0,-3,2,180,raise me=0 me>.4,-1.6 cam:2.21,1.52,-4.27,0.26,1.15,-1.48,2.01,1.51,-3.99,0.26,1.15,-1.48 ~wind:0:.6:9 ~gong:.6:.4
@3:18 cam:-2.6,1.6,-3.6,.2,1.3,-1.4 fx:dark,.3 ~thunderfar:.4:.7 ~wind:0:.5:9
@3:19 -a1 -b1 -womans me@0,0,180 me=kneel me=cover fx:glow,0,8,-8,14,.5 cam:-2.4,1.7,-2.8,0,1.1,0,-2,1.6,-2.4,0,1.1,0 ~holy:0:.7:9 ~thunder:.4:.4`,
  tear:`# area=road at=0,2 clear=12 h=15
& jero 0 0 180; ahi .6 -9 0
@3:21 ahi>.6,-1.8 jero>0,-.4 cam:-3.4,1.9,2.6,.2,1.1,-1.4,-3,1.8,2,.2,1.1,-1.2 ~wind:0:.5:9 ~steps:0:.4:4
@3:22 ahi=throw jero=look +linen=l1,-.4,-1,.35,20 +linen=l2,.9,-.6,.35,80 +linen=l3,1.4,-1.4,.35,140 +linen=l4,-1,-1.8,.35,50 +linen=l5,.2,-2.6,.35,0 cam:2.6,1.7,1.6,.4,.8,-1.4 ~tear:.2:1 ~tear:1.2:.8 ~cloth:2:.5
@3:23 ahi=0 ahi=give jero=give c:ahi
@3:24 ahi=0 ahi=raise c:ahi
@3:26 -jero -ahi -l1 -l2 -l3 -l4 -l5 to:jer,0,-3 h18.4 &preach,0,0,0,slump cam:-2.6,1.7,3.4,0,1.2,0,-2.2,1.6,2.8,0,1.2,0 ~wind:0:.6:7 ~harp:0:.4:8
@3:28 preach=0 &lad,1.4,1.2,-140 preach=give preach^lad cam:3,1.7,2.8,.4,1.2,.4,2.6,1.6,2.4,.4,1.2,.4 ~harp:0:.6:7
@3:29 preach=raise c:preach ~harp:0:.7:9
@3:30 preach=pray lad=pray preach^180 lad^180 fx:glow,0,10,-12,20,.6 cam:-1.95,1.64,-2.9,0,1.27,-0.12,-1.76,1.63,-2.63,0,1.28,-0.11 ~harp:0:.7:9 ~birds:.6:.4`
 },
 Q:[[['솔로몬이 하나님께 구한 것은 무엇인가요?','듣는 마음(지혜)','많은 돈','긴 수명'],['두 여인의 재판에서 참어머니는 어떻게 했나요?','아이를 살려 달라고 했다','칼을 달라고 했다','도망갔다']],
  [['솔로몬이 칠 년 동안 지은 것은 무엇인가요?','성전','배','탑'],['언약궤 안에 있던 것은 무엇인가요?','두 돌판','금 접시','왕관']],
  [['멀리서 솔로몬의 지혜를 들으러 온 사람은?','스바 여왕','바로의 딸','룻'],['솔로몬이 늙어서 잘못한 일은 무엇인가요?','마음이 하나님을 떠났다','전쟁에서 졌다','성전을 팔았다']]]
}
