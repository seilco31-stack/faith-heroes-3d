{ /*CH*/{n:'바울',sub:'이방인의 사도',title:'다메섹 길',place:'예루살렘',look:{tunic:0x7a4a3a,sash:0x3a2c20,hair:0x33261c,beard:true,mantle:0x4a5a4a,skin:0xd0a078},
  intro:['예루살렘, 대제사장의 집 앞.','나는 다소 사람 사울.\n율법에 누구보다 열심이 있었다.','예수를 따르는 사람들을\n모두 잡아 가두는 것이\n하나님을 위한 일이라 믿었다.','그 길에서\n그분을 만나기 전까지는.'],
  pray:['"사울아, 사울아, 네가 어찌하여 나를 박해하느냐?" — 사도행전 9장에서','"주 예수를 믿으라. 그리하면 너와 네 집이 구원을 받으리라." — 사도행전 16장에서','"내게 능력 주시는 분 안에서 내가 모든 것을 할 수 있습니다." — 빌립보서 4장에서']}/**/:0,
 me:['사울'], cl:{linen:[0x8a5a44,1,0x3a2418],mantle:[0x55665a,2,0x2a332c,0xb99a5a],sash:0x3a2c20},
 P:{pri1:['대제사장','m f0eadc f4f0e6 b m3a5a9a a c9a03a','그 도를 따르는 자들을 찾아내시오.'],sol:['성전 군인','m 5a4a3a 6a6a72 b','다메섹으로 가는 길입니다.'],ana:['아나니아','o 8a8a6a - m5a5a3a','형제 사울아.'],jud:['유다','m 7a6a4a - b','아직도 아무것도 드시지 않는군요.'],syn:['회당 사람','m 3a4a6a e8dcc0 b','저 사람이 그 사울 아닌가?'],disc:['제자','m 7a7a4a - b','형제여, 조심하십시오.'],bar:['바나바','m 9a7a3a - b m5a4a2a z1.06','형제를 믿어 봅시다.'],pet:['베드로','m 5a6a8a - b m8a7a4a','주께서 하신 일이라면…'],jam:['야고보','m 8a5a4a - b m4a3a5a','……'],elder:['안디옥 교사','m 6a4a5a - b m3a3a4a','함께 금식하며 기도합시다.'],lame:['못 걷는 사람','m 8a7a5a 6a5a3a b','나면서부터 걸어 본 적이 없습니다.'],zeus:['루스드라 사람','m e8e0c8 - b m8a2f3a a c9a03a','신들이 내려오셨다!'],sil:['실라','m 5a7a5a - b m3a4a3a','주께서 함께하십니다.'],mac:['마게도냐 사람','m e8e4d4 - m2a5a8a','건너와서 우리를 도우라.'],lyd:['루디아','w 7a2a6a d8b8d0','자색 옷감을 파는 루디아입니다.'],jail:['간수','m 6a3a2a 5a4a3a b','깊은 옥에 가두어라.'],agr:['아그립바','m 6a2a5a - b c m3a1a3a a c9a03a','네 말을 하도록 허락한다.'],fes:['베스도','m f0e8dc - m8a2a2a a c9a03a','이 사람을 어찌하면 좋겠소.'],cen:['백부장 율리오','m 8a2a22 - m6a1f1a a c9a03a','배에 오르시오.'],sea:['선원','m 4a5a6a - b','바람이 심상치 않소.'],isl:['섬 사람','m 9a6a3a 5a4a2a b','비가 옵니다. 불을 쬐십시오.'],pub:['보블리오의 아버지','o a89a7a -','……'],bro:['로마의 형제','m 5a6a7a - b','먼 길을 오셨습니다.'],wo1:['강가의 여인','w 7a8a6a d8c8a0','안식일마다 이곳에서 기도해요.'],wo2:['강가의 여인','w 8a6a5a c8b088','루디아와 함께 왔어요.'],gd:['지키는 군인','m 7a2a22 8a8a92 a c9a03a','나는 이 사람을 지키는 군인이오.'],angel:['천사','m ffffff - p0 ae2c878','두려워하지 말라.']},
 guard:{tunic:0x7a2a22,cover:0x8a8a92,sash:0xc9a03a},
 A:{
  jer:{n:'예루살렘',k:'city',r:44,sp:[0,20],set:'temple 0 -26 1; house -14 4 7 6 3.4 1 1; house 15 4 7 6 3.4 3 1; pillar -5 -8 5; pillar 5 -8 5; well 7 8 1; wall -30 -12 -6 -12 4; wall 6 -12 30 -12 4',pc:'columns palms stall palms',shop:[-12,18],bed:[14,16],pop:'bird 8 0 6 10; hen 3 8 14 3',crowd:[[-7,3],[7,2],[-4,12],[5,13]],npc:[['pri1',1.4,2,null,{c:'#1'}]]},
  road:{n:'다메섹으로 가는 길',k:'dry',r:42,sp:[0,20],set:'rock -8 4 1.8; rock 9 -2 2; rock -10 -9 2.2; city 0 -48 1.6; bush 6 8; stonepile -5 -2 .8',pc:'acacia rocks palms rocks',pop:'bird 4 0 0 9',npc:[['sol',-3,17],['sol',3,18,null,{id:'sol2'}]]},
  rm:{n:'직가 거리, 유다의 집',k:'town',like:'dhouse',room:[10,10,3.6],rr:3.6,sp:[0,2.4],set:'bed -2.8 -3 1; table 3 -2.6 .8; jar 3.6 .6 .8; lampstand -3.6 .6 1',npc:[['jud',2.4,1]]},
  dam:{n:'다메섹',k:'town',r:44,sp:[0,20],set:'house 0 -6 9 7 4.2 0; pillar -3.4 -1.6 4; pillar 3.4 -1.6 4; house -14 6 7 6 3.4 1 1; house 15 6 7 6 3.4 3 1; wall -32 -24 32 -24 5; well 8 8 1; tower -20 -24 1.6; tower 20 -24 1.6',pc:'palms stall palms cart',shop:[-12,18],bed:[14,16],pop:'camel 3 -8 16 4; hen 3 6 14 3',crowd:[[-6,3],[7,3],[-4,12],[4,13],[9,6]],npc:[['disc',2,8,null,{c:'#1,@preach'}]]},
  wal:{n:'다메섹 성벽 밖',k:'dry',r:32,sp:[0,12],set:'rampart 0 -8 1.2; rampart -16 -8 1.2; rampart 16 -8 1.2; rock 8 2 1.4; bush -6 0',pc:'rocks palms rocks',npc:[]},
  up:{n:'예루살렘 제자들의 집',k:'town',like:'dhouse',room:[12,11,4],rr:4.4,sp:[0,3.4],set:'longtable 0 -3 .8; lampstand -4.6 -3 1; lampstand 4.6 -3 1; bigjar 4.6 2 .8',npc:[['bar',1,1]]},
  ant:{n:'안디옥 교회',k:'town',r:40,sp:[0,18],set:'house 0 -8 10 7 4 0 1; house -14 4 7 6 3.4 1 1; house 15 4 7 6 3.4 3 1; bigtree -5 4 1; longtable 2 -1 .8; well 8 9 1',pc:'olive palms stall palms',shop:[-12,16],bed:[14,14],pop:'hen 4 5 12 3; bird 6 0 4 9',crowd:[[-4,0],[5,1],[-3,8],[6,6]],npc:[['bar',-1.4,2,null,{id:'bar2'}],['elder',1.6,2.4]]},
  lys:{n:'루스드라',k:'town',r:42,sp:[0,20],set:'pillar -5 -12 5; pillar -1.7 -12 5; pillar 1.7 -12 5; pillar 5 -12 5; altar 0 -7 1; house -14 0 7 6 3.4 1 1; house 15 0 7 6 3.4 3 1; gates 0 14 1; wall -24 14 -1.6 14 3.6; wall 1.6 14 24 14 3.6; well 8 6 1',pc:'columns olive columns rocks',shop:[-11,10],bed:[13,10],pop:'goat 4 -10 6 4; bird 6 0 4 9',crowd:[[-6,2],[6,2],[-3,7],[4,8],[9,2]],npc:[['bar',-2,4,null,{id:'bar3'}],['lame',2,2,null,{c:'#2,!leap',act:'sitg'}],['zeus',1.4,-3,null,{c:'#2,@leap'}]]},
  phi:{n:'빌립보 성문 밖 강가',k:'green',r:40,sp:[0,16],set:'river 0 -5 1; bigtree -9 2 1; bigtree 10 3 1; rock -5 0 1; rock 6 -1 1; city 0 40 1.2',pc:'olive oak olive oak',pop:'bird 7 0 0 9; sheep 4 -14 8 4',crowd:[],npc:[['sil',-2,7],['lyd',1.6,4.4,null,{c:'#2'}],['wo1',-1,3],['wo2',3.6,3.4]]},
  ppr:{n:'빌립보의 깊은 옥',k:'city',like:'prison',room:[12,11,4.4],rr:4,sp:[0,2.6],set:'mat -3 -3 1; chains -1 -2 1.2; bars 3.6 -4.6 1; jar 4 2 .8',npc:[['sil',-1.4,-1,null,{id:'sil2'}],['jail',1.2,.4,null,{c:'#2,@open',act:'kneel'}]]},
  caes:{n:'가이사랴 재판 자리',k:'city',like:'hall',room:[16,18,7],rr:7,sp:[0,6],set:'throne 0 -6 1; pillar -6 -4 6; pillar 6 -4 6; pillar -6 3 6; pillar 6 3 6; lampstand -3 -6 1; lampstand 3 -6 1',npc:[['agr',0,-3.4],['fes',2.6,-3]]},
  port:{n:'항구',k:'shore',r:40,sp:[0,16],sea:14,snd:'waves',set:'ship 0 -22 1 90; boat -18 -20.5 1 30; planks 0 -12 1.2; house -14 8 6 5 3 1; house 15 10 6 5 3 3 1; sack 5 -6 1; bigjar -5 -6 1; bigbaskets -7 -3 1; net 9 -10 1.2',pc:'palms rocks palms',pop:'bird 9 0 -10 10',crowd:[[-6,2],[8,0],[-9,-4]],npc:[['cen',1.6,-2]]},
  deep:{n:'큰 바다',k:'shore',r:30,sp:[0,10],sea:-30,set:'rock 0 -300 1',npc:[]},
  hold:{n:'로마로 가는 배 안',k:'shore',room:[16,20,6],rr:3.2,sp:[0,4],snd:'shipcreak',set:'hold 0 0 1; sack -2.8 -3 1.1; sack -2.4 -4 1; bigjar 2.8 -3 1; lampsmall 1.8 1.6 1; basket 2.8 2.6 1.2; breads -1 -2.4 1.2',npc:[['cen',1.4,-1,null,{id:'cen2'}]]},
  mal:{n:'멜리데 섬 바닷가',k:'shore',r:40,sp:[0,12],sea:16,snd:'waves',set:'bigfire 0 0 .5; planks 5 -13 1.3; planks -7 -14 1; rubble 9 -12 .8; house -15 8 6 5 3 1; house 15 10 6 5 3 3; bush -9 0; bush 9 3; dryroot 6 8',pc:'palms rocks palms rocks',pop:'bird 8 0 -8 10',crowd:[[-5,4],[5,5],[-8,8]],npc:[['isl',2.4,2]]},
  rome:{n:'로마의 셋집',k:'city',like:'dhouse',room:[11,10,4],rr:4,sp:[0,3],set:'table -1.4 -2.6 1; writing -1.4 -2.6 1; bed 3.6 -3.2 1; bigjar -4.4 1.6 .8; lampstand -3.6 -3.6 1; scroll 1 -3.8 1',npc:[['gd',4,1.6],['bro',1.4,.2,null,{c:'#3,@wrote'}]]}
 },
 C:[
  {n:'다메섹 길',a:'jer',rw:10,ret:['ant',0,16,3.14],end:'둘은 일 년 동안 교회에 모여 큰 무리를 가르쳤다.',s:[
   {t:'talk',npc:'pri1',o:'대제사장에게 공문을 청하기',p:['다메섹 회당에 보낼 공문이라… 좋소. 그 도를 따르는 자들을 끌고 오시오.'],y:'곧 다메섹으로 떠나겠습니다',cut:'leave',go:['road',0,18,3.14]},
   {t:'reach',a:'road',at:[0,-2],r:4,o:'다메섹을 향하여 길 가기',cut:'light',go:['rm',0,1,3.14]},
   {t:'act',a:'rm',at:[-1,-1],r:3,l:'보이지 않는 채로 기도하기',o:'유다의 집에서 엎드려 기도하기',cut:'anan',go:['dam',0,14,3.14]},
   {t:'act',a:'dam',at:[0,0],r:3.6,l:'예수가 하나님의 아들이심을 전하기',o:'회당 앞에서 예수님을 전파하기',cut:'synag',set:'preach'},
   {t:'talk',a:'dam',npc:'disc',o:'제자들의 도움 받기',p:['사울 형제, 저들이 밤낮으로 성문을 지킵니다. 성벽에서 광주리로 내려 드리겠습니다.'],y:'주께서 지켜 주실 것이오',cut:'basket',go:['up',0,2.6,3.14]},
   {t:'talk',a:'up',npc:'bar',o:'나를 두려워하지 않는 바나바와 이야기하기',p:['형제에게 있었던 일을 들었소. 내가 사도들에게 함께 가 주겠소.'],y:'고맙습니다, 바나바 형제',cut:'barn'}]},
  {n:'땅 끝까지',a:'ant',rw:14,ret:['phi',0,14,3.14],end:'간수는 온 가족과 함께 하나님을 믿는 것을 크게 기뻐하였다.',s:[
   {t:'act',at:[0,.8],r:3.4,l:'함께 금식하며 기도하기',o:'안디옥 교회 사람들과 기도하기',cut:'send',go:['lys',0,12,3.14]},
   {t:'talk',a:'lys',npc:'lame',o:'앉아 있는 사람에게 다가가기',p:['(바울의 말을 귀 기울여 듣고 있다)'],y:'@2:10',cut:'leap',set:'leap'},
   {t:'talk',a:'lys',npc:'zeus',o:'제사하려는 무리를 말리기',p:['신들께 소와 꽃다발을 바치겠습니다!'],q:[['@2:16',1,3],['고맙소. 제사를 받겠소',0]],wrong:'(영광은 오직 살아 계신 하나님께만 드려야 한다.)',cut:'stone',go:['phi',0,12,3.14]},
   {t:'talk',a:'phi',npc:'lyd',o:'강가에 모인 여자들에게 말씀 전하기',p:['저는 두아디라에서 온 자색 옷감 장사 루디아입니다. 말씀을 더 듣고 싶습니다.'],y:'예수 그리스도의 소식을 전하겠습니다',cut:'lydia',go:['ppr',0,1.4,3.14]},
   {t:'act',a:'ppr',at:[0,-1],r:3,l:'하나님을 찬송하기',o:'옥에서 실라와 함께 찬송하기',cut:'quake',set:'open'},
   {t:'talk',a:'ppr',npc:'jail',o:'떨고 있는 간수에게 대답하기',p:['@2:32'],q:[['@2:33',1,3],['어서 우리를 내보내 주시오',0]],wrong:'(이 사람은 구원의 길을 묻고 있다. 가장 중요한 것을 말해 주어야 한다.)',cut:'house'}]},
  {n:'로마로 가는 길',a:'caes',rw:18,end:'그는 담대히 하나님 나라를 전파하며 주 예수 그리스도에 관한 것을 가르치되 금하는 사람이 없었다.',s:[
   {t:'talk',npc:'agr',o:'아그립바 왕 앞에서 말하기',p:['네 말을 하도록 허락한다.'],y:'@3:2',cut:'agr',go:['port',0,8,3.14]},
   {t:'talk',a:'port',npc:'cen',o:'백부장을 따라 배에 오르기',p:['로마로 가는 배요. 죄수들은 모두 오르시오.'],y:'주께서 함께하실 것입니다',cut:'storm',go:['hold',0,3,3.14]},
   {t:'talk',a:'hold',npc:'cen2',o:'백부장에게 선원들의 일 알리기',p:['선원들이 거룻배를 내리고 있소. 닻을 내리려는 모양이오.'],y:'@3:16',cut:'boatcut'},
   {t:'act',a:'hold',at:[-.6,-1.4],r:2.6,l:'떡을 들어 감사하고 떼기',o:'모든 사람 앞에서 떡을 떼기',cut:'bread',go:['mal',0,9,3.14]},
   {t:'collect',a:'mal',kind:'brush',pts:[[-6,3],[6,7],[8,1],[-4,8]],l:'나뭇가지 줍기',noun:'나뭇가지',o:'모닥불에 넣을 나뭇가지 줍기',cut:'snake',go:['rome',0,2.4,3.14]},
   {t:'act',a:'rome',at:[-1.4,-1.2],r:2.6,l:'교회에 편지 쓰기',o:'셋집에서 교회들에 편지 쓰기',cut:'letters',set:'wrote'},
   {t:'talk',a:'rome',npc:'bro',o:'찾아온 사람들에게 대답하기',p:['바울 형제, 어찌하여 이 쇠사슬에 매이셨습니까?'],y:'@3:32',cut:'home'}]}
 ],
 S:{
  i_paul0:`# at=0,6 clear=13 title
& me 0 -1 20; sol -2 0 60; sol=s2 2.4 -.4 -60; man4 .6 3 180 pull; woman3 1.6 3.4 190 cover; man*6 -5 2 2 90; woman*4 5 3 1.4 -100
@1:0 me=point sol>.2,2.2 s2>1.6,2.4 cam:-3.6,2.2,-2.8,.4,1.2,2,-3,2,-2.4,.6,1.2,2 ~murmur:0:.6:8 ~door:.2:.6`,
  leave:`# area=jer at=0,2 clear=12 h=10
& me -.6 0 90; pri1 .8 0 -90 give
: letter=lt .2 0 1 0 1.2
@1:1 pri1^me me=give cam:-2.4,1.8,2.6,.1,1.2,0,-2,1.7,2.1,.1,1.25,0 ~scroll:.4:.6 ~murmur:0:.3:9
- t3.6 -lt me=0 pri1=0 &guard*5,-3,-2,1.4,0 me>0,9 guards>-1,6 cam:4,2.2,8,0,1.3,2,4,2.2,9,0,1.3,5 ~march:0:.6:4`,
  light:`# area=road at=0,-2 clear=11 h=12
& me 0 4 180; sol -1.6 5 180; sol=s2 1.6 5.4 180; guard*3 0 7 1.4 180
@1:2 me>0,-1 sol>-1.6,.4 s2>1.6,.8 guards>0,2.4 cam:-3.4,1.9,-5,0,1.3,2,-3.4,1.9,-6,0,1.3,0 ~steps:0:.6:6 ~wind:0:.5:6
@1:3 fx:glow,0,5,-3,14,1.2 me@0,-.6,180 me=cover me=bow/.35 sol=cover s2=cover guards=cover shake cam:3,2,-4,0,1.2,-.6,2.6,1.6,-3.4,0,.8,-.6 ~holy:0:1:9 ~thunder:.2:.4
@1:4 cam:-2,1.2,-3,0,.6,-.6,-1.7,1.1,-2.6,0,.65,-.6 ~holy:0:.6:7
@1:5 me=0 me=kneel me=raise/.3 cam:1.6,1.3,-2.8,0,.9,-.6,1.3,1.2,-2.4,0,.95,-.6
@1:6 cam:-1.26,1.42,-2.52,0,1.19,-0.72,-1.14,1.42,-2.34,0,1.19,-0.72 ~holy:0:.5:9
@1:7 fx:none sol=0 s2=0 guards=0 sol=look s2=raise me=0 me=bow cam:2.6,1.8,-2.6,0,1.2,1.2,2.3,1.7,-2.2,0,1.2,1.2 ~wind:0:.6:7 ~murmur:.4:.4
@1:8 me=0 me=flee sol@-.8,-.8,180 sol=pull me>0,-10 sol>-.9,-10.6 s2>1.4,-8.6 guards>0,-6 cam:-3.4,2,-6,0,1.3,-2,-3.4,2,-10,0,1.3,-6 ~steps:0:.5:7 ~wind:0:.4:9`,
  anan:`# area=rm at=0,0 clear=0 h=13
& me 0 0 180 pray
@1:9 me=kneel to:dam,8,14 h9 &ana,0,0,0,kneel fx:glow,0,3,-1.6,4,.6 cam:-2.6,1.8,2.8,0,1,0,-2.2,1.6,2.3,0,1.1,-.2 ~harp:0:.5:8
@1:10 ana=look c:ana ~holy:0:.4
@1:11 ana=0 ana=held c:ana
@1:12 cam:2.2,1.6,2.6,0,1.4,-.4,1.8,1.5,2.1,0,1.7,-1 ~holy:0:.5
@1:13 ana=0 ana=kneel cam:2,1.5,2.4,0,1,0,1.6,1.4,1.9,0,1,0 ~harp:0:.4
@1:14 fx:none to:rm,0,0 h13 &me,-.4,-.4,90,kneel &ana,3,2,-120 &jud,3.4,3,-130 ana>.5,-.4 cam:2.52,1.07,-2.35,-0.27,0.85,-0.4,2.24,1.07,-2.16,-0.28,0.85,-0.4 ~door:.1:.5 ~steps:.4:.4:3
@1:15 ana@.5,-.4,-90 ana=give ana^me fx:glow,0,2.4,-1.4,3.4,.7 c:ana ~holy:.4:.5
@1:16 ana=0 me=0 me=look cam:1.8,1.6,1.6,-.4,1.3,-.4,1.4,1.55,1.2,-.4,1.4,-.4 ~holy:0:.5:4 ~harp:0:.6:9
- t3.4 fx:none -ana -jud to:phi,0,0 h9 &me,.6,-3.4,-90,raise me@.6,-3.4,-90,-.5 &ana,-.5,-3.4,90,give ana@-.5,-3.4,90,-.5 &man*4,0,1.4,1.6,180 cam:-3,2,-6.6,.1,1,-3,-2.6,1.8,-6,.1,1,-3 ~splash:.2:.8 ~river:0:.5`,
  synag:`# area=dam at=0,2 clear=11 h=10
& me 0 -2 0 give; man*12 0 3 3 180; woman*5 -4 2 1.4 140; syn 1.8 1 -150
@1:17 cam:-3.6,2.2,4.6,0,1.4,-1,-3,2,3.8,0,1.4,-1.4 ~murmur:0:.5:9 ~harp:0:.4
@1:18 syn=point c:syn ~murmur:0:.5
@1:19 syn=0 me=0 me=point mans=held cam:3,1.9,-4,0,1.3,1,2.6,1.8,-3.6,0,1.3,1 ~murmur:0:.7:7
@1:20 -me -mans -womans to:dam,10,4 h18.6 &man5,-.6,0,90,talk &man6,.6,.1,-90,talk &syn,0,-.8,0,point +torch=t1,1.6,-1,1 cam:-2.4,1.8,2.6,0,1.3,0,-2,1.7,2.1,0,1.3,0 ~crickets:0:.4:8 ~murmur:0:.4
@1:21 &me,-3.6,2,120,look cam:-5.4,1.8,3.6,-3.4,1.4,1.8,-5,1.7,3.2,-3.4,1.45,1.8 ~crickets:0:.4:5 ~heart:.2:.5`,
  basket:`# area=wal at=0,-6 clear=0 h=18.2
& me 0 2.2 0 held; man4 -.7 -2 0 pull; man5 .7 -2 0 pull; disc 0 -2.2 0 pull
: basketman=bk 0 2.2 1 0 3.9
@1:22 man4@-.8,-1.6,0,6.1 man5@.8,-1.6,0,6.1 disc@0,-1.8,0,6.1 me@0,1.2,0,3.75 bk@0,1.2,0,3.7 me!.1 bk>0,1.2,.05 cam:-2.6,3.4,6.4,0,4.6,.8,-2.4,1.8,5.2,0,1.2,1.1 ~rope:.2:.8 ~rope:2.4:.7 ~wind:0:.5:8 ~crickets:0:.4
@1:23 -man4 -man5 -disc -bk to:up,0,0 h13 &me,0,2.8,180 &pet,-1,-1.4,20 &jam,1,-1.4,-20 &man*5,0,-2,1.8,0 me>0,1.2 cam:-2.8,1.9,3.6,0,1.2,-.6,-2.4,1.8,3.1,0,1.2,-.6 ~door:.1:.5 ~steps:0:.3:3
@1:24 mans=pushd jam=held pet=held me=look cam:2.6,1.9,-3,0,1.2,.6,2.3,1.8,-2.6,0,1.25,.8 ~murmur:0:.6:8`,
  barn:`# area=up at=0,0 clear=0 h=13
& me -.5 1 170; bar .6 1.1 190; pet -.8 -1.2 10; jam 1 -1.2 -10; man*5 0 -2 1.8 0
@1:25 bar=give cam:-2.6,1.8,-2.6,0,1.3,.8,-2.2,1.7,-2.1,0,1.3,.8 ~harp:0:.5:8
@1:26 bar^pet c:bar ~murmur:0:.2
@1:27 pet=hug pet>-.5,.2 to:jer,0,2 h10 &me,0,-1,0,give &man*10,0,3,2.6,180 &pet,-1.4,-1.4,10 &bar,1.4,-1.4,-10 cam:-3.4,2.1,4.2,0,1.3,0,-2.8,1.9,3.4,0,1.35,-.6 ~murmur:0:.4:8 ~harp:0:.5
@1:28 -me -mans -pet -bar to:port,0,-4 h16 &me,.6,-4,180 &disc,-.6,-3.4,170 &bar,1.8,-3,200 disc=wave bar=wave me>.4,-9 cam:-3.6,2.2,2,0,1.3,-6,-3.6,2.3,1,0,1.3,-8 ~waves:0:.6:7 ~steps:0:.4:4 ~birds:.4:.4
@1:29 -me -disc -bar to:ant,0,2 h9 &me,-.7,-1.2,0,give &bar,.8,-1.2,0,talk &man*12,0,3,2.8,180,sitg &woman*7,-4.4,2.4,1.8,140,sitg &kid2,1.8,.8,-160,sitg cam:-4,2.4,5,0,1.2,-.4,-3.4,2.1,4,0,1.3,-1 ~harp:0:.6:9 ~birds:0:.5:8`,
  i_paul1:`# at=0,2 clear=12 h=9 title
& me -.8 -.6 30 pray; bar .8 -.6 -30 pray; elder 0 1.4 180 pray; man*7 0 2.4 2 180 kneel; woman*4 -3.2 1.4 1.2 120 kneel
@2:0 cam:1.16,1.43,0.38,-0.74,1.2,-0.5,0.97,1.42,0.3,-0.74,1.2,-0.5 ~harp:0:.5:9 ~birds:0:.4:8`,
  send:`# area=ant at=0,2 clear=12 h=9
& me -.6 0 0 kneel; bar .6 0 0 kneel; elder 0 -1.1 0 give; man4 -1.6 -.6 60 give; man6 1.6 -.6 -60 give; man*7 0 3 2 180; woman*4 -3.4 2 1.2 120
@2:1 fx:glow,0,4,-3,7,.6 cam:-2.4,1.7,2.8,0,1.1,0,-2,1.5,2.4,0,1.5,-.4 ~holy:0:.6:7
@2:2 fx:none cam:2.6,1.9,2.4,0,1.1,-.2,2.2,1.7,1.9,0,1.1,-.2 ~harp:0:.6:8
@2:3 -me -bar -elder -man4 -man6 -mans -womans to:road,0,4 h10 &me,-.6,5,180 &bar,.6,5,180 +donkey=dk,1.8,5.6,1,180 me>-.6,-3 bar>.6,-3 dk>1.8,-2.6 cam:-3.4,2,-4.6,0,1.3,2,-3.4,2,-6,0,1.3,-1 ~steps:0:.6:7 ~hoof:0:.3:6 ~birds:0:.3
@2:4 -me -bar -dk to:caes,0,0 h13 &fes=gov,0,-4.4,0,sit gov@0,-5.6,0,.5 &me,-.8,-.6,170,give &bar,.8,-.4,190 &man5=ely,2.6,-2.4,-120,pushd gov=look/.5 cam:-3,2.1,2.8,.4,1.3,-3,-2.5,1.9,2.2,.4,1.35,-3.2 ~murmur:0:.5:8
@2:5 -gov -ely to:ant,0,2 h10 &me,0,-1,0,point &bar,1.2,-1.2,0 &man*12,0,3,2.8,180 cam:-2.2,1.8,1.4,0,1.45,-1,-1.7,1.7,.7,0,1.5,-1 ~murmur:0:.3
@2:6 mans=raise cam:3.4,2.1,-3.4,0,1.2,2,3,2,-3,0,1.2,2 ~cheer:.2:.6 ~harp:0:.5
@2:7 mans=0 me=0 me=give c:me ~harp:0:.4
@2:8 -me -bar -mans to:lys,2,2 h10 &lame,0,0,-60,sitg +mat=mt,0,0,1 &man*7,-1,3,2,200 &woman*3,3,1.6,1.2,-120 cam:-2,1.5,2.4,0,.8,0,-1.6,1.3,1.9,0,.8,0 ~murmur:0:.5:8
@2:9 lame=look &me,-2.4,-.8,80,talk &bar,-3.4,-.2,90 cam:1.8,1.5,1.4,-1.2,1.2,-.4,1.5,1.4,1.1,-1.4,1.25,-.5 ~harp:0:.4:8`,
  leap:`# area=lys at=2,2 clear=11 h=10
& me -1.4 -.4 80 raise; bar -2.6 0 90; lame 0 0 -80 sitg; man*10 0 3.4 2.6 190; woman*4 3.4 1.6 1.4 -120
@2:11 lame=0 lame=dance fx:glow,0,1.6,0,2.4,.4 cam:1.29,1.44,-2.39,-1.28,1.09,-0.38,1.03,1.44,-2.19,-1.28,1.09,-0.38 ~holy:.1:.5 ~cheer:.5:.8
@2:12 fx:none lame>1.8,1.6 mans=raise womans=raise cam:3.4,2.2,-3,0,1.2,2.4,3,2,-2.6,0,1.2,2.4 ~cheer:0:.9:6 ~shout:.4:.5
@2:13 &zeus,.6,1,-130,raise c:zeus ~murmur:0:.6
@2:14 zeus=point +cow=cw,2.6,.4,1,-90 +altarfire=af,3.6,-9,1 me=held bar=held cam:-3.4,2.2,-3.4,.6,1.2,1,-3,2,-3,.6,1.2,1 ~cow:.4:.8 ~trumpets:.2:.4 ~murmur:0:.6:8`,
  stone:`# area=lys at=0,0 clear=11 h=11
& me -.7 -1 0; bar .9 -1.2 0; zeus 1.4 1.4 200; man*12 0 3.4 2.8 180 raise; woman*4 -4 2 1.4 130
: cow=cw 3 1.6 1 -120
@2:15 me=pushd bar=raise me>-.6,1 cam:-3,2,4.4,0,1.3,0,-2.5,1.8,3.7,0,1.3,.4 ~cloth:.1:.9 ~shout:.4:.6 ~murmur:0:.6
@2:17 mans=0 zeus=slump me=give cam:3,1.9,-3,0,1.2,1.6,2.6,1.8,-2.6,0,1.2,1.6 ~murmur:0:.4:7
@2:18 -zeus -cw -womans -mans -bar to:road,0,2 h16 &me,0,0,90,lie &bar,-.9,.4,110,cover &man4,.9,.6,-120,kneel &man6,0,-1,0,slump &woman2,1,-.6,-60,cover +stonepile=sp,1.8,1.4,.4 cam:-2.8,2,3.2,0,.6,0,-2.3,1.8,2.6,0,.6,0 ~wind:0:.7:9
- t3.4 me=0 me@0,0,30 me=raise bar=0 bar=raise man4=0 man4=look cam:2.4,1.7,2.8,0,1.2,0,2,1.6,2.3,0,1.3,0 ~harp:0:.6
@2:19 -me -bar -man4 -man6 -woman2 -sp to:road,0,2 h9 &me,-.6,4,180 &sil,.6,4,180 me>-.6,-4 sil>.6,-4 cam:-3.2,2,-6,0,1.3,1,-3.2,2,-7,0,1.3,-2 ~steps:0:.6:6 ~birds:0:.4:7
@2:20 -me -sil to:port,0,-2 h19 &me,0,1.6,180,sitg &mac,0,-3,0,wave mac@0,-3,0,.5 fx:glow,0,2.4,-4,5,.8 +bigfire=bf,1.4,1.4,.25 cam:1.8,1.8,4,0,1.4,-1.6,1.4,1.7,3.4,0,1.5,-2 ~waves:0:.6:9 ~holy:.2:.5
@2:21 fx:none -me -mac -bf to:port,0,0 h8 +ship=sh,-6,-24,1,90 sh>10,-26 &me,-.6,-7,180,look &sil,.6,-7,180 cam:-4,2.6,1,0,1.8,-14,-3.6,2.6,0,2,1.8,-15 ~waves:0:.8:9 ~birds:.4:.5 ~cloth:.6:.6
@2:22 -me -sil -sh to:phi,0,4 h9 &me,0,1.4,180,talk &sil,1.2,1.8,190 &lyd,.8,-1,-20,sitg &woman*5,-1.4,-1,1.4,20,sitg cam:-3.2,2,4,0,1,-.2,-2.7,1.8,3.3,0,1,-.3 ~river:0:.5:9 ~birds:0:.5:9`,
  lydia:`# area=phi at=0,4 clear=10 h=9
& me -.6 .8 160 talk; sil -1.8 1.2 150; lyd .6 -.4 -40 sitg; woman*4 2.4 -.8 1.2 -40 sitg
@2:23 lyd=look fx:glow,.6,3,-1.6,3.4,.5 c:lyd ~harp:0:.6:9 ~river:0:.3
@2:24 -me -sil -lyd -womans fx:none to:phi,0,-4 &me,-.5,.6,90,give me@-.5,.6,90,-.5 &lyd,.6,.6,-90,bow lyd@.6,.6,-90,-.5 &sil,-2,3,150 &woman*4,2,3.6,1.4,200 &kid2,.6,3.4,190 cam:-3,2,-3.4,.1,1,.6,-2.6,1.8,-2.8,.1,1,.8 ~splash:.4:.8 ~river:0:.5 ~harp:0:.5
@2:25 to:phi,0,2 &lyd,.6,0,-90,give &me,-.7,0,90 &sil,-1.6,.8,100 c:lyd ~birds:0:.4
@2:26 -lyd -me -sil to:lys,0,0 h12 &me,-.5,1,180,held &sil,.6,1,180,held &man4,-1.5,1.2,120,grab &man6,1.6,1.2,-120,grab &man5=mag,0,-3,0,sit mag@0,-3.4,0,.4 &guard2,-1.6,-3,10 &guard3,1.6,-3,-10 &man*10,0,4,2.6,180,point me>-.4,-.6 sil>.6,-.6 man4>-1.4,-.4 man6>1.6,-.4 cam:-3.6,2.2,-3.6,0,1.3,1,-3,2,-3,0,1.3,.4 ~shout:.2:.7 ~murmur:0:.8:9`,
  quake:`# area=ppr at=0,-1 clear=0 h=12
& me -.4 0 20 sitg; sil 1 .1 -20 sitg; man4 -3.4 .6 80 sitg; man6 3.6 .8 -80 sitg
: chains=c1 -.4 .7 1.2; chains=c2 1 .8 1.2
@2:27 &jail,.4,2.8,180,point cam:-2.6,2,-2.6,.3,.9,1,-2.2,1.8,-2.1,.3,.9,1 ~door:.2:.9 ~chain:.6:.8 ~drip:0:.4:8
@2:28 jail>.4,4 me=raise sil=look cam:-2,1.6,2.8,.3,.8,0,-1.6,1.4,2.3,.3,.8,0 ~harp:0:.6:9 ~murmur:0:.3:8 -jail/.6
@2:29 shake fx:dust,3,2,0,0 me=0 sil=0 me=cover sil=cover man4=cover man6=cover c1>-1.6,1.8 c2>2,1.8 cam:2.8,2.1,3.2,0,1,0,2.4,1.9,2.7,0,1,0 ~quake:0:1:7 ~chain:.8:.9 ~door:2:.8
@2:30 fx:none &jail,.6,3.2,180,cover +sword=sw,.2,3.2,.7,20,.02 cam:-2.2,1.8,1,.6,1.1,3,-1.8,1.7,1.4,.6,1.1,3 ~sword:.2:.5 ~heart:.2:.6
@2:31 me=0 me@-.2,.8,10 me=point c:me ~harp:.4:.3`,
  house:`# area=up at=0,0 clear=0 h=13
& me 0 -.8 0 give; sil 1.2 -.8 -10; jail -.8 .8 170 sitg; woman3 .2 1.2 180 sitg; kid2 .9 .9 190 sitg; kid4 -1.6 1.4 160 sitg; old2 1.8 1.6 200 sitg
@2:34 cam:-3,2,-2.8,0,1,.6,-2.6,1.8,-2.3,0,1,.6 ~harp:0:.6:7
@2:35 jail=0 jail@-.8,-.4,80 jail=give me=0 me=sitg me@.1,-.6,-60 sil=sitg +basket=bs,-.4,-.1,.6 +linen=ln,-.9,.1,.4 cam:-2.4,1.7,1.8,-.2,.8,-.4,-2,1.5,1.4,-.2,.8,-.4 ~pour:.2:.7 ~drip:1:.5
- t4 -bs -ln me=0 sil=0 jail=0 jail=raise woman3=0 woman3=clap kid2=0 kid2=dance kid4=0 kid4=dance +breads=bb,0,.4,1 cam:3,2,3.4,0,1.1,.4,2.6,1.8,2.9,0,1.1,.4 ~laugh:.2:.6 ~kidlaugh:.6:.5 ~harp:0:.6`,
  i_paul2:`# at=0,0 clear=0 h=13 title
& me 0 1.6 180 held; fes 0 -3.6 0; guard2 -1.2 2 180; guard3 1.2 2 180; man*6 -4 0 1.6 100; man*6=mb 4 0 1.6 -100
: chains=ch 0 1.2 1 0 1
@3:0 fes=point cam:-3.4,2.2,5,0,1.3,-1,-2.8,2,4.2,0,1.35,-1.6 ~murmur:0:.5:8 ~chain:.4:.5
@3:1 &agr,.4,5.4,180 &woman3=ber,1.4,5.6,180 me>-1.6,1 guard2>-3,1.4 agr>.4,-2.4 ber>1.8,-2.2 mans=bow mb=bow cam:-3,2.1,-4.6,.4,1.3,3,-2.6,2,-4.4,.4,1.3,0 ~trumpets:.1:.6 ~steps:0:.5:5`,
  agr:`# area=caes at=0,-1 clear=0 h=13
& me 0 1.2 180; agr 0 -4.6 0 sit; fes 2 -3 -20; woman3=ber -2 -3.2 20; guard2 -1.6 2 180; guard3 1.6 2 180; man*5 -4 0 1.4 100; man*5=mb 4 0 1.4 -100
@3:3 agr@0,-4.8,0,.5 me=raise cam:1.6,1.7,-1.2,0,1.4,1.2,1.2,1.6,-.6,0,1.45,1.2 ~murmur:0:.2
@3:4 me=0 me=give cam:-3,2.1,4,0,1.4,-2,-2.5,1.9,3.4,0,1.4,-2.4 ~harp:0:.5
@3:5 cam:.8,1.9,-1.6,0,1.5,-4.8,.6,1.8,-2.2,0,1.5,-4.8 ~murmur:0:.4
@3:6 me=0 me=held +chains=ch,0,.8,1,0,1.05 c:me ~chain:.4:.7 ~harp:0:.5
@3:7 -ch agr=0 agr@.6,-3.4,60,0 fes@1.8,-3,-120 fes=look agr=talk cam:-.8,1.8,-.8,1.2,1.4,-3.2,-.5,1.7,-1.2,1.2,1.4,-3.2 ~murmur:0:.4:6`,
  storm:`# area=port at=0,0 clear=0 h=11 hide=ship
& me 0 -7 180; cen 1.2 -6.6 180; guard*4 0 -4.6 1.6 180
: ship=sh 0 -22 1 90
@3:8 me>0,-10 cen>1.2,-10 guards>0,-7.6 cam:-5,2.8,0,0,1.8,-12,-4.4,2.6,-1,0,1.8,-14 ~waves:0:.7:5 ~steps:0:.5:4 ~chain:.4:.4
- t6 -sh -me -cen -guards to:deep,0,0 fx:flat,-.6 h18.4 fx:rain fx:bolt fx:clouds,14,1 +ship=s2,0,-4,1.1,70 s2%1.12 shake cam:-14,5,14,0,2.6,-4,-13,4.4,12.6,0,2.4,-4 ~storm:0:1:9 ~thunder:.4:.9 ~waves:0:.9
@3:9 -s2 fx:none to:hold,0,0 h13 &me,0,-1,0,give &cen,1.4,.6,-140 &sea,-1.4,.6,140,slump &man*8,0,2.2,1.6,180,sitg shake cam:-2.2,1.8,2.8,0,1.3,-1,-1.8,1.7,2.2,0,1.35,-1 ~shipcreak:0:.9:9 ~storm:0:.4:9
@3:10 me=0 me=point c:me ~shipcreak:0:.6
@3:11 -cen -sea -mans me=0 me=kneel me@0,-.4,180 &angel,0,-2.4,0,raise angel@0,-2.4,0,.2 fx:glow,0,2.6,-3.4,4,1 cam:1.8,1.8,2,0,1.3,-1.6,1.5,1.7,1.6,0,1.35,-1.8 ~holy:0:.8:9
@3:12 fx:none -angel me=0 me@0,-1,0 me=raise &cen,1.4,.6,-140 &man*8,0,2.2,1.6,180,sitg c:me ~shipcreak:0:.5
@3:13 me=0 me=give mans=look cam:2.2,1.9,-2.6,0,1.1,1,1.9,1.8,-2.1,0,1.1,1 ~shipcreak:0:.6 ~harp:0:.3
@3:14 -me -cen -mans to:deep,0,0 fx:flat,-.6 h18.8 fx:rain +ship=s2,0,-4,1.1,70 +boulder=rk,18,-16,3 shake cam:12,4.6,14,0,2.6,-4,11,4.2,12.6,0,2.4,-4 ~storm:0:.7:9 ~waves:0:.9:9
@3:15 +boat=bt,3.6,1.4,.9,70 &sea,3.4,1.6,70,pull sea@3.4,1.6,70,.7 &man4,4.2,1,70,pull man4@4.2,1,70,.7 cam:9,3.2,8.6,3,1.4,1,8,2.9,7.8,3,1.4,1 ~oar:.4:.7 ~rope:.2:.7 ~storm:0:.5`,
  boatcut:`# area=hold at=0,0 clear=0 h=13
& me -.6 -.6 60; cen .8 0 -110; guard2 1.8 1.2 -120; guard3 -1.6 1.4 140
@3:17 cen=point guard2>2.8,3 guard3>1.6,3.4 to:deep,0,0 fx:flat,-.6 h18.8 fx:rain +ship=s2,0,-4,1.1,70 +boat=bt,4,2,.9,60 bt>16,12 cam:9,3.4,9.6,3,1.4,1,10,3.6,11,6,1.4,3 ~chop:.1:.9 ~rope:.3:.8 ~storm:0:.7:7 ~waves:0:.8`,
  bread:`# area=hold at=0,0 clear=0 h=13
& me 0 -1 0; cen 1.4 .4 -140; man*12 0 2.2 1.9 180 sitg; guard2 -1.6 .4 140
: breads=bb .1 -.3 .8 0 .02
@3:19 me=give c:me ~shipcreak:0:.6:8
@3:20 me=0 me=raise mans=eat/.6 cam:-2.2,1.8,2.8,0,1.2,-1,-1.8,1.7,2.2,0,1.25,-1 ~harp:0:.6:9 ~eat:3:.5 ~shipcreak:0:.4
@3:21 -me -cen -mans -guard2 -bb to:mal,0,-12 h7.6 fx:rain +rubble=wr,6,-16,1.4 +planks=p1,-2,-3,1.2,30 +planks=p2,3,-4,1,-50 +ship=s2,16,-32,1,40,-1.4 &me,0,-2,0,flee &cen,1.8,-3,0,flee &man*9,0,-4,3.4,0,flee shake me>0,6 cen>1.6,6 mans>0,4 cam:-5,2.6,9,0,1.2,0,-4.6,2.4,10,0,1.2,3 ~waves:0:1:9 ~woodbreak:0:1 ~splash:.8:.8 ~storm:0:.5
- t4.4 -wr -p1 -p2 -s2 -me -cen -mans to:mal,0,0 h16.4 fx:rain &me,-1.4,1.4,130,sitg &cen,1.8,1.4,-130,sitg &isl,.4,-2,0,give &man*7,0,2.6,1.8,180,sitg &woman*3,-2.6,-1.4,1,60 cam:-3.4,2,4.6,0,.9,.2,-2.9,1.8,4,0,.9,.2 ~fire:0:.8:6 ~rain:0:.5`,
  snake:`# area=mal at=0,0 clear=10 h=17
& me .9 1.2 -140; isl -1.4 .6 110; isl=i2 -1.8 -.8 80; cen 2.4 .6 -110; man*6 0 -2.4 2 0
: brush=br .5 .7 .6 0 .1
@3:22 me=give +viper=vp,.58,.8,1,0,1.2 cam:-1.2,1.5,2.4,.8,1.05,.9,-.7,1.45,2,.8,1.05,.9 ~snake:.2:1 ~fire:0:.7:8
@3:23 isl=point me=look c:isl ~murmur:0:.6
@3:24 vp>0,.1,.1 me=0 me=pushd mans=raise i2=look cam:-2,1.8,3,.4,1.1,.6,-1.6,1.7,2.5,.4,1.1,.6 ~fire:.1:1 ~murmur:.4:.7
@3:25 -vp -br -isl -i2 -cen -mans -me to:up,0,0 h13 +bed=bd,.4,-.6,1.1 &pub,.4,-.6,0,lie pub@.4,-.6,0,.55 &me,-1,-.2,100,give &isl,1.8,.4,-120,pray &woman3,2,-.6,-90,pray fx:glow,.4,2.2,-.8,3,.5 cam:-2.4,1.8,2.6,.2,.9,-.4,-2,1.7,2.1,.2,.9,-.4 ~holy:.4:.5 ~harp:0:.5:9`,
  letters:`# area=rome at=-1.4,-1.4 clear=0 h=13
& me 0 -.1 180 work; guard2 5 2.6 -120
@3:26 cam:-2.2,1.8,1.6,0,1.1,-.6,-1.8,1.6,1.2,0,1.1,-.8 ~write:.2:.7 ~harp:0:.6:9
@3:27 cam:1.8,1.7,-.2,0,1.3,-.2,1.4,1.6,0,0,1.35,-.2 ~write:.2:.6 ~harp:0:.5:9
@3:28 me=0 me@0,-.1,60 me=look fx:glow,1.4,3,-1.6,4,.4 c:me ~harp:0:.6:9
@3:29 me=raise cam:2.4,1.5,1.6,0,1.4,0,2.1,1.3,1.4,0,1.6,0 ~harp:0:.7:9 ~holy:0:.3
@3:30 fx:none -me -guard2 to:road,0,2 h15 &me,0,-3,0,held &cen,1.4,-3.6,0 &guard*3,0,-5,1.2,0 &bro,-.4,4.6,180 &man*7,0,6,1.8,180,wave me>0,.6 cen>1.4,0 guards>0,-1.6 bro>-.2,1.8 cam:-3.4,2,3.4,0,1.3,.8,-2.8,1.8,2.8,0,1.3,1 ~steps:0:.5:4 ~cheer:.4:.6 ~harp:.2:.5
@3:31 -me -cen -guards -bro -mans to:rome,0,0 h13 &me,-.4,0,60,held &guard2,1,.4,-100 +chains=ch,.3,.2,1.2,20,1 cam:-2.4,1.8,2.6,.2,1.2,0,-2,1.7,2.1,.2,1.2,0 ~chain:.4:.7`,
  home:`# area=rome at=0,0 clear=0 h=13
& me 0 -1.4 0 talk; guard2 3.4 -1 -70; bro -1 .8 160 sitg; man*7 0 2 1.7 180 sitg; woman*4 -3 .6 1.1 120 sitg; kid2 1.4 .2 -150 sitg
: scroll=sc .5 -1 1 20 1
@3:33 cam:-3.2,2,-3,0,1,1,-2.8,1.8,-2.6,0,1,1 ~murmur:0:.3:8 ~scroll:.2:.6 ~harp:0:.4:9
@3:34 me=0 me=raise h16.4 fx:glow,0,3.4,-3,5,.6 cam:-1.8,1.7,1.4,0,1.45,-1.4,-3,2.3,4,0,1.4,-1 ~harp:0:.8:9 ~holy:.4:.4`
 },
 Q:[[['사울은 어디로 가는 길에서 예수님을 만났나요?','다메섹','애굽','바벨론'],['사울을 사도들에게 데려가 준 사람은 누구인가요?','바나바','아그립바','헤롯']],
  [['옥에 갇힌 바울과 실라는 한밤중에 무엇을 했나요?','기도하고 하나님을 찬송했다','몰래 도망쳤다','간수와 싸웠다'],['간수에게 전한 말씀은 무엇인가요?','주 예수를 믿으라','돈을 모으라','칼을 들어라']],
  [['폭풍 가운데 천사는 바울에게 무엇이라고 했나요?','두려워하지 말라','배에서 내려라','집으로 돌아가라'],['바울은 로마 셋집에서 두 해 동안 무엇을 했나요?','하나님 나라를 전파했다','배를 만들었다','왕이 되었다']]]
}
