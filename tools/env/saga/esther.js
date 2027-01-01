{ /*CH*/{n:'에스더',sub:'모르드개의 사촌 동생 · 왕후',title:'왕후가 되다',place:'바사 수산',look:{tunic:0x8a5a7a,sash:0xd0a040,cover:0xf0dcc0,hair:0x140e0a,skin:0xddb088},
  intro:['바사의 도성, 수산.','나는 하닷사.\n사람들은 에스더라고 부른다.','부모를 여읜 나를\n사촌 모르드개가 딸처럼 길러 주었다.','오늘 거리마다\n왕의 조서가 붙었다.'],
  pray:['"네가 왕후의 자리를 얻은 것이 이 때를 위함이 아닌지 누가 알겠느냐." — 에스더 4장에서','"죽으면 죽으리이다." — 에스더 4장에서','"슬픔이 변하여 기쁨이 되고." — 에스더 9장에서']}/**/:0,tall:.93,
 cl:{linen:[0x8f5f86,1,0xd9ae4c],cover:0xf2e2c8,sash:0xc99a3a},
 P:{mor:['모르드개','m 5a6a8a - b m3a3a4a s','네 소식을 날마다 살피마.'],sus:['수산 사람','m b0703a 3a5a7a b','요즘 성 안이 어수선하오.'],heg:['헤개','m 3a6a6a e8dcc0 m2a4a5a','에스더 님, 이쪽입니다.'],maid:['시녀','w 9a7a8a e8dcc0','왕후님, 곁에 있겠습니다.'],kahas:['아하수에로 왕','m 7a2a4a - b c m3a1a4a a d9b04a','무엇이 소원이오?'],ham:['하만','m 2f2a3a - b m6a1f2a a c9a03a','내게 절하라!'],hat:['하닥','m 5a7a5a d8c8a8','왕후님, 말씀을 전하겠습니다.'],zer:['세레스','w 6a2a5a c8a04a','좋은 생각이 있어요.'],ser:['시종','m 6a6a8a 3a3a5a','궁중 일기를 읽겠습니다.'],harb:['하르보나','m 7a6a3a e8dcc0 b','왕이여, 아뢸 말씀이 있습니다.'],pers:['바사 신하','m 3a5a8a 8a6a2a b m2a3a5a a c9a03a','……']},
 guard:{tunic:0x3a4a8a,cover:0xc9a03a,sash:0xe8c878},
 A:{
  sus:{n:'수산 성',k:'city',r:46,sp:[0,20],set:'palace 0 -24; pillar -8 -12 5.4; pillar 8 -12 5.4; pillar -3.6 -12 5.4; pillar 3.6 -12 5.4; house -17 2 7 6 4 1 1; house 18 0 7 6 4 3 1; house -18 15 6 5 3.4 1 1; house 18 14 6 5 3.4 3; fountain -7 5; lamp -6 -9; lamp 6 -9; well 9 9 1; wall -34 -32 34 -32 5; signboard 5 3 1.2 0 ?#2',pc:'palms stall cart palms columns',shop:[-10,20],bed:[13,16],pop:'hen 4 10 14 3; bird 7 0 0 9; camel 3 24 10 4',crowd:[[-7,1],[8,1],[-4,13],[6,13],[13,8],[0,8]],
   npc:[['sus',-3,6,null,{c:'#1,!told'}],['mor',3,8,null,{c:'#1,!gone'}],['mor',4,-7,null,{id:'mor2',c:'#1,@gone'}],['sus',-2,8,null,{id:'sus2',c:'#2'}],['mor',2.4,-3,null,{id:'mor3',c:'#2,@news',act:'slump'}],['mor',3,2,null,{id:'mor4',c:'#3,@saved'}]]},
  har:{n:'후궁 뜰',k:'green',r:36,sp:[0,14],set:'fountain 0 -4; pillar -7 -8 4.4; pillar 7 -8 4.4; pillar -7 4 4.4; pillar 7 4 4.4; house 0 -18 14 8 4.6 0 1; wall -20 -24 20 -24 5; wall -20 -24 -20 14 5; wall 20 -24 20 14 5; bush -4 -9; bush 4 -9; bush 11 2; bush -11 1; bigjar 10 -6 1; bigjar -10 -7 1; lamp -4 6; lamp 4 6; longtable 13 -2 .8',pc:'palms palms',shop:[-13,8],bed:[13,8],pop:'bird 8 0 0 8',crowd:[],
   npc:[['heg',2.4,2,null,{c:'#1'}],['maid',-3,3],['hat',3,1,null,{c:'#2'}]]},
  thr:{n:'왕궁 어전',k:'city',like:'hall',wall:'glaze',room:[22,26,8],rr:10,sp:[0,9],set:'throne 0 -9 1.4; pillar -6 -5 7.9; pillar 6 -5 7.9; pillar -6 2 7.9; pillar 6 2 7.9; torch -4 -9 1; torch 4 -9 1; lampstand -8 -9 1.4; lampstand 8 -9 1.4',npc:[['kahas',0,-6.4,null,{c:'#3,!ruled'}]]},
  ban:{n:'에스더의 잔치 자리',k:'city',like:'hall',wall:'glaze',room:[18,18,6.6],rr:8,sp:[0,6],set:'banquet 0 -3 1; lampstand -5 -6 1.2; lampstand 5 -6 1.2; bigjar -7 -7 1; bigjar 7 -7 1; torch -3 -7.6 1; torch 3 -7.6 1',npc:[['kahas',-1.6,-1,null,{id:'kahas2',c:'#3'}]]},
  hous:{n:'하만의 집',k:'town',r:34,sp:[0,14],set:'house 0 -10 12 8 4.4 0 1; pillar -4 -4 4; pillar 4 -4 4; house 14 -4 6 5 3 3; house -14 -4 6 5 3 1; fire 5 3; banquet -5 3 .7',pc:'palms stall palms',npc:[]}
 },
 C:[
  {n:'왕후가 되다',a:'sus',rw:10,ret:['sus',0,12,3.14],end:'이 일은 왕 앞에서 궁중 일기에 기록되었다. 에스더는 자기 민족을 말하지 않은 채 때를 기다렸다.',s:[
   {t:'talk',npc:'sus',o:'수산 사람에게 소식 듣기',p:['@1:1'],y:'왕후께서 쫓겨나셨다고요?',cut:'vashti',set:'told'},
   {t:'talk',npc:'mor',o:'모르드개와 이야기하기',p:['@1:7'],y:'@1:8'},
   {t:'talk',npc:'mor',o:'모르드개의 당부 듣기',p:['@1:9'],y:'네, 오라버니. 말씀대로 할게요',set:'gone',go:['har',0,12,3.14]},
   {t:'talk',a:'har',npc:'heg',o:'환관 헤개를 만나기',p:['@1:10'],y:'잘 부탁드려요',cut:'house'},
   {t:'collect',a:'har',kind:'jar',pts:[[9,-4],[-9,-5],[12,1]],l:'향품 고르기',noun:'향품',o:'뜰에서 몰약과 향품 모으기'},
   {t:'talk',a:'har',npc:'heg',o:'왕께 나아갈 준비하기',p:['@1:15'],q:[['@1:17',1,2],['금과 보석을 모두 주세요',0]],wrong:'(정말 필요한 것이 무엇인지 헤개가 더 잘 알 것이다.)',cut:'crown',go:['sus',0,0,3.14]},
   {t:'talk',a:'sus',npc:'mor2',o:'대궐 문 곁의 모르드개 만나기',p:['@1:25','@1:26'],y:'@1:27',cut:'record'}]},
  {n:'이 때를 위함이 아닌지',a:'sus',rw:14,ret:['har',0,12,3.14],end:'하만은 모르드개를 해칠 나무를 세웠다. 그러나 그날 밤, 왕은 잠이 오지 않았다.',s:[
   {t:'talk',as:'mor',npc:'sus2',o:'모르드개가 되어 조서를 읽은 수산 사람에게 묻기',p:['@2:8'],y:'유다 사람을 모두요…?',cut:'mourn',set:'news',go:['har',0,12,3.14]},
   {t:'talk',a:'har',npc:'hat',o:'다시 에스더가 되어, 내시 하닥에게 부탁하기',p:['왕후님, 모르드개가 새 옷을 받지 않았습니다. 어찌할까요?'],y:'무슨 일인지 자세히 알아봐 주세요',cut:'hatach'},
   {t:'talk',a:'har',npc:'hat',o:'하닥이 전하는 모르드개의 말 듣기',p:['모르드개가 조서를 보이며, 왕께 나아가 민족을 위하여 간절히 구하라고 하였습니다.'],y:'@2:16',cut:'reply'},
   {t:'talk',a:'har',npc:'hat',o:'모르드개에게 전할 말 정하기',p:['왕후님, 모르드개에게 무엇이라고 전할까요?'],q:[['@2:20',1,3],['저는 못 해요. 가만히 있을래요',0]],wrong:'@2:18',cut:'fast',go:['thr',0,10,3.14]},
   {t:'act',a:'thr',at:[0,2],r:3.6,l:'왕께 나아가기',o:'부르심 없이 왕 앞에 나아가기',cut:'sceptre',go:['ban',0,6,3.14]},
   {t:'collect',a:'ban',kind:'basket',pts:[[5,-1],[-5,0],[4,4]],l:'잔치 음식 차리기',noun:'음식',o:'왕을 위한 잔치 차리기',cut:'feast'}]},
  {n:'뒤집힌 운명',a:'ban',rw:18,ret:['sus',0,12,3.14],end:'유다 사람들은 이 날을 "부림"이라 이름하고 해마다 지키게 되었다.',s:[
   {t:'talk',npc:'kahas2',o:'왕의 물음에 대답하기',p:['@3:11'],q:[['@3:13',1,3],['금과 은을 주세요',0]],wrong:'(내 민족이 죽게 되었는데 금은이 무슨 소용일까. 지금 말해야 한다.)',cut:'accuse',go:['thr',0,8,3.14]},
   {t:'act',a:'thr',at:[0,-2],r:3.6,l:'왕의 발 앞에 엎드려 구하기',o:'민족을 위하여 다시 왕께 구하기',cut:'plead',set:'saved',go:['sus',0,10,3.14]},
   {t:'talk',a:'sus',npc:'mor4',o:'모르드개와 기쁨 나누기',p:['@3:31'],y:'@3:32',cut:'purim'}]}
 ],
 S:{
  i_esther0:`# area=thr at=0,-3 clear=11 h=12 title
& kahas 0 -5.4 0 sit; pers*8 -4.4 1 1.6 90 eat; pers*8=q 4.4 1 1.6 -90 eat; guard2 -2.4 -4.6 20; guard3 2.4 -4.6 -20
: banquet=b1 -3.2 1 .9 90; banquet=b2 3.2 1 .9 90
@1:0 kahas@0,-5.7,0,.55 cam:-2.4,3.4,8,0,1.6,-3,-1.6,2.6,5.6,0,1.6,-4.4 ~harp:0:.5:9 ~murmur:0:.5:9
@1:4 -kahas -b1 -b2 to:sus,2,8 h9 &me,-.9,0,80 &mor,.9,.2,-100 cam:-3,2,4.4,0,1.3,0,-2.4,1.8,3.6,0,1.3,0 ~birds:0:.4:9
@1:5 c:mor ~harp:0:.4:8
@1:6 mor=give c:me ~harp:0:.4:8`,
  vashti:`# area=thr at=0,-3 clear=11 h=12
& kahas 0 -5 0 point; pers*5 0 -1 2 180; pers=mem 1.6 -2.6 200 give
@1:2 cam:-3,2,1.6,.4,1.4,-4,-2.4,1.9,.8,.6,1.4,-4 ~murmur:0:.6:6
@1:3 kahas=0 c:kahas ~scroll:.4:.5`,
  house:`# at=0,1 clear=10
& me -.8 0 90; heg 1 .2 -90; woman*7 -3 3 1.5 150; maid -2 -1.4 70 give
: jar=j1 2 1.4 1
@1:11 heg=give cam:3.4,2,4.6,-.4,1.2,.4,2.8,1.8,3.8,-.6,1.2,.4 ~harp:0:.5:9 ~birds:0:.4:8
@1:12 -me -heg -womans -maid -j1 to:sus,3,-6 h16 &mor,-3,1,90 mor>3,.6 cam:-1,1.8,5.4,-1.4,1.3,.6,0,1.8,5,1.4,1.3,.6 ~steps:0:.5:7 ~wind:0:.3:8
@1:13 -mor to:har,0,1 h10 &me,0,0,0,sitg &woman2=wa,-1,.4,60,give &woman4=wb,1,.6,-70,work +jar=j1,1.6,-.4,1 +jar=j2,1.9,.2,.8 +cup=c1,.5,.8,1.6 cam:-2.2,1.6,3.2,0,.8,0,-1.8,1.5,2.6,0,.9,0 ~pour:.4:.5 ~harp:0:.6:9
@1:14 wa=0 wb=0 me=0 me=look +robe=ro,-1.8,-.6,1 +crown=k1,1.6,-.4,1,0,.5 cam:2.4,1.7,2.8,0,1.2,0,2,1.6,2.4,0,1.3,0 ~cloth:.4:.5`,
  crown:`# area=har at=0,2 clear=10
& me 0 0 180; heg 1.6 .4 -140; woman*5 -2.6 1.6 1.2 120
@1:16 cam:-2.6,1.8,-2.8,0,1.2,.2,-2.2,1.7,-2.2,0,1.3,.2 ~harp:0:.5:6
@1:18 me>0,-3 womans^me heg^me cam:3.4,2,-4.6,0,1.2,0,3.4,2,-6,0,1.2,-2 ~steps:0:.4:4 ~birds:0:.4
@1:19 -womans -heg to:thr,0,-3 h12 &me,0,5,180 me>0,-1.4 &kahas,0,-5.4,0,sit kahas@0,-5.7,0,.55 &pers*5=pa,-4,1,1.4,90 &pers*5=pb,4,1,1.4,-90 cam:-2.6,2.4,7.6,0,1.4,0,-2,2,5,0,1.4,-3 ~steps:0:.5:5 ~harp:.4:.4:8
@1:20 kahas=0 kahas@0,-3.4,0,0 cam:.9,1.6,-.4,0,1.5,-3.4,.7,1.55,-.9,0,1.55,-3.4
@1:21 me@0,-1.4,180,0 +crown=k1,0,-1.95,1.2,0,1.42 kahas@0,-2.7,0,0 kahas=give me=0 cam:-2.2,1.8,.6,0,1.4,-2,-1.8,1.7,.2,0,1.45,-2 fx:glow,0,5,-2,8,.5 ~trumpets:.6:.8 ~harp:.4:.6:8
@1:22 -k1 -glow kahas=0 kahas@-.6,-3.4,0,0 me@.6,-3.4,0,0 me=0 pa=cheer pb=cheer +banquet=b1,-3,1,.8,90 +banquet=b2,3,1,.8,90 cam:0,2.6,6.6,0,1.3,-2,0,2.2,5,0,1.4,-3 ~cheer:.2:.8 ~trumpets:.4:.6 ~tamb:.8:.6
@1:23 me=look c:me ~harp:0:.5:8
@1:24 -me -kahas -pa -pb to:sus,3,-6 h17 &mor,0,0,20,sitg cam:-2.6,1.7,3.8,0,.8,0,-2.2,1.6,3.2,0,.9,0 ~wind:0:.4:6 ~birds:0:.3`,
  record:`# area=thr at=0,-3 clear=11 h=12
& kahas 0 -5.4 0 sit; ser 1.5 -2 -150 work; guard2 -2 -.6 180; guard3 2.6 -.6 180; man2=b1 -.6 0 180 bound; man4=b2 .5 0 180 bound
: scroll=sc 1.3 -2.4 1 20 1.05
@1:28 kahas@0,-5.7,0,.55 cam:-3.2,2.1,3,.2,1.2,-2.4,-2.6,1.9,1.8,.6,1.2,-2.6 ~scroll:.4:.6 ~chain:0:.4 ~murmur:0:.3`,
  i_esther1:`# at=0,-6 clear=12 title
& ham 0 -1 0; man*12 0 4 3 180; mor 3.4 2 -140; guard2 -1.6 -1.6 0; guard3 1.6 -1.6 0
@2:0 mans=bow cam:-4,2.4,7,0,1.1,1,-3.4,2.2,6,0,1.2,0 ~trumpets:.2:.7 ~cloth:1:.5
@2:1 cam:1.6,1.7,4.6,3,1.35,2,1.9,1.6,4.2,3.2,1.4,2 ~wind:0:.5:6
@2:2 ham=point c:ham
@2:3 -mans -mor -guard2 -guard3 to:thr,3,2 h12 &ham,0,0,40,look &pers*4,1.4,1.2,1,-130 +lots=lo,.5,.6,1.6,0,0 pers=0 cam:-2.2,2,3.4,.5,1,.6,-1.8,1.9,2.9,.5,1,.6 ~stone:.4:.8 ~stones:1.4:.4
@2:4 -perss -lo to:thr,0,-3 &kahas,0,-5.4,0,sit kahas@0,-5.7,0,.55 &ham,.9,-2.8,200,give cam:-2.6,2,.4,.4,1.4,-4,-2,1.9,-.4,.4,1.4,-4.2 ~murmur:0:.2
@2:5 kahas=give c:kahas ~seal:.8:.8
@2:6 -ham -kahas to:sus,0,10 h15 &man*8,-4,0,2,60,point +horse=h1,0,-8,1,0 +horse=h2,2.2,-10,1,0 &pers,0,-8,0,sit pers@0,-8,0,1.05 &pers=p2,2.2,-10,0,sit p2@2.2,-10,0,1.05 h1>0,16 pers>0,16 h2>2.2,14 p2>2.2,14 cam:-4,2.2,10,0,1.3,-4,-4,2.2,11,0,1.3,4 ~hoof:0:.9:6 ~murmur:1:.6
@2:10 -h1 -h2 -pers -p2 -mans to:ban,0,0 h12 &kahas,-1.4,-1,20,eat &ham,1.4,-1,-20,eat +cup=c1,-.4,-2.6,1.4,0,.86 cam:-2.4,1.9,3.4,0,1.2,-1,-2,1.8,2.8,0,1.2,-1 ~pour:.3:.6 ~laugh:1:.5`,
  mourn:`# area=sus at=1,2 clear=11 h=17
& mor 0 0 20 kneel; man*8 -3 -3 1.8 40; woman*3 4 -2 1.2 -60

@2:11 mor=cover fx:dust,0,.4,0,1 cam:-3,1.8,4,0,.9,0,-2.4,1.6,3.2,0,.9,0 ~wind:0:.6:9 ~tear:.2:.7
@2:12 -mor -mans -womans to:hous,8,6 h18 &man*8,0,0,2.4,0,slump &woman*7,2,1.6,2.2,0,pray cam:-4,2.8,6,0,.8,0,-4.6,3.4,7,0,.9,0 ~wind:0:.7:8
@2:13 -mans -womans to:har,0,2 h16 &me,0,0,20 &maid,1.6,.6,-100,give +robe=ro,.9,.8,.9 me=cover cam:-2.2,1.7,3,.3,1.2,.2,-1.8,1.6,2.4,.3,1.25,.2 ~heart:0:.5`,
  hatach:`# area=sus at=2.4,-3 clear=10 h=16
& mor 0 0 90 give; hat 1.6 .2 -90
: letter=lt .8 .15 1.5 0 1.2
@2:14 hat=give cam:-1.4,1.8,3.6,.8,1.2,0,-1,1.7,2.9,.8,1.2,0 ~scroll:.6:.6 ~wind:0:.4:9
@2:15 hat=0 mor=0 mor=give c:mor ~scroll:.2:.5 ~wind:0:.4:9`,
  reply:`# area=sus at=2.4,-3 clear=10 h=18
& mor 0 0 90; hat 1.6 .2 -90
@2:17 mor=point c:mor ~wind:0:.5:9
@2:19 mor=0 mor=raise cam:3.4,1.8,2.6,.4,1.3,0,2.8,1.7,2.1,.3,1.35,0 ~wind:0:.5:9 ~heart:.6:.4`,
  fast:`# area=har at=0,2 clear=11 h=20
& me 0 0 180 kneel; maid -1.4 .6 180 kneel; woman*6 0 2.2 1.6 180 kneel
@2:21 fx:glow,0,6,-5,12,.4 cam:-3,2,-3,0,.9,.8,-2.6,1.9,-2.6,0,.9,.8 ~crickets:0:.5:9 ~harp:.2:.4:9
@2:22 me=0 me=raise c:me ~heart:0:.6 ~holy:.4:.6:6`,
  sceptre:`# at=0,-3 clear=11 h=12
& kahas 0 -5.4 0 sit; guard*4 -4 -1 1.4 60; guard*4=gr 4 -1 1.4 -60; pers -1.8 -4.6 30; ham 1.8 -4.6 -30; me 0 9 180
@2:23 kahas@0,-5.7,0,.55 me>0,3 cam:2.6,2,3,0,1.2,8,2.2,1.9,.6,0,1.2,4 ~steps:0:.6:5 ~heart:.4:.6 ~harp:0:.3
@2:26 cam:.8,1.9,6,0,1.5,-3,.6,1.8,5,0,1.6,-5 ~heart:0:.7:7
@2:24 +sceptre=sp,.2,-4.6,1.1,0,1.55 kahas=give me>0,-2.9 cam:-2.4,1.8,-1.4,0,1.4,-4,-1.8,1.7,-2,0,1.4,-4.4 ~harp:.4:.7:9 ~holy:1:.4
@2:25 -sp me=0 c:kahas ~harp:0:.3
@2:27 kahas=0 me=give c:me
@2:28 kahas=point cam:2,1.9,-1.4,0,1.5,-4.6,1.7,1.8,-1.8,.2,1.5,-4.8 ~murmur:.6:.3`,
  feast:`# area=ban at=0,0 clear=9 h=12
& me 0 -1 0; kahas -1.6 -.6 60 eat; ham 1.6 -.6 -60 eat; maid -4 -1 60 give
@2:29 cam:-2.4,2,4,0,1.2,-1,-2,1.8,3.2,0,1.25,-1 ~pour:.2:.5 ~harp:0:.5:9
@2:30 -me -kahas -maid to:sus,2,-4 h17 &ham,-1,0,60 &mor,2,.6,-120,sitg ham^mor cam:-2.6,1.8,3.8,.4,1.1,.2,-2.2,1.7,3.2,.4,1.1,.2 ~steps:0:.4:2 ~wind:0:.4:9
@2:31 -mor to:hous,0,3 h19 &ham,0,0,0 &zer,1.5,.4,-60 &pers*5,-1.4,2,1.5,150 cam:3.4,2,4.4,0,1.2,.6,2.8,1.9,3.8,0,1.2,.6 ~murmur:0:.5
@2:32 ham=raise c:ham
@2:33 ham=0 ham=point c:ham
@2:34 zer=point c:zer
@2:35 ham=0 ham=look cam:-3.4,1.8,5,0,1.6,0,-3,1.5,5.6,0,2.6,-2 ~hammer:.3:.6 ~chop:1.4:.6 ~thunderfar:2:.4`,
  i_esther2:`# area=thr at=0,-3 clear=11 h=12 title
& kahas 0 -4.6 0; ser 1.6 -2.6 -140 held; guard2 -3.4 -4 40
: scroll=sc 1.35 -2.95 1 40 1.15; bed=bd -3.4 -1 1.2 60
@3:0 cam:-2.8,2,1.6,.2,1.3,-3.6,-2.2,1.8,.6,.4,1.3,-3.8 ~crickets:0:.5:8 ~scroll:1:.5
@3:1 c:ser
@3:2 kahas=give c:kahas
@3:3 kahas=0 c:ser
@3:4 -ser -sc &ham,0,3,180 ham>0,-1.6 cam:-3,2,-.4,0,1.3,-2,-2.6,1.9,-.8,0,1.35,-3 ~steps:0:.6:4 ~door:.1:.5
@3:5 c:kahas
@3:6 ham=raise c:ham
@3:7 ham=0 kahas=point cam:1.6,1.8,.4,0,1.5,-3.6,1.3,1.7,-.2,0,1.5,-3.8 ~thunderfar:.6:.5
@3:8 -kahas -ham -guard2 -bd to:sus,0,8 h10 +horse=h1,0,-2,1.1,0 &mor,0,-2,0,sit mor@0,-2,0,1.05 &ham,-1.2,-.2,0,raise &man*10,-4,2,1.6,90,cheer &woman*8,4,2,1.6,-90,clap h1>0,5 mor>0,5 ham>-1.2,7 cam:3.4,2.2,8,0,1.4,0,3,2,10,0,1.4,4 ~hoof:0:.6:8 ~cheer:.4:.8 ~trumpets:.2:.7
@3:9 -h1 -mor -mans -womans to:hous,2,5 h17.6 &ham,0,0,200,cover ham>-1,-3 cam:-3,1.9,3.4,0,1.2,-.6,-2.6,1.8,2.6,-.4,1.2,-2 ~run:0:.5:3 ~wind:0:.5:7
@3:10 -ham to:ban,0,0 h12 &me,0,-1,0 &kahas,-1.6,-.6,60,eat &ham,1.6,-.6,-60 cam:-2.4,2,4,0,1.2,-1,-2,1.8,3.2,0,1.25,-1 ~pour:.2:.5 ~harp:0:.4:6`,
  accuse:`# area=ban at=0,0 clear=9 h=12
& me 0 -.6 -60; kahas -1.7 -.4 70; ham 1.8 -.5 -80; harb -3.4 .6 100; guard2 3.6 1 -120; guard3 4 -.4 -90
@3:12 me=pray cam:-1.55,1.43,2.54,-0.11,1.06,-0.54,-1.4,1.42,2.24,-0.1,1.06,-0.54 ~heart:0:.4 ~harp:0:.3
@3:14 me=0 me=cover c:me ~harp:0:.4
@3:15 kahas=raise c:kahas
@3:16 me=0 me^ham me=point ham=cover cam:-.9,1.7,2.4,.6,1.35,-.5,-.6,1.65,1.9,.8,1.35,-.5 shake ~thunder:.3:.8
@3:17 ham=0 ham=slump c:ham ~heart:0:.7
@3:18 kahas=0 kahas>-6,4 cam:3,2,3.6,-1.4,1.2,0,3,2,3,-2.6,1.2,1 ~steps:0:.8:4 ~door:2:.6
@3:19 kahas@-1.8,-.2,-60 harb=point c:harb
@3:20 harb=0 kahas^ham kahas=point c:kahas ~thunderfar:.4:.7
@3:21 ham=bound guard2>2.8,.4 guard3>2.8,-1 ham>3.6,3.6/1 guard2>4,4/1 guard3>4.4,3/1 cam:-2.8,2,1,1.6,1.2,.2,1,1.8,2.8,-1.4,1.25,-.5 ~chain:.3:.7 ~steps:1:.6:4`,
  plead:`# at=0,-3 clear=11 h=12
& kahas 0 -4 0; me 1 -1.8 200; mor -1 -1.6 160 bow; pers*4 -4.4 0 1.2 90; pers*4=pr 4.4 0 1.2 -90
@3:22 me=point cam:-3,2,2.4,0,1.3,-2.6,-2.6,1.9,1.6,0,1.35,-2.8 ~harp:0:.5:9
@3:23 mor=0 mor=give kahas=give mor@-.5,-2.8,180 cam:1.6,1.7,-1.6,-.3,1.3,-3.4,1.3,1.6,-1.9,-.3,1.3,-3.4 ~seal:.6:.7 ~harp:0:.3
@3:24 mor@-2.6,-2.4,140 mor=0 kahas=0 kahas=give me@.1,-2.6,180 me=kneel me=0/3 cam:-1.8,1.8,.2,0,1.1,-3,-1.5,1.7,-.2,0,1.2,-3 ~cloth:.2:.5 ~harp:.4:.5:9
@3:25 me=raise kahas=0 cam:1.7,1.6,-4,.1,1.4,-2.6,1.4,1.55,-3.8,.1,1.45,-2.6 ~heart:0:.3
@3:26 -kahas -me -perss -prs -mor to:sus,0,10 h9 +horse=h1,0,-8,1,0 +horse=h2,2.4,-10,1,0 +horse=h3,-2.2,-11,1,0 &pers,0,-8,0,sit pers@0,-8,0,1.05 &pers=p2,2.4,-10,0,sit p2@2.4,-10,0,1.05 h1>0,16 pers>0,16 h2>2.4,14 p2>2.4,14 h3>-2.2,13 cam:-4.4,2.2,10,0,1.3,-4,-4.4,2.2,11,0,1.3,4 ~hoof:0:1:7 ~trumpets:.2:.8 ~seal:0:.4
@3:27 -h1 -h2 -h3 -pers -p2 &man*12,-2,-1,2.6,40,cheer &woman*8,3,0,1.8,-30,dance cam:-4,2.6,7,0,1.1,0,-4.6,3,8,0,1.2,0 ~cheer:.2:.9:7 ~tamb:.8:.7`,
  purim:`# area=sus at=0,6 clear=12 h=17.4
& me -.8 0 40; mor .9 .2 -40; man*10 -4 3 2 90 dance; woman*8 4 3 2 -90 dance
: banquet=b1 0 4 1
@3:28 me=clap mor=clap cam:-4,2.4,8,0,1.2,1,-3.4,2.2,7,0,1.2,1 ~cheer:.2:.7 ~tamb:0:.8:8 ~harp:.2:.6:9
@3:29 -me -mor -b1 -mans -womans to:hous,0,6 h9 &man*12,0,2,3,0,raise &guard*6,0,-1,2.4,0 cam:-5,3,-4,0,1.2,2,-5.4,3.6,-5,0,1.4,3 ~trumpets:.2:.8 ~cheer:1:.8 ~clash:.6:.4
@3:30 -guards mans=0 mans=hug &woman*7,2,1,2,-40,clap &kid2,-1,.4,0,cheer &kid3,-1.8,1,20,dance cam:3.6,2,5.6,0,1,1,3,1.8,5,0,1,1 ~kidlaugh:.4:.7 ~cheer:0:.5 ~harp:0:.5:9
@3:33 -mans -womans -kid2 -kid3 to:sus,0,6 h18.6 &man*10,-3,1,2.2,60,clap &woman*8,3,1,2.2,-60,give &kid3,0,2.4,0,dance +banquet=b1,0,.4,1 +basket=k1,-1.4,2,1 +basket=k2,1.4,2.2,1 +lampsmall=l1,-1,.4,1.4,0,.86 +lampsmall=l2,1,.4,1.4,0,.86 cam:-4,2.8,5.4,0,1,.6,-3.4,2.6,4.8,0,1,.6 ~harp:0:.7:9 ~tamb:.4:.6 ~laugh:1:.4
@3:34 to:thr,0,-3 h12 -mans -womans -kid3 -b1 -k1 -k2 -l1 -l2 &kahas,0,-5.4,0,sit kahas@0,-5.7,0,.55 &mor,1.8,-4.6,0,give &me,-1.8,-4.6,0 &pers*8,0,1,2.6,180,bow cam:0,2.6,5.6,0,1.4,-4,0,2.1,3.4,0,1.5,-4.6 ~trumpets:.2:.7 ~harp:.4:.7:9`
 },
 Q:[[['에스더를 딸처럼 기른 사람은 누구인가요?','모르드개','헤개','하만'],['왕을 해치려는 일을 알게 된 사람은 누구인가요?','모르드개','와스디','므무간']],
  [['하만은 왜 모르드개에게 화가 났나요?','모르드개가 자기에게 절하지 않아서','세금을 내지 않아서','왕을 욕해서'],['에스더는 왕께 나아가기 전에 무엇을 했나요?','삼 일 동안 금식했다','편지를 썼다','도망쳤다']],
  [['왕이 잠 못 이룬 밤에 읽은 것은 무엇인가요?','궁중 일기','시편','조서'],['유다 사람들이 구원받은 날을 무엇이라 부르나요?','부림절','유월절','초막절']]]
}
