{ /*CH*/{n:'베드로',sub:'갈릴리 어부 · 예수님의 제자',title:'사람을 낚는 어부',place:'갈릴리 호수',look:{tunic:0x5a6a8a,sash:0x6b4a2a,hair:0x3a2c20,beard:true,mantle:0x8a7a4a,skin:0xc98f5e},
  intro:['갈릴리 호수의 새벽.','나는 시몬,\n요한의 아들이고 어부다.','밤새 그물을 던지는 것이\n내가 아는 전부였다.','어느 날 동생 안드레가\n숨이 차게 달려왔다.'],
  pray:['"주는 그리스도시요 살아 계신 하나님의 아들이시니이다." — 마태복음 16장에서','"주님 모든 것을 아시오매 내가 주님을 사랑하는 줄을 주님께서 아시나이다." — 요한복음 21장에서','"은과 금은 내게 없거니와 내게 있는 이것을 네게 주노니." — 사도행전 3장에서']}/**/:0,
 cl:{linen:[0x6a7c9c,1,0x3a2c1c],mantle:[0x8f7e50,1,0x4a3a20],sash:0x6b4a2a},
 P:{and:['안드레','m 5a7a8a - b','형님, 메시야를 만났어요!'],jes:['예수','m f0e8d4 - p0 b m7a3f38 h3a2416 Hjesus','나를 따라오너라.'],joh:['요한','m 6a8a6a - m3a5a3a','주님을 따르겠습니다.'],jam:['야고보','m 8a5a4a - b m4a3a5a','함께 갑시다.'],maid:['여종','w 7a6a5a b8a890','이 사람도 그와 함께 있었어요.'],kin:['말고의 친척','m 5a4a4a 6a5a4a b','어디서 본 얼굴인데…'],mag:['막달라 마리아','w 8a4a5a c8a07a','주님이 무덤에 안 계셔요!'],mal:['말고','m 6a5a6a 4a3a3a b','아, 내 귀!'],jud:['유다','m 5a5a4a 3a3a2a b','……'],par:['바대 사람','m 4a7a7a 8a5a2a b m2a4a4a a c9a03a','우리 고향 말로 들린다!'],egy:['애굽 사람','m f0ead8 - a 2a6a8a','하나님의 큰일을 말하는구나!'],lame:['못 걷는 사람','m 8a7a5a 6a5a3a b','한 푼만 주십시오.'],ser:['고넬료의 하인','m 9a5a3a -','백부장께서 보내셨습니다.'],cor:['고넬료','m 8a2a22 - m6a1f1a a c9a03a','주의 말씀을 듣기 원합니다.'],angel:['주의 사자','m ffffff - p0 ae2c878','급히 일어나라.'],rho:['로데','k c08a7a e8d0b0','누구세요?'],mom:['마리아','w 6a5a7a e0d4bc','쉬지 않고 기도하고 있어요.'],disc:['제자','m 7a6a4a - b','기도합시다.']},
 guard:{tunic:0x7a2a22,cover:0x8a8a92,sash:0xc9a03a},
 A:{
  lake:{n:'갈릴리 호숫가',k:'shore',sea:10,r:46,sp:[0,8],set:'boat -6 -18.6 1 15; boat 5 -19.4 1 -10; net -2 -8 1.4; net 4 -8 1.2; house -16 8 6 5 3 1; house 16 9 6 5 3 3; fishes 7 -9 1.4; basket 8 -8.6; fire -4 -4; bush -10 -4',pc:'palms cart palms rocks',shop:[8,14],bed:[-16,14],pop:'bird 9 0 -8 10; hen 3 10 6 3',crowd:[[-8,2],[8,1],[-5,10],[10,-3]],npc:[['and',2,3,null,{c:'#1,!met'}],['jes',0,-9,null,{c:'#1,@met,!caught'}],['jes',1.6,-6,null,{id:'jes4',c:'#2,@dawn'}]]},
  phil:{n:'빌립보 가이사랴',k:'green',r:38,sp:[0,14],set:'rock -6 -12 3; rock 0 -14 3.6; rock 7 -12 3; cave 0 -10 1.2; river 0 -4 .5; bigtree -12 2 1; bigtree 13 3 1; bush 5 -2',pc:'oak olive oak rocks',pop:'bird 7 0 0 9; goat 4 -14 8 4',crowd:[],npc:[['jes',.6,3,null,{id:'jes2',c:'#1,@boat'}],['joh',-2,3.6],['and',2.6,4,null,{id:'and2'}]]},
  up:{n:'다락방',k:'town',like:'dhouse',room:[14,12,4],rr:5,sp:[0,3.6],set:'longtable 0 -3 .9; lampstand -5 -4 1; lampstand 5 -4 1',npc:[['jes',.6,-.4,null,{id:'jes3',c:'#2,@wash'}],['joh',-3,.4,null,{id:'joh3'}],['jam',3,.6,null,{id:'jam3'}]]},
  geth:{n:'겟세마네 동산',k:'green',r:36,sp:[0,14],set:'bigtree -6 -4 .9; bigtree 7 -5 .9; bigtree -9 5 .9; bigtree 10 4 .9; rock 0 -5 1.4; press 5 6 1',pc:'olive oak olive oak',npc:[]},
  yard:{n:'대제사장 집 뜰',k:'city',r:30,sp:[0,12],set:'house 0 -14 12 7 4.4 0 1; wall -16 -10 -16 14 4; wall 16 -10 16 14 4; bigfire 0 0 .5; pillar -4 -8 4; pillar 4 -8 4; torch -4 -7; torch 4 -7; bigjar -9 -6; steps -8 -7.4 1.1',pc:'columns stall columns',npc:[['maid',2,1.6,null,{c:'#2,!deny1'}],['kin',-2,1.4,null,{c:'#2,@deny1'}]]},
  gar:{n:'동산의 무덤',k:'green',r:34,sp:[0,14],set:'tomb 0 -9 1.2; rollstone 4.6 -6.4 1.1; bigtree -9 2 .9; bigtree 10 4 .9; bush -4 -3; bush 6 0',pc:'olive oak olive',pop:'bird 8 0 0 8',npc:[['mag',1.6,8]]},
  jer:{n:'예루살렘 거리',k:'city',r:46,sp:[0,20],set:'temple 0 -26 1; wall -30 -6 -4 -6 4.4; wall 4 -6 30 -6 4.4; gate 0 -6 4.6 5.4; house -14 10 7 6 3.4 1 1; house 15 10 7 6 3.4 3 1; well 8 4 1; pillar -5 -4 4.6; pillar 5 -4 4.6',pc:'palms stall palms columns',shop:[12,20],bed:[-14,18],pop:'bird 8 0 6 10; hen 3 8 18 3',crowd:[[-6,6],[7,8],[-4,14],[9,14]],npc:[['par',1.6,8,null,{c:'#3,!bapt'}],['egy',-2,8.6,null,{c:'#3,!bapt'}],['lame',2.8,-3,null,{c:'#3,@bapt,!leap',act:'sitg'}]]},
  jop:{n:'욥바, 무두장이 시몬의 집',k:'shore',sea:22,r:40,sp:[0,14],set:'house 0 -4 9 7 3.4 0; steps 6 -1 1.1; net -6 4 1.2; boat -12 -31 1; jar 5 1; mat -5 -1',pc:'palms rocks palms',pop:'bird 8 0 -8 10',crowd:[[-8,8],[9,8]],npc:[['ser',1.6,3,null,{c:'#3,@vis'}]]},
  corn:{n:'고넬료의 집',k:'city',like:'hall',room:[14,16,6],rr:6,sp:[0,5],set:'pillar -5 -4 5; pillar 5 -4 5; lampstand -4 -6 1; lampstand 4 -6 1; table 5 4 .8',npc:[['cor',1,-.6]]},
  pris:{n:'헤롯의 옥',k:'city',like:'prison',room:[9,9,4],rr:2.8,sp:[0,1.5],set:'mat 0 -1.6 1.2; jar 2.6 -2.6 .8',npc:[]},
  mark:{n:'마리아의 집 앞',k:'town',r:32,sp:[0,12],set:'house 0 -5 9 7 3.6 0 1; wall -14 -1 -1.6 -1 2.8; wall 1.6 -1 14 -1 2.8; gates 0 -1 1; house -14 10 6 5 3 1; house 14 9 6 5 3 3; well 6 6 1; torch -2.4 0; torch 2.4 0',pc:'olive palms cart',npc:[]},
  gol:{n:'예루살렘 성 밖 언덕',k:'dry',r:36,sp:[0,16],set:'threecross 0 -14 1.2; rock -8 -10 2; rock 9 -11 2.2',pc:'rocks olive rocks',npc:[]},
  riv:{n:'물가',k:'green',r:36,sp:[0,12],set:'river 0 -2 1; bigtree -12 6 1; bigtree 12 7 1; rock -8 4 1.4',pc:'palms olive palms',npc:[]}
 },
 C:[
  {n:'사람을 낚는 어부',a:'lake',rw:10,ret:['lake',0,8,3.14],end:'이때부터 예수께서는 자기가 많은 고난을 받고 제삼일에 살아나야 할 것을 제자들에게 알려 주기 시작하셨다.',s:[
   {t:'talk',npc:'and',o:'달려온 동생 안드레와 이야기하기',p:['@1:1'],y:'@1:2',cut:'meet'},
   {t:'act',at:[-2,-8],r:3.4,l:'그물 씻기',o:'호숫가에서 그물을 씻기',cut:'teach',set:'met'},
   {t:'talk',npc:'jes',o:'배에 오르신 예수님의 말씀 듣기',p:['@1:10'],y:'@1:11'},
   {t:'talk',npc:'jes',o:'말씀에 어떻게 할지 정하기',p:['(예수께서 깊은 물을 가리키신다)'],q:[['@1:13',1,3],['지금은 고기가 없습니다. 돌아가겠습니다',0]],wrong:'@1:12',cut:'catch',set:'caught'},
   {t:'act',at:[-5,-12],r:4,l:'배에 올라 건너편으로 가기',o:'제자들과 배를 타고 호수를 건너기',cut:'walk',set:'boat',go:['phil',0,12,3.14]},
   {t:'talk',a:'phil',npc:'jes2',o:'예수님의 물으심 듣기',p:['@1:36'],y:'(제자들과 서로 바라본다)',cut:'who'},
   {t:'talk',a:'phil',npc:'jes2',o:'예수님이 누구신지 고백하기',p:['@1:39'],q:[['@1:41',1,3],['훌륭한 선생님 가운데 한 분이십니다',0]],wrong:'(선생님보다 더 크신 분이다. 내가 본 모든 일이 그것을 말해 준다.)',cut:'rock'}]},
  {n:'닭이 울 때',a:'up',rw:14,ret:['lake',0,8,3.14],end:'예수께서 말씀하셨다. "나를 따르라."',s:[
   {t:'act',at:[0,.8],r:3,l:'식탁 곁에 앉기',o:'예수님과 저녁 식사 자리에 앉기',cut:'wash',set:'wash'},
   {t:'talk',npc:'jes3',o:'예수님의 말씀 듣기',p:['@2:7','@2:8'],y:'@2:9',cut:'warn',go:['geth',0,10,3.14]},
   {t:'act',a:'geth',at:[2,2],r:4,l:'깨어 기도하기',o:'동산에서 깨어 있으려고 애쓰기',cut:'sword',go:['yard',0,10,3.14]},
   {t:'act',a:'yard',at:[0,2.4],r:3,l:'숯불 곁에서 불 쬐기',o:'예수님을 멀찍이 따라 뜰 안으로 들어가기',cut:'coals'},
   {t:'talk',a:'yard',npc:'maid',o:'여종의 말에 대답하기',p:['@2:27'],y:'@2:28',cut:'deny',set:'deny1'},
   {t:'talk',a:'yard',npc:'kin',o:'또 다른 사람의 말에 대답하기',p:['@2:30'],y:'@2:31',cut:'cock',go:['gar',0,12,3.14]},
   {t:'talk',a:'gar',npc:'mag',o:'달려온 막달라 마리아의 말 듣기',p:['시몬! 무덤의 돌이 옮겨졌어요!'],y:'무덤으로 달려가 봅시다',cut:'tomb',go:['lake',0,4,3.14]},
   {t:'act',a:'lake',at:[5,-12],r:4,l:'고기 잡으러 나가기',o:'제자들과 다시 배에 오르기',cut:'dawn',set:'dawn'},
   {t:'talk',a:'lake',npc:'jes4',o:'예수님의 물으심에 대답하기',p:['@2:49'],y:'@2:51',cut:'love'}]},
  {n:'오순절의 불',a:'up',rw:18,end:'하나님의 말씀은 점점 왕성하여 널리 퍼져 나갔다.',s:[
   {t:'act',at:[0,.6],r:3,l:'마음을 같이하여 기도하기',o:'다락방에서 약속을 기다리며 기도하기',cut:'fire',go:['jer',0,14,3.14]},
   {t:'talk',a:'jer',npc:'par',o:'모여든 사람들의 말 듣기',p:['@3:7'],y:'(열한 사도와 함께 일어선다)',cut:'preach'},
   {t:'talk',a:'jer',npc:'par',o:'마음이 찔린 사람들에게 대답하기',p:['@3:13'],q:[['@3:15',1,3],['이미 늦었습니다. 돌아가십시오',0]],wrong:'@3:14',cut:'three',set:'bapt'},
   {t:'talk',a:'jer',npc:'lame',o:'성전 문 앞의 못 걷는 사람 만나기',p:['@3:20'],y:'@3:21'},
   {t:'talk',a:'jer',npc:'lame',o:'그에게 가장 귀한 것 주기',p:['@3:22'],who:1,q:[['@3:24',1,3],['은과 금을 찾아 준다',0]],wrong:'@3:23',cut:'gate',set:'leap',go:['jop',0,12,3.14]},
   {t:'act',a:'jop',at:[6.4,2],r:4,l:'지붕에 올라가 기도하기',o:'지붕으로 올라가는 계단으로 가기',cut:'sheet',set:'vis'},
   {t:'talk',a:'jop',npc:'ser',o:'찾아온 사람들 맞이하기',p:['베드로라 하는 시몬이 여기 묵고 있습니까?'],y:'@3:38'},
   {t:'talk',a:'jop',npc:'ser',o:'고넬료가 보낸 까닭 듣기',p:['@3:39'],y:'들어와 쉬십시오. 함께 가겠습니다',cut:'corn',go:['corn',0,4,3.14]},
   {t:'talk',a:'corn',npc:'cor',o:'고넬료의 집에서 복음 전하기',p:['@3:46'],y:'@3:47',cut:'spirit',go:['pris',0,1.4,3.14]},
   {t:'act',a:'pris',at:[0,-1.2],r:2.6,l:'하나님께 맡기고 눕기',o:'옥에서 하나님께 맡기고 잠들기',cut:'angel',go:['mark',0,10,3.14]},
   {t:'act',a:'mark',at:[0,1],r:3,l:'대문 두드리기',o:'마리아의 집 대문을 두드리기',cut:'rhoda'}]}
 ],
 S:{
  i_peter0:`# at=0,-8 clear=0 h=6.4 title
& me -.6 .6 160 pull; jam 6 1 180 pull
: net=n0 -.6 -1 1.4
@1:0 cam:-4,2.4,6,0,1.2,-1,-3,2,4.6,-.4,1.2,-1 ~waves:0:.7:9 ~rope:.6:.5 ~birds:.4:.4`,
  meet:`# at=2,4 clear=11 h=9
& me -.7 0 90; and .7 0 -90
@1:3 -me -and to:riv,0,6 &jes,0,-1,0,look &me,-.8,2,170 &and,.6,1.6,190,point me>-.6,.6 cam:-3,1.9,-3.2,0,1.3,.4,-2.6,1.8,-2.6,0,1.35,.2 ~steps:0:.5:3 ~river:0:.3:8
@1:4 jes^me and=0 jes=give c:jes ~harp:0:.4
@1:5 c:me ~harp:0:.4
@1:6 -jes -and to:lake,0,0 h18.9 fx:flat,-.6 +boat=bt,0,-24,1.1 &me,.5,-23.6,150 me@.5,-23.6,150,.65 me=0 me=pull &and,-.6,-24.4,180,pull and@-.6,-24.4,180,.65 +net=n1,1.8,-25,1,0,.1 fx:glow,3,9,-40,10,.4 cam:-5,3,-16.4,0,1.2,-24,-4.4,2.8,-17.2,0,1.2,-24 ~waves:0:.7:9 ~splash:.6:.6 ~rope:1.6:.5`,
  teach:`# area=lake at=0,-8 clear=0 h=8.6 hide=boat
& me -2 0 170 work; and -3.4 .4 160 work; jes 0 5 180; man*14 1 9 3 180; woman*6 -4 8 1.8 170
@1:7 jes>0,2 mans>1,6 womans>-3,5.4 cam:-4,2.4,-4,0,1.3,4,-4.4,2.4,-3.4,0,1.3,3 ~murmur:0:.6:8 ~waves:0:.5:8
@1:8 fx:flat,-.6 +boat=b1,-.6,-10.6,1.1,20 +boat=b2,5,-11,1,-10 cam:3,2.2,4,.4,.9,-5,2.6,2.2,2.4,.4,.9,-6 ~waves:0:.6 ~cloth:.4:.4
@1:9 -b1 -b2 +boat=b3,0,-12,1.15,0 jes@0,-12.4,0,.65 jes=sit me@.7,-11.4,-160,.65 me=0 me=look and@-.7,-11.2,160,.65 and=0 mans@0,-1.6,180 mans=sitg womans@-3.4,-1.4,170 womans=sitg cam:-4.4,3,.6,0,1.2,-10,-3.8,2.6,-1,0,1.3,-11 ~waves:0:.5:9 ~harp:0:.4`,
  catch:`# area=lake at=0,0 clear=0 h=9 hide=boat
& me .5 -20.4 160 pull; jes 0 -21.6 0; and -.6 -20 180 pull; jam 6 -20.4 180 pull; joh 6.4 -19 180 pull
: boat=b1 0 -20 1; boat=b2 6.2 -20 1; net=n1 2 -21 1.2 0 .1; fishes=f2 2 -21 1.8 0 .1
@1:14 fx:flat,-.6 me@.6,-20.6,120,.6 jes@0,-21.6,0,.6 and@-.6,-20.2,150,.6 jam@6,-20.4,180,.6 joh@6.4,-19.2,180,.6 shake cam:-3.6,3,-15.4,.4,1,-20.4,-3,2.6,-16,.6,1,-20.4 ~splash:.2:.9 ~rope:.8:.6 ~waves:0:.6:8
@1:15 +fishes=f3,0,-18.8,2,0,.55 +fishes=f4,6.2,-20,2,0,.55 and=0 and=wave jam=raise cam:2.53,2.18,-19.9,5.88,1.81,-20.47,2.87,2.17,-19.96,5.88,1.82,-20.47 ~waves:0:.7:9 ~splash:.4:.6 ~shout:.4:.5
@1:16 me=0 and=0 me^jes me=kneel cam:1.64,1.67,-22.7,0.53,1.43,-20.71,1.53,1.67,-22.5,0.54,1.42,-20.7 ~harp:0:.4
@1:17 jam=0 jam=look joh=0 joh=look cam:3,2.4,-16.6,6.2,1.5,-20,3.4,2.3,-17,6.2,1.6,-20 ~waves:0:.5:8
@1:18 jes^me jes=give c:jes ~harp:0:.5
@1:19 me=0 me^jes me=look cam:-2.2,2.3,-18.6,.2,1.7,-21.2,-1.8,2.2,-19.2,.2,1.75,-21.2 ~harp:0:.5
@1:20 -n1 -f2 -f3 -f4 -b1 -b2 to:lake,0,-6 &jes,0,-1,0 jes=0 &me,-1,-1.6,0 me=0 &and,1,-1.8,0 &jam,-1.8,-2.6,0 &joh,1.9,-2.8,0 jes>0,6 me>-1,5 and>1,5 jam>-1.8,4.2 joh>1.9,4 cam:-3,2,7,0,1.3,0,-3.4,2.2,10,0,1.3,4 ~steps:0:.6:7 ~waves:0:.4:9 ~harp:0:.6:9`,
  walk:`# area=lake at=0,0 clear=0 h=18.4 hide=boat
& me .5 -24 180 pull; and -.6 -24.4 180 pull; joh .4 -25.2 180 pull; jes 6 4 180
: boat=bt 0 -24 1.2
@1:21 fx:flat,-.6 me@.5,-23.4,180,.7 and@-.6,-24,180,.7 joh@.4,-25,180,.7 -jes cam:-5,3,-14,0,1.3,-24,-5.6,3.2,-13,0,1.3,-25 ~waves:0:.6:9 ~oar:.6:.6
@1:22 h19 fx:rain shake &jes,0,-34,0 jes@0,-36,0,.3 jes>0,-31 fx:glow,0,3,-37,6,.7 cam:2.4,2.6,-19.6,0,1.2,-30,2,2.5,-20.4,0,1.2,-30 ~storm:0:.7:9 ~waves:0:.8:9 ~wind:0:.6:9
@1:23 me=0 and=0 joh=0 me^jes and^jes joh^jes and=cover joh=flee cam:-1.8,2.6,-27.6,0,1.6,-24.2,-1.6,2.5,-27.2,0,1.6,-24.2 ~storm:0:.6 ~shout:0:.4
@1:24 jes@0,-30,0,.3 jes=give fx:glow,0,4.4,-36,5,.35 cam:1.6,1.9,-26.6,0,1.5,-30,1.2,1.8,-27.2,0,1.55,-30 ~wind:0:.5 ~harp:.2:.4
@1:25 me=raise and=0 joh=0 c:me ~storm:0:.5
@1:26 jes=0 jes=raise cam:-1.4,1.8,-27,0,1.5,-30,-1.1,1.7,-27.6,0,1.55,-30 ~harp:0:.5
@1:27 me=0 me@.9,-26.2,180,.4 cam:3.6,2,-24,.6,1.2,-27,3.2,1.9,-24.6,.5,1.2,-27.6 ~waves:0:.7:8 ~heart:.4:.6
@1:28 me@.5,-26.6,180,.28 me>.2,-28.6 cam:3.2,1.8,-26.4,.2,1.2,-28.6,2.8,1.7,-26.8,.1,1.2,-29 ~splash:.2:.3 ~waves:0:.6 ~harp:0:.4
@1:29 fx:bolt shake me=look me@.2,-28.6,140,.28 me@.2,-28.6,170,-.65/.35 me=raise/.35 cam:2.41,0.63,-30.92,0.22,-0.02,-28.73,2.19,0.59,-30.7,0.22,-0.02,-28.72 ~thunder:.1:.8 ~wind:0:.9:7 ~splash:1.6:.8
@1:30 cam:2.2,1.6,-30.4,.2,.75,-28.6,1.8,1.5,-30,.2,.7,-28.6 ~storm:0:.7
@1:31 jes=0 jes@.1,-29.6,0,.3 jes=pull me@.2,-28.7,180,-.25 cam:-1.66,0.7,-30.51,0.2,0.43,-28.83,-1.48,0.69,-30.34,0.2,0.43,-28.82 ~splash:.1:.7 ~harp:.2:.5
@1:32 jes=0 jes=look c:jes ~wind:0:.3
@1:33 fx:none h18 jes@0,-23.6,0,.7 jes=0 jes=give me@.5,-22.6,190,.7 me=0 me=kneel and@-.7,-22.4,170,.7 and=kneel joh@0,-25,0,.7 cam:3.08,1.66,-24.91,0.48,1.3,-22.72,2.82,1.66,-24.69,0.48,1.29,-22.73 ~waves:0:.3:8 ~harp:0:.6:8
@1:34 joh=raise cam:3.08,1.66,-24.92,0.47,1.3,-22.73,2.82,1.66,-24.7,0.48,1.3,-22.73 ~harp:0:.5
@1:35 -bt to:phil,0,2 h10 &jes,0,8,180 jes=0 &me,-1,8.6,180 me=0 &and,1,9,180 and=0 &joh,-.4,10,180 joh=0 jes>0,2 me>-1,2.6 and>1,3 joh>-.4,4 cam:-4,2.4,-1.6,0,1.5,6,-4,2.4,-3.4,0,1.5,2 ~river:0:.6:9 ~steps:0:.5:6 ~birds:0:.4:9`,
  who:`# area=phil at=0,3 clear=10 h=10
& jes 0 -1 0; me 1 1 -140; joh -1.2 .8 140; and 0 2 180
@1:37 joh=give c:joh ~birds:0:.4
@1:38 joh=0 and=give cam:-2,1.8,-1.6,0,1.3,1.6,-1.7,1.7,-1.2,0,1.35,1.6 ~river:0:.3
@1:40 and=0 me=look cam:2.6,1.8,-1.4,.6,1.3,.8,2.2,1.7,-1,.8,1.35,.9 ~harp:0:.5:9`,
  rock:`# area=phil at=0,3 clear=10 h=10
& jes 0 -1 0; me .8 .7 -150; joh -1.2 .8 140; and 0 2 180
@1:42 jes^me jes=give c:jes ~harp:0:.5
@1:43 jes=0 jes=raise cam:-2.8,1.6,3,.2,1.7,-1,-3,1.5,3.4,.2,2.2,-3 ~holy:0:.4 ~harp:0:.5
@1:44 jes=0 me=slump joh=look cam:3.4,2.2,3.6,0,1.2,0,3.8,2.5,4.4,0,1.2,0 ~wind:0:.5:9 ~harp:0:.4`,
  i_peter1:`# at=0,0 clear=0 h=13 title
& jes 0 -1.2 0; me 1.4 .4 -130 sitg; joh -1.4 .4 130 sitg; jam -2.6 1.4 130 sitg; and 2.6 1.4 -130 sitg; man*7 0 2.8 1.8 180 sitg
@2:0 cam:-4,2.4,4.6,0,1,-.4,-3.4,2.1,3.8,0,1.1,-.6 ~harp:0:.6:9`,
  wash:`# area=up at=0,0 clear=0 h=13
& jes .6 .1 60; me 1.4 .4 -120 sitg; joh -1.4 .4 110 sitg; jam -2.6 1.4 120 sitg; and 2.6 1.4 -130 sitg; man*7 0 2.8 1.8 180 sitg
: linen=ln .2 .6 .4; basin=bs 1.05 1 1
@2:1 jes=kneel cam:-2,1.7,2.4,.8,.7,.3,-1.6,1.5,1.9,.8,.7,.3 ~pour:.2:.7 ~drip:1.4:.5
@2:2 me^jes cam:-.6,1.4,1.4,1.4,.9,.4,-.3,1.35,1.2,1.4,.95,.4
@2:3 jes^me cam:2.8,1.5,1.6,1,.9,.2,2.4,1.4,1.3,1,.9,.2 ~harp:0:.4
@2:4 cam:2.6,1.4,1.5,1.4,.9,.4,2.3,1.35,1.3,1.4,.95,.4 ~harp:0:.4
@2:5 me=pray cam:-1.4,1.5,2,1,.8,.3,-1.1,1.4,1.7,1,.85,.3
@2:6 -ln -bs jes=0 jes@0,-1.2,0 jes=give me=0 me=sitg c:jes ~harp:0:.5`,
  warn:`# area=up at=0,0 clear=0 h=13
& jes -.5 -.6 60; me .6 -.2 -100; joh -2.6 .8 120; jam 2.8 .8 -130; and -1.6 2 160; man*6 .6 2.8 1.8 180
@2:10 jes=look c:jes ~harp:0:.3
@2:11 me=point c:me
@2:12 me=0 mans=raise joh=raise jam=raise cam:-3,2,-2.8,.3,1.3,1.4,-2.6,1.9,-2.4,.3,1.3,1.4 ~murmur:0:.6:5`,
  sword:`# area=geth at=0,-2 clear=10 h=18.8
& jes 0 6 180; me 1.4 7 180; joh -1.4 7 180; jam 0 7.8 180
@2:13 jes>0,2 me>1.4,3 joh>-1.4,3 jam>0,4 cam:-3.4,2,.4,0,1.3,5,-3.4,1.9,-1,0,1.3,2.4 ~steps:0:.5:5 ~crickets:0:.5:9 ~wind:0:.3:9
@2:14 jes=0 jes^me me^jes c:jes ~crickets:0:.4
@2:15 jes@0,-2.4,180 jes=kneel me=slump joh=lie jam=lie me@1.2,2.4,-160 fx:glow,0,6,-5,7,.35 cam:3.4,1.8,5.6,.2,.7,1.6,3,1.9,4.8,.1,.8,0 ~crickets:0:.5:9 ~sleep:.4:.5
@2:16 fx:none me=0 me=sitg me@1.2,2.4,-150,0 jes=0 jes@.4,1.2,30 jes=look cam:-1.4,1.7,3.4,.9,1,1.8,-1.1,1.6,3,.9,1.05,1.8 ~crickets:0:.4
@2:17 jes=give c:jes ~harp:0:.4
@2:18 me=0 joh=0 jam=0 jes=0 jes^180 jes=point cam:2.6,1.8,4,.4,1.3,1,2.2,1.7,3.4,.4,1.3,0 ~march:.4:.4:6
@2:19 &jud,0,-10,0 &mal,1.2,-10.4,0 &guard*8,0,-12,2.6,0 +torch=t1,-2,-6,1 +torch=t2,2.4,-6,1 jes=0 jes@0,1,180 jud>0,-.2 mal>1.2,-1 guards>0,-5 cam:3,2.2,5,0,1.3,-1,2.6,2.1,4.4,0,1.3,-1 ~march:0:.7:6 ~clash:1:.4
@2:20 -jud +sword=sw,1.5,.6,.8,40,1.2 me@1.5,.9,180 me=throw mal=cover mal@1.4,-.6,0 shake cam:-1.4,1.7,1.8,1.3,1.3,.2,-1.1,1.6,1.4,1.3,1.3,.2 ~sword:.2:.9 ~shout:.6:.5
@2:21 -sw me=0 me^jes jes^me jes=point c:jes
@2:22 me=look jes=0 jes@.8,.2,150 jes=give mal@1.3,-.7,-30 mal=kneel fx:glow,1.3,1.2,-.7,2,.5 cam:-1.2,1.6,-2,1.1,1,-.3,-.9,1.5,-1.6,1.1,1,-.3 ~holy:.2:.6 ~harp:0:.4
@2:23 fx:none -mal jes=0 jes@0,-.6,180 jes=bound jes>0,-4.6 guards>0,-8 me>8,9 joh>-8,9 jam>2,13 cam:3.6,2.4,2.4,0,1.2,-2.5,4,2.8,3,0,1.2,-4.5 ~run:0:.6:3 ~march:.6:.5 ~wind:0:.5`,
  coals:`# area=yard at=0,2 clear=9 h=18.8
& jes 0 -4 180 bound; guard*6 0 -4.6 1.8 180; me 0 9 180; joh -1.2 5 180; maid -2.4 4 90
@2:24 jes>0,-8 guards>0,-8.6 me>0,6 cam:-3.4,2.2,9.6,0,1.2,2,-3,2.1,9,0,1.2,1 ~march:0:.5 ~wind:0:.4:8
@2:25 -jes -guards me@.6,5,180 me=0 joh=talk joh^maid maid=look cam:3,1.9,1.4,-1,1.2,4.6,2.6,1.8,2,-1,1.2,4.6 ~murmur:0:.3 ~door:2:.4
@2:26 -joh -maid me@1,.2,-140 me=sitg &man5,-1.4,-1.4,60,sitg &man6=q2,-1.6,.4,100,sitg &man4=q3,1.4,-2.2,-30,sitg &guard2,0,-4.2,0 cam:-3.4,1.9,3,0,.9,-1.2,-2.8,1.7,2.4,.1,.9,-1.2 ~fire:0:.8:8 ~murmur:0:.4:8`,
  deny:`# area=yard at=0,2 clear=9 h=18.8
& me .8 .4 -160; maid 2 1.4 -140; kin -1 .4 100; man5 -1.6 -1.2 60 sitg; guard2 0 -4.2 0
@2:29 maid=point kin=point me^kin me=pushd cam:-2.6,1.9,3,0,1.2,.2,-2.2,1.8,2.5,.1,1.2,.2 ~murmur:0:.5:8 ~fire:0:.5:8`,
  cock:`# area=yard at=0,2 clear=9 h=18.9
& me .8 .4 -160; kin -.6 .6 110; man5 -1.6 -1.2 60 sitg; jes 0 -6.4 180 bound; guard2 -1 -6.4 0; guard3 1 -6.4 0
: hen=co -6 2 1.3 60 2.8
@2:32 -co me=look cam:-2.2,1.6,3,.6,1.4,.4,-1.8,1.5,2.4,.7,1.5,.4 ~rooster:.4:1
@2:33 jes=0 jes=held jes^me fx:glow,0,3,-7.4,3,.4 me^jes cam:.5,1.7,-3.4,0,1.5,-6.4,.3,1.65,-4.2,0,1.55,-6.4 ~heart:.2:.7 ~harp:0:.4:8
- t2.6 me=cover c:me ~heart:0:.6
@2:34 -jes -guard2 -guard3 -kin -man5 fx:none to:mark,8,8 h18.8 &me,0,0,60 me=0 me=slump me=kneel/.3 cam:2.6,1.5,2.4,0,1,0,2.2,1.3,1.9,0,.9,0 ~wind:0:.5:6
@2:35 me=0 me=kneel c:me
@2:36 -me to:gol,0,4 h15.4 fx:clouds,14,1 fx:dark,.15 &mag,-1.4,0,180,cover &joh,1.3,.2,180,slump cam:-1,1.7,6,0,2.6,-8,-.8,1.8,5,0,3,-10 ~wind:0:.8:8
- t3.6 -mag -joh fx:none to:gar,0,-3 h18.4 +linen=ln,0,-1.4,1.4 &man4,-.8,0,170,bow cam:-3.4,2,4.4,0,1.2,-2,-3,1.9,3.8,0,1.2,-3 ~stone:.4:.8`,
  tomb:`# area=gar at=0,0 clear=9 h=6.6
& mag 1 6 0; me 0 8 200; joh -1.2 7.6 170
@2:37 mag=point cam:3,2,3.6,.2,1.2,7,2.6,1.9,4,.2,1.2,7 ~birds:0:.4:8 ~heart:0:.5
@2:38 -mag joh>-.5,-4.4 me>.8,-1.6 >> cam:-4,2.2,-5,0,1.2,3,-4,2.2,-6,0,1.2,-3 ~run:0:.7:4 ~birds:0:.3
@2:39 me@.3,-4.6,180 me=look joh@-1,-3.6,170 joh=look +linen=ln,0,-6.2,1.2 fx:glow,0,1.4,-7,2.6,.5 cam:1.9,1.7,-2.4,0,.9,-6.2,1.5,1.6,-3,0,.8,-6.2 ~harp:0:.5:8 ~cloth:.4:.4
@2:40 fx:none me=0 me^0 me>1.6,3 joh=raise cam:-2.4,1.8,2.6,.6,1.3,-2,-2.6,1.9,4.4,1.2,1.3,1 ~birds:0:.4:7 ~steps:0:.4:4
@2:41 -me -joh -ln to:up,0,0 h13 &man*9,0,1.6,2.2,180,raise &woman*3,-3,.4,1,120,clap cam:-3,2,-3,0,1.2,1.4,-2.6,1.9,-2.6,0,1.2,1.4 ~cheer:0:.5 ~harp:.2:.5:8`,
  dawn:`# area=lake at=0,0 clear=0 h=19 hide=boat
& me 0 -5 150; joh -1.4 -5.4 130; and 1.4 -5.4 -150
@2:42 me=point c:me ~waves:0:.5
@2:43 h5.6 fx:flat,-.6 +boat=bt,0,-24,1.1 me@.5,-23.6,180,.65 me=0 me=pull joh@-.6,-24.4,180,.65 joh=slump -and cam:-5,3,-16,0,1.2,-24,-4.4,2.8,-17,0,1.2,-24 ~waves:0:.7:9 ~oar:.6:.4
@2:44 h6.6 &jes,0,-12.6,180,point me=0 me=throw +net=n1,1.8,-24.6,1.2,0,.1 +fishes=f1,1.9,-24.6,1.8,0,.12 cam:-2.4,2,-10.6,0,1.3,-14,-2,2.2,-10,0,1.3,-18 ~waves:0:.6:9 ~splash:3:.8 ~birds:0:.5
@2:45 joh=0 joh^0 joh=point cam:1.8,2.4,-20.4,-.4,1.6,-24.2,1.5,2.3,-20.8,-.4,1.65,-24.2 ~harp:0:.4
@2:46 me=0 me@.4,-20.8,0,-.55 me>.2,-16 >> cam:3,1.8,-14.6,.3,.8,-20,2.6,1.7,-14,.2,.8,-17 ~splash:.1:1 ~splash:1.4:.6 ~waves:0:.6
@2:47 -bt -n1 -f1 to:lake,0,-6 &jes,0,-.8,0 jes=0 jes=sitg &me,1.4,.2,-90 me=0 &joh,-1.4,.3,90 joh=0 &and,.6,1.6,190 &jam,-.7,1.6,170 +bigfire=fr,0,.4,.35 +fishes=fs,.6,.5,.8,0,.08 +breads=br,-.6,.5,.8 cam:-3,1.9,3.8,0,.9,.2,-2.5,1.8,3.1,0,.9,.2 ~fire:0:.7:8 ~waves:0:.4:9
@2:48 jes=give c:jes ~fire:0:.4`,
  love:`# area=lake at=0,-7 clear=10 h=7.4
& jes -.7 0 80; me .8 .1 -90; joh -3 2 130 sitg; and 3 2.4 -130 sitg; jam 1.6 3.2 -170 sitg
: bigfire=fr 0 2.4 .35; breads=br .8 2.6 .8
@2:50 me=slump cam:2.2,1.6,-1.4,.6,1.2,.1,1.8,1.55,-1,.6,1.25,.1 ~waves:0:.4:8 ~harp:0:.4
@2:52 jes=give c:jes ~waves:0:.3
@2:53 jes=0 cam:-2.6,1.7,2.6,0,1.3,0,-2.2,1.6,2.1,0,1.35,0 ~harp:0:.4
@2:54 me=0 me=cover c:me ~waves:0:.4
@2:55 me=0 me=pray c:me ~harp:0:.4
@2:56 jes=give c:jes ~harp:0:.4
@2:57 jes=0 me=0 jes^180 jes>-3,-3 me>-1.6,-2 cam:3,1.9,3,0,1.3,0,3.2,2,3.4,-1,1.3,-2 ~waves:0:.5 ~harp:0:.7`,
  i_peter2:`# at=0,0 clear=0 h=9 title
& jes 0 -1.4 0
@3:0 to:phil,0,8 &jes,0,-1.4,0 jes=give &me,.8,1.2,190 &joh,-.8,1.2,170 &man*8,0,2.8,2,180 cam:-4,2.4,6,0,1.4,0,-3.4,2.2,5,0,1.5,-1 ~wind:0:.4:9 ~harp:0:.6:9
@3:1 jes=0 jes=raise jes@0,-1.4,0,5/.45 fx:glow,0,6,-4,11,.9 me=raise mans=look joh=raise cam:-0.92,1.56,-1.87,0.78,1.2,1.07,-0.75,1.56,-1.57,0.78,1.2,1.08 ~holy:0:.8:9 ~wind:0:.4`,
  fire:`# area=up at=0,0 clear=0 h=13
& me 0 0 0 pray; joh -1.2 .6 30 pray; jam 1.2 .6 -30 pray; man*8 0 2.6 2 180 pray; woman*4 -3.2 .4 1.2 110 pray
@3:2 cam:-3.6,2.2,-3.4,0,1.1,1,-3,2,-2.8,0,1.1,1 ~harp:0:.4:7
@3:3 shake fx:dust,3,2,0,1 me=0 me=look mans=0 mans=look joh=0 jam=0 cam:3,2,-3,0,1.6,.6,2.6,1.9,-2.6,0,2,.6 ~wind:0:1:7 ~storm:.2:.5
@3:4 fx:none fx:glow,0,3,.6,4,.7 +lampsmall=t0,0,0,.6,0,1.95 +lampsmall=t1,-1.2,.6,.6,0,1.95 +lampsmall=t2,1.2,.6,.6,0,1.95 me=0 joh=0 jam=0 me=raise ~fire:0:.7:8 ~holy:.2:.7:8 c:me
@3:5 mans=0 mans=raise womans=0 womans=raise joh=raise jam=raise cam:3.2,2,-2.6,0,1.4,1,2.8,1.9,-2.2,0,1.4,1 ~cheer:.2:.5 ~murmur:0:.6:8 ~holy:0:.4
@3:6 -t0 -t1 -t2 -me -joh -jam -mans -womans fx:none to:jer,0,8 h9 &man*18,0,5,4.4,180 &woman*8,-5,3,2.4,150 mans>0,2 womans>-3,1 cam:-5,3,-5,0,1.2,3,-4.4,2.8,-4.4,0,1.2,2 ~murmur:0:.8:9 ~steps:0:.6:5`,
  preach:`# area=jer at=0,8 clear=12 h=9
& me 0 -3 0; joh -1.4 -3.4 0; jam 1.4 -3.4 0; and 2.6 -3.8 0; par 1.6 .6 180; egy -1.4 .6 180; man*18 0 4 4 180; woman*8 -5 3 2.4 160
@3:8 egy=raise c:egy ~murmur:0:.4
@3:9 egy=0 mans=point cam:4.6,2.2,-2,0,1.2,3,4,2.1,-1.4,0,1.2,3 ~laugh:.2:.6 ~murmur:0:.5
@3:10 mans=0 me=raise cam:-2.4,1.8,1,0,1.45,-3,-1.8,1.7,0,0,1.5,-3
@3:11 me=0 me=give cam:-5,3,-6,0,1.2,1,-4.4,2.8,-6.4,0,1.2,1 ~harp:0:.4:9
@3:12 me=0 me=point c:me ~harp:0:.4`,
  three:`# area=jer at=0,8 clear=12 h=10
& me -.6 -3 0; par .9 -2 180; man*10 0 2 3 180; joh -2 -3.4 0
@3:16 -me -par -mans -joh to:riv,0,0 &me,.6,-1,-90,give me@.6,-1,-90,-.55 &man5,-.4,-1,90,bow man5@-.4,-1,90,-.55 &joh,4,-1.4,-90,give joh@4,-1.4,-90,-.55 &man4,3.2,-1.4,90,pray man4@3.2,-1.4,90,-.55 &man*16,0,4.6,4,180 &woman*8,-5,4,2.2,160 cam:-4,2.4,-6,.6,.9,1,-3.4,2.2,-5.4,.8,1,1 ~splash:.4:.7 ~river:0:.6:8 ~cheer:1:.4
@3:17 -me -man5 -joh -man4 -mans -womans to:up,0,0 h13 &me,0,-.6,0,give &man*8,0,2,2.2,180,sitg &woman*5,-3.4,.8,1.4,110,sitg &kid2,1.6,.4,-130,sitg +breads=bb,0,.5,1 cam:-3.4,2.1,-3,0,.9,1.2,-2.8,1.9,-2.4,0,.9,1.2 ~eat:.4:.4 ~laugh:.6:.3 ~harp:0:.6:8
@3:18 -me -mans -womans -kid2 -bb to:jer,0,0 h15 &me,.6,14,180 &joh,-.6,14,180 me>.6,4 joh>-.6,4 cam:-3,2,4,0,1.4,10,-3,2,1,0,1.4,5 ~steps:0:.6:6 ~murmur:0:.3:6
@3:19 me@.6,3,180 joh@-.6,3,180 &lame,2.8,-3,-40,sitg +mat=mt,2.8,-3,1 +bowl=bk,2.3,-2.5,1 cam:-.4,1.7,.6,2.8,.8,-3,0,1.6,0,2.8,.8,-3 ~murmur:0:.4:8 ~harp:0:.3`,
  gate:`# area=jer at=2,-2 clear=9 h=15
& me -.5 0 100; joh -1.6 .4 100; lame .8 -.4 -80 sitg; man*7 1 4 2.6 190; woman*4 -4 3 1.4 140
: mat=mt .8 -.4 1
@3:25 me=pull fx:glow,.6,1.2,-.4,2.4,.5 cam:-1.8,1.7,2.6,.2,.9,-.2,-1.4,1.6,2.1,.2,1,-.2 ~holy:.2:.7:6
- t3.6 fx:none me=0 lame=0 lame=dance lame>2,2 joh=clap mans=raise womans=clap cam:-3.4,2,-3,.8,1.1,1,-3.2,2,-3.4,1.2,1.1,1.4 ~cheer:.2:.9 ~run:.2:.4 ~harp:0:.6
@3:26 lame@.8,.4,-90 me=0 me=give me^mans c:me ~murmur:0:.4`,
  sheet:`# area=jop at=0,-4 clear=0 h=12
& me 0 0 180
@3:27 me@6.4,8,180 me>6.4,5 cam:-6,3.4,14,0,2,0,-5,3,12.6,0,2,0 ~waves:0:.7:8 ~birds:0:.5:8
@3:28 -me to:corn,0,-1 h13 &cor,0,0,180,kneel &woman3,-2,1.6,180,kneel &kid2,-1.2,2,180,kneel &man4,1.8,1.8,180,kneel cam:-3,2,-3.4,0,1,.6,-2.5,1.8,-2.8,0,1,.6 ~harp:0:.5:9
@3:29 &angel,0,-3,0,give cor=0 cor=look fx:glow,0,2.4,-3.8,5,.8 cam:2.6,1.9,2.6,0,1.4,-1.6,2.2,1.8,2.1,0,1.45,-1.8 ~holy:0:.8:8
@3:30 -cor -woman3 -kid2 -man4 -angel fx:none to:jop,0,-4 h12 &me,0,0,180,kneel me@0,0,180,3.62 me@0,0,180,.12/.1 cam:-1.95,4.62,-2.92,0,4.25,-0.14,-1.76,4.61,-2.64,0,4.25,-0.12 ~waves:0:.5:8 ~birds:0:.4
@3:31 me=0 me=look +bigsheet=sh,0,-6,1.2,0,10 +sheep=a1,-.9,-6,.8,60,10.1 +goat=a2,.8,-6.3,.8,-60,10.1 +hen=a3,0,-5.6,1.6,0,10.1 sh>0,-6,4.6 a1>-.9,-6,4.7 a2>.8,-6.3,4.7 a3>0,-5.6,4.65 fx:glow,0,10,-9,10,.6 cam:3.4,7.6,3.6,0,7,-4,2.8,7.7,2.8,0,5.3,-5 ~holy:0:.7:9 ~wings:.6:.4 ~sheep:2:.4
@3:32 cam:-1.6,5,2.4,0,5.4,-4,-1.4,4.9,2,0,5.5,-5 ~harp:0:.4
@3:33 me=0 me=held cam:1.2,5.6,-2.2,0,5,0,1,5.5,-1.8,0,5.05,0
@3:34 me=look cam:-2.4,5.4,3,0,5.2,-3,-2,5.3,2.6,0,5.4,-4 ~harp:0:.5
@3:35 sh>0,-6,14 a1>-.9,-6,14.1 a2>.8,-6.3,14.1 a3>0,-5.6,14.1 cam:3,5.2,4,0,6,-4,3.2,5,4.4,0,9,-5 ~holy:0:.7 ~wind:.2:.4
@3:36 -sh -a1 -a2 -a3 fx:none me=0 &ser,1,14,180 &man5,-.4,14.4,180 &guard2,.4,15.2,180 ser>1,8 man5>-.4,8.4 guard2>.4,9.2 cam:-5,3,12,0,1.8,4,-4.6,2.8,11.4,0,1.8,4 ~steps:0:.5:4 ~knock:3:.8
@3:37 me@0,2,0,.12 me=look cam:1.6,5.6,4.6,0,5,2,1.3,5.5,4.2,0,5.05,2 ~harp:0:.4`,
  corn:`# area=jop at=0,3 clear=9 h=16
& me -.7 0 90; ser .8 0 -90; man5 1.8 .8 -110; guard2 1.6 -1 -80
@3:40 me=look c:me ~harp:0:.4 ~waves:0:.3
@3:41 me=0 me@0,3,60 ser@1,3,60 man5@-1,3.4,60 guard2@.4,4.4,60 h8 me>7,7 ser>8,7 man5>6,7.4 guard2>7.4,8.4 cam:4,2.4,12,1,1.3,4,6,2.4,13,6,1.3,7 ~steps:0:.6:6 ~waves:0:.4:8
@3:42 -me -ser -man5 -guard2 to:corn,0,0 h13 &cor,.4,-1,0,look &man*6,-2.6,-1.6,1.8,20 &woman*5,3,-1.4,1.4,-20 &kid3,1.4,-.4,-10 &me,-.2,5.4,180 me>0,2.6 cam:3,2,5.4,0,1.2,-1,2.6,1.9,4.8,0,1.2,-1 ~steps:0:.4:3 ~murmur:0:.4:7
@3:43 me@-.1,1.2,180 cor=0 cor@.1,-.1,0 cor=bow cam:-2.6,1.7,2,0,.9,.4,-2.2,1.6,1.6,0,.9,.4 ~cloth:.2:.5
@3:44 cor=0 me=give c:me ~harp:0:.4
@3:45 me=0 me=talk mans^me womans^me cam:-3.4,2.2,4,0,1.2,-.6,-2.8,2,3.4,0,1.2,-.8 ~harp:0:.4:9`,
  spirit:`# area=corn at=0,0 clear=0 h=13
& me 0 1.4 180 give; cor .2 -.6 0; man*6 -2.6 -1.6 1.8 30; woman*5 3 -1.4 1.4 -30; kid3 1.4 -.4 -10; disc 1.6 2.4 190; disc=d2 -1.6 2.4 170
@3:48 cam:-2.2,1.8,-1.2,0,1.4,1.4,-1.8,1.7,-.7,0,1.45,1.4 ~harp:0:.4:9
@3:49 me=0 fx:glow,0,4,-2,7,.9 cor=raise mans=raise womans=raise disc=cover d2=look cam:2.8,2,4.6,0,1.3,-1,2.4,1.9,4,0,1.4,-1.2 ~holy:0:.9:9 ~cheer:1:.4
@3:50 me=raise me^disc c:me ~harp:0:.4
@3:51 -disc -d2 -kid3 fx:none to:riv,0,0 h10 &me,.6,-1,-90 me@.6,-1,-90,-.55 me=0 me=give &cor,-.4,-1,90 cor@-.4,-1,90,-.55 cor=0 cor=bow &man*6,0,4,1.8,180 &woman*5,-4,3.6,1.4,160 cam:-3,2,-5,.2,1,0,-2.5,1.8,-4.4,.2,1,0 ~splash:.4:.7 ~river:0:.6 ~harp:0:.4
@3:52 -me -cor -mans -womans to:jer,0,8 h17.6 &guard*8,0,8,2.4,180 &man4,0,9,180,bound guards>0,0 man4>0,1 &woman2,-3,2,90,cover &man6,-3.6,1,90,slump cam:-3.4,2,-4,0,1.3,4,-3,1.9,-4,0,1.3,1 ~march:0:.7:7 ~wind:0:.5`,
  angel:`# area=pris at=0,-1 clear=0 h=13
& me 0 0 90 lie; guard2 -1.7 .2 60 sitg; guard3 1.7 .2 -60 sitg
: chains=c1 -.8 .2 1.2 0 .1; chains=c2 .8 .2 1.2 0 .1
@3:53 to:mark,0,2 h18.8 &woman*4,-1.6,1,1.2,180,kneel &man*5,1.4,1.2,1.4,180,kneel &rho,0,2.4,180,kneel fx:glow,0,3,-2,5,.3 cam:-2.94,1.03,-0.2,-1.43,0.75,1.96,-2.78,1.03,0.02,-1.43,0.75,1.96 ~murmur:0:.3:8 ~harp:0:.5:9
@3:54 -womans -mans -rho fx:none to:pris,0,-1 h13 &me,0,0,90,lie me@0,0,90,.14 &guard2,-1.7,.2,60,sitg &guard3,1.7,.2,-60,sitg +chains=c1,-.8,.4,1.2,0,.1 +chains=c2,.8,.4,1.2,0,.1 cam:-2,1.9,2.8,0,.4,0,-1.7,1.7,2.4,0,.4,0 ~sleep:.2:.6 ~chain:.8:.4 ~drip:.4:.4:6
@3:55 &angel,0,-1.4,0,look fx:glow,0,2.2,-2,4,1 guard2=slump guard3=slump angel=0/.25 angel=pushd/.3 cam:1.9,1.7,2.4,0,.9,-.6,1.6,1.6,2,0,.95,-.8 ~holy:0:.9:9
@3:56 me=0 me=sitg me@0,0,160,0 angel=0 angel=raise c:angel ~holy:0:.4
@3:57 c1>-.8,.4,.02 c2>.8,.4,.02 me=held cam:-1.6,1.3,1.6,0,.7,0,-1.3,1.2,1.3,0,.7,0 ~chain:.1:1 ~clash:.4:.3
@3:58 me=0 angel=0 angel=give cam:2,1.7,1.8,0,1.3,-.8,1.7,1.6,1.4,0,1.35,-.8 ~cloth:.4:.6
@3:59 c:me ~harp:0:.5
@3:60 -guard2 -guard3 -c1 -c2 to:jer,0,-2 h18.8 +gates=gt,0,-4,1.1 &angel,0,-9,0 &me,.7,-10,0 &guard2,-2.6,-5,20,slump &guard3,2.6,-5,-20,slump angel>0,2 me>.7,1 gt>3.4,-4/.8 fx:glow,0,3,-6,5,.7 cam:-2.6,2,5,0,1.3,-4,-2.8,2,6.4,0,1.3,1 ~gate:.4:.9 ~steps:0:.4:6 ~holy:0:.4:7 -angel/.85 fx:none/.85
@3:61 -guard2 -guard3 -gt me=0 me=raise h18.6 c:me ~wind:0:.4 ~harp:0:.5`,
  rhoda:`# area=mark at=0,1 clear=0 h=18.8 hide=gates
& me 0 1 180; rho 0 -3.4 0
: gates=gt 0 -2 1
@3:62 me@0,7,180 me=0 me>0,.6 cam:3,2.2,6,0,1.4,2,2.6,2.1,5,0,1.4,0 ~steps:0:.5:4 ~crickets:0:.4:8
@3:63 me@0,-.9,180 me=pushd rho@0,-6,0 rho>0,-3 cam:3.4,3.8,-3.6,0,1,-2,3,3.4,-3.8,0,1,-2.4 ~knock:.2:1 ~run:1:.3
@3:64 rho=raise cam:1.5,1.4,-4.6,0,1,-3,1.2,1.3,-4.4,0,1,-3 ~harp:0:.4
@3:65 rho=0 rho>0,-6 >> cam:3,3.6,-3.4,0,1,-3,3,3.4,-3.6,0,1,-3.6 ~run:0:.6:2 ~kidlaugh:.2:.5
@3:66 -me -gt to:up,0,0 h13 &man*6,0,1.4,2,180 &woman*4,-2.6,.4,1.2,120 &rho,0,-.8,0 rho=0 rho=point cam:-3,1.9,-2.6,0,1.1,.4,-2.5,1.8,-2,0,1.1,.4 ~murmur:0:.7:7
@3:67 -mans -womans to:mark,0,1 h18.8 +gates=g1,-1.6,-2.4,1,80 &me,0,-.4,180 me=wave &man*4,0,-4.4,1.4,0,raise &mom,.7,-2.8,-10,cover &rho,-.6,-2.6,10 rho=0 rho=clap fx:glow,0,3,-4,4,.5 cam:2,1.9,2,0,1.2,-2,1.7,1.8,1.6,0,1.25,-2 ~gate:.1:.6 ~cheer:.6:.5
@3:68 me=0 me=held c:me ~crickets:0:.3
@3:69 -rho -mom -mans -g1 fx:none to:jer,0,8 h8 &me,0,-3,0 me=0 me=give &joh,-1.4,-3.4,0 &man*16,0,4,4,180 &woman*8,-5,3,2.2,160 &kid2,2.6,1,-160 fx:glow,0,8,-14,14,.6 cam:-4,2.4,3,0,1.4,-3,-6,4.4,7,0,1.6,-3 ~cheer:0:.5 ~harp:0:.8:8`
 },
 Q:[[['예수님은 시몬에게 무엇을 낚는 어부가 되게 하겠다고 하셨나요?','사람','큰 물고기','조개'],['베드로는 예수님을 누구라고 고백했나요?','그리스도시요 살아 계신 하나님의 아들','세례 요한','엘리야']],
  [['베드로는 닭이 울기 전에 몇 번 예수님을 모른다고 했나요?','세 번','한 번','열 번'],['부활하신 예수님이 베드로에게 맡기신 일은 무엇인가요?','내 양을 먹이라','배를 고치라','성을 쌓으라']],
  [['오순절에 제자들에게 임하신 분은 누구신가요?','성령','로마 황제','모세'],['옥에 갇힌 베드로를 이끌어 낸 이는 누구인가요?','주의 천사','헤롯','간수']]]
}
