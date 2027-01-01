{ /*CH*/{n:'히스기야',sub:'유다의 왕',title:'여호와를 의지한 왕',place:'예루살렘',look:{tunic:0xe8dcc0,sash:0xb8903a,hair:0x2a1a10,beard:true,mantle:0x2f4a7d,skin:0xd9a87a},
  intro:['남유다의 도성, 예루살렘.','나는 히스기야.\n스물다섯 살에 왕이 되었다.','아버지 아하스는 성전 문을 닫고\n우상을 섬겼다.','이제 닫힌 문을 다시 열 때다.'],
  pray:['"여호와께서 보시기에 정직하게 행하여." — 열왕기하 18장에서','"우리와 함께하시는 이가 그와 함께하는 자보다 크니." — 역대하 32장에서','"내가 네 기도를 들었고 네 눈물을 보았노라." — 열왕기하 20장에서']}/**/:0,
 cl:{linen:[0xe8dcc0,1,0xb8903a],mantle:[0x3a5a96,2,0x1f2f57,0xd9b04a],sash:0xb8903a},
 P:{hez2:['히스기야','m e8e0d0 - b Hhezekiah',''],off:['신하','m 6a5a8a 8a5a3a b m3a3a5a','왕이여, 말씀하십시오.'],lev:['레위 사람','m f0e8d6 e8dcc0 b','성전을 깨끗하게 하겠습니다.'],post:['보발꾼','m b0703a 5c3a2a','편지를 전하러 달려가겠습니다.'],peo:['백성','m b08a4a 5c3a2a b','왕이여, 저희도 돕겠습니다.'],wat:['파수꾼','m 7a5a3a 4a3a2a b','성 밖에 앗수르 군대가 보입니다.'],rab:['랍사게','m 8a2f2a - b m2a2a4a a c9a03a','히스기야에게 속지 마라!'],elk:['엘리야김','m 5a7a6a e8d8b8 b m3a4a3a','왕의 말씀을 전하겠습니다.'],isa:['이사야','o 8a7a5a - m5a4a3a s','여호와의 말씀을 들으십시오.'],mes:['산헤립의 사자','m 6a2f3a 2a2a3a b','앗수르 왕의 편지다.'],env:['바벨론 사신','m 3a5a8a 8a2f3a b m6a3a5a','바벨론에서 왔습니다.'],ass:['앗수르 군인','m 5a2f2a 6a6a72 b a9a8a5a','……']},
 guard:{tunic:0x2f4a7d,cover:0xb0a080,sash:0xe8dcc0},
 A:{
  jer:{n:'예루살렘 왕궁 앞',k:'city',r:44,sp:[0,22],set:'palace 0 -20; pillar -6 -9 4.8; pillar 6 -9 4.8; lamp -6 -7; lamp 6 -7; house -17 0 7 6 4 1 1; house 18 -2 7 6 4 3 1; house -18 15 6 5 3.4 1; house 18 14 6 5 3.4 3 1; well 8 6 1.1; wall -34 -30 34 -30 5; asherah -9 10 1 0 ?#1,!broke; sundial 10 -5 .8 0 ?#3',pc:'palms stall cart palms olive',shop:[-12,20],bed:[13,16],pop:'hen 4 10 12 3; bird 7 0 0 9; goat 3 -24 6 4',crowd:[[-8,2],[8,1],[-4,12],[5,13],[12,8]],
   npc:[['lev',3,3,null,{c:'#1,!open'}],['post',-3,2,null,{c:'#1,@clean'}],['off',-4,-4],['env',3,2,null,{c:'#3,!shown'}],['isa',-2,3,null,{id:'isa3',c:'#3,@shown'}]]},
  temp:{n:'여호와의 성전',k:'city',r:46,sp:[0,24],set:'temple 0 -20 1; altar 0 0 1.7; altarfire 0 0 1.7 0 ?@clean; bronzesea -10 -4 1.2; pillar -3.4 -8 5; pillar 3.4 -8 5; lamp -8 -9; lamp 8 -9; wall -30 24 -6 24 4; wall 6 24 30 24 4; shards 5 6 1.4 0 ?!clean; rubble -6 5 .7 0 ?!clean; shards -9 8 1.2 0 ?!clean',pc:'columns palms columns palms',pop:'bird 8 0 6 10',crowd:[[-8,12],[8,12],[-5,16],[5,16],[12,4],[-14,8]],shop:[-18,18],bed:[18,18],npc:[['lev',3,8,null,{id:'lev2',c:'#1,@clean'}]]},
  inn:{n:'성전 안',k:'city',like:'hall',room:[16,24,8],rr:7,sp:[0,8],set:'veil 0 -9 1.4; menorah -5 -4 1; menorah 5 -4 1; menorah -5 2 1; menorah 5 2 1; incense 0 -6 1; table 5.4 6 .8; breads 5.4 6 1 0',npc:[]},
  gate:{n:'예루살렘 성벽',k:'town',r:46,sp:[0,20],set:'wall -34 -6 -4 -6 5; wall 4 -6 34 -6 5; gate 0 -6 4.6 5.8; house -14 6 6 5 3.4 1 1; house 15 5 6 5 3.4 3; house -16 18 6 5 3 1; house 16 19 6 5 3 3 1; tower -20 -7 2; tower 20 -7 2; stonepile -6 0 1.2; stonepile 8 -1 1.2; scaffold 12 -3.6 1 0 ?!wall; rubble 13 -2 .8 0 ?!wall; fire -5 9; well 6 12 1',pc:'rocks olive cart rocks',shop:[-6,22],bed:[24,12],pop:'hen 4 -6 14 3; goat 3 24 24 4; bird 5 0 4 9',crowd:[[-8,3],[8,5],[-3,12],[10,10]],
   npc:[['peo',3,4,null,{c:'#2,!wall'}],['wat',-3,2,null,{c:'#2,@wall,!torn'}],['elk',3,2,null,{c:'#2,@wall'}],['mes',0,-1,null,{c:'#2,@torn'}]]},
  camp:{n:'앗수르 진영',k:'dry',r:46,sp:[0,14],set:'tentbig -10 -6 1.2; tentbig 9 -8 1.2; tentbig -2 -16 1.3; tentbig 18 2 1.1; tentbig -19 4 1.1; fire 0 0 1.2; fire 8 4; fire -9 6; torch -4 -3; torch 4 -3',pc:'rocks acacia rocks',npc:[]},
  room:{n:'왕의 침실',k:'city',like:'hall',room:[13,14,5.6],rr:5.4,sp:[0,4],set:'bedw -3.6 -3.4 1.2; lampstand -5.2 -4 1; table 4 -3 .8; bigjar 5.2 0 .8',npc:[['isa',1.4,0,null,{c:'#3,@heard'}]]}
 },
 C:[
  {n:'성전을 깨끗하게',a:'jer',rw:10,ret:['temp',0,20,3.14],end:'"너희 하나님 여호와는 은혜로우시고 자비하시다. 너희가 그에게로 돌아오면 그의 얼굴을 너희에게서 돌이키지 않으시리라."',s:[
   {t:'talk',npc:'lev',o:'레위 사람들을 만나기',p:['왕이여, 부르셨습니까? 성전 문은 오랫동안 닫혀 있었습니다.'],y:'@1:6',cut:'open',set:'open',go:['temp',0,20,3.14]},
   {t:'collect',a:'temp',kind:'stone',pts:[[5,6],[-6,5],[-9,8],[8,-3]],l:'더러운 것 치우기',noun:'버린 것',o:'성전 뜰의 더러운 것을 치우기',cut:'clean',set:'clean'},
   {t:'talk',a:'temp',npc:'lev2',o:'레위 사람의 보고 듣기',p:['@1:12'],y:'이제 온 백성과 함께 여호와께 예배합시다',cut:'offer',go:['jer',0,14,3.14]},
   {t:'talk',a:'jer',npc:'post',o:'보발꾼에게 편지 맡기기',p:['왕의 편지를 단에서 브엘세바까지 전하겠습니다. 무엇이라 전할까요?'],q:[['여호와께로 돌아와 함께 유월절을 지키자',1,3],['나에게 세금을 더 바쳐라',0]],wrong:'(오랫동안 지키지 못한 절기가 있다. 온 이스라엘이 함께 하나님께 돌아가야 한다.)',cut:'post',go:['temp',0,14,3.14]},
   {t:'act',a:'temp',at:[0,6],r:4,l:'백성을 위하여 기도하기',o:'제단 앞에서 백성을 위하여 기도하기',cut:'pass'}]},
  {n:'앗수르의 편지',a:'gate',rw:14,ret:['temp',0,20,3.14],end:'"천하 만국이 주만이 여호와 하나님이신 줄 알리이다."',s:[
   {t:'talk',npc:'peo',o:'백성과 의논하기',p:['@2:1'],y:'옳습니다. 함께 힘을 냅시다'},
   {t:'collect',kind:'stone',pts:[[-7,2],[9,1],[11,9],[-10,-2]],l:'성벽 돌 나르기',noun:'돌',o:'무너진 성벽에 쓸 돌 나르기',cut:'build',set:'wall'},
   {t:'talk',npc:'wat',o:'파수꾼의 보고 듣기',p:['@2:8','@2:9','@2:10'],y:'백성에게 아무 대답도 하지 말라 하여라',cut:'siege'},
   {t:'talk',npc:'elk',o:'엘리야김을 이사야에게 보내기',p:['왕이여, 저들이 하나님을 비방하였습니다. 어찌하면 좋겠습니까?'],q:[['선지자 이사야에게 가서 기도를 부탁하시오',1,3],['성문을 열고 항복합시다',0]],wrong:'(우리와 함께하시는 분이 누구신가? 먼저 하나님께 여쭈어야 한다.)',cut:'isaiah',set:'torn'},
   {t:'talk',npc:'mes',o:'산헤립의 편지 받기',p:['앗수르 왕의 편지다. 읽어 보아라!'],y:'(편지를 받아 말없이 읽는다)',cut:'letter',go:['inn',0,7,3.14]},
   {t:'act',a:'inn',at:[0,-1],r:3.4,l:'편지를 여호와 앞에 펴 놓기',o:'성전에서 편지를 펴 놓고 기도하기',cut:'spread'}]},
  {n:'연장된 생명',a:'room',rw:16,ret:['jer',0,16,3.14],end:'히스기야는 조상들과 함께 잠들었고, 온 유다가 그에게 경의를 표하였다.',s:[
   {t:'act',at:[-1,-2.4],r:3,l:'벽을 향하여 기도하기',o:'벽을 향하여 여호와께 기도하기',cut:'tears',set:'heard'},
   {t:'talk',npc:'isa',o:'돌아온 이사야의 말 듣기',p:['@3:8','@3:9'],y:'무화과 반죽을 가져오너라',cut:'fig'},
   {t:'talk',npc:'isa',o:'이사야에게 징조를 묻기',p:['여호와께서 왕의 날을 십오 년 더하십니다.'],y:'@3:11'},
   {t:'talk',npc:'isa',o:'해 그림자의 징조 고르기',p:['@3:12'],q:[['@3:13',1,3],['앞으로 나아가게 하소서',0]],wrong:'(그림자가 앞으로 가는 것은 날마다 보는 쉬운 일이다.)',cut:'dial',go:['jer',0,12,3.14]},
   {t:'talk',a:'jer',npc:'env',o:'바벨론에서 온 사신 맞이하기',p:['@3:20'],y:'먼 길을 잘 오셨소. 궁을 보여 드리겠소',cut:'show',set:'shown'},
   {t:'talk',a:'jer',npc:'isa3',o:'이사야의 물음에 대답하기',p:['@3:22'],y:'@3:23'},
   {t:'talk',a:'jer',npc:'isa3',o:'이사야에게 사실대로 말하기',p:['@3:24'],y:'@3:25',cut:'last'}]}
 ],
 S:{
  i_hezekiah0:`# at=0,4 clear=13 title
& me 0 -2 0; off -2.4 .2 150; guard*2 -2 -4 1.6 0; man*8 0 5 3 180
@1:0 cam:-3.6,2,4.2,0,1.4,-2,-2.8,1.8,3.2,0,1.5,-2 ~trumpets:.2:.5 ~birds:0:.4:6
@1:1 off=point +asherah=as,3.4,1,1 &man4=w1,2.4,1.4,90,work &man5=w2,4.2,2,-110,work as=0 cam:.4,2,6,3,1.3,1,.2,2.2,6.6,3,1.2,1 ~chop:.4:.8 ~stonehit:1.6:.7 ~woodbreak:3:.8
@1:3 off=0 w1=0 w2=0 -as +rubble=rb,3.4,1,.5 me=pray c:me ~harp:0:.4
@1:4 me=0 me=raise mans=bow cam:4.6,2.4,6,0,1.4,-2,3.8,2.2,5,0,1.5,-2 ~holy:0:.4:7`,
  open:`# area=temp at=0,-4 clear=13
& me -1 5 180; man*8 0 7.4 3 180; lev 1.2 4.4 180
@1:5 me>-1,-1 lev>1.2,-1 cam:-4,2.4,9,0,2,-4,-3.4,2.2,7,0,2.8,-7 ~steps:0:.6:3 ~gateopen:1.4:.9
@1:7 me@-.4,.4,0 me=give lev@1.2,1.8,-150 cam:.8,1.7,3.6,-.4,1.4,.4,.6,1.6,3,-.4,1.45,.4 ~murmur:0:.3
@1:8 me=0 me=point cam:-1.4,2.1,-2.6,0,1.1,4,-1.2,2,-2,0,1.1,4 ~harp:.2:.4
@1:9 me=0 mans=bow lev=bow cam:5.4,2.8,-1,0,1,3,5,3,-2,0,1,3 ~steps:.6:.6:4`,
  clean:`# area=temp at=0,8 clear=13
& me -2 0 90; lev 2.4 -2 200 work; man*8 0 -1 3.4 180 work
: shards=sh 1 1 1.2; rubble=r1 -3 2 .5
@1:10 me=work mans>8,8 cam:-5,2.8,7,0,.9,0,-4.4,2.4,6,1,.9,0 ~rubble:.4:.6 ~steps:0:.5:6
@1:11 -sh -r1 me=0 mans@0,3,180 mans=raise lev@2,0,-150 lev=give +table=tb,0,-1,1 +jar=j1,-.6,-1,.7,0,.78 +cup=c1,0,-1,1.4,0,.78 +cup=c2,.5,-1,1.4,0,.78 +menorah=mn,2.2,-2.4,1 cam:-2.6,2,4,0,1,-1,-2.2,1.8,3,0,1,-1 ~coins:.6:.4 ~harp:.2:.5`,
  offer:`# area=temp at=0,6 clear=13 h=7
& me 0 0 180; man*12 0 3.4 4 180; pri1 -2.4 -2.4 100; pri2 2.4 -2.4 -100; man4=t1 -4.4 -1 40; man5=t2 4.4 -1 -40
@1:13 cam:-5,3,7,0,1.8,-5,-4,2.6,6,0,2.4,-6 ~fire:0:.6:7 ~sheep:.4:.4 ~steps:0:.4:3
@1:14 +trumpetpot=tp,-4,-.4,1 +harp=hp,4,-.6,1,-40,.9 pri1=raise pri2=raise t1=raise t2=held fx:smoke,0,-6,1.6,1 cam:5,2.4,4,0,1.6,-3,4,2.4,5,0,2,-5 ~trumpets:.2:.9 ~tamb:1:.6 ~harp:1.4:.8 ~holy:2:.4
@1:15 me=0 me=bow mans=bow pri1=bow pri2=bow cam:-4,3.4,7,0,.8,0,-4,4,8,0,1,-1 ~cloth:.4:.6 ~holy:0:.6:7
@1:16 me=0 me=raise mans=cheer me^0 cam:-1.6,1.7,-3.4,0,1.4,0,-1.8,1.9,-4,0,1.3,1 ~cheer:.2:.9`,
  post:`# area=jer at=0,6 clear=13
& me 0 -1 0; post .2 1.2 180; man4 -2.2 1 120; man6 2.4 1 -120
: horse=h1 3 3 1 0; horse=h2 -3 3 1 0
@1:23 me=give +letter=lt,.1,.1,1.4,0,1.2 cam:2.4,1.7,2.2,0,1.2,0,2,1.6,1.8,0,1.2,0 ~scroll:.2:.6 ~seal:1:.6
@1:17 -lt me=0 h1>4,30 h2>-4,30 post>>1.6,34 cam:-5,2.2,9,0,1.2,3.4,-7,2.8,13,1,1.2,24 ~hoof:0:.9:6
@1:18 to:gate,0,12 -h1 -h2 -me &post,0,-1,0,raise &man*7,0,3,2.4,180 &woman*3,-3,2,1.4,150 cam:-3.2,1.7,.2,0,1.4,-1,-2.8,1.6,.2,0,1.45,-1 ~murmur:0:.4
@1:19 post=0 post=give c:post
@1:21 post=0 mans=point womans=0 cam:3.4,2,-3.4,0,1.1,3,3,1.8,-3,0,1.1,3 ~laugh:.2:.9 ~murmur:.6:.6
@1:20 post=look mans=0 mans>9,8 c:post ~wind:0:.4
@1:22 &elder2,-1.4,2,170,kneel &woman4,1.2,2.2,190,pray post=0 post=hug cam:-3.6,1.8,2.2,0,1.1,1,-3,1.7,2,0,1.1,1 ~harp:0:.6:8`,
  pass:`# area=temp at=0,6 clear=13 h=10
& me 0 -1 180; man*12 0 4 4 180; woman*6 -5 5 2 170
@1:24 cam:-6,3.6,-6,0,1,3,-7,4.6,-8,0,1,3 ~murmur:0:.7:7 ~steps:0:.5:6
@1:25 me=raise cam:2,1.6,-3.2,0,1.5,-1,1.6,1.5,-2.7,0,1.55,-1 ~holy:0:.4:9
@1:26 fx:glow,0,6,2,12,.5 mans=raise womans=pray high ~holy:0:.7:7 ~harp:.4:.6
@1:27 -glow me=0 me^0 me=clap mans=dance womans=dance cam:5,2.4,7,0,1.1,3,4,2.2,8,-1,1.1,3 ~cheer:0:.8 ~tamb:0:.8:8 ~clap:.4:.6
@1:28 me=raise h17.8 cam:-5,2.4,8,0,2.6,-6,-4,2,9,0,5,-10 ~cheer:0:.6 ~trumpets:.4:.8 ~harp:1:.6`,
  i_hezekiah1:`# at=0,8 clear=13 title
& me 0 0 180; off 1.4 .6 200; man*5 0 2.4 2.4 180
@2:0 me=look cam:-3.4,2.4,5,0,1.6,-3,-3,2.2,4,0,2.2,-8 ~wind:0:.5:9 ~march:.4:.4:7`,
  build:`# at=9,2 clear=12
& me -2 0 120; man*10 3 -2 3 200 work; man4=c1 -4 2 90
: stonepile=sp 0 2 1; sword=s1 -1.4 1.4 1; planks=pk 2 2 1
@2:2 cam:-5,2.8,5,2,1.4,-3,-4.2,2.6,4.4,3,1.8,-4 ~hammer:.2:.8 ~stones:.8:.8 ~anvil:2:.6 ~saw:3:.5
@2:3 to:gate,0,9 -mans -c1 -sp -s1 -pk &me,0,-2,0,raise &man*12,0,3,3.4,180 &guard*4,0,-4,2.4,0 cam:-2.4,1.8,3,0,1.5,-2,-2,1.6,2,0,1.6,-2 ~murmur:0:.3:3
@2:4 me=0 me=point cam:4,2.6,7,0,1.4,-2,3.4,2.4,6,0,1.6,-3 ~harp:0:.5:8
@2:5 me=raise c:me ~holy:0:.4
@2:6 me=0 mans=raise cam:-3.4,2,-5,0,1.1,3,-3,1.9,-4.4,0,1.1,3 ~cheer:.2:.8`,
  siege:`# at=0,-6 clear=0
& ass*12 -8 -14 4 0; ass*12=q 8 -15 4 0; ass*12=s 0 -20 4 0; rab 0 -9 0; guard*5=g 0 .1 1.6 180; elk 1.2 .1 180
: tentbig=t1 -14 -26 1; tentbig=t2 14 -26 1; horse=h1 2.2 -10 1 0
@2:7 g@0,.2,180,5 elk@1.4,.3,180,5 cam:0,9,8,0,2,-14,0,8,6,0,2,-16 ~march:0:.9:8 ~trumpets:.4:.5 ~hoof:1:.5
@2:11 rab=point cam:-2.4,1.5,-5.8,0,1.5,-9,-1.8,1.4,-6.4,0,1.55,-9 ~shout:0:.4
@2:12 rab=0 elk=give elk@.2,-.6,180,5 c:elk
@2:13 rab=raise asss=raise cam:3,1.6,-5,0,1.7,-9,3.4,1.5,-4.4,0,1.9,-9 ~shout:.2:.9 ~clash:1:.6
@2:14 rab=point c:rab
@2:15 -elk to:gate,0,9 &man*12,0,2,3.6,180,slump &woman*5,-4,3,1.6,170,hug &guard2,2.4,-2,180 -g cam:-3.4,2,-3,0,1.2,2,-3,1.8,-2.4,0,1.2,2 ~wind:0:.7:7`,
  isaiah:`# area=temp at=0,10 clear=13
& me 0 2 180; elk 2 3 200
: robe=ro -1 2.4 1
@2:16 me=cover me>0,-3/.4 cam:-3,2,-3,0,1.2,1,-3.4,2,-5,0,1.3,-2 ~tear:.1:1 ~steps:.8:.4:4
@2:17 -me -ro to:gate,-8,14 &isa,-1,0,90 &elk,1.4,0,-90,bow &elder2,2.4,1,-100,bow &off,2.6,-1,-80,bow cam:.4,2,4.6,0,1.2,0,.2,1.9,4,0,1.2,0 ~steps:0:.4:3 ~door:.2:.4
@2:18 elk=0 elk=give c:elk
@2:19 elk=pray cam:-2,1.6,2.4,1.2,1.3,0,-1.8,1.5,2,1.2,1.35,0
@2:20 isa=raise c:isa ~holy:0:.5:8
@2:21 isa=point cam:3.2,1.8,2.6,-.8,1.4,0,2.6,1.7,2,-.8,1.5,0 ~holy:0:.4 ~wind:1:.5`,
  letter:`# at=0,6 clear=13
& me -.6 0 90; mes 1 .2 -90; guard2 -2 -1 60; guard3 2.4 -1 -60
: letter=lt .2 .1 1.6 0 1.2
@2:22 mes=give me=give cam:-1.6,1.8,3.6,.2,1.2,0,-1.2,1.6,2.8,.2,1.2,0 ~hoof:0:.4 ~scroll:1:.6
@2:24 -mes me=0 me=gaze lt@-.1,.3,0,1.25 c:me ~thunderfar:.6:.5 ~wind:0:.5:9`,
  spread:`# at=0,-2 clear=9 h=12
& me 0 1.4 180 kneel
: scroll=sc 0 .1 1.5
@2:23 cam:-1.95,1.1,-1.52,0,0.73,1.26,-1.76,1.09,-1.24,0,0.73,1.27 ~scroll:.4:.9 ~harp:1:.4
@2:25 me=0 me=raise cam:2,1.6,-1.8,0,1.4,1.4,1.7,1.5,-1.2,0,1.5,1.4 ~holy:0:.4:9
@2:26 me=0 me=kneel cam:-2.4,1.5,-.6,0,1,1.2,-2,1.4,-.2,0,1,1.2 ~heart:0:.4
@2:27 me=pray cam:1.55,1.55,-0.95,0,1.26,1.27,1.4,1.55,-0.73,0,1.27,1.27 ~scroll:.2:.3
@2:28 me=0 me=raise fx:glow,0,5,-5,9,.6 c:me ~holy:0:.7:9 ~harp:.5:.5
@2:29 -glow &isa,2.2,.6,-80,point me=0 cam:-1.8,1.7,3.8,1.4,1.4,.6,-1.4,1.6,3.4,1.6,1.45,.6 ~holy:0:.4
@2:31 isa=raise c:isa ~holy:0:.6:9
@2:32 -me -isa -sc to:camp,0,8 h23 fx:glow,0,9,-10,22,.5 cam:-7,4,9,0,1.6,-8,-6,5,11,0,3,-8 ~wind:0:.8:9 ~holy:.4:.7:8 ~crickets:0:.4:4
- t3.2 h6.4 -glow cam:6,3,10,0,1,-6,5,2.6,9,0,1.2,-8 ~wind:0:.7
@2:33 &rab=kg,0,0,180 &ass*3,1,1,1,180,slump kg>0,-22 asss>0,-20 cam:-4,2.4,6,0,1.2,-2,-4.4,2.8,7,0,1.2,-10 ~hoof:0:.4 ~wind:0:.6:7
@2:34 -kg -asss to:gate,0,8 h8 &me,0,-2,0,raise &man*12,0,3,3.4,180,cheer &woman*6,-4,4,1.8,170,dance cam:-2.94,1.56,-0.18,0,1.2,-1.88,-2.65,1.56,-0.35,0,1.2,-1.88 ~cheer:0:.9:7 ~trumpets:.5:.7 ~tamb:1:.6`,
  i_hezekiah2:`# at=-3.6,-3 clear=4 h=12 title
& hez2 0 .5 0 lie; me 0 9 0; off 1.6 .6 -120 slump

@3:0 me@0,40,0 hez2@0,.5,0,.62 cam:2.5,2.0,2.3,0,.75,-.3,2.1,1.8,1.9,0,.75,-.3 ~sleep:.2:.5 ~fire:0:.2
@3:1 &isa,1.5,0,-90 -off c:isa ~thunderfar:.5:.4
@3:2 isa=0 isa>5,4 -hez2 me@1.3,.2,180,0 me=slump cam:-.9,1.7,3.4,1.3,.9,.2,-.5,1.6,2.8,1.3,.95,.2 ~steps:.4:.5 ~door:2:.4`,
  tears:`# at=-1,-4 clear=6 h=12
& me .4 -1 180 kneel
@3:3 cam:2.94,1.1,-2.82,0,0.73,-1.12,2.65,1.09,-2.65,0,0.73,-1.12 ~fire:0:.2
@3:4 cam:2.1,1.15,-2.9,0,.86,-1.1,1.8,1.12,-2.75,0,.88,-1.1 ~harp:.4:.4 ~heart:0:.3
@3:5 me=0 me=cover c:me ~wind:0:.3:4
@3:7 to:jer,0,2 h12 &isa,0,0,0 isa>0,4 isa^180/.6 cam:-3,1.9,6,0,1.3,2,-2.6,1.8,5,0,1.4,3 fx:glow,0,6,2,8,.5/.4 ~steps:0:.5:2 ~holy:1.4:.7:6
@3:6 -glow to:room,-1,-4 -isa &me,0,.6,180,raise fx:glow,0,4,-2,8,.6 cam:1.81,1.56,-2.13,0,1.22,0.46,1.63,1.55,-1.87,0,1.22,0.48 ~holy:0:.7:9 ~harp:1:.5`,
  fig:`# at=-3.4,-1 clear=6 h=13
& me 0 0 90 sitg; isa 1.6 -.2 -90; off=sv 1 1 -140 give
: basket=bk .7 .7 .8 0 .1; mat 0 0 1
@3:10 cam:-1.4,1.6,3,.4,.8,0,-1,1.5,2.5,.4,.8,0 ~cloth:.4:.6 ~harp:1:.5
- t2.6 me=0 me=raise sv=cheer isa=raise fx:glow,0,4,0,7,.4 c:me ~holy:0:.6`,
  dial:`# area=jer at=9,1 clear=12 hide=sundial h=16
& me -2 1.4 140; isa -.6 2 180 raise
: sundial=sd 1 -4 1
@3:14 cam:-5.2,2.8,3.6,.3,1.3,-3,-4.6,2.7,3,.4,1.4,-3.4 h10/.5 fx:glow,1,7,-5,10,.5/.4 ~holy:0:.7:8 ~wind:0:.4
@3:15 to:inn,0,0 h12 -sd -isa &me,0,1,180,held +harp=hp,.25,.7,1,0,1 &man*8,0,4,2.6,180 fx:none cam:-2.6,1.8,-2.4,0,1.2,1,-2.2,1.6,-1.8,0,1.2,1 ~harp:0:.8:7
@3:16 c:me ~harp:0:.4:8
@3:17 -hp me=0 me=raise cam:2.2,1.5,-2,0,1.45,1,1.9,1.5,-1.6,0,1.5,1 ~holy:0:.4:9
@3:18 me^0 mans=pray cam:3.4,2.2,6.6,0,1.2,1,2.8,2,5.8,0,1.3,1 ~harp:.2:.4:8
@3:19 me=0 me=raise mans=raise fx:glow,0,5,-5,10,.5 cam:-3.4,2.6,7,0,1.4,-1,-3,3,7.6,0,1.8,-3 ~harp:0:.8:9 ~holy:1:.5`,
  show:`# area=inn at=0,0 clear=9 h=12 hide=veil
& me -.6 0 60 point; env 1 .4 -100; mes=e2 1.8 1 -120
: heap=h1 -2.6 -2 .6; bigjar=b1 2.6 -2.6 1; coins=c1 -1.6 -1.6 2.4; crown=k1 0 -2.4 1.6 0 .86; table=tb 0 -2.4 1; cup=q1 .6 -2.4 2 0 .86; sword=s1 -.6 -2.4 1 0 .9; menorah=m1 3.4 -1 1.2; sack=sk 2 -1.8 1; coins=c2 1.2 -1.4 2.2
@3:21 -h1 cam:-3,2.2,4,0,1,-1.4,-2.2,2,3.2,.4,1,-1.6 ~coins:.3:.9 ~murmur:0:.4 ~chain:2:.3`,
  last:`# at=0,4 clear=13
& me -.8 0 90; isa 1 0 -90
@3:26 isa=point c:isa ~thunderfar:.4:.6
@3:27 me=bow cam:2.2,1.7,2.2,-.7,1.2,0,1.9,1.6,1.9,-.7,1.2,0
@3:28 to:temp,0,8 -isa &me,0,0,180,kneel &man*12,0,3,3.6,180,kneel cam:-3.6,2.4,-4.4,0,.9,1,-4.4,3.2,-5.6,0,.9,1 ~wind:0:.4 ~harp:.4:.5
@3:29 to:gate,3,7 h17.8 &me,-1,0,60,look &man*6,1,2.4,2,180,work +cistern=cs,1.6,-.6,1 +jar=j1,.2,.8,1 cam:-4,2.4,5,.4,.9,0,-5,3.6,7,.4,1,0 ~splash:.4:.6 ~river:0:.6:9 ~harp:.4:.7:9`
 },
 Q:[[['히스기야가 왕이 된 첫해에 한 일은 무엇인가요?','성전 문을 열고 고쳤다','새 궁을 지었다','이웃 나라를 쳤다'],['보발꾼들이 전한 편지의 뜻은 무엇인가요?','여호와께 돌아오라','세금을 내라','군대를 모아라']],
  [['히스기야는 산헤립의 편지를 어떻게 했나요?','성전에 올라가 여호와 앞에 펴 놓았다','불에 태웠다','숨겨 두었다'],['예루살렘을 앗수르에게서 구한 분은 누구인가요?','여호와 하나님','애굽 왕','히스기야의 군대']],
  [['하나님은 히스기야의 날을 몇 년 더하셨나요?','십오 년','오 년','오십 년'],['하나님이 주신 징조는 무엇이었나요?','해 그림자가 십 도 뒤로 물러갔다','비가 내렸다','별이 떨어졌다']]]
}
