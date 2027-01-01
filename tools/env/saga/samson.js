{ /*CH*/{n:'삼손',sub:'마노아의 아들 · 나실인 사사',title:'이번 한 번만',place:'소라와 딤나',look:{tunic:0x54402e,sash:0x3a2416,hair:0x2a180f,beard:true,skin:0xcf9864},
  intro:['블레셋이 이스라엘을 다스리던 때.\n단 지파의 마을, 소라.','나는 삼손.\n태어나기 전부터 하나님께 구별된 나실인이다.','내 머리에는 한 번도\n칼을 대지 않았다.','여호와의 영이 임하시면\n아무도 나를 막지 못한다.'],
  pray:['"여호와의 영이 그를 움직이기 시작하셨더라." — 사사기 13장에서','"그 샘 이름을 엔학고레라 불렀으며." — 사사기 15장에서','"주 여호와여 구하옵나니 나를 생각하옵소서." — 사사기 16장에서']}/**/:0,
 cl:{linen:[0x54402e,1,0xb08a4a],mantle:[0x3e2c1e,6,0x2a180f],sash:0x3a2416},
 P:{mom:['어머니','w 7a6a8a e8dcc0 p1','삼손아, 너는 하나님의 사람이란다.'],dad:['마노아','o 9a8a5a e6dcc6 b s','하나님 앞에서 바르게 살아라.'],angel:['천사','m f6efdc - p0 b','……'],bride:['신부','w b8506a d8a83a p1','……'],phil:['블레셋 청년','m 3a5a7a - b mc9a24e h1a1410','수수께끼를 내 보아라!'],inlaw:['장인','o 6a4a6a 3a5a7a b','어서 오게.'],judah:['유다 사람','m 8a7a4a 6a3a2a b','삼손아, 어찌 이런 일을 했느냐?'],elder:['장로','o 7a7a6a e6dcc6 b s','당신이 우리의 사사요.'],deli:['들릴라','w 7a2a5a 3a1a3a p1','삼손이여, 어서 오세요.'],lord:['블레셋 방백','m 2a4a6a - b c me0b84a h1a1410','은 천백 개를 주겠다.'],boy:['소년','k a88a5a','제 손을 잡으세요.']},
 guard:{tunic:0x3a5a7a,cover:0x8a2a2a,sash:0xc99a3a},
 A:{
  zorah:{n:'소라와 딤나 길',k:'green',r:44,sp:[0,20],set:'house -14 12 6 5 3.2 1; flatstone -18 -2 1.6; house 16 -14 7 6 3.4 3 1; house 26 -4 6 5 3 3; banquet 10 -10 .9 0 ?@feast; well -6 16 1; fire -8 8; fire 12 -6; grapes -2 -8; grapes -4 -10; grapes -6 -8; grapes -3 -13; grapes -7 -12',pc:'olive wheat olive wheat olive',shop:[24,12],bed:[-22,13],pop:'goat 4 -20 18 4; hen 3 -8 14 3; bird 6 4 6 6',crowd:[[14,-4],[20,-8],[8,-14]],
   npc:[['mom',-9,10],['dad',-12,6],['bride',12,-10,null,{c:'!done'}],['phil',9,-6]]},
  lehi:{n:'레히',k:'dry',r:42,sp:[0,20],set:'house 16 12 6 5 3 3; cave -16 -10; rock -8 -12 2; rock 8 -10 1.8; rock 14 -14 2; rock -14 2 1.5; sheaves 18 -2; sheaves 22 2; sheaves 20 6; rockspring 2 2 .8 0 ?@spring; boulder 2 2 .8 0 ?!spring; fire -6 14',pc:'acacia rocks acacia wheat rocks',shop:[24,18],pop:'goat 4 -20 14 5',
   npc:[['inlaw',12,13,null,{c:'!fox'}],['judah',-8,-2,null,{c:'@fox,!free'}],['elder',4,8,null,{c:'@spring'}]]},
  gaza:{n:'가사와 소렉',k:'city',r:46,sp:[0,24],set:'wall -30 8 -4 8 5; wall 4 8 30 8 5; gate 0 8 5 6.4 ?!gate; temple 0 -30 1; house -18 0 7 6 3.6 1; house 18 -2 6 6 3.4 3 1; millstone -14 -14 1; bars -14 -17 1; dagon 0 -23 1; fire 8 -4; fire -8 -4; stall 14 16',pc:'palms cart palms',shop:[22,16],bed:[26,-2],crowd:[[8,-10],[-6,-8],[12,2],[-10,14]],pop:'camel 2 14 22 4',
   npc:[['deli',-12,2,null,{c:'!shorn'}],['lord',-8,4,null,{c:'!shorn'}],['boy',-8,-12,null,{c:'@shorn'}]]},
  hall:{n:'다곤의 신전',k:'city',like:'hall',room:[26,20,9],r:12,sp:[0,7],set:'dagon 0 -8.6 1; pillar -1.5 -1 8.9; pillar 1.5 -1 8.9; pillar -8 -4 8.9; pillar 8 -4 8.9; torch -5 -8 1; torch 5 -8 1; banquet -8 4 .8; banquet 8 4 .8',npc:[]}
 },
 C:[
  {n:'나실인 삼손',a:'zorah',rw:8,ret:['lehi',0,18,3.14],end:'여호와의 영이 삼손에게 크게 임하였다. 삼손은 몹시 화가 나서 아버지의 집으로 올라갔다.',s:[
   {t:'talk',npc:'mom',o:'어머니에게 태어난 이야기 듣기',p:['@1:3','@1:5'],y:'그 바위로 가 보겠습니다'},
   {t:'act',at:[-15,0],r:3.6,l:'바위에서 있었던 일 떠올리기',o:'언덕의 바위로 가기',cut:'wonder'},
   {t:'talk',npc:'dad',o:'아버지에게 딤나 여자 이야기하기',p:['@1:16'],y:'@1:17',th:'@1:18'},
   {t:'act',at:[-2,-6],r:3.6,l:'포도원 지나가기',o:'딤나의 포도원에 이르기',cut:'lion'},
   {t:'talk',npc:'bride',o:'딤나의 여자를 만나기',p:['어서 오세요. 당신의 이야기를 들었어요.'],y:'(마음에 드는구나)',cut:'honey',set:'feast'},
   {t:'talk',npc:'phil',o:'잔치에서 수수께끼 내기',p:['@1:29'],y:'@1:30',cut:'riddle',set:'done'}]},
  {n:'블레셋과의 싸움',a:'lehi',rw:12,ret:['gaza',0,22,3.14],end:'삼손은 블레셋 사람의 시대에 이십 년 동안 이스라엘의 사사가 되었다.',s:[
   {t:'talk',npc:'inlaw',o:'장인의 집을 찾아가기',p:['무슨 일로 왔는가?'],y:'@2:1',cut:'door'},
   {t:'collect',kind:'sheep',pts:[[-12,10],[10,2],[-4,-8]],l:'여우 붙들기',noun:'여우',o:'들에서 여우들을 붙들기'},
   {t:'act',at:[14,2],r:4.5,l:'홰에 불 붙이기',o:'블레셋 사람의 곡식밭으로 가기',cut:'foxes',set:'fox'},
   {t:'talk',npc:'judah',o:'에담 바위에서 유다 사람들을 만나기',p:['@2:14','@2:16'],q:[['@2:19',1,2],['너희부터 혼내 주겠다!',0]],wrong:'@2:17',cut:'bound',set:'free'},
   {t:'act',at:[4,2],r:4,l:'부르짖기',o:'몹시 목이 마르다. 여호와께 부르짖기',cut:'spring',set:'spring'},
   {t:'talk',npc:'elder',o:'이스라엘의 장로와 이야기하기',p:['@2:31'],y:'여호와께서 하신 일입니다'}]},
  {n:'들릴라와 마지막',a:'gaza',rw:15,end:'삼손은 이십 년 동안 이스라엘의 사사였다.',s:[
   {t:'act',at:[0,11],r:4,l:'성문을 뽑아 메기',o:'한밤중, 잠긴 가사 성문으로 가기',cut:'gates',set:'gate',go:['gaza',-6,6,-1.5]},
   {t:'talk',npc:'deli',o:'소렉 골짜기의 들릴라를 만나기',p:['@3:8'],q:[['(대답하지 않는다)',1,1],['내 힘의 비밀은…',0]],wrong:'(이 힘은 하나님께서 주신 것이다. 함부로 말할 일이 아니다.)',cut:'ask'},
   {t:'talk',npc:'deli',o:'날마다 조르는 들릴라와 다시 이야기하기',p:['@3:9'],y:'@3:14',th:'@3:15',cut:'shorn',set:'shorn'},
   {t:'act',at:[-12,-11],r:4,l:'맷돌 돌리기',o:'감옥에서 맷돌 돌리기',cut:'mill'},
   {t:'talk',npc:'boy',o:'인도하는 소년에게 말하기',p:['사람들이 당신을 부르러 왔어요. 다곤의 신전으로 가야 해요.'],y:'@3:27',cut:'feast',go:['hall',0,4,3.14],fade:1},
   {t:'act',a:'hall',at:[0,-1],r:3.4,l:'두 기둥을 붙잡기',o:'두 기둥 사이에 서서 하나님을 부르기',cut:'last',go:['zorah',-10,8,2]}]}
 ],
 S:{
  i_samson0:`# at=-14,4 clear=12 title
& mom 0 0 0; angel 1.8 1.2 230; me 60 0 0
@1:0 cam:8,3.6,10,0,1.2,0,6.4,3,8.4,0,1.2,0 fx:glow,1.8,4,0,8,.45 ~holy:0:.5:8
@1:1 mom=kneel c:angel
@1:2 c:angel mom=pray
@1:4 -angel mom=0 &kid1,3,3,200 kid1>-1,2 kid1=dance/.6 cam:-3.6,1.8,5,1,.9,1.6 ~kidlaugh:.4:.6 ~harp:0:.4`,
  wonder:`# at=-18,-2 clear=12
& dad 0 2.0 180 pray; mom 1.5 2.2 180; angel 60 0 0; me 60 1 0
@1:6 c:dad
@1:7 &angel,-1.7,.2,110 dad=0 dad^angel mom^angel cam:4,1.9,4.4,-.2,1.2,.8 fx:glow,-1.7,4,-2,7,.4 ~holy:0:.4:5
@1:8 c:dad
@1:9 c:angel
@1:10 +altarfire=af,0,0,1,0,-.3 dad=bow mom=bow angel@0,0,0,1 angel@0,0,0,3.4 cam:3.4,1.5,6,0,2.6,0,3.8,1.4,6.8,0,4.4,0 fx:sparks,0,0,3 ~ignite:.2:.8 ~bigfire:.6:.7:8 ~holy:.5:.6
@1:11 -angel dad=cover dad^mom mom=0 c:dad
@1:13 mom=give mom^dad c:mom ~harp:.4:.4`,
  lion:`# at=-2,-6 clear=11
& me 0 2 180; mom 60 0 0
: lion=l 1 -7 1 0
@1:20 l>.2,-.6 me=flee/.7 cam:-3.6,1.5,4,0,1,-1.6,-2.8,1.4,3.4,0,1,-.6 shake ~lion:.3:1 ~run:.6:.5
@1:21 l@.3,1.0,0 me=grab cam:2.6,1.5,3.6,.1,.8,1.4 fx:dust quake ~growl:0:.8 ~thud:1.6:.9 ~wind:0:.5:6
@1:22 -l me=0 me@.4,2.4,0 c:me`,
  honey:`# at=6,-4 clear=9
& me 0 0 60
: flatstone 1 .8 .7; heap 1 .8 .24 0 .3
@1:24 me=eat cam:2.6,1.5,2.4,.4,1.0,.4 ~flies:0:.5:6 ~eat:1.4:.6
@1:25 to:zorah,-12,7 &me,0,0,0,give &dad,.4,1.4,190,eat &mom,-1,1.4,160,eat +jar,0,.7,.7 cam:3.4,1.8,1.6,0,1.1,.8 ~eat:.4:.5
@1:26 to:zorah,10,-7 h19 &me,0,-1.2,0 &phil,1.8,1,220 &man*10,0,3.4,2.4,180,clap +lampstand,-2.6,0,1 +banquet,3.4,-1,1 cam:-5,2.4,-3.4,0,1.1,1.6 ~tamb:0:.6:7 ~cheer:.3:.5`,
  riddle:`# at=9,-6 clear=10 h=19
& me 0 -1 20; phil .8 1.4 200; bride -2 -.6 60; man*7 1 3.4 2 190
@1:27 c:me
@1:28 c:me
@1:31 phil=cover mans=look cam:-3.4,2,-3,.8,1.1,2 ~murmur:0:.7:5
@1:33 h22 me@-30,0,0 phil@-.9,-.2,230 phil=point bride^phil bride=slump c:phil
@1:34 h15 phil@30,0,0 mans@34,0 me@-.6,-.2,-90 bride@-2,-.3,90 bride=cover c:bride
@1:35 me=0 c:me
@1:36 bride=slump two:bride
@1:37 phil@.8,1.4,200 mans@1,3.4 me@0,-1,20 bride@-2,-.6,60 phil=point c:phil ~laugh:3:.7
@1:38 me=point c:me
@1:39 me=0 mans=flee mans>4,12 phil>>3,12 me>-6,6 cam:-3,2.2,6.6,0,1.2,1 fx:dust ~wind:0:.8:7 ~run:0:.6 ~thunderfar:.3:.6`,
  i_samson1:`# at=6,14 clear=12 title
& me 0 2 180
: goat=g1 1 2.4 1 90
@2:0 me>2,-1 g1>3.2,0 cam:-4,2.4,-4,1,1,1,-3.4,2.2,-4.6,2,1,-.6 ~lamb:.4:.6 ~steps:0:.5:6`,
  door:`# at=12,13 clear=10
& me -1.8 .4 90; inlaw .2 .2 -90 pushd
@2:2 c:inlaw
@2:3 inlaw=held two:inlaw ~door:.6:.7
@2:5 me=point c:me`,
  foxes:`# at=16,2 clear=13 h=18
& me -4 1 90 work
: fox=f1 -2 0 1.1 90; fox=f2 -2 .6 1.1 90; fox=f3 -2.4 2.6 1.1 90; fox=f4 -2.4 3.2 1.1 90; fox=f5 -3.2 4.6 1.1 90; fox=f6 -3.2 5.2 1.1 90; torch=t1 -3 .3 .8; sheaves=q1 4 -2 1; sheaves=q2 6 1 1; sheaves=q3 5 4 1
@2:6 f1>>6,-3.4 f2>>6.2,-2.8 f3>>7.4,.6 f4>>7.5,1.2 f5>>6.4,5.2 f6>>6.6,5.8 -t1 +bigfire=b1,4,-2,.8 +bigfire=b2,6.4,1,.9 +fire=b3,5,4,1.4 fx:smoke,5,0,1 fx:sparks,5,1,6 cam:-7,2.6,7,2,1,1,-6,3.2,9,3,1,1 ~run:0:.6 ~ignite:.8:.9 ~bigfire:1.2:.9:9
@2:7 &man*7,-1,6,2,90,point cam:-4,2,9,0,1.1,5 ~shout:0:.7 ~bigfire:0:.7:7
- t4 -mans &guard*8,-2,6,2,200 me=0 me@-4,1,0 me=point guards>>8,14 cam:-7,2.2,-2,-2,1.1,4 ~clash:.2:.6 ~run:.4:.7
@2:9 to:lehi,-13,-6 h12 &me,-1,.6,60,sitg cam:3.6,1.8,4.4,-.6,.8,0 ~wind:0:.6:4`,
  bound:`# at=-6,-2 clear=16
& me 0 0 90; judah 1.5 .2 -90; man*9 3.4 .6 2.2 -90
@2:15 c:me
@2:18 cam:-3.4,2.0,4.2,1,1.2,.2
@2:20 me=bound judah@-1.0,.6,60 judah=pull cam:2.8,1.6,2.8,0,1.1,0 ~rope:.2:.9 ~steps:2:.5
@2:21 judah>-6,8 mans@-7,8 &guard*12,8,0,3,-90 guards>>4,0 me=raise/.6 cam:-3.2,1.7,3.6,1,1.2,0 fx:glow,0,4,0,8,.6 ~shout:0:.9 ~run:0:.6 ~snap:3.4:1 ~holy:3:.5
@2:22 +jaw=jb,.55,.35,1.1,40,.06 me=work cam:1.8,1.3,2.2,0.3,0.84,0.2 ~bones:.6:.7
@2:23 me=raise jb!me guards=flee guards>>16,8 fx:dust cam:2.22,1.8,-1.46,0.13,1.52,0,2.01,1.79,-1.32,0.14,1.52,0 quake ~clash:.2:.7 ~shout:.5:.7 ~run:.6:.9 ~thud:1:.7
@2:24 c:me quiet
@2:25 -jb me=throw cam:3,1.8,3.4,0,1.1,0 ~thud:1:.5`,
  spring:`# at=2,2 clear=11 hide=boulder,rockspring
: boulder=bl 0 0 .8
& me 0 2.6 180 slump
@2:26 h14 cam:1.8,1.3,.2,0,.8,2.4 ~wind:0:.5:5 ~heart:.4:.6
@2:27 me=raise c:me
@2:28 -bl +rockspring=w1,0,0,.8 me=eat/.5 fx:sparks,0,0,2 cam:-2.8,1.6,3.8,0,.6,1 ~stonehit:.2:1 ~spring:.6:1 ~pour:1:.8 ~drink:4:.7
@2:29 me=pray c:me ~spring:0:.5:6`,
  i_samson2:`# at=0,2 clear=13 h=22 title
& me 60 0 0; guard*8 0 1.6 2.4 0
: torch=t1 -3 3 1; torch=t2 3 3 1
@3:0 cam:-6,3.4,-5,0,1.4,2,-5,3,-4.4,0,1.4,2 ~crickets:0:.4:8 ~murmur:0:.4:8
@3:1 cam:2.4,1.6,4.6,0,1.3,1.4`,
  gates:`# at=0,8 clear=14 h=23
& me 0 2.4 180
: gates=gt 0 0 1; torch=t1 -3.4 3 1; torch=t2 3.4 3 1
@3:2 me=pushd/.0 cam:2.2,1.6,6.4,0,1.6,1,1.8,1.5,5.6,0,1.6,.6 quake ~woodbreak:.8:1 ~gateopen:.3:.8 ~collapse:1.4:.6
@3:3 -gt +gates=g2,0,3,.62,20,1.5 me@0,3.2,0 me=raise me>0,9 g2>0,9,1.5 cam:-4,2,11,0,1.6,5,-4,2.2,14,0,1.7,9 ~steps:0:.9:7 ~wood:.6:.6
@3:4 to:zorah,-18,-14 h5.6 &me,0,0,200,raise +gates=g3,0,.1,.62,20,1.5 me>1,-5 g3>1,-5,1.5 cam:5,1.6,4,0,2,-2,5.4,1.8,2,.6,2,-4 ~wind:0:.6:7 ~steps:0:.8:7
@3:5 me=slump -g3 +gates=g4,2,-6,.62,20 c:me`,
  ask:`# at=-12,3 clear=10
& me 0 0 90 sit; deli 1.3 .3 -90; lord 60 0 0
@3:7 me@-40,0,0 lord@1.4,1.4,200 lord=give deli^lord +coins,2,.8,1 c:lord ~coins:.6:.8
@3:10 lord@60,0,0 h21 me@0,0,90 me=bound deli=point deli^me +lampstand=ls,-1.4,1.2,1 me=raise/.6 cam:2.4,1.7,3.2,.5,1.1,.2 ~rope:0:.6 ~shout:2.4:.4 ~snap:4:1
@3:11 me=0 deli=cover c:deli
@3:12 me=bound me=raise/.5 cam:1.82,1.81,2.94,0.12,1.44,0,1.66,1.8,2.65,0.13,1.44,0 ~rope:.2:.7 ~snap:3:.9 ~loom:4:.6`,
  shorn:`# at=-12,3 clear=10 h=22
& me 0 0 90 slump; deli 1.2 .3 -90
: lampstand -1.6 1.2 1; mat .4 1.6 1
@3:13 me=cover two:deli ~heart:.2:.6
@3:16 me@-40,0,0 deli^20,30 deli=wave c:deli
@3:17 &lord,2.6,2.2,220,give &guard*3,4,3.4,1.2,220 deli^lord cam:-2.4,1.8,3.6,1.6,1.1,1.2 ~coins:.6:.9 ~steps:0:.4:3
@3:18 lord@6,6,220 guards@7,7 deli=sitg deli@.5,1.6,180 me@.5,.7,180 me=lie cam:2.6,1.5,2.4,.4,.4,.9 ~crickets:0:.5:6
@3:19 &man2,-.5,1.0,90,work +hair,.1,.9,1 +knife=kf,0,0,1 kf!man2 cam:-1.9,1.3,2.4,0.3,0.64,0.9 ~shear:.4:.8 ~shear:2.4:.7
@3:20 fx:shorn -man2 -kf deli=0 deli@1.8,1.6,-90 me=0 me@.4,.8,60 me=raise lord@3.4,1.4,-90 guards@4,2.6 c:me ~wind:0:.5:6
@3:21 guards@1.4,1.0 me=bound guards=grab lord=point cam:-2.8,1.8,3.4,.8,1.1,.8 fo ~chain:.4:1 ~shout:.2:.5`,
  mill:`# at=-14,-14 clear=10 h=20
& me 0 2.0 90 pushd
: chains 1.4 2.4 1; torch -3 2 1
@3:22 me>1.8,1|1.9,-1|.2,-2 me=pushd cam:3.4,2.4,4.6,0,.8,0,2.8,2.2,4,0,.8,0 ~mill:0:.9:6 ~chain:.4:.6
- t5 me@0,2,0 me=raise fx:glow,0,5,0,8,.6 cam:1.2,1.5,4.6,0,1.3,2 ~harp:.4:.5 ~holy:.6:.4`,
  feast:`# at=0,60 clear=1
@3:24 to:hall,0,-3 &lord,-3,-2,20,raise &man*16,0,4,5,180,cheer cam:-9,4,7,0,1.6,-2,-8,3.4,6,0,1.6,-2 ~cheer:0:.8 ~tamb:0:.6:8 ~murmur:0:.6:8
@3:25 mans=raise c:lord ~cheer:.2:.9
@3:26 &me,0,6,180 &boy,.9,6,180,pull me>0,2.6 boy>.9,2.6 mans@6,5 cam:-3.4,1.8,-1.4,.3,1.1,3.6 ~laugh:0:.9 ~steps:0:.4:6`,
  last:`# at=0,-1 clear=11
& me 0 .4 0; man*12 3.6 3.4 2.6 200; woman*8 -3.2 3.6 2.2 160; man*10=m2 0 -5.4 3.2 0; lord 5 -5 -60
@3:28 me=0 cam:-5.4,2.6,7.6,1,1.5,0,-4.6,2.4,6.8,1,1.5,0 ~murmur:0:.8:8 ~laugh:.6:.6
@3:29 me=raise quiet cam:1.2,1.5,3.0,0,1.5,.2,.9,1.5,2.5,0,1.5,.2 ~holy:.2:.5:8
@3:30 me=pushd fx:stones,26 fx:dust mans=flee womans=flee m2=flee lord=flee quake cam:1.4,3.7,5.0,0,1.3,0,1.7,3.9,5.8,0,1.5,0 fo ~stonehit:.6:.9 ~quake:.4:1 ~collapse:2.4:1 ~rubble:3.6:1 ~shout:1:.6
@3:31 black ~rubble:0:.4
@3:32 to:zorah,-18,-6 h18 &dad,0,2,180,slump &mom,1.4,2.2,180,cover &man*6,.6,4,1.8,180,slump +tomb,0,-3,1 cam:-5,2.4,7,0,1.2,0,-4.4,2.2,6.2,0,1.2,0 ~wind:0:.5:9 ~harp:.6:.4`
 },
 Q:[[['나실인 삼손은 무엇을 하지 말아야 했나요?','머리에 칼을 대는 것','노래하는 것','걷는 것'],['삼손은 수수께끼의 꿀을 어디에서 얻었나요?','사자의 주검','시장','우물']],
  [['삼손이 레히에서 손에 든 것은 무엇인가요?','나귀의 턱뼈','긴 창','물매'],['목마른 삼손이 부르짖자 하나님은 무엇을 주셨나요?','물이 솟는 샘','포도주','비']],
  [['삼손의 힘은 누구에게서 온 것이었나요?','하나님','들릴라','다곤'],['마지막에 삼손은 무엇을 붙잡고 기도했나요?','집을 버틴 두 기둥','성문','맷돌']]]
}
