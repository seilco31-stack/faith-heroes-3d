/* ===== 여호수아 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='joshua') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function mob(i){ return i%3===1?K.woman(i,{carry:i%2?'basket':''}):i%5===4?K.kid(i):K.man(i,{staff:i%4===0}); }
  function spy(i){ return {name:'정탐꾼 '+i,tunic:i?0x8a6a4a:0x6f7f55,cover:0x5c3a2a,hair:0x1c1410,beard:true,carry:''}; }
  var RAH={name:'라합 한나',tunic:0xa6694a,cover:0x9a3d2f,hair:0x1c1410,carry:''};
  /* 언약궤와 멘 제사장들 */
  function ark(c,x,z,f){ var g=new THREE.Group(), gd=K.M(0xe6b84a,{metalness:.6,roughness:.35}), wd=K.M(0x6a4522); c.prop(g); K.me(new THREE.BoxGeometry(.74,.62,1.15),gd,0,1.45,0,g); K.me(new THREE.BoxGeometry(.82,.07,1.24),gd,0,1.79,0,g); [-1,1].forEach(function(s){ var p=K.me(new THREE.CylinderGeometry(.032,.032,3.9,8),wd,s*.42,1.36,0,g); p.rotation.x=PI/2; var w=K.me(new THREE.SphereGeometry(.13,12,9),gd,0,1.95,s*.36,g); w.scale.set(.8,1.1,.8); [-1,1].forEach(function(e){ var l=K.me(new THREE.BoxGeometry(.05,.30,.42),gd,e*.12,2.06,s*.20,g); l.rotation.x=s*.9; }); });
    var P=[[-.42,1.5],[.42,1.5],[-.42,-1.5],[.42,-1.5]].map(function(q,i){ return c.add({name:'제사장 '+i,tunic:0xf4efe2,sash:0x3f5f8a,cover:0xf4efe2,hair:0x8a8478,beard:true,carry:''},x,z,f); }), o={g:g,x:x,z:z,f:f,v:0,P:P}; c.run.push(function(dt){ o.x+=Math.sin(o.f)*o.v*dt; o.z+=Math.cos(o.f)*o.v*dt; var s=Math.sin(o.f), k=Math.cos(o.f), X=c.A.x+o.x, Z=c.A.z+o.z; g.position.set(X,groundY(X,Z)+(o.v?Math.abs(Math.sin((o.x+o.z)*3))*.02:0),Z); g.rotation.y=o.f; P.forEach(function(a,i){ var q=[[-.42,1.55],[.42,1.55],[-.42,-1.55],[.42,-1.55]][i]; a.x=X+q[1]*s+q[0]*k; a.z=Z+q[1]*k-q[0]*s; a.face=a.ft=o.f; }); }); return o; }
  function walkRing(c,L,r,v,a0,gap,dir){ c.run.push(function(dt){ L.forEach(function(e,i){ e.ang=(e.ang==null?a0-i*gap*dir:e.ang)+v/r*dt*dir; var x=Math.sin(e.ang)*r, z=Math.cos(e.ang)*r, f=e.ang+dir*PI/2; if(e.P){ e.x=x; e.z=z; e.f=f; } else { e.x=c.A.x+x; e.z=c.A.z+z; e.face=e.ft=f; e.f.g.position.set(e.x,groundY(e.x,e.z),e.z); } }); }); }

  K.intro('i_joshua0',['여호수아 · 1장','강하고 담대하라'],[['','모세가 죽은 뒤, 이스라엘 백성은 요단 강 앞 싯딤에 진을 치고 있었다.'],['','이제 백성을 이끌 사람은 모세를 섬기던 여호수아였다.']],[[26,12,34,-2,0,6,20,9,30,-2,0,4],[2.4,1.6,17.2,0,1.35,14,1.8,1.55,16.6,0,1.38,14]]);
  S.commission=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,F(p,{d:2.3,h:1.2,s:.8}),['여호와의 말씀','강하고 담대하라. 네가 어디로 가든지 네 하나님 여호와가 너와 함께하느니라.'],function(){ c.put(p,-6.9,9,-PI/2); c.act(p,'pray'); B.g=K.glow(c,-9.4,3.2,9,7,0xffe2a0,.35); K.chord(K.WARM,.2); }),
    sh(4.0,[-3.4,1.7,13.4,1.5,1.3,10,-3.9,1.7,12.4,1.5,1.3,9.4],['백성','당신이 명령하신 것을 우리가 다 행하겠습니다!'],function(){ B.g.visible=false; c.clear(2,10,5); c.put(p,-1.4,10,PI/2); c.act(p,null); B.m=K.many(c,[[1.4,9.2],[1.7,10.4],[2.8,9.8],[2.6,8.4],[3.0,11.2],[3.9,10.2]],mob); B.m.forEach(function(a){ turn(a,p); a.act='cheer'; }); })
  ],end:function(){ c.act(p,null); }}; };
  /* 수 2장 라합이 정탐꾼을 숨기다 */
  function roofSet(c){ var g=new THREE.Group(), w=K.M(0xc9b48a), wd=K.M(0x6a4522), fx=K.M(0xb09a58), i; c.prop(g); g.position.set(c.A.x+30,groundY(c.A.x+30,c.A.z+4),c.A.z+4); K.me(new THREE.BoxGeometry(6,3.2,5),w,0,1.6,0,g); [[0,2.42,6,.16],[0,-2.42,6,.16]].forEach(function(q){ K.me(new THREE.BoxGeometry(q[2],.55,q[3]),w,q[0],3.45,q[1],g); }); [-2.92,2.92].forEach(function(x){ K.me(new THREE.BoxGeometry(.16,.55,5),w,x,3.45,0,g); });
    K.me(new THREE.BoxGeometry(1.0,1.15,.12),K.M(0x1a130c),1.2,1.9,2.47,g); [[1.2,2.52,1.25,.12],[1.2,1.28,1.25,.12]].forEach(function(q){ K.me(new THREE.BoxGeometry(q[2],q[3],.2),wd,q[0],q[1],2.52,g); }); [.6,1.8].forEach(function(x){ K.me(new THREE.BoxGeometry(.10,1.25,.2),wd,x,1.9,2.52,g); });
    var fl=[]; for(i=0;i<150;i++){ var s=K.me(new THREE.CylinderGeometry(.012,.018,1.9,4),fx,0,0,0,g); s.position.set(-1.4+Math.sin(i*2.4)*.8,3.32+(i%9)*.075,-1.0+Math.cos(i*2.4)*.42); s.rotation.set(Math.sin(i)*.10,Math.sin(i*1.7)*.3,PI/2); fl.push(s); }
    var cord=K.me(new THREE.CylinderGeometry(.028,.028,1.5,7),K.M(0xd01a14,{roughness:.6}),1.2,.60,2.66,g); cord.visible=false; return {g:g,fl:fl,cord:cord,y:3.2}; }
  S.rahab=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.4,O(p,c.npc('spies'),{d:1.0}),['여호수아','가서 그 땅과 여리고를 엿보고 오라.'],function(){ c.act(p,'point'); }),
    sh(4.4,[28.4,5.5,8.4,28.7,3.7,3.2,28.0,5.1,7.4,28.7,3.7,3.2],['라합','어서 이 삼대 아래로 숨으세요. 왕의 군사들이 옵니다!'],function(){ c.to('jericho'); c.act(p,null); c.hour(21); c.clear(30,4,12); B.R=roofSet(c); B.l=c.prop(new THREE.PointLight(0xffb060,1.5,12,2)); B.l.position.set(c.A.x+30,5.0,c.A.z+4.6); B.s=[c.add(spy(0),28.2,3.5,0),c.add(spy(1),29.2,3.4,0)]; B.w=c.add(RAH,30.4,4.2,-1.4); B.s.concat(B.w).forEach(function(a){ a.y=3.2; }); c.act(B.w,'point'); K.acts(B.s,'kneel'); K.lamp(c,32.8,2.8,9.6,1.7,11); },{fi:.4,up:function(q,k){ if(k>.5) K.acts(B.s,'bow'); B.R.fl.forEach(function(m,i){ m.visible=k>.5||i%3===0; }); }}),
    sh(4.0,[33.4,1.6,10.4,30.7,1.3,8.3,32.8,1.6,10.9,30.7,1.3,8.3],['군사','정탐꾼들이 이 집에 들어왔다지. 끌어내라!'],function(){ B.w.y=0; c.put(B.w,30.6,7.1,0); c.act(B.w,'talk'); B.g=[c.add(K.guard(1),30.2,9.3,PI),c.add(K.guard(4),31.4,9.4,PI)]; B.g.forEach(function(a){ turn(a,B.w); }); c.act(B.g[0],'point'); }),
    sh(5.0,[33.6,2.5,11.8,31.2,1.9,6.6,33.0,1.6,11.2,31.2,1.3,6.6],['라합','여호와께서 이 땅을 당신들에게 주신 줄 압니다. 우리 가족을 살려 주세요.'],function(){ B.g.forEach(function(a){ c.hide(a.f); }); B.w.y=1.05; c.put(B.w,31.2,6.0,0); c.act(B.w,'pull'); B.w.z=c.A.z+5.95; var r=B.r=c.prop(K.me(new THREE.CylinderGeometry(.022,.022,2.0,6),K.M(0x8a6a3a))); r.position.set(c.A.x+31.2,1.0,c.A.z+6.72); B.s[0].y=1.3; B.s[1].y=0; c.put(B.s[0],31.2,7.0,PI); c.act(B.s[0],'up'); c.put(B.s[1],29.4,8.0,2.2); c.act(B.s[1],'look'); },{up:function(q,k){ B.s[0].y=1.3*(1-K.E(k/.75)); if(k>.8) c.act(B.s[0],null); }}),
    sh(4.2,[32.6,1.5,8.6,31.2,1.0,6.6,32.2,1.5,8.2,31.2,1.1,6.6],['정탐꾼','이 붉은 줄을 창문에 매어 두시오. 그러면 이 집 사람은 모두 살 것이오.'],function(){ B.r.visible=false; B.R.cord.visible=true; c.put(B.s[0],30.3,7.6,2.2); c.act(B.s[0],'point'); c.act(B.w,null); K.chord(K.WARM,.18); },{fo:.5})
  ],end:function(){ }}; };
  S.prepare=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2.6,1.7,-1.2,0,1.3,4.5,2.0,1.6,-.6,0,1.3,4.5],['여호수아','양식을 준비하시오! 사흘 안에 우리가 이 요단을 건널 것이오.'],function(){ c.clear(0,5,6); c.put(p,0,1.6,0); c.act(p,'raise'); B.m=K.many(c,[[-1.6,4.8],[-.4,5.4],[1,5],[2.1,5.8],[-2.6,6.2],[.2,6.8],[1.6,7.2],[-1.2,7.4]],mob); B.m.forEach(function(a){ turn(a,p); }); },{up:function(q,k){ if(k>.6) K.acts(B.m,'cheer'); }}),
    sh(4.2,[-7,2.4,13,1,1,6,-5.8,2.2,12,1,1,6],['','백성은 장막을 걷고 길 떠날 짐을 꾸렸다. 사흘이 지났다.'],function(){ K.acts(B.m,null); c.act(p,null); B.m.forEach(function(a,i){ if(i%3===0) c.act(a,'work'); else c.go(a,[[a.x-c.A.x+(i%2?5:-5),a.z-c.A.z-1]],1.2); }); B.a=[K.beast(c,'camel',4.6,8,-1.9,1,{pack:1}),K.horse(c,-3.4,3.2,1.2)]; },{fi:.4,up:function(q,k){ c.hour(9+k*9); }})
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_joshua1',['여호수아 · 2장','요단 강을 건너다'],[['','곡식 거두는 때라 요단 강 물은 언덕까지 넘치고 있었다.'],['','온 백성이 언약궤를 바라보며 강가로 나아갔다.']],[[13,6,-1,-3,0,-18,9,5,-2,-5,0,-18],[5.6,1.9,-2.8,1.2,1.2,-7.4,4.9,1.8,-3.4,1.2,1.2,-7.4]]);
  /* 수 3:17 온 백성이 건너고, 4장 열두 돌 */
  S.stones=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.0,[7.5,4.0,-24.5,-1,.4,-16,5.6,3.4,-26.5,-1,.6,-19],['','언약궤를 멘 제사장들이 강 가운데 굳게 선 동안, 온 백성이 마른 땅으로 건넜다.'],function(){ c.clear(0,-20,12); B.a=ark(c,3.4,-17,PI); c.put(p,-3.4,-28.4,.5); B.m=[]; for(var i=0;i<12;i++) B.m.push(c.add(mob(i),-3.4+(i%3)*1.6,-14.5+Math.floor(i/3)*2.1,PI)); K.march(c,B.m,0,-9,1.3); B.g=K.beast(c,'goat',-4.8,-15,PI); B.g.v=1.3; },{fov:50}),
    sh(5.2,[2.9,1.35,-26.2,-.3,.75,-29.4,2.2,1.25,-26.6,-.3,.8,-29.4],['아이','이 돌들은 무슨 뜻이에요?'],function(){ B.s=[]; for(var i=0;i<12;i++){ var l=i<6?0:i<10?1:2, n=[6,4,2][l], j=l?(l>1?i-10:i-6):i, a=j/n*6.283+l*.5, r=[.72,.48,.22][l], m=K.me(new THREE.DodecahedronGeometry(.30,1),K.M(0x9a8f7a,{flatShading:true}),c.A.x+Math.sin(a)*r,groundY(c.A.x,c.A.z-29.6)+.20+l*.38,c.A.z-29.8+Math.cos(a)*r); m.scale.set(1.15,.75,1); m.rotation.set(i,i*2,0); B.s.push(c.prop(m)); } c.put(p,1.3,-29.0,-1.6); B.k=c.add(K.kid(1),.2,-28.6,PI); c.act(B.k,'point'); B.m.forEach(function(a,i){ if(i<4) c.put(a,-2.4-(i%2)*.9,-29.4-i*.7,PI/2); else c.hide(a.f); }); }),
    sh(4.4,O(function(){ return B.k; }()||{x:0,z:0,f:p.f},p,{}),['여호수아','요단 물이 여호와의 언약궤 앞에서 끊어진 것을 영원히 기념하는 돌이란다.'],function(){ this.cam=O(B.k,p,{d:1.2,h:1.45,l:1.4}); turn(p,B.k); turn(B.k,p); c.act(B.k,null); c.act(p,'talk'); K.chord(K.WARM,.2); })
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_joshua2',['여호수아 · 3장','여리고 성'],[['','여리고 성은 이스라엘 자손을 두려워하여 굳게 닫혀, 드나드는 사람이 없었다.'],['','여호수아가 성 가까이 이르러 눈을 들었을 때, 칼을 빼어 든 한 사람이 서 있었다.']],[[24,9,30,0,2.4,0,18,7,29,0,2.4,0],[-2.4,1.7,33.4,0,1.4,24,-1.8,1.6,32.6,0,1.4,24]]);
  S.captain=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2.4,1.5,27.8,0,1.55,23.4,1.8,1.35,27.2,0,1.6,23.4],['여호와의 군대 대장','나는 여호와의 군대 대장으로 지금 왔느니라.'],function(){ c.clear(0,24.5,4); B.m=c.add({name:'군대 대장',tunic:0xf6f0e0,sash:0xe2b63a,mantle:0xe9d9a8,hair:0x2a1c12,beard:true,scale:1.08,carry:''},0,23.2,0); c.act(B.m,'give'); B.s=new THREE.Group(); c.prop(B.s); K.me(new THREE.BoxGeometry(.055,.86,.014),K.M(0xdfe6ee,{metalness:.85,roughness:.2}),0,.56,0,B.s); K.me(new THREE.BoxGeometry(.24,.04,.05),K.M(0xe2b63a,{metalness:.7,roughness:.3}),0,.12,0,B.s); K.me(new THREE.CylinderGeometry(.018,.018,.18,8),K.M(0x4a2a16),0,.02,0,B.s); K.inHand(c,B.m,B.s,'Right',0,0,.02); B.g=K.glow(c,0,1.5,22.9,5.5,0xffe6b0,.38); c.put(p,.2,26.6,PI); }),
    sh(4.2,[2.5,1.5,24.0,.1,.8,25.8,2.1,1.35,24.2,.1,.6,25.8],['','여호수아는 신을 벗고 땅에 엎드려 절했다.'],function(){ c.put(p,.2,25.8,PI); c.act(p,'kneel'); K.chord(K.WARM,.2); },{up:function(q,k){ if(k>.4) c.act(p,'bow'); }})
  ],end:function(){ c.act(p,null); }}; };
  /* 수 6:8-14 엿새 동안의 행진 */
  S.sixdays=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.4,[7,1.9,21.5,-1,1.6,13.5,5,1.7,20.8,-1,1.6,13.5],['','제사장 일곱이 양각 나팔을 불며 언약궤 앞에서 걸었다.'],function(){ c.clear(0,12,14); B.t=[]; for(var i=0;i<7;i++){ var a=c.add({name:'제사장 '+i,tunic:0xf4efe2,sash:0x3f5f8a,cover:0xf4efe2,hair:0x8a8478,beard:true,carry:''},0,15,0); a.act='trump'; B.t.push(a); (function(a){ var h=new THREE.Group(), q=K.me(new THREE.TorusGeometry(.26,.035,8,18,1.9),K.M(0xb89a6a),0,0,0,h); q.rotation.set(0,0,.2); c.prop(h); c.run.push(function(){ var b=a.f.real&&a.f.real.W.B.Head; if(b){ b.getWorldPosition(h.position); h.position.x+=Math.sin(a.face)*.28; h.position.z+=Math.cos(a.face)*.28; h.position.y-=.16; h.rotation.y=a.face-PI/2; } }); })(a); }
        B.a=ark(c,0,15,0); B.g=[]; for(i=0;i<7;i++) B.g.push(c.add(K.guard(i,{tunic:[0x8a6a4a,0x6f7f55,0x7a5a3e][i%3],cover:0x5c3a2a}),0,15,0)); walkRing(c,[p].concat(B.t,[B.a],B.g),15.6,1.15,.62,.105,1); [0,1,2,3].forEach(function(i){}); },{fov:48}),
    sh(6.0,[15,13,25,0,1,2,20,12,18,0,1,0],['','하루에 한 바퀴씩, 엿새 동안. 백성은 한마디도 말하지 않았다.'],function(){},{fov:52,fo:.6,up:function(q,k){ c.hour(6+((k*3)%1)*13); }})
  ],end:function(){}}; };
  /* 수 6:22-25 라합의 가족이 구원받다 */
  S.rescue=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.0,[33.4,1.8,12.6,30.9,1.3,8.0,32.4,1.7,12.0,30.9,1.3,8.4],['','붉은 줄을 매어 둔 라합의 집은 약속대로 지켜졌다.'],function(){ c.clear(30,4,12); B.R=roofSet(c); B.R.cord.visible=true; B.f=[c.add(RAH,30.9,7.2,0),c.add({name:'라합의 아버지',tunic:0x7a5a3e,hair:0xd9d2c6,beard:true,carry:''},30.0,7.0,0),c.add(K.woman(3),31.9,7.0,0),c.add(K.kid(2),31.4,7.6,0)]; B.f.forEach(function(a){ c.go(a,[[a.x-c.A.x-.2,a.z-c.A.z+2.2]],.8); }); B.s=[c.add(spy(0),29.2,9.6,0),c.add(spy(1),32.9,9.6,0)]; B.s.forEach(function(a){ turn(a,B.f[0]); a.act='give'; }); }),
    sh(4.6,[33.2,1.6,11.2,30.7,1.25,10.4,32.8,1.55,11.0,30.7,1.25,10.4],['여호수아','라합과 그의 모든 가족을 살려 주시오. 여호와를 믿은 이들이오.'],function(){ c.put(p,30.4,11.6,PI); B.f.forEach(function(a,i){ c.put(a,[30.8,29.9,31.7,31.2][i],[9.9,9.6,9.5,10.0][i],0); }); turn(p,B.f[0]); turn(B.f[0],p); c.act(p,'talk'); K.chord(K.WARM,.2); }),
    sh(4.8,F(p,{d:2.4,h:1.3}),['여호수아','오직 나와 내 집은 여호와를 섬기겠노라!'],function(){ c.put(p,2,22,.3); c.act(p,'raise'); c.clear(2,23,3); },{fo:.6})
  ],end:function(){ c.act(p,null); }}; };
})();

