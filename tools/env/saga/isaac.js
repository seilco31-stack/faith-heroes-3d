{ /*CH*/{n:'이삭',sub:'아브라함의 아들 · 약속의 자녀',title:'우물을 파는 사람',place:'브엘라해로이',look:{tunic:0xd0b888,sash:0x3f5f4a,hair:0x3a2a1a,beard:true,mantle:0x4a6a58,skin:0xd2a070},
  intro:['가나안 남쪽, 헤브론 들녘.','나는 이삭.\n아버지 아브라함이 백 세에 얻은 아들이다.','어머니 사라가 떠나신 뒤\n들에 나가 묵상하는 날이 많아졌다.','하나님은 조용히,\n그러나 어김없이 일하신다.'],
  pray:['"이삭이 저물 때에 들에 나가 묵상하다가." — 창세기 24장에서','"이제는 여호와께서 우리를 위하여 넓게 하셨으니." — 창세기 26장에서','"두려워하지 말라 내 종 아브라함을 위하여 내가 너와 함께 있어." — 창세기 26장에서']}/**/:0,
 cl:{linen:[0xd6c094,1,0x3f5f4a],mantle:[0x48695a,1,0xd0b070],sash:0x3a4a34},
 P:{abr:['아브라함','o c2a67c - m7a4a2c Habraham','여호와께서 내 모든 일에 복을 주셨다.'],eli:['아브라함의 종','o 8a7a5a 5c3a2a m5a4636 s','주인의 일이라면 무엇이든 하겠습니다.'],reb:['리브가','w b0583a e8dcc0 p1','물을 길어 드릴까요?'],laban:['라반','m a6694a - b m5a3f58','먼 길에 고생 많으셨습니다.'],esau:['에서','m 8a4a2a - b h7a3218 m5a3a20','들에서 사냥하는 게 제일 좋아요.'],jacob:['야곱','m c9b99a - m6a7a5a','장막 일은 제가 돕겠습니다.'],abim:['아비멜렉','m 7a3a5a - b c m2f4a6a','……'],shep:['그랄의 목자','m 9a7a4a 5c3a2a b s','이 골짜기는 우리 땅이오.'],serv:['이삭의 종','m 9a8a6a e6dcc6','어디를 팔까요?'],mom:['리브가의 어머니','g 7a5a6a d8c8a8','우리 딸을 잘 부탁합니다.'],nurse:['유모','g 6a6a5a e6dcc6','……']},
 A:{
  mamre:{n:'헤브론의 들',k:'green',r:40,sp:[0,14],set:'tentbig 10 -10 1; tentbig -8 -14 1; tentbig 18 -2 .8; fire 14 -2; bigtree -18 -4 1; sheep 14 12 7; jar 7 -8; writing 6 -6 .8',pc:'oak wheat oak rocks oak wheat',bed:[10,-9.4],shop:[-16,14],pop:'camel 4 22 10 5; goat 4 -20 10 5; hen 3 6 -4 3',
   npc:[['abr',4,-9,null,{c:'#1'}],['eli',-2,-8,null,{c:'#1,!sent'}],['reb',3,-8,null,{c:'#2',id:'reb2'}],['esau',-14,6,null,{c:'#2,@grown'}],['jacob',-6,-10,null,{c:'#2,@grown'}]]},
  nahor:{n:'나홀의 성 우물가',k:'town',r:36,sp:[0,16],set:'well 0 0 1.1; trough 3 .4 1; wall -20 -16 -4 -16 4.4; wall 4 -16 20 -16 4.4; gate 0 -16 4 5.2; house -10 -24 6 5 3 0 1; house 9 -25 6 6 3.2 0 1; house 14 6 5 5 3 1; jar 1.8 1.6; jar -1.6 1.4',pc:'palms olive cart olive palms',shop:[-12,10],pop:'camel 3 10 10 4; goat 3 -16 6 4; hen 3 12 2 3',crowd:[[-6,-8],[7,-10],[-10,-4]],
   npc:[['reb',2.4,2.4],['laban',4,-10]]},
  gerar:{n:'그랄 골짜기',k:'dry',r:42,sp:[0,18],set:'well -14 -2 1 0 ?#3,@w1; well 12 -10 1 0 ?#3,@w2; well 0 -20 1.1 0 ?#3,@w3; tentbig 16 8 1; tentbig 22 2 .8; stonepile -14 -2 1 0 ?!w1; stonepile 12 -10 1 0 ?!w2; altar -8 -18 1 0 ?@w3; wheat 6 6; fire 20 12; sheep 6 16 8',pc:'acacia rocks wheat rocks acacia rocks',bed:[16,8.6],shop:[-18,14],pop:'camel 3 24 14 4; goat 5 -20 8 5; hen 3 14 13 3',
   npc:[['abim',-3,8,null,{c:'!left'}],['shep',-10,1,null,{c:'@left,!w2'}],['serv',4,2,null,{c:'@left'}],['reb',14,5,null,{id:'reb3'}],['abim',2,-10,null,{id:'abim2',c:'@w3'}]]}
 },
 C:[
  {n:'우물가의 리브가',a:'mamre',rw:8,end:'이삭이 리브가를 어머니 사라의 장막으로 데려다 아내로 맞이하고 사랑하였다. 이삭이 어머니를 잃은 뒤에 위로를 받았다.',ret:['mamre',0,0,3.14],s:[
   {t:'talk',npc:'abr',o:'아버지 아브라함께 가기',p:['이삭아, 이제 네 아내를 맞을 때가 되었다. 내 종을 고향으로 보내려 한다.'],y:'하나님이 정하신 사람을 기다리겠습니다',cut:'send'},
   {t:'collect',kind:'sack',pts:[[16,2],[-12,-8],[6,8]],l:'예물 싣기',noun:'예물',o:'종이 가져갈 예물 세 꾸러미 모으기'},
   {t:'talk',npc:'eli',o:'먼 길 떠나는 아브라함의 종 배웅하기',p:['주인의 하나님이 앞서 천사를 보내실 줄 믿습니다.'],y:'하나님이 형통하게 하시기를',cut:'wellside',set:'sent',go:['nahor',-1,8,3.14]},
   {t:'talk',a:'nahor',npc:'laban',o:'(종의 이야기) 라반의 집에서 청혼하기',p:['@1:19'],y:'@1:21',cut:'laban',go:['mamre',-4,16,0]},
   {t:'act',at:[-6,18],r:5,l:'들에서 묵상하기',o:'저녁 들녘에 나가 묵상하기',cut:'meet'}]},
  {n:'쌍둥이와 장자권',a:'mamre',rw:8,ret:['mamre',0,2,3.14],end:'에서는 떡과 팥죽 한 그릇에 자기 장자의 명분을 가볍게 여겼다.',s:[
   {t:'talk',npc:'reb2',o:'리브가와 이야기하기',p:['우리에게는 아직 아이가 없어요…'],q:[['여호와께 함께 간구합시다',1,1],['이제 포기합시다',0]],wrong:'@2:3',cut:'pray'},
   {t:'talk',npc:'reb2',o:'근심하는 리브가 돌보기',p:['@2:5'],y:'여호와께 여쭈어 봅시다',cut:'twins',set:'grown'},
   {t:'talk',npc:'esau',o:'사냥에서 돌아온 큰아들 에서 만나기',p:['아버지, 사슴을 잡아 왔어요! 별미를 만들어 드릴게요.'],y:'수고했다, 내 아들아'},
   {t:'talk',npc:'jacob',o:'장막의 작은아들 야곱 만나기',p:['아버지, 붉은 팥죽을 쑤고 있어요.'],y:'맛있는 냄새가 나는구나',cut:'stew'}]},
  {n:'우물을 파는 사람',a:'gerar',rw:12,end:'이삭이 그 우물의 이름을 세바라 하였다. 그래서 그 성읍의 이름이 오늘까지 브엘세바이다.',s:[
   {t:'collect',kind:'sack',pts:[[6,4],[2,10],[12,3]],l:'곡식 거두기',noun:'곡식 자루',o:'그랄 땅의 밭에서 곡식 거두기',th:'@3:5'},
   {t:'talk',npc:'abim',o:'왕 아비멜렉의 말 듣기',p:['@3:8'],q:[['다투지 않고 떠나겠습니다',1,2],['이 땅은 절대 내줄 수 없소',0]],wrong:'(다투면 모두가 상한다. 하나님이 함께하시면 어디든 괜찮다.)',cut:'leave',set:'left'},
   {t:'act',at:[-14,.6],r:3.4,l:'메워진 우물 다시 파기',o:'서쪽 골짜기의 아버지 우물 다시 파기',cut:'esek',set:'w1'},
   {t:'act',at:[12,-7.4],r:3.4,l:'두 번째 우물 파기',o:'동쪽으로 옮겨 다른 우물 파기',cut:'sitnah',set:'w2'},
   {t:'act',at:[0,-17],r:3.6,l:'세 번째 우물 파기',o:'북쪽으로 더 옮겨 새 우물 파기',cut:'rehoboth',set:'w3'},
   {t:'talk',npc:'abim2',o:'다시 찾아온 아비멜렉 맞이하기',p:['평안하였는가. 먼 길을 찾아왔네.'],y:'@3:19',cut:'peace'},
   {t:'talk',npc:'serv',o:'종이 가져온 소식 듣기',p:['@3:22'],y:'하나님께 감사드리자!',th:'@3:21'}]}
 ],
 S:{
  i_isaac0:`# at=4,-7 clear=10 title
& abr 0 -1 0; eli 1.6 1 -140 bow; me -2 1.4 140
@1:0 cam:12,6,16,0,1.6,-2,9,5,14,0,1.6,-2 ~birds:0:.5:7 ~sheep:1:.5`,
  send:`# at=4,-8 clear=9
& abr 0 0 60; eli 1.4 .8 -120; me -1.5 .9 100
@1:1 abr=point two:eli
@1:2
@1:3
@1:4 eli=kneel wide cam:-1.39,1.19,2.92,1.27,0.82,0.81,-1.13,1.18,2.71,1.28,0.82,0.81`,
  wellside:`# at=-2,-8 clear=12
& eli 0 0 90; me -2 1.4 60 wave
: camel=c1 -1.6 -1.4 1 90; camel=c2 -4.4 -1.8 1 90; camel=c3 -7 -1 1 90
@1:5 eli>14,3 c1>12,1.6 c2>9.4,1.2 c3>6.8,2 cam:5,2.6,8,0,1.3,-.6,9,2.4,9,8,1.3,1 ~camels:.4:.7 ~hoof:0:.3:7
@1:7 to:nahor,-1.6,2 h17 &eli,0,0,40,kneel +camel=c4,-3,2,1,60 +camel=c5,-4.4,.4,1,60 c:eli ~crickets:0:.3:7
@1:9 &reb,10,-6,-60 reb>3.4,1.6 eli=0 cam:-1,1.7,2.6,5,1.2,-1.4,-.8,1.7,2.4,3.2,1.2,1 ~steps:0:.4:6
@1:10 eli^reb eli=give
@1:11 +jar,2.9,1.2,1,0,1.05 reb=pour c:reb ~pour:.5:.7
@1:12 reb@4.4,-1.2,200 reb=pour jar@4.6,-1.6,0,1.0 eli^reb cam:-1.4,2.0,-3.2,3.8,.9,-1.2 ~pour:0:.8:6 ~drink:1:.6 ~camels:3:.5
@1:14 -jar reb@1.4,.4,-90 reb=0 eli^reb
@1:15 cam:.2,1.55,2.3,1.4,1.38,.4,.3,1.55,2.0,1.4,1.42,.4
@1:17 eli=bow by:eli cam:2.6,1.6,2.6,0,.8,0 ~harp:.3:.5`,
  laban:`# at=3,-8 clear=12
& eli 0 0 90; laban 1.6 -.2 -90; mom 2.6 1.0 -110; reb 2.2 2.0 -130; nurse 3.6 1.6 -110
@1:22 laban=give
@1:25 mom^reb laban^reb c:reb
@1:27 reb=pray c:reb ~harp:.2:.5
@1:29 reb@.6,2.6,0 mom=raise laban=raise cam:-2.4,2.2,5.6,1.6,1.1,1 ~cheer:.4:.4
@1:30 -mom -laban +camel=c1,1.4,4,1,30 +camel=c2,-1.4,3,1,30 reb>3,14 eli>4.4,14 nurse>2,13 c1>5,13 c2>1,12 cam:-5,3,12,1.6,1.4,3,-4,3,16,2.6,1.4,10 ~camels:.4:.7 ~hoof:0:.4:7`,
  meet:`# at=-6,18 clear=18
& me 0 0 90 pray; reb 22 -6 -90; eli 21 -4.6 -90; nurse 23.6 -5 -90
: camel=c1 23 -7 1 -90; camel=c2 25.6 -6 1 -90; camel=c3 28 -7.4 1 -90
@1:31 h18 reb>10,-2 eli>9.4,-.6 nurse>12,-1.4 c1>12,-3.4 c2>14.6,-3 c3>17,-4 me=look/.6 cam:2.92,1.6,1.95,0.13,1.23,0,2.64,1.59,1.75,0.11,1.25,-0.01 ~crickets:0:.4:9 ~camels:1:.5
@1:32 reb=point c:reb
@1:33 eli^me c:eli
@1:34 me>7.6,-1.6 reb=cover reb^me eli^me two:reb me=0 ~steps:0:.4:4
@1:35 to:mamre,9,-7 h19 &me,-.7,0,60,give &reb,.7,.3,-70,give wide ~harp:.2:.6`,
  i_isaac1:`# at=-18,-8 clear=12 title
: tomb 0 -5 1
& me -.8 1.6 180 bow; man2 .8 1.6 180 bow; old1 3 3 190 bow; reb -2.4 2.6 170 bow
@2:0 cam:6,3.2,9,0,1.4,-2,4.6,2.8,8,0,1.4,-2 h17 ~wind:0:.5:8
@2:1
@2:2 to:mamre,3,-3 h9 &me,0,0,0 &reb,1.4,0,-20 wide ~birds:0:.5:6`,
  pray:`# at=3,-6 clear=10
& me -.6 0 180 kneel; reb .8 .1 180 kneel
@2:3 h18 cam:1.8,1.4,-3,0,.9,0,1.5,1.4,-2.6,0,.9,0 fx:glow,0,5,4,10,.4 ~holy:0:.4:8
@2:4 h9 -glow me=0 reb=slump me^reb two:reb`,
  twins:`# at=3,-6 clear=10
& reb 0 0 180 kneel; me 40 0 0
@2:6 cam:1.8,1.8,-2.6,0,.8,0
@2:7 fx:glow,0,5,-3,10,.6 cam:2,2.8,-3,0,.7,0 ~holy:0:.6:9
@2:8 -glow reb=0 reb@.7,0,-30 me@-.7,0,40 me=look +baby=b1,-.25,.5,1,30,.95 +baby=b2,.35,.55,1,-40,.95 +mat,0,.7,.8 cam:-.3,1.95,4.0,0,1.05,.2,-.2,1.85,3.4,0,1.05,.2 ~baby:.2:.6 ~baby:3:.4
@2:12 -b1 -b2 -table me=0 reb=0 cam:10,5,12,0,1,0,12,6,14,0,1,0 h17 ~windsoft:0:.5:5
@2:10 &esau,-9,4,120 &jacob,4,-3,-90,work me^esau esau>-4,2 cam:3.4,2.4,4.6,-1,1.2,0`,
  stew:`# at=-6,-9 clear=12
: fire 0 0 .8; pitch=pot 0 0 .8 0 .35; breads 1.4 -.6 .8
& jacob 1.0 -.3 -60 work; esau -8 4 110; me 60 0 0
@2:13 cam:2.6,1.8,3.2,0,.8,-.2 ~fire:0:.5:7 ~pots:.6:.4
@2:14 esau>-1.2,.8 cam:3,1.7,-1.6,-3,1.1,1.4,2.6,1.7,-1.6,-1.6,1.2,1 ~steps:0:.6:4
@2:15 esau=slump
@2:17 jacob=0 jacob^esau c:jacob
@2:18 esau=0 c:esau
@2:20 c:jacob
@2:21 esau=eat jacob=give cam:-3,1.7,-2.4,0,1.1,.4 ~eat:.6:.7 ~pots:.2:.4
- t4 jacob=0 esau>-9,6 cam:2.8,1.8,-2,-4,1.1,3 ~steps:0:.5:5`,
  i_isaac2:`# at=0,6 clear=12 title
& me 0 0 180 look; reb 1.4 .8 180; serv -1.6 1 180
@3:0 cam:14,7,18,0,1.4,-4,11,6,16,0,1.4,-4 ~wind:0:.6:7
@3:1 me=kneel h18 cam:1.8,2.6,-2.8,0,.7,0 fx:glow,0,6,-4,12,.6 ~holy:0:.6:9
@3:3
@3:4 h9 -glow me=0 wide`,
  leave:`# at=0,4 clear=14
& me 0 0 200; reb 1.4 .8 200; serv -1.6 1 200; man*4 1 3 1.8 200
: camel=c1 3 1 1 200; donkey=d1 -3 2 1 200; sheep=s1 4.4 3 1 200; sheep=s2 5 4 1 200
@3:6 cam:-2.9,2.0,3.6,0,1.2,0
@3:9 me>-7,-12 reb>-5.6,-11.4 serv>-8.6,-11 mans>-6,-8 c1>-4,-9 d1>-10,-8 s1>-2,-8 s2>-1.4,-7 cam:8,4,5,0,1,-2,7,4,2,-3,1,-6 ~hoof:0:.4:8 ~camels:1:.5 ~sheep:2:.5`,
  esek:`# at=-14,-2 clear=12 hide=stonepile
: well 0 0 1
& me 0 2.2 180 work; serv -1.8 .6 100 work; shep 6 2 -90; man4 7.4 2.6 -90
@3:10 cam:-3.8,2.6,5,0,.8,.4 ~dig:0:.8 ~dig:2:.7 ~splash:3.4:.6 shep>2.4,1.2/.6 man4>3.4,2/.6
@3:11 shep=point c:shep
@3:12 me=0 me^shep
@3:13 shep=0 cam:4.6,2.4,5.6,0,1.1,.6 me=0 me>-4,8 serv>-5,7 ~steps:0:.4:5`,
  sitnah:`# at=12,-10 clear=12 hide=stonepile
: well 0 0 1
& me 0 2.2 180 work; serv -1.8 .6 100 work; shep 2.6 1.4 -120 point; man4 3.6 .4 -100 point
@3:14 cam:-4.4,2.8,5.4,.4,.9,.4,-3.8,2.5,4.8,.4,.9,.4 ~dig:0:.7 ~splash:1.4:.6 ~shout:2.4:.4`,
  rehoboth:`# at=0,-20 clear=13 hide=x
: well 0 0 1.1
& me 0 2.6 180 work; serv -1.9 .8 100 cheer; reb 2.4 2.4 -120 clap; man3 1.9 -.8 -90 cheer
@3:15 cam:5,2.8,6,0,.9,.6,4.2,2.5,5.2,0,.9,.6 ~dig:0:.6 ~splash:2:.8 ~cheer:3:.6
@3:16 me=raise c:me
@3:24 -reb -serv -man3 to:gerar,-8,-18 h20 &me,0,2.8,180,look cam:3.6,2.2,6.4,0,1.2,1.6,3,2,5.6,0,1.25,1.8 ~crickets:0:.5:8
@3:17 me=kneel fx:glow,0,6,-3,12,.6 ~holy:0:.6:8 c:me
@3:18 h8 -glow me=0 me=raise &reb,1.5,3.2,190,pray &serv,-1.6,3.2,170,pray +altarfire,0,0,1 cam:1.95,1.59,-0.12,0,1.23,2.67,1.75,1.59,0.16,0,1.23,2.68 ~fire:0:.6:7`,
  peace:`# at=1,-9 clear=12
& me 0 0 90; abim 1.6 0 -90 give; guard*3 4 1 1.5 -90; serv -10 6 60
: table .8 1.6 .7
@3:20 me=give cam:-1.6,2.2,5.6,.8,1.1,.4,-1.2,2,4.8,.8,1.1,.4 ~drink:1:.5 ~harp:3:.4 serv>-2.4,1.6/.6`
 },
 Q:[[['종이 우물가에서 만난 사람은 누구인가요?','리브가','라헬','룻'],['리브가는 종의 낙타에게 무엇을 해 주었나요?','물을 길어 마시게 했다','풀을 베어 주었다','등을 빗어 주었다']],
  [['에서는 무엇을 먹고 장자의 명분을 팔았나요?','떡과 팥죽','무화과와 꿀','생선과 떡'],['리브가가 낳은 쌍둥이는 누구인가요?','에서와 야곱','가인과 아벨','므낫세와 에브라임']],
  [['목자들이 우물을 두고 다투자 이삭은 어떻게 했나요?','다투지 않고 다른 우물을 팠다','싸워서 빼앗았다','우물을 메웠다'],['"르호봇"이라는 이름은 무엇을 뜻했나요?','하나님이 넓게 하셨다','물이 짜다','돌이 많다']]]
}
