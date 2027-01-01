{ /*CH*/{n:'아브라함',sub:'데라의 아들 · 믿음의 조상',title:'갈 바를 알지 못하고',place:'하란',look:{tunic:0xb89a70,sash:0x6a3a1a,hair:0xd9d2c6,beard:true,mantle:0x7a4a2a,skin:0xcf9c70},
  intro:['갈대아 우르를 떠나 머문 땅, 하란.','나는 아브람.\n아내 사래와 조카 롯과 함께 산다.','내 나이 일흔다섯.\n이제 편히 쉴 나이라고들 한다.','그런데 여호와께서 나를 부르셨다.\n보여 줄 땅으로 가라고.'],
  pray:['"내가 네게 보여 줄 땅으로 가라." — 창세기 12장에서','"아브람이 여호와를 믿으니 여호와께서 이를 그의 의로 여기시고." — 창세기 15장에서','"여호와의 산에서 준비되리라." — 창세기 22장에서']}/**/:0,
 me:['아브람'], cl:{linen:[0xc2a67c,1,0x6a2a1e],mantle:[0x7a4a2c,2,0x3a2014,0xd0a050],sash:0x5a2f1a},
 P:{sarah:['사라','g b07a5a e8dcc0 p1','장막 살림은 제게 맡기세요.','사래'],sarai:['사래','g b07a5a e8dcc0 p1','장막 살림은 제게 맡기세요.'],lot:['롯','m 6f8f75 - b m4a5a3a','삼촌, 양 떼가 참 많아졌어요.'],mel:['멜기세덱','m f0eadc f4f0e6 b me2c878 p1','지극히 높으신 하나님을 찬송합니다.'],sodom:['소돔 왕','m 6a2f3a - b c m3a2a5a','잃은 것을 되찾아 주다니 대단하오.'],guest:['나그네','m f2ecdc - m c9b48a p0 b','평안하시오.'],guest2:['나그네 둘째','m efe6d2 - me0d4b4 p0','……','나그네2'],guest3:['나그네 셋째','m ece2cc - mc0b090 p0 b','……','나그네3'],abim:['아비멜렉','m 7a3a5a - b c m2f4a6a','하나님이 너와 함께 계시는구나.'],isaac:['이삭','k d8c49a - z.82 p1','아버지, 오늘은 어디로 가요?'],angel:['천사','m ffffff - p0 ae2c878','……'],baby:['아기','k fff'],ser:['종 하나','m 9a8a6a 5c3a2a','짐은 다 실었습니다.'],elder:['하란의 노인','o 8a7a5a -','이 나이에 길을 떠난다고?']},
 A:{
  haran:{n:'하란',k:'town',r:40,sp:[0,14],set:'house -14 -10 6 5 3.2 0 1; house 14 -12 5 6 3 1; house -20 6 5 5 3 1; house 22 4 6 5 3.2 3 1; house 0 -22 7 6 3.4 0 1; tentbig 8 4 .9; fire 1 5; jar 4 2; well 0 -8',pc:'olive stall cart olive flock olive',shop:[-9,9],bed:[8,3.4],pop:'camel 3 20 14 5; goat 4 -14 18 5; hen 4 4 8 3',crowd:[[-6,-4],[6,-14],[-12,1]],
   npc:[['sarai',5,1],['elder',-4,-2],['lot',26,12]]},
  canaan:{n:'벧엘과 마므레',k:'green',r:42,sp:[0,16],set:'bigtree 10 -8 1.2; tentbig 13 -13 1; tentbig 20 -4 .8; altar -8 -14 1 0 ?@altar; altarfire -8 -14 1 0 ?#1,@altar2; rock -20 -10 1.4; fire 5 -3; table 6.5 -8.5 .8 0 ?@feast; sheep -16 8 6; sheep 14 12 5',pc:'oak rocks oak wheat oak rocks oak',bed:[13,-12.4],shop:[-20,14],pop:'camel 3 24 8 5; goat 5 -20 0 6; hen 3 16 -8 3',
   npc:[['lot',2,2,null,{c:'#1,!lotgo',id:'lot2'}],['sarah',11,-9.4,null,{c:'#1-2',id:'sarah2'}],['mel',-3,6,null,{c:'@kings,!vow'}],['sodom',0,6.6,null,{c:'@kings,!vow'}],['guest',6,-5.4,null,{c:'@guest,!gone'}],['guest2',7.6,-5.0,null,{c:'@guest,!gone'}],['guest3',8.8,-5.8,null,{c:'@guest,!gone'}]]},
  beer:{n:'브엘세바',k:'dry',r:38,sp:[0,14],set:'well 0 -4 1; bigtree 9 -10 .9 0 ?@tree; tentbig -12 -6 1; tentbig -18 2 .8; trough 2.6 -3 1; fire -6 0; sheep 10 6 7',pc:'acacia rocks acacia rocks acacia',bed:[-12,-5.4],shop:[14,14],pop:'camel 3 -20 12 5; goat 4 16 2 5',
   npc:[['abim',3,3,null,{c:'!oath'}],['isaac',-8,-1.4,null,{c:'@night'}],['ser',4,12,null,{c:'@night'}]]},
  moriah:{n:'모리아 산',k:'hill',r:40,sp:[0,26],bump:[0,-12,9,1.6],set:'rock -10 -12 1.4; rock 11 -14 1.6; bush 5.4 -15.6 1; bush 6 -14.6 .8; bush -8 -4; altar 0 -14 1 0 ?@built',pc:'rocks oak rocks oak rocks',pop:'bird 5 6 10 5',
   npc:[['isaac',2,22,null,{id:'isaac2',c:'!built'}],['ser',7,28,null,{id:'ser2'}]]}
 },
 C:[
  {n:'떠나라',a:'haran',rw:8,ret:['canaan',0,8,3.14],end:'아브람은 장막을 옮겨 헤브론에 있는 마므레 상수리 수풀에 이르러 살았다. 거기서도 여호와께 제단을 쌓았다.',s:[
   {t:'talk',npc:'sarai',o:'아내 사래에게 부르심을 전하기',p:['무슨 일이에요? 얼굴빛이 달라 보여요.'],y:'@1:4',cut:'sarai'},
   {t:'collect',kind:'sack',pts:[[-8,6],[12,8],[4,-4]],l:'짐 꾸리기',noun:'짐',o:'양식과 물과 장막 짐 꾸리기',th:'@1:8'},
   {t:'talk',npc:'lot',o:'동쪽 길 끝에서 기다리는 롯에게 가기',p:['@1:10'],y:'@1:11',cut:'depart',go:['canaan',0,14,3.14]},
   {t:'collect',a:'canaan',kind:'stone',pts:[[-14,-4],[-2,-20],[-18,-16]],l:'제단 돌 모으기',noun:'돌',o:'모레 상수리나무 곁에 제단 쌓을 돌 모으기',pre:'shechem',set:'altar'},
   {t:'act',a:'canaan',at:[-8,-11],r:3.4,l:'제단 쌓기',o:'제단에서 여호와의 이름 부르기',cut:'altar'},
   {t:'talk',a:'canaan',npc:'lot2',o:'목자들의 다툼 때문에 롯과 이야기하기',p:['삼촌, 목자들이 풀밭을 두고 다투고 있어요. 어떻게 할까요?'],q:[['@1:23',1,2],['내가 먼저 좋은 땅을 고르겠다.',0]],wrong:'@1:24',cut:'lot',set:'lotgo'},
   {t:'act',a:'canaan',at:[-14,2],r:4,l:'눈을 들어 바라보기',o:'언덕 서쪽에서 사방의 땅 바라보기',cut:'land'}]},
  {n:'별처럼 많은 자손',a:'canaan',rw:12,ret:['canaan',4,2,3.14],end:'아들 이삭이 태어났을 때 아브라함은 백 세였다. 하나님은 약속을 지키셨다.',s:[
   {t:'reach',at:[-1,9],r:4,o:'왕의 골짜기로 나온 두 왕 만나기',set:'kings'},
   {t:'talk',npc:'mel',o:'살렘 왕 멜기세덱의 축복 받기',p:['@2:3'],y:'가진 것의 십분의 일을 드립니다',pre:'melch',th:'@2:4'},
   {t:'talk',npc:'sodom',o:'소돔 왕에게 대답하기',p:['@2:5'],q:[['@2:8',1,1],['고맙게 받겠습니다.',0]],wrong:'@2:7',set:'vow'},
   {t:'act',at:[-4,4],r:4,l:'밖으로 나와 하늘 보기',o:'들로 나가 밤하늘 바라보기',cut:'stars',set:'guest'},
   {t:'talk',npc:'guest',o:'장막 앞의 나그네 세 사람 맞이하기',p:['지나가는 길이오. 평안하시오.'],y:'@2:25',cut:'feast',set:'feast'},
   {t:'act',at:[18,6],r:5,l:'여호와 앞에 서서 간구하기',o:'나그네들을 배웅하며 동쪽 언덕으로 가기',cut:'plead',set:'gone'},
   {t:'talk',npc:'sarah2',o:'장막의 사라에게 가기',p:['여보, 이리 와 보세요. 어서요!'],y:'(장막으로 들어간다)',cut:'isaac'}]},
  {n:'모리아 산',a:'beer',rw:15,end:'아브라함은 이삭과 함께 종들에게로 돌아와 브엘세바로 내려갔다.',s:[
   {t:'talk',npc:'abim',o:'그랄 왕 아비멜렉 만나기',p:['@3:1'],y:'@3:2'},
   {t:'talk',npc:'abim',o:'빼앗긴 우물 이야기 마치기',p:['@3:3'],y:'@3:4',cut:'oath',set:'oath'},
   {t:'act',at:[9,-6.5],r:3.6,l:'에셀 나무 심기',o:'우물 동쪽에 에셀 나무 심기',cut:'tree',set:'tree'},
   {t:'act',at:[-6,3],r:3.6,l:'밤의 음성 듣기',o:'장막 앞 불가에서 하나님의 음성 듣기',cut:'test',set:'night'},
   {t:'talk',npc:'isaac',o:'이삭을 깨우기',p:['으음… 아버지, 벌써 아침이에요?'],q:[['@3:12',1,1],['며칠 더 미루어야겠다.',0]],wrong:'@3:11',cut:'go',go:['moriah',0,26,3.14]},
   {t:'collect',a:'moriah',kind:'sack',pts:[[-6,18],[10,14],[-12,8]],l:'번제 나무 모으기',noun:'나무',o:'번제에 쓸 나무 모으기',pre:'far'},
   {t:'talk',a:'moriah',npc:'isaac2',o:'이삭과 함께 산에 오르기',p:['@3:22'],y:'@3:23',cut:'climb',set:'built'},
   {t:'act',a:'moriah',at:[0,-10.5],r:4,l:'하나님을 믿고 나아가기',o:'산 위의 제단으로 가기',cut:'jireh'}]}
 ],
 S:{
  i_abraham0:`# at=1,2 clear=6 title
& me 0 0 180 look
@1:0 cam:15,8,20,-1,2,-6,11,6,18,-1,2,-6 ~camels:.6:.5 ~murmur:0:.3:8
@1:2 h20 me=look fx:dark,.2 fx:glow,0,6,-6,12,.6 cam:1.6,1.2,-2.4,0,1.45,0 ~holy:0:.6:7
@1:3 me=kneel cam:2.4,2.8,-2.6,0,.8,0`,
  sarai:`# at=3.4,2 clear=8
& me 0 0 90; sarah 1.4 0 -90 look
@1:5 sarah=give c:sarah
@1:6 two:sarah ~harp:.2:.4`,
  depart:`# at=22,10 clear=20
& me 0 0 150; sarah -1.4 1.2 150; lot 1.6 .4 150; ser -3 1.6 150; man*5 -5 -1 2.2 150
: camel=c1 -2.6 -1.4 1 150; camel=c2 -5.4 -2.6 1 150; donkey=d1 -1.2 -2.4 1 150; sheep=s1 2.4 -1.4 1 150; sheep=s2 3 -2.2 1 150
@1:7 me>5,9 sarah>3.6,10.2 lot>6.6,9.4 ser>2,10.6 mans>0,8 c1>2.4,7.6 c2>-.4,6.4 d1>3.8,6.6 s1>7.4,7.6 s2>8,6.8 cam:9,3.6,14,1,1.4,3,8,3.4,16,2,1.4,6 ~camels:.4:.7 ~hoof:0:.3:8 ~steps:0:.4:8 ~sheep:2:.5
@1:12 to:canaan,2,20 &me,0,0,180 &sarah,1.4,.8,180 &lot,-1.6,.6,180 &man*4,0,4,2,180 +camel=c3,2.6,2.6,1,180 +camel=c4,-3,3,1,180 +donkey=d2,1.4,3.4,1,180 me>0,-7 sarah>1.4,-6 lot>-1.6,-6.4 mans>0,-4 c3>2.6,-4 c4>-3,-4 d2>1.4,-3.4 cam:-7,3,-7,0,1.4,2,-7,3.2,-11,0,1.4,-4 ~camels:.4:.6 ~wind:0:.4:9
@1:13 cam:8,7,6,0,1,-12,10,9,8,0,1,-14 ~harp:.4:.5`,
  shechem:`# at=7,-4 clear=12
& me 0 0 180 look
@1:14 cam:-8,3.4,7,3,2.6,-4,-6.4,3,6,3,2.6,-4 ~leaves:.4:.6 ~birds:0:.5:7
@1:15 c:me fx:glow,0,5,-3,10,.6 ~holy:0:.5:5
@1:16 fx:none c:me`,
  altar:`# at=-8,-14 clear=12 hide=altar
: altar 0 0 1; tentbig=tt 9 -1.5 1 0
& me 4.6 3.4 120; sarah 9.4 2.2 -60; lot 10.4 3.4 -90
@1:18 me>7,2.4 cam:2.4,3.0,10,7.6,1.2,1,3.4,2.5,8.6,8,1.2,1 h17 ~windsoft:0:.5:7 ~cloth:.4:.5
- t2.6 -altar +altarfire,0,0,1 me@0,2.8,180 me=raise sarah@1.4,3.4,190 sarah=pray lot@-1.5,3.4,170 lot=pray cam:5,2.6,7,0,1,1.4,4.2,2.4,6,0,1,1.4 ~stone:0:.4 ~fire:.2:.5
@1:17 cam:1.95,1.68,-0.12,0,1.31,2.67,1.75,1.67,0.16,0,1.32,2.69 fx:smoke,0,0,1.2 ~fire:0:.6:8 ~harp:.3:.5`,
  lot:`# at=2,0 clear=9
& me 0 0 90; lot 1.5 0 -90 look
@1:25 lot^20,-4 me^20,-4 cam:-2.4,1.9,2.2,8,1.6,-1.6,-1.8,1.9,1.6,10,1.6,-2 ~windsoft:0:.5:7
@1:26 lot=point
@1:27 lot>18,2 +sheep=s1,5,2,1,90 +sheep=s2,6,3,1,90 s1>20,3 s2>20,4 me=0 cam:-2.2,1.8,-1.6,8,1.2,1.4 ~sheep:.5:.6 ~steps:0:.4:6`,
  land:`# at=-14,2 clear=9
& me 0 0 0 look
@1:28 cam:3,1.8,4,0,1.3,0
@1:29 me^180 cam:0,2.0,3.4,0,2.2,-8,2.4,2.4,3.0,-3,2.4,-8 fx:glow,0,8,-9,14,.5 ~holy:0:.5:8
@1:30 me^90 cam:-3.4,2.2,0,8,1.6,0,-3.0,2.4,1.6,8,1.6,-3 ~wind:0:.4:8
@1:31 me=raise cam:7,6,9,0,1,0,10,8,12,0,1,0
@1:32 to:canaan,8,-9.6 &me,0,0,90 &sarah,1.5,0,-90 c:me
@1:33`,
  i_abraham1:`# at=0,4 clear=14 title
& man*14 0 0 3.4 180; me 0 -4 180; lot 1.6 -3.4 180
@2:0 me>0,-12 lot>1.6,-11.4 mans>0,-8 cam:-6,2.4,-13,0,1.3,-3,-5,2.2,-15,0,1.3,-8 ~march:0:.6:8 ~sword:1:.4 ~cheer:4:.4`,
  melch:`# at=-1.6,6 clear=11
& me 0 2.4 180; mel -1.3 0 0 give; sodom 1.5 .2 0
: cup -1.0 .5 1 0 0; breads -1.5 .55 .7
@2:1 cam:4.2,2.2,5.4,0,1.2,.4,3.4,2,4.6,0,1.2,.4 ~wind:0:.3:7
@2:2 c:mel ~harp:.3:.5`,
  stars:`# at=-4,4 clear=16
& me 0 0 180 look
@2:10 h21 cam:1.5,1.4,-2.2,0,1.45,0 fx:glow,0,6,-5,8,.4 ~crickets:0:.5:9 ~holy:0:.4:6
@2:12 -glow cam:.9,1.0,2.4,-.4,3.4,-4,.7,.9,2.6,-.6,5.0,-4 me=point ~holy:0:.5:8
@2:13 cam:1.95,1.68,-2.91,0,1.31,-0.13,1.75,1.67,-2.63,0,1.32,-0.12 me=raise ~crickets:0:.5:8
@2:14 c:me me=kneel
@2:18 h22 fx:glow,0,5,-4,12,.7 cam:1.8,2.4,-3,0,.7,0 ~holy:0:.6:7
@2:19 me=bow cam:-2.2,2.6,-2.6,0,.6,0
@2:20
@2:21 to:canaan,8,-9.6 h8 &me,0,0,90 &sarah,1.5,0,-90
@2:23 sarah=pray`,
  feast:`# at=7,-6 clear=12
& me -2.4 1.6 40; guest -.4 -.4 0; guest2 1.0 -.2 -10; guest3 2.2 -1.0 -20; sarah 5.4 -3.4 -60 look
: table .9 .9 .9 0
@2:26 me=give cam:-3.6,2.2,5.4,.8,1.0,0,-2.8,2.0,4.6,.8,1.0,0 ~pour:1:.5 ~eat:4:.4
@2:27 guest^me quiet
@2:29 two:guest ~harp:.3:.4
@2:30 c:sarah sarah=cover ~laugh:.3:.3
@2:31 guest^sarah c:guest
@2:32 c:sarah
@2:33 c:guest`,
  plead:`# at=18,6 clear=14
& me 0 0 90 raise; guest 5 0 90; guest2 6.4 .8 90; guest3 6.8 -.8 90
@2:34 guest2>16,1.4 guest3>16,-1 guest^me h17 ~windsoft:0:.5:7 c:me
@2:35 c:me quiet me=kneel
@2:36 cam:2.4,2.6,2.2,0,.8,0 fx:glow,4,4,0,10,.5 ~holy:0:.4:6
@2:37 c:me
@2:38 cam:1.9,1.3,1.9,0,.75,0,1.6,1.25,1.6,0,.78,0 ~holy:0:.4:5
@2:41 h7 -guest -guest2 -guest3 -glow me=0 +city,60,0,1.4,0,-1 me@-1.9,.2,95 fx:smoke,52,-10,1.5,0,3,1 fx:smoke,50,0,2.2,0,3,1 fx:smoke,52,8,1.7,0,3,1 cam:-4.4,2.6,1.6,22,5.4,-.6,-4.0,2.6,1.4,22,6.2,-.4 ~bigfire:0:.6:9 ~quake:0:.5:6
@2:42 c:me me=slump
@2:43 cam:1.6,1.2,2.6,0,1.2,0`,
  isaac:`# at=3,-9 clear=12
& me -.8 0 40 look; sarah .8 .2 -30 hug
: baby .72 .55 1 60 1.12
@2:44 cam:0,1.7,3.8,0,1.2,0,0,1.6,3.0,0,1.25,0 h9 ~baby:.6:.5 ~birds:0:.4:7
@2:46 c:sarah ~laugh:1:.4
@2:47 me=raise c:me
@2:48 two:me ~harp:0:.4`,
  i_abraham2:`# at=0,-2 clear=14 title
& abim 1.6 5 180; guard*4 4 7 1.6 180; me -1 2 20
@3:0 abim>.6,3.4 cam:-7,3.4,9,0,1,-1,-5.6,3,8,0,1.1,0 ~hoof:0:.4:6 ~wind:0:.3:7`,
  oath:`# at=1.4,.5 clear=10
& me -1.1 0 90 give; abim 1.1 0 -90; guard*3 4 2 1.6 -90
: lamb=l1 0 1.6 1 20; lamb=l2 .7 1.9 1 -30; lamb=l3 -.7 2.0 1 60; lamb=l4 .2 2.6 1 0; lamb=l5 1.2 2.8 1 90; lamb=l6 -1.2 2.7 1 -90; lamb=l7 -.2 3.3 1 40
@3:5 cam:3.4,2.6,6.4,0,.9,.6,2.8,2.3,5.6,0,.9,.6 ~lamb:.4:.7 ~sheep:2.6:.5`,
  tree:`# at=9,-7.4 clear=10 hide=x
: dryroot 0 -1.4 1.6
& me 0 0 180 work
@3:6 cam:3.6,2.4,4.4,0,1.0,-.6,3.0,2.2,3.8,0,1.1,-.6 ~dig:.3:.8 ~windsoft:0:.4:7`,
  test:`# at=-6,3 clear=12
& me 0 0 180 look
@3:7 h22 cam:4.4,2.6,5,0,1.0,-1 ~crickets:0:.6:8 ~fire:0:.4:8
@3:8 c:me fx:glow,0,6,-5,9,.4 ~holy:0:.6:9
- t4.5 -glow me=slump cam:2,1.2,-2.6,0,.8,0 ~wind:0:.5:8 ~heart:.5:.5:6`,
  go:`# at=-4,4 clear=14
& me 0 0 90; isaac 1.0 .8 90; ser -2 1.6 90; man3 -2.4 .2 90
: donkey=d -1 1.8 1 90
@3:14 h6 cam:4,1.8,4.4,0,1.0,.6 me=work ~donkey:.4:.7
@3:15 me=0 me>12,0 isaac>13,.8 ser>10,1.8 man3>9.6,.2 d>11,1.8 cam:3,2.2,6.4,1,1.2,0,12,2.0,6.4,11,1.2,0 ~chop:0:.5 ~steps:.6:.5:8 ~donkey:4:.4`,
  far:`# at=0,24 clear=14
& me 0 0 180 look; isaac 1.2 .4 180; ser -2 2 180; man3 -3 1.2 180
: donkey=d 3 2 1 160
@3:16 cam:1.8,2.0,4.6,0,3,-16,1.4,1.9,3.6,0,3.4,-18 ~wind:0:.6:8
@3:17 me^ser ser^me man3^me
@3:18 c:me ~harp:.3:.4`,
  climb:`# at=0,8 clear=22
& me -.6 6 180; isaac .7 6.4 180
: planks 200 0 .3; torch=t 0 0 .5
@3:19 t!me me>-.6,-6 isaac>.7,-5.6 cam:3.6,1.6,1,0,1.2,3,3.4,1.8,-9,0,1.3,-4 ~steps:0:.5:8 ~fire:0:.3:8
@3:20 me=0 c:isaac isaac^me
@3:21 me^isaac c:me
@3:24 me>-.6,-14 isaac>.7,-13.6 cam:2.4,1.8,-3.4,0,1.6,-14,2.4,2.2,-6,0,2,-18 ~wind:0:.5:7
@3:26 -t to:moriah,0,-12 &me,-1,1.4,120 &isaac,1.1,1.4,-120 +stonepile,0,-1.4,1`,
  jireh:`# at=0,-14 clear=16 hide=altar
: altar 0 0 1; ram=r 5.0 -1.8 1 -120; brush 5.2 -1.5 1.2; brush 5.9 -1.2 1
& me -1.6 1.4 130 look; isaac 1.2 1.6 200 bow; angel 40 0 0
@3:28 cam:4.4,2.2,6,0,1.0,.4,3.6,2,5.2,0,1.0,.4 me=work ~stone:.3:.7 ~wood:2:.6
@3:29 -isaac me=pray me@-.2,2.0,180 cam:-1.62,1.67,-0.13,-0.2,1.41,1.89,-1.48,1.67,0.07,-0.2,1.4,1.87 fx:light,.25 fx:glow,0,8,-6,16,.7 ~heart:0:.6:5 ~holy:3.4:.7:6
@3:30 angel@0,-5,0,4.6 cam:.7,1.7,4.4,0,4.4,-4,.6,1.8,4.0,0,5,-4.6 me=look fx:none
@3:31 c:me me=kneel by:god
@3:32 -angel -glow &isaac,-1.2,2.2,90 me@-.4,2.4,90 me=0 cam:-3.0,1.9,3.0,4.6,.8,-1.6,-2.4,1.8,2.6,4.6,.8,-1.6 ~sheep:.6:.8 ~leaves:.4:.7
@3:33 -r -brush -altar +altarfire,0,0,1 me^180 me=raise isaac^180 isaac=pray cam:1.55,1.68,-0.52,-0.4,1.31,2.27,1.35,1.67,-0.24,-0.4,1.32,2.29 fx:smoke,0,0,1.3 ~fire:0:.7:8
@3:34 cam:1.2,1.1,-3,-.4,1.5,2.2 fx:glow,0,9,8,18,.6 ~holy:0:.6:8
@3:35 h20 cam:1.55,1.68,-0.5,-0.4,1.32,2.29,1.35,1.68,-0.22,-0.4,1.31,2.27 ~harp:.5:.5
@3:37 h9 -glow me@0,4,0 isaac@1,4,0 me=0 isaac=0 me>-.4,16 isaac>.8,16 cam:-5,2.6,13,0,1.2,5,-5,2.6,15,0,1.2,10 ~steps:0:.5:7 ~birds:0:.5:7`
 },
 Q:[[['하나님은 아브람에게 어디로 가라고 하셨나요?','하나님이 보여 주실 땅','애굽의 궁','바다 건너 섬'],['아브람은 롯에게 어떻게 했나요?','먼저 땅을 고르게 했다','멀리 쫓아냈다','양을 빼앗았다']],
  [['하나님은 아브람의 자손이 무엇처럼 많을 것이라 하셨나요?','하늘의 별','산의 나무','강의 물고기'],['아브라함이 백 세에 얻은 아들은 누구인가요?','이삭','야곱','롯']],
  [['이삭 대신 번제로 드린 것은 무엇인가요?','숫양','비둘기','소'],['"여호와 이레"는 무슨 뜻인가요?','여호와께서 준비하신다','여호와는 나의 깃발','여호와는 평강']]]
}
