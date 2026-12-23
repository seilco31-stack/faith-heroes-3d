/* ---------- 자유 행동: 나귀, 몸짓, 두드리기, 따기, 양 안기, 돌발 사건, 고발과 추격, 전망대 ---------- */
var FR=null;
(function(){
  if(!IS_DAVID||!RW||!RW.doors||!VL||/[?&]nofree/.test(location.search)) return;
  var S0=(SAVED&&SAVED.fr)||{}, S=Math.sin;
  FR={found:S0.found||{},pick:S0.pick||{},pal:S0.pal||{},knock:S0.knock||{},ev:null,evT:38,heat:0,guards:[],away:0,ride:null,carry:null,act:null,job:S0.job||null,help:S0.help||0,pet:0,pray:0,cd:{}};
  function R(a,b){ return a+(b-a)*Math.random(); }
  function pickOne(a){ return a[Math.floor(Math.random()*a.length)]; }
  function dist(a,b){ return Math.hypot(a.x-b.x,a.z-b.z); }
  function out(){ return where==='village'&&!inside; }
  var _sd=saveData; saveData=function(){ var d=_sd(); d.fr={found:FR.found,pick:FR.pick,pal:FR.pal,knock:FR.knock,job:FR.job,help:FR.help}; return d; };
  function person(name,look){ return {name:name,look:look}; }
  function foods(){ return Object.keys(inv).filter(function(k){ return ITEMS[k]&&ITEMS[k].t==='food'; }).sort(function(a,b){ return ITEMS[a].sat-ITEMS[b].sat; }); }
  function takeFood(){ var f=foods()[0]; if(!f) return null; addItem(f,-1); return ITEMS[f].n; }

  /* --- 몸짓 --- */
  var POSES=[['손 흔들기','wave',3],['앉기','sit',0],['눕기','lie',0],['기도하기','pray',7],['춤추기','dance',9],['박수 치기','clap',4],['환호하기','cheer',4],['나귀 부르기','whistle',0]];
  FR.pose=function(a,t){ if(FR.ride&&a!=='wave'){ showHint('나귀에서 내린 뒤에 할 수 있습니다',2); return; }
    if(a==='whistle'){ whistle(); return; }
    FR.act=a; FR.actT=t||1e9; FR.actX=P.x; FR.actZ=P.z;
    if(a==='wave') react(9,function(r){ r.act='wave'; r.actT=2.4; });
    if(a==='dance'){ react(11,function(r){ r.act=Math.random()<.6?'clap':'dance'; r.actT=7; }); think('기쁨이 넘치니 발이 저절로 움직인다. 주님, 이 춤도 받아 주세요.',4.5); }
    if(a==='cheer') react(8,function(r){ r.act='cheer'; r.actT=2.5; });
    if(a==='pray'){ if(FR.pray!==day*10+(hour/6|0)){ FR.pray=day*10+(hour/6|0); setTimeout(function(){ if(FR.act==='pray') addFaith(3); },4500); } think(pickOne(['주님, 오늘도 제 걸음을 인도해 주세요.','제 마음을 살피시고 바른 길로 이끌어 주세요.','양들과 이 마을을 지켜 주세요.']),5); } };
  function react(rad,fn){ npcs.forEach(function(r){ if(r.g.visible&&!r.guard&&Math.hypot(r.x-P.x,r.z-P.z)<rad) fn(r); }); }
  var wheel=document.createElement('div'); wheel.id='wheel'; wheel.className='panel'; wheel.style.cssText='position:fixed;left:50%;bottom:120px;transform:translateX(-50%);display:none;grid-template-columns:repeat(4,1fr);gap:8px;padding:12px;z-index:6;width:min(440px,calc(100% - 24px))';
  POSES.forEach(function(p,i){ var b=document.createElement('button'); b.className='btn'; b.textContent=(isTouch?'':(i+1)+'. ')+p[0]; b.style.cssText='margin:0;padding:11px 4px;font-size:14px;white-space:nowrap'; b.addEventListener('click',function(){ FR.wheel(false); FR.pose(p[1],p[2]); }); wheel.appendChild(b); });
  document.body.appendChild(wheel);
  FR.wheel=function(on){ FR.wOn=on==null?!FR.wOn:on; wheel.style.display=FR.wOn?'grid':'none'; };
  var wb=document.createElement('button'); wb.id='poseBtn'; wb.className='panel sbtn'; wb.textContent='몸짓'; $('side').insertBefore(wb,$('menuBtn')); wb.addEventListener('click',function(){ if(started&&!uiOpen) FR.wheel(); });
  window.addEventListener('keydown',function(e){ if(e.repeat||!started) return; if(e.code==='KeyQ'&&!uiOpen) FR.wheel(); if(e.code==='Escape') FR.wheel(false); if(FR.wOn&&/^Digit[1-8]$/.test(e.code)){ var p=POSES[+e.code.slice(5)-1]; FR.wheel(false); FR.pose(p[1],p[2]); } });

  /* --- 나귀 --- */
  var DK=[], saddleM=RW.clothM(0x5e2416,3);
  function makeDonkey(x,z,face){ var g=new THREE.Group(); scene.add(g); var d={g:g,x:x,z:z,face:face,hx:x,hz:z,t:R(0,9),eat:false}; g.position.set(x,0,z); g.rotation.y=face; DK.push(d); return d; }
  function donkeyClip(d,m){ var n=m.sp>4.6?'Gallop':m.sp>.15?'Walk':(d.eat?'Eating':'Idle'), a=m.acts[n]; if(a) a.timeScale=n==='Gallop'?Math.max(.7,m.sp/8.5):n==='Walk'?Math.max(.6,m.sp/1.7):1; return n; }
  RW.fur=function(m,scale,amp,bump){ m.roughness=1; m.metalness=0; m.flatShading=false; m.onBeforeCompile=function(s){ s.uniforms.uNoise={value:RW.NOISE}; s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\n vOP=position;');
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP; uniform sampler2D uNoise;\nfloat fur(vec3 p){ return texture2D(uNoise,p.xy).g*.4+texture2D(uNoise,p.yz+.37).g*.4+texture2D(uNoise,p.zx*1.7).g*.2; }')
        .replace('#include <map_fragment>','vec3 fp=vOP*'+scale.toFixed(3)+'; float fv=fur(fp); diffuseColor.rgb*=1.0+(fv-.5)*'+amp.toFixed(2)+';')
        .replace('#include <normal_fragment_maps>','{ vec3 dpx=dFdx(-vViewPosition), dpy=dFdy(-vViewPosition); float hx=dFdx(fv), hy=dFdy(fv); vec3 r1=cross(dpy,normal), r2=cross(normal,dpx); float det=dot(dpx,r1); vec3 gr=sign(det)*(hx*r1+hy*r2); normal=normalize(abs(det)*normal-'+bump.toFixed(3)+'*gr); }'); }; m.needsUpdate=true; };
  function dress(d){ var o=d.g; o.traverse(function(e){ if(!e.isMesh||!e.material||!e.material.name) return; var m=e.material=e.material.clone(), n=m.name; m.color.multiplyScalar(n==='Main'?1.05:1); if(n==='Main'||n==='Main_Light'||n==='Main_Dark') m.color.lerp(new THREE.Color(.36,.27,.18),n==='Main'?.45:.2); if(!/Eye|Hoov/.test(n)) RW.fur(m,1.9,.5,.02); });
    var h=new THREE.Group(); d.g.add(h); d.sad=h; var ge=new THREE.CylinderGeometry(.36,.36,.72,18,1,true,-Math.PI*.62,Math.PI*1.24); ge.rotateX(Math.PI/2); ge.rotateZ(Math.PI); var bl=mesh(ge,saddleM,0,.93,.10,h); bl.scale.set(.80,.92,.86);
    RW.model('basket',function(p){ [-1,1].forEach(function(s){ p.forEach(function(q){ var b=new THREE.Mesh(q.geo,q.mat); b.castShadow=true; b.scale.setScalar(1.15); b.position.set(s*.36,.60,-.10); h.add(b); }); }); }); }
  if(window.ANIMAL_GLB&&ANIMAL_GLB.donkey) (function(){ var b=atob(ANIMAL_GLB.donkey), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); ANIMAL_GLB.donkey=null;
    new THREE.GLTFLoader().parse(u.buffer,'',function(gl){ var bx=new THREE.Box3().setFromObject(gl.scene); MODELS.donkey={scene:gl.scene,clips:gl.animations,h:Math.max(.01,bx.max.y-bx.min.y),minY:bx.min.y};
      [[-8.4,24.6,1.9],[18.6,-12.2,-1.2]].forEach(function(q){ var d=makeDonkey(q[0],q[1],q[2]); attachModel(d,'donkey',1.62,donkeyClip); dress(d); }); }); })();
  FR.donkeys=DK;
  function mount(d){ if(water||FR.carry){ showHint('손에 든 것을 먼저 내려놓으세요',2); return; } FR.act=null; FR.ride=d; P.x=d.x; P.z=d.z; P.face=d.face; sfx('step'); SND.fx('donkey',{g:.5}); showHint('나귀를 탔습니다. Shift(달리기)로 힘껏 달려 보세요'.replace('Shift(달리기)',isTouch?'달리기':'Shift'),3); }
  function dismount(q){ var d=FR.ride; if(!d) return; FR.ride=null; d.x=P.x; d.z=P.z; d.face=P.face; P.x+=Math.cos(P.face)*.9; P.z-=Math.sin(P.face)*.9; d.hx=d.x; d.hz=d.z; if(!q) sfx('step'); }
  function whistle(){ var d=DK.slice().sort(function(a,b){ return dist(a,P)-dist(b,P); })[0]; if(!d||!out()) return; sfx('talk'); if(dist(d,P)>34){ var a=P.face+Math.PI+R(-.6,.6); d.x=P.x+S(a)*26; d.z=P.z+Math.cos(a)*26; } d.come=14; showHint('휘파람을 불었습니다. 나귀가 옵니다',2.5); }
  var _spm=speedMul; speedMul=function(){ if(FR.ride) return 1.75; var k=_spm(); return FR.carry?k*.8:k; };
  var _atk=attack; attack=function(){ if(FR.ride){ showHint('나귀에서 내린 뒤 싸울 수 있습니다',2); return; } if(FR.carry){ showHint('양을 내려놓아야 합니다',2); return; } FR.act=null; _atk(); };
  var _ga=goArea; goArea=function(){ tidy(); _ga.apply(null,arguments); }; var _eh=enterHouse; enterHouse=function(){ tidy(); _eh(); };
  function tidy(){ if(FR.ride) dismount(true); if(FR.carry) putSheep(); FR.act=null; }
  var _pl=playLyre; playLyre=function(){ if(FR.ride||FR.carry) { showHint('두 손이 자유로워야 수금을 탈 수 있습니다',2); return; } if(FR.act!=='sit') FR.act=null; var b=lyreT; _pl(); if(lyreT>b&&out()){ var n=0; react(13,function(r){ r.face=Math.atan2(P.x-r.x,P.z-r.z); r.act='clap'; r.actT=6.5; r.wait=Math.max(r.wait||0,7); n++; }); if(n&&shopOpen()&&(FR.cd.lyre||0)<=0){ FR.cd.lyre=70; setTimeout(function(){ earn(Math.min(4,1+(n/2|0)),'수금 소리에 감동한 사람들이 사례했습니다'); if(rep<100) virtue(0,1); },6300); } } };

  /* --- 양 --- */
  function putSheep(){ var s=FR.carry; if(!s) return; FR.carry=null; s.x=P.x+S(P.face)*.9; s.z=P.z+Math.cos(P.face)*.9; s.g.rotation.set(0,P.face,0); s.g.position.y=0; s.g.scale.setScalar(s.sc||1); s.face=P.face; s.wait=4; if(s.state==='carry') s.state=null; if(herd&&s.stray&&inPen(P.x,P.z)) deliverSheep(s); s.stray=false; }
  FR.lift=function(s){ s.stray=s.state==='follow'||s.state==='stray'; s.state='carry'; s.sc=s.g.scale.x; s.g.scale.setScalar(s.sc*.82); FR.carry=s; think('잃은 양을 어깨에 메고 돌아오는 목자처럼.',4); };

  /* --- 사람과 어울리기 --- */
  var _talk=talk; talk=function(r){ if(FR.ride) dismount(); FR.act=null; if(r.onTalk) return r.onTalk(r);
    if(r.id||r.camp||!out()) return _talk(r);
    if(campTalk(r)||storyTalk(r)) return; P.face=Math.atan2(r.x-P.x,r.z-P.z); yaw=P.face;
    var line=r.lines[r.li%Math.max(1,r.lines.length)]||'평안하냐, 다윗아.', pal=FR.pal[r.name]||0; r.li++; if(pal>=3) line='내 좋은 벗 다윗! '+line; if(rep<25) line='…소문 들었다. 요즘 네 행실이 걱정되는구나.';
    var ch=[['먹을 것을 나눈다',function(){ var f=takeFood(); if(!f){ showHint('나눌 음식이 없습니다. 시장이나 나무에서 구해 보세요',3); return; } FR.pal[r.name]=pal+1; if(FR.cd['g'+r.name]>0) floatText(r.name+' 기뻐합니다','item'); else { FR.cd['g'+r.name]=60; virtue(1,3); } r.act='cheer'; r.actT=2.2; showHint(r.name+': "'+f+', 고맙구나! 하나님이 네게 복 주시기를."',3.5); save(); }]];
    ch.push(r.follow?['여기서 헤어진다',function(){ r.follow=false; r.wait=2; showHint(r.name+': "덕분에 즐거웠다."',2.5); }]:['함께 걷자고 한다',function(){ if(rep<30){ showHint(r.name+': "미안하지만 지금은 좀…"',2.5); return; } r.follow=true; r.wait=0; showHint(r.name+'와(과) 함께 걷습니다. 다시 말을 걸면 헤어집니다'.replace('와(과)','님과'),3.5); }]);
    ch.push(['인사만 한다',null]); openDialog(r,[line],ch); };
  var _nn=npcNext; npcNext=function(r){ if(r.tmp||r.follow||r.homing) return; _nn(r); };

  /* --- 문 두드리기와 심부름 --- */
  var HOUSE=[['아모스',{tunic:0x7a5a3e,beard:true,hair:0x2a1c12}],['여디다 할머니',{tunic:0x8a8478,cover:0xcfc6b4,hair:0xd9d2c6}],['므낫세',{tunic:0x6f7f55,beard:true,hair:0x3a2a1a}],['아히노암 아주머니',{tunic:0x8b6f8f,cover:0xe6dcc6}],['엘리후 어르신',{tunic:0xa6694a,beard:true,hair:0xb9b2a6}],['디르사 누이',{tunic:0x5f7f8a,cover:0xd9b98a}],['게라',{tunic:0x9a7a4a,beard:true,hair:0x1c1410}],['하닷사 아주머니',{tunic:0xa05a4a,cover:0xe9e0cf}]];
  function host(i){ var h=HOUSE[i%HOUSE.length]; return person(h[0]+(i>=HOUSE.length?'네 이웃':''),h[1]); }
  function knock(d){ if(!SND.fx('knock')) sfx('hit',.5); FR.act=null; var h=host(d.i), key='d'+d.i, today=FR.knock[key]===day; setTimeout(function(){
      if(FR.job&&FR.job.to===d.i){ var pay=FR.job.pay; FR.job=null; openDialog(h,['오, 이걸 네가 가져왔구나! 기다리고 있었단다.','먼 길 수고했다. 작지만 받아 두렴.'],[['고맙게 받는다',function(){ virtue(1,3); FR.help++; earn(pay,'심부름을 마쳤습니다'); }],['삯은 사양한다',function(){ virtue(4,5); FR.help++; think('대가 없이 섬길 때 마음이 더 가볍다.',4); save(); }]]); return; }
      if(hour<5.2||hour>=21){ openDialog(h,['…누구요? 이 밤중에!'],[['죄송합니다, 급한 줄 알고…',function(){ virtue(0,-1); }],['잘못 두드렸습니다',null]]); return; }
      if(rep<25){ openDialog(h,['(문틈으로 내다보더니 문을 닫는다.) …돌아가거라. 소문을 다 들었다.']); return; }
      if(today){ openDialog(h,[pickOne(['또 왔구나. 오늘은 별일 없단다.','아까는 고마웠다. 내일 또 들르렴.'])]); return; }
      FR.knock[key]=day; var n=Math.random();
      if(n<.42&&!FR.job){ var to; do{ to=pickOne(RW.doors); }while(to===d&&RW.doors.length>1); var it=pickOne(['갓 구운 빵 보자기','기름 한 병','기운 옷 꾸러미','약초 묶음']); openDialog(h,['마침 잘 왔다! 이 '+it+'을(를) '+host(to.i).name+' 집에 전해 줄 수 있겠니?'],[['전해 드릴게요',function(){ FR.job={to:to.i,x:to.x,z:to.z,pay:4+Math.round(dist(to,d)/16),n:it}; showHint(it+'를 맡았습니다. 지도에 표시된 집 문을 두드리세요',4.5); save(); }],['지금은 어렵습니다',null]]); }
      else if(n<.62){ var gf=pickOne(['fig','date','matza','milk']); openDialog(h,['어서 오렴, 다윗아. 들에서 고생이 많지?','이거 하나 가져가서 먹거라.'],[['감사히 받는다',function(){ addItem(gf,1); showHint(ITEMS[gf].n+'을(를) 받았습니다',2.5); save(); }]]); }
      else if(n<.82) openDialog(h,['어깨가 결려서 물 긷기가 힘들구나. 말동무라도 되어 주겠니?'],[['어깨를 주물러 드린다',function(){ hour=(hour+.5)%24; virtue(2,3); showHint(h.name+': "아이고, 살 것 같다. 고맙다."',3); save(); }],['다음에 올게요',null]]);
      else openDialog(h,[pickOne(['요즘 밤마다 들개 소리가 들린단다. 문단속 잘하렴.','언덕에 올라가 보았니? 돌무더기가 있는 곳에서는 온 마을이 보인단다.','나귀가 필요하면 휘파람을 불어 보렴. 영리한 녀석이라 금방 달려온단다.','지붕에 올라가면 저녁 바람이 참 시원하단다. 바깥 계단으로 올라가면 돼.'])]); },380); }
  var _tp=targetPos; targetPos=function(){ var e=FR.ev; if(e&&e.goal&&out()) return e.goal; var t=_tp(); if(FR.job&&out()&&!t) return FR.job; return t; };

  /* --- 전망대: 언덕의 돌무더기 --- */
  var LOOK=[{n:'서쪽 올리브 언덕',a:3.32,r:101,v:'하늘이 하나님의 영광을 선포하고 궁창이 그 손으로 하신 일을 나타내는도다 (시 19:1)'},{n:'동쪽 해 뜨는 언덕',a:.36,r:104,v:'여호와는 나의 빛이요 나의 구원이시니 내가 누구를 두려워하리요 (시 27:1)'},{n:'남쪽 목장 언덕',a:1.25,r:106,v:'초장에는 양떼가 입혔고 골짜기에는 곡식이 덮였으매 저희가 다 즐거이 외치고 또 노래하나이다 (시 65:13)'},{n:'북동쪽 바위 언덕',a:5.62,r:104,v:'여호와는 나의 반석이시요 나의 요새시요 나를 건지시는 자시요 (시 18:2)'},{n:'북서쪽 바람 언덕',a:4.02,r:106,v:'주의 손가락으로 만드신 주의 하늘과 주의 베풀어 두신 달과 별들을 내가 보오니 (시 8:3)'},{n:'남서쪽 쉴 만한 언덕',a:2.28,r:103,v:'여호와는 나의 목자시니 내가 부족함이 없으리로다 (시 23:1)'}];
  (function(){ var m=RW.worldMat({d:'rubbleW',m:1.1,color:0xe9dcc4}); LOOK.forEach(function(l){ var best=null; for(var k=0;k<30;k++){ var a=l.a+(k%6-2.5)*.05, r=l.r+(k/6|0)*3-6, x=Math.cos(a)*r, z=Math.sin(a)*r, h=RW.h(x,z); if(!best||h>best.h) best={x:x,z:z,h:h}; } l.x=best.x; l.z=best.z; l.h=best.h; var y=l.h-.06; [.62,.5,.4,.3,.2].forEach(function(s,i){ var g=new THREE.DodecahedronGeometry(s,1); g.scale(1,.42,1); var q=mesh(g,m,l.x+S(i*3)*.05,y+s*.36,l.z+Math.cos(i*2)*.05); q.rotation.y=i*1.3; q.receiveShadow=true; y+=s*.62; }); circles.push({x:l.x,z:l.z,r:.6}); }); })();
  FR.look=LOOK;
  function lookout(l){ var first=!FR.found[l.n]; think(l.v,7); FR.act='sit'; FR.actT=1e9; FR.actX=P.x; FR.actZ=P.z; if(first){ FR.found[l.n]=1; var n=Object.keys(FR.found).length; virtue(3,0); earn(5,l.n+' 발견 ('+n+'/'+LOOK.length+')'); if(n===LOOK.length) setTimeout(function(){ sfx('win'); earn(25,'모든 언덕을 올랐습니다! 베들레헴의 길을 다 아는 목자가 되었습니다'); },3600); } else showHint(l.n+'에서 쉬어 갑니다',2.5); }

  /* --- 돌발 사건 --- */
  function spawnN(o){ o.fixed=true; var r=addNpc(o); r.tmp=true; r.y0=0; return r; }
  function drop(r){ var i=npcs.indexOf(r); if(i>=0) npcs.splice(i,1); scene.remove(r.g); var L=makeFigure.all; i=L.indexOf(r); if(i>=0) L.splice(i,1); r.gone=true; }
  function walk(r,x,z,v,dt){ var dx=x-r.x, dz=z-r.z, d=Math.hypot(dx,dz); if(d<.25) return true; r.home=r.face=turnTo(r.face,Math.atan2(dx,dz),Math.min(1,dt*7)); r.x+=dx/d*Math.min(v*dt,d); r.z+=dz/d*Math.min(v*dt,d); resolveN(r); return false; }
  function resolveN(r){ var q={x:r.x,z:r.z,y:0,b:0}; RSELF=r; resolve(q); RSELF=null; r.x=q.x; r.z=q.z; }
  function endEv(msg){ var e=FR.ev; if(!e) return; e.over=true; e.goal=null; e.ttl=9; if(msg) showHint(msg,4); FR.evT=R(55,95); }
  var EV={
    thief:function(){ var T=spawnN({name:'좀도둑',tunic:0x4a4038,hair:0x1c1410,beard:true,x:2,z:-10.4}), path=[[0,-6],[-3.4,4.6],[-1,18],[1,38],[0,52]], e={k:'thief',n:[T],goal:T,i:0,t:0}; sfx('fail'); showHint('"도둑이야! 저놈 잡아라!" 시장에서 누군가 달아납니다. 쫓아가세요',4.5); react(12,function(r){ r.act='wave'; r.actT=3; });
      T.onTalk=function(){ caught(); }; function caught(){ if(e.caught) return; e.caught=true; T.act=null; openDialog(T,['헉… 헉… 잘못했소! 아이들이 이틀을 굶어서…'],[['물건을 돌려주게 하고 음식을 나눠 준다',function(){ var f=takeFood(); if(f){ virtue(6,6); endEv('그는 눈물을 흘리며 물건을 돌려주었습니다. 나눈 음식: '+f); } else { virtue(3,5); endEv('나눌 음식은 없었지만, 함께 가서 용서를 구해 주었습니다'); } FR.help++; save(); }],['상인에게 끌고 간다',function(){ virtue(0,6); FR.help++; earn(5,'상인이 사례했습니다'); endEv(); }],['몫을 나누고 눈감아 준다',function(){ shekels+=6; virtue(-10,0); FR.heat=Math.min(3,FR.heat+1); endEv('6세겔을 챙겼지만 누군가 보고 있었습니다'); save(); }]]); }
      e.up=function(dt){ if(e.caught) return; var p=path[e.i], v=T.stun>0?0:4.9; T.stun=(T.stun||0)-dt; if(walk(T,p[0],p[1],v,dt)){ e.i++; if(e.i>=path.length){ endEv('도둑이 들판 너머로 달아났습니다'); drop(T); return; } } if(dist(T,P)<1.7) caught(); }; e.hit=function(){ caught(); }; return e; },
    load:function(){ var A=spawnN({name:'짐 진 할머니',tunic:0x7f8f6a,cover:0xe6dcc6,hair:0xd9d2c6,scale:.94,x:-2,z:26}), B=mesh(new THREE.CylinderGeometry(.2,.15,.24,12),RW.worldMat({d:'bark',m:.5,color:0xd9b98a}),0,1.66,0,A.g), door=RW.doors.slice().sort(function(a,b){ return Math.hypot(a.x-A.x,a.z-A.z)-Math.hypot(b.x-A.x,b.z-A.z); })[1], e={k:'load',n:[A],goal:A,t:0}; showHint('남쪽 길에 무거운 짐을 진 할머니가 힘겹게 걷고 있습니다',4);
      A.onTalk=function(){ if(e.on) return openDialog(A,['집이 멀지 않단다. 천천히 가자꾸나.']); openDialog(A,['아이고, 허리야… 젊은이, 이 광주리 좀 들어다 줄 수 있겠나?'],[['제가 들어 드릴게요',function(){ e.on=true; B.visible=false; headJar.visible=true; e.goal=door; showHint('광주리를 이고 할머니와 함께 걸으세요. 표시된 집까지 갑니다',4); }],['지금은 바쁩니다',function(){ think('돌아보니 할머니가 길가에 주저앉아 계신다…',3.5); endEv(); }]]); };
      e.up=function(dt){ if(!e.on){ return; } var d=dist(A,P); if(d>1.7) walk(A,P.x,P.z,Math.min(3.6,1+d*.6),dt); if(Math.hypot(P.x-door.x,P.z-door.z)<2.4&&d<7){ e.on=false; headJar.visible=false; openDialog(A,['다 왔다! 고맙구나, 고마워. 백발 앞에 일어설 줄 아는 젊은이로구나.'],[['평안히 쉬세요',function(){ virtue(4,5); FR.help++; addItem('raisin',1); endEv('건포도 떡을 받았습니다'); save(); }]]); } }; e.end=function(){ if(!water) headJar.visible=false; }; return e; },
    child:function(){ var a=R(0,6.28), s=pickOne([[-24,12],[27,20],[-20,-24],[30,-20]]), C=spawnN({name:'길 잃은 아이',tunic:0xc9a07a,hair:0x3a2a1a,scale:.7,x:s[0],z:s[1]}), M=spawnN({name:'아이 어머니',tunic:0x8a5a5a,cover:0xe0cfae,x:3.6,z:4.4}), e={k:'child',n:[C,M],goal:M,t:0}; resolveN(C); M.act='wave'; showHint('우물가에서 한 어머니가 아이를 애타게 찾고 있습니다',4);
      M.onTalk=function(){ if(e.on&&dist(C,M)<6) return done(); openDialog(M,['다윗아! 우리 아이 못 봤니? 잠깐 물 긷는 사이에 없어졌단다!'],[['제가 찾아볼게요',function(){ e.goal=C; M.act=null; showHint('지도에 표시된 곳 근처를 찾아보세요',3.5); }],['못 봤습니다',null]]); };
      C.onTalk=function(){ if(e.on) return openDialog(C,['엄마한테 가는 거지?']); openDialog(C,['으앙… 엄마가 안 보여요…'],[['형이 데려다줄게, 가자',function(){ e.on=true; e.goal=M; C.act=null; showHint('아이가 따라옵니다. 우물가의 어머니에게 데려다주세요',3.5); }]]); };
      function done(){ e.on=false; C.act='cheer'; M.act='cheer'; openDialog(M,['아이고 내 새끼! 다윗아, 이 은혜를 어떻게 갚니!'],[['무사해서 다행이에요',function(){ virtue(4,6); FR.help++; earn(4,'어머니가 고마움을 전했습니다'); endEv(); }]]); }
      e.up=function(dt){ if(e.on){ var d=dist(C,P); if(d>1.3) walk(C,P.x,P.z,Math.min(5.4,1.4+d),dt); if(dist(C,M)<3.2) done(); } }; return e; },
    guest:function(){ var G=spawnN({name:'먼 길 온 나그네',tunic:0x8a7a5a,cover:0xb09a72,beard:true,hair:0x3a2a1a,staff:true,x:-43,z:1.2}), e={k:'guest',n:[G],goal:G,t:0}; showHint('서쪽 길로 지친 나그네가 걸어오고 있습니다',4);
      G.onTalk=function(){ if(e.done) return openDialog(G,['평안이 네 집에 있기를.']); openDialog(G,['실례하네… 광야를 사흘 걸었더니 목이 타고 배가 고프군.'],[['음식을 나누고 쉴 곳을 알려 준다',function(){ var f=takeFood(); if(!f){ showHint('나눌 음식이 없습니다. 시장에서 사 오거나 열매를 따 오세요',3.5); return; } e.done=true; G.act='sit'; virtue(5,4); FR.help++; think('나그네를 사랑하라 하셨지. 우리도 애굽 땅에서 나그네였으니까.',4); setTimeout(function(){ earn(3,'나그네가 먼 나라 이야기와 은전을 남겼습니다'); },2600); endEv(); }],['우물을 알려 준다',function(){ e.done=true; virtue(1,1); G.act='wave'; endEv('나그네가 고개 숙여 인사합니다'); }],['지나친다',function(){ e.done=true; endEv(); }]]); };
      e.up=function(dt){ if(!e.done&&dist(G,P)>2.2) walk(G,-9.5,1.4,1.35,dt); }; return e; },
    quarrel:function(){ var A=spawnN({name:'성난 농부',tunic:0x6f7f55,beard:true,hair:0x2a1c12,x:-1.2,z:9.6,face:1.57}), B=spawnN({name:'성난 목자',tunic:0x9a6a4a,cover:0xc9b48a,beard:true,hair:0x1c1410,x:.5,z:9.6,face:-1.57}), e={k:'quarrel',n:[A,B],goal:A,t:0}; A.act=B.act='talk'; showHint('우물 남쪽에서 두 사람이 크게 다투고 있습니다',4);
      A.onTalk=B.onTalk=function(r){ if(e.done) return openDialog(r,['…아까는 부끄러운 꼴을 보였네.']); openDialog(r,['저 사람 양이 우리 밭을 다 밟아 놓았네! / 울타리도 없는 밭을 어쩌란 말인가!'],[['둘의 말을 끝까지 듣고 화해시킨다',function(){ e.done=true; A.act=B.act='clap'; hour=(hour+.4)%24; virtue(4,7); FR.help++; endEv('농부는 울타리를 치고, 목자는 양젖을 나누기로 했습니다'); save(); }],['농부 편을 든다',function(){ e.done=true; virtue(0,-2); endEv('목자가 씩씩거리며 떠납니다'); }],['구경만 한다',function(){ think('화평하게 하는 일은 쉽지 않다…',3); }]]); };
      e.up=function(){ if(!e.done){ A.face=A.home=1.57; B.face=B.home=-1.57; } }; return e; } };
  var BAG=[]; function nextEv(){ if(!BAG.length) BAG=Object.keys(EV).sort(function(){ return Math.random()-.5; }); return BAG.pop(); }
  FR.start=function(k){ if(FR.ev) clearEv(); FR.ev=EV[k](); return k; };
  function clearEv(){ var e=FR.ev; if(!e) return; if(e.end) e.end(); e.n.forEach(function(r){ if(!r.gone) drop(r); }); FR.ev=null; }

  /* --- 고발과 추격 --- */
  var badge=document.createElement('div'); badge.className='panel'; badge.style.cssText='display:none;padding:5px 11px;font-size:13px;color:#ffb39a;font-weight:700'; $('hudL').appendChild(badge);
  function crime(n){ FR.heat=Math.min(3,FR.heat+n); FR.away=0; if(!FR.guards.length&&FR.heat>=2) for(var i=0;i<2;i++){ var a=P.face+Math.PI+(i?.5:-.5), g=spawnN({name:'성문 지기',tunic:0x7a4a34,sash:0x2a1c12,cover:0x5a2f26,beard:true,hair:0x1c1410,staff:true,x:P.x+S(a)*19,z:P.z+Math.cos(a)*19}); g.guard=true; g.onTalk=seized; resolveN(g); FR.guards.push(g); } if(FR.heat>=2) showHint('마을 사람들이 고발했습니다! 성문 지기가 쫓아옵니다',3.5); }
  FR.crime=crime;
  function calmDown(){ FR.guards.forEach(drop); FR.guards=[]; FR.heat=0; FR.away=0; }
  function seized(g){ if(uiOpen) return; if(FR.ride) dismount(true); var fine=5*FR.heat; g=FR.guards[0]||g; openDialog(g,['멈춰라! 이새의 아들이 마을을 어지럽히다니, 네 아버지 얼굴을 어찌 보려느냐.'],[['잘못을 빌고 '+fine+'세겔로 갚는다',function(){ if(shekels<fine){ showHint('세겔이 모자랍니다. 대신 광장을 쓸며 갚았습니다',4); hour=(hour+3)%24; virtue(1,3); } else { shekels-=fine; virtue(3,6); showHint('해를 끼친 사람에게 갚고 용서를 구했습니다',3.5); } calmDown(); save(); }],['광장을 청소하며 뉘우친다',function(){ fade(function(){ hour=(hour+4)%24; sat=Math.max(5,sat-10); applyTime(); virtue(4,8); calmDown(); save(); }); }],['뿌리치고 달아난다',function(){ virtue(-3,-6); FR.heat=3; FR.guards.forEach(function(q){ q.stun=3.2; }); }]]); }
  hitNpcCheck=function(){ for(var i=0;i<npcs.length;i++){ var r=npcs[i]; if(!r.g.visible) continue; var dx=r.x-P.x, dz=r.z-P.z, d=Math.hypot(dx,dz); if(d>2.1) continue; var da=Math.atan2(dx,dz)-P.face; da=Math.abs(Math.atan2(S(da),Math.cos(da))); if(da>1.1) continue;
      if(FR.ev&&FR.ev.hit&&FR.ev.n.indexOf(r)>=0){ FR.ev.hit(); return; } r.act='flee'; r.actT=5; if(!r.fixed||r.tmp){ r.scare=5; r.follow=false; }
      virtue(-2,-8); showHint(r.name+': "아니, 왜 이러느냐!"',3); react(11,function(q){ if(q!==r&&!q.id){ q.act='flee'; q.actT=3.5; q.scare=3.5; } }); if(out()) crime(1); return; } };
  var _steal=stealFrom; stealFrom=function(id){ var r0=rep; _steal(id); if(rep<r0-9) crime(2); };

  /* --- 할 수 있는 일 찾기 --- */
  var TREE=(RW.trees||[]).filter(function(t){ return Math.hypot(t.x,t.z)<118; }), PALM=NATQ.filter(function(q){ return q.k==='palm'; }), STOOL=(RW.props&&RW.props.stool||[]);
  function harvest(q,k,it,n,word){ var key=k+Math.round(q.x)+'_'+Math.round(q.z); FR.pick[key]=day; addItem(it,n); FR.act='reach'; FR.actT=1.1; FR.actX=P.x; FR.actZ=P.z; sfx('step'); showHint(word,2.5); save(); }
  function ripe(q,k){ return FR.pick[k+Math.round(q.x)+'_'+Math.round(q.z)]!==day; }
  var _fa=findAction; findAction=function(){
    if(inCombat) return null; if(FR.carry) return {label:'양 내려놓기',fn:putSheep};
    if(FR.act==='sit'||FR.act==='lie') return {label:'일어나기',fn:function(){ FR.act=null; }};
    var b=_fa(); if(!out()) return b; if(b&&FR.ride&&b.label==='대화') return b; if(FR.ride) return b&&/들어가기|표지|떠나|가기/.test(b.label)?b:{label:'나귀에서 내리기',fn:function(){ dismount(); }}; if(b) return b;
    var best=null, bd=1e9; function c(x,z,r,l,fn){ var d=Math.hypot(P.x-x,P.z-z); if(d<r&&d<bd){ bd=d; best={label:l,fn:fn}; } }
    var low=(P.b||0)<.6||Math.hypot(P.x,P.z)>58;
    if(low){ DK.forEach(function(d){ c(d.x,d.z,2.1,'나귀 타기',function(){ mount(d); }); });
      RW.doors.forEach(function(d){ c(d.x,d.z,1.5,'문 두드리기',function(){ knock(d); }); });
      LOOK.forEach(function(l){ c(l.x,l.z,2.6,FR.found[l.n]?'앉아서 바라보기':'돌무더기에서 둘러보기',function(){ lookout(l); }); });
      TREE.forEach(function(t){ if(ripe(t,'o')) c(t.x,t.z,2.0,'올리브 따기',function(){ harvest(t,'o','olive',2,'올리브를 두 줌 땄습니다. 나머지는 가난한 이의 몫으로 남겨 둡니다'); }); });
      PALM.forEach(function(t){ if(ripe(t,'p')) c(t.x,t.z,1.9,'대추야자 줍기',function(){ harvest(t,'p','date',1,'떨어진 대추야자를 주웠습니다'); }); });
      sheep.forEach(function(s){ if(!s.g.visible||s.state==='carry') return; c(s.x,s.z,1.45,herd&&s.state?'양 어깨에 메기':(FR.pet>last-9000?'양 어깨에 메기':'양 쓰다듬기'),function(){ if((herd&&s.state)||FR.pet>last-9000) FR.lift(s); else { FR.pet=last; s.wait=3; FR.act='reach'; FR.actT=1.6; FR.actX=P.x; FR.actZ=P.z; think(pickOne(['착하지, 착해. 털이 따뜻하구나.','네 이름은 내가 안다. 겁내지 마라.']),3); } }); });
      STOOL.forEach(function(q){ if(q.y<.1) c(q.x,q.z,1.0,'걸터앉기',function(){ P.x=q.x; P.z=q.z; FR.act='sit'; FR.actT=1e9; FR.actX=P.x; FR.actZ=P.z; }); });
      c(-6.2,29.6,2.2,'모닥불 앞에서 쉬기',function(){ FR.act='sit'; FR.actT=1e9; FR.actX=P.x; FR.actZ=P.z; P.face=Math.atan2(-6.2-P.x,29.6-P.z); openDialog(person('모닥불',CH.look),['타닥타닥 불꽃이 튄다. 얼마나 쉬어 갈까?'],[['한 시간쯤 쉰다',function(){ rest(1); }],['저녁까지 쉰다',function(){ rest(hour<18.5?18.5-hour:24-hour+18.5); }],['아침까지 야영한다',function(){ rest((30-hour)%24||24); }],['그냥 불을 쬔다',null]]); }); }
    else if(P.b>2.2) c(P.x,P.z,1,'지붕에 앉아 쉬기',function(){ FR.act='sit'; FR.actT=1e9; FR.actX=P.x; FR.actZ=P.z; think(pickOne(['지붕 위 바람이 시원하다. 온 마을이 내려다보인다.','저 아래 사람들이 개미처럼 작다. 주님 보시기에 우리도 그럴까.']),5); });
    return best; };
  function rest(h){ fade(function(){ if(hour+h>=24) day++; hour=(hour+h)%24; hp=Math.min(MAXHP,hp+h*9); sat=Math.max(5,sat-h*1.4); applyTime(); save(); }); }

  /* --- 마을의 하루: 늘 있는 사람들 --- */
  var LIFE=[];
  function live(o,act){ var r=addNpc(o); r.life=act; r.act=act; LIFE.push(r); return r; }
  STOOL.filter(function(q){ return Math.hypot(q.x-11.2,q.z-5.8)<2.2; }).forEach(function(q,i){ var r=live({name:i?'노인 스불론':'노인 나홀',tunic:i?0x7a6a4a:0x6a5a5a,hair:0xd0c8bc,beard:true,cover:i?null:0xcfc0a0,fixed:true,x:q.x,z:q.z,face:Math.atan2(11.2-q.x,5.8-q.z),lines:['젊을 땐 나도 저 언덕을 한달음에 올랐지.','이 자리가 마을 소식이 가장 먼저 오는 자리란다.']},'sit'); r.sit=1; });
  live({name:'빨래하는 여인',tunic:0x7a8f8a,cover:0xd8b890,fixed:true,x:2.6,z:-1.3,face:-2.1,lines:['빨랫줄에 널린 천들 보았니? 다 내가 물들인 거란다.']},'work');
  live({name:'하역 일꾼',tunic:0x8a6a4a,hair:0x2a1c12,beard:true,fixed:true,x:-11.2,z:-11.6,face:1.2,lines:['오늘 들어온 무화과가 참 달다. 하나 사 가렴.']},'work');
  var KID=[0,1].map(function(i){ return live({name:i?'꼬마 아비':'꼬마 요압',tunic:i?0xb08a6a:0x8aa08a,hair:0x2a1c12,scale:.68,fixed:true,x:-14+i,z:9,lines:['잡아 봐라, 못 잡지!','다윗 형, 나귀 한 번만 태워 줘!']},null); }), kt=0;
  RW.doors.forEach(function(d,i){ d.n=i; }); var ROAM=npcs.filter(function(r){ return !r.id&&!r.camp&&!r.life&&!r.fixed; });

  /* --- 매 프레임 --- */
  FR.update=function(dt){
    var i, k; for(k in FR.cd) FR.cd[k]-=dt;
    if(FR.wOn&&uiOpen) FR.wheel(false);
    if(FR.act){ FR.actT-=dt; if(FR.actT<=0||P.speed>.6||P.y>.05||inCombat||Math.hypot(P.x-FR.actX,P.z-FR.actZ)>1.2) FR.act=null; }
    npcs.forEach(function(r){ if(r.actT!=null){ r.actT-=dt; if(r.actT<=0){ r.actT=null; r.act=r.life||null; } } });
    if(!out()){ if(FR.ev) clearEv(); if(FR.guards.length) calmDown(); DK.forEach(function(d){ d.g.visible=false; }); return; }
    /* 나귀 */
    DK.forEach(function(d){ d.g.visible=true; d.t+=dt; if(FR.ride===d){ d.x=P.x; d.z=P.z; d.face=P.face; d.g.position.set(P.x,P.bv+P.y,P.z); d.g.rotation.y=P.face; return; }
      if(d.come>0){ d.come-=dt; var dd=dist(d,P); if(dd<2.3) d.come=0; else { d.face=turnTo(d.face,Math.atan2(P.x-d.x,P.z-d.z),Math.min(1,dt*6)); d.x+=S(d.face)*Math.min(7.5,dd*1.6)*dt; d.z+=Math.cos(d.face)*Math.min(7.5,dd*1.6)*dt; resolveN(d); } } d.eat=S(d.t*.21)>.1; d.g.position.set(d.x,groundY(d.x,d.z),d.z); d.g.rotation.y=d.face; });
    P.ride=FR.ride?.62:0;
    /* 양 메기 */
    var s=FR.carry; if(s){ s.x=P.x; s.z=P.z; s.g.position.set(P.x-S(P.face)*.12,P.bv+P.y+.93,P.z-Math.cos(P.face)*.12); s.g.rotation.y=P.face+Math.PI/2; }
    /* 동행 */
    npcs.forEach(function(r){ if(r.scare>0){ r.scare-=dt; var a=Math.atan2(r.x-P.x,r.z-P.z); r.face=r.home=a; r.x+=S(a)*3.6*dt; r.z+=Math.cos(a)*3.6*dt; resolveN(r); return; }
      if(r.follow&&!r.talking){ var d=dist(r,P); r.wait=.2; if(d>40) r.follow=false; else if(d>2) walk(r,P.x,P.z,Math.min(5.4,.8+d*.9),dt); } });
    /* 밤에는 집으로 */
    var late=hour>=20.3||hour<5.6; ROAM.forEach(function(r,j){ if(r.follow||r.talking) return; var d=RW.doors[j%RW.doors.length]; if(late){ if(!r.homing&&r.g.visible){ r.homing=true; } if(r.homing){ r.wait=.3; if(walk(r,d.x,d.z,1.7,dt)||dist(r,P)>55){ r.g.visible=false; r.homing=false; r.in=true; r.x=d.x; r.z=d.z; } } } else if(r.in){ r.in=false; r.homing=false; r.g.visible=true; r.wait=R(0,4); } });
    LIFE.forEach(function(r){ var on=!late||r.act==='flee'; if(r.g.visible!==on) r.g.visible=on; });
    /* 아이들 술래잡기 */
    if(!late){ kt+=dt; KID.forEach(function(r,j){ if(r.scare>0||r.talking||dist(r,P)<1.6||r.act) return; var a=kt*.55+j*.55+S(kt*.7+j*2)*.35, x=-17+Math.cos(a)*3.4, z=11.5+S(a)*2.6; walk(r,x,z,2.9+S(kt*1.3+j*3)*.7,dt); }); }
    /* 돌발 사건 */
    var e=FR.ev; if(e){ e.t+=dt; if(e.over){ e.ttl-=dt; if(e.ttl<=0&&e.n.every(function(r){ return r.gone||dist(r,P)>9||e.ttl<-25; })) clearEv(); } else { if(!uiOpen) e.up(dt); if(e.t>150&&!e.on&&!e.over) endEv(); } }
    else if(!uiOpen&&!inCombat&&!FR.heat&&hour>6.5&&hour<18.8&&Math.hypot(P.x,P.z)<62&&!herd&&!water&&!dlg){ FR.evT-=dt; if(FR.evT<=0) FR.start(nextEv()); }
    /* 추격 */
    if(FR.heat){ if(FR.guards.length){ var near=1e9; FR.guards.forEach(function(g){ g.stun=(g.stun||0)-dt; var d=dist(g,P); near=Math.min(near,d); if(g.stun<=0&&!uiOpen){ walk(g,P.x,P.z,4.7,dt); if(d<1.5) seized(g); } }); FR.away=near>27||P.b>2.2&&near>8?FR.away+dt:0; if(FR.away>14){ calmDown(); virtue(-2,-4); showHint('따돌렸습니다. 하지만 마음은 무겁고, 소문은 남았습니다',4); } }
      else { FR.away+=dt; if(FR.away>45){ FR.heat=0; FR.away=0; } } }
    var bt=FR.heat?'고발 '+'●●●'.slice(0,FR.heat)+'○○○'.slice(FR.heat)+(FR.away>1&&FR.guards.length?'  숨는 중 '+Math.ceil(14-FR.away):''):''; if(badge._t!==bt){ badge._t=bt; badge.textContent=bt; badge.style.display=bt?'block':'none'; }
  };
  /* 다윗의 자세 */
  var LY=null; var hook=function(){ var np=player.newPose; if(!np||np.fr) return; player.newPose=function(dt){ var D=window.__david, W=D.W, y=0, t=last*.001; np(dt);
      if(FR.ride){ y=.60+S(player.phase*1.0)*.012*Math.min(1,P.speed); W.pose(0,0,t); W.rot('LeftUpLeg',-1.05,0,.52); W.rot('RightUpLeg',-1.05,0,-.52); W.rot('LeftLeg',1.0); W.rot('RightLeg',1.0); W.rot('Spine',.10+Math.min(.22,P.speed*.022)); W.rot('LeftArm',-.45,0,-.62); W.rot('RightArm',-.45,0,.62); W.rot('LeftForeArm',-.55,-.2); W.rot('RightForeArm',-.55,.2); }
      else if(FR.carry){ W.rot('LeftArm',-.75,0,-.35); W.rot('RightArm',-.75,0,.35); W.rot('LeftForeArm',-1.75); W.rot('RightForeArm',-1.75); W.rot('Spine1',.10); }
      else if(FR.act==='reach'){ W.rot('RightArm',-1.25,0,.35); W.rot('RightForeArm',-.35); W.rot('Spine1',.12); }
      else if(FR.act==='pray'){ y=-.43; W.rot('LeftUpLeg',-.12); W.rot('RightUpLeg',-.12); W.rot('LeftLeg',1.62); W.rot('RightLeg',1.62); W.rot('LeftFoot',.9); W.rot('RightFoot',.9); W.rot('LeftArm',-.72,0,-.52); W.rot('RightArm',-.72,0,.52); W.rot('LeftForeArm',-1.1,-.62); W.rot('RightForeArm',-1.1,.62); W.rot('Head',.35); W.rot('Neck',.15); }
      else if(player.act) y=VL.pose(W,player.act,t,true); else if(FR.act) y=VL.pose(W,FR.act,t,true);
      D.m.position.y=y; D.m.position.z=FR.ride?-.10:0; D.m.rotation.x=player.tilt!=null?player.tilt:(FR.act==='lie'||player.act==='lie')?-Math.PI/2:0; if(FR.carry||FR.act==='lie') backLyre.visible=false; WMESH.staff.parent.visible=!(FR.ride||FR.carry||FR.act||(player.act&&player.act!=='talk'&&player.act!=='raise')); }; player.newPose.fr=1; };
  function wool(){ sheep.forEach(function(s){ if(!s.model||s.wool) return; s.wool=1; s.g.traverse(function(e){ if(!e.isMesh||!e.material||!e.isSkinnedMesh) return; var m=e.material=e.material.clone(); if(m.name==='White'){ m.color.setRGB(.50,.43,.33); RW.fur(m,1.7,1.2,.018); } else RW.fur(m,2.2,.6,.02); }); }); }
  var _mu=modelsUpdate; modelsUpdate=function(dt){ hook(); wool(); _mu(dt); };
  if(DEVMODE&&window.__dev) { window.__dev.FR=FR; window.__dev.sheep=function(){ return sheep; }; }
})();