/* ===== 엘리야 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='elijah') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function mob(i){ return i%3===1?K.woman(i):K.man(i); }
  function BAAL(i){ return {name:'바알 선지자 '+i,tunic:[0x7a1f2a,0x6a2a3a,0x8a3b24][i%3],hair:0x1c1410,beard:true,mantle:i%2?0x3a2a1a:0,carry:''}; }
  function drip(c,j,x,y,z){ var m=c.prop(K.me(new THREE.CylinderGeometry(.025,.05,1,8),new THREE.MeshStandardMaterial({color:0x9fc4d8,transparent:true,opacity:.7,roughness:.1}))); m.position.set(c.A.x+x,y-.5,c.A.z+z); return m; }

  K.intro('i_elijah0',['엘리야 · 1장','그릿 시냇가'],[['','아합 왕이 바알을 섬기며 이스라엘을 여호와에게서 떠나게 하던 때였다.'],['','길르앗에 살던 엘리야가 왕 앞에 섰다.']],[[20,10,28,-2,1,2,14,8,26,-2,1,2],[-2.2,1.6,14.6,1.6,1.35,11.4,-1.7,1.55,14.2,1.6,1.35,11.4]]);
  S.drought=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,F(p,{d:2.2,h:1.25}),['엘리야','여호와의 살아 계심을 두고 맹세하오. 내 말이 없으면 비도 이슬도 있지 아니하리라!'],function(){ B.a=K.cast(c,'ahab',2,11,0); c.put(p,1.4,13,PI); turn(p,B.a); turn(B.a,p); c.act(p,'raise'); }),
    sh(3.0,F(function(){ return B.a; },{d:1.9}),['아합','저, 저 자를 잡아라!'],function(){ c.act(B.a,'point'); }),
    sh(4.6,[-6,2.6,9,-1,1,1,-7,2.3,3,-1,1,-3],['','하늘이 닫혔다. 엘리야는 말씀을 따라 그릿 시냇가로 갔다.'],function(){ c.act(p,null); c.hide(B.a.f); c.put(p,-1.2,8,PI); c.go(p,[[-1.2,-2.4]],1.9); c.tint('rgba(190,120,40,.20)',1); },{fov:48,fo:.4})
  ],end:function(){}}; };
  /* 왕상 17:4-6 까마귀가 떡을 가져오다 */
  S.ravens=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.4,[2.0,1.0,-5.4,0,.7,-3.6,1.6,.9,-5.2,0,.7,-3.6],['','엘리야는 시냇물을 마시며 숨어 지냈다.'],function(){ c.put(p,0,-3.7,PI); c.act(p,'kneel'); c.hour(7); }),
    sh(6.0,[3.0,1.5,-.4,-.2,1.3,-5.4,2.4,1.3,-1.0,-.1,.9,-4.8],['','아침에도 저녁에도, 까마귀들이 떡과 고기를 물고 왔다.'],function(){ c.put(p,-.9,-3.3,2.2); c.act(p,'look'); [[[-9,8,-18],[-3,3.4,-8],[0,.13,-3.8]],[[8,9,-20],[4,3.6,-9],[.35,.13,-4.5]],[[-2,10,-22],[-1,4,-9],[-1.8,.13,-4.4]]].forEach(function(q,i){ K.raven(c,q,.2+i*.6); }); },{up:function(q,k){ if(k>.62) c.act(p,'sitg'); }})
  ],end:function(){ c.act(p,null); }}; };
  S.dry=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[2.6,1.4,-8.4,-.1,.5,-4.4,2.0,1.2,-8.0,-.1,.5,-4.4],['','비가 내리지 않으므로, 얼마 뒤에 시내가 말랐다.'],function(){ c.fx(); c.put(p,0,-4.0,PI); c.act(p,'work'); c.tint('rgba(190,120,40,.24)',1); K.chord(K.SAD,.16); }),
    sh(4.2,[13,2.0,5.0,8,1.2,.5,14.5,1.9,5.6,11,1.2,2],['','"일어나 사르밧으로 가라. 내가 그곳 과부에게 명하여 너를 먹이게 하였느니라."'],function(){ c.act(p,null); c.put(p,6,-1,1); c.go(p,[[14,4]],1.5); },{fo:.5})
  ],end:function(){}}; };
  /* 왕상 17:8-16 과부의 가루 통 */
  S.widow=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,D(p,c.npc('widow')||p,{d:2.4,side:-1}),['엘리야','두려워하지 말고, 먼저 작은 떡 하나를 내게 가져오시오.'],function(){ var w=B.w=K.cast(c,'widow',21,9,-1.5); this.cam=D(p,w,{d:2.5,side:1}); c.put(p,19.6,9,PI/2); turn(p,w); turn(w,p); c.act(p,'talk'); }),
    sh(4.6,[20.6,1.25,10.6,22.1,.6,8.7,20.9,1.15,10.3,22.1,.6,8.7],['여호와의 말씀','통의 가루가 떨어지지 아니하고 병의 기름이 없어지지 아니하리라.'],function(){ c.act(p,null); c.put(B.w,22.0,9.3,PI); c.act(B.w,'work'); K.jar(c,22.0,0,8.5,1.15); K.jar(c,22.5,0,8.6,.6,0x8a5a3a); })
  ],end:function(){}}; };
  S.flour=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.8,[21.0,1.65,9.5,22.0,.62,8.5,21.3,1.4,9.2,22.0,.6,8.5],['과부','퍼내어도 퍼내어도 가루가 그대로입니다!'],function(){ c.put(p,20.0,8.8,PI/2); B.w=K.cast(c,'widow',22.7,9.2,-2.2); c.act(B.w,'give'); B.j=K.jar(c,22.0,0,8.5,1.15); var f=c.prop(K.me(new THREE.SphereGeometry(.13,18,10,0,6.3,0,1.6),K.M(0xf6efdc),c.A.x+22,.50,c.A.z+8.5)); f.scale.y=.5; B.f=f; K.glow(c,22,.7,8.5,1.6,0xffe6a0,.3); },{up:function(q,k){ B.f.position.y=.47+.07*Math.sin(k*14); }}),
    sh(5.2,[19.4,1.3,12.6,21.4,.62,10.4,19.8,1.25,12.2,21.4,.65,10.4],['','과부와 아들과 엘리야는 여러 날 동안 배불리 먹었다.'],function(){ c.clear(21,11,3); c.put(p,20.8,9.9,1.0); B.k=c.add(K.kid(2),21.6,9.6,.1); c.put(B.w,22.5,10.1,-.9); c.act(p,'eat'); c.act(B.k,'eat'); c.act(B.w,'eat'); K.loaf(c,21.5,.08,10.6); K.loaf(c,21.75,.08,10.75); K.loaf(c,21.6,.17,10.68); K.chord(K.WARM,.2); },{fo:.5})
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_elijah1',['엘리야 · 2장','갈멜 산의 불'],[['','비가 오지 않은 지 삼 년. 여호와께서 다시 말씀하셨다. "가서 아합에게 보이라."'],['','온 이스라엘 백성과 바알의 선지자 사백오십 명이 갈멜 산에 모였다.']],[[22,10,28,-2,1,2,16,8,26,-2,1,0],[-7,2.0,21.5,0,1.2,16,-5.6,1.9,20.8,0,1.2,16]]);
  S.howlong=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,F(p,{d:2.3,h:1.3}),['엘리야','너희가 어느 때까지 둘 사이에서 머뭇거리려느냐! 여호와가 하나님이면 그를 따르라!'],function(){ c.put(p,0,11.2,0); c.act(p,'raise'); }),
    sh(4.0,[-3.6,1.7,12.4,.5,1.3,17,-2.8,1.65,12.8,.5,1.3,17],['','백성은 한마디도 대답하지 못했다.'],function(){ c.act(p,null); B.m=[]; var a; while(B.m.length<8&&(a=c.near(0,17,11))) B.m.push(a); B.m.forEach(function(a,i){ c.look(a,0,11); c.act(a,i%3===0?'cover':null); }); })
  ],end:function(){}}; };
  /* 왕상 18:26-29 바알의 선지자들 */
  S.baal=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[-8.4,2.0,1.4,-14,1.1,-4,-9.0,1.9,.4,-14,1.1,-4],['바알 선지자들','바알이여, 우리에게 응답하소서!'],function(){ c.clear(-14,-4,7); c.put(p,-9.6,1.4,-2.4); B.b=[]; for(var i=0;i<9;i++){ var a=c.add(BAAL(i),-14,-4,0); a.act=i%2?'dance':'cheer'; B.b.push(a); } c.run.push(function(dt){ if(B.st) return; B.b.forEach(function(a,i){ a.q=(a.q==null?i/9*6.283:a.q)+dt*.32; a.x=c.A.x-14+Math.sin(a.q)*2.9; a.z=c.A.z-4+Math.cos(a.q)*2.5; a.face=a.ft=a.q+PI; }); }); },{up:function(q,k){ c.hour(9+k*3); }}),
    sh(3.6,O(p,{x:c.A.x-13,z:c.A.z-3,f:p.f},{d:1.0}),['엘리야','더 크게 불러 보아라. 잠이 들었으면 깨워야 하지 않겠느냐.'],function(){ this.cam=[-11.0,1.6,-.4,-9.6,1.4,1.4]; c.act(p,'talk'); c.look(p,-13,-3); }),
    sh(4.8,[-9.6,1.7,.4,-14,.6,-4,-10.4,2.4,1.2,-14,.4,-4],['','저녁이 되도록 아무 소리도, 아무 응답도 없었다.'],function(){ B.st=1; c.act(p,null); B.b.forEach(function(a,i){ a.act=['kneel','lie','slump','bow'][i%4]; if(a.act==='lie') a.y=0; }); K.chord(K.SAD,.16); },{up:function(q,k){ c.hour(15+k*1.5); },fo:.4})
  ],end:function(){}}; };
  /* 왕상 18:33-35 물을 붓다 */
  S.water=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.2,[4.6,1.9,-3.6,0,1.1,-8,3.6,1.7,-3.9,0,1.1,-8],['엘리야','번제물과 나무 위에 물을 부으라. 세 번을 그리하라!'],function(){ c.put(p,-2.6,-4.6,2.6); c.act(p,'point'); B.m=[c.add(K.man(1),-1.75,-7.6,PI/2),c.add(K.man(4),1.75,-7.6,-PI/2),c.add(K.man(2),0,-6.4,PI)]; B.m.forEach(function(a,i){ a.act='pour'; var j=K.jar(c,0,1.7,-8,.8); j.rotation.order='YXZ'; c.run.push(function(){ var h=a.f.real&&a.f.real.W.B.RightHandMiddle1; if(h){ h.getWorldPosition(j.position); j.position.y+=.05; j.rotation.y=a.face; j.rotation.x=1.85; } }); var d=drip(c,j,0,1.4,0); c.run.push(function(dt,t){ d.position.set(j.position.x+Math.sin(a.face)*.40,j.position.y-.36,j.position.z+Math.cos(a.face)*.40); d.scale.set(1+Math.sin(t*20+i)*.2,.8,1); }); }); sfx('water'); }),
    sh(4.0,[2.8,.75,-4.8,0,.3,-7.2,2.0,.65,-5.0,0,.3,-7.2],['','물이 제단 둘레로 흐르고, 도랑에도 가득 찼다.'],function(){ var r=c.prop(new THREE.Mesh(new THREE.RingGeometry(1.9,2.5,40),RW.waterM(0x3f7f98,.9))); r.rotation.x=-PI/2; r.scale.set(1,.82,1); r.position.set(c.A.x,groundY(c.A.x,c.A.z-6)+.06,c.A.z-8); sfx('water'); })
  ],end:function(){}}; };

  K.intro('i_elijah2',['엘리야 · 3장','손바닥만 한 구름'],[['','엘리야가 아합에게 말했다. "올라가서 먹고 마시소서. 큰비 소리가 있나이다."'],['','그러나 하늘은 아직 구름 한 점 없었다.']],[[16,6,2,0,4,-24,12,5,-2,0,4,-24],[2.4,1.5,-15.2,0,1.6,-20,1.8,1.45,-15.8,0,2.2,-20]]);
  S.seven=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.8,[2.0,1.1,-19.0,0,.6,-21,1.6,1.0,-19.3,0,.6,-21],['엘리야','여호와여, 이 땅에 비를 내려 주옵소서.'],function(){ c.put(p,0,-21,PI); c.act(p,'bow'); B.s=K.cast(c,'servant',-4,-19,0); }),
    sh(6.4,[-1.4,1.7,-17.0,-5.6,1.2,-20,-2.0,1.65,-17.0,-5.6,1.2,-20],['','엘리야는 사환을 바다 쪽으로 보내고, 또 보냈다. 한 번, 두 번… 여섯 번.'],function(){ c.put(B.s,-3.4,-19.4,-PI/2); B.w=0; },{up:function(q,k){ var n=Math.floor(k*4); if(n!==B.w||!B.i){ B.w=n; B.i=1; c.act(B.s,null); if(n%2){ c.go(B.s,[[-3.4,-19.4]],3.4); } else c.go(B.s,[[-9.4,-20]],3.4,-PI/2); } if(!B.s.way.length) c.act(B.s,n%2?null:'shade'); c.hour(15+k*2.4); },fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  S.cloud=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.0,O(c.npc('servant')||p,p,{}),['사환','바다에서 사람 손만 한 작은 구름이 일어나고 있습니다!'],function(){ B.s=K.cast(c,'servant',-5,-19,1.2); c.put(p,-3.0,-19.0,-PI/2); turn(p,B.s); turn(B.s,p); this.cam=O(p,B.s,{d:1.0}); c.act(B.s,'talk'); }),
    sh(6.0,[-13,9.5,-20,-60,8.4,-22,-13.5,9.5,-20,-60,12.5,-22],['','구름은 순식간에 자라 하늘을 덮었다.'],function(){ c.act(B.s,'point'); B.s.ft=-PI/2; p.ft=-PI/2; c.act(p,'look'); B.c=[]; for(var i=0;i<26;i++){ var a=i*2.4; B.c.push([K.cloud(c,-110,9,-24,2,i%3?0x5a6068:0x7a828c,.0),Math.cos(a)*Math.sqrt(i)*7,Math.abs(Math.sin(a))*Math.sqrt(i)*3.2,Math.random()]); } },{fov:50,up:function(q,k){ var g=K.E((k-.25)/.7); B.c.forEach(function(e,i){ var s=e[0]; s.position.x=c.A.x-110+g*22; s.position.z=c.A.z-24+e[1]*(.10+g*1.9); s.position.y=8+(e[2]*(.10+g*1.7))+g*9; var z=(i<5?5.5:.01)+g*(28+e[3]*14); s.scale.set(z,z*.6,1); s.material.opacity=.9; s.material.color.setHex(0x8b95a2).lerp(new THREE.Color(0x343a42),g); }); c.tint('rgba(20,28,40,'+(.42*g).toFixed(2)+')',1); }})
  ],end:function(){}}; };
  /* 왕상 18:45-46 큰비와 달리기 */
  S.storm=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.4,[3.6,1.3,27,-.4,1.2,18,4.0,1.25,31,-.4,1.2,24],['','하늘이 캄캄해지며 큰비가 내렸다.'],function(){ c.clear(0,20,14); c.hour(17.2); c.tint('rgba(24,34,50,.30)',1); B.r=K.rain(c,1700); c.put(p,-.8,16,0); c.go(p,[[-.8,40]],5.6); B.c=K.chariot(c,1.2,7.5,0,{name:'아합 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x1c1410,beard:true,mantle:0x3a2a5a,carry:''}); B.c.v=5.3; sfx('roar'); },{fov:48,up:function(q,k,t){ var n=Math.floor(t*8); if(n!==B.n){ B.n=n; burst(c.A.x+B.c.x,.2,c.A.z+B.c.z+1,0x8a94a0,6,2); burst(p.x,.1,p.z,0x8a94a0,4,1.6); } }}),
    sh(5.2,function(q,k){ var z=p.z-c.A.z; return [1.5,1.5,z+4.2-k*.4,-.5,1.25,z]; },['','여호와의 능력이 엘리야에게 임하니, 그가 허리를 동이고 아합의 병거 앞에서 달려갔다.'],function(){ c.put(p,-.8,10,0); c.go(p,[[-.8,44]],5.4); B.c.z=2.2; B.c.v=5.4; K.chord(K.WARM,.24); },{fov:46,fo:.8})
  ],end:function(){}}; };
})();

