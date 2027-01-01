{ /*CH*/{n:'드보라',sub:'랍비돗의 아내 · 여선지자 사사',title:'일어나라, 이날이라',place:'에브라임 산지',look:{tunic:0x6a3f6a,sash:0xc99a3a,cover:0xe8dcc0,hair:0x3a2a20,skin:0xcf9c70},
  intro:['사사들이 다스리던 때, 에브라임 산지.','나는 드보라.\n랍비돗의 아내요, 여호와의 말씀을 전하는 사람이다.','가나안 왕의 철 병거 구백 대가\n이십 년 동안 우리를 짓눌렀다.','사람들은 이 종려나무 아래로 나를 찾아온다.\n나는 여호와의 뜻을 전한다.'],
  pray:['"여호와께서 너에 앞서 나가지 아니하시느냐." — 사사기 4장에서','"깰지어다 깰지어다 드보라여." — 사사기 5장에서','"주를 사랑하는 자들은 해가 힘 있게 돋음 같게 하시옵소서." — 사사기 5장에서']}/**/:0,
 cl:{linen:[0x7a4a78,1,0xd0a24a],cover:0xeee2c8,mantle:[0x8a5a3a,2,0x3a2014],sash:0xc99a3a},
 P:{barak:['바락','m 8a5a3a 6a3a1a b m7a2a20 s','드보라여, 말씀을 기다립니다.'],man:['마을 사람','m 7a8a6a e6dcc6 b','큰길은 위험합니다.'],wom:['마을 여인','w 9a6a5a d8c8a8','우물에 가기도 무서워요.'],suit:['재판받으러 온 사람','m a08a5a 5c3a2a b s','판단해 주십시오.'],run:['심부름꾼','m c9a24e -','어디든 달려가겠습니다!'],zeb:['스불론 사람','m 6a7a8a 8a6a34 b','우리는 목숨을 걸고 나섰습니다.'],elder:['마을 장로','o 8a7a5a - s','평안한 날이 왔소.'],rider:['나귀 탄 사람','m b08a4a e6dcc6 b','이제 큰길로 다닙니다!'],jael:['야엘','w b0704a 7a2f2a p2','장막으로 들어오세요.'],sis:['시스라','m 4a4a52 2a2a30 b m6a1a1a','……']},
 guard:{tunic:0x4a4a52,cover:0x2a2a30,sash:0x6a1a1a},
 A:{
  ephraim:{n:'드보라의 종려나무',k:'green',r:42,sp:[0,16],set:'palm 0 -4; palm 2 -6; palm -3 -7; flatstone 0 -1.6 .9; house -16 -8 6 5 3.2 0 1; house 16 -10 6 6 3 1; house 22 4 5 5 3 3; well 10 4 1; rock -10 8 1; fire 7 -4; sheep -18 12 6; bush 5 8',pc:'olive wheat olive oak olive wheat',shop:[-9,14],bed:[24,12],pop:'goat 4 14 14 5; hen 4 -10 -2 3; camel 1 -24 2 3',crowd:[[-7,3],[8,7],[-12,-2]],
   npc:[['man',4,6],['wom',8,3],['suit',-2,3,null,{c:'!judged'}],['run',-6,6,null,{c:'!called'}],['barak',2.4,2,null,{c:'@came'}]]},
  tabor:{n:'다볼 산',k:'hill',r:42,sp:[0,22],bump:[0,-4,10,2.2],riv:-30,snd:'river',set:'rock -10 -8 1.6; rock 10 -10 1.4; tentbig 26 14 1; bigtree 21 18 .9; rock -18 10 1.8; fire -12 18',pc:'oak rocks oak rocks oak',crowd:[[-5,14],[-8,17],[5,15],[8,18],[-3,19],[10,14]],
   npc:[['barak',2.4,-1,null,{id:'barak2'}]]},
  song:{n:'기쁨의 마을 길',k:'green',r:42,sp:[0,18],set:'palm 0 -8; palm -3 -10; palm 3 -9; house -16 -4 6 5 3.2 0 1; house 16 -6 6 6 3 1; house -20 10 5 5 3 1; well 8 6 1; trough 10.6 6.4; gate 0 -22 5 5.4; wall -22 -22 -5.5 -22 4.2; wall 5.5 -22 22 -22 4.2; sheep 18 14 6',pc:'olive wheat olive cart olive',shop:[-9,14],bed:[-24,2],crowd:[[-5,-2],[5,-3],[-8,2],[3,-6],[-3,-6],[7,-1]],pop:'goat 4 -14 18 4; hen 4 10 0 3; bird 6 2 4 5',
   npc:[['barak',2.6,-1.6,null,{id:'barak3'}],['zeb',-3,1],['wom',7,4.4,null,{id:'wom3'}],['rider',1,12,null,{c:'@out'}],['elder',-9,5]]}
 },
 C:[
  {n:'종려나무 아래의 재판',a:'ephraim',rw:8,ret:['tabor',0,18,3.14],end:'드보라가 일어나 바락과 함께 게데스로 갔다.',s:[
   {t:'talk',npc:'man',o:'마을 사람의 하소연 듣기',p:['@1:3','@1:4'],y:'@1:7'},
   {t:'talk',npc:'wom',o:'우물가의 여인 만나기',p:['@1:5'],y:'@1:9',th:'@1:8'},
   {t:'talk',npc:'suit',o:'종려나무 아래에서 재판하기',p:['@1:16'],q:[['@1:17',1,2],['돈을 많이 낸 사람의 편을 들겠습니다.',0]],wrong:'(재판은 여호와께 속한 것이다. 바르게 판단해야 한다.)',cut:'judge',set:'judged'},
   {t:'voice',at:[-10,10],r:3.6,l:'여호와께 여쭙기',who:'드보라의 기도',o:'서쪽 바위 곁에서 여호와의 말씀 구하기',p:['@1:20'],y:'(말씀이 마음에 임한다)',th:'@1:21'},
   {t:'talk',npc:'run',o:'심부름꾼을 납달리로 보내기',p:['부르셨습니까, 드보라여.'],y:'@1:22',cut:'send',set:'called'},
   {t:'act',at:[0,0],r:3.4,l:'바락을 기다리기',o:'종려나무 아래로 돌아가기',cut:'barak',set:'came'},
   {t:'talk',npc:'barak',o:'바락에게 대답하기',p:['@1:29'],q:[['@1:32',1,1],['혼자 가십시오.',0]],wrong:'@1:31',cut:'go'}]},
  {n:'다볼 산에서',a:'tabor',rw:12,ret:['song',0,14,3.14],end:'이와 같이 그날에 하나님이 가나안 왕 야빈을 이스라엘 자손 앞에 굴복하게 하셨다.',s:[
   {t:'talk',npc:'barak2',o:'산 위의 바락과 이야기하기',p:['@2:1'],y:'@2:2',cut:'chariots'},
   {t:'collect',kind:'stone',pts:[[-6,12],[8,8],[-12,2]],l:'용사 격려하기',noun:'격려한 부대',o:'흩어진 용사들을 찾아가 격려하기'},
   {t:'talk',npc:'barak2',o:'바락에게 외치기',p:['@2:9'],q:[['@2:12',1,1],['병거가 너무 많으니 돌아갑시다.',0]],wrong:'@2:11',cut:'kishon'},
   {t:'act',as:'barak',at:[22,16],r:5,l:'시스라가 간 곳 찾기',o:'바락이 되어 달아난 시스라를 동쪽 장막까지 뒤쫓기',cut:'jael'}]},
  {n:'드보라의 노래',a:'song',rw:14,end:'그 땅이 사십 년 동안 평온하였더라.',s:[
   {t:'talk',npc:'barak3',o:'바락과 함께 노래 시작하기',p:['@3:5'],y:'노래합시다!',cut:'sing'},
   {t:'talk',npc:'zeb',o:'스불론 사람의 이야기 듣기',p:['@3:11','@3:12'],q:[['부르실 때 기꺼이 나서야 합니다',1,1],['편한 곳에 머무는 게 좋지요',0]],wrong:'@3:14',th:'@3:15',set:'out'},
   {t:'talk',npc:'rider',o:'큰길에 나선 나귀 탄 사람 만나기',p:['@3:20'],y:'@3:18'},
   {t:'collect',kind:'jar',pts:[[10,3],[5,9],[-6,10]],l:'물동이 채우기',noun:'물동이',o:'아이들과 함께 우물에서 물 긷기'},
   {t:'talk',npc:'wom3',o:'우물가의 여인과 이야기하기',p:['@3:21','@3:25'],y:'@3:22',cut:'mother'},
   {t:'act',at:[0,-4],r:4,l:'해 돋는 산을 바라보기',o:'종려나무로 가서 해 돋이 바라보기',cut:'sunrise'}]}
 ],
 S:{
  i_deborah0:`# at=0,-1 clear=8 title
& me 0 0 0 sit; suit -1.8 2.4 150; wom 1.6 2.6 200; man3 .2 3.4 180; old1 -3 3.2 140
@1:11 cam:11,5,13,0,1.8,-3,8,4,11,0,1.8,-3 ~birds:0:.5:7 ~windsoft:0:.4:7
@1:12 cam:2.4,1.4,4.6,0,1.4,-1.4,1.8,1.4,3.6,0,1.3,-1
@1:2 to:tabor,-6,-22 fx:dust &sis,0,0,-90 &guard*8,4,1,2.4,-90 +chariot=h1,3,-1.8,1,-90 +chariot=h2,7.6,-2.6,1,-90 +chariot=h3,12,-1.6,1,-90 sis>-6,0 guards>-3,1.6 h1>-5,-1.8 h2>-.4,-2.6 h3>4,-1.6 cam:-9,1.6,5,0,1.2,0,-11,1.6,4,-3,1.2,0 ~chariot:0:.9:9 ~hoof:0:.7:9`,
  judge:`# at=0,0 clear=9
& me 0 -.8 0 sit; suit -1.4 1.4 150 bow; man3 1.2 1.6 210 bow; wom 2.8 2 220; old1 -3 2 130
@1:18 suit=0 suit^me quiet
@1:19 cam:3.4,2,5,0,1.0,-.2,2.6,1.8,4,0,1.1,-.4 ~harp:.4:.4`,
  send:`# at=-6,6 clear=9
& me 0 0 -90; run -1.4 .2 90
@1:23 c:run
@1:24 run>-16,-12 cam:1.6,1.9,2.6,-4,1.1,-2 ~run:0:.8 ~steps:.8:.5:4`,
  barak:`# at=0,1 clear=10
& me 0 -1.2 0; barak 3 9 200; run 4.4 9.6 200
@1:26 barak>.8,.6 run>2.4,1.6 cam:-3.4,1.9,3,1,1.2,2.6,-2.8,1.8,2.2,.6,1.2,.4 ~steps:0:.6:6
@1:27 me=point me^barak c:me
@1:28 cam:2.4,1.7,2.2,0,1.3,-.8 ~harp:.2:.4`,
  go:`# at=0,1 clear=12
& me 0 0 60; barak 1.4 .6 240
@1:33 c:me
@1:35 c:barak
@1:36 me=point two:barak
@1:34 me=0 me>7,14 barak>8.4,14 +donkey=d1,-1.6,-1,1,30 d1>5.6,12.6 cam:9,2.4,18,3,1.1,6,11,2.4,19,7,1.1,12 ~steps:0:.6:6 ~donkey:1:.5`,
  i_deborah1:`# at=0,2 clear=16 title
& me 0 0 180; barak 1.6 .2 180; man*16 0 6 4 180
@2:0 me>0,-6 barak>1.6,-5.8 mans>0,-1 cam:-8,3.4,-9,0,2,3,-7,3.6,-12,0,2.4,-3 ~march:0:.8:9 ~shofar:.6:.6`,
  chariots:`# at=0,-6 clear=12
& me 0 0 180; barak 1.4 .3 180 point; man*5 -2.6 2.4 1.6 180
@2:7 c:barak ~chariot:0:.5:7
@2:6 to:tabor,-4,-24 fx:dust &guard*12,3,2,3.4,-90 &sis,-2,0,-90,point +chariot=h1,1,-2.2,1,-90 +chariot=h2,5.6,-3,1,-90 +chariot=h3,10,-2,1,-90 guards>-1,2.4 h1>-4,-2.2 h2>.6,-3 h3>5,-2 cam:-7,1.4,4.4,0,1.2,0,-8,1.8,3.6,-1,1.2,0 ~chariot:0:.9:9 ~march:0:.6:9 ~hoof:.3:.7:8
@2:8 to:tabor,0,-6 &me,0,0,180 &barak,1.4,.3,180,point +chariot=h1,-3,-13,1,-90 +chariot=h2,2,-14.5,1,-90 +chariot=h3,7,-13,1,-90 +chariot=h4,-6,-16,1,-90 +chariot=h5,10,-16,1,-90 h1>-8,-13 h2>-3,-14.5 h3>2,-13 h4>-11,-16 h5>5,-16 cam:.7,2.2,3.2,.4,.6,-14 ~chariot:0:.4:8`,
  kishon:`# at=0,-2 clear=16
& me 0 0 180 raise; barak 1.4 -.4 180 point; man*14 0 3 3.2 180 cheer
@2:13 cam:1.4,1.5,-4,1.0,1.4,-.4 ~shout:.6:.8 ~shofar:0:.9
@2:14 barak=0 mans=0 barak>>2,-18 mans>>0,-14 cam:-6,3.4,-8,0,1.2,-3,-5,3.6,-13,0,1,-13 fx:clouds,12,1 ~run:0:.9 ~march:.5:.8:8 ~cheer:.4:.7
@2:17 to:tabor,0,-24 fx:clouds,12,1 fx:dark,.3 fx:rain fx:water,-1.4,.35,7,.3 &guard*12,0,1.4,4,90,flee &sis,-3,2.6,0,held +horse=h1,3,.6,1,60 +horse=h2,-4,-.4,1,-50 +horse=h3,0,-1.6,1,110 guards>5,5 h1>7,6 h2>-9,4 cam:-7,3.2,8,0,.8,0,-6,2.8,7,0,.8,0 fx:bolt ~thunder:0:1 ~rain:0:.9:9 ~quake:1:.6
@2:18 h21 cam:2,1.4,6,0,5,-14,2,1.4,6,0,8,-14 fx:bolt ~thunder:.6:1 ~gale:0:.7:8 ~rain:0:.8:8
@2:19 h16 -h2 guards=held cam:6,3,6,-1,.4,-1,8,3.4,7,-1,.4,-1 fx:water,.3,.9,5,.5 ~river:0:1:8 ~waves:0:.8:7 ~shout:.4:.5
@2:22 fx:nowater fx:norain fx:none -guards -h1 -h3 sis@-4,3,90 sis=flee sis>>24,5 cam:.5,1.8,10,-1.4,1.05,3,11,1.8,11,14,1.05,4 ~run:0:.8 ~wind:0:.5:6
@2:24 to:tabor,0,-6 h10 &me,0,0,180,raise c:me ~cheer:.4:.7`,
  jael:`# at=26,15 clear=12
& sis -5 5 120 slump; jael 0 1.6 -60
@2:25 h17 sis=0 sis>-1.2,2.4 cam:-4.6,2.0,-.6,-1,1.1,3 ~steps:0:.6:5 ~wind:0:.4:7
@2:26 sis^jael jael=give +jar,-.6,2.0,.8,0,1.0 cam:2.6,1.8,4.4,-.6,1.1,2 ~pour:1:.5 ~drink:3:.5
@2:27 -sis -jar jael^0 jael=0 cam:-1.2,1.8,6.4,0,1.2,.4,-.8,1.7,5,0,1.2,.4 h20 ~crickets:0:.5:9
@2:28 h8 &barak,-6,6,130 barak>-1.2,2.8 jael^barak jael=point cam:3,1.9,4.6,-.6,1.2,2 ~steps:0:.6:5
@2:30 &me,-2.6,3.4,120 me^barak barak^me barak@-1.0,3.2,-80 -jael c:barak
@2:32 barak^me c:me ~harp:.3:.5`,
  i_deborah2:`# at=0,-4 clear=9 title
& me 0 0 0 raise; barak 1.5 .2 0 raise; woman*5 -2.6 2.4 1.7 60 clap; man*5 3.4 2.4 1.8 -60 clap; kid1 .4 3 180 dance; kid2 -.6 3.4 180 dance
@3:0 cam:-6,3,9,0,1.2,0,-4.6,2.4,7.6,0,1.3,0 ~tamb:.3:.8:8 ~clap:.8:.5
@3:1 c:me quiet ~tamb:0:.4:7`,
  sing:`# at=0,-4 clear=9
& me 0 0 0 raise; barak 1.5 .2 0 cheer; woman*5 -2.8 2.4 1.7 60 clap; man*5 3.4 2.4 1.8 -60 clap; kid1 .4 3 180 dance; kid2 -.8 3.6 180 dance
: harp 1.0 .6 1
@3:2 quiet cam:0,1.3,3.0,0,1.5,0,0,1.4,2.3,0,1.5,0 ~harp:0:.6 ~tamb:.4:.4:8
@3:3 quiet cam:-3.6,1.6,1.4,0,1.4,0,-2.6,1.7,2.4,0,1.4,0 fx:birds,8 ~tamb:0:.4:8
@3:6 womans=dance quiet cam:2,1.6,4.4,-.6,1.2,1 ~tamb:0:.7:7 ~clap:.4:.6
@3:7 me=point quiet c:barak ~cheer:.6:.5
@3:8 mans=dance barak=clap cam:7,4,9,0,1,1,5,3.2,10,0,1,1 ~cheer:0:.6 ~clap:.8:.7 ~tamb:0:.8:8`,
  mother:`# at=7.4,8.6 clear=9
& me 0 0 0 sit; kid1 -.9 1.1 150 sitg; kid2 .2 1.6 190 sitg; kid3 1.1 1.0 220 sitg; wom 1.8 -.2 250; woman2 -1.9 .2 100
@3:23 c:me
@3:28 c:wom ~kidlaugh:.6:.5
@3:29 cam:2.4,1.7,4,0,.9,.3,1.9,1.5,3.4,0,1,.3 ~harp:.4:.5`,
  sunrise:`# at=0,-4 clear=12
& me 0 0 90; elder 1.7 1.0 -120; barak -1.6 .8 90; woman1 -2.6 1.6 90; kid1 .9 2 90
@3:32 h6 c:elder elder^me me^elder
@3:33 c:me
@3:30 me^90 elder^90 cam:-3.6,1.6,1.4,6,2.0,-.4,-3,1.7,1.0,8,2.6,-.6 h7 fx:glow,34,6,-2,26,.9 ~birds:0:.6:7 ~rooster:.5:.5
@3:31 me=raise quiet cam:2.2,1.5,-0.75,0.13,1.27,0,2,1.5,-0.68,0.14,1.27,0 ~harp:.2:.6
@3:35 me=0 cam:-5,2.4,3,2,1.4,-.4,-9,4.6,6,4,1.6,-1 ~harp:.5:.5 ~windsoft:0:.4:8`
 },
 Q:[[['드보라가 재판하던 곳은 어떤 나무 아래였나요?','종려나무','무화과나무','감람나무'],['드보라가 불러온 사람은 누구인가요?','바락','기드온','삼손']],
  [['시스라에게 있던 구백 대는 무엇인가요?','철 병거','배','나귀'],['싸움이 벌어진 곳 가까이 흐르던 강은?','기손 강','나일 강','유브라데 강']],
  [['싸움이 끝난 뒤 드보라와 바락은 무엇을 했나요?','여호와를 찬송하는 노래를 불렀다','성을 불태웠다','서로 다투었다'],['그 땅은 몇 년 동안 평온했나요?','사십 년','칠 년','백 년']]]
}
