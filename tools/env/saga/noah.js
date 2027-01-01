{ /*CH*/{n:'노아',sub:'당대에 완전한 의인',title:'하나님과 동행한 사람',place:'홍수 전의 땅',look:{tunic:0x9a7a52,sash:0x4a3320,hair:0xc8c0b0,beard:true,mantle:0x5a6a4a,skin:0xcf9c70},
  intro:['땅에 사람의 악이 가득하던 때.','나는 노아.\n세 아들 셈과 함과 야벳의 아버지다.','마을은 점점 거칠어지지만\n나는 하나님과 함께 걷기를 원한다.','그런 나에게 하나님이 말씀하신다.\n방주를 만들라고.'],
  pray:['"노아는 여호와께 은혜를 입었더라." — 창세기 6장에서','"노아가 그와 같이 하여 하나님이 자기에게 명하신 대로 다 준행하였더라." — 창세기 6장에서','"내가 내 무지개를 구름 속에 두었나니." — 창세기 9장에서']}/**/:0,
 cl:{linen:[0xa58a62,1,0x4a3a22],mantle:[0x5f6b48,2,0x2c3420,0xc9a35a],sash:0x4a3320},
 P:{mason:['시날 사람','m 9a7a4a d8c8a8 b a5a3a24',''],wife:['노아의 아내','g 7a5a6a d8c8a8','당신 곁에서 돕겠어요.'],shem:['셈','m 6f7f55 - b a5a3a22','아버지, 무엇이든 시키세요.'],ham:['함','m 8a5a3a - b','나무가 정말 큽니다.'],japheth:['야벳','m 7a8fa6 -','역청 냄새가 코를 찌르네요!'],worker:['일꾼','m b89a5a -','벽돌을 더 가져와라!']},
 A:{
  yard:{n:'방주를 짓는 언덕',k:'hill',r:42,sp:[0,20],set:'arkframe -4 -16 1 90 ?#1,@wood; ark -4 -16 1 -90 ?#2-; tentbig 16 6 1; logs 12 -6 1 20 ?#1,@plan; planks 9 -4 1 ?#1,@plan; pitch 6 -5 1 ?#1,@wood; scaffold 8 -16 1 ?#1,@wood; house -24 12 5 5 3 0; house -29 4 5 6 3 1; fire 10 8',pc:'oak rocks oak wheat oak rocks',shop:[-16,16],bed:[16,6],pop:'goat 3 -16 6 4; hen 4 12 12 3; camel 1 24 -4 3',
   npc:[['wife',12,4],['shem',5,-5,null,{c:'#1-2'}],['ham',9,-8,null,{c:'#1,@plan',act:'work'}],['japheth',1,-8,null,{c:'#1,@plan',act:'work'}]]},
  ararat:{n:'아라랏 산',k:'green',r:38,sp:[0,12],set:'ark -6 -22 1 -90; altar 4 -4 1 0 ?@altar; tentbig 16 4 1; rock -14 2 1.4; rock 18 -10 1.6; bush 6 10; bush -9 9',pc:'rocks olive rocks olive rocks',bed:[16,5],pop:'goat 4 -12 6 6; bird 6 6 6 5; camel 2 14 -10 4',
   npc:[['shem',6,2,null,{id:'shem2'}],['wife',11,2,null,{id:'wife2'}],['japheth',-3,3,null,{id:'jap2'}]]},
  shinar:{n:'시날 평지',k:'sand',r:42,sp:[0,20],set:'tower 0 -20 5; house -20 4 5 5 3 0; house 22 6 5 6 3 1; stall 12 12; fire -8 6',pc:'palms cart palms rocks palms',crowd:[[-6,4],[7,2],[4,9],[-10,10],[10,-4]],pop:'camel 2 -18 14 4; hen 3 14 16 3',
   npc:[['worker',2,2,null,{act:'work'}]]}
 },
 C:[
  {n:'노아의 방주',a:'yard',rw:8,end:'노아는 하나님이 자기에게 명하신 대로 다 준행하였다.',s:[
   {t:'talk',npc:'shem',o:'맏아들 셈과 이야기하기',p:['@1:6'],y:'@1:8',cut:'call',set:'plan'},
   {t:'collect',kind:'sack',pts:[[20,-4],[-18,-6],[2,12]],l:'고페르 나무 옮기기',noun:'고페르 나무',o:'방주 지을 고페르 나무 세 묶음 모으기',set:'wood'},
   {t:'act',at:[4,-10],r:4,l:'방주 뼈대 맞추기',o:'방주 뼈대로 가서 나무 맞추기',cut:'build'},
   {t:'voice',at:[-3,-5],r:6,l:'방주를 바라보며 생각하기',who:'노아',o:'아직 보이지 않는 일을 생각해 보기',p:['@1:22'],q:[['하나님이 말씀하신 대로 끝까지 짓자',1,1],['이제 그만두자',0]],wrong:'(보이지 않아도 하나님의 말씀은 반드시 이루어진다.)',cut:'press'},
   {t:'collect',kind:'basket',pts:[[-20,8],[18,10],[12,-14]],l:'양식 모으기',noun:'양식',o:'사람과 짐승이 먹을 양식 모으기',pre:'food'},
   {t:'talk',npc:'shem',o:'셈에게 양식을 확인하기',p:['@1:19'],y:'@1:20',cut:'done'}]},
  {n:'홍수와 비둘기',a:'yard',rw:10,ret:['yard',0,14,3.14],end:'노아와 그 가족, 그리고 모든 짐승과 새가 종류대로 방주에서 나왔다.',s:[
   {t:'talk',npc:'wife',o:'아내와 함께 짐승들 맞이하기',p:['@2:1'],y:'@2:2',cut:'animals'},
   {t:'collect',kind:'sheep',pts:[[-18,2],[14,14],[20,-8]],l:'짐승 이끌기',noun:'짐승',o:'뒤처진 짐승 세 마리 방주로 이끌기'},
   {t:'act',at:[-2,-9],r:4,l:'방주로 들어가기',o:'가족과 함께 방주로 들어가기',cut:'flood',fade:1},
   {t:'act',at:[-2,-9],r:6,l:'비둘기 내보내기',o:'방주에서 비둘기를 내보내기',cut:'dove',go:['ararat',-2,-13,0]},
   {t:'voice',a:'ararat',at:[-2,-13],r:7,l:'하나님의 말씀 기다리기',who:'하나님의 음성',o:'방주에서 나갈 때를 하나님께 여쭙기',p:['@2:25'],y:'말씀대로 나가겠습니다',cut:'out'}]},
  {n:'무지개와 바벨',a:'ararat',rw:12,ret:['ararat',0,10,3.14],end:'그러나 하나님은 흩어진 세상에서 한 사람을 부르실 것이었다. 그 이름은 아브람이다.',s:[
   {t:'collect',kind:'stone',pts:[[-12,4],[14,-8],[8,10]],l:'제단 돌 모으기',noun:'돌',o:'제단을 쌓을 돌 세 개 모으기',set:'altar'},
   {t:'act',at:[4,-2],r:3.4,l:'번제 드리기',o:'제단에서 여호와께 번제 드리기',cut:'altar'},
   {t:'talk',npc:'shem2',o:'셈과 이야기하기',p:['@3:6'],y:'@3:7',cut:'rainbow'},
   {t:'act',at:[0,8],r:4,l:'포도나무 심기',o:'남쪽 밭에 포도나무 심기',cut:'vine',go:['shinar',0,18,3.14]},
   {t:'talk',as:'mason',a:'shinar',npc:'worker',o:'먼 훗날 시날 사람이 되어 탑 쌓는 일꾼과 이야기하기',p:['@3:17'],q:[['하나님은 땅에 충만하라고 하셨습니다',1,1],['탑이 높을수록 좋지요',0]],wrong:'@3:20',cut:'babel',go:['ararat',0,10,3.14]}]}
 ],
 S:{
  i_noah0:`# at=-20,14 clear=8 title
& man*7 0 0 4; wife 9 -3 -90
@1:0 cam:14,8,14,-2,1,-4,11,7,12,-2,1,-4 mans=point ~murmur:0:.5:7 ~shout:1.5:.4 ~wind:3:.3:6
@1:1 to:yard,-4,4 &me,0,0,20,clasp cam:1.5,1.75,3.1,0,1.4,0,1.0,1.6,2.0,0,1.45,0 h7 ~harp:.5:.4
@1:4 c:me me=gaze`,
  call:`# at=4,2 clear=14
& me 0 0 180 kneel
@1:9 cam:1.3,1.25,-2.7,0,.95,0,.9,1.1,-1.9,0,1.0,0 fx:glow,0,5,3,14,.6 ~holy:0:.6:8 ~thunderfar:.5:.5
@1:10 cam:-1.5,1.5,-3.0,0,1.15,0,-1.1,1.4,-2.3,0,1.15,0
@1:12 me=gaze cam:-1.0,1.45,-2.1,0,1.4,0,-.7,1.45,-1.6,0,1.45,0
@1:13 me=0 quiet c:me`,
  build:`# at=0,-10 clear=16
& me 2.4 0 200 work; shem .2 .6 180 work; ham 4.4 -.2 200 work; japheth -3 .4 160 work
@1:14 cam:13,7,14,-2,2.6,-6,11,6,12,-2,2.6,-6 ~hammer:0:.6:7 ~saw:1.5:.5:6
@1:15 cam:-9,3,7,-2,2.6,-6,-7,2.6,7.5,-1,2.6,-6 ~chop:0:.6:7 ~hammer:2:.4:6
@1:16 +pitch,3.2,1.0 c:me ~woodbreak:.5:.3 ~hammer:0:.4:6`,
  press:`# at=0,-10 clear=16
& me 2.4 .8 200 work; shem .2 1.0 180 work; ham 4.6 .2 200 work; japheth -3 .8 160 work
@1:23 cam:6,2.4,8,-1,2.4,-6,5,2.2,7,-1,2.4,-6 h17 ~hammer:0:.7:8 ~saw:2:.4:5`,
  food:`# at=2,2 clear=10
& me 0 0 180 look
@1:17 cam:2.4,2.4,-4.4,0,1.3,1,2.0,2.2,-3.8,0,1.3,1 fx:glow,0,5,4,12,.5 ~holy:0:.4:6
@1:18`,
  done:`# at=0,-6 clear=16 hide=arkframe,scaffold,logs,planks
: ark -4 -10 1 -90
& me 1 3 20 raise; wife 2.4 3.4 10; shem -.6 3.4 170 cheer; ham -2 3.2 170 cheer; japheth 3.8 3.0 190 cheer
@1:25 cam:15,8,19,-3,3,-8,12,6.4,17,-3,3,-8 h17 ~cheer:.4:.4 ~harp:2:.4
@1:26 me=clasp wife=clasp cam:2.2,1.7,7.2,1.4,1.6,2,1.8,1.65,6.4,1.4,1.65,2`,
  i_noah1:`# at=0,-2 clear=24 title
& me -2.4 -2.6 -60 look; shem -1.0 -3.0 -60
@2:0 fx:ramp,-6,-5.53,-10.47,1.85 parade:1.15,2.6,17;goat,sheep,deer+stag,donkey,camel;-26,14|-16,7|-9,1|-6,-3.5|-6,-5.6;out cam:7,4.6,12,-8,1.6,-2,4,3.4,10,-9,1.6,-2 fx:birds,8 ~wings:0:.6 ~lamb:1:.4 ~birds:0:.5:7 ~hoof:0:.3:7`,
  animals:`# at=-2,-6 clear=30
& me .2 -.4 -60 point; wife 1.5 -.2 -70
@2:4 fx:ramp,-4,-1.53,-6.47,1.85 parade:1.15,2.8,27;sheep,goat,donkey,cow,horse,lion,stag+deer,camel,elephant,fox,hen,sheep,goat,deer,sheep;-34,15|-22,9|-12,5|-6,2.6|-4,-.4|-4,-6.4|-4,-8.6;in cam:2.6,2.8,8.8,-8,1.2,2.4,1.4,2.4,7.8,-8,1.2,2.4 fx:birds,10 ~hoof:0:.5:8 ~cow:1:.6 ~sheep:2.4:.5 ~lion:4:.5 ~wings:.3:.5
- t5 cam:-6.0,1.35,10.2,-10.6,1.15,3.6,-4.8,1.3,9.6,-9.6,1.15,3.0 ~hoof:0:.6:5 ~camels:1:.4
- t5 cam:.6,2.6,1.2,-4,2.0,-4.4,-.2,2.8,1.8,-4,2.2,-5 ~hoof:0:.5:5 ~sheep:1:.4 ~wood:.6:.3
@2:3 me=gaze wife=gaze cam:-2.0,1.6,1.9,.7,1.35,-.4,-1.6,1.55,1.5,.7,1.4,-.4 fx:glow,1,4.5,4,12,.5 ~holy:0:.5:6
@2:6 me=0 me^150 cam:1.5,1.6,-2.6,.2,1.45,-.4,1.35,1.55,-2.2,.2,1.45,-.4 ~camels:.5:.5
- t6 me^-60 cam:8,3.4,11,-6,1.6,0,6.4,3.0,10,-6,1.7,-1 ~hoof:0:.5:6 ~wings:0:.4 ~lion:3:.35`,
  flood:`# at=-2,-8 clear=30
& me -4 3.6 180; wife -3.2 4.8 180; shem -4.6 6.0 180; ham -3.4 7.2 180; japheth -4.6 8.4 180; woman1 -3.4 9.4 180; woman2 -4.6 10.6 180; woman4 -3.4 11.8 180
@2:7 fx:ramp,-4,.47,-4.47,1.85 me>-4,-6.8 wife>-3.4,-5.2 shem>-4.5,-3.6 ham>-3.5,-2 japheth>-4.5,-.4 woman1>-3.5,.9 woman2>-4.5,2.4 woman4>-3.5,3.8 cam:2.6,2.6,7.5,-4,1.9,-1,1.4,2.8,6.4,-4,2.2,-3 fx:clouds,11,1 h17 ~steps:0:.6:6 ~thunderfar:1:.6
@2:8 -me -wife -shem -ham -japheth -woman1 -woman2 -woman4 fx:shut fx:dark,.3 fx:rain cam:1.6,2.6,7.5,-4,2.6,-4,.4,2.4,6,-4,2.8,-4 ~gate:2.2:1 ~wood:.5:.6 ~thunder:4:.9 ~rain:.6:.8:9
@2:9 cam:16,5,18,-3,3,-8,18,7,22,-3,3,-8 fx:bolt shake fx:water,-2.6,1.2,7,.3 ~thunder:0:1 ~rain:0:.9:9 ~gale:0:.6:9
@2:11 cam:22,5,20,-2,3,-8,25,7,16,-2,3,-8 fx:water,1.0,2.3,6,.5 fx:dark,.3 ~storm:0:.8:9 ~waves:0:.8:9 ~shipcreak:1:.8
@2:10 to:yard,2,14 +arkroom,0,0 &me,0,-.6,0,clasp &wife,1.3,-.9,-14,clasp &shem,-1.3,-.9,14,clasp &ham,-2.6,-1.6,22,clasp &japheth,2.6,-1.6,-22,clasp fx:nowater fx:norain fx:dark,.12 fx:lamp,1.9,1.6,.5,1.8 +lampstand,2.1,.3 cam:.5,1.65,3.1,0,1.35,-.8,.25,1.6,2.1,0,1.42,-.8 ~shipcreak:0:.8 ~rain:0:.3:8`,
  dove:`# at=-2,-8 clear=30
: ark=boat2 200 200 .1
@2:13 fx:shut,1 fx:water,2.6,2.1,6,.25 cam:24,8,20,-2,3,-8,20,6,20,-2,3,-8 fx:clouds,13 h9 ~wind:0:.7:9 ~waves:0:.5:8
@2:14 &me,2,-3.2,20,raise me@2,-3.2,20,6.2 +dove=dv,2.55,-2.6,1.9,60,8.35 dv>-6,-14,13/.35 cam:4.6,8.3,1.6,2,7.7,-3.2,4.1,8.1,.8,2,7.75,-3.2 ~dove:2:.7 ~wings:0:.7
@2:15 me=give dv@-3,-10,20,10.5 dv>2.3,-2.65,7.85 cam:.2,8.1,1.0,2,7.6,-3.2,.5,8.0,.5,2,7.65,-3.2 ~wings:0:.7 ~dove:3:.6
@2:17 h18 me=raise -dv +dovebr=db,5.2,-6.5,1.7,-50,9.6 db>1.5,-2.6,8.75 cam:4.4,8.3,.6,2,7.75,-3.2,3.9,8.2,0,2,7.8,-3.2 ~wings:0:.6 ~harp:3:.5
@2:18 h8 -db +dove=dw,2.5,-2.7,1.9,40,8.4 me=gaze dw>8,-16,14/.25 cam:.4,8.0,-.4,2.2,7.8,-3.2,.2,8.2,.2,3,8.1,-3 ~wings:.2:.7
@2:20 -me -dw to:ararat,-4,-12 cam:18,9,20,-3,2.4,-10,14,7,17,-3,2.4,-10 ~birds:0:.6:7`,
  out:`# at=-2,-12 clear=30
& me 0 5.0 20; wife 1.4 4.6 10; shem -1.0 6.2 20; ham 2.8 5.4 0; japheth 3.8 4.2 0
@2:27 fx:ramp,-6,-1.53,-6.47,1.85 me>3,9 wife>4.4,8.6 shem>1.6,8.8 ham>5.8,8.6 japheth>7,8 parade:1.15,2.6,7;sheep,goat,stag+deer,lion,camel,donkey,elephant,cow,fox,horse;-6,-8.6|-6,-6.4|-6,-1.5|-6,3;out cam:7.5,2.9,15.5,-3.5,1.0,-1,6,2.5,15,-4,1.0,-1 fx:birds,14 ~cheer:.5:.4 ~hoof:0:.5:8 ~wings:0:.6 ~lamb:2:.4
- t5.5 cam:-1.8,1.0,4.6,-6,1.4,-1.4,-1.4,1.2,5.4,-6.2,1.3,-.4 ~hoof:0:.6:5 ~sheep:1:.4 ~lion:3:.4
@2:26 me^10 wife^10 me=clasp wife=clasp cam:3.9,1.7,12.4,3.6,1.45,8.8,3.8,1.65,11.6,3.6,1.45,8.8`,
  i_noah2:`# at=2,2 clear=12 title
& me 0 0 180; wife 1.4 .4 180; shem -1.4 .4 180
@3:2 cam:12,8,16,-3,3,-14,9,6,14,-3,3,-14 h10 ~birds:0:.6:7 ~windsoft:0:.4:7`,
  altar:`# at=4,-4 clear=14 hide=altar
: altarfire 0 0 1
& me 0 3.0 180 kneel; wife 1.6 3.4 190 clasp; shem -1.6 3.4 170 clasp; ham -3 3.6 160 clasp; japheth 3 3.8 200 clasp
@3:0 cam:5.2,2.4,.4,0,1.2,2,4.6,2.2,.6,0,1.2,2.2 fx:smoke,0,0,1.4 ~fire:0:.7:9 ~ignite:.2:.6
@3:1 cam:1.9,1.35,.9,0,.98,3,1.55,1.25,1.2,0,1.0,3 fx:glow,0,6,6,14,.5 ~holy:0:.5:8
@3:3 me=clasp cam:-3.4,1.9,.2,0,1.25,3.3,-2.8,1.8,.7,0,1.3,3.3
@3:5 me=gaze cam:1.3,1.6,.9,0,1.42,3,1.1,1.55,1.3,0,1.45,3`,
  rainbow:`# at=2,6 clear=14
& me 0 0 180 look; wife 1.3 .3 180 look; shem -1.3 .3 180 look; ham -2.5 .6 170 look; japheth 2.5 .7 190 look
@3:8 cam:1.6,1.5,-3,0,1.35,0,1.3,1.5,-2.5,0,1.38,0 fx:clouds,14 h16 ~holy:0:.5:8
@3:10 +rainbow,0,-46,1.6,0,-8 cam:1.4,1.5,6.4,0,7,-20,.8,1.7,7.4,0,9,-20 ~harp:.2:.6 ~holy:1:.4:7
@3:11 me=clasp wife=clasp shem=clasp cam:-1.7,1.55,-3.2,0,1.35,.2,-1.3,1.5,-2.6,0,1.38,.2
@3:14 me=0 me^150 shem^90 cam:1.0,1.55,-2.2,0,1.42,0,.85,1.5,-1.8,0,1.45,0`,
  vine:`# at=0,9 clear=12
& me 0 0 0 work; shem -2 .6 20 work; ham 2.2 .4 -20 work
: grapes 0 1.6 .8
@3:13 ~dig:.4:.7 ~birds:0:.5:6
@3:12 cam:9,6,11,-2,1,-6,11,8,13,-2,1,-8 ~kidlaugh:1:.5
@3:16 to:shinar,0,2 &man*12,0,0,6 cam:14,8,16,0,5,-20,11,7,14,0,6,-20 h11 ~murmur:0:.6:8 ~hammer:1:.4:6`,
  babel:`# at=0,0 clear=20
& man*10 0 0 4.6 180 work; worker 1.4 3 180 point
@3:18 cam:9,3,10,0,4,-14,7,2.6,9,0,5,-16 ~hammer:0:.6:7 ~stone:1:.5
@3:22 cam:4,14,6,0,1,0,3,12,5,0,1,0 fx:clouds,16,1 fx:glow,0,16,-14,24,.5 ~thunderfar:0:.8 ~holy:.5:.4:7
@3:24 h17 mans=point worker=held cam:4,1.8,7,0,1.2,0,3.4,1.7,6,0,1.2,0 ~murmur:0:.9:8 ~shout:1:.6
@3:25 mans=0 mans>-14,16 worker>12,14 cam:10,7,-4,-2,1,8,12,9,-6,-4,1,12 ~steps:0:.6:7 ~camels:2:.4 ~wind:0:.5:8`
 },
 Q:[[['노아가 방주를 지은 까닭은 무엇인가요?','하나님이 명하셨기 때문','배를 팔려고','고기를 잡으려고'],['방주의 안팎에 칠한 것은 무엇인가요?','역청','금','포도즙']],
  [['비는 땅에 며칠 동안 내렸나요?','사십 일','칠 일','백 일'],['비둘기가 입에 물고 온 것은?','감람나무 새 잎','무화과 열매','보리 이삭']],
  [['하나님이 언약의 표로 구름 속에 두신 것은?','무지개','별','불 기둥'],['바벨에서 하나님은 무엇을 혼잡하게 하셨나요?','사람들의 언어','강물','밤과 낮']]]
}
