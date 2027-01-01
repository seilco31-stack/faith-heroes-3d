{ /*CH*/{n:'예레미야',sub:'힐기야의 아들 · 눈물의 선지자',title:'나는 아이라',place:'아나돗',look:{tunic:0xc8b48a,sash:0x5a3a2a,hair:0x2a1c12,beard:true,mantle:0x5a4a6a,skin:0xd6a274},
  intro:['베냐민 땅의 작은 마을, 아나돗.','나는 예레미야.\n제사장 힐기야의 아들이다.','사람들은 성전에 가면서도\n집에서는 우상을 섬긴다.','하나님은 이 마음을\n어떻게 보고 계실까.'],
  pray:['"너는 아이라 말하지 말고." — 예레미야 1장에서','"진흙이 토기장이의 손에 있음 같이 너희가 내 손에 있느니라." — 예레미야 18장에서','"너희에게 미래와 희망을 주는 것이니라." — 예레미야 29장에서']}/**/:0,
 cl:{linen:[0xcdb98e,1,0x5a3a2a],mantle:[0x66567a,1,0x33283f],sash:0x5a3a2a},
 P:{hil:['힐기야','o e8dcc0 - s m5a5a7a','하나님은 마음을 보신단다.'],pot:['토기장이','m 9a6a4a -','진흙은 만질수록 부드러워지지요.'],jud:['유다 사람','m a8743a 8a3a2a b','성전이 여기 있는데 무슨 걱정이오?'],bar:['바룩','m 5a7a8a - b m3a4a5a','선생님, 말씀하십시오.'],yeh:['여후디','m 7a6a4a 4a3a2a b','왕이여, 읽겠습니다.'],kjo:['여호야김 왕','m 6a2a4a - b c m3a1a3a','……'],kzed:['시드기야 왕','m 3a5a5a - b c m2a3a4a','그가 너희 손안에 있다.'],offi:['고관','m 6a3a2a 3a2a2a b m2a2a2a','이 사람을 죽이소서!'],ebe:['에벳멜렉','m c8a03a e8dcc0 b','선지자님, 제가 돕겠습니다.'],han:['하나멜','m 8a9a5a d8c8a8 b','예레미야 형님!'],bab:['바벨론 군인','m 2f4a7d 8a7a4a b ac9a03a','……'],
  fam:['유다 가족','w 8a6a7a d8c0a0','아이들이 자라면 돌아갈 날이 오겠지요.']},
 guard:{tunic:0x4a5a7a,cover:0xb0a080,sash:0xe8dcc0},
 A:{
  ana:{n:'아나돗 마을',k:'hill',r:42,sp:[0,20],set:'house -12 -6 6 5 3.2 1 1; house 12 -8 6 5 3 3; house 16 8 5 5 3 3; house -16 10 5 5 3 1; well 5 6 1; almond 0 -13 1.3; almond -4 -17 1; rock 5 -15 1.2; potboil 9 -1 1 0 ?@call; fire -7 0; trough 7.4 8 1',pc:'olive oak rocks olive wheat',shop:[-6,20],bed:[-12,-1.6],pop:'goat 4 -20 16 5; hen 4 8 12 3; bird 6 0 -6 8',crowd:[[-8,6],[9,4],[-6,14]],
   npc:[['hil',-3,4,null,{c:'#1'}]]},
  pott:{n:'토기장이의 집',k:'town',r:34,sp:[0,15],set:'house -9 -8 7 6 3.4 0; house 12 -6 6 5 3 3 1; jar -3 -4; jar -4 -3.4; jar -2 -4.8; bigjar 4 -5 1; bigjar 5.4 -4 .8; jar 3 -4; planks 6 0 1; fire 8 3 1.3; cistern -8 3 1',pc:'cart palms rocks olive',shop:[10,14],bed:[-9,-3],pop:'hen 4 -6 8 3; goat 3 16 8 4',crowd:[[8,8],[-9,8]],npc:[['pot',1.6,-1.4,null,{act:'work'}]]},
  temp:{n:'여호와의 성전 문',k:'city',r:46,sp:[0,24],set:'temple 0 -20 1; altar 0 0 1.5; altarfire 0 0 1.5; pillar -3.4 -8 5; pillar 3.4 -8 5; lamp -8 -9; lamp 8 -9; wall -30 14 -5 14 4.6; wall 5 14 30 14 4.6; gate 0 14 5 5.6; house -18 24 6 5 3.4 1 1; house 19 25 6 5 3.4 3',pc:'columns palms columns palms',pop:'bird 8 0 6 10',crowd:[[-6,18],[7,18],[-5,9],[6,8],[12,20],[-12,20]],shop:[-10,26],bed:[19,20],npc:[['jud',3,18,null,{c:'#2'}]]},
  home:{n:'바룩의 방',k:'town',like:'dhouse',room:[10,10,3.4],rr:3.6,sp:[0,3],set:'lampstand -2.4 -2.6 1',npc:[['bar',.6,-.6,null,{c:'#2,!fled'}]]},
  cav:{n:'숨어 있는 곳',k:'dry',r:28,sp:[0,10],set:'cave 0 -8 1.2; fire 4 0 1; rock -6 -2 1.6; rock 8 -5 1.4; mat -3 1 1; bush 7 4',pc:'rocks olive rocks',shop:[10,8],bed:[-3,1],pop:'bird 4 0 0 7',npc:[['bar',-1,-1,null,{id:'bar2',c:'#2'}]]},
  win:{n:'왕의 겨울 궁전',k:'city',like:'hall',room:[16,18,6],rr:6.6,sp:[0,6],set:'throne 0 -5.4 1.1; torch -3.4 -5.6 1; torch 3.4 -5.6 1',npc:[]},
  yard:{n:'시위대 뜰',k:'city',r:40,sp:[0,18],set:'wall -24 -14 24 -14 5; palace 0 -26; pillar -7 -8 4; pillar 7 -8 4; cistern -9 2 1.2; house 16 4 6 5 3.4 3 1; house -18 14 6 5 3 1; lamp -4 -10; lamp 4 -10; stonepile 10 -8 1; torch 12 8 1',pc:'rocks palms columns rocks',shop:[8,18],bed:[-13,14],pop:'hen 3 6 10 3; bird 5 0 0 8',crowd:[[-5,8],[7,8],[9,2]],
   npc:[['offi',2,2,null,{c:'#3,!pit'}],['han',3,4,null,{c:'#3,@up,!land'}],['bar',-3,4,null,{id:'bar3',c:'#3,@land,!sold'}]]},
  pit:{n:'진흙 구덩이',k:'dry',like:'den',nobone:1,room:[12,12,6.4],rr:2.2,sp:[0,1],set:'mud 0 0 2; mud 2 -1 1.4; mud -2 1 1.5',npc:[]},
  ruin:{n:'무너진 예루살렘',k:'dry',r:44,sp:[0,20],set:'wallbreak -10 -6 1.6; wallbreak 6 -8 1.8; rubble 0 -4 1.4; rubble 12 2 1.3; rubble -14 6 1.4; house -18 -2 6 5 3 1; bigfire -16 -14 1; bigfire 13 -15 1.1; fire 9 6; stonepile 5 10 1.2; column -14 12 1.2; shards 3 5 1.2',pc:'rocks rocks columns rocks',shop:[-10,20],bed:[14,12],pop:'bird 5 0 0 9',crowd:[[-6,12],[8,14]],npc:[['ebe',3,8,null,{c:'#3'}]]},
  chal:{n:'바벨론 강가의 마을',k:'green',r:36,sp:[0,14],set:'river -20 -6 1; house -9 2 6 5 3 1; house 10 3 6 5 3 3; house 18 12 5 5 3 3; tower 0 -46 5; wheat 4 10; bush -4 6',pc:'palms wheat palms palms',pop:'hen 3 4 4 3; goat 3 -14 14 4',npc:[]}
 },
 C:[
  {n:'나는 아이라',a:'ana',rw:10,ret:['pott',0,12,3.14],end:'"이스라엘 족속아 진흙이 토기장이의 손에 있음 같이 너희가 내 손에 있느니라."',s:[
   {t:'talk',npc:'hil',o:'아버지 힐기야와 이야기하기',p:['@1:2'],y:'@1:3'},
   {t:'talk',npc:'hil',o:'아버지의 대답 듣기',p:['@1:4'],y:'(언덕에 올라가 생각해 보아야겠다)'},
   {t:'voice',at:[3,-9],r:4,l:'하늘의 음성 듣기',who:'하나님의 음성',o:'언덕에 올라 하나님의 음성 듣기',p:['@1:5'],q:[['@1:6',1,2],['(못 들은 척 내려간다)',0]],wrong:'@1:9',cut:'call',set:'call'},
   {t:'act',at:[0,-10],r:3.6,l:'꽃 핀 나뭇가지 바라보기',o:'살구나무 가지를 살펴보기',cut:'almond'},
   {t:'act',at:[7,1],r:3.4,l:'끓는 가마 바라보기',o:'마을의 끓는 가마를 살펴보기',cut:'cauldron',go:['pott',0,13,3.14]},
   {t:'talk',a:'pott',npc:'pot',o:'토기장이의 집에서 이야기하기',p:['@1:30'],y:'터진 그릇은 버리십니까?',cut:'potter'}]},
  {n:'불탄 두루마리',a:'temp',rw:14,ret:['cav',0,8,3.14],end:'"종이는 태울 수 있어도, 하나님의 말씀은 태울 수 없군요."',s:[
   {t:'act',at:[0,19],r:4,l:'성전 문에서 말씀 선포하기',o:'성전 문에 서서 말씀을 선포하기',cut:'preach'},
   {t:'talk',npc:'jud',o:'유다 사람의 말에 대답하기',p:['@2:5'],q:[['@2:8',1,3],['그렇지요, 성전이 있으니 괜찮겠지요',0]],wrong:'@2:6',cut:'tears',go:['home',0,3,3.14]},
   {t:'talk',a:'home',npc:'bar',o:'서기관 바룩에게 부탁하기',p:['부르셨습니까, 선생님?'],y:'@2:15',cut:'write'},
   {t:'talk',a:'home',npc:'bar',o:'바룩에게 두루마리 맡기기',p:['선생님, 다 기록했습니다. 이제 어떻게 할까요?'],y:'@2:20',cut:'read'},
   {t:'talk',a:'home',npc:'bar',o:'돌아온 바룩의 소식 듣기',p:['@2:24','@2:25','@2:26'],y:'@2:27',cut:'burn',set:'fled',go:['cav',0,8,3.14]},
   {t:'talk',a:'cav',npc:'bar2',o:'슬퍼하는 바룩과 이야기하기',p:['@2:34'],q:[['다시 두루마리를 가져오게. 처음부터 다시 기록하세',1,3],['이제 다 끝났네',0]],wrong:'@2:35',cut:'again'}]},
  {n:'웅덩이에서 소망으로',a:'yard',rw:18,ret:['ruin',0,16,3.14],end:'그 약속대로 칠십 년 뒤, 하나님은 포로된 백성을 다시 고향으로 돌아오게 하셨다.',s:[
   {t:'talk',npc:'offi',o:'고관들 앞에 서기',p:['@3:2','@3:3'],y:'@3:5',cut:'pit',set:'pit',go:['pit',0,.6,3.14]},
   {t:'act',a:'pit',at:[0,-1],r:3,l:'구덩이 위의 목소리에 귀 기울이기',o:'진흙 구덩이 속에서 하나님을 붙들기',cut:'rope',set:'up',go:['yard',0,10,3.14]},
   {t:'voice',a:'yard',at:[5,8],r:4,l:'하나님의 음성 듣기',who:'하나님의 음성',o:'시위대 뜰에서 하나님의 음성 듣기',p:['@3:17'],y:'주님, 말씀대로 하겠습니다'},
   {t:'talk',a:'yard',npc:'han',o:'찾아온 하나멜과 이야기하기',p:['@3:18'],q:[['그 밭을 사겠네. 하나님이 말씀하신 일이네',1,3],['성이 곧 무너질 텐데 밭은 사서 무엇 하나',0]],wrong:'@3:19',cut:'field',set:'land'},
   {t:'talk',a:'yard',npc:'bar3',o:'바룩에게 증서 맡기기',p:['선생님, 증인들이 모두 서명했습니다.'],y:'@3:24',cut:'deed',set:'sold',go:['ruin',0,16,3.14]},
   {t:'talk',a:'ruin',npc:'ebe',o:'에벳멜렉에게 하나님의 말씀 전하기',p:['선지자님! 살아 계셨군요.'],y:'@3:33',cut:'ebed'},
   {t:'act',a:'ruin',at:[0,2],r:4,l:'소망의 약속 붙들기',o:'무너진 성에서 약속의 말씀을 떠올리기',cut:'hope'}]}
 ],
 S:{
  i_jeremiah0:`# at=0,8 clear=12 title
& me 0 0 180; hil -2 .6 160
@1:0 cam:3.4,2.2,5,0,1.3,0,3,2,4.4,0,1.4,-1 ~wind:0:.5:6
@1:1 me>0,-3 cam:-4,2.4,6,0,1.4,-2,-3.4,2.2,5,0,1.6,-6 ~birds:0:.6:8 ~wind:0:.3:8`,
  call:`# at=3,-9 clear=8 h=18.4
& me 0 0 180
@1:7 me=cover cam:-2.6,1.7,-2.8,0,1.3,0,-2.2,1.6,-2.4,0,1.35,0 fx:glow,0,7,-5,11,.4 ~holy:0:.6:9 ~wind:0:.3
@1:8 me=0 me=kneel cam:1.95,1.12,-2.92,0,0.76,-0.14,1.75,1.12,-2.64,0,0.76,-0.13 ~holy:0:.5:9
@1:10 me=look c:me ~harp:0:.4:9
@1:11 me=0 me=raise fx:glow,0,4,-2,8,.9 cam:1.4,1.5,-2.2,0,1.5,0,1.1,1.5,-1.8,0,1.55,0 ~holy:0:.8:8
@1:12 cam:-1.95,1.6,-2.91,0,1.23,-0.12,-1.76,1.59,-2.63,0,1.23,-0.13 ~holy:0:.6:7 ~harp:.4:.5
@1:13 me=0 me=pray cam:1.95,1.6,-2.9,0,1.23,-0.12,1.75,1.59,-2.62,0,1.24,-0.11 ~wind:0:.5:9 ~holy:0:.4:9
@1:14 -glow me=0 me=look c:me ~harp:.2:.5:8`,
  almond:`# at=0,-10 clear=6 h=8
& me 0 .4 180
@1:15 me=gaze cam:-3.4,1.9,3.6,0,1.6,-2,-3,1.8,3,0,1.8,-2.4 ~birds:0:.6:6 ~holy:0:.3
@1:16 me=0 me=point fx:petals c:me ~harp:.2:.4
@1:17 me=0 me=gaze cam:1.6,1.9,1.4,0,2.4,-3,1.4,1.9,1,0,2.6,-3 ~holy:0:.5:8
@1:18 cam:-2.4,2.6,-.4,0,2.8,-3,-2,2.8,-.8,0,3,-3 ~birds:0:.5:8 ~harp:.4:.5:8`,
  cauldron:`# at=9,-1 clear=7 hide=potboil h=18.8
& me -2 2.6 140
: potboil=pb 0 0 1.4
@1:19 fx:smoke,0,1.4,0,.8 cam:-3.6,1.8,4.6,-.6,1,.6,-3,1.7,3.8,-.4,1,.4 ~fire:0:.7:7
@1:20 me=point cam:1.6,1.7,2.2,0,.8,0,1.3,1.6,1.8,0,.9,0 ~fire:0:.8:8
@1:21 me=0 me=look fx:dark,.2 cam:-1.6,1.5,.8,-2,1.4,2.6 ~thunderfar:.3:.8 ~wind:0:.6:7
@1:22 fx:none fx:glow,-2,6,-2,9,.5 me=0 cam:-4.6,2,.4,-2,1.3,2.6,-4.2,1.9,.8,-2,1.35,2.6 ~holy:0:.6:8
@1:23 me=raise c:me ~holy:0:.5:9
@1:25 -glow -pb to:temp,0,18 h9 &me,0,-2,0,raise &man*10,0,2.4,3,180 &woman*4,4,2,1.6,200 cam:-3.4,2,4.4,0,1.5,-2,-2.8,1.9,3.4,0,1.6,-2 ~murmur:0:.4:9 ~holy:0:.3
@1:26 me=0 me=point c:me
@1:27 me=0 mans>7,10 womans>10,6 cam:4,2.4,6,0,1.4,-2,5,3.2,8,0,1.6,-3 ~steps:0:.5:6 ~wind:0:.5:8
@1:28 -mans -womans to:pott,2,9 fx:glow,0,6,-4,9,.35 &me,0,2,180 me>0,-3 cam:-4,2.2,5,0,1.3,0,-3.6,2,3,0,1.3,-4 ~holy:0:.4:6 ~steps:0:.5:5`,
  potter:`# at=0,-1 clear=6
& me -1.7 1 130; pot 0 -.8 0 work
: clay=cl 0 0 1; claylump=lu 0 0 1; jar=j1 1.8 -.6 1; jar=j2 2.3 0 .9; jar=j3 1.6 -1.3 .8
@1:29 lu@0,-20 cam:2.4,1.8,2.8,-.2,1,-.2,1.9,1.6,2.2,-.1,1,-.2 ~mill:0:.5:7
@1:31 cl@0,-20 lu@0,0 pot=work cam:1.2,1.7,1.4,0,1.19,0,1,1.6,1.2,0,1.19,0 ~pot:.3:.7 ~mill:1:.5:6
@1:32 lu@0,-20 cl@0,0 pot=give c:pot
@1:33 pot=work me=look fx:glow,0,5,0,8,.4 cam:-3.4,1.8,2.6,-.4,1.1,0,-3,1.7,2.2,-.4,1.1,0 ~holy:0:.5:8 ~mill:0:.3:8
@1:34 cam:0.9,1.6,1,0,1.24,0,0.7,1.5,0.9,0,1.24,0 ~holy:0:.6:8 ~harp:.4:.5
@1:35 me=pray c:me ~holy:0:.5:9
@1:36 -glow me=0 me=look cam:2.6,1.9,2.4,-1,1.2,.5,3,2.2,3.4,-1,1.2,.4 ~harp:0:.6:9`,
  i_jeremiah1:`# at=0,18 clear=12 title
& me 0 4 180; man*10 1 -3 3.4 180; woman*4 5 0 1.6 200
@2:0 mans>0,-12 cam:-5,2.6,7,0,1.6,-4,-4.4,2.4,6,0,2,-8 ~murmur:0:.6:9 ~steps:0:.5:7
@2:1 fx:glow,0,7,0,11,.4 me=gaze c:me ~holy:0:.6:6`,
  preach:`# at=0,18 clear=12
& me 0 -2 0 raise; man*10 0 3 3.2 180; woman*4 5 2.6 1.6 200
@2:2 cam:-3,1.8,3.4,0,1.5,-2,-2.4,1.7,2.4,0,1.55,-2 ~murmur:0:.3
@2:3 me=0 me=give cam:3.6,2.4,6.4,0,1.4,-1,3,2.2,5.4,0,1.5,-2 ~holy:0:.5:8
@2:4 me=point c:me ~holy:0:.4:9`,
  tears:`# at=0,18 clear=12
& me 0 -2 0; man*10 0 2.6 3 180 point; woman*4 5 2 1.6 200
@2:7 me=raise cam:1.44,1.58,0.17,0,1.31,-1.88,1.3,1.58,-0.03,0,1.31,-1.87 ~murmur:0:.7:8
@2:9 fx:glow,0,7,-3,10,.35 me=0 me=point cam:-1.2,1.7,-.2,0,1.45,-2,-1,1.65,-.4,0,1.5,-2 ~holy:0:.5:8
@2:10 mans=0 mans=cover womans=cover cam:-1.7,2.2,-4,0,1,2.4,-1.4,2.1,-3.6,0,1,2.4 ~holy:0:.4:9
@2:11 -glow mans=0 womans=0 mans>9,11 womans>-9,10 me=slump cam:-1.6,1.8,1.6,0,1,-2,-2,2,2.6,0,1,-2 ~steps:0:.7:6 ~wind:.4:.5:8
@2:12 -mans -womans to:home,.4,.2 h13 &me,0,.4,180,kneel cam:-1.67,1.12,-2.12,0,0.81,0.26,-1.5,1.11,-1.88,0,0.81,0.28 ~holy:0:.3
@2:13 fx:glow,0,3,0,6,.5 me=raise c:me ~holy:0:.6:9
@2:14 cam:1.45,1.58,-1.8,0,1.31,0.27,1.31,1.57,-1.6,0,1.31,0.26 ~holy:0:.5:9 ~harp:.6:.4`,
  write:`# at=.2,-.6 clear=5 h=13
& me -1.5 .9 130; bar .3 -.5 -20 kneel
: scroll=sc .1 .35 1.1 0 .12; lampsmall=lm .8 .1 1 0 .1; cup=cu -.35 .1 1 0 .1
@2:16 bar=0 bar=bow cam:2.2,1.7,2.6,-.3,1,.2,1.9,1.6,2.2,-.3,1,.2 ~wood:.6:.3
@2:18 bar=0 bar=sitg me=give cam:-1.3,1.9,2.6,.15,.6,-.1,-1.1,1.6,2.1,.15,.6,-.1 ~scroll:.2:.6 ~fire:0:.2
@2:17 bar=0 bar=kneel me=0 me=pray c:me ~harp:.2:.4
@2:19 me=0 bar=0 bar=held c:bar ~scroll:0:.5`,
  read:`# at=0,0 clear=5 h=13
& me -.8 .6 120; bar .8 0 -60
: scroll=sc 0 .3 .6 90 1.1
@2:21 me=give cam:-1.9,1.6,-1.2,-.5,1.35,.5,-1.6,1.5,-.9,-.5,1.4,.5
@2:22 -sc bar=bow cam:2,1.6,2.2,0,1.2,.2,1.7,1.5,1.9,.1,1.2,.2 ~scroll:.2:.5
@2:23 -me to:temp,0,18 h10 &bar,0,-2.4,0,held +scroll=s2,0,-1.9,1,0,1.15 &man*14,0,3,3.6,180 &woman*6,-5,2.6,1.8,160 cam:-3.4,2.2,4.6,0,1.4,-2,-2.6,1.9,3,0,1.4,-2 ~murmur:0:.3 ~scroll:.4:.6 ~wind:0:.3:8`,
  burn:`# area=win at=0,-1 clear=8 h=12
& kjo 0 -4.1 0 sit; yeh -1.3 -.8 60 held; man*4 3.4 -1 1.4 -90; man3=d1 -3 0 100; elder=d2 -3.4 1.4 110
: fire=f1 0 -1.7 1.1; scroll=sc -.95 -.65 .9 60 1.12
@2:28 kjo@0,-4.1,0,.5 cam:-3.2,2,3.4,0,1.1,-2,-2.6,1.8,2.6,0,1.1,-2.4 ~fire:0:.7:8 ~wind:0:.4:8
@2:29 cam:1.8,1.7,1.4,-1.1,1.3,-.8,1.5,1.6,1,-1.1,1.35,-.8 ~scroll:.2:.5 ~murmur:0:.2
@2:30 kjo@.8,-2.4,-60,0 kjo=throw yeh=0 +knife=kn,.5,-2.2,1.4,0,1.2 sc>0,-1.7,.6/.8 cam:2.2,1.6,.8,.2,1,-1.8,1.8,1.5,.4,.2,.9,-1.8 ~tear:.2:.8 ~ignite:1.4:.8 ~fire:0:.8:9
@2:31 -sc -kn kjo=0 mans=0 cam:-2.4,1.2,1.6,.4,1.2,-2,-2,1.2,1,.4,1.3,-2 ~bigfire:0:.6:7
@2:32 d1=pray d2=pray kjo=point cam:-.4,1.7,1.8,-3,1.2,.8,-.6,1.6,1.8,-3,1.2,.8 ~murmur:0:.5
@2:33 to:cav,0,2 h20 fx:dark,.1 &me,.6,1,180 &bar,-.6,1.4,180 me>.4,-5 bar>-.6,-4.6 cam:4,2.4,5,0,1.2,0,3.6,2.4,3,0,1.2,-4 ~steps:0:.6:5 ~wind:0:.6:8 ~holy:2:.4`,
  again:`# at=-1,1 clear=8 h=19.4
& me -1 0 90; bar .8 .3 -90 slump
@2:36 me=pray cam:0.84,1.58,1.2,-0.88,1.35,0,0.67,1.57,1.08,-0.88,1.35,0 fx:glow,0,6,-3,9,.35 ~wind:0:.4 ~holy:0:.4
@2:37 me=0 me=raise c:me ~holy:0:.7:9
@2:38 -glow bar=0 bar=kneel bar@.3,.2,-40 +scroll=sc,-.1,.5,1.1,0,.1 +lampsmall=lm,.7,.7,1.2 me=0 me=give cam:2.2,1.9,2.6,-.2,.7,.2,1.8,1.7,2.1,-.2,.7,.2 ~scroll:.3:.7 ~fire:0:.4:9
@2:39 +scroll=s2,-.2,1.1,1.1,10,.1 +scroll=s3,-.9,.7,.9,60,.1 bar=work cam:-0.4,2.5,2.6,0,0.54,0.5,-0.3,2.1,2.2,0,0.54,0.5 ~scroll:.2:.6 ~harp:.2:.5
@2:41 bar=0 bar=kneel me=0 me=look c:me ~harp:0:.6:9 ~holy:1:.4`,
  i_jeremiah2:`# at=0,8 clear=13 title
& me 0 0 0; guard2 -1.8 .4 90; guard3 1.8 .4 -90; man*6 0 4 2.4 180
@3:0 cam:-4,2.6,6,0,1.5,-2,-3.4,2.4,5,0,1.8,-6 ~march:0:.5:7 ~trumpets:.4:.3 ~wind:0:.5:9
@3:1 me=raise c:me ~murmur:0:.4`,
  pit:`# area=win at=0,-1 clear=9 h=12
& kzed 0 -4.1 0 sit; offi -1.2 -.6 160 point; man2 1.2 -.4 200; guard2 -3 -2 60

@3:4 kzed@0,-4.1,0,.5 cam:-2.6,1.8,2.4,0,1.2,-3,-2,1.7,1.4,0,1.2,-3.4 ~murmur:0:.3
@3:6 -kzed -offi -man2 to:yard,-9,2 h17.4 &me,1.9,0,-90,bound &guard2,2.6,1.4,-120,pull &guard3,2.6,-1.4,-60,pull &offi,4,.6,-90,point cam:-3.4,2.8,4.6,.6,.8,0,-2.8,2.6,3.8,.4,.7,0 ~rope:.3:.7 ~chain:0:.4 ~steps:0:.4:3
@3:7 -guard2 -guard3 -offi to:pit,0,0 h12 fx:dark,.12 &me,0,0,20 me@0,0,20,-.25 cam:2.2,3.4,2.8,0,1.1,0,1.9,1.7,2.4,0,1.1,0 ~rope:0:.6 ~plunge:1.6:.6 ~drip:2:.6:6
@3:8 me=hug c:me ~drip:0:.7:7 ~heart:.4:.5
@3:9 me=0 me=raise fx:glow,0,5,0,5,.5 cam:-1.8,1.1,2.2,0,1.3,0,-1.5,1,1.8,0,1.5,0 ~holy:0:.4:9 ~drip:0:.4:8
@3:11 -me -glow to:yard,0,-4 h9 fx:none &kzed,0,-1.4,0 &guard2,-2,-2,20 &guard3,2,-2,-20 &ebe,0,3.6,180 ebe>0,1 >> cam:-3.4,2,4.4,0,1.2,0,-2.8,1.8,3.6,0,1.2,0 ~steps:0:.7:3
@3:12 ebe=pray c:ebe
@3:13 kzed=point ebe=bow cam:2.6,1.8,2.2,0,1.3,-1,2.2,1.7,1.8,0,1.3,-1.2 ~murmur:.6:.4`,
  rope:`# at=0,0 clear=0 h=12
& me 0 0 30
@3:10 fx:dark,.12 me@0,0,30,-.25 me=gaze cam:1.8,.9,2,0,1.5,0,1.5,.8,1.7,0,1.8,0 ~shout:.4:.3 ~drip:0:.6:5
@3:14 to:yard,-9,2 h10 fx:none &ebe,1.7,.6,-100,give &man*6,3.4,-.4,1.4,-90 +linen=l1,1.2,.6,.5 +linen=l2,1.3,.1,.4 cam:-2.4,1.9,2.8,1.4,1,.4,-2,1.7,2.4,1.4,1.1,.4 ~rope:.3:.5 ~cloth:1:.6
@3:15 -ebe -mans -l1 -l2 to:pit,0,0 h12 fx:dark,.12 &me,0,0,30 me@0,0,30,-.25 +linen=l3,.1,.3,.45,0,.3 me=look c:me ~harp:.2:.4 ~drip:0:.3
@3:16 -l3 to:yard,-9,2 h10.6 fx:none &ebe,2,0,-90,pull &man*6,4,0,1.2,-90,pull &me,.2,0,90,raise me@.2,0,90,-1.4 me@.8,0,90,.1/.5 cam:3.19,1.7,2.53,0.92,1.33,0,2.97,1.69,2.27,0.93,1.33,0 ~rope:0:.9:4 ~shout:.4:.4 ~cheer:3:.6`,
  field:`# at=0,6 clear=12 h=15
& me -.8 0 90; han 1 .2 -90; bar -1.6 1.2 120; man*5=wt 0 -2.6 1.8 0; guard2 4 -1 -70
: table=tb .1 .8 .8
@3:20 cam:-3.4,2.2,4.6,0,1.1,0,-2.8,2,3.8,0,1.1,0 ~march:0:.3:9 ~thunderfar:.4:.3 ~wind:0:.4:9
@3:22 +coins=co,.1,.7,1.8,0,.66 me=give han=give cam:1.8,1.7,2.4,0,1,.3,1.5,1.6,2,0,1,.4 ~coins:.3:.9
@3:23 +scroll=sc,-.3,.8,.7,10,.68 +letter=lt,.5,.9,1.4,0,.68 han=0 me=0 me=work wt=gaze cam:-0.2,2.3,2.9,0.1,0.94,0.6,0,2,2.4,0.1,0.94,0.6 ~scroll:.1:.6 ~seal:1.2:.8`,
  deed:`# at=-1,6 clear=12 h=15.4
& me -.8 0 60; bar .9 .3 -80 held; man*4 2 -2.4 1.4 0
: jar=j1 .3 1 1.3; letter=lt .7 .5 1.6 0 1.15
@3:25 lt>.3,1,.4 me=raise cam:-2,1.8,3,-.2,1.2,.4,-1.6,1.7,2.5,-.3,1.3,.3 ~pot:.6:.6 ~harp:.2:.6:9 ~holy:1:.4
@3:26 -lt bar=0 bar=raise c:bar ~harp:0:.4
@3:27 -bar -mans -me -j1 to:ruin,0,2 h18.2 fx:smoke,-4,1,-10,3 fx:glow,0,2,-16,20,.3 &bab*14,0,-12,5,0 babs>0,-2 shake cam:-6,3.4,8,0,1.6,-6,-5,3,7,0,1.6,-6 ~rubble:.1:1 ~collapse:.2:.9 ~march:.6:.8:8 ~bigfire:0:.6:9
@3:28 -babs to:ruin,2,14 h20 &kzed,0,-2,0 &bab2=b1,-1.6,-3,0 &bab3=b2,1.6,-3,0 kzed>0,5 b1>-1,4 b2>1,4 cam:4.6,2.2,6,0,1.2,0,4,2,8,0,1.2,3 ~run:0:.7:5 ~chain:3:.7
@3:29 -kzed -b1 -b2 to:ruin,0,4 h18 fx:smoke,3,1,-10,4 fx:glow,0,2,-16,20,.4 +bigfire=bf,-4,-11,2 &man*8,-2,3,1.8,90,bound &woman*4,-5,3.4,1.2,90,slump mans>9,5 womans>6,5 &bab2=b1,-6,2,90 b1>4,3 cam:-2,3,11,0,1.4,-2,1,3,11.4,1,1.4,-2 ~bigfire:0:.9:9 ~collapse:.6:.8 ~steps:0:.4:8 ~wind:0:.4
@3:30 -mans -womans -b1 -bf fx:none h9 to:ana,-4,6 &elder2,0,0,60,work &woman2,1.4,.8,-60,give +sheaves=s1,.8,-1,1 +sheaves=s2,-1.6,-1.2,1 cam:-3,2,4,0,.9,0,-2.6,1.9,3.4,0,.9,0 ~wind:0:.5:7 ~dig:.4:.6
@3:31 -elder2 -woman2 -s1 -s2 to:ruin,0,2 h18.4 fx:smoke,-6,1,-12,2 &me,0,0,180 me=slump me=cover/2 cam:1.69,1.59,-3.07,-0.01,1.22,-0.13,1.52,1.58,-2.78,-0.01,1.22,-0.13 ~wind:0:.8:9
@3:32 me=0 &bab2=b1,1.4,-.4,-90,give me^b1 cam:-2.4,1.8,3,.6,1.2,0,-2,1.7,2.6,.6,1.2,0 ~chain:.3:.6 ~wind:0:.4:8`,
  ebed:`# at=3,8 clear=8
& me -.9 0 90; ebe .9 .1 -90
@3:34 me=raise fx:glow,0,6,-2,8,.35 cam:0.77,1.59,2.67,-0.77,1.26,0,0.61,1.58,2.41,-0.78,1.26,0 ~holy:0:.5:8
@3:35 me=0 me=give c:me ~holy:0:.4:8 ~harp:.2:.4
@3:36 -glow ebe=cover c:ebe ~harp:0:.6:8`,
  hope:`# at=0,2 clear=9 h=18.2
& me 0 0 0 kneel; bar 1.5 .4 -60
: scroll=sc 0 .7 1 0 .1; letter=lt .6 .6 1.4
@3:37 me=work cam:-2.4,1.9,3.2,.2,.7,.3,-2,1.7,2.7,.2,.7,.3 ~scroll:.2:.7 ~wind:0:.4:9
@3:38 -me -bar -sc -lt to:chal,0,2 h9 &fam,-1.6,0,60 &man4,.6,-1,150,work &kid3,-.6,1.4,80 &kid2,.4,2,-100 &elder2,2.6,.6,-90,gaze +planks=pk,1,-1.8,1 +sheaves=sh,3,2,1 kid3>4,3 kid2>4.6,2 cam:-5,2.4,7,0,1.2,-1,-4.2,2.2,6,0,1.4,-2 ~hammer:.3:.5 ~kidlaugh:.8:.6 ~river:0:.4:9 ~birds:0:.4:9
@3:39 fam=pray elder2=pray fx:glow,0,7,-4,12,.4 cam:4,2.2,5,0,1.2,0,3.4,2,4.4,0,1.2,0 ~holy:0:.6:9 ~river:0:.3:9
@3:40 to:ruin,0,2 h6.4 fx:glow,0,6,-8,14,.6 &me,0,0,180,gaze cam:-2.6,1.8,3.8,0,1.4,-2,-2.2,1.8,3,0,1.8,-5 ~holy:0:.8:9 ~harp:.2:.7:9
@3:41 me=0 me=raise c:me ~holy:0:.7:9
@3:42 cam:2.4,1.6,-2.4,0,1.4,0,2,1.6,-2,0,1.5,0 ~harp:0:.6:9 ~birds:1:.5
@3:43 h7.4 -me -glow to:ruin,0,12 &man*12,0,10,3.4,180 &woman*8,-3,12,2.6,180 &kid2,1.6,9,180 &kid3,-1.6,9.4,180 +donkey=d1,3.6,10,1,180 mans>0,-3 womans>-3,-1 kid2>1.6,-3 kid3>-1.6,-3 d1>4,-2 cam:-6,3,-3,0,1.2,6,-6.6,4,-6,0,1.2,1 ~cheer:.3:.7 ~steps:0:.6:8 ~harp:0:.6:9 ~tamb:1:.6`
 },
 Q:[[['예레미야가 처음 부르심을 받고 한 말은 무엇인가요?','나는 아이라 말할 줄 모릅니다','제가 하겠습니다, 보내소서','다른 사람을 보내소서'],['토기장이는 터진 그릇을 어떻게 했나요?','다시 뭉쳐 다른 그릇을 만들었다','버렸다','팔았다']],
  [['두루마리를 받아 적은 사람은 누구인가요?','바룩','힐기야','하나멜'],['왕이 두루마리를 태운 뒤 예레미야는 어떻게 했나요?','다른 두루마리에 다시 기록했다','포기했다','왕에게 사과했다']],
  [['구덩이에서 예레미야를 구한 사람은 누구인가요?','에벳멜렉','시드기야','여후디'],['예레미야가 전쟁 중에 밭을 산 까닭은 무엇인가요?','다시 돌아올 날을 믿었기 때문에','값이 싸서','농사를 지으려고']]]
}