/* ===== 다니엘 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='daniel') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function pal(i){ return {name:['하나냐','미사엘','아사랴'][i],tunic:[0x7a8fa6,0x6f7f55,0xa6694a][i],hair:0x2a1c12,carry:''}; }
  function off(i){ return {name:'총리 '+i,tunic:[0x5a4a6a,0x6a3a2a,0x3f4f5a][i%3],hair:0x1c1410,beard:true,mantle:[0x8a3b24,0x2f4a6a,0x7a5a2a][i%3],carry:''}; }
  function scroll(c,a){ var g=new THREE.Group(), m=K.M(0xe9dcb8,{side:THREE.DoubleSide}); c.prop(g); K.me(new THREE.PlaneGeometry(.30,.40),m,0,0,0,g); [-.2,.2].forEach(function(y){ var r=K.me(new THREE.CylinderGeometry(.022,.022,.36,8),K.M(0x8a5a2a),0,y,0,g); r.rotation.z=PI/2; }); for(var i=0;i<6;i++) K.me(new THREE.BoxGeometry(.2-(i%2)*.04,.012,.002),K.M(0x2a1c10),0,.12-i*.045,.004,g); K.inHand(c,a,g,'Right',0,.12,0); c.run.push(function(){ g.rotation.y=a.face+PI; }); return g; }

  S.i_daniel0=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.2,[9,6.5,30,0,3,-10,7,5,27,0,3,-12],['','바벨론 왕 느부갓네살이 예루살렘을 에워싸고, 유다의 소년들을 사로잡아 갔다.'],function(){ c.clear(0,14,9); c.put(p,-.6,22,PI); B.f=[0,1,2].map(function(i){ return c.add(pal(i),[.6,-.6,.6][i],[22,23.6,23.6][i],PI); }); B.g=[c.add(K.guard(0),-2.2,21.6,PI),c.add(K.guard(1),2.2,21.6,PI),c.add(K.guard(2),-2.1,25,PI),c.add(K.guard(3),2.1,25,PI)]; B.a=[p].concat(B.f); K.acts(B.a,'bound'); K.march(c,B.a.concat(B.g),0,-9,.95); },{title:['다니엘 · 1장','뜻을 정하다'],fi:1.1,fov:50}),
    sh(4.4,function(q,k){ var z=p.z-c.A.z; return [1.0,1.5,z-3.2+k*.3,-.2,1.35,z]; },['','그 가운데 다니엘과 세 친구, 하나냐와 미사엘과 아사랴가 있었다.'],function(){ K.chord(K.SAD,.18); },{fo:.5})
  ],end:function(){}}; };
  S.resolve=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.0,[3.4,1.55,3.6,1.2,.9,6.2,2.8,1.45,3.9,1.2,.95,6.2],['환관장','왕께서 내리신 음식과 포도주다. 어서 먹어라.'],function(){ c.clear(1.4,6,5); B.a=K.cast(c,'ash',2.7,6.9,-2.2); var t=K.M(0x6a4522); c.prop(K.me(new THREE.BoxGeometry(1.7,.08,.8),t,c.A.x+1.2,.74,c.A.z+6)); [[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]].forEach(function(q){ c.prop(K.me(new THREE.CylinderGeometry(.04,.04,.72,7),t,c.A.x+1.2+q[0],.36,c.A.z+6+q[1])); }); K.loaf(c,.8,.83,5.9,1.3); K.loaf(c,1.05,.83,6.1,1.2); [0,1,2,3,4,5,6].forEach(function(i){ c.prop(K.me(new THREE.SphereGeometry(.05,10,8),K.M(0x5a1a4a,{roughness:.3}),c.A.x+1.45+Math.sin(i*2.4)*.07,.84+(i%3)*.05,c.A.z+6+Math.cos(i*2.4)*.07)); }); var m=c.prop(K.me(new THREE.SphereGeometry(.17,16,10),K.M(0x7a3a1c,{roughness:.4}),c.A.x+1.2,.86,c.A.z+5.8)); m.scale.set(1.4,.75,1); K.jar(c,1.75,.78,6.1,.55,0xe2b63a); c.put(p,1.0,7.2,PI); B.f=[0,1,2].map(function(i){ return c.add(pal(i),[.1,-.4,.4][i],[7.0,7.9,8.2][i],PI); }); c.act(B.a,'point'); }),
    sh(4.4,F(p,{d:1.9}),['다니엘','왕의 음식으로 저를 더럽히지 않겠습니다. 열흘 동안 채소와 물만 주어 시험해 보십시오.'],function(){ c.act(B.a,null); turn(p,B.a); turn(B.a,p); c.act(p,'talk'); }),
    sh(3.0,F(function(){ return B.a; },{d:1.8}),['환관장','…좋다. 열흘 동안만 시험해 보자.'],null)
  ],end:function(){ c.act(p,null); }}; };
  S.tendays=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(6.0,[1.8,1.5,7.6,-1.4,.6,10.4,1.2,1.35,8.0,-1.4,.65,10.4],['','네 친구는 열흘 동안 채소를 먹고 물을 마시며 하나님을 의지했다.'],function(){ c.clear(-1.4,10.4,4); c.put(p,-.5,10.2,-1.5); var f=[0,1,2].map(function(i){ return c.add(pal(i),[-2.3,-1.7,-1.2][i],[10.1,11.2,9.4][i],0); }); f.concat(p).forEach(function(a){ c.look(a,-1.4,10.3); a.face=a.ft; a.act='eat'; }); [0,1,2,3,4,5,6,7,8].forEach(function(i){ var m=c.prop(K.me(new THREE.SphereGeometry(.08,9,7),K.M([0x5f9a3a,0xb8502a,0x86a83a][i%3]),c.A.x-1.4+Math.sin(i*2.4)*.2,.10+(i%3)*.05,c.A.z+10.35+Math.cos(i*2.4)*.2)); m.scale.set(1,.7,1.3); }); K.jar(c,-.95,0,10.8,.6); K.chord(K.WARM,.18); },{up:function(q,k){ c.hour(7+((k*2.99)%1)*13); },fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  S.wise=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.6,[2.6,1.7,-7.6,-.3,1.3,-11.2,2.0,1.65,-8.0,-.3,1.3,-11.2],['느부갓네살 왕','온 나라의 박수와 술객보다 이 네 사람이 열 배나 낫구나!'],function(){ c.clear(0,-10,6); B.k=c.add({name:'느부갓네살 왕',tunic:0x2f4a7a,sash:0xe2b63a,hair:0x1c1410,beard:true,mantle:0x7a1f2a,carry:''},0,-12,0); addCrown(B.k.f.g); c.act(B.k,'give'); c.put(p,-.3,-9.9,PI); [0,1,2].forEach(function(i){ c.add(pal(i),[-1.1,-1.9,-2.7][i],[-9.9,-9.7,-9.4][i],PI-.15*(i+1)); }); c.add(K.guard(0),-2.6,-12.2,0); c.add(K.guard(1),2.6,-12.2,0); K.chord(K.WARM,.2); },{fo:.6})
  ],end:function(){}}; };

  K.intro('i_daniel1',['다니엘 · 2장','금지된 기도'],[['','세월이 흘러 나라가 바뀌고, 다리오 왕이 바벨론을 다스렸다.'],['','다니엘은 마음이 민첩하여 모든 총리와 고관보다 뛰어났다.']],[[-18,9,24,2,2,-8,-13,7,22,2,2,-10],[2.4,1.7,17.4,0,1.35,14,1.8,1.6,16.8,0,1.38,14]]);
  /* 단 6:4-9 음모와 조서 */
  S.plot=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[-4.6,1.6,4.2,-7,1.35,2,-5.0,1.55,3.8,-7,1.38,2],['총리들','다니엘에게는 아무 허물이 없소. 그의 하나님께 드리는 기도에서 틈을 찾읍시다.'],function(){ c.clear(-7,2,4); B.o=[K.cast(c,'official',-7.5,2.3,1.6),c.add(off(1),-6.5,2.5,-2.4),c.add(off(2),-7.0,1.4,.1)]; B.o.forEach(function(a){ c.look(a,-7,2.1); a.face=a.ft; }); c.act(B.o[1],'talk'); }),
    sh(4.8,[2.5,1.7,-8.6,-.3,1.25,-11.4,2.0,1.65,-8.9,-.3,1.25,-11.4],['총리','왕이여, 삼십 일 동안 왕 외에 누구에게든 기도하는 자는 사자 굴에 던지소서.'],function(){ c.clear(0,-11,4); B.k=K.cast(c,'darius',0,-12,0); c.put(B.o[0],-.3,-10.7,PI); c.put(B.o[1],-1.3,-10.3,PI-.2); c.put(B.o[2],-2.1,-10.6,PI-.4); c.act(B.o[1],null); c.act(B.o[0],'give'); scroll(c,B.o[0]); }),
    sh(3.4,F(function(){ return B.k; },{d:1.8}),['','왕은 그 속셈을 모르고 조서에 도장을 찍었다.'],function(){ c.act(B.k,'give'); c.act(B.o[0],'bow'); K.chord(K.SAD,.18); })
  ],end:function(){}}; };
  function win(c,t,h,who){ var p=c.ps; return sh(t,[1.9,1.5,-.2,0,1.05,-2.4,1.5,1.35,-.5,0,1.1,-2.4],who,function(){ c.hour(h); c.put(p,0,-2.2,PI); c.act(p,'kneel'); }); }
  S.pray1=function(c){ return {shots:[win(c,4.4,7,['다니엘','하나님, 오늘도 감사드립니다. 예루살렘을 기억하여 주옵소서.'])],end:function(){ c.act(c.ps,null); }}; };
  S.pray2=function(c){ return {shots:[win(c,4.0,12.5,['','전에 하던 대로, 하루 세 번 무릎을 꿇고 감사했다.'])],end:function(){ c.act(c.ps,null); }}; };
  /* 단 6:11-17 붙잡혀 굴에 던져지다 */
  S.caught=function(c){ var p=c.ps, B=c.bag; return {shots:[
    win(c,3.4,18.6,['다니엘','제가 두려워하지 않게 하옵소서.']),
    sh(3.6,[-2.2,1.6,-2.6,.6,1.25,1.4,-1.9,1.55,-2.4,.5,1.25,1.2],['총리들','다니엘이 기도한다! 조서를 어겼다!'],function(){ B.o=[c.add(off(0),.2,3.2,PI),c.add(off(1),1.1,3.4,PI),c.add(off(2),-.7,3.4,PI)]; B.o.forEach(function(a,i){ c.go(a,[[a.x-c.A.x,1.0+i*.25]],1.8); }); },{up:function(q,k){ if(k>.5) c.act(B.o[0],'point'); }}),
    sh(4.4,[2.8,1.7,-7.8,-.1,1.2,-10.8,2.2,1.6,-8.2,-.1,1.25,-10.8],['다리오 왕','네가 항상 섬기는 너의 하나님이 너를 구원하시리라.'],function(){ c.to('babylon'); c.hour(18.8); c.clear(0,-10,6); B.k=K.cast(c,'darius',0,-12,0); c.act(B.k,'cover'); c.put(p,0,-9.7,PI); c.act(p,'held'); B.g=[c.add(K.guard(0,{staff:false}),-.72,-9.6,PI/2),c.add(K.guard(1,{staff:false}),.72,-9.6,-PI/2)]; K.acts(B.g,'grab'); [0,1].forEach(function(i){ c.put(B.o[i],2.2+i*.7,-10.6-i*.7,-1.6); c.act(B.o[i],null); }); },{fi:.4,fo:.5,up:function(q,k){ if(k>.5) c.act(B.k,'talk'); }})
  ],end:function(){ c.act(p,null); }}; };
  function pitSet(c,x,z){ var g=new THREE.Group(), st=K.M(0x8f8470,{flatShading:true}); c.prop(g); g.position.set(c.A.x+x,groundY(c.A.x+x,c.A.z+z),c.A.z+z); K.me(new THREE.CylinderGeometry(1.15,1.15,.05,28),new THREE.MeshBasicMaterial({color:0x050403}),0,.10,0,g); for(var i=0;i<16;i++){ var a=i/16*6.283, m=K.me(new THREE.DodecahedronGeometry(.33,0),st,Math.sin(a)*1.38,.16,Math.cos(a)*1.38,g); m.rotation.set(i,i*2,i*3); } var s=K.me(new THREE.CylinderGeometry(1.45,1.5,.36,24),K.M(0x9a8f7a,{flatShading:true}),0,.52,0,g); return {g:g,s:s}; }
  S.i_daniel2=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[5.4,2.2,20.4,.2,.9,15,4.4,2.0,19.6,.2,.8,15],['','다니엘은 끌려가 사자 굴 앞에 섰다.'],function(){ c.to('babylon'); c.hour(19); c.clear(0,15,8); B.q=pitSet(c,0,15); B.q.s.position.set(-3.0,.52,0); c.put(p,2.9,15.2,-PI/2); c.go(p,[[1.55,15]],.5); c.act(p,'held'); B.g=[c.add(K.guard(0,{staff:false}),2.95,14.5,-PI/2),c.add(K.guard(1,{staff:false}),2.95,15.9,-PI/2)]; B.g.forEach(function(a){ c.go(a,[[1.75,a.z-c.A.z]],.5); a.act='grab'; }); B.k=c.add({name:'다리오 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x2a1c12,beard:true,mantle:0x3f5f8a,carry:''},.6,11.6,0); addCrown(B.k.f.g); c.act(B.k,'cover'); },{title:['다니엘 · 3장','사자 굴'],fi:1}),
    sh(2.4,[1.8,3.4,1.8,0,1.8,-.6,1.9,2.6,2.0,0,.9,-.6],null,function(){ c.bare=1; c.to('den'); p.y=4.2; c.put(p,0,.6,0); c.act(p,'drop'); B.g.forEach(function(a){ c.hide(a.f); }); },{fov:58,up:function(q,k){ var u=Math.min(1,k*1.9); p.y=Math.max(0,4.2*(1-u*u)); if(u>=1&&!B.h){ B.h=1; sfx('step'); shake(.14,.3); burst(p.x,.1,p.z,0xb09a78,12,2); c.act(p,'slump'); } }}),
    sh(4.6,[4.4,2.2,19.4,0,.5,15,3.6,2.0,18.8,0,.5,15],['','돌로 굴 어귀를 막고, 왕이 도장을 찍어 봉했다.'],function(){ c.to('babylon'); p.y=0; B.g=[c.add(K.guard(0,{staff:false}),-4.6,14.5,PI/2),c.add(K.guard(1,{staff:false}),-4.6,15.5,PI/2)]; K.acts(B.g,'pushd'); sfx('roar'); },{up:function(q,k){ var u=K.E(k/.75); B.q.s.position.x=-3.0*(1-u); B.q.s.rotation.y=u*2; B.g.forEach(function(a){ a.x=c.A.x-4.9+u*2.9; }); if(k>.8) K.acts(B.g,null); }}),
    sh(3.2,[2.6,1.5,2.8,0,.9,.2,2.2,1.4,2.4,0,.9,.2],['','어둠 속에서, 굶주린 사자들의 숨소리가 들렸다.'],function(){ c.to('den'); c.put(p,0,.6,PI); c.act(p,null); c.tint('radial-gradient(circle at 50% 50%,rgba(0,0,0,0) 30%,rgba(0,0,0,.75) 85%)',1); sfx('roar'); },{fi:.5})
  ],end:function(){ p.y=0; c.act(p,null); }}; };
  S.night=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(6.2,[2.5,1.35,2.6,-.1,.55,-.8,1.8,1.1,1.9,-.1,.6,-.8],['','다니엘은 엎드린 사자들 곁에서, 아무 해도 입지 않고 밤을 지냈다.'],function(){ c.bare=1; c.put(p,0,-.8,.35); c.act(p,'sitg'); B.l=[K.beast(c,'lion',-1.35,-1.1,1.2),K.beast(c,'lion',1.35,-1.5,-.9)]; B.l.forEach(function(o){ o.act='lie'; }); B.g=K.glow(c,0,1.4,-1.2,6,0xffdf9a,.30); K.chord(K.WARM,.18); }),
    sh(4.4,[7.4,2.0,11.4,2.4,1.1,14.8,6.4,1.8,11.8,1.8,1.1,14.8],['다리오 왕','살아 계시는 하나님의 종 다니엘아! 네 하나님이 너를 구원하셨느냐?'],function(){ c.to('babylon'); c.hour(6.1); c.clear(0,15,8); B.g.visible=false; B.q=pitSet(c,0,15); B.k=c.add({name:'다리오 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x2a1c12,beard:true,mantle:0x3f5f8a,carry:''},8,14.6,-PI/2); addCrown(B.k.f.g); c.go(B.k,[[2.0,15]],3.6,-PI/2); },{fi:.5,fo:.5,up:function(q,k){ if(!B.k.way.length) c.act(B.k,'talk'); }})
  ],end:function(){ c.act(p,null); }}; };
  S.lifted=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[4.0,2.2,18.4,0,.9,15,3.2,1.9,18.0,0,1.2,15],['','왕이 심히 기뻐서, 다니엘을 굴에서 끌어올리게 했다.'],function(){ c.to('babylon'); c.hour(7); c.clear(0,15,9); B.q=pitSet(c,0,15); B.q.s.position.set(-3.1,.3,.6); B.k=c.add({name:'다리오 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x2a1c12,beard:true,mantle:0x3f5f8a,carry:''},1.9,14.0,-1); addCrown(B.k.f.g); B.g=[c.add(K.guard(0,{staff:false}),-1.9,14.2,1.2),c.add(K.guard(1,{staff:false}),-1.7,16.2,2.3)]; K.acts(B.g,'pull'); c.put(p,0,15,.6); c.act(p,'grab'); B.r=c.prop(K.me(new THREE.CylinderGeometry(.022,.022,1,6),K.M(0x8a6a3a))); },{up:function(q,k){ p.y=-2.1*(1-K.E(k/.85))+.1; p.f.g.visible=true; var a=new THREE.Vector3(c.A.x-1.4,1.05,c.A.z+14.4), b=new THREE.Vector3(p.x-.1,p.y+1.2,p.z+.3), d=b.clone().sub(a), l=d.length(); B.r.position.copy(a).addScaledVector(d,.5); B.r.scale.y=l; B.r.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); }}),
    sh(4.4,F(p,{d:2.0}),['다니엘','하나님이 천사를 보내어 사자들의 입을 봉하셨으므로, 저를 상하게 하지 못했습니다.'],function(){ B.r.visible=false; p.y=0; c.put(p,1.0,17.2,0); c.act(p,'talk'); K.acts(B.g,null); }),
    sh(5.2,[4.6,1.9,20.8,.4,1.2,17,3.6,1.8,20.2,.4,1.2,17],['다리오 왕','다니엘의 하나님은 살아 계시는 하나님이시요, 영원히 변하지 않으시는 분이로다!'],function(){ c.act(p,null); c.put(B.k,2.1,17.0,0); c.act(B.k,'raise'); B.m=K.many(c,[[-1.4,18.6],[-2.2,17.4],[-.4,15.6],[3.2,18.4]],function(i){ return i%2?K.woman(i):K.man(i); }); B.m.forEach(function(a){ turn(a,B.k); a.act='bow'; }); K.chord(K.WARM,.24); },{fo:.7})
  ],end:function(){ p.y=0; c.act(p,null); }}; };
})();

