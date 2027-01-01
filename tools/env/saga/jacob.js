{ /*CH*/{n:'야곱',sub:'이삭의 아들 · 이스라엘',title:'벧엘의 하나님',place:'브엘세바',look:{tunic:0xc9b48a,sash:0x5a3f6a,hair:0x2a1c12,beard:true,mantle:0x5f4a74,skin:0xd2a070},
  intro:['브엘세바의 장막.','나는 야곱.\n형 에서의 발꿈치를 잡고 태어난 둘째다.','형은 들을 좋아하고\n나는 장막에 머물기를 좋아한다.','아버지의 눈이 어두워진 오늘,\n우리 집에 큰일이 시작된다.'],
  pray:['"내가 너와 함께 있어 네가 어디로 가든지 너를 지키며." — 창세기 28장에서','"여호와께서 과연 여기 계시거늘 내가 알지 못하였도다." — 창세기 28장에서','"당신이 내게 축복하지 아니하면 가게 하지 아니하겠나이다." — 창세기 32장에서']}/**/:0,
 cl:{linen:[0xcdb98e,1,0x5a3f6a],mantle:[0x5f4a74,2,0x2a1f3a,0xc99a4a],sash:0x5a3520},
 P:{isaac:['이삭','o d6c094 - m48695a','눈이 어두워 잘 보이지 않는구나.'],reb:['리브가','g b0583a e8dcc0 p1','내 아들아, 조심하거라.'],esau:['에서','m 8a4a2a - b h7a3218 m5a3a20','사냥 다녀오겠습니다!'],laban:['라반','m a6694a - b m5a3f58','너는 참으로 내 혈육이로다.'],rachel:['라헬','w 4a7a8a e8dcc0 p1','양들이 목말라해요.'],leah:['레아','w 8a6f9a d8c0a8 p1','아이들을 돌보고 있어요.'],shep:['목자','m 9a7a4a 5c3a2a b s','우리는 하란에서 왔습니다.'],angel:['천사','m ffffff - p0 ae2c878','……'],man:['하나님의 사자','m f4eedc - me2d6b8 p0 b','……'],serv:['종','m 9a8a6a e6dcc6','떼를 나누어 놓았습니다.'],boy1:['아들','k b0704a',''],boy2:['아들 둘','k 6f8f75',''],boy3:['아들 셋','k c9a24e','']},
 A:{
  beer:{n:'브엘세바의 장막',k:'dry',r:38,sp:[0,14],set:'tentbig 8 -10 1; tentbig -10 -10 1; tentbig 18 0 .8; well -2 6 1; fire 1 -4; pitch 1 -4 .7 0; sheep -14 8 7; bed 8 -11 .9; jar -7 -8; bush 14 10',pc:'acacia wheat acacia rocks acacia rocks',bed:[18,.4],shop:[-20,0],pop:'camel 2 22 10 4; goat 5 -8 14 5; hen 4 4 2 3',
   npc:[['isaac',8,-8.6,null,{act:'sit'}],['reb',-7,-7],['esau',14,6,null,{c:'!sold'}]]},
  bethel:{n:'벧엘',k:'hill',r:34,sp:[0,14],set:'rock -8 -6 1.6; rock 9 -10 1.8; rock -14 6 1.2; pillowstone 0 -4 1.2 0 ?!pil; pillarstone 0 -4 1.1 0 ?@pil; bush 5 -6; bush -4 2',pc:'rocks rocks oak rocks rocks'},
  haran:{n:'하란',k:'town',r:40,sp:[0,16],set:'well 0 0 1.1; trough 3 .8 1; flatstone 0 0 1 0 ?!open; house -14 -10 6 5 3.2 0 1; house 12 -14 7 6 3.4 0 1; house 22 -2 5 5 3 3; tentbig -18 6 1; wheat 16 12; fire 6 -8',pc:'olive stall cart olive flock',bed:[-18,6.4],shop:[-8,14],pop:'goat 5 14 8 6; camel 3 -22 14 4; hen 3 6 -4 3',
   npc:[['shep',-3,2.6,null,{c:'!wed'}],['rachel',4,3,null,{c:'@open'}],['laban',8,-9],['leah',14,-8,null,{c:'@wed'}]]},
  jabbok:{n:'얍복 나루',k:'green',r:42,sp:[0,-22],riv:0,snd:'river',set:'tentbig -10 -24 1; tentbig -20 -18 .8; rock 10 -8 1.2; rock -8 9 1.3; bigtree 14 20 1; altar 6 22 1 0 ?@home; fire 4 -20; tentbig -12 24 1 0 ?@home',pc:'olive rocks oak rocks olive oak',pop:'goat 6 14 -20 5; camel 3 20 -12 4',
   npc:[['serv',2,-16,null,{c:'!alone'}],['rachel',-7,-20,null,{id:'rachel2',c:'!alone'}],['leah',-5,-22,null,{id:'leah2',c:'!alone'}],['esau',3,16,null,{id:'esau2',c:'@alone,!home'}],['rachel',-6,20,null,{id:'rachel3',c:'@home'}]]}
 },
 C:[
  {n:'장자의 축복',a:'beer',rw:6,ret:['bethel',0,12,3.14],end:'야곱은 형의 미움을 피해 브엘세바를 떠나 하란으로 향했다.',s:[
   {t:'talk',npc:'reb',o:'어머니 리브가와 이야기하기',p:['@1:3'],y:'@1:4',th:'@1:5'},
   {t:'collect',kind:'sheep',pts:[[-16,4],[-8,12]],l:'염소 새끼 데려오기',noun:'염소 새끼',o:'염소 새끼 두 마리 데려오기'},
   {t:'talk',npc:'reb',o:'어머니에게 돌아가기',p:['잘했다. 이제 형의 옷을 입고 별미를 들고 가거라.'],q:[['속이는 것은 마음에 걸립니다…',1,1],['거짓말쯤이야 괜찮지요!',0]],wrong:'@1:7',cut:'dress'},
   {t:'talk',npc:'isaac',o:'별미를 들고 아버지 이삭께 가기',p:['@1:15'],y:'@1:16',cut:'bless',set:'sold'},
   {t:'talk',npc:'reb',o:'어머니의 다급한 부름 듣기',p:['형이 몹시 화가 났다. 하란의 외삼촌 라반에게로 피하거라.'],y:'어머니, 다녀오겠습니다',cut:'leave'}]},
  {n:'벧엘과 라반의 집',a:'bethel',rw:12,ret:['jabbok',0,-20,0],end:'라반은 손자들과 딸들에게 입 맞추며 축복하고 돌아갔다. 야곱은 가나안으로 향했다.',s:[
   {t:'act',at:[0,-2],r:3.4,l:'돌을 베고 눕기',o:'해가 졌다. 돌 하나를 베고 눕기',cut:'dream',set:'pil'},
   {t:'act',at:[0,-2],r:3.6,l:'기름을 붓고 서원하기',o:'세운 돌기둥 앞에서 서원하기',cut:'vow',go:['haran',0,14,3.14]},
   {t:'talk',a:'haran',npc:'shep',o:'우물가의 목자에게 라반의 소식 묻기',p:['라반이요? 잘 압니다. 저기 그의 딸 라헬이 양을 몰고 오네요.'],y:'고맙습니다'},
   {t:'act',a:'haran',at:[0,1.6],r:3,l:'우물 아귀의 돌 옮기기',o:'우물의 큰 돌을 옮기고 양 떼에게 물 먹이기',cut:'well',set:'open'},
   {t:'talk',a:'haran',npc:'laban',o:'외삼촌 라반과 품삯 정하기',p:['네가 내 생질이라고 어찌 공으로 일하겠느냐? 네 품삯을 말하여라.'],y:'@2:17',cut:'seven',set:'wed'},
   {t:'talk',a:'haran',npc:'laban',o:'라반에게 따져 묻기',p:['@2:22'],y:'다시 칠 년을 섬기겠습니다',th:'@2:23'},
   {t:'collect',a:'haran',kind:'sheep',pts:[[18,6],[-16,14],[24,10]],l:'양 치기',noun:'양 떼',o:'흩어진 양 떼 돌보기'},
   {t:'voice',a:'haran',at:[-4,8],r:4,l:'하나님의 음성 듣기',who:'하나님의 음성',o:'들에서 하나님의 음성 듣기',p:['@2:25'],q:[['@2:28',1,1],['이곳이 편하니 더 머물겠습니다.',0]],wrong:'@2:27',cut:'galeed'}]},
  {n:'얍복 나루',a:'jabbok',rw:15,end:'야곱의 열두 아들이 이스라엘 열두 지파의 조상이 되었다.',s:[
   {t:'act',at:[-2,-14],r:4,l:'하나님께 기도하기',o:'두려운 마음을 안고 강가로 가서 기도하기',cut:'fear'},
   {t:'collect',kind:'sheep',pts:[[12,-18],[18,-24],[-14,-12]],l:'예물 떼 나누기',noun:'예물 떼',o:'형에게 보낼 가축을 떼로 나누기'},
   {t:'talk',npc:'serv',o:'종에게 예물을 맡기기',p:['누구의 것이냐고 물으면 무엇이라고 대답할까요?'],y:'@3:9',cut:'gifts'},
   {t:'act',at:[8,-10],r:5,l:'홀로 남아 있기',o:'밤, 강가에 홀로 남기',cut:'wrestle',set:'alone',go:['jabbok',2,8,0]},
   {t:'talk',npc:'esau2',o:'다가오는 형 에서에게 나아가기',p:['야곱아…!'],y:'(몸을 일곱 번 땅에 굽힌다)',cut:'esau',set:'home'},
   {t:'talk',npc:'rachel3',o:'가족에게 이방 신상을 버리라고 말하기',p:['벧엘로 올라간다고요? 무엇을 준비할까요?'],y:'@3:32',cut:'oak'}]}
 ],
 S:{
  i_jacob0:`# at=8,-8 clear=9 title
& isaac 0 -.8 0 sit; esau 1.6 1.2 210; me -12 8 90
@1:0 cam:7,3.4,9,0,1.2,-1,5.4,2.8,7.6,0,1.2,-1 ~wind:0:.3:7 ~sheep:1.6:.4
@1:1 c:isaac isaac=talk quiet
@1:2 esau>9,12 cam:-3,1.9,3,3,1.1,3 ~steps:.3:.5:4
@1:3 to:beer,-6,-4 &reb,0,0,90,point &me,1.4,.4,-100 c:reb`,
  dress:`# at=-6,-5 clear=9
& me 0 0 60; reb 1.1 .6 -120
@1:8 cam:-2,1.9,3,.5,1.1,.2 ~harp:0:.3
@1:10 reb=work two:reb ~cloth:.5:.8 ~cloth:3:.6
@1:11 c:me me=slump ~cloth:.3:.7
@1:12 me=0 reb=give +jar=pot,.55,.35,.5,0,1.0 ~pots:.6:.5
- t3.2 -pot me>8,-2 cam:-2,2,3,4,1.1,-1 ~steps:0:.5:4`,
  bless:`# at=8,-8 clear=9
& isaac 0 -.7 0 sit; me 0 .9 180 kneel
@1:13 isaac=give cam:2.4,1.3,1.6,0,.9,0
@1:14 quiet c:me
@1:17 me@0,.2,180 me=kneel cam:-2.2,1.4,1.4,0,.9,-.2 ~harp:.4:.4
@1:18 isaac=raise cam:1.5,1.5,2.5,0,1.05,-.4,1.2,1.45,2.1,0,1.1,-.5 fx:glow,0,3,-1,6,.35
@1:20 -glow me=0 me>-14,2 &esau,10,9,-140 esau>1.2,1.4 cam:4,2.4,6,0,1.1,0 ~steps:0:.5:7
@1:22 esau=give two:esau
@1:23
@1:24/1 quiet c:esau
@1:26 c:isaac
@1:24/2 esau=cover quiet c:esau
@1:27 esau=kneel quiet cam:1.6,1.5,-2.0,1.0,.8,1.4
@1:28 esau=slump cam:3.6,2.2,4.4,.8,.7,1 h18 ~wind:0:.6:9`,
  leave:`# at=7,-6 clear=10
& isaac 0 -2.4 0 sit; me 0 0 180 bow; reb 1.8 -.6 -140
@1:30 cam:2.6,1.5,-.4,0,.9,-2.2
@1:31 isaac=raise me=kneel ~harp:.3:.4
@1:32 me=0 me@-2,8,0 me>-7,20 reb@-1,6,-20 reb=wave cam:-.4,2,3.6,-4,1.2,14 h17 ~steps:0:.5:6 ~wind:1:.5:7`,
  i_jacob1:`# at=0,6 clear=10 title
& me 0 4 180
@2:0 t9 me>0,-7 cam:-6,3,4,0,1,-3,-4.6,2.6,1,0,1,-6 h19 ~wind:0:.6:9 ~steps:.3:.4:5 ~crickets:3:.4:6`,
  dream:`# at=0,-4 clear=16 bare
& me 0 1.0 180 lie; angel=a1 -.6 -4 0; angel=a2 .7 -9 180; angel=a3 -.6 -15 0
: stairs 0 -3 1
@2:1 h22 dream a1@-.6,-4,0,1.4 a2@.7,-9,180,4.4 a3@-.6,-15,0,8.4 cam:3.6,1.4,6.4,0,3.4,-6,2.6,1.2,7.4,0,5.4,-9 ~harp:.3:.7 ~holy:0:.6:9
@2:2 dream cam:1.6,.7,3.6,-.2,2.6,-3 fx:glow,0,15,-22,16,.8 ~holy:0:.6:7
@2:3 dream cam:0,9,-14,0,1,2,0,7,-10,0,.6,2
@2:4 dream c:me cam:1.6,1.6,2.8,0,.3,.6 ~holy:0:.5:9
@2:5 h6 -stairs -a1 -a2 -a3 -glow me=0 me=slump/.7 c:me ~birds:0:.5:7`,
  vow:`# at=0,-4 clear=12
& me 0 1.8 180 pour; angel 60 0 0
@2:6 h7 cam:2.8,1.9,3.4,0,.9,.2,2.3,1.8,2.8,0,1.0,.2 ~oilpour:.6:.8 ~pour:3:.3
@2:7 me=raise c:me
@2:8 me=kneel cam:1.6,1.3,-2.4,0,.9,1.6 ~harp:.4:.4`,
  well:`# at=0,0 clear=12 hide=flatstone
: flatstone=fs 0 0 1 0 .9; sheep=s1 5 4 1 -110; sheep=s2 6 3.2 1 -110; sheep=s3 6.4 4.6 1 -110
& me 0 1.9 180 pushd; rachel 7 5 -110; shep -3.4 2 120
@2:9 rachel>3.4,3.6 s1>3.4,2 s2>4,1.6 s3>4.6,2.4 cam:-4,2.6,6.4,1,1,1,-3.4,2.3,5.6,2,1,1.4 ~sheep:.3:.7 ~lamb:2:.5
@2:10 fs>-2.4,.6 me>-.2,1.3 cam:3.4,2.2,4.2,0,.8,0 ~slide:.2:.9 ~stone:1.4:.7 ~pour:3:.8
@2:13 me@1.8,3.2,80 me=0 rachel^me me=cover ~harp:.2:.4 cam:2.9,1.46,6.39,2,1.11,3.25,2.81,1.46,6.07,2,1.11,3.25
@2:11 me=0 me^rachel c:me
@2:12 c:rachel
@2:14 -s1 &laban,10,-5,0 laban>2.8,1.8 rachel@4.6,3.6,-100 cam:4.23,1.46,5.82,2,1.1,3.25,4.01,1.46,5.56,1.99,1.1,3.25 ~run:0:.7
@2:15 laban=hug me=hug me@2.1,2.5,150 c:laban`,
  seven:`# at=6,-8 clear=11
& me 0 0 90; laban 1.6 0 -90; rachel 3.6 2.4 -130; leah 5 -1 -100
@2:18 c:laban
@2:19 -laban -rachel -leah to:haran,14,8 &me,0,0,120,work &rachel,3,-1,-90 +sheep=s1,2,2,1,0 +sheep=s2,3,3,1,60 +sheep=s3,-1,3,1,90 h17 cam:-3.4,2.2,4.4,1,.9,.6 ~shear:.3:.5 ~sheep:2:.5
@2:20 to:haran,6,-9 h20 &man*8,0,0,3,.,clap &me,0,1.4,60 &leah,1.1,1.8,-120 +table,0,-.6,1 +lampstand,-1.6,0 cam:4,2.4,6,0,1,.4 ~tamb:0:.6:6 ~cheer:.6:.4
@2:21 h7 -mans -leah -table &laban,1.6,1.4,-90 me=point me^laban c:me`,
  galeed:`# at=-4,8 clear=16
& me 0 0 -90; rachel 1.4 .6 -90; leah 1.8 -1 -90; boy1 2.6 1.4 -90; boy2 3.0 0 -90; boy3 3.4 -1.4 -90
: camel=c1 4.4 1.6 1 -90; camel=c2 6.4 -1.6 1 -90; sheep=s1 5 3.4 1 -90; sheep=s2 6 3.8 1 -90; donkey=d1 3.6 3 1 -90
@2:29 me>-14,2 rachel>-12.6,2.6 leah>-12.2,1 boy1>-11.4,3.4 boy2>-11,2 boy3>-10.6,.6 c1>-9.6,3.6 c2>-7.6,.4 s1>-9,5.4 s2>-8,5.8 d1>-10.4,5 cam:-6,3,9,0,1.2,0,-12,3,10,-7,1.2,2 ~camels:.4:.7 ~sheep:2:.5 ~kidlaugh:3:.4
@2:30 to:bethel,6,6 h17 &me,0,0,0 &laban,1.4,9,190 &man*4,3,11,1.6,190 laban>.6,1.6 mans>2.4,4 me^laban cam:-4,2.4,5,.6,1.1,1,-3.4,2.2,3.6,.4,1.2,.8 ~hoof:0:.6:6
@2:31 h19.4 laban=lie laban@.6,1.6,10 mans@-7,9 me@-8,-2 fx:glow,.6,3,1.6,7,.6 cam:3.3,1.8,3.0,.6,.4,1.8
@2:32 cam:1.6,2.8,3.2,.6,.3,1.6 ~holy:0:.5:6
@2:33 h9 -glow laban=0 me@-.9,1.2,80 laban^me c:laban
@2:34 +stonepile,0,-1.2,1 +pillarstone,-1.6,-1.6,1 me=work laban=work mans@0,3.4 cam:3.6,2.4,4,-.4,.7,-.4 ~stone:.4:.8 ~stones:2:.6
@2:35 laban=raise c:laban
@2:36 laban=wave laban>6,12 mans>6,14 me=wave cam:-2.4,2,-3.4,2,1.2,5 ~hoof:.6:.4:6`,
  i_jacob2:`# at=0,-20 clear=14 title
& me 0 2 0; rachel -1.6 .8 0; leah 1.6 .8 0; boy1 -.8 0 0; boy2 .6 -.2 0
: camel=c1 -4 -1 1 0; sheep=s1 3 0 1 0; sheep=s2 4 -1 1 0
& angel=a1 -4 14 180; angel=a2 0 16 180; angel=a3 4 14 180; angel=a4 -7 17 180; angel=a5 7 17 180
@3:0 a1@-4,14,180,1.4 a2@0,16,180,2.6 a3@4,14,180,1.4 a4@-7,17,180,2.4 a5@7,17,180,2.4 me=look cam:3.4,1.8,-3,0,2.4,12,2.4,1.7,-1.4,0,2.8,12 ~holy:0:.6:7 ~harp:.6:.5
@3:1 me=point c:me
@3:2 -a1 -a2 -a3 -a4 -a5 &serv,.8,6,180,point me=slump h17 cam:-3,1.8,5.4,.4,1.1,3 ~run:0:.6`,
  fear:`# at=-2,-14 clear=12
& me 0 0 0 kneel
@3:4 h19 cam:1.8,1.3,2.8,0,.8,0,1.5,1.2,2.3,0,.85,0 ~river:0:.5:9
@3:5 quiet cam:-1.6,1.0,2.0,0,.95,0 ~river:0:.3:9`,
  gifts:`# at=2,-14 clear=16
& me -4 -3 60 point; serv 0 0 0; man3 3 -4 0; man4 7 -7 0
: goat=g1 1 2 1 0; goat=g2 2 1 1 0; sheep=s1 3 -1 1 0; sheep=s2 4 -2 1 0; camel=c1 6 -3 1 0; cow=w1 8 -4 1 0; donkey=d1 9 -6 1 0
@3:6 h18 cam:-7,3.4,2,2,1,-1,-6,3,4,3,1,1 ~lamb:.4:.5 ~cow:2:.5 ~camels:3:.5
@3:7 serv>2,20 g1>3,22 g2>4,21 man3>4,14 s1>4,17 s2>5,16 c1>7,12 w1>9,9 man4>8,5 d1>10,6 cam:-6,4,10,3,.6,8,-6,4.4,13,4,.6,10 ~splash:0:.7 ~river:0:.6:9 ~hoof:0:.4:8
@3:10 c:me h19`,
  wrestle:`# at=8,-11 clear=16
& me 0 0 90; man 1.0 0 -90
@3:12 h22 me=grab man=grab cam:3,1.7,3.4,.5,1.1,0,-1.4,1.6,3.6,.5,1.1,0 ~river:0:.4:9 ~cloth:.4:.7 ~cloth:2:.7 ~run:3.4:.3
@3:13 h4 man=pushd me=slump cam:-2,1.5,2.6,.4,.9,0 shake ~thud:.4:.7
@3:14 h5 man=0 me=kneel me@.2,0,90 c:man
@3:15 me=pull quiet cam:1.9,1.8,1.4,0.3,1.04,0
@3:16 man=raise cam:-.8,1.0,1.8,.8,1.5,0 fx:glow,1,3,-1,7,.6 ~holy:0:.6:9
@3:17 quiet by:me cam:2,1.8,1.3,.2,.8,0
@3:18 man=give cam:2.6,1.8,3,.5,1.0,0 ~harp:.4:.5
@3:19 h7 -man -glow me=0 me@0,2,0 me=held me>-.8,5.4/.25 cam:3.4,1.6,7.0,0,1.05,2.4,3.4,1.6,8.4,-.7,1.05,4.8 ~birds:0:.6:8 ~steps:0:.4:6`,
  esau:`# at=2,10 clear=22
& me 0 0 0; esau 1 11 180; man*12 1 15 3 180; rachel -2 -2 0; leah 2 -2.4 0; boy1 -1 -2.6 0; boy2 .8 -2.8 0; boy3 -2.8 -3 0
@3:20 me=bow/.3 cam:-3,1.4,-2.4,.6,1,8,-2.4,1.2,-2,.6,1,7 ~march:0:.6:7 ~wind:0:.3:8
@3:21 me=0 esau>>.8,1.0 me=hug/.5 esau=hug/.5 cam:3.4,1.7,2.6,.3,1.2,.4,2.6,1.6,1.8,.4,1.25,.5 ~run:0:.7 ~harp:2.6:.6
@3:22 esau@1.6,1.2,-130 esau=0 me=0 me^esau rachel>-1.4,-.6 leah>-.4,-1.2 c:esau
@3:23 c:me me=give
@3:25 c:esau
@3:24 me=pray c:me
@3:27 c:me
@3:28 esau>4,18 mans>2,24 esau=0 me=wave cam:-2.2,2,-2.6,2,1.2,8 ~march:0:.4:6
@3:30 to:jabbok,6,22 &me,0,2.8,180,raise &rachel,1.6,3.4,190,pray &leah,-1.6,3.4,170,pray &boy1,.8,4.4,180,pray &boy2,-.6,4.4,180,pray +altarfire,0,0,1 cam:1.95,1.93,-0.11,0,1.21,2.68,1.75,1.89,0.17,0,1.2,2.67 ~fire:0:.6:7`,
  oak:`# at=13,22 clear=13
& me 0 0 180 work; rachel -1.6 .8 130 give; leah 1.8 .8 220 give; serv -2.6 -.4 100 give; boy1 2.6 0 240 look
: baal .55 -.35 .34 30; baal=b2 -.5 -.4 .26 -20; coins .05 -.75 1
@3:34 cam:-3.6,2.2,4.8,.2,.8,0,-3,2,4,.2,.8,0 ~dig:.3:.8 ~coins:1.4:.5
@3:33 -baal -b2 -coins me=raise c:me
@3:35 h18 me=kneel fx:glow,0,6,-4,12,.6 cam:1.8,2.4,-2.6,0,.7,0 ~holy:0:.6:8
@3:36 h9 -glow to:jabbok,0,14 &me,0,0,0 &man*11,0,-1.6,2.4,0 &boy1,1.2,.4,0 cam:0,2.4,7,0,1.2,-1,0,3.4,10,0,1.2,-1 ~harp:.4:.6`
 },
 Q:[[['야곱을 도와 별미를 만든 사람은 누구인가요?','어머니 리브가','누이 디나','외삼촌 라반'],['속임수의 결과 야곱은 어떻게 되었나요?','형의 미움을 받아 집을 떠났다','왕이 되었다','상을 받았다']],
  [['벧엘의 꿈에서 땅과 하늘 사이에 서 있던 것은?','사닥다리','나무','탑'],['야곱이 라헬을 위해 처음 섬기기로 한 기간은?','칠 년','삼 년','일 년']],
  [['얍복 강가에서 야곱이 새로 받은 이름은?','이스라엘','아브라함','에돔'],['다시 만난 에서는 야곱에게 어떻게 했나요?','달려와 안고 함께 울었다','칼을 뽑았다','모른 척했다']]]
}
