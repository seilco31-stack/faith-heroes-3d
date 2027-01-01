{ /*CH*/{n:'한나',sub:'엘가나의 아내 · 사무엘의 어머니',title:'한나의 기도',place:'라마와 실로',look:{tunic:0x4a6a8a,sash:0xc99a4a,cover:0xe8e0cc,hair:0x22160e,skin:0xd2a072},
  intro:['에브라임 산지, 라마.','나는 한나.\n엘가나의 아내다.','나에게는 아이가 없다.\n해마다 실로에 올라갈 때면\n눈물이 먼저 앞선다.','하지만 나는 안다.\n기도를 들으시는 분이 계시다는 것을.'],
  pray:['"여호와 앞에 내 심정을 통한 것뿐이오니." — 사무엘상 1장에서','"여호와와 같이 거룩하신 이가 없으시니." — 사무엘상 2장에서','"나를 존중히 여기는 자를 내가 존중히 여기고." — 사무엘상 2장에서']}/**/:0,
 cl:{linen:[0x587ea0,1,0xd0a24a],cover:0xf0e8d6,sash:0xb0843a},
 P:{elk:['엘가나','m a07a4a 6a4a2a b m4a5a3a','한나여, 함께 갑시다.'],pen:['브닌나','w a8486a d8a070 p1','우리 아이들을 좀 보세요.'],eli:['엘리','o e8e0cc c9b06a b p0 m3a5a8a','평안히 가라.'],sam:['사무엘','k f0e8d6','제가 여기 있습니다.'],hop:['홉니','m 9a4a3a - b','……'],phi:['비느하스','m 7a3a5a - b','……'],neigh:['이웃 여인','w 8a8a5a e8dcc0','오늘도 옷을 짓고 있네요.'],manG:['하나님의 사람','o 7a6a50 - s b','……'],c1:['아이','k b0704a',''],c2:['아이 둘','k 6f8f75',''],c3:['아이 셋','k c9a24e',''],lev:['레위 사람','m e8dcc0 c9b06a b','여호와의 집에 오신 것을 환영합니다.']},
 A:{
  rama:{n:'라마의 집',k:'hill',r:38,sp:[0,16],set:'house -10 -6 7 6 3.4 0 1; house 12 -10 6 5 3 3; house 18 6 5 5 3 3; well 6 4 1; jar 7.6 3; fire -4 0; bigtree 0 -14 1; sheep -18 12 6; grapes 16 -4',pc:'olive wheat oak olive wheat',shop:[14,16],bed:[-15,2],pop:'goat 4 -14 16 5; hen 4 4 -2 3',crowd:[[9,10],[14,0]],
   npc:[['elk',-5,2],['neigh',5,6,null,{c:'#2-3'}],['c1',-2,-3,null,{c:'@kids'}],['c2',1,-4,null,{c:'@kids'}],['c3',-1,-5,null,{c:'@kids'}]]},
  shil:{n:'실로 · 여호와의 집',k:'hill',r:42,sp:[0,22],set:'tabernacle 0 -12 1; altarfire 0 0 1.1; laver -4 -3.4 1.1; throne 5 -5.4 .7 -40; tentbig -20 8 1; tentbig 22 6 1; tentbig 24 -10 .9; fire -14 12; torch -4 -6 1; torch 4 -7 1; rock -16 -14 1.6',pc:'olive oak rocks olive oak',shop:[14,18],bed:[-20,8.6],pop:'goat 4 -14 18 5; bird 6 4 8 5; camel 2 20 16 4',crowd:[[-8,8],[8,8],[-10,2],[10,2]],
   npc:[['eli',4,-4.2],['elk',-3,10,null,{id:'elk2'}],['sam',-2,-5,null,{c:'#3'}],['lev',6,2],['manG',9,12,null,{c:'@blessed'}]]}
 },
 C:[
  {n:'한나의 기도',a:'rama',rw:8,ret:['rama',0,10,3.14],end:'때가 되어 한나가 아들을 낳았다. 그의 이름은 사무엘, "내가 여호와께 구했다"는 뜻이다.',s:[
   {t:'talk',npc:'elk',o:'남편 엘가나와 이야기하기',p:['@1:3'],y:'@1:4'},
   {t:'collect',kind:'sack',pts:[[6,-6],[-12,6],[10,8]],l:'길 떠날 짐 챙기기',noun:'짐',o:'실로에 올라갈 짐 챙기기'},
   {t:'talk',npc:'elk',o:'남편과 함께 떠나기',p:['@1:5'],y:'네, 함께 가겠어요',go:['shil',0,20,3.14],fade:1},
   {t:'act',a:'shil',at:[0,8],r:4,l:'가족과 제사 음식 먹기',o:'실로에서 제사를 드리고 함께 먹기',cut:'meal'},
   {t:'act',a:'shil',at:[0,-4],r:3.6,l:'여호와께 기도하기',o:'여호와의 집 문 가까이에서 기도하기',cut:'pray'},
   {t:'talk',a:'shil',npc:'eli',o:'제사장 엘리에게 대답하기',p:['@1:13'],q:[['@1:14',1,1],['당신이 무엇을 안다고 그러세요!',0]],wrong:'@1:15',th:'@1:19',cut:'peace'},
   {t:'talk',a:'shil',npc:'elk2',o:'이튿날 아침 남편과 이야기하기',p:['@1:21'],y:'@1:25',cut:'born',go:['rama',0,8,3.14]}]},
  {n:'서원을 지키다',a:'rama',rw:12,ret:['rama',0,10,3.14],end:'엘가나는 라마의 자기 집으로 돌아갔다. 아이는 제사장 엘리 앞에서 여호와를 섬겼다.',s:[
   {t:'talk',npc:'elk',o:'엘가나의 말 듣기',p:['@2:1'],y:'아이가 젖을 뗀 뒤에 데리고 가겠어요',th:'@2:3',cut:'stay'},
   {t:'collect',kind:'jar',pts:[[7,6],[-8,4],[2,-8]],l:'집안일 하기',noun:'물동이',o:'아기를 돌보며 물 긷기'},
   {t:'talk',npc:'elk',o:'엘가나에게 결심을 말하기',p:['아이가 벌써 이만큼 자랐구려.'],q:[['@2:6',1,2],['마음이 바뀌었어요. 보내지 않을래요.',0]],wrong:'(하나님께 드린 약속이다. 하나님이 주신 아이다.)',cut:'go',go:['shil',0,16,3.14]},
   {t:'talk',a:'shil',npc:'eli',o:'제사장 엘리에게 아이를 데려가기',p:['무슨 일로 왔느냐?'],y:'@2:11',cut:'give'},
   {t:'act',a:'shil',at:[0,4],r:4,l:'기도하며 노래하기',o:'제단 앞에서 감사의 노래 드리기',cut:'song'}]},
  {n:'해마다 지어 입힌 겉옷',a:'rama',rw:14,end:'한나가 눈물로 드린 기도는 한 아이를 통해 온 이스라엘에게 이르렀다.',s:[
   {t:'act',at:[-6,2],r:4.5,l:'작은 겉옷 짓기',o:'베틀 앞에 앉아 사무엘의 겉옷 짜기',cut:'robe'},
   {t:'talk',npc:'elk',o:'엘가나와 함께 실로로 떠나기',p:['@3:2'],y:'@3:4',go:['shil',0,16,3.14],fade:1},
   {t:'talk',a:'shil',npc:'sam',o:'사무엘 만나기',p:['@3:5'],y:'@3:6',cut:'wear'},
   {t:'talk',a:'shil',npc:'eli',o:'엘리의 축복 받기',p:['@3:8'],y:'아멘',cut:'sons',set:'blessed'},
   {t:'talk',a:'shil',as:'eli',npc:'manG',o:'제사장 엘리가 되어 하나님의 사람을 맞이하기',p:['엘리 제사장이여, 여호와의 말씀을 전하러 왔습니다.'],y:'(두려운 마음으로 듣는다)',cut:'word'},
   {t:'act',as:'sam',a:'shil',at:[-2,-3],r:4,l:'자리에 눕기',o:'어린 사무엘이 되어 여호와의 집 안에 눕기',cut:'call'}]}
 ],
 S:{
  i_hannah0:`# at=-4,2 clear=12 title
& me 3 1 -60; elk 0 0 40; pen -2.4 1 60; c1 -2 2.4 40; c2 -3.4 2.2 60; c3 -1 3 0 dance
@1:0 cam:7,2.8,8,0,1.2,.6,5.6,2.4,7,0,1.2,.6 ~birds:0:.5:7 ~kidlaugh:.8:.5
@1:1 pen=point pen^me me=cover elk@-6,-3,0 c:me ~laugh:1:.4 ~wind:0:.3:7`,
  meal:`# at=0,8 clear=11
& elk 0 -1.2 0 give; pen -1.8 -.2 60 sitg; c1 -2.2 1 80 sitg; c2 -1.4 1.6 140 sitg; c3 -2.8 .4 80 sitg; me 1.8 .6 -110 sitg
: mat 0 .3 1.8; breads 0 .2 1; basket .5 0 .9; jar -.5 .6 1
@1:6 pen=eat c1=eat c2=eat c3=eat cam:3.6,2.4,5,0,.8,.2,3,2.0,4.4,0,.8,.2 ~eat:.3:.5 ~murmur:0:.4:6 ~fire:0:.3:6
@1:2 elk>1.2,-.6 elk^me +breads=b2,1.4,.3,1 me=slump c:me
@1:7 &eli,4.95,-13.35,-40,sit eli@4.95,-13.35,-40,.3 me=0 me>1,-8 cam:4,2,4.6,1.4,1.1,-1,3.4,2,2,1.2,1.1,-4 ~steps:.4:.4:4`,
  pray:`# at=0,-5 clear=11 h=18.6
& me 0 .8 180 kneel; eli 4.95 -.35 -40 sit
@1:8 eli@4.95,-.35,-40,.3 me=cover cam:-1.6,1.4,-1.6,0,.9,.8,-1.3,1.3,-1.2,0,.95,.8 ~heart:.2:.5 ~wind:0:.3:6
@1:9 me=pray me=kneel quiet cam:1.3,1.3,-1.2,0,.95,.8,1.0,1.2,-.9,0,1.0,.8 ~harp:.2:.6
@1:10 eli^me ~wind:0:.3:4 c:me
@1:11 cam:-.8,1.2,-.6,0,1.05,.8
@1:12 eli=0 eli>1.8,.8 c:eli ~steps:0:.5:3`,
  peace:`# at=0,-5 clear=11 h=18.8
& me 0 .8 60; eli 1.6 1.2 -100
@1:16 eli=raise c:eli ~harp:.2:.6
@1:17 me=bow c:me
@1:20 me=0 to:shil,0,8 h7 &me,0,0,0,eat &elk,1.4,.6,-90,eat +mat,.6,.4,1.4 +breads,.6,.4,1 cam:-2.4,1.7,3.6,.4,1.0,.2 ~birds:0:.6:6`,
  born:`# at=0,8 clear=11
& me .6 0 0; elk -.8 0 0
: donkey=d1 -1.8 -.8 1 0
@1:22 me^180 elk^180 me=kneel elk=kneel cam:-3,1.5,-3.4,0,.8,0,-2.6,1.4,-3,0,.8,0 h7 ~harp:0:.4
@1:24 me=0 elk=0 me>1,9 elk>-.6,9 d1>-1.8,8 cam:4,2,11,0,1.1,2,5,2.2,13,0,1.1,7 ~steps:0:.5:5 ~birds:0:.5:5
@1:26/2 to:rama,-5,0 h20 &me,0,0,40,pray &elk,1.4,.4,-60 fx:glow,0,5,-2,10,.4 cam:2.4,2,4.4,.4,1.1,0 ~holy:0:.4:6
@1:27 -glow h8 me=hug +baby=b,.1,.3,1,40,.95 cam:1.8,1.5,2.4,.2,1.05,.1 ~baby:.4:.7 ~harp:1:.6
@1:28 me=0 me=hug quiet cam:-1.0,1.5,1.9,.1,1.2,.1`,
  stay:`# at=-5,1 clear=10
& me 0 0 40 hug; elk 3 2 -120
: baby=b .1 .3 1 40 .95; donkey=d1 4 3 1 40
@2:0 cam:-2.6,1.9,5,1.4,1.1,.8 ~baby:.6:.5
@2:2 c:me cam:1.6,1.5,2.6,.1,1.1,.1
@2:4 -b -d1 -elk me=dance &sam,1.0,.8,220,dance me=clap cam:-2.4,1.6,3.8,.4,.8,.4 h16 ~kidlaugh:.2:.7 ~harp:.4:.5`,
  go:`# at=0,4 clear=12
& me 0 0 0; sam .7 .3 0; elk -1.6 0 0
: cow=w1 -2.8 -1 1 0; cow=w2 -4.2 -1.6 1 0; cow=w3 -3.6 -3.4 1 0; sack=sk -1.6 .8 .8
@2:7 -sk me>.4,9 sam>1.1,9.2 elk>-1.6,9 w1>-2.8,8 w2>-4.2,7.4 w3>-3.6,5.6 cam:4.4,2,10,0,1,2,5.4,2.2,14,0,1,8 ~cow:.3:.6 ~hoof:0:.4:7 ~steps:0:.4:7
@2:8 to:shil,0,22 &me,0,0,180 &sam,.7,.1,180 &elk,-1.6,.4,180 me>0,-6 sam>.7,-6 elk>-1.6,-6 cam:-4,2,-9,0,1.1,-2,-3.6,1.9,-10,0,1.1,-5 ~steps:0:.4:5
@2:9 me=point me@.0,-6,180 sam@.8,-6,180 sam=gaze cam:.4,1.6,-2.6,.4,1.6,-16 ~harp:.3:.5`,
  give:`# at=2,-2 clear=11
& me 0 1 160; sam .6 1.4 170; eli .6 -1 0; elk -1.4 1.8 160
@2:10 -eli to:shil,0,2 &me,0,2,180 &sam,.7,2.2,180 &elk,-1.2,2.2,180,raise cam:4,2.2,5.4,0,1.1,0 ~fire:0:.6:5
@2:12 to:shil,2,-2 &me,0,1,160 &sam,.6,1.4,170 &eli,.6,-1,-10 &elk,-1.4,1.8,160 c:me
@2:13 me=kneel sam^me me^sam me=give c:me ~harp:.2:.6 ~heart:.2:.4
@2:14 me=0 sam=kneel me@-1,1.6,160 eli=raise cam:-2.4,1.5,-2,.4,.8,1.2 ~holy:0:.4:5`,
  song:`# at=0,4 clear=12
& me 0 0 0 raise; eli 2.4 -.6 -20; sam 1.6 .2 -20 pray; elk -1.6 -.4 10 pray; lev -3 .4 30; man*5 0 5.4 2.6 180
@2:15 quiet cam:0,1.4,3.4,0,1.4,0,0,1.5,2.6,0,1.45,0 ~harp:0:.8:9
@2:16 quiet cam:-3.4,1.8,3.2,0,1.3,0,-2.4,1.7,3.4,0,1.35,0 ~harp:.2:.6:8
@2:18 quiet me=give fx:birds,8 cam:4.4,3,6,0,1.4,0,3.4,2.6,5.4,0,1.4,0 ~harp:0:.6:8 ~wings:.6:.4
@2:20 quiet me=raise cam:1.0,1.2,2.2,0,1.5,0 ~harp:.2:.6:9
@2:22 quiet h18 cam:-1.4,1.0,2.8,0,1.6,0,-1.6,.9,3.4,0,1.9,0 ~harp:0:.7:9
@2:24 me=0 me@0,3,0 sam@.9,2.8,0 sam=hug me=hug me>0,14/.5 cam:-3,1.9,-2,0,1.1,4 ~wind:0:.3:5`,
  robe:`# at=-6,2 clear=10 h=20.6
& me 0 0 40 sitg; elk 60 0 0
: robe=r .7 .7 .8 40 .2; lampstand -1 .7 1; curtain 1.4 -1.2 .8 220; basket -.6 .9 .8
@3:0 cam:2.8,1.6,3.0,.2,.7,.1 ~loom:.2:.7:6 ~crickets:0:.4:7
- t4.5 me=work cam:-1.6,1.3,2.4,.2,.7,.2,-1.3,1.2,2.0,.2,.7,.2 ~loom:0:.6:8 ~harp:1:.4`,
  wear:`# at=-1,-3 clear=11
& me 0 1 200; sam -.5 -.3 20
@3:7 cam:3,1.6,3.6,-.2,.8,.2 ~harp:.2:.4
- t4.5 me=kneel sam=raise +robe=r,-.3,.3,.7,20,.4 c:sam ~cloth:.3:.8 ~cloth:1.6:.6 ~kidlaugh:2.4:.5
@3:17 -r me=hug sam=hug sam@-.25,.4,20 cam:1.8,1.4,2.8,-.1,.8,.6 ~harp:.2:.6`,
  sons:`# at=0,6 clear=11
& me 0 0 0; elk -1.4 0 0
@3:9 me>1,8 elk>-.4,8 me=wave cam:3.6,2,10,0,1.1,2 ~steps:0:.5:4
@3:10 to:rama,-3,1 h16 &me,0,0,40 &c1,1.2,1.4,200,dance &c2,2,.4,240,dance &c3,-.8,1.8,160,dance &elk,-1.8,.4,60 cam:4,2,5.4,.4,1,.6 ~kidlaugh:.2:.8 ~baby:2:.4
@3:11 me=sitg c1=sitg c2=sitg c3=sitg c:me ~harp:.2:.5`,
  word:`# at=4,-3 clear=11 h=18
& eli 0 -1 0 slump; hop 2.4 1 -120; phi 3 -.2 -100; me 60 0 0
@3:13 to:shil,0,1.6 h13 &hop,1.6,1,220,grab &phi,-1.4,1.2,160,grab &man4,.4,2.8,180,cover &man5,-.8,3.2,180,cover +basket,0,1.5,1.4 cam:2.61,1.48,1.32,0.4,1.21,2.6,2.39,1.48,1.45,0.4,1.21,2.6 ~murmur:0:.6:7
@3:14 to:shil,4,-3 &eli,0,-1,20,point &hop,1.4,1.2,200 &phi,2.2,.6,220 c:eli
@3:15 eli=cover c:eli
@3:16 hop^60 phi^60 hop>8,5 phi>9,4 cam:-2.6,1.8,2.6,1.6,1.1,.6 ~steps:0:.5:4 ~laugh:.6:.3
@3:19 eli=bow h20 fx:glow,0,6,-4,12,.5 -hop -phi high ~holy:0:.6:7 ~thunderfar:.5:.5`,
  call:`# at=-2,-5 clear=11 h=22.5
& sam 0 0 40 lie; eli 5 1 -90 lie; me 60 0 0
: lampstand -1.2 -.8 1; mat 0 0 1.2
@3:20 cam:2,1.5,2.8,0,.3,.1 fx:glow,0,6,-5,12,.3 ~crickets:0:.4:8 ~holy:.4:.6
@3:21 sam=0 eli=sitg sam@4,1.2,90 eli@5.2,1.2,-90 c:sam ~run:0:.4
@3:22 cam:3.4,1.5,2.6,5,.9,1
@3:24 sam@0,0,0 eli@30,0,0 sam=kneel fx:glow,0,5,-4,14,.7 cam:1.6,1.4,2.6,0,.8,0,1.3,1.2,2.1,0,.9,0 ~holy:0:.8:9
@3:25 sam=pray high ~holy:0:.6:8 ~thunderfar:.5:.4
@3:26 h6.4 -lampstand -mat sam=0 sam@.4,2,0 eli@4.6,1.4,-70 sam=pushd cam:-2.4,1.6,5,1,1,1.4 ~door:.2:.6 ~rooster:.8:.5
@3:27 eli=0 sam=0 sam@3.4,1.6,100 eli^sam c:eli
@3:29 sam=give c:sam ~heart:.2:.5
@3:30 eli=raise c:eli
@3:31 to:shil,0,8 h10 &man3=grown,0,-1,0 &man*9,0,4,3,180 grown=raise mans=kneel fx:glow,0,6,-6,12,.4 cam:-4.11,1.13,3.63,-1.78,0.8,5.73,-3.87,1.13,3.84,-1.78,0.79,5.74 ~murmur:0:.4:4 ~harp:.4:.6`
 },
 Q:[[['한나가 하나님께 구한 것은 무엇인가요?','아들','금','집'],['엘리는 기도하는 한나를 어떻게 오해했나요?','술에 취했다고 생각했다','잠들었다고 생각했다','노래한다고 생각했다']],
  [['한나는 젖을 뗀 사무엘을 어디로 데려갔나요?','실로의 여호와의 집','애굽','바닷가'],['한나는 약속을 어떻게 했나요?','하나님께 드린 약속을 지켰다','잊어버렸다','미루기만 했다']],
  [['한나가 해마다 사무엘에게 지어 준 것은?','작은 겉옷','신','장난감'],['밤에 사무엘을 부르신 분은 누구인가요?','여호와','엘리','엘가나']]]
}
