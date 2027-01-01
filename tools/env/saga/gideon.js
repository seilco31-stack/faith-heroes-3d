{ /*CH*/{n:'기드온',sub:'요아스의 아들 · 사사',title:'큰 용사여',place:'오브라',look:{tunic:0xb89a6a,sash:0x6a2f20,hair:0x2c1c12,beard:true,mantle:0x7a4a2a,skin:0xcf9a68},
  intro:['미디안의 손에 넘어간 지 일곱 해.\n오브라 마을.','나는 기드온.\n요아스의 아들, 집에서 가장 작은 자다.','씨를 뿌리면 미디안 사람이 와서\n모두 빼앗아 간다.','그래서 나는 포도주 틀에 숨어\n밀을 타작한다.'],
  pray:['"큰 용사여, 여호와께서 너와 함께 계시도다." — 사사기 6장에서','"너는 안심하라 두려워하지 말라 죽지 아니하리라." — 사사기 6장에서','"여호와께서 너희를 다스리시리라." — 사사기 8장에서']}/**/:0,
 cl:{linen:[0xc9ae7c,1,0x6a2f20],mantle:[0x7a4a2a,2,0x3a1f12,0xc99a4a],sash:0x6a2f20},
 P:{pro:['선지자','o 7a6a50 - s m4a3a2a','하나님의 말씀을 잊지 마십시오.'],angel:['여호와의 사자','m f6efdc - p0 b s','……'],joash:['요아스','o a8744a 6a3a2a b m5a3a26','내 아들이 큰일을 하였소.'],serv:['종','m 9a8a5a -','무엇이든 돕겠습니다.'],pura:['부라','m 8a9a6a - b','제가 함께 가겠습니다.'],town:['성읍 사람','m 6a5a7a 8a3a2a b','누가 바알의 제단을 헐었소?'],eph:['에브라임 사람','m 5a7a5a 7a5a2a b','왜 우리를 부르지 않았소?'],suk:['숙곳의 방백','m 7a3f5a e6dcc6 b m3a2a4a','떡을 달라고?'],isr:['이스라엘 사람','m b08a4a 5c3a2a b','당신이 우리를 구원하셨습니다.'],mid1:['미디안 병사','m 5a2a2a 2a2a30 b','……'],mid2:['미디안 병사 둘','m 6a3a2a 3a2a2a b','……']},
 guard:{tunic:0x5a2a2a,cover:0x2a2a30,sash:0xc99a3a},
 A:{
  oph:{n:'오브라',k:'hill',r:40,sp:[0,16],set:'pressdry 0 -6 1; bigtree 11 -4 1; flatstone 8.4 -1 1.2; altar 7 6 .9 0 ?#1,@shalom; altar 7 6 .9 0 ?#3; cave -20 -14; house -14 4 6 5 3 1; house 18 10 6 5 3.2 3 1; house -8 20 5 5 3 1; baal -16 -8 1 60 ?!torn,#1; altar -14 -7 1 0 ?!torn,#1; asherah -18 -5 1 60 ?!torn,#1; rubble -15 -7 1 0 ?@torn; altarfire -11 -12 1 0 ?@torn; well 4 16 1; fire 14 6',pc:'wheat olive rocks oak rocks olive',shop:[0,24],bed:[-22,4],pop:'goat 4 14 14 5; hen 4 -10 10 3',crowd:[[-6,12],[12,14]],
   npc:[['pro',-5,9,null,{c:'#1,!shalom'}],['serv',6,10,null,{c:'#1'}],['joash',-10,6],['isr',3,3,null,{c:'#3'}]]},
  harod:{n:'하롯 샘',k:'green',r:42,sp:[0,20],riv:-14,snd:'river',set:'tentbig -14 12 1; tentbig 16 14 1; tentbig 24 2 .8; rock -10 -4 1.6; rock 12 -5 1.3; fire 4 14; fire -8 18; trumpetpot 8 10 1 0 ?@three; bigtree -22 0 1',pc:'rocks oak rocks olive oak',crowd:[[-6,12],[-9,8],[8,18],[10,14],[-4,17],[12,10]],shop:[-24,14],bed:[-14,12.6],
   npc:[['pura',3,9]]},
  camp:{n:'미디안 진영',k:'dry',r:44,sp:[0,24],set:'tentbig -10 -8 1; tentbig 4 -12 1; tentbig 14 -4 1; tentbig -18 4 .9; tentbig 22 -14 .9; fire -4 -4; fire 9 -8; fire -14 -2; rock -6 14 1.6; rock 8 16 1.4; bush 2 15; trumpetpot 3 20 1 0 ?!won; trumpetpot -5 21 1 0 ?!won',pc:'acacia rocks acacia rocks',pop:'camel 8 0 -18 10; camel 4 18 4 5',crowd:[[-3,22],[5,23],[-7,24],[8,22]],
   npc:[['pura',2,22,null,{id:'pura2'}],['eph',12,14,null,{c:'@won'}],['suk',-16,14,null,{c:'@won'}]]}
 },
 C:[
  {n:'큰 용사여',a:'oph',rw:8,ret:['harod',0,18,3.14],end:'그날에 기드온의 이름이 여룹바알이라 불렸다.',s:[
   {t:'talk',npc:'pro',o:'마을에 온 선지자의 말 듣기',p:['@1:5','@1:6','@1:7'],y:'(말없이 고개를 숙인다)'},
   {t:'collect',kind:'sheaf',pts:[[-6,-2],[5,-10],[-4,-12]],l:'밀 거두기',noun:'밀 단',o:'미디안 사람 몰래 밀 단 모으기'},
   {t:'act',at:[0,-3],r:3.2,l:'포도주 틀에서 타작하기',o:'포도주 틀에 숨어 밀 타작하기',cut:'call'},
   {t:'talk',npc:'serv',o:'종에게 예물 준비를 부탁하기',p:['염소 새끼와 무교병을 준비하라고요? 곧 해 드리겠습니다.'],y:'고맙다. 상수리나무 아래로 가져가자'},
   {t:'act',at:[8,1],r:3.6,l:'예물 드리기',o:'상수리나무 아래 바위에 예물 드리기',cut:'offer',set:'shalom'},
   {t:'voice',at:[7,9],r:4,l:'하나님의 음성 듣기',who:'하나님의 음성',o:'새로 쌓은 제단 앞에서 음성 듣기',p:['@1:23','@1:24'],q:[['두렵지만 말씀대로 하겠습니다',1,2],['성읍 사람들이 무서우니 못 하겠습니다',0]],wrong:'@1:25',th:'@1:26'},
   {t:'act',at:[-11,-4],r:4,l:'바알의 제단 헐기',o:'밤에 종 열 사람과 바알의 제단으로 가기',cut:'baal',set:'torn'}]},
  {n:'양털과 삼백 용사',a:'harod',rw:12,ret:['camp',0,22,3.14],end:'기드온이 엎드려 경배하였다. "일어나라! 여호와께서 미디안 군대를 우리 손에 넘기셨다."',s:[
   {t:'act',at:[-2,6],r:3.6,l:'양털 한 뭉치 두기',o:'타작마당에 양털을 두고 하나님께 구하기',cut:'fleece'},
   {t:'voice',at:[4,2],r:4,l:'하나님의 음성 듣기',who:'하나님의 음성',o:'하롯 샘 곁에서 하나님의 음성 듣기',p:['@2:9'],y:'@2:10',cut:'home',set:'less'},
   {t:'act',at:[0,-6],r:4.4,l:'백성을 물가로 데려가기',o:'남은 만 명을 물가로 데려가기',cut:'drink',set:'three'},
   {t:'collect',kind:'sack',pts:[[-12,8],[14,10],[-5,16]],l:'양식과 나팔 받기',noun:'양식과 나팔',o:'삼백 명이 쓸 양식과 나팔 모으기'},
   {t:'voice',at:[0,12],r:4,l:'밤의 음성 듣기',who:'하나님의 음성',o:'밤에 하나님의 음성 듣기',p:['@2:18'],y:'부라야, 함께 가자',cut:'spy'}]},
  {n:'항아리와 횃불',a:'camp',rw:15,end:'기드온의 시대에 땅이 사십 년 동안 평온하였다.',s:[
   {t:'talk',npc:'pura2',o:'부라와 삼백 명에게 신호를 일러 주기',p:['모두 준비되었습니다. 저희가 어떻게 하면 되겠습니까?'],y:'@3:2'},
   {t:'act',at:[0,16],r:4,l:'나팔 불기',o:'진영 가에 이르러 나팔 불기',cut:'night',set:'won'},
   {t:'talk',npc:'eph',o:'화가 난 에브라임 사람에게 대답하기',p:['@3:9'],q:[['@3:12',1,2],['나와 싸우고 싶소?',0]],wrong:'@3:10',th:'@3:13'},
   {t:'talk',npc:'suk',o:'숙곳의 방백에게 떡을 구하기',p:['무슨 일로 왔느냐?'],y:'@3:15'},
   {t:'act',at:[-12,18],r:4,l:'계속 쫓아가기',o:'떡을 얻지 못했지만 계속 추격하기',cut:'chase',go:['oph',0,8,3.14]},
   {t:'talk',a:'oph',npc:'isr',o:'고향 오브라에서 백성의 말 듣기',p:['@3:19'],q:[['@3:20',1,2],['좋소, 내가 왕이 되겠소.',0]],wrong:'(다스리실 분은 오직 여호와시다. 다시 생각하자.)',cut:'rule'}]}
 ],
 S:{
  i_gideon0:`# at=0,-6 clear=12 title
& me 0 1.7 180 work; angel 60 0 0; man1 -16 -4 0; man2 -17 -4.6 0; woman1 -15 -5 0
@1:0 cam:12,5,16,0,1.6,0,10,4,14,0,1.6,0 ~wind:0:.5:8
@1:1 to:oph,-4,6 h16 fx:dust &guard*9,10,6,2.6,-100 +camel=c1,12,3,1,-100 +camel=c2,14,8,1,-100 +sack,-2,1,1 +sheaves,-3,2,1 guards>0,1 c1>2,-1 c2>4,4 cam:-7,2,5,1,1.2,1,-8,2,4,-1,1.2,0 ~hoof:0:.7:9 ~camels:.4:.7 ~shout:2:.4
@1:2 to:oph,0,-6 h9 &me,0,1.7,180,work cam:2.6,2.2,-3.0,0,1.0,1.0,2.0,2.0,-2.6,0,1.0,1.2 ~chop:.4:.4 ~grain:.2:.6:5`,
  call:`# at=0,-6 clear=12
& me 0 1.7 180 work; angel 3.4 -.6 -60
@1:8 angel=point angel^me cam:-1.6,1.6,4.4,1.6,1.4,.2,-1.2,1.6,3.8,1.8,1.4,0 fx:glow,3.4,4,-2,7,.45 ~holy:0:.5:7
@1:9 me=0 me^angel c:me
@1:10 c:angel angel=0
@1:11 me=slump c:me
@1:12 fx:glow,0,5,-3,10,.5 high ~holy:0:.6:7
@1:18 me=pray c:me
@1:13 me=kneel two:angel
@1:14 c:angel ~harp:.3:.4`,
  offer:`# at=8.4,-1 clear=11
& me 0 2.2 180 give; angel -1.7 .6 100
: breads 0 0 1 0 .5; basket -.5 .3 .7 0 .42; jar=pots .9 1.2 .1
@1:15 -breads -basket me>.2,2.2 cam:-3.4,2.0,4.6,0,.9,.6 ~steps:0:.5:4
@1:16 +breads=br,0,0,1,0,.5 +basket=bk,-.45,.2,.7,0,.42 c:angel ~pour:1:.5
@1:19 me=0 angel=point +altarfire=af,0,0,.8,0,-.4 -br -bk fx:sparks,0,0,3 cam:2.8,1.7,3.6,-.4,1.1,.4 ~ignite:.1:.9 ~bigfire:.5:.7:6
@1:20 -angel me=kneel cam:2.5,1.35,3.0,.1,1.0,2.1,2.2,1.3,2.9,.1,1.05,2.1 ~wind:0:.4:4
@1:21 -af fx:glow,0,5,-4,12,.5 me=kneel high ~holy:0:.6:6
@1:22 to:oph,7,6 +altar=al,0,0,.9 &me,0,1.8,180,raise cam:1.95,1.56,-1.11,0,1.19,1.68,1.75,1.55,-0.83,0,1.19,1.66 ~stones:0:.5 ~harp:.6:.5`,
  baal:`# at=-14,-7 clear=14 h=23
& me 1.8 2.4 200 pull; man*8 4 1.6 2.0 240 pull
: torch=t1 3 3 1; torch=t2 -1 3.4 1; cow=w1 6 4 1 -120
@1:27 baal=0 cam:7,2.6,7,-1,1.4,0,5.6,2.4,6,-1.4,1.3,0 ~rope:0:.6 ~hammer:.6:.6:4 ~collapse:3:.8
@1:28 to:oph,-14,-7 h7 hid:baal,altar,asherah +rubble,0,0,1.1 +altarfire,3,-5,1 &townA=man4,0,3,180 &man*7,1,5,2,190 cam:-4,2.4,6.6,.6,1,1,-3,2.2,5.8,.6,1,1 ~rooster:0:.6 ~murmur:.6:.7:6
@1:29 &town,3.4,2,100,point &joash,5.2,1.6,-80 c:town ~shout:0:.4
@1:30 joash=give c:joash
@1:31 &me,6.6,2.6,-100 c:me ~harp:.3:.5`,
  i_gideon1:`# at=0,8 clear=14 title
& me 0 0 180; pura 1.6 .6 180; man*12 0 4.4 3 180
: horn=hn 0 0 1
@2:0 hn!me me=trump cam:-6,2.6,-7,0,1.6,1.4,-4.6,2.2,-5.6,0,1.6,1.4 ~shofar:.4:1 ~shofar:3:.6
@2:1 -hn me=raise c:me ~cheer:4:.5
@2:3 mans=cheer cam:9,5,14,0,1,2,7,4,16,0,1,2 ~march:0:.6:4 ~cheer:.6:.5`,
  fleece:`# at=-2,6 clear=12 h=20
& me 0 1.3 180 kneel
: fleece=f 0 0 1
@2:4 cam:1.8,1.5,-2.2,0,.6,.6,1.5,1.3,-1.8,0,.6,.7 ~crickets:0:.4:9
@2:5 h6 +dew=d,0,0,1 +cup,.5,.4,1 me=work cam:1.3,1.1,1.7,0,.35,.2 ~drip:.3:.8 ~pour:1:.6 ~birds:0:.4:8
@2:6 +dew=d2,0,1,2 me=raise h6.4 cam:-1.81,1.55,-1.41,0,1.21,1.17,-1.63,1.55,-1.15,0,1.21,1.17 ~harp:.2:.5`,
  home:`# at=0,2 clear=16
& me 0 0 0; man*14 2 7 3.6 180; pura -1.8 .4 0
- t4.4 mans^20,20 mans>12,18 cam:-3,2.6,-3.4,2,1,6,-2.6,2.8,-4,4,1,8 ~steps:0:.7:7 ~murmur:0:.5:7
@2:12 -mans &man*7,2,5,2.4,180 me=look fx:glow,0,6,6,14,.4 high ~holy:0:.4:7`,
  drink:`# at=0,-6.4 clear=16
& me 0 3.4 180; pura 1.6 3.8 180; man=d1 -3 -.2 180 kneel; man3=d2 -1.6 -.3 180 kneel; man4=d3 0 -.2 180 bow; man5=d4 1.6 -.3 180 kneel; man6=d5 3.2 -.2 180 bow; man7=d6 4.6 -.3 180 kneel; man8=d7 -4.6 -.2 180 bow
@2:13 cam:-6,2.0,-2.6,0,.6,-.2,-4.6,1.7,-3.0,0,.6,-.2 ~river:0:.6:8 ~drink:.4:.6
@2:14 d1=eat d2=eat d4=eat d6=eat cam:2.8,1.2,-2.6,0,.6,-.2,-1.4,1.2,-2.6,-2.4,.6,-.2 ~drink:.3:.7 ~splash:1:.4
@2:15 d1=0 d2=0 d4=0 d6=0 -d3 -d5 -d7 d1>-2,2 d2>-1,2 d4>1,2 d6>2.2,2 fx:glow,0,6,-6,14,.5 me=raise cam:0.29,1.53,1.18,0,1.31,3.26,0.26,1.53,1.39,0,1.31,3.27 ~holy:0:.6:8`,
  spy:`# at=0,12 clear=8 h=23
& me 0 0 180; pura 1 .4 180
@2:19 to:camp,0,12 &me,0,1.4,180,kneel &pura,1.0,1.6,180,kneel cam:2.08,1.08,-0.61,0,0.77,1.27,1.87,1.07,-0.42,0,0.78,1.28 ~crickets:0:.5:9 ~camels:1:.4 ~steps:0:.3:3
@2:20 to:camp,-4,-1 &mid1,-.8,0,60,sitg &mid2,.9,.2,-60,sitg cam:.2,1.2,3.0,0,.7,0 ~fire:0:.5:7
@2:21 cam:-.4,1.1,2.6,.2,.7,0
@2:22 to:camp,0,12 &me,0,1.4,180,bow/.1 &pura,1.2,1.8,180,kneel me=raise/.55 cam:1.8,1.4,-2.0,0,.9,1.4 ~harp:.2:.6`,
  i_gideon2:`# at=0,20 clear=13 h=22 title
& me 0 0 0 bow; pura 1.4 .4 200; man*9 0 5 3 180
: torch=t1 -3 3 1; torch=t2 3 3.4 1; trumpetpot 2.6 1.4 1
@3:0 me=0/.5 cam:-4.6,2.2,-3.6,0,1,2,-4,2,-3,0,1.1,2 ~crickets:0:.4:7
@3:1 mans=give me=give cam:3.2,1.6,-1.6,.4,1.1,2.4 ~pots:.4:.6 ~murmur:0:.3:7`,
  night:`# at=0,14 clear=16 h=23
& me 0 0 180 trump; pura 1.6 .5 180 trump; man*12 0 2.6 4 180 trump
: horn=hn 0 0 1; torch=t1 -4 0 1; torch=t2 4.2 0 1; torch=t3 -2.2 1 1; torch=t4 2.4 1 1
@3:3 hn!me cam:-5,1.8,-5,0,1.3,1,-4,1.7,-4.4,0,1.3,1 ~shofar:.3:1 ~pot:2.4:1 ~pots:2.7:.9 
@3:4 +shards,.7,-.5,1 +shards=s2,-1.4,-.4,1 mans=raise pura=raise +torch=t5,-6,1,1 +torch=t6,6,1,1 fx:sparks,0,1,6 cam:7,4.6,-9,0,1.2,1,6,4,-10,0,1.2,1 ~shofar:0:1 ~pots:.5:.8 ~bigfire:0:.5:7
@3:5 -hn me=point c:me quiet ~shout:.4:.9 ~shofar:2:.8
@3:6 to:camp,0,-3 &guard*14,0,1,5,0,flee fx:dust guards>>10,-14 +fire=ff,-2,2,1.4 cam:-9,3,8,2,1,0,-8,3.4,9,5,1,-6 ~shout:0:.9 ~run:0:.9 ~clash:.6:.8 ~camels:1:.7 ~shofar:2:.5
@3:7 to:camp,0,16 h6 &me,0,0,180,point &man*12,0,3,3.4,180 mans>>2,-12 cam:-5,2.2,-4,0,1.2,1,-6,2.6,-7,1,1,-6 ~march:0:.9:7 ~shofar:.4:.6`,
  chase:`# at=-12,18 clear=12
& me 0 0 90; suk -1.6 .3 90 point; man*8 -1 3.4 2.4 90
@3:16 me^suk suk^me c:suk
@3:14 suk=0 me^90 me>10,-2 mans>9,2 cam:8,2.2,8,2,1.1,1,11,2.4,6,7,1.1,-1 ~steps:0:.7:8 ~wind:0:.4:8
@3:18 -suk to:camp,-2,-2 fx:dust &me,0,0,120,point &man*8,-2,2,2.4,120 &guard=z1,3,-1,-60,bound &guard1=z2,4.2,0,-60,bound cam:-3,2.2,5.6,1.6,1,0 ~clash:0:.7 ~shout:.4:.6`,
  rule:`# at=0,4 clear=12
& me 0 -1 0; isr -1.2 1.4 180; man*8 1.4 3.2 2.4 190
@3:21 me=give c:me
@3:22 +sack,.6,.2,.7 mans=give isr=give cam:-3.6,2.0,-1.6,.4,.9,1.4 ~coins:.3:.8 ~hammer:2:.4
@3:23 h18 mans=0 isr=0 mans>7,8 isr>5,8 me=raise cam:-1.95,1.56,1.91,0,1.19,-0.88,-1.75,1.55,1.63,0,1.19,-0.88 ~harp:.3:.6 ~birds:0:.4:8`
 },
 Q:[[['기드온은 밀을 어디에서 몰래 타작했나요?','포도주 틀','성문 앞','배 위'],['여호와의 사자는 기드온을 무엇이라고 불렀나요?','큰 용사','작은 목동','지혜로운 왕']],
  [['기드온과 함께 싸운 사람은 몇 명으로 줄었나요?','삼백 명','삼만 명','열두 명'],['기드온이 하나님께 구한 표징에 쓴 것은?','양털','지팡이','돌판']],
  [['삼백 명이 손에 든 것은 무엇인가요?','나팔과 횃불을 감춘 항아리','칼과 방패','그물'],['백성이 왕이 되어 달라 하자 기드온은 뭐라고 했나요?','여호와께서 다스리실 것이다','좋다','내 아들이 왕이 될 것이다']]]
}