/* ===== 다윗 ===== */
if(CINE&&RW&&VL&&IS_DAVID) (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function sol(i){ return K.guard(i,{tunic:[0x8a6a4a,0x6f7f55,0x7a5a3e][i%3],cover:0x5c3a2a}); }
  function phil(i){ return K.guard(i,{name:'블레셋 병사 '+i,tunic:0x7a2f2a,cover:0x3a2a22,sash:0xc9973c}); }
  function bro(i){ return K.man(i,{name:'형 '+i,tunic:[0x7a5a3e,0x6f7f55,0x9a8a6a,0x54657a][i%4]}); }
  function inHall(c){ c.to('hall'); }

  K.intro('i_david',['다윗 · 제1부','목동 다윗'],[['','유다 땅 베들레헴. 이새의 여덟 아들 가운데 막내 다윗은 들에서 양을 쳤다.'],['','"여호와는 나의 목자시니, 내게 부족함이 없으리로다."']],[[30,15,42,0,2,0,24,11,36,0,2,0],[2.6,1.6,16.2,0,1.35,13,2.0,1.55,15.6,0,1.38,13]]);
  /* 삼상 17:34-35 사자에게서 어린 양을 건지다 */
  S.d_lion=function(c){ var p=c.ps, B=c.bag, x=P.x, z=P.z; return {shots:[
    sh(4.6,F(p,{d:2.3,h:1.35}),['다윗','괜찮아, 이제 무섭지 않아. 여호와께서 우리를 지켜 주셨단다.'],function(){ c.act(p,'held'); B.l=c.prop(new THREE.Group()); if(MODELS.sheep){ var o={g:B.l,x:p.x,z:p.z,sp:0}; attachModel(o,'sheep',.40,function(){ return 'Idle'; }); c.undo.push(function(){ var i=modelRigs.indexOf(o); if(i>=0) modelRigs.splice(i,1); }); } c.run.push(function(){ B.l.position.set(p.x+Math.sin(p.face)*.36,groundY(p.x,p.z)+.92,p.z+Math.cos(p.face)*.36); B.l.rotation.y=p.face+PI/2; }); c.act(p,'hug'); K.chord(K.WARM,.2); },{fo:.4})
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 16:6-13 기름 부음 */
  S.anoint=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[2.9,1.9,2.7,-.4,1.15,-.6,2.4,1.8,2.2,-.4,1.15,-.6],['여호와의 말씀','사람은 외모를 보거니와, 나 여호와는 중심을 보느니라.'],function(){ c.to('house'); c.clear(0,0,5); B.s=K.cast(c,'samuel',-.5,-1.3,0); B.b=[0,1,2,3].map(function(i){ return c.add(bro(i),[-2.5,-2.3,2.2,2.5][i],[-.6,.6,-1.1,.1][i],[1.2,1.5,-1.3,-1.6][i]); }); B.j=c.add({name:'아버지 이새',tunic:0x7a5a3e,sash:0x3a2a1a,hair:0xc9c2b6,beard:true,mantle:0x4f3f58,carry:''},1.2,-1.9,-.8); c.put(p,-.3,1.8,PI); c.go(p,[[-.4,-.25]],.9,PI); }),
    sh(5.4,[1.9,1.5,.9,-.45,1.05,-.7,1.5,1.4,.6,-.45,1.1,-.7],['사무엘','여호와께서 너를 택하셨다.'],function(){ c.put(p,-.45,-.35,PI); c.act(p,'kneel'); c.put(B.s,-.45,-1.05,0); c.act(B.s,'pour'); var h=c.prop(K.me(new THREE.ConeGeometry(.06,.34,12),K.M(0xd8c08a,{roughness:.4}))); K.inHand(c,B.s,h,'Right',0,.02,0); h.rotation.z=2.2; var o=B.o=c.prop(K.me(new THREE.CylinderGeometry(.010,.016,.5,7),new THREE.MeshStandardMaterial({color:0xffc83a,emissive:0x6a4200,roughness:.1,transparent:true,opacity:.9}))); c.run.push(function(){ o.position.set(p.x,1.45,p.z-.12); }); B.g=K.glow(c,-.45,1.5,-.4,3.6,0xffe09a,.0); K.chord([0,4,7,12,16,19],.26); },{up:function(q,k){ B.g.material.opacity=.42*K.E(k/.5); }}),
    sh(3.6,F(p,{d:1.5,h:1.45,l:1.0}),['','이날 이후로 여호와의 영이 다윗에게 크게 임했다.'],function(){ c.put(p,-.45,-.35,PI*.9); c.act(p,'kneel'); B.o.visible=false; B.g.material.opacity=.3; c.act(B.s,null); c.put(B.s,-1.7,-.5,1.5); },{fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 16:23 수금으로 왕을 위로하다 */
  S.d_saul=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2.6,1.7,.6,0,1.2,-2.4,2.0,1.6,.1,0,1.2,-2.4],['','다윗이 수금을 타면 왕의 마음이 상쾌하여 낫고, 악한 영이 떠나갔다.'],function(){ B.s=K.cast(c,'saul',0,-3.2,0); c.act(B.s,'cover'); c.put(p,-.9,-1.5,PI-.4); c.act(p,'sitg'); K.chord([0,7,12,16,12,7,4,0],.26); },{up:function(q,k){ if(k>.6) c.act(B.s,null); }}),
    sh(3.8,F(function(){ return B.s; },{d:1.9}),['사울 왕','마음이 놓이는구나. 내 곁에 있어 다오, 다윗.'],function(){ c.act(p,null); c.act(B.s,'talk'); turn(B.s,p); })
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 17:4-11 골리앗이 소리치다 */
  function lines(c,n){ var B=c.bag; B.is=[]; B.ph=[]; for(var i=0;i<(n||7);i++){ B.is.push(c.add(sol(i),-7+i*2.3,-13.4-(i%2)*1.1,0)); B.ph.push(c.add(phil(i),-7+i*2.3,21.5+(i%2)*1.2,PI)); } }
  S.taunt=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,[20,10,-22,0,1,8,16,8,-19,0,1,8],['','이스라엘과 블레셋 군대가 엘라 골짜기를 사이에 두고 마주 섰다.'],function(){ lines(c); B.g=K.giant(c,0,15,PI); K.chord(K.SAD,.18); },{title:['다윗과 골리앗','엘라 골짜기'],fi:.8,fov:50}),
    sh(5.0,[1.9,.7,9.6,-.1,2.5,14.6,1.5,.6,9.9,-.1,2.6,14.6],['골리앗','너희 가운데 한 사람을 뽑아 내게로 보내라! 나와 싸우게 하라!'],function(){ c.act(B.g,'raise'); shake(.1,.5); sfx('roar'); }),
    sh(4.0,[-3.4,1.6,-9.8,.4,1.2,-13.6,-2.6,1.55,-10.2,.4,1.2,-13.6],['','사십 일 동안 아침저녁으로 외쳤으나, 모두 두려워 떨 뿐이었다.'],function(){ B.is.forEach(function(a,i){ if(i%2) c.act(a,'cover'); else { a.back=true; a.way=[[a.x,a.z-1.2]]; a.v=.6; } }); })
  ],end:function(){}}; };
  /* 삼상 17:38-39 사울의 갑옷 */
  S.armour=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[7.6,1.6,-14.2,5.3,1.2,-16.6,7.0,1.55,-14.5,5.3,1.2,-16.6],['사울 왕','내 갑옷과 놋 투구, 칼을 차고 가거라.'],function(){ B.s=K.cast(c,'saul2',5.5,-17.5,0); c.clear(5.4,-16.5,2.4); c.put(p,5.2,-16.1,PI); turn(p,B.s); turn(B.s,p); c.act(B.s,'give'); var m=K.M(0xb08a3a,{metalness:.7,roughness:.35}), h=c.prop(new THREE.Group()); var d=K.me(new THREE.SphereGeometry(.17,20,12,0,6.3,0,1.7),m,0,0,0,h); K.me(new THREE.ConeGeometry(.03,.14,8),m,0,.22,0,h); B.h=h; var q=c.prop(K.me(new THREE.CylinderGeometry(.215,.185,.40,22,3,true),K.M(0xa8894a,{metalness:.25,roughness:.45,side:THREE.DoubleSide}))); q.scale.z=.72; B.q=q; c.run.push(function(){ if(!B.on) return; var W=window.__david&&window.__david.W, n=W&&W.B.Head; h.position.set(p.x,groundY(p.x,p.z)+1.66,p.z); if(n){ n.getWorldPosition(h.position); h.position.y+=.075; } q.position.set(p.x,groundY(p.x,p.z)+1.17,p.z); q.rotation.y=p.face; }); h.position.y=q.position.y=-20; },{up:function(q,k){ if(k>.55){ B.on=1; c.act(p,'held'); } }}),
    sh(4.6,F(p,{d:2.1}),['다윗','익숙하지 않아 입고 갈 수 없습니다. 저는 만군의 여호와의 이름으로 나아가겠습니다.'],function(){ p.face=p.ft=.5; },{up:function(q,k){ if(k>.45&&B.on){ B.on=0; B.h.position.set(p.x+.7,.12,p.z+.3); B.q.position.set(p.x+.8,.2,p.z-.3); B.q.rotation.x=1.5; sfx('hit'); c.act(p,'talk'); } }})
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 17:40-47 물매를 들고 나아가다 */
  S.faceoff=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[-3.4,1.0,-1.4,.3,2.0,10,-2.8,.9,-.8,.3,2.1,10],['골리앗','네가 나를 개로 여기고 막대기를 가지고 나왔느냐!'],function(){ lines(c); B.g=K.giant(c,.6,11.6,PI); c.act(B.g,'point'); c.put(p,-.4,1.0,0); }),
    sh(5.0,F(p,{d:2.0,h:1.25,s:.7}),['다윗','너는 칼과 창으로 나오거니와, 나는 만군의 여호와의 이름으로 네게 나아가노라!'],function(){ c.act(B.g,null); c.act(p,'talk'); K.chord(K.WARM,.22); })
  ],end:function(){ c.act(p,null); c.put(p,0,-1.5,0); p.keep=1; }}; };
  /* 삼상 17:48-52 골리앗이 쓰러지다 */
  S.d_goliath=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(2.6,F(p,{d:2.5,h:1.2,s:.8}),null,function(){ lines(c); B.g=K.giant(c,0,11,PI); c.put(p,0,0,0); c.act(p,'sling'); }),
    sh(1.7,[1.5,1.7,-3.1,-.1,1.75,10,1.3,1.7,-2.7,-.1,1.9,10],null,function(){ c.act(p,'throw'); B.s=c.prop(K.me(new THREE.DodecahedronGeometry(.075,1),K.M(0xd9d4c8))); },{up:function(q,k){ var u=Math.min(1,k*1.5); B.s.position.set(c.A.x+K.lerp(-.2,0,u),K.lerp(1.6,3.05,u)+Math.sin(u*PI)*.35,c.A.z+K.lerp(.5,10.8,u)); if(u>=1&&!B.h){ B.h=1; B.s.visible=false; sfx('hit'); shake(.14,.3); burst(c.A.x,3.05,c.A.z+10.7,0xe8dcc0,12,3); } }}),
    sh(3.4,[5.6,1.3,6.4,0,1.7,10.4,5.0,1.0,5.8,0,.8,9.4],['','돌이 이마에 박히니, 거인이 땅에 엎드러졌다.'],function(){ B.s.visible=false; c.act(B.g,'held'); },{fov:46,up:function(q,k){ var u=K.E((k-.18)/.42); u*=u; B.g.f.g.rotation.order='YXZ'; B.g.f.g.rotation.x=PI/2*u; B.g.y=.30*u; if(u>.97&&!B.d){ B.d=1; sfx('roar'); shake(.3,.6); for(var i=0;i<4;i++) burst(c.A.x+(i-1.5)*.8,.2,c.A.z+8+i*.6,0xcbb48c,14,3.4); } }}),
    sh(4.4,[-6.4,2.0,-1.6,0,1.1,-9.5,-5.2,1.8,-.6,0,1.2,-7.0],['이스라엘 군대','여호와께서 우리에게 승리를 주셨다!'],function(){ c.act(p,null); K.acts(B.is,'cheer'); B.is.forEach(function(a,i){ c.go(a,[[a.x-c.A.x,-6+(i%2)]],2.6); }); B.ph.forEach(function(a){ c.go(a,[[a.x-c.A.x,40]],4.4); }); }),
    sh(4.8,[2.4,1.25,3.8,0,1.4,.2,1.9,1.15,3.4,0,1.45,.2],['다윗','여호와의 구원하심이 칼과 창에 있지 아니하다. 전쟁은 여호와께 속한 것이다!'],function(){ B.is.forEach(function(a,i){ c.put(a,[-3.4,-2.2,-1.2,1.2,2.3,3.5,.2][i],[-3,-3.8,-4.4,-4.5,-3.7,-3,-5.2][i],0); a.act='cheer'; }); c.put(p,0,.2,0); c.act(p,'cheer'); K.chord([0,4,7,12,16,19],.26); },{fo:.7})
  ],end:function(){ c.act(p,null); }}; };

  /* 다윗 이야기 진행과 잇기 */
  var _da=doAnoint; doAnoint=function(){ CINE.play('anoint',null,function(){ NPCID.samuel.g.visible=false; showBanner('기름 부음'); completeQuest('samuel'); }); };
  if(DEVMODE&&window.__dev) window.__dev.dav={act:function(id){ qs[id]='active'; if(id==='saul'||id==='goliath') setupStory(id); },anoint:function(){ doAnoint(); },done:function(id){ completeQuest(id); },g:function(){ return qrt.goliath; },kill:function(){ killEnemy(gol); },stone:function(i){ takeStone(i); },qs:function(){ return JSON.stringify(qs)+where; }};
  CINE.dv=function(){ var g=qrt.goliath; if(qs.goliath!=='active'||!g||where!=='valley') return; g.sc=g.sc||{}; var k=g.stage<=1?'taunt':g.stage===3?'armour':g.stage===4?'faceoff':null; if(!k||g.sc[k]) return; g.sc[k]=1; CINE.play(k,null,function(){ save(); }); };
})();
