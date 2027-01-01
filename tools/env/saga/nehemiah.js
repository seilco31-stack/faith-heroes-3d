{ /*CH*/{n:'느헤미야',sub:'하가랴의 아들 · 성벽을 세운 총독',title:'무너진 성벽',place:'바사 수산',look:{tunic:0xd8c8a0,sash:0x8a3a2a,hair:0x241810,beard:true,mantle:0x3a6a6a,skin:0xd2a070},
  intro:['바사 왕의 겨울 궁, 수산.','나는 느헤미야.\n왕께 술잔을 올리는 술 관원이다.','내 조상의 성읍 예루살렘은\n아직도 무너진 채라고 한다.','오늘, 유다에서\n형제 하나니가 왔다.'],
  pray:['"하늘의 하나님이 우리를 형통하게 하시리니." — 느헤미야 2장에서','"우리 하나님이 우리를 위하여 싸우시리라." — 느헤미야 4장에서','"여호와로 인하여 기뻐하는 것이 너희의 힘이니라." — 느헤미야 8장에서']}/**/:0,
 cl:{linen:[0xdccda6,1,0x8a3a2a],mantle:[0x3f7272,2,0x1f4040,0xd0a040],sash:0x8a3a2a},
 P:{hani:['하나니','m a8743a 6a4a2a b','먼 길을 왔습니다.'],kart:['아닥사스다 왕','m 7a2a4a - b c m3a1a4a a d9b04a','무엇을 원하느냐?'],kque:['왕후','w 8a3a6a e8c87a','……'],pers:['바사 신하','m 3a5a8a 8a6a2a b m2a3a5a a c9a03a','……'],peo:['예루살렘 백성','m b08a4a 5c3a2a b','우리가 일어나 건축합시다!'],pri1:['제사장','m f0e8d6 e8dcc0 b','양문을 다시 세우고 있습니다.'],gold:['금장이','m c8a03a -','금 대신 돌을 만지는 날도 있군요.'],girl1:['살룸의 딸','w 7a8a5a e8c8a0','저도 돌을 나를 수 있어요!'],poor:['가난한 백성','m 7a6a5a 5a4a3a b','도와주십시오, 총독님.'],nob:['귀족들','m 6a3a6a 8a5a3a b m3a2a4a a c9a03a','……'],msgr:['산발랏의 사자','m 5a3a2a 2a2a3a b','오노 평지에서 만나자 하십니다.'],sanb:['산발랏','m 6a2f2a - b m2a1f1f a b08a3a','너희가 하는 일이 무엇이냐?'],tob:['도비야','m 4a5a2a 8a3a2a b','여우가 올라가도 무너질걸?'],ezr:['학사 에스라','o e8dcc0 - m2f4a7d s','율법책을 읽겠습니다.'],levi:['레위 사람','m f0e8d6 d8c8a0 b','근심하지 마십시오.'],
  fami:['백성','w b06a4a e8dcc0 p1','초막에 쓸 가지가 더 필요해요.']},
 guard:{tunic:0x5a4a2a,cover:0xb0a080,sash:0xe8dcc0},
 A:{
  sus:{n:'수산 궁 뜰',k:'city',r:40,sp:[0,18],set:'palace 0 -22; pillar -8 -10 5.4; pillar 8 -10 5.4; pillar -3.6 -10 5.4; pillar 3.6 -10 5.4; fountain 0 -2; house -17 4 7 6 4 1 1; house 17 4 7 6 4 3 1; lamp -6 -7; lamp 6 -7; wall -30 -30 30 -30 5; bush -6 4; bush 7 5',pc:'palms columns palms stall',shop:[-10,18],bed:[13,12],pop:'bird 7 0 0 9; camel 2 22 12 4',crowd:[[-8,2],[8,1],[6,12]],npc:[['hani',3,9,null,{c:'#1,!wept'}]]},
  thr:{n:'왕궁 어전',k:'city',like:'hall',wall:'glaze',room:[20,22,7.6],rr:9,sp:[0,8],set:'throne 0 -7.6 1.3; pillar -6 -4 7.5; pillar 6 -4 7.5; pillar -6 3 7.5; pillar 6 3 7.5; torch -4 -8 1; torch 4 -8 1; table -4.4 2 .9; jar -5 2.4 .7',npc:[['kart',0,-5.4,null,{c:'#1'}]]},
  jer:{n:'무너진 예루살렘 성벽',k:'dry',r:48,sp:[0,22],set:'wallbreak -10 -8 1.7 0 ?!half; wallbreak 10 -8 1.7 0 ?!half; rubble -3 -7 1.3 0 ?!half; rubble 4 -6 1.2 0 ?!half; wallnew -10 -8 1.7 0 ?@half; wallnew 10 -8 1.7 0 ?@half; gates 0 -8 1.5 0 ?@done; scaffold -6 -6 1.1 0 ?#2; scaffold 8 -6 1.1 0 ?#2; house -16 8 6 5 3 1; house 17 9 6 5 3 3; house -12 20 5 5 3 1; stonepile -7 1 1.2; stonepile 9 1 1.2; rubble 16 -1 1.3 0 ?!half; fire -6 12; well 7 14 1; temple 0 44 1 180',pc:'rocks olive rocks cart',shop:[12,20],bed:[-16,14],pop:'goat 3 24 14 4; hen 3 -4 16 3; bird 5 0 0 9',crowd:[[-7,5],[7,6],[-3,16],[10,10],[4,-2]],
   npc:[['peo',2,14,null,{c:'#1,@seen'}],['pri1',-6,-2,null,{c:'#2'}],['gold',6,-3,null,{c:'#2,!done'}],['poor',3,7,null,{c:'#2,@half,!fair'}],['nob',-3,8,null,{c:'#2,@fair'}],['msgr',1,10,null,{c:'#2,@fair,!done'}]]},
  sq:{n:'수문 앞 광장',k:'city',r:44,sp:[0,18],set:'wallnew -12 -12 1.8; wallnew 12 -12 1.8; gates 0 -12 1.6; planks 0 -6 2.2; planks 0 -6 2 90 .2; house -18 2 7 6 3.6 1 1; house 18 2 7 6 3.6 3 1; booth -8 8 1.2 0 ?@booth; booth 9 7 1.2 0 ?@booth; booth -11 13 1.1 0 ?@booth; booth 12 13 1.1 0 ?@booth; well 12 -4 1; lamp -5 -8; lamp 5 -8',pc:'palms stall olive palms',shop:[-14,18],bed:[14,18],pop:'bird 7 0 4 9; hen 3 8 10 3',crowd:[[-6,3],[6,3],[-3,8],[4,9],[9,2],[-10,4]],
   npc:[['levi',3,-2,null,{c:'#3,!booth'}],['ezr',-3,-3,null,{c:'#3'}],['fami',3,4,null,{c:'#3,@booth'}]]}
 },
 C:[
  {n:'무너진 성벽',a:'sus',rw:10,ret:['jer',0,20,3.14],end:'"하늘의 하나님이 우리를 형통하게 하실 것이다. 그의 종인 우리는 일어나 건축하겠다."',s:[
   {t:'talk',npc:'hani',o:'유다에서 온 하나니와 이야기하기',p:['형님, 오랜만입니다. 유다에서 방금 도착했습니다.'],y:'예루살렘은 어떠하더냐?'},
   {t:'talk',npc:'hani',o:'예루살렘 소식 듣기',p:['@1:2'],y:'(말없이 주저앉는다)',cut:'weep',set:'wept',go:['thr',0,8,3.14]},
   {t:'collect',a:'thr',kind:'jar',pts:[[-4.4,3.4]],l:'술잔 준비하기',noun:'술잔',o:'왕께 올릴 술잔 준비하기',cut:'wine'},
   {t:'talk',a:'thr',npc:'kart',o:'왕의 물음에 대답하기',p:['@1:13'],q:[['(먼저 마음속으로 하나님께 기도한다)',1,3],['(급하게 금과 은을 달라고 한다)',0]],wrong:'@1:14',cut:'letter',go:['jer',0,20,3.14]},
   {t:'act',a:'jer',at:[0,2],r:4.4,l:'밤에 성벽 살펴보기',o:'무너진 성벽을 몰래 살펴보기',cut:'night',set:'seen'},
   {t:'talk',a:'jer',npc:'peo',o:'백성에게 함께 짓자고 말하기',p:['총독님, 이 성읍에 무슨 일로 오셨습니까?'],y:'@1:26',cut:'rise'}]},
  {n:'손에 손을',a:'jer',rw:14,ret:['jer',0,14,3.14],end:'성벽 역사가 오십이 일 만에 끝났다. 이 공사는 우리 하나님으로 말미암아 된 것이었다.',s:[
   {t:'talk',npc:'pri1',o:'양문을 세우는 제사장 만나기',p:['우리는 양문을 맡았습니다. 저마다 자기 집 맞은편을 쌓고 있지요.'],y:'함께하니 힘이 납니다'},
   {t:'collect',kind:'stone',pts:[[-8,3],[10,3],[15,1],[-13,2]],l:'성벽 돌 나르기',noun:'돌',o:'백성과 함께 돌 나르기',cut:'mock',set:'half'},
   {t:'act',at:[0,-3],r:4,l:'한 손에 병기를 잡고 일하기',o:'파수꾼을 세우고 계속 일하기',cut:'guard'},
   {t:'talk',npc:'poor',o:'가난한 백성의 부르짖음 듣기',p:['@2:14'],y:'이 일을 그냥 두지 않겠소',cut:'usury',set:'fair'},
   {t:'talk',npc:'msgr',o:'산발랏의 사자에게 대답하기',p:['@2:20'],q:[['@2:22',1,3],['좋소, 잠깐 일을 멈추고 가겠소',0]],wrong:'(그들은 나를 해치려 한다. 지금 이 일을 멈추어서는 안 된다.)',cut:'finish',set:'done'}]},
  {n:'율법책을 읽다',a:'sq',rw:16,end:'예루살렘이 즐거워하는 소리가 멀리까지 들렸다.',s:[
   {t:'talk',npc:'ezr',o:'학사 에스라에게 부탁하기',p:['총독님, 백성이 모두 모였습니다.'],y:'모세의 율법책을 읽어 주십시오',cut:'read'},
   {t:'talk',npc:'levi',o:'우는 백성을 위로하기',p:['@3:8'],q:[['@3:7',1,3],['모두 더 크게 울라고 하시오',0]],wrong:'(오늘은 거룩한 날이다. 하나님이 주시는 기쁨을 전해야 한다.)',cut:'joy',set:'booth'},
   {t:'collect',kind:'wood',pts:[[-14,8],[15,8],[8,14],[-7,15]],l:'초막 가지 모으기',noun:'가지',o:'초막 지을 나뭇가지 모으기',cut:'booths'},
   {t:'talk',npc:'fami',o:'백성과 이야기하기',p:['초막에서 지내니 조상들이 광야를 지나던 때가 생각나요.'],y:'하나님은 한 번도 우리를 버리지 않으셨소',cut:'covenant'},
   {t:'act',at:[0,-8],r:4.4,l:'성벽 봉헌식 시작하기',o:'성문 앞에서 봉헌식 시작하기',cut:'dedicate'}]}
 ],
 S:{
  i_nehemiah0:`# at=0,8 clear=13 title
& me -.8 0 80; hani 1 .2 -90; man4 2 .8 -110
@1:0 cam:-3.4,2.2,4.8,0,1.3,-1,-2.8,2,3.8,0,1.3,-1 ~birds:0:.4:8 ~hoof:0:.3:3
@1:1 cam:2.2,1.7,2.2,-.6,1.4,0,1.8,1.6,1.8,-.7,1.45,0`,
  weep:`# area=jer at=0,2 clear=12 h=18.4
& man*7 0 0 2.6 0 slump; woman*4 3 1 1.5 0 hug
@1:3 fx:smoke,-4,1,-10,1.6 cam:-5,3,7,0,1.2,-4,-4,2.6,6,0,1.2,-5 ~wind:0:.8:6
- t4 -mans -womans fx:none to:sus,-6,8 h19.6 &me,0,0,180,kneel cam:1.95,1.13,-2.91,0,0.76,-0.12,1.75,1.12,-2.63,0,0.76,-0.13 ~crickets:0:.5:6
@1:4 me=0 me=raise fx:glow,0,6,-4,9,.35 c:me ~harp:0:.5:9
@1:5 me=0 me=cover cam:-2.4,1.8,-2.2,0,1.2,0,-2,1.7,-1.8,0,1.25,0 ~wind:0:.3:9
@1:6 me=0 me=pray cam:1.95,1.6,-2.9,0,1.24,-0.12,1.75,1.6,-2.63,0,1.23,-0.12 ~holy:0:.4:9
@1:7 me=raise c:me ~harp:0:.5:8
@1:8 to:thr,0,0 h12 fx:none -me &me,0,2,180,held +cup=cu,0,1.6,1.4,0,1.16 cam:2.4,1.8,-.6,0,1.3,2,2,1.7,-.2,0,1.3,2 ~steps:0:.4:3`,
  wine:`# at=0,-2 clear=9 h=12
& kart 0 -3.4 0 sit; kque 1.6 -3.2 -10; pers -2.6 -2.4 60; me 0 2 180 held
: cup=cu 0 1.6 .45 0 1.16
@1:9 kart@0,-3.7,0,.55 cu!me me>0,-1 cam:-2.8,2,3,0,1.3,-1.6,-2.3,1.9,2.2,0,1.3,-2 ~steps:0:.4:2 ~pour:2:.4
@1:10 me=0 -cu kart=point c:kart
@1:11 me=look c:me ~heart:0:.8
@1:12 me=give cam:1.8,1.7,-2.8,0,1.4,-1,1.5,1.65,-2.4,0,1.45,-1`,
  letter:`# at=0,-2 clear=9 h=12
& kart 0 -3.4 0 sit; kque 1.6 -3.2 -10; pers -2.6 -2.4 60; me 0 -1 180 pray
@1:15 kart@0,-3.7,0,.55 fx:glow,0,4,-1,6,.35 c:me ~holy:0:.5:6
@1:16 me=0 me=give cam:-2.4,1.9,2.4,0,1.4,-2,-2,1.8,1.8,0,1.4,-2.4 ~harp:0:.3
@1:17 fx:none kart=point cam:2,1.8,.2,.6,1.5,-3.6,1.6,1.7,-.4,.6,1.5,-3.8
@1:18 kart=give pers>-1,-1.8 pers=give/1 +letter=lt,-.5,-1.4,1.6,0,1.2 me=bow cam:-2.8,1.8,1.2,-.2,1.3,-1.6,-2.4,1.7,.8,-.2,1.3,-1.7 ~scroll:.6:.6 ~seal:1.4:.7
@1:20 -kart -kque -pers -lt to:jer,0,18 h10 +horse=h1,0,8,1,180 +horse=h2,-2,10,1,180 +horse=h3,2,10.4,1,180 +camel=c1,-4,11,1,180 &me,0,8,180,sit me@0,8,180,1.05 &guard2=g1,-2,10,180,sit g1@-2,10,180,1.05 &guard3=g2,2,10.4,180,sit g2@2,10.4,180,1.05 me>0,-6 h1>0,-6 h2>-2,-5 g1>-2,-5 h3>2,-5 g2>2,-5 c1>-4,-4 cam:-5,2.4,-7,0,1.5,3,-5,2.3,-8,0,1.5,-2 ~hoof:0:.8:7 ~wind:0:.4
@1:21 -me -h1 -h2 -h3 -g1 -g2 -c1 to:jer,12,16 &sanb,0,0,-60,point &tob,1.2,.6,-70,look cam:-2,1.8,3,.5,1.3,.2,-1.6,1.7,2.4,.5,1.35,.2 ~thunderfar:.3:.5`,
  night:`# at=0,0 clear=12 h=19.3
& me 0 6 180 sit; man4 2 7 180
: donkey=d1 0 6 1 180
@1:22 me@0,6,180,1.0 me>0,0 d1>0,0 man4>2,1 fx:glow,0,9,-4,16,.35 cam:-4.4,2.2,4,0,1.3,3,-4,2,2,0,1.3,-1 ~hoof:0:.4:7 ~crickets:0:.6:9
@1:23 me@0,-1,180,0 d1@1.4,.4,150,0 man4@-4,3,180 me=look cam:3,1.7,2,0,1.5,-3,2.6,1.6,1.4,0,1.7,-5 ~wind:0:.7:9 ~rubble:.6:.3
@1:24 me>-9,-3 cam:-3,2.4,5,-3,1.2,-3,-4,2.4,4,-7,1.2,-3.4 ~steps:0:.5:8 ~crickets:0:.5:8`,
  rise:`# at=2,14 clear=13 h=9
& me 0 -2 0; man*12 0 3 3.4 180; woman*6 -5 2 2 150; pri2 3.4 0 -120
@1:25 me=point cam:-3.2,1.9,3.8,0,1.5,-2,-2.6,1.8,2.8,0,1.55,-2 ~murmur:0:.3 ~wind:0:.3
@1:27 me=0 me=raise mans=raise womans=raise cam:1.46,1.58,0.21,0,1.31,-1.88,1.32,1.58,0,0,1.3,-1.87 ~cheer:0:.9
@1:28 &sanb,7,-1,-90 &tob,8,.4,-100,point &pers,8.4,-1.6,-80 mans=0 womans=0 sanb=raise cam:4.6,1.8,-3.6,7.6,1.3,-.4,5,1.7,-3.2,7.7,1.35,-.4 ~laugh:.2:.9
@1:29 sanb=0 sanb=point c:sanb
@1:30 me=0 me^sanb me=point c:me ~harp:.2:.4
@1:31 cam:-2.4,2,1.6,3,1.4,-1.4,-2.8,2.1,2.2,3,1.4,-1.4 ~wind:0:.4:7`,
  i_nehemiah1:`# at=-6,-2 clear=11 h=8 title
& pri1 0 0 160 work; pri2 -2 -.6 170 work; man*8 4 1 3 180 work; me 1 3 180
@2:0 cam:-5,2.6,6,0,1.4,-2,-4,2.4,5,1,1.4,-3 ~hammer:.2:.7 ~chop:1.4:.5 ~stones:2.4:.6
@2:1 &nob,-3.6,3.4,120,look &man4,-1,2.4,-40,work cam:-6,1.9,5.6,-2.6,1.3,2.8,-5.4,1.8,5.2,-2.6,1.3,2.8 ~hammer:.6:.6
@2:2 -nob -man4 &gold,2.6,0,170,work &girl1,4.6,2.4,-120,give &woman3,5.6,1,-100,work cam:7.6,2.2,5.4,3.6,1.1,.8,6.6,2,4.6,3.6,1.1,.8 ~stones:.4:.7 ~anvil:1.6:.5 ~murmur:0:.4:9`,
  mock:`# at=0,-2 clear=12 h=11
& man*10 -5 -2 2.4 180 work; man*6=mb 5 -2 2 180 work; me 0 1.4 180; sanb 7 4 -140 point; tob 8.6 4.4 -150; pers 9.6 3.4 -130
@2:6 cam:4,2,7.4,7.6,1.3,4,4.4,1.9,6.8,7.8,1.35,4 ~laugh:.2:.8
@2:3 c:sanb
@2:4 sanb=0 tob=point c:tob ~laugh:.6:.7
@2:5 me=raise fx:glow,0,6,-4,10,.3 c:me ~harp:0:.5:9 ~holy:1:.3`,
  guard:`# at=0,0 clear=12 h=17
& me 0 0 0; man*10 0 -4 4 180 work; guard*4 0 4 3 0; pri1 1.4 .2 0
: trumpetpot=tp 1.4 .8 1; sword=s1 -1.4 1 1
@2:10 cam:-5,3,7,0,1.4,0,-4.4,2.8,6,0,1.4,-1 ~thunderfar:.3:.6 ~hammer:1:.5
@2:12 mans=0 mans=slump cam:3,1.8,-1,0,1,-4,2.6,1.7,-1.4,0,1,-4 ~wind:0:.4
@2:7 me=point c:me ~harp:0:.3
@2:11 me=0 me=pray guards=pray cam:4,2.2,5.4,0,1.2,1,3.4,2,4.6,0,1.2,1 ~holy:0:.5:7
@2:8 me=0 guards=0 mans=0 mans=work +sword=s2,1,-2.4,1,0,1.1 cam:-3.4,1.8,-.4,0,1.2,-3.4,-3,1.7,-.8,0,1.2,-3.6 ~hammer:0:.8 ~clash:.8:.5 ~stones:2:.6
@2:25 pri1=raise me=raise cam:2.4,1.7,3,.6,1.4,0,2,1.6,2.5,.6,1.45,0 ~shofar:.2:.9
@2:9 h19.4 pri1=0 me=work me^180 me>0,-1.6 cam:-5,3.4,6,0,1.4,-3,-5.6,4.4,7,0,1.6,-3 ~hammer:.2:.6 ~crickets:1:.5`,
  usury:`# at=1,9 clear=12 h=13
& me 0 -1 0; nob -2 1.6 150; man4=n2 -3 .8 120; man6=n3 -3.2 2 140; poor 2 1 -140 kneel; woman*6 3.4 2.4 1.6 -140 hug; man*6 1 4 2 180
@2:13 cam:4.4,2.2,5,2,1.1,1.6,3.8,2,4.4,2,1.1,1.6 ~murmur:0:.8 ~baby:.6:.4
@2:15 me=cover c:me ~heart:0:.5
@2:16 me=0 me^nob me=point cam:1.6,1.7,1.6,-.2,1.4,-.9,1.3,1.65,1.2,-.2,1.45,-.9
@2:17 nob=give c:nob
@2:18 nob=0 mans=raise womans=raise poor=0 poor=raise cam:4,2.6,-3.6,.6,1.1,2,3.6,2.8,-4,.6,1.1,2 ~cheer:.2:.8 ~harp:.6:.5
@2:19 -me -nob -n2 -n3 -poor -womans -mans to:jer,0,2 h17.4 &man*10,0,-5,4,180,work +wallnew=w1,-10,-10,1.7 +wallnew=w2,10,-10,1.7 cam:6,3,6,0,1.8,-8,5,2.8,5,0,2,-9 ~hammer:.2:.6`,
  finish:`# at=0,2 clear=12 h=15
& me 0 0 180; man*12 0 -5 4 180 work
@2:23 me=work cam:-4,2.4,4,0,1.4,-4,-3.4,2.2,3,0,1.4,-5 ~hammer:0:.7 ~stones:1:.5 ~hoof:2:.3
@2:24 me=0 me=raise c:me ~holy:0:.4:6
@2:26 h7.4 me=0 +wallnew=w1,-10,-10,1.7 +wallnew=w2,10,-10,1.7 +gates=gt,0,-10,1.5 mans=0 mans@0,-2,180 mans=cheer me=raise fx:glow,0,8,-14,16,.4 cam:-5,2.6,7,0,1.8,-6,-6,3.6,9,0,2,-7 ~gate:.2:.8 ~cheer:.8:.9 ~trumpets:1.2:.8 ~holy:2:.4`,
  i_nehemiah2:`# at=0,4 clear=13 h=6.6 title
& me 2 -3 200; ezr 0 -6 0; man*14 0 2 4.4 180; woman*8 -6 2 2.2 170; woman*8=wb 6 2 2.2 190
@3:0 cam:-7,3.6,9,0,1.2,-4,-6,3.2,8,0,1.3,-5 ~murmur:0:.8:9 ~steps:0:.4:5`,
  read:`# at=0,0 clear=13 h=8
& ezr 0 -6 0 held; levi -2 -5.6 10; levi=l2 2 -5.6 -10; man*14 0 1.6 4.4 180; woman*8 -6 1.6 2.2 170; woman*8=wb 6 1.6 2.2 190; me 3.4 -3.4 -150
: scroll=sc 0 -5.5 1.1 0 1.55
@3:2 ezr@0,-6,0,.45 levi@-2,-5.8,10,.45 l2@2,-5.8,-10,.45 cam:-3,1.9,.4,0,1.8,-6,-2.4,1.8,-1,0,1.85,-6 ~scroll:.6:.7 ~birds:0:.3
@3:3 ezr=0 ezr=raise mans=raise womans=raise wb=raise cam:4.4,3,-8.4,0,1.2,1,4,3.2,-9,0,1.2,1 ~cheer:.2:.5 ~holy:.4:.5:7
@3:1 h12 ezr=0 ezr=held mans=0 womans=0 wb=0 cam:0,2.4,6,0,1.6,-6,0,2.2,3.6,0,1.7,-6 ~murmur:0:.2
@3:4 l2@3.6,-.4,0,0 levi@-3.6,-.4,0,0 levi=give l2=give cam:-5.4,1.9,2.8,-3,1.2,.4,-5,1.8,2.4,-3,1.2,.4 ~murmur:0:.5
@3:5 mans=cover womans=cover wb=hug cam:3,1.9,-3.4,0,1,1.4,2.6,1.8,-3,0,1,1.4 ~wind:0:.4:4 ~harp:.2:.4`,
  joy:`# at=0,0 clear=13 h=12.6
& me 0 -4 0; ezr -1.6 -4.4 10; man*14 0 1.6 4 180 slump; woman*8 -6 1.6 2.2 170 cover
@3:6 me=raise cam:-2.6,1.8,-.4,0,1.5,-4,-2.2,1.7,-.9,0,1.55,-4 ~harp:0:.5:9
@3:9 me=0 mans=0 womans=0 mans=give womans=give cam:4.2,2.2,-3,0,1,1.6,3.8,2,-2.6,0,1,1.6 ~murmur:0:.6
@3:10 mans=eat womans=clap +banquet=b1,-3,1,1 +banquet=b2,3.4,1.4,1 cam:-5,2.6,6.4,0,1,1,-4.4,2.4,5.6,0,1,1 ~laugh:.2:.6 ~harp:0:.7:8
@3:11 -mans -womans -b1 -b2 h9 &ezr,0,-2,0,held +scroll=sc,0,-1.5,1,0,1.12 &elder2,-1.6,-1,120,look &man4,1.5,-.8,-130 &man6,.6,.2,180 &nob,-.8,.2,170 me@1.8,-2.2,-60 cam:-2.8,1.9,2.4,0,1.2,-1.4,-2.2,1.7,1.7,0,1.2,-1.6 ~scroll:.2:.7`,
  booths:`# at=0,8 clear=9 h=16
& man*8 -5 0 3 0 work; woman*6 5 0 2.4 0 work; kid2 0 2 40 dance; kid3 1.2 2.4 -30 dance; me 0 0 180 work
: logs=l1 -2 3 .6; branch=b1 1 1 1.4
@3:12 cam:-5,2.8,7,0,1.2,-1,-4,2.6,6,0,1.2,-1 ~chop:.2:.6 ~leaves:.8:.8 ~hammer:2:.4 ~kidlaugh:1:.6
@3:13 h18.6 mans=0 mans=clap womans=0 womans=dance me=0 me=raise +lampsmall=s1,-1.6,1,1.6 +lampsmall=s2,1.8,.6,1.6 cam:5,2.4,6.4,0,1.2,-.6,4.4,2.2,5.6,0,1.3,-.6 ~tamb:0:.7:9 ~harp:0:.6:9 ~laugh:1:.5
@3:14 h8 -s1 -s2 -kid2 -kid3 mans=0 womans=0 me=look to:sq,0,0 &ezr,0,-6,0,held ezr@0,-6,0,.45 &man*10,0,1,3,180 &woman*6,-4,1.4,2,160 &me,2.6,-3,-160 cam:-2.6,2,-.6,0,1.7,-6,-2.2,1.9,-1.6,0,1.75,-6 ~murmur:0:.2 ~birds:0:.4:8`,
  covenant:`# at=0,0 clear=13 h=16.4
& levi -1.4 -4.6 10; levi=l2 1.4 -4.6 -10; man*14 0 1.6 4 180 kneel; woman*8 -6 1.6 2.2 170 kneel; me 0 -1.4 180 kneel
@3:15 fx:dust,0,.4,1,1 cam:-2.31,1.13,1.42,-1.85,0.9,3.47,-2.27,1.13,1.62,-1.85,0.91,3.46 ~wind:0:.6:9
@3:17 levi=raise c:levi ~holy:0:.4:9
@3:18 l2=raise cam:2.6,1.9,-1.4,0,1.5,-4.6,2.2,1.8,-1.9,0,1.55,-4.6 ~harp:0:.5:9
@3:20 fx:none levi=0 l2=0 mans=0 me=0 +table=tb,0,-3.6,1 +scroll=sc,0,-3.5,1,0,.86 +letter=lt,.6,-3.5,1.4,0,.86 me@0,-2.6,180 me=work cam:-1.6,2.1,-5.6,0,1,-3.4,-1.3,1.9,-5.2,0,1,-3.4 ~seal:.6:.9 ~seal:2.2:.8 ~scroll:0:.5
@3:21 me=0 me=raise c:me ~harp:0:.4:9 cam:-1.91,1.57,-3.84,0,1.33,-2.74,-1.72,1.57,-3.73,0,1.33,-2.74
@3:23 -tb -sc -lt me=0 me^0 mans=raise womans=raise cam:5,3.4,9,0,1.4,-5,4,4.4,11,0,1.8,-6 ~cheer:.4:.7 ~harp:0:.5:9`,
  dedicate:`# at=0,-6 clear=0 h=9
& levi -6 -6 0 held; man*7=ca -9 -6 1 90; man*7=cb 9 -6 1 -90; me 0 2 180; ezr -1.4 2.2 180; woman*8 -5 4 2.4 180 dance; man*8 5 4 2.4 180 cheer; kid2 -1 5 180 dance; kid3 1.4 5 180 dance
: harp=h1 -4 1 1.2 0 0
@3:24 -levi -h1 &levi,-1,.6,60,held +harp=h2,-.6,.8,1,30,1 &pri1,1,.4,-60,raise cam:-3,1.9,3.4,0,1.2,.4,-2.4,1.8,2.8,0,1.2,.4 ~harp:0:.7:9 ~tamb:.6:.6 ~trumpets:1.4:.6
@3:25 -levi -pri1 -h2 ca@-9,-6,90,6.95 cb@9,-6,-90,6.95 ca=raise cb=raise cam:0,3,8,0,5.6,-6,0,3.4,10,0,5.6,-6 ~shofar:0:.6 ~trumpets:.4:.9 ~steps:0:.4:7 ~harp:1:.6
@3:26 -ca -cb me=raise ezr=raise fx:glow,0,9,-10,18,.5 cam:-1.95,1.59,-0.92,0,1.23,1.86,-1.76,1.59,-0.64,0,1.23,1.88 ~trumpets:0:.7 ~harp:0:.7:9 ~holy:1:.5
@3:27 me^0 me=clap mans=dance cam:5,2.2,9,0,1.2,3,4,3.4,12,0,1.6,0 ~cheer:0:.9:8 ~tamb:.2:.8 ~kidlaugh:1:.7 ~harp:0:.6:9`
 },
 Q:[[['느헤미야는 왕 앞에서 무슨 일을 하던 사람인가요?','술 관원','군대 장관','서기관'],['왕이 소원을 물었을 때 느헤미야가 먼저 한 일은 무엇인가요?','하나님께 묵도했다','금을 달라고 했다','아무 말도 하지 않았다']],
  [['성벽을 짓는 사람들은 한 손에 무엇을 들었나요?','병기','등불','빵'],['성벽은 며칠 만에 완성되었나요?','오십이 일','칠 일','삼 년']],
  [['백성 앞에서 율법책을 읽은 사람은 누구인가요?','에스라','산발랏','하나니'],['느헤미야는 무엇이 너희의 힘이라고 했나요?','여호와를 기뻐하는 것','높은 성벽','많은 군사']]]
}
