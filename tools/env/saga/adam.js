{ /*CH*/{n:'아담',sub:'하나님이 지으신 첫 사람',title:'태초에',place:'에덴 동산',look:{tunic:0xe4d8b8,sash:0x6f7f45,hair:0x2a1a10,skin:0xd6a274},
  intro:['태초에 하나님이 천지를 창조하셨다.','나는 아담.\n하나님이 흙으로 빚으시고 생기를 불어넣으신 사람이다.','이 동산의 모든 것이 하나님의 선물이다.\n나는 이곳을 가꾸고 지킨다.'],
  pray:['"하나님이 지으신 그 모든 것을 보시니 보시기에 심히 좋았더라." — 창세기 1장에서','"여자의 후손은 네 머리를 상하게 할 것이요." — 창세기 3장에서','"그때에 사람들이 비로소 여호와의 이름을 불렀더라." — 창세기 4장에서']}/**/:0,
 cl:{linen:[0xe4d8b8,1,0x8a9a5a],mantle:[0xb08a5a,6,0x6a4a2a],sash:0x6f7f45},
 P:{eve:['하와','w e8dcc0 - n p1','동산의 과일이 참 달아요.'],eve2:['하와','w a8855a - n p0 m8a6a48','아이들이 자라는 것을 보면 힘이 나요.','하와'],cain:['가인','m 8a5a3a - b','땅을 가는 일은 힘들지만 보람이 있습니다.'],abel:['아벨','m c9b99a -','양들이 저를 잘 따라요.'],seth:['셋','k c9b99a','아버지, 하나님 이야기를 또 해 주세요!']},
 A:{
  eden:{n:'에덴 동산',k:'green',r:40,sp:[0,10],riv:24,snd:'river',disc:[[0,-6,10,'g']],set:'lifetree -4 -16 1.1; knowtree 6 -15 1; figtree -17 2; figtree 17 4; figtree 20 -9; bush -7 5; bush 9 9; bush 14 -3; palms -14 -11; palms 15 -21',pc:'olive flock olive wheat palms olive',pop:'lion 1 13 4 3; goat 3 -10 8 5; camel 1 -20 12 3; bird 5 2 5 4; hen 3 7 2 3',
   npc:[['eve',2.4,-3,null,{c:'@eve'}],['eve',5,-10,2.6,{c:'#2,!fell',id:'eveb'}]]},
  land:{n:'에덴의 동쪽 땅',k:'dry',r:36,sp:[0,13],set:'tentbig -9 -5 1; wheat 13 -8; wheat 13 -14; altar 0 -20 .9 0 ?@altar; fire -4 1; rock 8 4 1; plough 9 -5; sheep 6 6 5; jar -6 0; heap 16 -3 .8',pc:'rocks acacia rocks acacia rocks',shop:[9,11],bed:[-9,-4],pop:'goat 3 -15 8 4; hen 3 -7 3 2',
   npc:[['eve2',-5,-1],['abel',4,3,null,{c:'#3,!gone'}],['cain',10,-3,null,{c:'#3,!gone'}],['seth',-3.4,.4,null,{c:'@seth'}]]}
 },
 C:[
  {n:'태초에',a:'eden',rw:6,end:'하나님이 지으신 모든 것을 보시니 보시기에 심히 좋았다.',s:[
   {t:'reach',at:[2,17],r:4,o:'물소리가 나는 남쪽 강가로 가 보기',cut:'river4'},
   {t:'voice',at:[1,-9],r:4,l:'하나님의 말씀 듣기',who:'하나님의 음성',o:'동산 한가운데로 가기',pre:'garden',p:['@1:21'],q:[['@1:24',1,1],['더 좋은 열매를 찾아 마음대로 먹겠습니다.',0]],wrong:'@1:23',cut:'keep'},
   {t:'collect',kind:'basket',pts:[[-15,4],[15,6],[18,-7]],l:'열매 거두기',noun:'열매',o:'무화과나무에서 열매 세 바구니 거두기',th:'@1:27'},
   {t:'act',at:[0,2],r:3,l:'짐승들의 이름 지어 주기',o:'동산 가운데로 돌아가 짐승들의 이름 지어 주기',cut:'names'},
   {t:'act',at:[0,-4],r:3,l:'잠들기',o:'나무 아래에서 쉬기',cut:'sleep',set:'eve'},
   {t:'talk',npc:'eve',o:'하와와 이야기하기',p:['@1:36'],y:'함께 이 동산을 지킵시다',cut:'good'}]},
  {n:'선악과',a:'eden',rw:4,ret:['eden',0,2,3.14],end:'하나님은 두 사람에게 가죽옷을 입히시고, 여자의 후손을 약속하셨다.',s:[
   {t:'voice',at:[4,-10],r:4,l:'하와에게 가 보기',who:'아담의 마음',o:'동산 가운데 나무 곁의 하와에게 가기',p:['@2:4'],q:[['하나님의 말씀만이 참되다',1,1],['뱀의 말이 그럴듯하다',0]],wrong:'@2:5',cut:'fall',set:'fell'},
   {t:'collect',kind:'basket',pts:[[-15,4],[15,6],[18,-7]],l:'무화과나무 잎 따기',noun:'나뭇잎',o:'무화과나무 잎 모으기'},
   {t:'act',at:[-14,-6],r:3.4,l:'나무 사이에 숨기',o:'서쪽 나무 사이로 숨기',cut:'hide'},
   {t:'voice',at:[-10,-5],r:5,l:'하나님의 말씀 듣기',who:'하나님의 음성',o:'하나님 앞에 서기',p:['@2:22','@2:24'],y:'(고개를 숙인다)',cut:'skins',go:['land',0,10,3.14]},
   {t:'talk',a:'land',npc:'eve2',o:'하와를 위로하기',p:['@2:32'],y:'@2:33'}]},
  {n:'가인과 아벨',a:'land',rw:8,end:'아담은 백삼십 세에 셋을 낳았다. 그때에 사람들이 비로소 여호와의 이름을 부르기 시작했다.',s:[
   {t:'talk',npc:'abel',o:'아들 아벨과 이야기하기',p:['@3:2','@3:5'],y:'@3:6'},
   {t:'collect',kind:'stone',pts:[[-12,-14],[10,-20],[14,8]],l:'제단 돌 옮기기',noun:'돌',o:'제단을 쌓을 돌 세 개 모으기',set:'altar'},
   {t:'talk',npc:'cain',o:'맏아들 가인에게도 알려 주기',p:['밭에서 난 것을 드리면 되겠지요.'],y:'@3:3',cut:'offer',set:'gone'},
   {t:'act',at:[13,-15],r:4,l:'아들들을 찾기',o:'들로 나가 돌아오지 않는 아들들 찾기',cut:'cain'},
   {t:'talk',npc:'eve2',o:'하와를 위로하기',p:['@3:20'],y:'하나님은 우리를 잊지 않으셨소',cut:'seth',set:'seth'}]}
 ],
 S:{
  i_adam0:`# at=0,-2 clear=60 title
@1:0 black t9 ~deepsea:0:.5:9 ~wind:2:.4:8
@1:1 cam:0,2,14,0,9,-30 h7 fx:light,.9 fx:glow,0,10,-30,40,1 ~holy:0:.6:6
@1:4 cam:0,3,14,0,11,-20,0,4,14,3,12,-20 fx:none -glow fx:clouds,13 h10 ~wind:0:.4:8
@1:5 cam:-20,5,32,4,0,14,-12,4,34,4,1,10 ~waves:0:.6:8
@1:7 cam:0,2,16,0,12,-20 h21 fx:noclouds +star,-9,13,-30,.7 fx:glow,9,15,-34,9,.6 ~harp:.5:.5
@1:9 h10 -star -glow fx:birds,12 cam:0,1.6,8,0,7,-6 ~wings:0:.7 ~birds:0:.7:7
@1:11 +lion,3,-4,1,20 +camel,-4,-5,1,40 +goat,1.4,-1,1,-10 +cow,-1.4,-7,1,10 +sheep,-2,0,1,90 cam:1,2.2,8,0,1,-4,-1,1.8,6,0,1,-4 ~cow:.8:.5 ~sheep:2:.5
@1:13 cam:0,1,3,0,1.4,-3 fx:glow,0,2,-4,14,.9 ~holy:0:.6:6
@1:14 -glow &me,0,0,0,lie me=up/.6 c:me t10 fx:petals ~harp:3:.5`,
  river4:`# at=3,16
& me 0 0 0 look
@1:15 cam:-5,4,-5,2,.3,9,-3,3,-4,3,.3,9 ~river:0:.6:9
@1:17 cam:-7,6,2,8,0,10,-5,5,3,9,0,9 ~river:0:.4:8
@1:18 c:me me=raise`,
  garden:`# at=1,-9
& me 0 1 180 look
@1:19 wide ang10 big3 ~birds:0:.5:8
@1:20 cam:1,2.2,3,-5,3.2,-7,1,2.2,3,5,3.2,-6`,
  keep:`# at=0,-6
& me 0 0 0 pray
@1:25 wide ~windsoft:0:.4:7
@1:26 h9 ~holy:0:.3:6`,
  names:`# at=0,2 clear=26
: sheep=sh 2 2.6 1 200; lion 4.2 3.4 1 220; bird -1.8 2.2 1.6 160; camel -5 5 1 150; goat 1 4.4 1 190; cow -2.4 5.4 1 170; hen .6 2 1 180
& me 0 0 0 look
@1:29 cam:-3.4,2.6,-3.2,1,.9,3.4,-2.6,2.4,-2.8,1,.9,3 ~birds:0:.5:7
@1:30 me=point cam:3.0,1.9,5.6,0,1.3,0,2.4,1.8,5,0,1.35,0 ~sheep:1:.7 ~lion:2.6:.5 ~wings:4.4:.5
@1:31 me=0 c:me`,
  sleep:`# at=0,-4 clear=20
& me 0 0 0 lie; eve 0 4 180
@1:32 -eve cam:2.4,1.5,2.4,0,.3,0,2,1.2,2,0,.3,0 h20 fx:glow,0,1.4,0,7,.6 ~holy:0:.5:8
@1:33 h8 -glow &eve,0,7,180 me=up eve>0,2.2 cam:-1.4,1.7,-1.6,0,1.2,5 ~harp:.4:.5
@1:34 me=raise two:eve
@1:36 eve=give`,
  good:`# at=0,-2 clear=6
& me -.6 0 0 look; eve .6 0 0 look
@1:37 cam:0,1.3,3.4,0,1.4,0,0,1.3,3,0,1.45,0 fx:glow,0,2.4,-1,10,.7 ~holy:0:.4:8
@1:38 cam:0,2.2,-4,0,1.6,6,0,3.6,-7,0,1.2,6 fx:birds,8 ~birds:0:.6:7
@1:40 cam:-10,7,12,2,1.5,-10,-8,8,14,2,1.5,-10 h17
@1:41 c:me me=pray`,
  i_adam1:`# at=5,-13.2 clear=20 title hide=x
& eve 0 2.2 180 look
: snake=sn 1.2 .2 1 -10
@2:0 cam:3.4,.5,3.6,1.1,.1,.6,2.6,.45,3.0,1.0,.1,.6 sn>.7,.9 ~snake:.6:.9
@2:1 cam:1.9,.5,2.6,.7,.12,.8 ~snake:0:.6
@2:2 c:eve
@2:3 cam:.2,1.7,3.4,.7,.1,.9 ~snake:.3:.8`,
  fall:`# at=5,-13.2 clear=20
& eve 0 2.0 180 look; me -1.1 3.0 150
: snake=sn 1.6 .6 1 -40
@2:6 cam:-1.8,1.7,4.6,.6,2.4,-1.6 ~windsoft:0:.4:6
@2:7 eve=raise eve=0/.35 eve^me/.35 eve=give/.45 me=eat/.7 two:eve ~leaves:.6:.6 ~eat:5.5:.4
@2:9 h18 fx:dark,.25 me=slump eve=cover ~wind:0:.5:8 ~thunderfar:1:.5
@2:10 by:eve quiet
@2:11 by:me quiet`,
  hide:`# at=-15,-7 clear=16
& me 0 0 60 cover; eve -.8 .5 60 cover
: bush 1.1 .4 1
@2:13 h17 cam:4.2,1.4,3.0,-.2,.9,0,3.4,1.3,2.4,-.2,.9,0 ~leaves:.5:.7 ~wind:0:.5:9
@2:14 me=bow cam:.9,3.6,3.2,-.2,.7,.2 fx:glow,4,3,2,9,.6 ~holy:0:.4:5
@2:15 me=kneel quiet
@2:16 cam:2.6,2.4,1.4,-.2,.8,.2 ~holy:0:.3:5
@2:17 me=point quiet
@2:18 eve=kneel cam:2.0,1.9,2.2,-.7,.7,.4
@2:19 quiet`,
  skins:`# at=-9,-4 clear=16
& me -.5 0 0 bow; eve .5 0 0 bow
@2:26 h17 +robe,0,1,.8 fx:glow,0,1.4,.6,6,.6 me=up/.5 eve=up/.5 cam:0,1.5,4,0,.9,.2,0,1.4,3.2,0,1.0,.2 ~holy:0:.4:7
@2:28 me>1.5,9 eve>.5,9 cam:-3,2.4,12,0,1.1,3,-2,2.0,13.4,.8,1.2,7 ~steps:.4:.5:7
@2:31 -me -eve +firesword=f1,-1.6,2,1.6,0,1.2 +firesword=f2,1.6,2,1.6,0,1.2 f1=spin f2=spin fx:glow,0,2,1.6,12,.8 cam:0,1.7,10,0,2.2,0,0,2.2,14,0,2.2,0 h19 ~bigfire:0:.7:9`,
  i_adam2:`# at=3,1 clear=12 title
& abel 0 0 90 look; cain 7 -5 180 work; me -4 1 90
: sheep=a 1.4 1 1 -60; sheep=b 2.2 -.4 1 -100; sheep=d 1.8 2.4 1 -90
@3:0 cam:-9,5,12,3,.8,-2,-6,4,10,3,.8,-2 ~sheep:.8:.5 ~lamb:3:.5 ~dig:5:.4
@3:1 to:land,-5,-1 &eve2,0,0,0 c:eve2
@3:4 to:land,3,1 &abel,0,0,90,talk &cain,2.4,0,-90 +sheep,.4,1.4,1,0 two:cain`,
  offer:`# at=0,-20 clear=14
& abel -1.7 1.6 150; cain 1.9 1.8 210; me -.4 5 180 look
: altar=al 0 0 .9; lamb -1.0 1.2 1 40; sheaves 1.4 .9 .6
@3:7 abel=kneel cam:3.4,2.2,5.2,0,.8,.4,2.8,2,4.6,0,.8,.4 ~lamb:.4:.5
@3:8 -lamb +altarfire,-0.02,0,.92 cain=0 cain^40 cain=slump/.5 ~ignite:.3:.8 ~fire:.6:.6:7
@3:9 c:cain cain=0 h17 ~holy:0:.3:5
@3:10 cam:2.9,1.2,3.4,1.8,1.35,1.6,2.6,1.3,2.8,1.8,1.4,1.7
@3:12 h19 abel>9,2 cain>7.6,2.4 cam:-4,2.0,7.5,6,.9,1,-3.6,2,7.5,8,.9,1 fx:dark,.3 fo ~wind:0:.6:8 ~thunderfar:4:.7`,
  cain:`# at=13,-14 clear=16
& cain 0 0 20 slump; me -5 5 140 look
@3:13 h18 cam:1.6,2.6,3.2,0,1,0 fx:glow,0,4,-2,10,.5 ~holy:0:.4:5
@3:14 quiet cain=0
@3:15 cam:-1.4,.8,2.4,0,1.3,0 ~heart:0:.6:6
@3:17 cain=kneel quiet
@3:18 cam:1.8,2.6,3,0,.8,0 ~holy:0:.3:5
@3:19 cain=0 cain>7,-12 me=slump/.3 cam:-6.2,2,7,3,1,-5 ~steps:0:.5:6 ~wind:0:.5:8`,
  seth:`# at=-2,6 clear=9
& me -.6 0 20; eve2 .7 0 -10 hug; seth 0 1.5 180 look
: basketbaby .5 .5 .01
@3:21 h17 cam:0,1.7,4.4,0,1.0,0,0,1.6,3.6,0,1.05,0 ~kidlaugh:1:.5
@3:22 me=raise eve2=pray seth=pray wide h18 ~harp:.4:.5`
 },
 Q:[[['하나님이 첫째 날에 지으신 것은 무엇인가요?','빛','바다','짐승'],['아담이 하나님께 받은 일은 무엇인가요?','동산을 경작하며 지키는 일','성을 쌓는 일','배를 만드는 일']],
  [['뱀의 말은 하나님의 말씀과 비교해 어땠나요?','거짓이었다','똑같았다','더 친절했다'],['하나님이 아담과 하와에게 지어 입히신 것은?','가죽옷','비단옷','갑옷']],
  [['아벨이 하나님께 드린 것은 무엇인가요?','양의 첫 새끼','곡식 단','금과 은'],['아벨 대신 하나님이 주신 아들의 이름은?','셋','노아','에녹']]]
}
