{ /*CH*/{n:'마리아',sub:'나사렛의 처녀 · 예수님의 어머니',title:'주의 여종',place:'갈릴리 나사렛',look:{tunic:0x5f7ea6,sash:0xe0d2b0,cover:0xf2ead8,hair:0x2a1a10,skin:0xdcae88},
  intro:['갈릴리의 작은 마을, 나사렛.','나는 마리아.\n다윗의 자손 요셉과 약혼했다.','우물가의 물소리도, 골목의 웃음소리도\n여느 날과 다르지 않다.','그러나 오늘,\n하나님이 내게 말씀을 보내신다.'],
  pray:['"주의 여종이오니 말씀대로 내게 이루어지이다." — 누가복음 1장에서','"내 영혼이 주를 찬양하며." — 누가복음 1장에서','"마리아는 이 모든 말을 마음에 새기어 생각하니라." — 누가복음 2장에서']}/**/:0,tall:.93,
 cl:{linen:[0x6a8ab4,1,0xe0d2b0],cover:0xf4ecda,sash:0xdccfae},
 P:{jos:['요셉','m 7a6a4a - b m5a4632','마리아, 내가 곁에 있겠소.'],angel:['천사','m ffffff - p0 ae2c878','……'],eli:['엘리사벳','g 7a6a8a e0d0b8','어서 오너라, 마리아.'],inn:['여관 주인','m 8a5a3a - b a4a3020','방이 다 찼소.'],shp:['목자','m 8a7a5a 5a4a3a b s','구유의 아기를 뵈었습니다.'],wis:['박사','o 5a3a7a c9a03a m8a2a4a','그의 별을 보고 왔습니다.'],wis2:['박사','m 2f5a7a - b c m1f3a5a a c9a03a','……'],wis3:['박사','m 8a5a2a e8d8b0 b m6a2a2a','……'],herd:['헤롯 왕','m 6a2a4a - b c m3a1a3a a d9b04a','……'],sim:['시므온','o e8dcc0 - m6a5a8a s','주의 구원을 보았나이다.'],anna:['안나','g 6a6a7a e0dcd0','하나님께 감사드립니다.'],kin:['친족','w b0705a d8c0a0','같이 못 보았는데요.'],boy:['소년 예수','k f0e8d4 - p0 h3a2416','……'],tea:['선생','o 6a5a4a - m2f4a7d','참으로 놀라운 아이로다.'],jes:['예수님','m f0e8d4 - p0 b m7a3f38 h3a2416','……'],serv:['하인','m 9a8a6a -','포도주가 떨어졌어요.'],mas:['연회장','m 8a3a5a c9a03a b','즐거운 날입니다!'],joh:['요한','m 6a8a6a - m3a5a3a','어머니, 제가 모시겠습니다.'],pet:['베드로','m 5a6a8a - b m8a7a4a','우리와 함께 기도해요.']},
 guard:{tunic:0x7a2a22,cover:0x8a8a92,sash:0xc9a03a},
 A:{
  naz:{n:'갈릴리 나사렛',k:'hill',r:42,sp:[0,18],set:'house 0 -10 7 6 3.4 0 1; house -14 -2 6 5 3 1; house 15 -4 6 5 3 3 1; house -15 12 5 5 3 1; house 14 13 5 5 3 3; well 6 6 1.1; jar 7.8 7; planks 3.6 -5 1.2; logs 6.4 -8 .8; fire -5 3; wheat -22 4; bigtree 20 4 1',pc:'olive wheat olive rocks oak',shop:[-6,20],bed:[-14,3],pop:'hen 5 -3 6 3; goat 4 18 20 5; bird 6 0 6 8',crowd:[[-8,6],[9,3],[-6,14],[8,16]],
   npc:[['jos',4,-2,null,{c:'#1,@yes,!went'}],['jos',2,1,null,{id:'jos2',c:'#1,@went'}]]},
  room:{n:'마리아의 방',k:'town',like:'dhouse',room:[9,9,3.4],rr:3.2,sp:[0,2.6],set:'mat -2.6 1 1; jar 3 1.6 .8; lampstand 2.8 -3 .9',npc:[]},
  jud:{n:'유대 산골 · 사가랴의 집',k:'hill',r:38,sp:[0,16],set:'house 0 -10 9 7 3.6 0 1; house -15 -2 6 5 3 1; house 15 -4 6 5 3 3; well 7 4 1; fire -6 2; jar 4 -5.6; jar -4 -5.8; bush 5 -5; bigtree -12 12 1',pc:'olive oak olive rocks',pop:'hen 5 4 0 3; bird 5 0 4 8',crowd:[[8,8]],npc:[['eli',0,-3.4,null,{c:'#1'}]]},
  beth:{n:'베들레헴',k:'town',r:44,sp:[0,20],set:'house 8 -8 8 7 4 3 1; house -4 -18 6 5 3 0; house -16 4 6 5 3 1 1; house 17 8 6 5 3 3; house -17 16 5 5 3 1; stable -10 -8 1; haystraw -10 -8 1.2; well 4 6 1; fire 2 0; lamp 4 -4; jar 11 -3.6; signboard 5 -3 1',pc:'cart olive stall olive',shop:[16,18],bed:[-16,9],pop:'hen 4 4 10 3; goat 3 22 16 4',crowd:[[8,3],[12,2],[-5,12],[9,14],[-10,10]],
   npc:[['inn',5,-1.6,null,{c:'#2,!born'}],['shp',-6,-3,null,{c:'#2,@born,!mag'}],['jos',-5,-5,null,{id:'jos3',c:'#2,@mag'}]]},
  field:{n:'베들레헴 들판',k:'hill',r:34,sp:[0,12],set:'fire 0 0 1.1; rock 7 -3 1.6; rock -8 -4 1.4; bigtree -14 4 1',pc:'olive rocks olive',npc:[]},
  pal:{n:'헤롯의 궁',k:'city',like:'hall',room:[16,16,6.4],rr:7,sp:[0,5],set:'throne 0 -4.6 1.1; torch -4 -5 1; torch 4 -5 1',npc:[]},
  temp:{n:'예루살렘 성전',k:'city',r:44,sp:[0,20],set:'temple 0 -20 1; altar -10 0 1.2; altarfire -10 0 1.2; pillar -4 -8 5; pillar 4 -8 5; pillar -9 -8 5; pillar 9 -8 5; lamp -6 -7; lamp 6 -7; wall -28 22 -5 22 4; wall 5 22 28 22 4',pc:'columns palms columns stall',shop:[14,16],bed:[-16,16],pop:'bird 8 0 6 10',crowd:[[-8,8],[8,8],[-6,14],[10,12],[13,3]],npc:[]},
  road:{n:'갈릴리로 가는 길',k:'dry',r:38,sp:[0,14],set:'rock -8 -4 1.6; rock 9 -6 1.5; tentbig -12 4 1; tentbig 11 5 1; fire 0 0 1; bush 5 8; bush -5 9',pc:'olive rocks acacia rocks',shop:[8,14],bed:[-12,4.6],pop:'goat 3 14 14 4; camel 2 -16 12 4',crowd:[[-5,3],[5,4],[-3,8],[4,-4]],npc:[['kin',3,4,null,{c:'#3,!found'}]]},
  cana:{n:'가나의 혼인 잔치',k:'town',r:36,sp:[0,14],set:'house 0 -12 10 7 4 0 1; house -15 0 6 5 3 1; house 15 0 6 5 3 3; banquet -5 -2 1; banquet 5 -2 1; sixjars 9 6 1.2; lamp -4 -6; lamp 4 -6; booth 0 -5 1.6; bigtree -14 12 1',pc:'olive stall olive',shop:[12,14],bed:[-15,4],pop:'hen 3 -8 8 3; bird 5 0 4 8',crowd:[[-6,2],[-3,1],[5,1],[7,-4],[-7,-4],[3,-5]],
   npc:[['serv',7,4,null,{c:'#3,@found,!wine'}],['jes',-1,3,null,{c:'#3,@found,!wine'}]]},
  gol:{n:'예루살렘 성 밖 언덕',k:'dry',r:36,sp:[0,16],set:'threecross 0 -14 1.2; rock -8 -10 2; rock 9 -11 2.2; rock 5 -6 1; city -30 20 1; bush -6 3',pc:'rocks olive rocks',npc:[]},
  up:{n:'예루살렘 다락방',k:'town',like:'dhouse',room:[14,12,4],rr:5,sp:[0,3.6],set:'longtable 0 -3 .9; lampstand -5 -4 1; lampstand 5 -4 1; mat -3 2 1; mat 3 2 1',npc:[]}
 },
 C:[
  {n:'주의 여종',a:'naz',rw:10,ret:['naz',0,14,3.14],end:'임마누엘, 하나님이 우리와 함께 계시다.',s:[
   {t:'collect',kind:'jar',pts:[[7,8],[8,4.6]],l:'물 긷기',noun:'물동이',o:'우물에서 물 긷기',go:['room',0,2.4,3.14]},
   {t:'act',a:'room',at:[0,-.6],r:2.8,l:'조용히 기도하기',o:'방에서 기도하기',cut:'angel'},
   {t:'voice',a:'room',at:[.6,.4],r:3,l:'천사의 말 듣기',who:'천사',o:'천사에게 대답하기',p:['@1:7'],q:[['@1:8',1,3],['저는 할 수 없습니다',0]],wrong:'(하나님께는 능하지 못하실 일이 없다고 하셨다.)',cut:'leave',set:'yes',go:['naz',0,4,0]},
   {t:'talk',a:'naz',npc:'jos',o:'요셉의 이야기 듣기',p:['@1:10','@1:11'],y:'(말없이 요셉을 바라본다)'},
   {t:'talk',a:'naz',npc:'jos',o:'요셉이 꾼 꿈 이야기 듣기',p:['@1:12','@1:13'],y:'@1:14',cut:'togo',go:['jud',0,12,3.14]},
   {t:'talk',a:'jud',npc:'eli',o:'친족 엘리사벳에게 문안하기',p:['@1:21','@1:22'],y:'하나님께서 큰일을 행하셨어요',cut:'magnif',set:'went',go:['naz',0,8,3.14]},
   {t:'talk',a:'naz',npc:'jos2',o:'집으로 돌아와 요셉 만나기',p:['@1:32'],y:'네, 요셉. 함께 가요',cut:'wed'}]},
  {n:'베들레헴의 밤',a:'beth',rw:14,ret:['naz',0,14,3.14],end:'아기는 자라며 강하여지고 지혜가 충만하였으며, 하나님의 은혜가 그의 위에 있었다.',s:[
   {t:'talk',npc:'inn',o:'여관 주인에게 방을 부탁하기',p:['@2:4'],y:'괜찮아요. 그곳이라도 감사합니다'},
   {t:'collect',kind:'wood',pts:[[-4,4],[3,3]],l:'짚과 땔감 모으기',noun:'짚',o:'마구간에 깔 짚과 땔감 모으기'},
   {t:'act',at:[-8,-4],r:4,l:'마구간에서 쉬기',o:'짐승 우리로 들어가기',cut:'birth',set:'born'},
   {t:'talk',npc:'shp',o:'달려온 목자의 이야기 듣기',p:['@2:15','@2:16'],y:'(그 말을 마음에 깊이 새긴다)',cut:'magi',set:'mag',go:['temp',0,18,3.14]},
   {t:'act',a:'temp',at:[0,4],r:4,l:'아기를 하나님께 드리기',o:'성전에 올라가 아기를 주께 드리기',cut:'simeon',go:['beth',-4,2,3.14]},
   {t:'talk',a:'beth',npc:'jos3',o:'급히 깨우는 요셉의 말 듣기',p:['@2:35','@2:36'],y:'지금 바로 떠나요',cut:'flight'}]},
  {n:'나사렛에서 십자가까지',a:'road',rw:18,ret:['naz',0,14,3.14],end:'"모든 말씀이 한 가지도 헛되지 않았습니다."',s:[
   {t:'talk',npc:'kin',o:'일행에게 예수를 보았는지 묻기',p:['마리아, 얼굴이 왜 그래요?'],y:'@3:1'},
   {t:'talk',npc:'kin',o:'친족의 대답 듣기',p:['@3:2'],y:'예루살렘으로 돌아가 찾아야겠어요',cut:'search',set:'found',go:['cana',0,12,3.14]},
   {t:'talk',a:'cana',npc:'jes',o:'잔치 자리의 예수께 알리기',p:['(잔치 자리에서 어머니를 돌아보신다)'],y:'@3:12',cut:'hour'},
   {t:'talk',a:'cana',npc:'serv',o:'하인들에게 부탁하기',p:['어떡하죠? 손님은 아직 많은데 포도주가 떨어졌어요.'],q:[['@3:14',1,3],['잔치를 끝내라고 하여라',0]],wrong:'(그에게 맡기면 된다. 나는 그가 누구인지 안다.)',cut:'wine',set:'wine',go:['gol',0,14,3.14]},
   {t:'act',a:'gol',at:[0,4],r:4.4,l:'십자가 곁에 서기',o:'사랑하는 아들 곁으로 가기',cut:'cross',go:['up',0,3.4,3.14]},
   {t:'act',a:'up',at:[0,0],r:3.6,l:'제자들과 함께 기도하기',o:'다락방에서 마음을 같이하여 기도하기',cut:'upper'}]}
 ],
 S:{
  i_mary0:`# at=4,8 clear=12 h=7.6 title
& me 1 -.6 90 work; woman*3 -2 .4 1.2 60
@1:0 cam:-4,2.4,4.6,0,1.2,-1,-3.2,2.2,3.8,.4,1.2,-1 ~birds:0:.6:9 ~splash:.6:.3 ~rooster:1:.3`,
  angel:`# at=0,0 clear=4 h=12
& me -.3 .6 180 kneel
@1:1 fx:glow,1.2,2.4,-2,3.4,1 &angel,1.2,-1.6,-30,raise cam:-2.4,1.6,2.8,.4,1.1,-.6,-2.1,1.5,2.4,.4,1.15,-.6 ~holy:0:.8:7
@1:2 me=0 me=hug cam:1.4,1.5,-1.4,-.3,1.3,.6,1.1,1.45,-1,-.3,1.35,.6 ~heart:0:.4 ~harp:0:.4
@1:3 c:me
@1:4 angel=0 angel=give c:angel ~holy:0:.5:9
@1:5 angel=raise cam:-1.9,1.5,1.9,.6,1.35,-1.2,-1.6,1.45,1.5,.7,1.4,-1.3 ~holy:0:.6:9 ~harp:.4:.5
@1:6 me=0 me=look c:me ~harp:0:.3`,
  leave:`# at=0,0 clear=4 h=12
& me -.3 .6 160 pray; angel 1.2 -1.6 -30
@1:9 fx:glow,1.2,2.4,-2,3.4,.8 angel>3.4,-3 cam:-1.11,1.36,-2.7,-0.26,1.01,0.49,-1.03,1.36,-2.38,-0.26,1.01,0.48 ~holy:0:.6:5
- t3 -angel fx:none c:me ~harp:0:.6`,
  togo:`# area=naz at=0,2 clear=12 h=9
& me 0 0 200
@1:15 me=look c:me ~harp:0:.4:8
@1:16 cam:-2.4,1.7,-2.4,0,1.3,0,-2,1.6,-2,0,1.35,0 ~birds:0:.4:8
@1:17 me=0 to:jud,-4,12 h8 +donkey=d1,1.2,.4,1,180 &me,0,0,180 me>0,-7 d1>1.2,-6.6 cam:-4,2.2,4,0,1.3,-1,-3.6,2.2,1,0,1.3,-6 ~steps:0:.6:7 ~birds:0:.5:9 ~hoof:0:.3:6
@1:18 -d1 me@0,0,0 me=raise c:me ~harp:0:.5:7`,
  magnif:`# area=jud at=0,0 clear=12 h=10
& eli 1 -2 -60; me -.6 -1.6 100
@1:20 eli=raise cam:-3,1.9,1.6,.2,1.2,-1.8,-2.6,1.8,1.2,.3,1.2,-1.8 ~harp:0:.6:8 ~holy:.6:.3
@1:23 eli=give c:eli
@1:24 eli=0 me^0 me=raise c:me ~harp:0:.6:9
@1:25 me=0 me=pray cam:-2.4,1.6,1,-.6,1.2,-1.6,-2,1.5,.6,-.6,1.25,-1.6 ~harp:0:.6:9
@1:26 me=0 me=raise fx:glow,0,6,-6,12,.5 cam:1.8,1.4,1.4,-.4,1.4,-1.6,2.2,1.2,2,-.4,1.8,-1.6 ~holy:0:.5:9 ~harp:0:.5:9
@1:28 fx:none me=0 me=give cam:-3.6,2.4,3.6,0,1.2,-1.6,-4.2,3,5,0,1.2,-1.6 ~harp:0:.6:9 ~birds:0:.4:9
@1:29 me=0 me=raise c:me ~harp:0:.5:9
@1:30 me=hug eli=hug me@0,-1.7,100 eli@.55,-1.8,-80 cam:3,1.9,2,.3,1.2,-1.8,3.4,2.1,2.8,.3,1.2,-1.8 ~wind:0:.3`,
  wed:`# area=naz at=0,2 clear=12 h=17
& me -.7 0 80; jos .8 .1 -90; woman*6 -4 2 1.8 120 clap; man*6 4 2 1.8 -120 clap
@1:31 cam:-3,2,4.6,0,1.2,0,-2.4,1.9,3.8,0,1.25,0 ~tamb:0:.5:7 ~harp:0:.5:8 ~cheer:.4:.4
@1:33 h19 -womans -mans jos=give +lampsmall=l1,-1,1,1.6 +lampsmall=l2,1.2,1,1.6 cam:2.4,1.7,2.8,0,1.2,0,2,1.6,2.3,0,1.25,0 ~harp:0:.5:9 ~crickets:0:.4:9
@1:34 jos=0 me=gaze jos=gaze fx:glow,0,9,-8,14,.5 cam:-1,1.2,3.8,0,2,-2,-1,1,4.2,0,3.4,-4 ~holy:0:.6:9
@1:35 me=0 jos=0 c:me ~harp:0:.6:7`,
  i_mary1:`# at=0,18 clear=12 h=17.6 title
& me 0 2 180 sit; jos 1.2 1.4 180
: donkey=d1 0 2 1 180
@2:0 to:pal,0,0 -me -jos -d1 &herd,0,-3.6,0,sit herd@0,-3.7,0,.5 &guard2,-2.4,-2.6,20 &guard3,2.4,-2.6,-20 &man4,.8,-.6,190,held +scroll=sc,.75,-1.1,1,0,1.1 cam:-2.6,2,2.4,0,1.3,-2.6,-2.1,1.9,1.8,0,1.3,-2.8 ~trumpets:.2:.5 ~scroll:1:.5
@2:1 -herd -guard2 -guard3 -man4 -sc to:beth,0,22 +donkey=d1,0,6,1,180 &me,0,6,180,sit me@0,6,180,1.0 &jos,1.2,5,180 me>0,-1 d1>0,-1 jos>1.2,-2 cam:-4,2.2,-3,0,1.3,4,-4,2.1,-4,0,1.3,1 ~hoof:0:.6:7 ~wind:0:.4:9
@2:2 c:me ~harp:0:.5:9 ~wind:0:.3
@2:3 -d1 to:beth,4,1 &me,-.9,.4,120,hug &jos,.2,-.6,140,give &inn,1,-2,-30 cam:-2.4,1.8,1.8,.4,1.3,-1,-2,1.7,1.3,.4,1.35,-1.2 ~door:.1:.6 ~murmur:0:.4`,
  birth:`# at=-10,-8 clear=0 h=18.3
& me -.4 1.4 60 sitg; jos .9 .9 -100 kneel
: manger=mg .2 .4 1; lampsmall=lm 1.5 .1 1.6 0 .9; donkey=dk -2.2 -.6 1 60; cow=cw 2.4 -.8 1 -60; sheep=s1 3 2.2 1 -100
@2:5 -mg cam:-3.4,2,6,0,1.2,0,-2.8,1.9,5,0,1.2,0 fx:glow,0,2.5,-1.6,4,.7 ~crickets:0:.6:7 ~donkey:.6:.4
@2:6 h19 +star=st,0,-12,1,0,11 cam:-1,1.7,8.4,0,2.8,-1,-.8,1.6,7.4,0,2.6,-1 ~harp:0:.6:7 ~baby:2.4:.6
@2:7 +manger=mg,.2,.4,1 me=0 me=kneel me@-.5,.9,120 jos@1.2,-.3,-120 fx:none h18 cam:1.7,1.9,2.9,.1,.8,.3,1.3,1.6,2.3,.1,.8,.3 ~harp:0:.7:9 ~cloth:.4:.4
@2:8 c:me ~harp:0:.6:8 ~baby:1:.3
@2:9 -me -jos to:field,0,2 h21 &shp,-1.2,.4,60,sitg &shp=sb,1.1,1,-60,sitg &man4,.2,2,180 +sheep=a1,3,-1,1 +sheep=a2,4,.6,1,40 +sheep=a3,-3.4,-1.6,1,80 +sheep=a4,2,-3,1,10 &angel,0,-4,0,raise angel@0,-4,0,2.6 fx:glow,0,6,-5,12,1 man4=cover cam:-3.6,2,5.6,0,1.8,-1,-3,1.8,4.8,0,2.2,-2 ~sheep:0:.4 ~holy:.4:.9:8
@2:10 angel=0 angel=give shp=0 shp=kneel sb=0 sb=kneel cam:1.6,2.4,1,0,3.8,-4,1.3,2.4,.4,0,3.9,-4 ~holy:0:.5:9
@2:11 cam:-2.2,1.5,-1.8,0,1,1,-1.8,1.5,-1.4,0,1,1 ~holy:0:.5:9 ~harp:.4:.5
@2:12 &angel*9=ch,0,-7,4.6,0,raise ch@0,-7,0,4 man4=0 man4=raise cam:-0.67,1.59,-0.53,0.2,1.31,1.87,-0.59,1.58,-0.29,0.2,1.31,1.88 ~holy:0:1:9 ~trumpets:.4:.4
@2:13 cam:0,2.6,2,0,4.8,-7,0,2.4,3.4,0,5,-7 ~holy:0:.9:9 ~harp:0:.8:9 ~cheer:1:.3
@2:14 -ch -angel fx:glow,0,9,-10,8,.3 shp=0 sb=0 man4=0 shp=point cam:-2.8,1.8,3.4,-.4,1.3,.6,-2.4,1.7,2.8,-.4,1.35,.6 ~sheep:.4:.5 ~run:2:.4`,
  magi:`# area=beth at=-10,-8 clear=0 h=18.3
& me -.5 .9 120 kneel; jos .9 .9 -100; shp -1.8 2.6 160 kneel; man4 0 3 180 kneel; kid3 1.6 2.8 200 kneel
: manger=mg .2 .4 1; lampsmall=lm 1.5 .1 1.6 0 .9; sheep=s1 -2.6 3.4 1 100; lamb=l1 2.4 2.2 1 -100
@2:17 fx:glow,0,2.5,-1.6,4,.7 ~harp:0:.7:9 ~lamb:.6:.3 c:me
@2:18 -me -jos -shp -man4 -kid3 -mg -lm -s1 -l1 to:temp,0,14 h17.6 &wis,0,0,180 &wis2,-1.6,1,180 &wis3,1.6,1,180 +camel=c1,-3,3,1,180 +camel=c2,3,3.4,1,180 wis>0,-6 wis2>-1.6,-5 wis3>1.6,-5 c1>-3,-3 c2>3,-3 cam:-5,2.4,-7,0,1.4,0,-5,2.3,-9,0,1.4,-4 ~camels:.2:.8 ~steps:0:.4:7
@2:19 wis=point c:wis ~murmur:0:.4
@2:20 -wis -wis2 -wis3 -c1 -c2 to:pal,0,0 h12 &herd,0,-3.6,0,sit herd@0,-3.7,0,.5 &tea,1.4,-1.4,-150,held &man5,-1.4,-1.2,150 +scroll=sc,1.2,-1.8,1,30,1.1 cam:-2.6,2,2,0,1.3,-2.6,-2.1,1.9,1.4,0,1.35,-2.8 ~scroll:.4:.5 ~murmur:0:.5
@2:21 herd=give c:herd ~thunderfar:.6:.4
@2:22 -herd -tea -man5 -sc to:field,0,6 h22 fx:none &wis,0,0,180,point &wis2,-1.4,.6,180 &wis3,1.5,.7,180 +camel=c1,-3.4,1,1,180 +camel=c2,3.6,1.2,1,180 +star=st,0,-20,1.8,0,14 cam:-1,1.8,5,0,2.6,-3,-1,1.5,4.4,0,3.6,-5 ~harp:0:.7:8 ~wind:0:.3
@2:23 -c1 -c2 -st to:room,0,0 h12 &me,0,-1.8,0,sitg +swaddle=bb,.05,-1.4,1,90,.62 &jos,-1.5,-1.8,20 &wis,-.3,.9,180,kneel &wis2,-1.6,1,160,kneel &wis3,1.1,1,200,kneel +coins=co,-.3,.1,1,0,.12 +cup=c1,.5,.2,1.4,0,.1 +jar=j1,.9,.3,.5,0,.1 cam:2.8,2.1,2.6,0,.7,-.6,2.4,1.9,2.1,0,.7,-.6 fx:glow,0,2,-1.6,3,.5 ~harp:0:.7:9 ~coins:.6:.5
@2:24 -me -bb -jos -co -c1 -j1 to:field,0,4 h5.4 fx:none &wis,0,0,120 &wis2,-1.4,.6,120 &wis3,1.5,.7,120 +camel=c1,-3,1,1,120 wis>10,-6 wis2>9,-5 wis3>11,-5 c1>8,-4 cam:-4,2.4,4,0,1.3,0,-4,2.8,4.6,3,1.3,-2 ~camels:0:.6 ~steps:0:.4:7`,
  simeon:`# area=temp at=0,4 clear=12 h=10
& me 0 1 180 hug; jos 1.2 1.2 180; sim -.4 -5 0
: swaddle=bb 0 .7 1 90 1.02; dove=d1 1.2 .8 .55 180 1.15
@2:25 cam:-3.4,2,5,0,1.4,-1,-2.8,1.9,4,0,1.6,-3 ~murmur:0:.4 ~birds:0:.4:9
@2:26 jos=give cam:3,1.7,-1.6,.9,1.2,1.1,2.5,1.6,-1.2,.9,1.2,1.1 ~birds:0:.5
@2:27 sim>0,-1 cam:-2.8,1.9,-3.8,-.2,1.3,-2,-2.6,1.8,-3,0,1.3,-1 ~steps:0:.4:4 ~harp:0:.4:9
@2:28 bb@0,-.62,90,1.05 sim=hug me=0 me=look cam:2.2,1.7,-1.4,0,1.3,-.8,1.8,1.6,-1.2,0,1.3,-.8 ~harp:0:.6:7 ~baby:.6:.3
@2:29 fx:glow,0,6,-4,9,.5 c:sim ~holy:0:.5:9
@2:30 cam:-2.2,1.6,.4,0,1.35,-.8,-1.8,1.55,.1,0,1.4,-.8 ~holy:0:.6:9 ~harp:0:.4
@2:32 fx:none sim^me c:sim ~heart:.4:.5
@2:31 bb@0,.7,90,1.02 sim=0 me=hug c:me ~harp:0:.4
@2:33 &anna,1.4,-1,-20,raise &woman*4,3,2,1.2,-120 cam:-2.6,1.9,2.6,.8,1.2,-.6,-2.2,1.8,2,.9,1.2,-.8 ~harp:0:.5:8`,
  flight:`# area=beth at=-5,-2 clear=12 h=21
& jos -1 0 60; me .6 .2 -80 hug
: swaddle=bb .35 .15 1 90 1.02; donkey=d1 2.4 -1 1 90
@2:37 cam:-3,1.8,3.4,.2,1.2,0,-2.6,1.7,2.8,.4,1.2,0 ~crickets:0:.6:8 ~cloth:.4:.6
@2:38 -bb -jos -me -d1 to:field,0,4 h22 +donkey=d1,-6,0,1,90 &me,-6,0,90,sit me@-6,0,90,1.0 &jos,-4.6,.6,90 +star=st,6,-22,1.2,0,13 me>4,0 d1>4,0 jos>5.4,.6 cam:0,2,6,-3,1.3,0,1,2,6.4,2,1.3,0 fx:glow,0,9,-8,14,.35 ~hoof:0:.6:8 ~wind:0:.6:9 ~harp:0:.4:9
@2:39 -st -me -jos -d1 fx:none to:road,0,4 h17 &me,-.6,0,40,sitg &jos,1,-.4,-20,work &kid2=ch,.4,1,180 +pillar=p1,-5,-6,5 +pillar=p2,-2,-6.4,5 +pillar=p3,3,-6.4,5 +planks=pk,1.6,-1,1 cam:-3,2,4.4,.2,1.1,-.4,-2.6,1.9,3.8,.2,1.2,-.6 ~hammer:.6:.3 ~harp:0:.4:9
@2:41 -me -ch h21 jos=0 jos=lie &angel,1,-3,0,give fx:glow,1,3,-3.4,5,1 cam:-2.4,1.7,2,.8,.9,-1.6,-2,1.6,1.6,.9,1,-1.8 ~holy:0:.7:7
@2:42 -angel -p1 -p2 -p3 -pk fx:none to:naz,0,8 h9 +donkey=d1,0,6,1,180 &me,0,6,180,sit me@0,6,180,1.0 &jos,1.2,5.4,180 &kid2=ch,-1.2,5,180 me>0,-1 d1>0,-1 jos>1.2,-2 ch>-1.2,-2 cam:-4,2.2,-4,0,1.3,3,-4,2.1,-5,0,1.3,1 ~hoof:0:.5:7 ~birds:0:.5:9
@2:43 -d1 me@-1.4,-1,60,0 me=sitg jos@1.6,-2,-60 jos=work ch=0 ch@.4,-.2,40 ch=raise +planks=pk,2,-2.6,1 cam:-2.6,1.8,3,.2,1,-1,-2.2,1.7,2.4,.2,1,-1 fx:glow,.4,5,-3,8,.35 ~hammer:.4:.4 ~kidlaugh:1:.5 ~harp:0:.6:9`,
  i_mary2:`# at=0,8 clear=13 h=17 title
& me -.6 0 180; jos .8 .2 180; man*6 -3 3 2 180; woman*6 3 3 2 180
: donkey=d1 -2.4 1 1 180
@3:0 me>-.6,-4 jos>.8,-4 mans>-3,-1 womans>3,-1 d1>-2.4,-3 cam:-4.4,2.4,-7,0,1.3,1,-4.6,2.3,-8,0,1.3,-1 ~steps:0:.6:8 ~murmur:0:.5:8
@3:4 to:temp,0,4 h10 -me -jos -mans -womans -d1 &boy,0,0,180,look cam:-2.4,1.5,3,0,1.3,-1,-2,1.4,2.4,0,1.8,-3 ~birds:0:.4:9 ~harp:0:.4:9`,
  search:`# at=0,4 clear=12 h=18
& me -.4 0 200 look; jos .9 .2 170 look; woman*3 3 2 1.2 -100
@3:3 me>-2,-6 jos>-.8,-6 >> cam:3,2,4,0,1.3,0,3,2.1,2,-1,1.3,-4 ~run:0:.6:4 ~heart:.4:.5
@3:5 -me -jos -womans to:temp,0,-2 h11 &boy,0,0,0,sitg &tea,-1.6,.6,110,sitg &tea=t2,1.7,.5,-110,sitg &man4,-1.2,1.9,150,sitg &elder2,1.3,2,-150,sitg cam:-3,2,4.6,0,.9,.6,-2.4,1.8,3.8,0,.9,.6 ~murmur:0:.4 ~harp:0:.4:9
@3:6 boy=0 boy=give tea=raise c:boy ~murmur:.4:.5
@3:7 boy=0 &me,1,4.4,200 &jos,2.2,4.8,200 me>.5,2.4 me=give/1.4 cam:-2,1.6,-1,.5,1.2,2.4,-1.6,1.5,-.8,.5,1.25,2.2 ~steps:0:.4:2
@3:8 boy@0,.8,20 boy=look c:boy ~harp:0:.5:8
@3:9 me=0 c:me ~harp:0:.3
@3:10 -tea -t2 -man4 -elder2 to:naz,0,6 h17.6 &me,-1.2,0,170 &jos,1.2,.2,180 &boy,0,.3,180 me>-1.2,-5 jos>1.2,-5 boy>0,-5 cam:-3,2,4,0,1.2,0,-2.6,2.2,3,0,1.2,-4 ~steps:0:.5:8 ~harp:0:.6:9 ~birds:0:.4:9`,
  hour:`# area=cana at=0,3 clear=12 h=17.4
& me -.7 0 80; jes .7 .1 -90; man*6 -4 -3 2 60 eat; woman*4 4 -3 2 -60 clap; mas 2 -4 0
@3:11 cam:-3.4,2.2,5,0,1.2,-1,-2.8,2,4.2,0,1.25,-1 ~tamb:0:.6:7 ~murmur:0:.5:9 ~harp:0:.4
@3:13 c:jes ~harp:0:.4:7`,
  wine:`# area=cana at=9,6 clear=8 h=18
& jes -1.6 1.4 120 give; serv .8 2 -160 pour; serv=s2 -.8 2.2 170 pour; serv=s3 1.8 1 -130 pour; me -2.8 1.2 100
@3:15 cam:-2.8,2,4.6,.2,.9,.4,-2.2,1.8,3.8,.3,.9,.4 ~pots:.2:.4 ~harp:0:.3
@3:16 c:jes
@3:17 jes=0 jes=point cam:1,2,3.4,0,.8,.4,.8,1.8,2.8,0,.8,.4 fx:glow,0,3,0,4,.4/1.4 ~pour:0:.9 ~splash:.8:.6 ~holy:2:.4
@3:18 -jes -me -s2 -s3 fx:none to:cana,2,-3 &mas,0,0,40,eat &serv,1,.8,-140,give +cup=c1,.25,.35,.5,0,1.25 cam:-1.4,1.7,2.6,.4,1.3,.3,-1,1.6,2.1,.4,1.3,.3 ~pour:.2:.4 ~murmur:0:.4
@3:19 -c1 mas=0 mas=raise c:mas ~laugh:1:.4
@3:20 -mas -serv to:cana,0,4 h18.6 &jes,0,0,0 &pet,-1.4,.8,150,pray &joh,1.4,.8,-150,pray &man*4,0,2.4,1.6,180,look cam:-3,2,-2.6,0,1.2,.8,-2.6,1.9,-2.2,0,1.25,.6 fx:glow,0,5,-3,9,.4 ~harp:0:.7:9 ~holy:.4:.4
@3:21 -pet -joh -mans fx:none to:naz,0,-2 h11 &jes,0,-1,0,give &man*9,0,1.4,2.2,180,sitg &woman*5,-3,1.2,1.4,140,sitg &me,4.4,3.4,-130,look &man5=br,5.4,3,-130 cam:3.6,2.1,5,.4,1.1,0,3.2,2,4.4,.2,1.1,0 ~murmur:0:.4
@3:22 cam:-2.6,1.8,-2.6,1.6,1.1,1.6,-2.2,1.7,-2.2,1.8,1.1,1.8 ~murmur:.4:.5
@3:23 jes=0 c:jes
@3:25 jes=raise cam:-1.6,1.7,2.8,0,1.4,-1,-1.3,1.6,2.2,0,1.45,-1 ~harp:0:.6:9`,
  cross:`# at=0,2 clear=0 h=15.4
& me -.6 0 180 hug; joh .7 .1 180; woman2=w1 -1.6 .5 180 pray; woman3=w2 -2.4 .2 170 cover; woman4=w3 1.8 .6 190 kneel; guard2 5 -8 0; guard3 -5 -8 0
@3:26 fx:clouds,13,1 fx:dark,.12 cam:-3,1.6,6,0,2.6,-6,-2.6,1.5,5,0,3,-8 ~wind:0:.8:9 ~thunderfar:.6:.5
@3:27 cam:2.6,1.7,-2.8,0,1.3,0,2.2,1.6,-2.4,0,1.3,0 ~wind:0:.6:9 ~heart:.2:.4
@3:28 fx:glow,0,8,-15,8,.35 c:me ~wind:0:.5:8 ~harp:0:.4:8
@3:29 c:joh ~wind:0:.5:7
@3:30 joh^me joh=hug me=0 me=slump cam:-2.2,1.7,2.8,0,1.2,0,-2.6,2,3.8,0,1.4,-1 ~harp:0:.5:9 ~wind:0:.4:9`,
  upper:`# at=0,0 clear=6 h=13
& me 0 -.6 0; pet 1.6 -.4 -20; joh -1.5 -.4 20; man*8 0 2.2 2.4 180; woman*4 -3.4 1 1.2 120
@3:31 to:gol,-10,8 h9 -me -pet -joh -mans -womans &man*11,0,0,2.4,180,gaze fx:glow,0,10,-6,14,.9 fx:clouds,16,.7 cam:-3,1.6,5,0,2.6,-1,-3,1.4,5.6,0,4.4,-3 ~holy:0:.9:9 ~harp:.4:.6
@3:32 -mans fx:none to:up,0,0 h13 &me,0,-.6,0,look &pet,1.6,-.4,-20 &joh,-1.5,-.4,20 &man*8,0,2.2,2.4,180 &woman*4,-3.4,1,1.2,120 cam:3.6,2,4,0,1.1,.4,3.2,1.9,3.4,0,1.15,.4 ~murmur:0:.4 ~door:.2:.4
@3:33 me=0 me=kneel pet=kneel joh=kneel mans=kneel womans=kneel cam:1.82,0.87,0.57,0,0.64,-0.48,1.64,0.86,0.47,0,0.65,-0.48 fx:glow,0,3,-1,6,.5 ~harp:0:.6:9 ~holy:.6:.4
@3:34 me=0 me=raise c:me ~harp:0:.7:9 ~holy:0:.4:9`
 },
 Q:[[['마리아에게 하나님의 말씀을 전한 천사는 누구인가요?','가브리엘','미가엘','이름을 알 수 없다'],['임마누엘은 무슨 뜻인가요?','하나님이 우리와 함께 계시다','하나님은 강하시다','평안하여라']],
  [['아기 예수님은 어디에 누이셨나요?','구유','왕의 침대','배'],['동방의 박사들은 무엇을 보고 찾아왔나요?','별','무지개','불기둥']],
  [['열두 살 예수님은 어디에 계셨나요?','성전','시장','배 위'],['마리아는 가나의 하인들에게 무엇이라 했나요?','그가 시키는 대로 하여라','집으로 돌아가라','포도주를 사 오너라']]]
}
