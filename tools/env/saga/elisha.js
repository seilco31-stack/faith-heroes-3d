{ /*CH*/{n:'엘리사',sub:'사밧의 아들 · 선지자',title:'엘리야를 이은 제자',place:'아벨므홀라',look:{tunic:0xa8906a,sash:0x5a3a20,hair:0x2f2016,beard:true,mantle:0x6a5a44,skin:0xcf9a68},
  intro:['요단 골짜기, 아벨므홀라 들판.','나는 엘리사.\n사밧의 아들, 밭을 가는 농부다.','오늘도 열두 겨릿소와 함께\n고랑을 갈고 있다.','그런데 길 저편에서\n털옷을 입은 한 사람이 걸어온다.'],
  pray:['"당신의 성령이 하시는 역사가 갑절이나 내게 있게 하소서." — 열왕기하 2장에서','"그릇을 빌리되 조금 빌리지 말고." — 열왕기하 4장에서','"두려워하지 말라 우리와 함께 한 자가 그들과 함께 한 자보다 많으니라." — 열왕기하 6장에서']}/**/:0,
 cl:{linen:[0xb09870,1,0x5a3a20],mantle:[0x6f5d45,1,0x3a2a1a],sash:0x5a3a20},
 P:{eli2:['엘리사','m 8a7a5a - b Helisha',''],elij:['엘리야','o 8a7a5a - m5a4028 s Helijah','여호와께서 나를 보내신다.'],pro:['선지자의 제자','m 8a8a6a 5a4a3a b','스승님, 평안하십니까.'],jer:['여리고 사람','m a8743a 8a3a2a b','이 성읍은 물이 나쁩니다.'],neigh:['이웃 농부','m 7a8a5a d8c8a8 b','올해 밭이 좋구먼.'],wid:['선지자 제자의 아내','w 5f5a6a c8b8a8','도와주세요…'],b1:['아들','k 9a6a3a','제가 빌려 올게요!'],b2:['작은아들','k 6a8a7a z.6','저도요!'],nb:['이웃','w b06a4a e8dcc0 p1','빈 그릇이라고요?'],shu:['수넴 여인','w 7a4a6a e8d8b8 p2','하나님의 사람이여.'],geh:['게하시','m 6a7a4a - m4a3a2a','예, 주인님.'],child:['아이','k c8a05a z.62','……'],baal:['바알살리사 사람','m b08a4a 5c3a2a b','첫 열매를 가져왔습니다.'],naa:['나아만','m 4a5a8a - b m8a2a2a a c9a03a','……'],nser:['나아만의 종','m 8a7a5a d8c8a8','장군님, 진정하십시오.'],girl:['어린 여종','k d08a7a z.72 h2a1a10','이스라엘에 선지자가 계세요.'],lad:['사환','m c0a878 -','주인님, 무슨 일이십니까?'],king:['이스라엘 왕','m 5a2a4a - b c mb08a3a','……']},
 guard:{tunic:0x6a3a2a,cover:0x3a3a4a,sash:0xb08a3a},
 A:{
  abel:{n:'아벨므홀라 들판',k:'green',r:42,sp:[0,16],set:'house -14 -8 6 5 3.2 1; house 16 -12 6 5 3 3; plough 4 2 1; plough 9 -2 1 30; wheat -10 8; wheat 14 8; well -6 -14 1; bigtree 20 2 1; fire -8 -4; trough 0 -10 1; jar -4.4 -13',pc:'wheat olive wheat olive wheat',shop:[-20,8],bed:[-14,-2],pop:'goat 4 -20 14 5; bird 6 6 2 9; hen 4 -10 -6 3',crowd:[[8,8],[-6,2]],
   npc:[['elij',6,-6,null,{c:'!called'}],['neigh',-8,0]]},
  jor:{n:'요단 강가',k:'green',r:46,sp:[0,20],set:'river -30 -4 1 0 ?#1; river 30 -4 1 0 ?#1; river 0 -4 1 0 ?#3; rock -10 4 1.6; rock 12 5 1.4; bush -6 3; bush 7 3; bush 14 -11; tentbig -18 16 1 0 ?#3; logs 10 12 1 0 ?#3',pc:'palms rocks palms olive rocks',shop:[-14,20],bed:[-18,16.6],pop:'bird 8 0 0 9; goat 3 18 16 4',crowd:[[-8,16],[-5,18],[8,17],[10,14]],
   npc:[['pro',5,14,null,{c:'#1',id:'pro1'}],['elij',-2,10,null,{id:'elij2',c:'#1,!up'}],['naa',3,6,null,{c:'#3,!clean'}],['nser',5.4,7,null,{c:'#3,!clean'}],['pro',-6,10,null,{id:'pro3',c:'#3,@clean'}]]},
  jeri:{n:'여리고 샘',k:'town',r:36,sp:[0,16],set:'cistern 0 -4 1.3; house -12 -8 6 5 3 0 1; house 12 -10 6 5 3.2 0; house 16 6 5 5 3 3; dryroot 5 -7 1.4 0 ?!heal; dryroot -5 -8 1.3 0 ?!heal; bush 5 -7; jar 3 -2; jar -3 -2.4; stonepile 6 1 1',pc:'palms rocks palms rocks',pop:'goat 3 14 12 4; hen 4 -8 4 3',crowd:[[-6,6],[8,4],[-9,-1]],npc:[['jer',2.6,1]]},
  vil:{n:'선지자 제자들의 마을',k:'town',r:38,sp:[0,16],set:'house 0 -10 7 6 3.4 0 1; house -14 -4 6 5 3 1; house 14 -5 6 5 3 3; house -13 9 5 5 3 1; house 15 9 5 5 3 3; well 6 5 1; jar -3 -5.6; jar 3 -5.8; fire -5 2; bigjar -3 7 1',pc:'olive cart olive palms',shop:[-6,16],bed:[14,0],pop:'hen 5 3 -2 3; goat 4 -18 16 5',crowd:[[8,8],[-8,4]],
   npc:[['wid',1,-4,null,{c:'!sold'}],['b1',3,-3,null,{c:'!sold'}],['b2',-1.6,-3.4,null,{c:'!sold'}],['nb',10,2],['geh',-3,8],['naa',2,3,null,{id:'naa2',c:'#3,@clean'}]]},
  shu:{n:'수넴',k:'green',r:40,sp:[0,16],set:'house 0 -10 9 7 3.6 0 1; house -16 -4 6 5 3 1; house 17 -6 6 5 3 3; jar 6.6 -5.4; wheat -8 8; wheat 12 10; well -6 2 1',pc:'wheat olive wheat olive wheat',shop:[16,16],bed:[-16,2],pop:'goat 4 -18 14 5; hen 4 3 0 3; bird 5 0 0 8',crowd:[[-10,4],[14,2]],
   npc:[['shu',2,-3],['geh',-2,3,null,{id:'geh2'}]]},
  rm:{n:'담 위의 작은 방',k:'town',like:'dhouse',room:[7,7,3.2],rr:2.6,sp:[0,1.8],set:'bedw 0 -1.9 1; writing 2.2 -2.4 1; stool 2.2 -1.5 1; lampstand -2.1 -2.4 1',npc:[]},
  gil:{n:'길갈 · 선지자의 제자들',k:'dry',r:34,sp:[0,14],set:'fire 0 0; bigjar -3 -2 1; tentbig -10 -8 1; tentbig 10 -8 1; mat 3 3 1; mat -4 3 1',pc:'rocks palms rocks acacia',crowd:[[-6,4],[6,4],[-5,-4],[6,-3],[0,-6]],npc:[['baal',3,6],['geh',-3,5,null,{id:'geh3'}]]},
  dam:{n:'도단 성',k:'hill',r:44,sp:[0,16],set:'wall -20 -8 -4 -8 4.4; wall 4 -8 20 -8 4.4; gate 0 -8 4 5.2; house -12 4 6 5 3 1 1; house 13 4 6 5 3 3 1; house 0 16 5 5 3 2; well 5 -1 1; fire -4 6; tower 26 -20 3',pc:'olive oak rocks olive oak',shop:[-14,14],bed:[13,-2],pop:'hen 4 4 6 3; goat 3 -18 14 4',crowd:[[8,8],[-8,-2]],
   npc:[['lad',3,2]]}
 },
 C:[
  {n:'엘리야를 이은 제자',a:'abel',rw:8,ret:['vil',0,14,3.14],end:'"소금이 물을 고친 것이 아니다. 여호와께서 고치셨다. 엘리야의 하나님은 지금도 살아 계신다!"',s:[
   {t:'collect',kind:'row',pts:[[2,6],[8,4],[-4,10]],l:'고랑 갈기',noun:'고랑',o:'소와 함께 밭 갈기',cut:'mantle'},
   {t:'talk',npc:'elij',o:'엘리야에게 달려가기',p:['@1:8'],q:[['부모님께 인사하고 곧 따르겠습니다',1,2],['저는 농부로 살겠습니다',0]],wrong:'@1:9',cut:'plough',set:'called',go:['jor',0,18,3.14]},
   {t:'talk',a:'jor',npc:'pro1',o:'(세월이 흘러) 선지자의 제자와 이야기하기',p:['@1:18'],y:'@1:19'},
   {t:'talk',a:'jor',npc:'elij2',o:'스승 엘리야를 끝까지 따르기',p:['@1:20'],q:[['@1:17',1,2],['네, 여기서 기다리겠습니다',0]],wrong:'@1:21',cut:'jordan',set:'up'},
   {t:'act',a:'jor',at:[0,8],r:4,l:'겉옷으로 물 치기',o:'떨어진 겉옷을 들고 요단 강가에 서기',cut:'part',go:['jeri',0,14,3.14]},
   {t:'talk',a:'jeri',npc:'jer',o:'여리고 사람의 부탁 듣기',p:['@1:42'],y:'@1:43'},
   {t:'act',a:'jeri',at:[0,-1],r:3.6,l:'샘에 소금 던지기',o:'물 근원에 소금을 던지기',cut:'salt',set:'heal'}]},
  {n:'빈 그릇과 수넴 여인',a:'vil',rw:12,ret:['jor',0,18,3.14],end:'여호와의 말씀과 같이 모두 먹고 남았다.',s:[
   {t:'talk',npc:'wid',o:'부르짖는 여인의 말 듣기',p:['@2:2','@2:3'],y:'@2:4'},
   {t:'talk',npc:'wid',o:'여인을 도울 길 알려 주기',p:['@2:5'],y:'@2:6',th:'@2:7'},
   {t:'collect',kind:'jar',pts:[[-10,-2],[11,4],[-9,8],[8,6]],l:'빈 그릇 빌리기',noun:'빈 그릇',o:'아이들과 이웃집마다 빈 그릇 빌리기',cut:'oil',set:'sold',go:['shu',0,14,3.14]},
   {t:'talk',a:'shu',npc:'shu',o:'수넴 여인의 집에 들르기',p:['@2:19'],y:'고맙습니다',cut:'room'},
   {t:'act',a:'shu',at:[0,-4.6],r:3.4,l:'작은 방에서 쉬기',o:'여인이 마련해 준 방에서 쉬기',cut:'son'},
   {t:'talk',a:'shu',npc:'geh2',o:'여인의 집으로 달려가기',p:['@2:44'],y:'(급히 방으로 들어간다)',cut:'wake',go:['gil',0,12,3.14]},
   {t:'talk',a:'gil',npc:'baal',o:'길갈에서 떡을 가져온 사람 만나기',p:['@2:53'],y:'@2:54'},
   {t:'talk',a:'gil',npc:'geh3',o:'게하시에게 대답하기',p:['@2:55'],q:[['@2:58',1,2],['그럼 우리끼리만 먹자',0]],wrong:'@2:56',cut:'bread'}]},
  {n:'눈을 열어 주소서',a:'jor',rw:16,end:'"원수에게도 떡과 물을. 이것이 우리 하나님의 마음이다."',s:[
   {t:'talk',as:'nser',npc:'naa',o:'나아만의 종이 되어 화가 난 장군에게 말하기',p:['요단 강에서 일곱 번 씻으라니… 그만 돌아가자!'],y:'제 말씀을 한 번만 들어 주십시오',cut:'dip',set:'clean',go:['vil',0,10,3.14]},
   {t:'talk',a:'vil',npc:'naa2',o:'다시 엘리사가 되어, 깨끗해져 돌아온 나아만 만나기',p:['@3:19'],q:[['@3:22',1,3],['고맙소, 다 받겠소',0]],wrong:'@3:21',th:'@3:23',go:['jor',0,14,3.14]},
   {t:'talk',npc:'pro3',o:'선지자의 제자들과 요단으로 가기',p:['@3:27'],y:'@3:28',cut:'axe',set:'axe',go:['dam',0,12,3.14]},
   {t:'talk',a:'dam',npc:'lad',o:'떨고 있는 사환 다독이기',p:['@3:39'],q:[['@3:42',1,2],['어서 도망치자!',0]],wrong:'@3:40',cut:'eyes'},
   {t:'act',a:'dam',at:[0,-4],r:4,l:'아람 군대 앞에 서기',o:'성문 앞에서 아람 군대를 맞기',cut:'feast'}]}
 ],
 S:{
  i_elisha0:`# at=4,4 clear=13 title
& me -.4 .4 200 work; neigh -5 -1 60 work
: plough=pl 0 -1.2 1 0; cow=w1 -.7 -3.4 1 180; cow=w2 .7 -3.4 1 180; cow=w3 5 -4 1 180; cow=w4 6.4 -4 1 180
@1:2 cam:-5,2.4,5,0,1,-1.4,-4,2.2,4.2,0,1,-1.4 ~cow:.4:.6 ~birds:0:.5:8
@1:3 me=0 me=cover c:me ~cow:1:.4
@1:4 &elij,9,3.4,-100 elij>3.4,1.8 cam:-2.5,1.7,-.9,2.4,1.1,1.5,-2.2,1.65,-.7,2.2,1.1,1.5 ~wind:0:.5:6 ~steps:0:.4:6`,
  mantle:`# at=4,4 clear=13
& me 0 0 30 work; elij 3.4 -2 -60
: plough=pl .3 1.2 1 0; cow=w1 -.4 3.4 1 0; cow=w2 1 3.4 1 0; robe=ro 2.6 -1.6 .9 0 1.2
@1:5 elij>.9,-1.1 elij=throw/.4 ro@1,-1,0,1.4 ro>.05,-.05,1.35 cam:3.4,1.8,2.8,.4,1.2,-.4,2.8,1.7,2.2,.2,1.2,-.3 ~cloth:1.4:.9 ~steps:0:.4:2
@1:6 me=look me^elij elij>7,-4 me>5.4,-3 ro>5.4,-3,1.35 cam:3,2,5,2,1.1,0,4,2,3,5,1.1,-2.6 ~run:1:.6:4
@1:7 -ro me=give elij@6.8,-3.8,-60 me@5.6,-3.2,110 c:me`,
  plough:`# at=-6,2 clear=13
& me 0 0 0; neigh 2.4 1.6 -120; man*6 0 3.6 2.4 180; woman*3 -3 2 1.2 120
: plough=pl .4 1 1.1 20; yoke=yk -.6 1.2 1
@1:11 me=point c:me
@1:12 +bigfire=bf,0,1.2,.6 me=work me@-1.4,.2,60 cam:4,2.2,-2.6,0,.9,1.4,3.4,2,-2,0,.9,1.4 ~ignite:.2:.8 ~fire:0:.7:8
@1:13 mans=eat womans=eat neigh=eat me=give cam:-3.8,2.2,-2.4,0,1,2,-3.2,2,-2,0,1,2 ~eat:.2:.6 ~murmur:0:.5:7
@1:14 -bf -pl -yk mans=wave womans=wave neigh=wave &elij,5,-4,-60 me@1.4,-1,110 me>9,-6 elij>12,-8 cam:-2.4,2,2.6,3,1.1,-2,-1.6,2,1.4,6,1.1,-4 ~steps:0:.5:5 ~harp:.2:.4`,
  jordan:`# at=0,8 clear=13 hide=river
& me 1 0 180; elij -.4 -.6 180; man*8 9 6 2.4 220
: river=ra -30 -12 1; river=rb 30 -12 1
@1:24 me>1,-5 elij>-.4,-5.4 cam:6,2.6,3.4,0,1,-6,5,2.4,1,0,1,-8 ~river:0:.7:8 ~steps:0:.4:5
@1:25 elij@-.2,-6.6,180 me@1.2,-6,180 elij=throw +robe=rb1,-.2,-7.4,.8,0,.4 ra>-36,-12 rb>36,-12 -rb1/.6 cam:4.6,3.4,-1.6,0,.6,-12,4,3,-3,0,.6,-12 ~splash:.4:1 ~waves:.8:.8:6 ~quake:1:.4
@1:26 elij=0 elij>-.2,-18 me>1.2,-17 cam:3,1.7,-19,0,1.1,-12,2.6,1.6,-20.4,0,1.1,-14 ~steps:0:.5:5 ~waves:0:.5:6
@1:27 -mans elij@-.5,-20,90 me@.9,-20,-90 ra>-30,-12 rb>30,-12 cam:.2,1.7,-17,.2,1.3,-20
@1:30 me=give c:me ~heart:.2:.4
@1:31 elij=raise c:elij
@1:32 h18 me@2.6,-19.6,-90 elij@-2.6,-20.4,90 me=flee elij=look fx:sparks,0,-20,6 +chariotfire=cf,0,-34,1.2,0 cf>0,-21 +horse=hf,14,-40,1,0 -hf cam:7,2.6,-12,0,1.4,-22,6.4,2.4,-13,0,1.4,-21 shake ~bigfire:0:.9:7 ~hoof:.2:.8 ~gale:1:.7
@1:33 -elij me=raise cf>-1,-26,16 fx:dust fx:glow,-1,10,-24,16,.7 cam:4.4,1.5,-15,0,3,-22,4.4,1.4,-15,0,10,-24 ~gale:0:1:6 ~bigfire:0:.6 ~holy:1:.6
@1:34 -cf -glow me=raise c:me ~wind:0:.5
@1:35 me=cover +robe=ro,.6,-21,1,30,8 ro>.6,-20.8,.1 cam:-0.21,1.46,-17.77,2.4,1.11,-19.6,0.05,1.45,-17.95,2.4,1.11,-19.6 ~wind:0:.6:7 ~tear:2:.5`,
  part:`# at=0,8 clear=13 hide=river
& me .2 -17.6 0
: river=ra -30 -12 1; river=rb 30 -12 1; robe=ro .5 -17.4 .8 20 .1
@1:36 ro>.4,-17.3,.9 cam:3,1.7,-14.6,.2,1,-17.4,2.6,1.6,-15,.2,1.1,-17.4 ~river:0:.7:8 ~wind:0:.4:6
@1:37 me=raise c:me ~harp:.2:.4
@1:38 -ro me=0 me=throw/.05 ra>-36,-12 rb>36,-12 me>.2,-6/.4 cam:4,3.2,-4,0,.6,-12,3.4,2.8,-3,0,.8,-9 ~splash:.4:1 ~waves:.8:.7:6 ~steps:2.4:.5
@1:39 &man*8,0,.4,2.6,180 me@.2,-5.4,0 mans=raise &pro,-1,-2,190,point c:pro ~cheer:.2:.4
@1:40 pro=bow mans=bow cam:-3.4,2.2,-8,0,.9,-1.4,-3,2,-7.4,0,.9,-1.4 ~harp:.2:.5`,
  salt:`# at=0,-1 clear=12
& me 0 0 180; jer 1.8 .4 -140; man*5 0 3 2 180
: jar=jr .3 -.6 1 0 .9
@1:44 me=pour jr>.2,-1.4,1.1 fx:sparks,0,-2.4,1.2 cam:-2.8,1.9,.8,0,.7,-2,-2.4,1.7,.4,0,.6,-2.4 ~pour:.4:.7 ~splash:1.2:.6
@1:45 -jr me=0 me=raise me^20 c:me ~harp:.2:.6
@1:46 mans=cheer jer=cheer cam:3.6,2,4.2,0,1,0,3,1.9,3.6,0,1,0 ~spring:0:.7:6 ~cheer:.4:.5 ~drink:1:.5
@1:47 mans=0 me=give c:me`,
  i_elisha1:`# at=0,4 clear=12 title
& me .8 8 190; geh -.8 8.6 180
@2:0 me>.8,1 geh>-.8,1.8 cam:4,2.2,-2.4,0,1.1,3,3.4,2,-3,0,1.1,1.6 ~steps:0:.5:6 ~birds:0:.4:6
@2:1 &wid,0,-3,0 wid>.6,-.4 wid=kneel/.7 geh^wid me^wid cam:-3.4,1.9,2.4,.4,1,.2,-3,1.8,2,.4,1,.2 ~run:0:.4:2`,
  oil:`# at=0,-5 clear=11
& wid 0 -.4 0; b1 1.4 .6 -90; b2 -1.4 .8 60
: jar=j1 .5 .8 1; jar=j2 -.6 1 1; bigjar=j3 1 1.8 .8; jar=j4 -1.2 1.8 1; jar=j5 .2 2 1; bigjar=j6 -.4 2.8 .7; jar=j7 1.8 2.6 1
@2:10 b1=give b2=give cam:3.6,2.2,4.6,0,.8,1,3,2,4,0,.8,1 ~pots:.2:.6 ~kidlaugh:1:.4
@2:11 wid=pour +jar=oj,.1,.35,.7,0,1.15 b1=0 b2=0 fx:glow,0,3,0,6,.4 cam:2,1.6,2.6,.1,.9,.4,1.7,1.5,2.2,.1,.9,.4 ~oilpour:.2:.9:6 ~door:0:.3
@2:12 b1=cheer b2=cheer cam:-2,2,3.4,0,0.84,1.4,-1.7,1.7,2.8,0,0.74,1.4 ~oilpour:0:.8:5 ~harp:.4:.5
@2:13 c:wid ~oilpour:0:.5:3
@2:14 -oj b1=talk wid=0 cam:-1.6,1.4,-1.6,1.2,.8,.7
@2:16 &me,1,4.4,180 &geh,2,5,190 wid@.4,3.2,20 me=give c:me ~coins:3:.4`,
  room:`# at=6,-1 clear=12
& shu 0 0 -20; man3=hus 1.4 .4 -60; me 40 0 0
@2:21 hus^shu shu=talk by:shu c:shu
@2:22 shu=point by:shu cam:-2.6,1.7,2.4,.8,1.1,-.6
@2:23 -shu hus=work &man2=wk,3.4,.4,120,work +planks,3,1.6,.7 +bedw,5.2,-1.4,1,20 +lampstand,4,-2.4,1 +writing,6.8,-1,1,-20 cam:-1.6,2.4,4.4,3,.8,-2,-1,2.2,3.8,3,.8,-2 ~hammer:.3:.7 ~saw:1.6:.6 ~hammer:3:.6
@2:24 -planks -wk -bedw -lampstand -writing hus@30,0,0 &shu,1,-1.2,60,give c:shu`,
  son:`# area=rm at=0,0 clear=9 h=15
& eli2 0 -.85 0 lie; me 40 0 0; shu 60 0 0; geh 60 2 0
@2:25 eli2@0,-.85,0,.5 cam:2.3,1.9,1.3,0,.7,-1.6,1.9,1.75,.9,0,.7,-1.6 ~wind:0:.3:5 ~birds:0:.4:5
@2:29 -eli2 me=0 me@-.9,.9,60,0 geh@.7,1.5,-110 geh=0 c:me
@2:30 geh=talk c:geh
@2:31 shu@.5,1.9,-140 geh@-1.9,1.9,100 me=give c:me ~harp:.2:.6
@2:32 shu=cover c:shu
@2:33 -shu to:shu,8,-2 h9 &shu,-.6,2,20,hug +baby=bb,-.5,2.3,1,40,.95 geh@30,0,0 me@30,3,0 cam:1.6,1.6,4.6,-.5,1.1,2 ~baby:.3:.7 ~harp:1:.6
@2:34 h12 -bb -shu to:shu,-8,6 &child,2.6,2.4,90,cover &man3=hus,1.4,2.9,60,work &man5,-2,.4,40,work +sheaves,-1,-1,1 child=slump/.6 cam:5.2,1.9,5.0,1.9,.7,2.5 ~grain:0:.5:3 ~heart:2:.5
@2:35 -hus -man5 -sheaves -child to:rm,0,0 &shu,-1.1,-1.3,90,cover &child,0,-1.5,0,lie child@0,-1.5,0,.5 fx:dark,.25 cam:2.2,1.8,1.2,-.2,.8,-1.5 ~wind:0:.5:8
@2:36 fx:none -shu -child to:shu,0,14 +donkey=dk,0,0,1,60 &shu,0,0,60 shu@0,0,60,.9 &geh,1.2,.9,60 dk>12,4 geh>13.2,4.9 cam:-3,2,5,2,1,1,0,2,6,7,1,3 ~hoof:0:.8:5 ~run:0:.4:4`,
  wake:`# area=rm at=0,0 clear=9 h=13
& child 0 -1.5 0 lie; me -1.3 .4 140; geh 60 0 0; shu 60 2 0
@2:45 child@0,-1.5,0,.5 me=pray fx:dark,.2 cam:2.3,1.9,1.6,-.3,.8,-1,1.9,1.7,1.2,-.3,.8,-1 ~door:0:.6 ~wind:.6:.3:6
@2:46 me=0 me@-.5,-2.15,90,.1 me=slump fx:glow,0,2.6,-1,4,.4 cam:2.1,1.6,.6,-.1,.7,-1.8,1.8,1.5,.3,-.1,.7,-1.8 ~heart:.2:.8 ~heart:2.4:.8
@2:47 me=0 me@-1.0,-.5,60,0 me=look fx:none child@.3,-.2,20,0 child=0 child=raise/.4 cam:-1.7,1.5,2.1,0,.9,-.4 ~sneeze7:.4:.9 ~harp:3:.5
@2:49 shu@.9,1.3,190 me@-1.2,-.5,60 child=0 me=give c:me
@2:51 shu=kneel shu>.45,.35 child^shu shu=hug me=look cam:-1.6,1.4,1.2,.2,.8,0 ~harp:.2:.7 ~kidlaugh:2:.3`,
  bread:`# at=0,3 clear=12
& me -1 0 20; geh .6 -.4 0; baal 2 .4 -60; man*14 0 4 3.6 180 sitg
: breads=b1 0 .6 1.2; sack 1.4 .9 1
@2:57 me=raise cam:0.99,1.54,0.91,-0.95,1.31,0.13,0.8,1.54,0.83,-0.95,1.31,0.13 ~murmur:0:.5:7
@2:59 me=0 geh@1,3,0 geh=give mans=eat +breads=b2,-1.4,3.4,1.2 +breads=b3,1.6,4.6,1.2 +bigbaskets,2.4,1.6,.8 cam:4,2.6,8.6,0,.6,3,3.2,2.2,7.6,0,.6,3 ~eat:.2:.7 ~murmur:0:.6:7 ~cheer:2.4:.3`,
  i_elisha2:`# at=0,10 clear=13 title
& me 60 0 0
@3:0 to:dam,0,2 &naa,0,0,20 &guard*6,0,-3,2.4,0 cam:-2.8,1.7,4,0,1.3,0,-2.2,1.6,3.2,0,1.3,0 ~march:0:.5:6
@3:2 -naa -guards &girl,0,0,40 &woman3=wf,1.4,.8,-120 girl=give cam:-1.6,1.3,2.4,.2,.9,.2
@3:3 girl=pray cam:1.4,1.1,2,0,.9,0,1.2,1.05,1.7,0,.9,0 ~harp:.2:.6
@3:4 -girl -wf &naa,0,4,30 +horse=h1,1.4,4,1.1,20 +horse=h2,-1.6,3,1.1,20 +sack=s1,2.4,3,1 naa>4,12 h1>5.6,12 h2>2.4,11 cam:7,2.4,14,2,1.1,6 ~hoof:0:.8:7 ~coins:.4:.5
@3:7 -h1 -h2 -s1 -naa to:vil,0,0 &naa,0,0,180 &guard*5,0,4,2,180 &nser,1.6,1,190 +horse=h3,-3,3.4,1.1,180 +horse=h4,4,3.6,1.1,180 cam:-4.4,2.4,-3.6,0,1.1,1,-4,2.2,-3,0,1.1,1 ~hoof:0:.6:3 ~steps:1:.4
@3:9 -naa -guards -h3 -h4 -nser &me,0,-3.6,40 &lad,1.2,-2.4,-140 me=point c:me
@3:10 -me lad@.8,-2,10 &naa,0,0,170 naa=raise c:naa
@3:12 lad@30,0,0 naa=0 naa^0 naa>3,12 &nser,1.4,1,20 nser>3.6,10 cam:-3,2,-3,1,1.1,4 ~run:0:.5:4 ~hoof:1:.4`,
  dip:`# at=2,4 clear=13
& naa 0 0 30; nser 1.2 .8 -140; guard*4 4 3 1.6 220
@3:13 nser=give c:nser
@3:14 naa^180 naa>0,-7 cam:5,2.4,-1,0,.7,-6,4.4,2.2,-2,0,.7,-7.4 ~river:0:.7:9 ~splash:3.4:.7 ~splash:5:.7
@3:15 naa@0,-8,0 naa@0,-8,0,-.75 naa@0,-8,0,-.2/.3 naa@0,-8,0,-.75/.5 naa@0,-8,0,-.2/.75 cam:-2.4,1.7,-3.6,0,.5,-8,-2,1.5,-4.4,0,.5,-8 ~splash:.4:.8 ~splash:2:.8 ~splash:3.6:.8 ~river:0:.6:7
@3:16 naa@0,-8,0,-.9 naa@0,-8,0,-.2/.4 naa=look/.45 fx:glow,0,4,-8,8,.8 fx:sparks,0,-8,1.6 cam:1.8,1.4,-4.8,0,.9,-8,1.5,1.3,-5.4,0,1,-8 ~plunge:.2:.9 ~holy:2:.7 ~harp:3:.5
@3:17 naa=give cam:-1.4,1.3,-5.4,0,1,-8
@3:18 -glow -naa -nser -guards to:vil,0,-3 h15 &me,-1.2,0,90 &naa,.8,.2,-90 &nser,2.6,1.4,-110 &guard*4,4,3,1.6,220 naa=raise c:naa ~cheer:3:.4`,
  axe:`# at=4,6 clear=13
& me -1 0 160; pro 1 -1 180; man*5 5 2 2 200 work; man2 1.8 -3.4 180 work
: logs=lg 4 3 1; axe=ax 2 -4 1 0 1.1
@3:29 mans=work man2=throw ax>1.4,-8.6,.3 cam:-3,2.2,2,1.4,.8,-4,-2.6,2,1,1.4,.6,-6 ~chop:.1:.9 ~chop:1:.9 ~splash:2.8:.9
@3:30 -ax pro=cover me^pro c:pro
@3:31 pro=0 c:me
@3:32 pro=point me=0 me@.6,-3.6,180 me=throw +branch=br,.8,-4.4,1.3,0,1.2 br>1.4,-8.4,.28 +axe=ax2,1.4,-8.6,1.2,40,-.2 ax2>1.4,-8.4,.34/.55 cam:3.8,1.9,-4.4,1.2,.4,-8.2,3.2,1.6,-5.4,1.3,.3,-8.4 ~splash:1.4:.6 ~bubble:3:.7 ~harp:4:.5
@3:34 -br -ax2 pro=0 pro@1.2,-4,180 pro=give +axe=ax3,1.2,-4.5,1,90,1.05 me=0 me^pro cam:-1.8,1.6,-6.4,1,1,-4 ~splash:.2:.4
@3:35 pro=raise pro^0 -ax3 c:pro ~harp:.2:.4`,
  eyes:`# at=0,-16 clear=13 h=6.4
& me -.6 0 20; lad .8 .3 -20 cover
@3:43 me^lad lad^me lad=0 me=give two:me
@3:44 me=pray me^180 lad^180 c:me ~harp:.2:.6 ~holy:1:.4
@3:45 me=look lad=gaze fx:glow,0,12,-26,34,.5 +chariotfire=c1,-16,-32,2.6,20 +chariotfire=c2,16,-33,2.6,-20 +chariotfire=c3,-8,-38,3,10 +chariotfire=c4,8,-39,3,-10 +chariotfire=c5,0,-43,3.4,0 +chariotfire=c6,-26,-36,2.6,30 +chariotfire=c7,26,-37,2.6,-30 +chariotfire=c8,-4,-28,2.2,0 +chariotfire=c9,5,-27,2.2,0 cam:.4,1.7,5,0,1.9,-10,.4,3,6.4,0,3.2,-14 ~bigfire:0:.8:8 ~holy:.2:.8:8 ~hoof:1:.4
@3:46 cam:3.4,1.3,-3,.8,1.5,.2,3,1.2,-2.4,.8,1.5,.2 ~bigfire:0:.5:7
@3:47 me^lad lad^me lad=kneel c:me ~harp:.2:.6`,
  feast:`# at=0,-3 clear=13
& me 0 0 180; guard*12 0 -10 3.4 0
@3:48 me=pray guards>0,-4 fx:light,.3 guards=cover/.6 cam:2.52,1.57,-2.39,0,1.2,-0.12,2.27,1.56,-2.16,0,1.21,-0.11 ~march:0:.7:4 ~holy:3:.6
@3:49 me=0 me=point c:me
@3:50 -guards -me fx:none to:vil,0,2 &guard*12,0,0,3,180,look &man*6,-5,4,1.6,120 &man5=m9,5,3,220,point cam:-4,3,-5,0,.9,1,-3.4,2.8,-4.4,0,.9,1 ~murmur:0:.5:8 ~gate:.2:.7
@3:51 &king,3.4,-1.4,-60,point &me,1.6,-1.4,90 c:king
@3:52 king=0 me=give c:me
@3:53 mans=give guards=sitg +banquet=bq,0,-3.4,.7 +breads=b1,1,.6,1.2 +breads=b2,-1.4,.8,1.2 +bigbaskets,-2.6,-1,.8 guards=eat/.4 cam:4,2.6,5.4,0,.7,0,3.4,2.4,4.8,0,.7,0 ~eat:.4:.7 ~murmur:0:.6:8 ~harp:2:.5
@3:54 c:me ~harp:0:.5`
 },
 Q:[[['엘리야가 엘리사를 부를 때 던진 것은 무엇인가요?','겉옷','지팡이','돌'],['엘리사가 스승에게 구한 것은?','갑절이나 되는 성령의 역사','금과 은','긴 수명']],
  [['여인이 이웃에게 빌린 것은 무엇인가요?','빈 그릇','돈','나귀'],['수넴 여인이 엘리사를 위해 만든 것은?','작은 방','배','우물']],
  [['나아만은 요단 강에 몇 번 몸을 담갔나요?','일곱 번','한 번','세 번'],['사환의 눈이 열렸을 때 산에 가득한 것은?','불말과 불병거','양 떼','눈']]]
}
