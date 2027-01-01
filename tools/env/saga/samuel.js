{ /*CH*/{n:'사무엘',sub:'선지자 · 마지막 사사',title:'말씀하옵소서',place:'실로와 라마',look:{tunic:0xe0d6bc,sash:0x7a5a34,hair:0x8a8074,beard:true,mantle:0x6a5a48,skin:0xd6a878},
  intro:['실로, 여호와의 집.','나는 사무엘.\n어머니 한나가 기도로 얻은 아들이다.','젖을 떼던 날부터 이곳에서 자라\n여호와를 섬겼다.','머리가 희어진 지금도\n그 밤에 들은 목소리를 잊지 못한다.'],
  pray:['"말씀하옵소서 주의 종이 듣겠나이다." — 사무엘상 3장에서','"여호와께서 여기까지 우리를 도우셨다." — 사무엘상 7장에서','"사람은 외모를 보거니와 나 여호와는 중심을 보느니라." — 사무엘상 16장에서']}/**/:0,
 cl:{linen:[0xe4dac0,1,0x8a6a3c],mantle:[0x6f5d48,1,0xc9ab72],sash:0x7a5230},
 P:{boy:['사무엘','k f2ead8','제가 여기 있습니다.'],eli:['엘리','o e8e0cc c9b06a b p0 m3a5a8a','내 아들 사무엘아.'],dan:['단에서 온 사람','m 6a7a5a 8a5a34 b','먼 북쪽에서 왔습니다.'],elder:['장로','o 8a6a4a 5a3a2a b m4a4a5a s','드릴 말씀이 있습니다.'],isr:['이스라엘 사람','m b08a4a 5c3a2a b','선지자의 말씀을 듣겠습니다.'],iswo:['이스라엘 여인','w 9a5a5a e8dcc0','이제 여호와만 섬기겠어요.'],saul:['사울','m 6a2f34 - b c m4a2440 z1.08 Hsaul','선지자여, 오셨습니까.'],msg:['어떤 사람','m 8a8a5a d8c8a8','길갈로 가는 길입니다.'],belo:['베들레헴 장로','o 7a7a5a e6dcc6 b s','평강을 빕니다.'],jesse:['이새','o a8844a 5c3a2a b m5a4a34','제 아들들입니다.'],elia:['엘리압','m 7a4a3a - b z1.08','……'],dav:['다윗','k c48a4a - h7a3a18 z1.12','양을 지키다 왔습니다.']},
 guard:{tunic:0x5a4a6a,cover:0x8a3a2a,sash:0xc9a03a},
 A:{
  shil:{n:'실로 · 여호와의 집',k:'hill',r:42,sp:[0,22],set:'tabernacle 0 -12 1; altarfire 0 0 1.1; laver -4 -3.4 1.1; throne 5 -5.4 .7 -40; tentbig -20 8 1; tentbig 22 6 1; tentbig 24 -10 .9; fire -14 12; torch -4 -6 1; torch 4 -7 1; flatstone 12 14 1.1; rock -16 -14 1.6',pc:'olive oak rocks olive oak',shop:[14,20],bed:[-20,8.6],pop:'goat 4 -14 18 5; bird 6 4 8 5; camel 2 20 16 4',crowd:[[-8,8],[8,8],[-10,2],[10,2]],
   npc:[['eli',4,-4.2,null,{c:'!news'}],['dan',7,10],['isr',-7,12],['elder',10,16,null,{c:'@news',id:'elder0'}]]},
  miz:{n:'미스바',k:'hill',r:44,sp:[0,22],set:'altar 0 -8 1.1; tentbig -18 -4 1; tentbig 18 -6 1; tentbig 22 8 .9; well 8 4 1; fire -8 8; baal -16 10 .8 40 ?!clean; asherah -19 7 .8 0 ?!clean; rubble -16 10 .8 0 ?@clean; pillarstone 14 -14 1.6 0 ?@stone; rock -22 -14 1.8; rock 20 -18 1.6',pc:'olive oak rocks olive wheat',shop:[-14,20],bed:[18,-5.2],pop:'goat 4 14 16 5; bird 5 0 4 6; sheep 4 -10 -14 4',crowd:[[-6,4],[-4,8],[5,8],[9,8],[-9,2],[4,-2],[10,-2]],
   npc:[['isr',4,10,null,{id:'isr2'}],['iswo',-12,8]]},
  rama:{n:'라마 · 사무엘의 집',k:'hill',r:40,sp:[0,16],set:'house -10 -6 7 6 3.4 0 1; house 14 -10 6 5 3 3; house 20 6 5 5 3 3; altar 2 -4 1; well 8 6 1; jar 9.6 5; writing -4 2; fire 10 -2; bigtree -2 -16 1',pc:'olive wheat oak olive wheat',shop:[14,16],bed:[-15,2],pop:'goat 4 -14 16 5; hen 4 6 0 3',crowd:[[9,10],[14,0]],
   npc:[['elder',5,8],['msg',-6,14,null,{c:'#3'}]]},
  gil:{n:'길갈',k:'dry',r:42,sp:[0,20],set:'altar 0 -10 1.1; stonepile 9 -9 1; tentbig -16 -8 1; tentbig 17 -4 1; tentbig -20 8 .9; fire 6 4; fire -10 4; sheep 13 10 9; rock 20 -16 1.6; pillarstone 12 -18 1.2',pc:'palms rocks acacia palms rocks',shop:[-14,18],bed:[17,-3.4],pop:'sheep 6 16 12 5; sheep 4 -4 14 4; bird 5 0 0 6',crowd:[[-8,8],[-5,6],[9,2],[-12,0]],
   npc:[['saul',0,-2,null,{c:'!torn',id:'king'}]]},
  beth:{n:'베들레헴 · 이새의 집',k:'green',r:42,sp:[0,20],set:'house 0 -12 8 6 3.6 0 1; house -15 4 6 5 3 1; house 16 8 6 5 3 3; altar 7 0 1; longtable -6 -2 1; well -8 12 1; sheep 18 -12 8; bigtree 14 -4 1; fire 10 5',pc:'wheat olive wheat olive rocks',shop:[8,18],bed:[-15,10],pop:'goat 3 -18 14 5; sheep 5 22 -14 5; hen 4 -3 4 3',crowd:[[-11,8],[12,12],[5,12]],
   npc:[['belo',2,12],['jesse',-1,-6,null,{id:'isai'}]]}
 },
 C:[
  {n:'말씀하옵소서',a:'shil',rw:8,ret:['miz',0,18,3.14],end:'그 말씀은 이제 사무엘을 통해 이스라엘에 들려지고 있었다.',s:[
   {t:'act',as:'boy',at:[-2,-3],r:4,l:'자리에 눕기',o:'어린 사무엘이 되어 여호와의 집 안에 눕기',cut:'call1'},
   {t:'act',as:'boy',at:[-2,-3],r:4,l:'"말씀하옵소서" 하고 대답하기',o:'세 번째 부르심에 대답하기',cut:'call2'},
   {t:'collect',kind:'jar',pts:[[-8,4],[7,-2],[-5,9]],l:'여호와의 집 돌보기',noun:'기름 항아리',o:'자라난 사무엘이 되어, 등불을 밝힐 기름 항아리 나르기'},
   {t:'talk',npc:'dan',o:'단에서 온 사람과 이야기하기',p:['@1:23'],q:[['@1:24',1,2],['그렇소, 내가 대단한 사람이오',0]],wrong:'(내 말이 아니라 여호와의 말씀이다.)',cut:'ark',set:'news'},
   {t:'act',at:[4,-3],r:4,l:'엘리의 자리 곁에 서기',o:'엘리가 소식을 기다리던 의자 곁으로 가기',cut:'fall'}]},
  {n:'에벤에셀',a:'miz',rw:12,ret:['rama',0,10,3.14],end:'해마다 벧엘과 길갈과 미스바를 돌아다니며 재판하고, 라마에서 여호와를 위하여 제단을 쌓았다.',s:[
   {t:'talk',npc:'isr2',o:'이스라엘 사람의 물음에 대답하기',p:['@2:2'],y:'@2:3',th:'@2:4'},
   {t:'talk',npc:'iswo',o:'우상을 버리는 여인 돕기',p:['@2:6'],y:'(함께 우상을 치운다)',cut:'mizpah',set:'clean'},
   {t:'collect',kind:'jar',pts:[[8,6.4],[10,2],[5.6,2.4]],l:'물 긷기',noun:'물 항아리',o:'여호와 앞에 부을 물 긷기'},
   {t:'act',at:[0,-4.6],r:4,l:'물을 붓고 기도하기',o:'제단 앞에서 온 백성과 기도하기',cut:'thunder'},
   {t:'act',at:[12,-11],r:4.4,l:'돌 세우기',o:'도움을 기념하는 돌 세우기',cut:'stone',set:'stone',go:['rama',0,12,3.14]},
   {t:'talk',a:'rama',npc:'elder',o:'라마로 찾아온 장로들 만나기',p:['@2:27'],q:[['먼저 여호와께 여쭙겠습니다',1,2],['감히 나를 버리다니! 물러가라!',0]],wrong:'@2:29',th:'@2:30',cut:'king'}]},
  {n:'마음을 보시는 하나님',a:'rama',rw:16,end:'한나의 기도로 태어난 아이는 평생 하나님의 말씀을 듣고 전했다. 그리고 그 손으로 목동 다윗에게 기름을 부었다.',s:[
   {t:'talk',npc:'msg',o:'사울 왕이 있는 곳 묻기',p:['@3:3'],y:'길갈로 가야겠소',go:['gil',0,14,3.14],fade:1},
   {t:'talk',a:'gil',npc:'king',o:'길갈에서 사울 왕 만나기',p:['@3:4'],y:'@3:5',cut:'obey',set:'torn',go:['rama',0,8,3.14]},
   {t:'voice',a:'rama',at:[2,-1],r:4,l:'하나님의 음성 듣기',who:'하나님의 음성',o:'라마의 제단에서 하나님의 음성 듣기',p:['@3:20'],y:'@3:21',th:'@3:23'},
   {t:'voice',a:'rama',at:[2,-1],r:4,l:'계속 듣기',who:'하나님의 음성',o:'하나님이 보여 주시는 길 듣기',p:['@3:22'],q:[['기름 뿔을 채워 베들레헴으로 가겠습니다',1,2],['무서워서 갈 수 없습니다',0]],wrong:'(하나님이 길을 보여 주셨다. 두려워도 말씀을 따르자.)',th:'@3:24',go:['beth',0,17,3.14]},
   {t:'talk',a:'beth',npc:'belo',o:'베들레헴 장로에게 인사하기',p:['@3:26'],y:'@3:27'},
   {t:'talk',a:'beth',npc:'isai',o:'이새의 집에서 아들들 만나기',p:['선지자여, 어서 오십시오. 제 아들들을 불러오겠습니다.'],y:'함께 제사를 드립시다',cut:'sons'},
   {t:'act',a:'beth',at:[4,3],r:4.4,l:'막내를 기다리기',o:'들에 있는 막내아들을 기다리기',cut:'anoint'}]}
 ],
 S:{
  i_samuel0:`# at=0,2 clear=12 h=17.6 title
& boy 1.2 .6 20 work; eli 0 -1 10
: jar 1.8 1 1
@1:0 cam:-5,2.6,7,.4,1,0,-4,2.2,6,.4,1,0 ~wind:0:.4:7 ~fire:0:.5:7
@1:1 h22 to:shil,-2,-5 &boy,0,0,40,lie +mat,0,0,1.2 +lampstand,-1.2,-.8,1 cam:2.6,1.7,3.4,0,.4,0,2,1.4,2.8,0,.4,0 ~crickets:0:.5:8 ~fire:0:.3:8`,
  call1:`# at=-2,-5 clear=11 h=22.5
& boy 0 0 40 lie; eli 40 0 0
: lampstand -1.2 -.8 1; mat 0 0 1.2
@1:2 fx:glow,0,6,-5,12,.35 cam:2,1.5,2.8,0,.3,.1,1.7,1.3,2.4,0,.4,.1 ~crickets:0:.4:6 ~holy:.4:.6
@1:3 boy=0 boy=raise boy^40 cam:1.4,1.3,2.0,0,.95,0 ~cloth:0:.5
@1:4 fx:glow,0,6,-5,12,.01 eli@6.4,1.4,-100 eli=0 boy=0 boy@-1,1,90 boy>5.2,1.2 cam:4.4,1.6,5.4,4.6,.9,.8 ~run:0:.6:3
@1:5 cam:4.4,1.6,4.4,6.2,1.2,1.4
@1:6 boy@0,0,60 boy=sitg eli@40,0,0 fx:glow,0,6,-5,12,.35 cam:2.8,1.6,2.2,0,.5,0,2.4,1.5,1.9,0,.5,0 ~holy:.2:.5 ~crickets:0:.4:7
@1:7 boy=lie cam:1.9,1.3,2.3,0,.35,.1
@1:8 boy=lie cam:2.4,2.2,2.8,0,.3,0 ~wind:0:.3:7
@1:9 fx:glow,0,6,-5,12,.01 boy=0 boy@5.2,1.2,90 eli@6.4,1.4,-100 eli=0 cam:3.4,1.7,3.8,5.8,1.1,1.2 ~run:0:.4:2 ~heart:2:.4
@1:10 eli=point cam:4.6,1.6,3.8,6.2,1.25,1.4`,
  call2:`# at=-2,-5 clear=11 h=22.8
& boy 0 0 40 lie; eli 40 0 0
: lampstand -1.2 -.8 1; mat 0 0 1.2
@1:11 fx:glow,0,5,-4,14,.7 cam:2,1.5,2.8,0,.4,.1,1.7,1.3,2.4,0,.5,.1 ~holy:0:.8:8
@1:12 boy=0 boy=kneel boy^0 cam:1.2,1.1,2.0,0,.75,0 ~harp:.3:.6
@1:13 boy=pray cam:-3.6,3.2,4.2,0,1.2,-1,-3,3,3.6,0,1.4,-1 ~holy:0:.7:8 ~thunderfar:.6:.5
@1:14 cam:1.0,1.0,1.7,0,.75,0 ~holy:0:.7:9
@1:15 h6.4 fx:glow,0,5,-4,14,.01 -mat -lampstand boy=0 boy@.4,2,0 boy=pushd cam:-2.4,1.6,5,.4,1,1.4 ~door:.2:.6 ~rooster:.8:.5
@1:16 boy=0 boy@3.6,1.6,100 eli@5.4,1.4,-90 eli=0 cam:3.6,1.6,4.2,5.2,1.2,1.4
@1:17 cam:5.2,1.4,3.6,3.7,.85,1.6
@1:18 eli=give cam:3.8,1.6,3.8,5.2,1.25,1.4
@1:19 boy=give cam:7.2,1.7,4.6,4.5,1,1.5 ~heart:.2:.5
@1:21 eli=raise cam:3.6,1.4,3.6,5.3,1.4,1.4 ~harp:.2:.5
@1:22 -eli -boy to:shil,0,8 h10 &me,0,-1,0,raise &man*9,0,4,3,180,kneel cam:-4.1,1.13,3.63,-1.78,0.8,5.73,-3.87,1.13,3.84,-1.78,0.79,5.74 ~murmur:0:.4:4 ~harp:.4:.6`,
  ark:`# at=8,12 clear=12
& me 0 -1 20; dan -1.6 .8 160; elder 1.4 1.4 200; man*8 0 4 2.6 180
@1:25 -elder -dan me=pray fx:glow,0,6,-4,12,.4 cam:-3,2,4,0,1.1,-.6,-2.6,1.8,3.4,0,1.2,-.6 ~holy:0:.4:7
@1:26 fx:glow,0,6,-4,12,.01 me=0 me=point mans=0 cam:4,2.2,-4.4,0,1.1,2 ~harp:.2:.4 ~murmur:.4:.4
@1:27 to:miz,0,6 fx:dark,.35 fx:dust &man*8,0,2,3,0,slump &guard*6,1,-9,4,0 cam:-6,2.6,8,0,1,0,-5,2.4,9,0,1,0 ~clash:0:.8 ~shout:.4:.7
@1:28 -guards &elder,0,-.6,20,point cam:1.6,1.6,2.0,0,1.3,-.6
@1:29 -elder -mans fx:none to:miz,0,8 &man*4=lev,0,0,0,90 +arkbox=ak,0,0,1,90,.75 &pri1=h1,-1.6,-2.4,90 &pri2=h2,-1.6,2.4,90 lev>5,0 ak>5,0,.75/3 h1>4,-2.4 h2>4,2.4 cam:4,2.2,8,1,1.1,0,6,2.4,8,3.4,1.1,0 ~steps:0:.6:8
@1:30 -h1 -h2 -lev ak@0,0,.3,90 &man*14,0,4.6,4.2,180,raise shake cam:-5,2.6,9,0,1.2,1,-4.4,2.4,8,0,1.2,1 ~shout:0:1 ~quake:.6:.7
@1:31 mans=bow cam:3,2,-3.6,0,1,2 ~wind:0:.6:7`,
  fall:`# at=4,-4 clear=12
& me 40 0 0; eli .8 -1.4 -20 sit
@1:32 to:miz,0,6 h17 fx:dust fx:dark,.35 &man*10,0,2,4,180,flee mans>>3,14 cam:-6,2.4,-7,0,1,2,-6,2.8,-6,1,1,6 ~run:0:.9:5 ~shout:0:.6 ~clash:0:.6
@1:33 -mans +sword=spear,1,1,1 +shoes,-1,1.4,1 +linen,0,.4,1 cam:3,1.4,4,0,.3,.6,3.6,2.2,5,0,.3,.6 ~wind:0:.7:7
@1:34 fx:none -spear -shoes -linen to:shil,5,-3 h16 &eli,-.05,-2.35,-40,sit eli@-.05,-2.35,-40,.3 cam:-2.4,1.7,1.4,0,1.0,-2 ~wind:0:.4:7 ~heart:.4:.5
@1:35 eli@0,-1,0 eli=0 &man3=run,3,8,200,cover run>1.6,1.4 &woman*5,-3,3,1.8,60,cover cam:-3,2,-3.4,.6,1.1,1.6 ~run:0:.7:3 ~murmur:2:.7
@1:36 -run -womans -eli h19 &me,0,1,0,bow me=pray cam:-2.4,1.7,4,0,1.1,1,-1.8,1.6,3.2,0,1.2,1 ~harp:.2:.6 ~wind:0:.3:7`,
  i_samuel1:`# at=0,6 clear=12 title
& me 0 -1 0; man*7 -2.4 2.6 2.4 150 slump; woman*5 2.8 2.8 1.8 200 cover
@2:0 to:rama,0,6 h17 +arkbox=ak,0,-1,1,0,.3 +curtain,0,-2.4,1 &pri1,1.6,-1,-30,pray cam:-3,1.9,4.4,0,.8,-.6,-2.6,1.7,3.6,0,.8,-.6 ~wind:0:.4:8
@2:1 -ak -curtain -pri1 to:miz,0,6 h9 &me,0,-1,0 &man*7,-2.4,2.6,2.4,150 &woman*5,2.8,2.8,1.8,200 me=give cam:-4,2.2,-4.4,0,1.2,0,-3,2,-3.6,0,1.2,0 ~murmur:0:.5:5`,
  mizpah:`# at=-14,8 clear=12
& me 1.6 .6 -90; iswo .4 2 -120; man*5 -2 3.6 1.8 180
@2:5 mans=throw iswo=throw +shards,-.8,1.6,1 shake cam:3.6,2,6,-1,1,1.4 ~woodbreak:.3:.8 ~rubble:1:.7
@2:7 -shards to:miz,0,-4 &me,0,0,0,raise &man*12,0,5,4,180 -iswo c:me ~shofar:.1:.4
@2:8 mans=0 cam:0,3.4,-6,0,1,4,0,4.6,-8,0,1,5 ~murmur:0:.6:5 ~steps:0:.6:5
@2:9 me=give c:me`,
  thunder:`# at=0,-3 clear=13
& me 0 -1 0; man*10 0 4 3.6 180; isr 1.4 1.4 200
: jar=j1 .8 -.4 1
@2:10 me=pour isr=pour cam:3.4,1.7,2.4,.4,.7,-.4,3,1.5,2,.4,.6,-.4 ~pour:.3:.9 ~splash:1.4:.4
@2:11 mans=bow isr=kneel me=pray c:isr
@2:12 isr=0 isr@30,0,0 mans=0 me=0 me=give cam:-3.6,2,-3.4,0,1.1,1.6 ~murmur:0:.4
@2:13 fx:dust cam:0,3,-7,0,1.4,30,0,2.6,-6,0,1.2,30 &guard*14,0,24,7,180 guards>0,16 ~march:0:.8:6 ~chariot:.4:.5
@2:14 isr=0 isr@1.4,1.4,200 isr=cover c:isr
@2:15 isr^me me=raise c:me
@2:16 me=0 me@.4,-1,180 me=raise +lamb,0,-3.2,1.2,90,1.2 isr@30,0,0 mans=kneel mans^180 cam:2.35,1.61,-3.9,0.4,1.24,-1.12,2.15,1.6,-3.62,0.4,1.24,-1.11 ~lamb:.2:.4 ~fire:0:.6:8 ~holy:2:.5
@2:17 fx:clouds,14,1 fx:dark,.4 fx:bolt shake to:miz,0,12 -lamb -me &guard*12,0,3,4,180,flee guards>>4,14 cam:-6,2.6,-5,0,2,5,-5,2.6,-4,1,1.6,8 ~thunder:0:1 ~quake:.4:.8 ~run:1:.8
@2:18 -guards &isr,0,0,20,raise fx:bolt cam:1.6,1.2,2.4,0,1.6,0 ~thunder:.2:.9
@2:19 fx:none fx:noclouds isr=point &man*10,0,-2,3.4,0 mans>>1,30 isr>>0,28 cam:-7,2.8,10,0,1,0,-8,3.4,10,0,1,19 ~shout:0:.8 ~run:0:.8:6`,
  stone:`# at=12,-10 clear=12
& me 1.4 .2 210; man*6 3.4 3.8 2.0 200; man2=a -1.6 -1 90; man4=b 2 -1.4 -90
: pillarstone=st .2 -1.6 1.05 0 -.9
@2:20 a=work b=work me=point st>.2,-1.6,0/2.4 cam:-3.4,1.8,3.4,.2,1,-1.2,-2.8,1.6,2.8,.2,1,-1.2 ~stone:.2:.9 ~stone:1.6:.7 ~rope:0:.4
@2:21 a=0 b=0 me=raise me^30 cam:1.8,1.4,2.8,.1,1.4,0 ~harp:.2:.7
@2:22 mans=bow a=kneel b=kneel me=0 cam:-2.0,1.3,2.6,.2,1.1,-1.6,-1.6,1.2,1.9,.2,1.2,-1.6 ~wind:0:.3:8
@2:23 -a -b -mans me^0 h17 cam:-2.6,2.4,-5.4,0,1.3,3,-3.2,3,-6.4,0,1.3,4 ~birds:0:.5:8
@2:24 to:beth,0,10 h9 &man*6,0,2,3,0,cheer &kid*4,1,5,2,180,dance &woman*4,-3,4,1.6,160,clap cam:4,2.2,9,0,1,2 ~cheer:.2:.5 ~kidlaugh:.6:.5
@2:25 -mans -kids -womans to:rama,2,-2 h16 &me,0,.6,180,pray &man*5,0,3.6,2.4,180,pray cam:-1.95,1.61,-2.31,0,1.25,0.48,-1.76,1.61,-2.03,0,1.25,0.47 ~fire:0:.4:8 ~harp:.3:.4`,
  king:`# at=5,4 clear=12
& me 0 -1 20; elder .6 1.6 200; man*8 0 4 2.6 180
@2:26 cam:-4,2,-3,0,1.1,1.6 ~murmur:0:.4:5
@2:31 -elder -mans to:rama,2,-1 h19 &me,0,.8,180,kneel fx:glow,0,6,-5,12,.5 cam:-1.95,1.14,-2.11,0,0.78,0.67,-1.76,1.14,-1.84,0,0.77,0.67 ~holy:0:.7:9
@2:32 fx:glow,0,6,-5,12,.01 to:rama,5,4 h10 &me,0,-1,20,point &elder,.6,1.6,200 &man*8,0,4,2.6,180 c:me
@2:33 elder=point mans=raise c:elder ~murmur:.2:.7
@2:34 me=look elder=0 mans=0 fx:glow,0,7,-5,14,.5 cam:-2.4,1.3,1.6,0,1.5,-1,-2.1,1.2,1.3,0,1.7,-1 ~holy:0:.6:4`,
  i_samuel2:`# at=2,-1 clear=12 h=20 title
& me 0 1 180 slump
@3:0 to:gil,0,2 h15 &saul,0,-1,0,point &man*6,-2,2,2.4,160 cam:4,2.2,6,0,1,0,3.4,2,5,.6,1,0 +sheep=s1,2,1,1,40 +sheep=s2,3,.2,1,-60 +sheep=s3,2.6,2,1,120 ~sheep:.2:.7 ~cow:1:.5
@3:1 -saul -mans -s1 -s2 -s3 to:rama,2,-1 h21 &me,0,.8,180,cover fx:glow,0,6,-5,12,.4 cam:-1.95,1.5,-2.18,0,1.14,0.6,-1.76,1.5,-1.91,0,1.14,0.6 ~holy:0:.7:7 ~wind:0:.4:7
@3:2 me=0 me=kneel h5.4 cam:1.7,1.13,-1.76,0,0.82,0.67,1.53,1.13,-1.52,0,0.81,0.68 ~crickets:0:.4:4 ~rooster:4:.4`,
  obey:`# at=0,-1 clear=12
& me -.8 .8 120; saul .9 -.2 -50; man*5 3.4 -3 2 -30
: sheep=s1 4 2 1 -80; sheep=s2 5 1 1 -40; sheep=s3 4.6 3 1 60
@3:6 saul=give c:saul ~sheep:.2:.7 ~cow:1.2:.4
@3:7 saul=0 me=raise c:me
@3:8 me=point c:me
@3:9 me=give fx:none cam:.8,1.4,2.8,-.6,1.35,.6,.5,1.35,2.4,-.6,1.4,.6 ~harp:.2:.5 ~sheep:.6:.3
@3:10 me=point c:me ~thunderfar:.4:.4
@3:11 saul=cover c:saul
@3:12 me=0 me^-120 c:me
@3:13 me>-2.2,1.6 saul>-1.3,1.1 saul=grab cam:-4,1.7,3.8,-1.6,1.1,1.2 ~steps:0:.4:2 ~tear:2:1
@3:14 saul=0 me^saul +linen=ln,-1.4,.9,.4 me=point c:me
@3:15 c:me ~wind:0:.4:7
@3:16 saul=give c:saul
@3:17 -ln saul=0 to:gil,0,-6 &saul,.8,.4,180,kneel &me,-1,1,180 &man*8,0,4.4,3,180,kneel cam:-4,2.4,5,0,.9,-.6 ~fire:0:.4:5 ~murmur:0:.3
@3:18 -saul -mans to:rama,0,8 h18 &me,0,0,180,slump me>0,-6 cam:3,2,5,0,1,-2,3.4,2.2,5.6,0,1,-4 ~steps:0:.4:7 ~wind:0:.5:8
@3:19 to:rama,2,-1 h20 &me,0,.8,180,cover me=kneel cam:-1.95,1.14,-2.12,0,0.77,0.67,-1.76,1.13,-1.84,0,0.77,0.68 ~wind:0:.4:5`,
  sons:`# at=0,-3 clear=12
& me -3 .4 60; jesse -1.8 -1.2 40; elia 3 .6 -90; man2 4.2 .9 -90; man4 5.4 1.2 -90; man5 6.6 1.4 -90; man7 7.6 2 -100; man8 8.4 2.8 -110; man9 9 3.6 -120
@3:28 me=raise cam:-4,2.4,6,1,1,.4,-3,2.2,6,2,1,.6 ~harp:.2:.4 ~fire:0:.3
@3:29 jesse=point c:jesse
@3:30 elia>-.6,.9 elia^me me^elia c:me
@3:31 fx:glow,-2,6,-3,12,.5 me=look cam:-1.2,1.3,2.8,-2.8,1.5,.4 ~holy:0:.7:5
@3:32 cam:2.2,2,4,-1.6,1.3,.4,1.6,1.8,3.6,-1.8,1.35,.4 ~holy:0:.7:7
@3:33 fx:glow,-2,6,-3,12,.01 elia>-1,5 man2>-.8,1 man4>.6,1.2 man5>1.8,1.4 cam:-5,1.9,4,0,1.1,.8,-4.6,1.8,3.6,-.4,1.1,.8 ~steps:0:.5:7
@3:34 -elia man2>-1.6,5 man4>-.4,5.4 man5>.8,5.6 man7>2,5.4 man8>3,5 man9>4,4.6 me=look c:me ~steps:0:.4:5
@3:35 me^jesse jesse^me c:me
@3:36 jesse=point c:jesse ~sheep:.4:.4
@3:37 me=point c:me
@3:38 jesse@-1,3,20 jesse=wave cam:-2.6,1.5,5.6,-1,1.3,3`,
  anoint:`# at=0,1 clear=12
& me 0 -1 0; jesse 2 -.4 -40; elia -2.6 0 60; man2 -3.4 1 80; man4 -3.2 2.2 100; man5 3.2 .8 -70; man7 3.4 2 -90; dav .4 9 180
: sheep=s1 1.6 9.6 1 200
@3:39 dav>.1,.5 s1>2.4,5 cam:2.6,1.5,-2.6,.3,1,3,1.6,1.4,-1.6,.1,1,1.4 ~run:0:.4:4 ~sheep:.5:.5
@3:40 fx:glow,0,6,-2,14,.6 dav^me me=look cam:-1.8,1.6,3,.1,1.1,0 ~holy:0:.8:4
@3:41 me=point cam:1.6,1.5,2.6,0,1.4,-.8
@3:42 dav=kneel me=pour +horn=hn,.05,-.3,.8,0,1.5 fx:glow,0,5,0,14,1 cam:3,1.8,3,.1,1,.1,2.2,1.5,2.4,.1,.95,.1 ~oilpour:.4:.9 ~holy:1:.8:9
@3:43 -hn me=0 me=give cam:1.4,1.5,2.6,0,1.4,-.9 ~harp:.2:.7
@3:44 dav=0 fx:glow,0,5,0,14,.01 me@1,3,0 me>1,14 dav=wave dav^0 jesse=wave jesse^0 cam:-2.6,1.9,-3,.6,1.1,4 ~steps:0:.5:4
@3:45 h18 -jesse -elia -man2 -man4 -man5 -man7 -dav me@0,0,0 me>0,9 cam:-3,2,12,0,1.1,2,-2.4,1.8,13,0,1.2,7 ~harp:0:.7:9 ~birds:0:.4:8`
 },
 Q:[[['밤에 부르심을 들은 사무엘은 뭐라고 대답했나요?','말씀하옵소서, 주의 종이 듣겠나이다','누구십니까','내일 오십시오'],['사무엘은 자기를 부른 사람이 누구인 줄 알았나요?','엘리','어머니 한나','홉니']],
  [['에벤에셀은 무슨 뜻인가요?','도움의 돌','큰 우물','높은 산'],['블레셋이 올라올 때 하나님은 무엇으로 도우셨나요?','큰 우레','눈보라','지진']],
  [['사무엘이 사울에게 제사보다 낫다고 한 것은?','순종','많은 금','큰 성전'],['하나님은 사람의 무엇을 보신다고 하셨나요?','중심(마음)','키','얼굴']]]
}
