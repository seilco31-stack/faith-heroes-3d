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

  K.intro('i_joshua0',['여호수아 · 1장','강하고 담대하라'],[['','여호와의 종 모세가 죽은 뒤, 여호와께서 모세를 섬기던 눈의 아들 여호수아에게 말씀하셨다.']],[[26,12,34,-2,0,6,20,9,30,-2,0,4],[2.4,1.6,17.2,0,1.35,14,1.8,1.55,16.6,0,1.38,14]]);
  S.commission=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,F(p,{d:2.3,h:1.2,s:.8}),['여호와의 말씀','강하고 담대하라. 두려워하지 말며 놀라지 말라. 네가 어디로 가든지 네 하나님 여호와가 너와 함께하리라.'],function(){ c.put(p,-6.9,9,-PI/2); c.act(p,'pray'); B.g=K.glow(c,-9.4,3.2,9,7,0xffe2a0,.35); K.chord(K.WARM,.2); }),
    sh(4.0,[-3.4,1.7,13.4,1.5,1.3,10,-3.9,1.7,12.4,1.5,1.3,9.4],['백성','당신이 우리에게 명령하신 것은 우리가 다 행하겠습니다. 오직 여호와께서 모세와 함께하신 것같이 당신과 함께하시기를 바랍니다.'],function(){ B.g.visible=false; c.clear(2,10,5); c.put(p,-1.4,10,PI/2); c.act(p,null); B.m=K.many(c,[[1.4,9.2],[1.7,10.4],[2.8,9.8],[2.6,8.4],[3.0,11.2],[3.9,10.2]],mob); B.m.forEach(function(a){ turn(a,p); a.act='cheer'; }); })
  ],end:function(){ c.act(p,null); }}; };
  /* 수 2장 라합이 정탐꾼을 숨기다 */
  function roofSet(c){ var g=new THREE.Group(), w=K.M(0xc9b48a), wd=K.M(0x6a4522), fx=K.M(0xb09a58), i; c.prop(g); g.position.set(c.A.x+30,groundY(c.A.x+30,c.A.z+4),c.A.z+4); K.me(new THREE.BoxGeometry(6,3.2,5),w,0,1.6,0,g); [[0,2.42,6,.16],[0,-2.42,6,.16]].forEach(function(q){ K.me(new THREE.BoxGeometry(q[2],.55,q[3]),w,q[0],3.45,q[1],g); }); [-2.92,2.92].forEach(function(x){ K.me(new THREE.BoxGeometry(.16,.55,5),w,x,3.45,0,g); });
    K.me(new THREE.BoxGeometry(1.0,1.15,.12),K.M(0x1a130c),1.2,1.9,2.47,g); [[1.2,2.52,1.25,.12],[1.2,1.28,1.25,.12]].forEach(function(q){ K.me(new THREE.BoxGeometry(q[2],q[3],.2),wd,q[0],q[1],2.52,g); }); [.6,1.8].forEach(function(x){ K.me(new THREE.BoxGeometry(.10,1.25,.2),wd,x,1.9,2.52,g); });
    var fl=[]; for(i=0;i<150;i++){ var s=K.me(new THREE.CylinderGeometry(.012,.018,1.9,4),fx,0,0,0,g); s.position.set(-1.4+Math.sin(i*2.4)*.8,3.32+(i%9)*.075,-1.0+Math.cos(i*2.4)*.42); s.rotation.set(Math.sin(i)*.10,Math.sin(i*1.7)*.3,PI/2); fl.push(s); }
    var cord=K.me(new THREE.CylinderGeometry(.028,.028,1.5,7),K.M(0xd01a14,{roughness:.6}),1.2,.60,2.66,g); cord.visible=false; return {g:g,fl:fl,cord:cord,y:3.2}; }
  S.rahab=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.4,[2.5,1.75,6.3,5.0,1.3,8.2,2.9,1.7,6.7,5.0,1.3,8.2],['여호수아','가서 그 땅과 여리고를 엿보라.'],function(){ var s=c.npc('spies'); c.clear(5,8,4); c.put(s,5.5,9.0,PI+.2); var t=c.add({name:'정탐꾼 둘째',tunic:0x8a6a4a,cover:0x4a5a3a,hair:0x1c1410,beard:true,carry:''},4.3,9.2,PI-.3); c.put(p,5.0,7.2,0); c.act(p,'point'); }),
    sh(4.4,[28.4,5.5,8.4,28.7,3.7,3.2,28.0,5.1,7.4,28.7,3.7,3.2],['','두 정탐꾼은 여리고에 들어가 기생 라합의 집에 묵었다. 여리고 왕이 사람을 보내 찾았으나, 라합은 이미 그들을 지붕에 벌여 놓은 삼대에 숨긴 뒤였다.'],function(){ c.to('jericho'); c.act(p,null); c.hour(21); c.clear(30,4,12); B.R=roofSet(c); B.l=c.prop(new THREE.PointLight(0xffb060,1.5,12,2)); B.l.position.set(c.A.x+30,5.0,c.A.z+4.6); B.s=[c.add(spy(0),28.2,3.5,0),c.add(spy(1),29.2,3.4,0)]; B.w=c.add(RAH,30.4,4.2,-1.4); B.s.concat(B.w).forEach(function(a){ a.y=3.2; }); c.act(B.w,'point'); K.acts(B.s,'kneel'); K.lamp(c,32.8,2.8,9.6,1.7,11); },{fi:.4,up:function(q,k){ if(k>.5) K.acts(B.s,'bow'); B.R.fl.forEach(function(m,i){ m.visible=k>.5||i%3===0; }); }}),
    sh(4.0,[33.4,1.6,10.4,30.7,1.3,8.3,32.8,1.6,10.9,30.7,1.3,8.3],null,function(){ B.w.y=0; c.put(B.w,30.6,7.1,0); c.act(B.w,'talk'); B.g=[c.add(K.guard(1),30.2,9.3,PI),c.add(K.guard(4),31.4,9.4,PI)]; B.g.forEach(function(a){ turn(a,B.w); }); c.act(B.g[0],'point'); }),
    sh(5.0,[33.6,2.5,11.8,31.2,1.9,6.6,33.0,1.6,11.2,31.2,1.3,6.6],['라합','여호와께서 이 땅을 당신들에게 주신 줄 압니다. 당신들의 하나님 여호와는 위로는 하늘에서도, 아래로는 땅에서도 하나님이십니다.'],function(){ B.g.forEach(function(a){ c.hide(a.f); }); B.w.y=1.05; c.put(B.w,31.2,6.0,0); c.act(B.w,'pull'); B.w.z=c.A.z+5.95; var r=B.r=c.prop(K.me(new THREE.CylinderGeometry(.022,.022,2.0,6),K.M(0x8a6a3a))); r.position.set(c.A.x+31.2,1.0,c.A.z+6.72); B.s[0].y=1.3; B.s[1].y=0; c.put(B.s[0],31.2,7.0,PI); c.act(B.s[0],'up'); c.put(B.s[1],29.4,8.0,2.2); c.act(B.s[1],'look'); },{up:function(q,k){ B.s[0].y=1.3*(1-K.E(k/.75)); if(k>.8) c.act(B.s[0],null); }}),
    sh(4.2,[32.6,1.5,8.6,31.2,1.0,6.6,32.2,1.5,8.2,31.2,1.1,6.6],['','라합은 창문에서 줄로 그들을 달아 내렸다. 정탐꾼들은 그 창문에 붉은 줄을 매어 두면 그 집 식구를 살려 주겠다고 약속하였다.'],function(){ B.r.visible=false; B.R.cord.visible=true; c.put(B.s[0],30.3,7.6,2.2); c.act(B.s[0],'point'); c.act(B.w,null); K.chord(K.WARM,.18); },{fo:.5})
  ],end:function(){ }}; };
  S.prepare=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2,1.68,4.6,0,1.3,1.7,1.7,1.66,4.1,0,1.32,1.7],['여호수아','진 가운데로 두루 다니며 백성에게 명령하라. 양식을 준비하라. 사흘 안에 너희가 이 요단을 건너 여호와께서 주시는 땅을 차지하러 들어갈 것이다.'],function(){ c.clear(0,5,6); c.put(p,0,1.6,0); c.act(p,'raise'); B.m=K.many(c,[[-1.6,4.8],[-.4,5.4],[1,5],[2.1,5.8],[-2.6,6.2],[.2,6.8],[1.6,7.2],[-1.2,7.4]],mob); B.m.forEach(function(a){ turn(a,p); }); },{up:function(q,k){ if(k>.6) K.acts(B.m,'cheer'); }}),
    sh(4.2,[-7,2.4,13,1,1,6,-5.8,2.2,12,1,1,6],['','사흘 뒤, 언약궤를 멘 제사장들이 백성 앞으로 나섰다.'],function(){ K.acts(B.m,null); c.act(p,null); B.m.forEach(function(a,i){ if(i%3===0) c.act(a,'work'); else c.go(a,[[a.x-c.A.x+(i%2?5:-5),a.z-c.A.z-1]],1.2); }); B.a=[K.beast(c,'camel',4.6,8,-1.9,1,{pack:1}),K.horse(c,-3.4,3.2,1.2)]; },{fi:.4,up:function(q,k){ c.hour(9+k*9); }})
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_joshua1',['여호수아 · 2장','요단 강을 건너다'],[['하나님의 음성','내가 오늘부터 너를 온 이스라엘 앞에서 크게 하여, 내가 모세와 함께 있었던 것같이 너와 함께 있는 것을 그들이 알게 하리라.'],['','언약궤를 앞세우고 서쪽 요단 강가로 가자. 백성이 그 뒤를 따른다.']],[[13,6,-1,-3,0,-18,9,5,-2,-5,0,-18],[5.6,1.9,-2.8,1.2,1.2,-7.4,4.9,1.8,-3.4,1.2,1.2,-7.4]]);
  /* 수 3:17 온 백성이 건너고, 4장 열두 돌 */
  S.stones=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.0,[7.5,4.0,-24.5,-1,.4,-16,5.6,3.4,-26.5,-1,.6,-19],['','제사장들은 요단 가운데 마른 땅에 굳게 서 있었고, 온 백성이 마른 땅으로 건너갔다.'],function(){ c.clear(0,-20,12); B.a=ark(c,3.4,-17,PI); c.put(p,-3.4,-28.4,.5); B.m=[]; for(var i=0;i<12;i++) B.m.push(c.add(mob(i),-3.4+(i%3)*1.6,-14.5+Math.floor(i/3)*2.1,PI)); K.march(c,B.m,0,-9,1.3); B.g=K.beast(c,'goat',-4.8,-15,PI); B.g.v=1.3; },{fov:50}),
    sh(5.2,[2.9,1.35,-26.2,-.3,.75,-29.4,2.2,1.25,-26.6,-.3,.8,-29.4],['','여호수아가 요단에서 가져온 열두 돌을 길갈에 세웠다.'],function(){ B.s=[]; for(var i=0;i<12;i++){ var l=i<6?0:i<10?1:2, n=[6,4,2][l], j=l?(l>1?i-10:i-6):i, a=j/n*6.283+l*.5, r=[.72,.48,.22][l], m=K.me(new THREE.DodecahedronGeometry(.30,1),K.M(0x9a8f7a,{flatShading:true}),c.A.x+Math.sin(a)*r,groundY(c.A.x,c.A.z-29.6)+.20+l*.38,c.A.z-29.8+Math.cos(a)*r); m.scale.set(1.15,.75,1); m.rotation.set(i,i*2,0); B.s.push(c.prop(m)); } c.put(p,1.3,-29.0,-1.6); B.k=c.add(K.kid(1),.2,-28.6,PI); c.act(B.k,'point'); B.m.forEach(function(a,i){ if(i<4) c.put(a,-2.4-(i%2)*.9,-29.4-i*.7,PI/2); else c.hide(a.f); }); }),
    sh(4.4,O(function(){ return B.k; }()||{x:0,z:0,f:p.f},p,{}),['여호수아','훗날 너희 자손이 이 돌들이 무슨 뜻이냐고 묻거든 알려 주어라. 이스라엘이 마른 땅을 밟고 이 요단을 건넜다고.'],function(){ this.cam=O(B.k,p,{d:1.2,h:1.45,l:1.4}); turn(p,B.k); turn(B.k,p); c.act(B.k,null); c.act(p,'talk'); K.chord(K.WARM,.2); })
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_joshua2',['여호수아 · 3장','여리고 성'],[['','여리고는 이스라엘 자손 때문에 굳게 닫혀서, 드나드는 사람이 없었다.'],['','여호수아가 여리고 가까이 이르렀을 때, 눈을 들어 보니 한 사람이 칼을 빼어 손에 들고 마주 서 있었다.']],[[24,9,30,0,2.4,0,18,7,29,0,2.4,0],[-2.4,1.7,33.4,0,1.4,24,-1.8,1.6,32.6,0,1.4,24]]);
  S.captain=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2.4,1.5,27.8,0,1.55,23.4,1.8,1.35,27.2,0,1.6,23.4],['여호와의 말씀','너희 군사는 모두 그 성을 하루에 한 번씩 돌되, 엿새 동안 그렇게 하라. 제사장 일곱은 양각 나팔을 들고 언약궤 앞에서 나아가라.'],function(){ c.clear(0,24.5,4); B.m=c.add({name:'군대 대장',tunic:0xf6f0e0,sash:0xe2b63a,mantle:0xe9d9a8,hair:0x2a1c12,beard:true,scale:1.08,carry:''},0,23.2,0); c.act(B.m,'give'); B.s=new THREE.Group(); c.prop(B.s); K.me(new THREE.BoxGeometry(.055,.86,.014),K.M(0xdfe6ee,{metalness:.85,roughness:.2}),0,.56,0,B.s); K.me(new THREE.BoxGeometry(.24,.04,.05),K.M(0xe2b63a,{metalness:.7,roughness:.3}),0,.12,0,B.s); K.me(new THREE.CylinderGeometry(.018,.018,.18,8),K.M(0x4a2a16),0,.02,0,B.s); K.inHand(c,B.m,B.s,'Right',0,0,.02); B.g=K.glow(c,0,1.5,22.9,5.5,0xffe6b0,.38); c.put(p,.2,26.6,PI); }),
    sh(4.2,[2.5,1.5,24.0,.1,.8,25.8,2.1,1.35,24.2,.1,.6,25.8],['여호와의 말씀','일곱째 날에는 성을 일곱 번 돌고 제사장들은 나팔을 불어라. 나팔 소리를 듣거든 백성은 다 큰 소리로 외쳐라. 그러면 성벽이 무너져 내릴 것이다.'],function(){ c.put(p,.2,25.8,PI); c.act(p,'kneel'); K.chord(K.WARM,.2); },{up:function(q,k){ if(k>.4) c.act(p,'bow'); }})
  ],end:function(){ c.act(p,null); }}; };
  /* 수 6:8-14 엿새 동안의 행진 */
  S.sixdays=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.4,[7,1.9,21.5,-1,1.6,13.5,5,1.7,20.8,-1,1.6,13.5],['여호수아','너희는 외치지 말며 음성을 내지 말라. 내가 외치라 하는 날까지 입에서 아무 말도 내지 말라.'],function(){ c.clear(0,12,14); B.t=[]; for(var i=0;i<7;i++){ var a=c.add({name:'제사장 '+i,tunic:0xf4efe2,sash:0x3f5f8a,cover:0xf4efe2,hair:0x8a8478,beard:true,carry:''},0,15,0); a.act='trump'; B.t.push(a); (function(a){ var h=new THREE.Group(), q=K.me(new THREE.TorusGeometry(.26,.035,8,18,1.9),K.M(0xb89a6a),0,0,0,h); q.rotation.set(0,0,.2); c.prop(h); c.run.push(function(){ var b=a.f.real&&a.f.real.W.B.Head; if(b){ b.getWorldPosition(h.position); h.position.x+=Math.sin(a.face)*.28; h.position.z+=Math.cos(a.face)*.28; h.position.y-=.16; h.rotation.y=a.face-PI/2; } }); })(a); }
        B.a=ark(c,0,15,0); B.g=[]; for(i=0;i<7;i++) B.g.push(c.add(K.guard(i,{tunic:[0x8a6a4a,0x6f7f55,0x7a5a3e][i%3],cover:0x5c3a2a}),0,15,0)); walkRing(c,[p].concat(B.t,[B.a],B.g),15.6,1.15,.62,.105,1); [0,1,2,3].forEach(function(i){}); },{fov:48}),
    sh(6.0,[15,13,25,0,1,2,20,12,18,0,1,0],['','그들이 성을 한 번 돌고 진으로 돌아와 잤다. 다음 날도, 그다음 날도 그렇게 엿새 동안 하였다.'],function(){},{fov:52,fo:.6,up:function(q,k){ c.hour(6+((k*3)%1)*13); }})
  ],end:function(){}}; };
  /* 수 6:22-25 라합의 가족이 구원받다 */
  S.rescue=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.0,[33.4,1.8,12.6,30.9,1.3,8.0,32.4,1.7,12.0,30.9,1.3,8.4],['','그러나 붉은 줄이 매인 창문, 라합의 집에 모인 사람들은 모두 무사하였다.'],function(){ c.clear(30,4,12); B.R=roofSet(c); B.R.cord.visible=true; B.f=[c.add(RAH,30.9,7.2,0),c.add({name:'라합의 아버지',tunic:0x7a5a3e,hair:0xd9d2c6,beard:true,carry:''},30.0,7.0,0),c.add(K.woman(3),31.9,7.0,0),c.add(K.kid(2),31.4,7.6,0)]; B.f.forEach(function(a){ c.go(a,[[a.x-c.A.x-.2,a.z-c.A.z+2.2]],.8); }); B.s=[c.add(spy(0),29.2,9.6,0),c.add(spy(1),32.9,9.6,0)]; B.s.forEach(function(a){ turn(a,B.f[0]); a.act='give'; }); }),
    sh(4.6,[33.2,1.6,11.2,30.7,1.25,10.4,32.8,1.55,11.0,30.7,1.25,10.4],['여호수아','그 땅을 정탐한 두 사람아, 그 여인의 집에 들어가 맹세한 대로 그 여인과 그에게 속한 모든 사람을 이끌어 내어라.'],function(){ c.put(p,30.4,11.6,PI); B.f.forEach(function(a,i){ c.put(a,[30.8,29.9,31.7,31.2][i],[9.9,9.6,9.5,10.0][i],0); }); turn(p,B.f[0]); turn(B.f[0],p); c.act(p,'talk'); K.chord(K.WARM,.2); }),
    sh(4.8,F(p,{d:2.4,h:1.3}),['여호수아','너희가 섬길 자를 오늘 택하라. 오직 나와 내 집은 여호와를 섬기겠노라.'],function(){ c.put(p,2,22,.3); c.act(p,'raise'); c.clear(2,23,3); },{fo:.6})
  ],end:function(){ c.act(p,null); }}; };
})();

/* ===== 엘리야 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='elijah') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function mob(i){ return i%3===1?K.woman(i):K.man(i); }
  function BAAL(i){ return {name:'바알 선지자 '+i,tunic:[0x7a1f2a,0x6a2a3a,0x8a3b24][i%3],hair:0x1c1410,beard:true,mantle:i%2?0x3a2a1a:0,carry:''}; }
  function drip(c,j,x,y,z){ var m=c.prop(K.me(new THREE.CylinderGeometry(.025,.05,1,8),new THREE.MeshStandardMaterial({color:0x9fc4d8,transparent:true,opacity:.7,roughness:.1}))); m.position.set(c.A.x+x,y-.5,c.A.z+z); return m; }

  K.intro('i_elijah0',['엘리야 · 1장','그릿 시냇가'],[['','아합은 이스라엘의 왕이 되어 바알을 섬기고, 그를 위해 제단을 쌓았다. 그는 이전의 모든 왕보다 여호와 보시기에 더 악을 행하였다.'],['','그때 길르앗에 사는 디셉 사람 엘리야가 왕 앞에 나아왔다.']],[[20,10,28,-2,1,2,14,8,26,-2,1,2],[-2.2,1.6,14.6,1.6,1.35,11.4,-1.7,1.55,14.2,1.6,1.35,11.4]]);
  S.drought=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,F(p,{d:2.2,h:1.25}),['엘리야','내가 섬기는 이스라엘의 하나님 여호와께서 살아 계심을 두고 맹세합니다. 내 말이 없으면 앞으로 몇 해 동안 비도 이슬도 내리지 않을 것입니다.'],function(){ B.a=K.cast(c,'ahab',2,11,0); c.put(p,1.4,13,PI); turn(p,B.a); turn(B.a,p); c.act(p,'raise'); }),
    sh(3.0,F(function(){ return B.a; },{d:1.9}),null,function(){ c.act(B.a,'point'); }),
    sh(4.6,[-6,2.6,9,-1,1,1,-7,2.3,3,-1,1,-3],['여호와의 말씀','너는 여기서 떠나 동쪽으로 가서 요단 앞 그릿 시냇가에 숨으라. 그 시냇물을 마시라. 내가 까마귀들에게 명령하여 거기서 너를 먹이게 하였다.'],function(){ c.act(p,null); c.hide(B.a.f); c.put(p,-1.2,8,PI); c.go(p,[[-1.2,-2.4]],1.9); c.tint('rgba(190,120,40,.20)',1); },{fov:48,fo:.4})
  ],end:function(){}}; };
  /* 왕상 17:4-6 까마귀가 떡을 가져오다 */
  S.ravens=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.4,[2.0,1.0,-5.4,0,.7,-3.6,1.6,.9,-5.2,0,.7,-3.6],['','엘리야는 여호와의 말씀대로 요단 앞 그릿 시냇가에 가서 머물렀다.'],function(){ c.put(p,0,-3.7,PI); c.act(p,'kneel'); c.hour(7); }),
    sh(6.0,[3.0,1.5,-.4,-.2,1.3,-5.4,2.4,1.3,-1.0,-.1,.9,-4.8],['','까마귀들이 아침에도 떡과 고기를, 저녁에도 떡과 고기를 날라 왔고, 엘리야는 시냇물을 마셨다.'],function(){ c.put(p,-.9,-3.3,2.2); c.act(p,'look'); [[[-9,8,-18],[-3,3.4,-8],[-.30,.03,-3.05]],[[8,9,-20],[4,3.6,-9],[-1.55,.03,-4.05]],[[-2,10,-22],[-1,4,-9],[-1.95,.03,-3.45]]].forEach(function(q,i){ K.raven(c,q,.2+i*.6); }); },{up:function(q,k){ if(k>.62) c.act(p,'sitg'); }})
  ],end:function(){ c.act(p,null); }}; };
  S.dry=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[2.8,1.7,.6,-.2,.6,-3.6,2.3,1.5,.2,-.2,.6,-3.8],['','얼마 후, 땅에 비가 내리지 않으므로 시내가 말랐다.'],function(){ c.fx(); c.put(p,0,-2.2,PI); c.act(p,'slump'); c.tint('rgba(190,120,40,.24)',1); K.chord(K.SAD,.16); }),
    sh(4.2,function(q,k){ var x=p.x-c.A.x, z=p.z-c.A.z; return [x+3.6,1.9,z+3.6-k*.4,x,1.25,z]; },['여호와의 말씀','일어나 시돈에 속한 사르밧으로 가서 거기 머물라. 내가 그곳 과부에게 명령하여 너를 먹이게 하였다.'],function(){ c.act(p,null); c.clear(9,1,8); c.put(p,6,-1,1); c.go(p,[[14,4]],1.5); },{fo:.5})
  ],end:function(){}}; };
  /* 왕상 17:8-16 과부의 가루 통 */
  S.widow=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,D(p,c.npc('widow')||p,{d:2.4,side:-1}),['엘리야','두려워하지 마시오. 먼저 그것으로 나를 위해 작은 떡 하나를 만들어 오고, 그 후에 당신과 아들을 위해 만드시오.'],function(){ var w=B.w=K.cast(c,'widow',21,9,-1.5); this.cam=D(p,w,{d:2.5,side:1}); c.put(p,19.6,9,PI/2); turn(p,w); turn(w,p); c.act(p,'talk'); }),
    sh(4.6,[20.6,1.25,10.6,22.1,.6,8.7,20.9,1.15,10.3,22.1,.6,8.7],['엘리야','이스라엘의 하나님 여호와께서 이렇게 말씀하십니다. 여호와가 비를 땅에 내리는 날까지 그 통의 가루가 떨어지지 않고 그 병의 기름이 없어지지 않을 것이다.'],function(){ c.act(p,null); c.put(B.w,22.0,9.3,PI); c.act(B.w,'work'); K.jar(c,22.0,0,8.5,1.15); K.jar(c,22.5,0,8.6,.6,0x8a5a3a); })
  ],end:function(){}}; };
  S.flour=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.8,[21.0,1.65,9.5,22.0,.62,8.5,21.3,1.4,9.2,22.0,.6,8.5],null,function(){ c.put(p,20.0,8.8,PI/2); B.w=K.cast(c,'widow',22.7,9.2,-2.2); c.act(B.w,'give'); B.j=K.jar(c,22.0,0,8.5,1.15); var f=c.prop(K.me(new THREE.SphereGeometry(.13,18,10,0,6.3,0,1.6),K.M(0xf6efdc),c.A.x+22,.50,c.A.z+8.5)); f.scale.y=.5; B.f=f; K.glow(c,22,.7,8.5,1.6,0xffe6a0,.3); },{up:function(q,k){ B.f.position.y=.47+.07*Math.sin(k*14); }}),
    sh(5.2,[19.4,1.3,12.6,21.4,.62,10.4,19.8,1.25,12.2,21.4,.65,10.4],['','과부가 가서 엘리야의 말대로 하였다. 여인과 엘리야와 그 집 식구가 여러 날 먹었으나, 통의 가루가 떨어지지 않고 병의 기름이 없어지지 않았다.'],function(){ c.clear(21,11,3); c.put(p,20.8,9.9,1.0); B.k=c.add(K.kid(2),21.6,9.6,.1); c.put(B.w,22.5,10.1,-.9); c.act(p,'eat'); c.act(B.k,'eat'); c.act(B.w,'eat'); K.loaf(c,21.5,.08,10.6); K.loaf(c,21.75,.08,10.75); K.loaf(c,21.6,.17,10.68); K.chord(K.WARM,.2); },{fo:.5})
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_elijah1',['엘리야 · 2장','갈멜 산의 불'],[['','여러 날이 지나 삼 년째 되던 해, 여호와의 말씀이 엘리야에게 임하였다.'],['','갈멜산 꼭대기. 온 이스라엘 백성과 바알의 선지자 사백오십 명이 모였다.']],[[22,10,28,-2,1,2,16,8,26,-2,1,0],[-7,2.0,21.5,0,1.2,16,-5.6,1.9,20.8,0,1.2,16]]);
  S.howlong=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,F(p,{d:2.3,h:1.3}),['엘리야','너희가 어느 때까지 둘 사이에서 머뭇머뭇하려느냐? 여호와가 하나님이면 그를 따르고, 바알이 하나님이면 그를 따르라.'],function(){ c.put(p,0,11.2,0); c.act(p,'raise'); }),
    sh(4.0,[-3.6,1.7,12.4,.5,1.3,17,-2.8,1.65,12.8,.5,1.3,17],['엘리야','너희는 너희 신의 이름을 부르라. 나는 여호와의 이름을 부르겠다. 불로 응답하는 신, 그가 하나님이다.'],function(){ c.act(p,null); B.m=[]; var a; while(B.m.length<8&&(a=c.near(0,17,11))) B.m.push(a); B.m.forEach(function(a,i){ c.look(a,0,11); c.act(a,i%3===0?'cover':null); }); })
  ],end:function(){}}; };
  /* 왕상 18:26-29 바알의 선지자들 */
  S.baal=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[-8.4,2.0,1.4,-14,1.1,-4,-9.0,1.9,.4,-14,1.1,-4],['','바알의 선지자들이 아침부터 낮까지 바알의 이름을 부르며 제단 주위에서 뛰놀았다.'],function(){ c.clear(-14,-4,7); c.put(p,-9.6,1.4,-2.4); B.b=[]; for(var i=0;i<9;i++){ var a=c.add(BAAL(i),-14,-4,0); a.act=i%2?'dance':'cheer'; B.b.push(a); } c.run.push(function(dt){ if(B.st) return; B.b.forEach(function(a,i){ a.q=(a.q==null?i/9*6.283:a.q)+dt*.32; a.x=c.A.x-14+Math.sin(a.q)*2.9; a.z=c.A.z-4+Math.cos(a.q)*2.5; a.face=a.ft=a.q+PI; }); }); },{up:function(q,k){ c.hour(9+k*3); }}),
    sh(3.6,O(p,{x:c.A.x-13,z:c.A.z-3,f:p.f},{d:1.0}),['엘리야','더 큰 소리로 불러 보아라! 그는 신이니 깊은 생각에 잠겼는지, 잠깐 나갔는지, 길을 떠났는지, 아니면 잠이 들어서 깨워야 할지도 모르지 않느냐?'],function(){ this.cam=[-11.0,1.6,-.4,-9.6,1.4,1.4]; c.act(p,'talk'); c.look(p,-13,-3); }),
    sh(4.8,[-9.6,1.7,.4,-14,.6,-4,-10.4,2.4,1.2,-14,.4,-4],['','저녁 제사를 드릴 때가 되도록 아무 소리도 없고, 응답하는 이도, 돌아보는 이도 없었다.'],function(){ B.st=1; c.act(p,null); B.b.forEach(function(a,i){ a.act=['kneel','lie','slump','bow'][i%4]; if(a.act==='lie') a.y=0; }); K.chord(K.SAD,.16); },{up:function(q,k){ c.hour(15+k*1.5); },fo:.4})
  ],end:function(){}}; };
  /* 왕상 18:33-35 물을 붓다 */
  S.water=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.2,[4.6,1.9,-3.6,0,1.1,-8,3.6,1.7,-3.9,0,1.1,-8],['엘리야','물 네 통을 채워다가 번제물과 나무 위에 부으라.'],function(){ c.put(p,-2.6,-4.6,2.6); c.act(p,'point'); B.m=[c.add(K.man(1),-1.75,-7.6,PI/2),c.add(K.man(4),1.75,-7.6,-PI/2),c.add(K.man(2),0,-6.4,PI)]; B.m.forEach(function(a,i){ a.act='pour'; var j=K.jar(c,0,1.7,-8,.8); j.rotation.order='YXZ'; c.run.push(function(){ var h=a.f.real&&a.f.real.W.B.RightHandMiddle1; if(h){ h.getWorldPosition(j.position); j.position.y+=.05; j.rotation.y=a.face; j.rotation.x=1.85; } }); var d=drip(c,j,0,1.4,0); c.run.push(function(dt,t){ d.position.set(j.position.x+Math.sin(a.face)*.40,j.position.y-.36,j.position.z+Math.cos(a.face)*.40); d.scale.set(1+Math.sin(t*20+i)*.2,.8,1); }); }); sfx('water'); }),
    sh(4.0,[2.8,.75,-4.8,0,.3,-7.2,2.0,.65,-5.0,0,.3,-7.2],['','물이 제단 둘레로 흘러 넘치고, 도랑에도 물이 가득 찼다.'],function(){ var r=c.prop(new THREE.Mesh(new THREE.RingGeometry(1.9,2.5,40),RW.waterM(0x3f7f98,.9))); r.rotation.x=-PI/2; r.scale.set(1,.82,1); r.position.set(c.A.x,groundY(c.A.x,c.A.z-6)+.06,c.A.z-8); sfx('water'); })
  ],end:function(){}}; };

  K.intro('i_elijah2',['엘리야 · 3장','손바닥만 한 구름'],[['엘리야','왕이여, 올라가서 먹고 마시십시오. 큰 비 소리가 들립니다.']],[[16,6,2,0,4,-24,12,5,-2,0,4,-24],[2.4,1.5,-15.2,0,1.6,-20,1.8,1.45,-15.8,0,2.2,-20]]);
  S.seven=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.8,[2.0,1.1,-19.0,0,.6,-21,1.6,1.0,-19.3,0,.6,-21],null,function(){ c.put(p,0,-21,PI); c.act(p,'bow'); B.s=K.cast(c,'servant',-4,-19,0); }),
    sh(6.4,[-1.4,1.7,-17.0,-5.6,1.2,-20,-2.0,1.65,-17.0,-5.6,1.2,-20],null,function(){ c.put(B.s,-3.4,-19.4,-PI/2); B.w=0; },{up:function(q,k){ var n=Math.floor(k*4); if(n!==B.w||!B.i){ B.w=n; B.i=1; c.act(B.s,null); if(n%2){ c.go(B.s,[[-3.4,-19.4]],3.4); } else c.go(B.s,[[-9.4,-20]],3.4,-PI/2); } if(!B.s.way.length) c.act(B.s,n%2?null:'shade'); c.hour(15+k*2.4); },fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  S.cloud=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.0,O(c.npc('servant')||p,p,{}),['엘리야','아합에게 가서, 비에 막히지 않도록 마차를 갖추고 내려가라고 하라.'],function(){ B.s=K.cast(c,'servant',-5,-19,1.2); c.put(p,-3.0,-19.0,-PI/2); turn(p,B.s); turn(B.s,p); this.cam=O(p,B.s,{d:1.0}); c.act(B.s,'talk'); }),
    sh(6.0,[-13,9.5,-20,-60,8.4,-22,-13.5,9.5,-20,-60,12.5,-22],null,function(){ c.act(B.s,'point'); B.s.ft=-PI/2; p.ft=-PI/2; c.act(p,'look'); B.c=[]; for(var i=0;i<26;i++){ var a=i*2.4; B.c.push([K.cloud(c,-110,9,-24,2,i%3?0x5a6068:0x7a828c,.0),Math.cos(a)*Math.sqrt(i)*7,Math.abs(Math.sin(a))*Math.sqrt(i)*3.2,Math.random()]); } },{fov:50,up:function(q,k){ var g=K.E((k-.25)/.7); B.c.forEach(function(e,i){ var s=e[0]; s.position.x=c.A.x-110+g*22; s.position.z=c.A.z-24+e[1]*(.10+g*1.9); s.position.y=8+(e[2]*(.10+g*1.7))+g*9; var z=(i<5?5.5:.01)+g*(28+e[3]*14); s.scale.set(z,z*.6,1); s.material.opacity=.9; s.material.color.setHex(0x8b95a2).lerp(new THREE.Color(0x343a42),g); }); c.tint('rgba(20,28,40,'+(.42*g).toFixed(2)+')',1); }})
  ],end:function(){}}; };
  /* 왕상 18:45-46 큰비와 달리기 */
  S.storm=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.4,function(q,k){ var z=B.c?B.c.z:7.5; return [5.2-k*.8,1.7,z+5.6-k*1.2,1.2,1.15,z+1.0]; },['','조금 뒤 구름과 바람으로 하늘이 캄캄해지더니 큰 비가 내렸다. 아합은 병거를 타고 이스르엘로 갔다.'],function(){ c.clear(0,20,14); c.hour(17.2); c.tint('rgba(24,34,50,.30)',1); B.r=K.rain(c,1700); c.put(p,-.8,-6,0); c.go(p,[[-.8,24]],5.2); B.c=K.chariot(c,1.2,7.5,0,{name:'아합 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x1c1410,beard:true,mantle:0x3a2a5a,carry:''}); B.c.v=5.3; sfx('roar'); },{fov:48,up:function(q,k,t){ var n=Math.floor(t*8); if(n!==B.n){ B.n=n; burst(c.A.x+B.c.x,.2,c.A.z+B.c.z+1,0x8a94a0,6,2); burst(p.x,.1,p.z,0x8a94a0,4,1.6); } }}),
    sh(5.2,function(q,k){ var z=p.z-c.A.z; return [1.5,1.5,z+4.2-k*.4,-.5,1.25,z]; },['','여호와의 능력이 엘리야에게 임하였다. 엘리야가 허리를 동이고 달린다.'],function(){ c.put(p,-.8,10,0); c.go(p,[[-.8,44]],5.4); B.c.z=2.2; B.c.v=5.4; K.chord(K.WARM,.24); },{fov:46,fo:.8})
  ],end:function(){}}; };
})();

/* ===== 다니엘 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='daniel') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function pal(i){ return {name:['하나냐','미사엘','아사랴'][i],tunic:[0x7a8fa6,0x6f7f55,0xa6694a][i],hair:0x2a1c12,carry:'',vk:'boy',scale:.97}; }
  function off(i){ return {name:'총리 '+i,tunic:[0x5a4a6a,0x6a3a2a,0x3f4f5a][i%3],hair:0x1c1410,beard:true,mantle:[0x8a3b24,0x2f4a6a,0x7a5a2a][i%3],carry:''}; }
  function scroll(c,a){ var g=new THREE.Group(), m=K.M(0xe9dcb8,{side:THREE.DoubleSide}); c.prop(g); K.me(new THREE.PlaneGeometry(.30,.40),m,0,0,0,g); [-.2,.2].forEach(function(y){ var r=K.me(new THREE.CylinderGeometry(.022,.022,.36,8),K.M(0x8a5a2a),0,y,0,g); r.rotation.z=PI/2; }); for(var i=0;i<6;i++) K.me(new THREE.BoxGeometry(.2-(i%2)*.04,.012,.002),K.M(0x2a1c10),0,.12-i*.045,.004,g); K.inHand(c,a,g,'Right',0,.12,0); c.run.push(function(){ g.rotation.y=a.face+PI; }); return g; }

  S.i_daniel0=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.2,[9,6.5,30,0,3,-10,7,5,27,0,3,-12],['','유다 왕 여호야김 삼 년에 바벨론 왕 느부갓네살이 예루살렘을 에워쌌다.'],function(){ c.clear(0,14,9); c.put(p,-.6,22,PI); B.f=[0,1,2].map(function(i){ return c.add(pal(i),[.6,-.6,.6][i],[22,23.6,23.6][i],PI); }); B.g=[c.add(K.guard(0),-2.2,21.6,PI),c.add(K.guard(1),2.2,21.6,PI),c.add(K.guard(2),-2.1,25,PI),c.add(K.guard(3),2.1,25,PI)]; B.a=[p].concat(B.f); K.acts(B.a,'bound'); K.march(c,B.a.concat(B.g),0,-9,.95); },{title:['다니엘 · 1장','뜻을 정하다'],fi:1.1,fov:50}),
    sh(4.4,function(q,k){ var z=p.z-c.A.z; return [1.0,1.5,z-3.2+k*.3,-.2,1.35,z]; },['','왕은 이스라엘 왕족과 귀족 가운데 흠이 없고 지혜로운 소년들을 바벨론으로 데려오게 하였다. 그 가운데 유다 자손 다니엘과 하나냐, 미사엘, 아사랴가 있었다.'],function(){ K.chord(K.SAD,.18); },{fo:.5})
  ],end:function(){}}; };
  S.resolve=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.0,[3.4,1.55,3.6,1.2,.9,6.2,2.8,1.45,3.9,1.2,.95,6.2],['환관장','왕께서 정하신 음식이다. 잘 먹고 잘 배워야 한다.'],function(){ c.clear(1.4,6,5); B.a=K.cast(c,'ash',2.7,6.9,-2.2); var t=K.M(0x6a4522); c.prop(K.me(new THREE.BoxGeometry(1.7,.08,.8),t,c.A.x+1.2,.74,c.A.z+6)); [[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]].forEach(function(q){ c.prop(K.me(new THREE.CylinderGeometry(.04,.04,.72,7),t,c.A.x+1.2+q[0],.36,c.A.z+6+q[1])); }); K.loaf(c,.8,.83,5.9,1.3); K.loaf(c,1.05,.83,6.1,1.2); [0,1,2,3,4,5,6].forEach(function(i){ c.prop(K.me(new THREE.SphereGeometry(.05,10,8),K.M(0x5a1a4a,{roughness:.3}),c.A.x+1.45+Math.sin(i*2.4)*.07,.84+(i%3)*.05,c.A.z+6+Math.cos(i*2.4)*.07)); }); var m=c.prop(K.me(new THREE.SphereGeometry(.17,16,10),K.M(0x7a3a1c,{roughness:.4}),c.A.x+1.2,.86,c.A.z+5.8)); m.scale.set(1.4,.75,1); K.jar(c,1.75,.78,6.1,.55,0xe2b63a); c.put(p,1.0,7.2,PI); B.f=[0,1,2].map(function(i){ return c.add(pal(i),[.1,-.4,.4][i],[7.0,7.9,8.2][i],PI); }); c.act(B.a,'point'); }),
    sh(4.4,F(p,{d:1.9}),['','다니엘은 왕의 음식과 포도주로 자기를 더럽히지 않기로 뜻을 정하였다.'],function(){ c.act(B.a,null); turn(p,B.a); turn(B.a,p); c.act(p,'talk'); }),
    sh(3.0,F(function(){ return B.s||B.a; },{d:1.8}),['감독관','좋다. 너희 말대로 열흘 동안 채소와 물을 주마. 그 뒤에 얼굴빛을 보자.'],function(){ c.hide(B.a.f||B.a); B.s=c.add({name:'감독관',tunic:0x5f6e4a,hair:0x1c1410,beard:true,mantle:0x7a5a2a,carry:''},2.7,6.9,-2.2); turn(B.s,p); turn(p,B.s); c.act(p,null); c.act(B.s,'talk'); })
  ],end:function(){ c.act(p,null); }}; };
  S.tendays=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(6.0,[1.8,1.5,7.6,-1.4,.6,10.4,1.2,1.35,8.0,-1.4,.65,10.4],['','열흘이 지났다. 다니엘과 세 친구는 채소와 물만 먹었다.'],function(){ c.clear(-1.4,10.4,4); c.put(p,-.5,10.2,-1.5); var f=[0,1,2].map(function(i){ return c.add(pal(i),[-2.3,-1.7,-1.2][i],[10.1,11.2,9.4][i],0); }); f.concat(p).forEach(function(a){ c.look(a,-1.4,10.3); a.face=a.ft; a.act='eat'; }); [0,1,2,3,4,5,6,7,8].forEach(function(i){ var m=c.prop(K.me(new THREE.SphereGeometry(.08,9,7),K.M([0x5f9a3a,0xb8502a,0x86a83a][i%3]),c.A.x-1.4+Math.sin(i*2.4)*.2,.10+(i%3)*.05,c.A.z+10.35+Math.cos(i*2.4)*.2)); m.scale.set(1,.7,1.3); }); K.jar(c,-.95,0,10.8,.6); K.chord(K.WARM,.18); },{up:function(q,k){ c.hour(7+((k*2.99)%1)*13); },fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  S.wise=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(5.6,[2.6,1.7,-7.6,-.3,1.3,-11.2,2.0,1.65,-8.0,-.3,1.3,-11.2],['','삼 년이 지나 왕이 그들과 이야기해 보니, 온 나라의 지혜자들보다 열 배나 나았다.'],function(){ c.clear(0,-10,6); B.k=c.add({name:'느부갓네살 왕',tunic:0x2f4a7a,sash:0xe2b63a,hair:0x1c1410,beard:true,mantle:0x7a1f2a,carry:''},0,-12,0); addCrown(B.k.f.g); c.act(B.k,'give'); c.put(p,-.3,-9.9,PI); [0,1,2].forEach(function(i){ c.add(pal(i),[-1.1,-1.9,-2.7][i],[-9.9,-9.7,-9.4][i],PI-.15*(i+1)); }); c.add(K.guard(0),-2.6,-12.2,0); c.add(K.guard(1),2.6,-12.2,0); K.chord(K.WARM,.2); },{fo:.6})
  ],end:function(){}}; };

  K.intro('i_daniel1',['다니엘 · 2장','금지된 기도'],[['','메대 사람 다리오가 바벨론을 다스리게 되었다. 다니엘은 나이가 많았으나 여전히 왕궁에서 일하였다.'],['','총리들과 고관들이 다니엘을 고발할 틈을 찾았으나 아무 허물도 찾지 못하였다.']],[[-18,9,24,2,2,-8,-13,7,22,2,2,-10],[2.4,1.7,17.4,0,1.35,14,1.8,1.6,16.8,0,1.38,14]]);
  /* 단 6:4-9 음모와 조서 */
  S.plot=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[-4.6,1.6,4.2,-7,1.35,2,-5.0,1.55,3.8,-7,1.38,2],['총리들','다니엘의 하나님의 율법에서 고발할 근거를 찾지 못하면, 그를 고발할 길이 없겠소.'],function(){ c.clear(-7,2,4); B.o=[K.cast(c,'official',-7.5,2.3,1.6),c.add(off(1),-6.5,2.5,-2.4),c.add(off(2),-7.0,1.4,.1)]; B.o.forEach(function(a){ c.look(a,-7,2.1); a.face=a.ft; }); c.act(B.o[1],'talk'); }),
    sh(4.8,[2.5,1.7,-8.6,-.3,1.25,-11.4,2.0,1.65,-8.9,-.3,1.25,-11.4],['총리','다리오 왕이여, 만수무강하소서! 앞으로 삼십 일 동안 왕 외에 어떤 신이나 사람에게 무엇을 구하는 자는 사자 굴에 던져 넣으라는 금령을 세우소서.'],function(){ c.clear(0,-11,4); B.k=K.cast(c,'darius',0,-12,0); c.put(B.o[0],-.3,-10.7,PI); c.put(B.o[1],-1.3,-10.3,PI-.2); c.put(B.o[2],-2.1,-10.6,PI-.4); c.act(B.o[1],null); c.act(B.o[0],'give'); scroll(c,B.o[0]); }),
    sh(3.4,F(function(){ return B.k; },{d:1.8}),['','다리오 왕이 그 조서에 도장을 찍었다. 메대와 바사의 규례는 고칠 수 없다.'],function(){ c.act(B.k,'give'); c.act(B.o[0],'bow'); K.chord(K.SAD,.18); })
  ],end:function(){}}; };
  function win(c,t,h,who){ var p=c.ps; return sh(t,[1.95,1.15,-3.7,0,.62,-2.05,1.6,1.05,-3.6,0,.66,-2.08],who,function(){ c.hour(h); c.put(p,0,-2.2,PI); c.act(p,'kneel'); }); }
  S.pray1=function(c){ return {shots:[win(c,4.4,7,['','다니엘은 그 조서에 도장이 찍힌 것을 알고도 집으로 돌아갔다.'])],end:function(){ c.act(c.ps,null); }}; };
  S.pray2=function(c){ return {shots:[win(c,4.0,12.5,['','다니엘은 하루에 세 번씩 무릎을 꿇고 전에 하던 대로 그의 하나님께 기도하며 감사하였다.'])],end:function(){ c.act(c.ps,null); }}; };
  /* 단 6:11-17 붙잡혀 굴에 던져지다 */
  S.caught=function(c){ var p=c.ps, B=c.bag; return {shots:[
    win(c,3.4,18.6,null),
    sh(3.6,[-2.2,1.6,-2.6,.6,1.25,1.4,-1.9,1.55,-2.4,.5,1.25,1.2],['총리들','보았소! 다니엘이 그의 하나님 앞에서 기도하며 간구하고 있소!'],function(){ B.o=[c.add(off(0),.2,3.2,PI),c.add(off(1),1.1,3.4,PI),c.add(off(2),-.7,3.4,PI)]; B.o.forEach(function(a,i){ c.go(a,[[a.x-c.A.x,1.0+i*.25]],1.8); }); },{up:function(q,k){ if(k>.5) c.act(B.o[0],'point'); }}),
    sh(4.4,[2.8,1.7,-7.8,-.1,1.2,-10.8,2.2,1.6,-8.2,-.1,1.25,-10.8],['','그들이 왕에게 고발하자, 왕은 몹시 근심하여 다니엘을 구원하려고 해가 질 때까지 애썼다. 그러나 금령은 고칠 수 없었다.'],function(){ c.to('babylon'); c.hour(18.8); c.clear(0,-10,6); B.k=K.cast(c,'darius',0,-12,0); c.act(B.k,'cover'); c.put(p,0,-9.7,PI); c.act(p,'held'); B.g=[c.add(K.guard(0,{staff:false}),-.72,-9.6,PI/2),c.add(K.guard(1,{staff:false}),.72,-9.6,-PI/2)]; K.acts(B.g,'grab'); [0,1].forEach(function(i){ c.put(B.o[i],2.2+i*.7,-10.6-i*.7,-1.6); c.act(B.o[i],null); }); },{fi:.4,fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  /* 사자 굴 어귀(단 6:17 "돌을 굴려다가 굴 어귀를 막으매"): 다듬은 돌로 둘러쌓은 둥근 어귀, 그 옆 돌 받침 위에 놓인 덮개 돌. 굴은 땅 아래에 있고 위에서 내려다본다(6:23 "굴에서 올린즉", 6:24 "굴 바닥에 닿기도 전에") */
  function pitSet(c,x,z){ var g=new THREE.Group(), T=THREE, st=RW.worldMat?RW.worldMat({d:'rock',m:1.5,color:0xb9aa8c}):K.M(0x8f8470), st2=RW.worldMat?RW.worldMat({d:'rock',m:1.1,color:0x9c8e74}):K.M(0x7f7462), H=.9, R=1.16, i; c.prop(g); g.position.set(c.A.x+x,groundY(c.A.x+x,c.A.z+z),c.A.z+z);
    for(var k=0;k<3;k++){ var n=13+k%2, hh=H/3; for(i=0;i<n;i++){ var a=(i+(k%2)*.5)/n*6.2832, w=6.2832*(R+.2)/n-.035, b=K.me(new T.BoxGeometry(w,hh-.02,.42+((i*7+k*3)%5)*.012),k===2?st:st2,Math.sin(a)*(R+.2),hh*(k+.5),Math.cos(a)*(R+.2),g); b.rotation.y=a; b.castShadow=b.receiveShadow=true; } }
    var cg=new T.CylinderGeometry(R,R*.92,H+.1,28,4,true), cp=cg.attributes.position, col=[]; for(i=0;i<cp.count;i++){ var q=Math.pow(Math.max(0,(cp.getY(i)+(H+.1)/2)/(H+.1)),2.2)*.10; col.push(q,q*.93,q*.82); } cg.setAttribute('color',new T.Float32BufferAttribute(col,3)); var inn=K.me(cg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide}),0,H/2-.03,0,g); inn.castShadow=false;
    K.me(new T.CircleGeometry(R*.93,28),new T.MeshBasicMaterial({color:0x020101}),0,.30,0,g).rotation.x=-Math.PI/2;
    [-1,1].forEach(function(e){ for(i=0;i<4;i++){ var bl=K.me(new T.BoxGeometry(.78,H-.06-(i%2)*.02,.5),i%2?st:st2,-1.85-i*.8,(H-.06)/2,e*1.02,g); bl.castShadow=bl.receiveShadow=true; } });
    var s=new T.Group(); g.add(s); s.position.set(0,H+.15,0); var lid=K.me(new T.CylinderGeometry(1.52,1.56,.30,26),st,0,0,0,s); lid.castShadow=lid.receiveShadow=true; K.me(new T.CylinderGeometry(1.2,1.2,.02,24),st2,0,.152,0,s);
    /* 왕의 도장으로 봉한 자리: 돌 위를 가로지른 끈과 진흙 도장 */
    var rp=K.M(0x8a6a3a); [0,Math.PI/2].forEach(function(r){ var q=K.me(new T.CylinderGeometry(.022,.022,3.16,6),rp,0,.175,0,s); q.rotation.set(0,r,Math.PI/2); }); var seal=K.me(new T.CylinderGeometry(.13,.15,.05,14),K.M(0x9a4a2e,{roughness:.7}),0,.20,0,s); K.me(new T.TorusGeometry(.075,.012,6,14),K.M(0x6a2a18),0,.228,0,s).rotation.x=Math.PI/2;
    return {g:g,s:s,H:H+.15}; }
  S.i_daniel2=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[5.4,2.2,20.4,.2,.9,15,4.4,2.0,19.6,.2,.8,15],['다리오 왕','네가 늘 섬기는 너의 하나님이 너를 구원하시리라.'],function(){ c.to('babylon'); c.hour(19); c.clear(0,15,8); B.q=pitSet(c,0,15); B.q.s.position.set(-3.2,B.q.H,0); c.put(p,2.9,15.2,-PI/2); c.go(p,[[1.55,15]],.5); c.act(p,'held'); B.g=[c.add(K.guard(0,{staff:false}),2.95,14.5,-PI/2),c.add(K.guard(1,{staff:false}),2.95,15.9,-PI/2)]; B.g.forEach(function(a){ c.go(a,[[1.75,a.z-c.A.z]],.5); a.act='grab'; }); B.k=c.add({name:'다리오 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x2a1c12,beard:true,mantle:0x3f5f8a,carry:''},.6,11.6,0); addCrown(B.k.f.g); c.act(B.k,'give'); },{title:['다니엘 · 3장','사자 굴'],fi:1}),
    sh(2.4,[1.8,3.4,1.8,0,1.8,-.6,1.9,2.6,2.0,0,.9,-.6],null,function(){ c.bare=1; c.to('den'); p.y=4.2; c.put(p,0,.6,0); c.act(p,'drop'); B.g.forEach(function(a){ c.hide(a.f); }); },{fov:58,up:function(q,k){ var u=Math.min(1,k*1.9); p.y=Math.max(0,4.2*(1-u*u)); if(u>=1&&!B.h){ B.h=1; sfx('step'); shake(.14,.3); burst(p.x,.1,p.z,0xb09a78,12,2); c.act(p,'slump'); } }}),
    sh(4.6,[4.4,2.2,19.4,0,.5,15,3.6,2.0,18.8,0,.5,15],['','사람들이 다니엘을 사자 굴에 던져 넣고, 돌을 굴 어귀에 막고 왕의 도장으로 봉하였다.'],function(){ c.to('babylon'); p.y=0; B.g=[c.add(K.guard(0,{staff:false}),-4.9,13.3,PI/2),c.add(K.guard(1,{staff:false}),-4.9,16.7,PI/2)]; K.acts(B.g,'pushd'); sfx('roar'); },{up:function(q,k){ var u=K.E(k/.75); B.q.s.position.x=-3.2*(1-u); B.q.s.rotation.y=u*.5; B.g.forEach(function(a){ a.x=c.A.x-4.9+u*3.2; }); if(k>.8) K.acts(B.g,null); }}),
    sh(3.2,[2.6,1.5,2.8,0,.9,.2,2.2,1.4,2.4,0,.9,.2],['','캄캄한 굴 속. 어둠 너머에서 사자들의 숨소리가 들린다.'],function(){ c.to('den'); c.put(p,0,.6,PI); c.act(p,null); c.tint('radial-gradient(circle at 50% 50%,rgba(0,0,0,0) 30%,rgba(0,0,0,.75) 85%)',1); sfx('roar'); },{fi:.5})
  ],end:function(){ p.y=0; c.act(p,null); }}; };
  S.night=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(6.2,[2.5,1.35,2.6,-.1,.55,-.8,1.8,1.1,1.9,-.1,.6,-.8],['','새벽이 밝아 온다.'],function(){ c.bare=1; c.put(p,0,-.8,.35); c.act(p,'kneel'); B.l=[K.beast(c,'lion',-1.35,-1.1,1.2),K.beast(c,'lion',1.35,-1.5,-.9)]; B.l.forEach(function(o){ o.act='lie'; }); B.g=K.glow(c,0,1.4,-1.2,6,0xffdf9a,.30); K.chord(K.WARM,.18); }),
    sh(4.4,[7.4,2.0,11.4,2.4,1.1,14.8,6.4,1.8,11.8,1.8,1.1,14.8],['','굴 어귀의 돌이 굴려지는 소리가 난다.'],function(){ c.to('babylon'); c.hour(6.1); c.clear(0,15,8); B.g.visible=false; B.q=pitSet(c,0,15); B.k=c.add({name:'다리오 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x2a1c12,beard:true,mantle:0x3f5f8a,carry:''},8,14.6,-PI/2); addCrown(B.k.f.g); c.go(B.k,[[2.0,15]],3.6,-PI/2); },{fi:.5,fo:.5,up:function(q,k){ if(!B.k.way.length) c.act(B.k,'talk'); }})
  ],end:function(){ c.act(p,null); }}; };
  S.lifted=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[4.0,2.2,18.4,0,.9,15,3.2,1.9,18.0,0,1.2,15],['','왕이 매우 기뻐하여 다니엘을 굴에서 올리라 하였다. 다니엘의 몸에는 아무 상처도 없었다. 그가 자기 하나님을 믿었기 때문이다.'],function(){ c.to('babylon'); c.hour(7); c.clear(0,15,9); B.q=pitSet(c,0,15); B.q.s.position.set(-3.2,B.q.H,0); B.q.s.rotation.y=.4; B.k=c.add({name:'다리오 왕',tunic:0x6a2f3a,sash:0xe2b63a,hair:0x2a1c12,beard:true,mantle:0x3f5f8a,carry:''},1.9,14.0,-1); addCrown(B.k.f.g); B.g=[c.add(K.guard(0,{staff:false}),-1.9,14.2,1.2),c.add(K.guard(1,{staff:false}),-1.7,16.2,2.3)]; K.acts(B.g,'pull'); c.put(p,0,15,.6); c.act(p,'grab'); B.r=c.prop(K.me(new THREE.CylinderGeometry(.022,.022,1,6),K.M(0x8a6a3a))); },{up:function(q,k){ p.y=-2.4*(1-K.E(k/.85))+.05; p.f.g.visible=true; var a=new THREE.Vector3(c.A.x-1.4,1.05,c.A.z+14.4), b=new THREE.Vector3(p.x-.1,p.y+1.2,p.z+.3), d=b.clone().sub(a), l=d.length(); B.r.position.copy(a).addScaledVector(d,.5); B.r.scale.y=l; B.r.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); }}),
    sh(4.4,F(p,{d:2.0}),['다니엘','왕이여, 만수무강하소서! 나의 하나님이 천사를 보내어 사자들의 입을 막으셨습니다. 내가 하나님 앞에 무죄하고, 왕 앞에서도 해를 끼친 일이 없기 때문입니다.'],function(){ B.r.visible=false; p.y=0; c.put(p,1.0,17.2,0); c.act(p,'talk'); K.acts(B.g,null); }),
    sh(5.2,[4.6,1.9,20.8,.4,1.2,17,3.6,1.8,20.2,.4,1.2,17],['다리오 왕','내 나라 모든 사람은 다니엘의 하나님 앞에서 떨며 두려워할지니라. 그분은 살아 계신 하나님이시요 영원히 변하지 않으시며, 그 나라는 망하지 않으리라.'],function(){ c.act(p,null); c.put(B.k,2.1,17.0,0); c.act(B.k,'raise'); B.m=K.many(c,[[-1.4,18.6],[-2.2,17.4],[-.4,15.6],[3.2,18.4]],function(i){ return i%2?K.woman(i):K.man(i); }); B.m.forEach(function(a){ turn(a,B.k); a.act='bow'; }); K.chord(K.WARM,.24); },{fo:.7})
  ],end:function(){ p.y=0; c.act(p,null); }}; };
})();

/* ===== 다윗 ===== */
if(CINE&&RW&&VL&&IS_DAVID) (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn;
  function sol(i){ return K.guard(i,{tunic:[0x8a6a4a,0x6f7f55,0x7a5a3e][i%3],cover:0x5c3a2a}); }
  function phil(i){ return K.guard(i,{name:'블레셋 병사 '+i,tunic:0x7a2f2a,cover:0x3a2a22,sash:0xc9973c}); }
  function bro(i){ return K.man(i,{name:'형 '+i,tunic:[0x7a5a3e,0x6f7f55,0x9a8a6a,0x54657a][i%4]}); }
  function inHall(c){ c.to('hall'); }

  K.intro('i_david',['다윗 · 제1부','목동 다윗'],[['','베들레헴 사람 이새에게는 여덟 아들이 있었다. 막내 다윗은 들에서 아버지의 양 떼를 지켰다.']],[[30,15,42,0,2,0,24,11,36,0,2,0],[2.6,1.6,16.2,0,1.35,13,2.0,1.55,15.6,0,1.38,13]]);
  /* 삼상 17:34-35 사자에게서 어린 양을 건지다 */
  S.d_lion=function(c){ var p=c.ps, B=c.bag, x=P.x, z=P.z; return {shots:[
    sh(4.6,F(p,{d:2.3,h:1.35}),['다윗','여호와께서 나를 사자의 발톱에서 건지셨습니다.'],function(){ c.act(p,'held'); B.l=c.prop(new THREE.Group()); if(MODELS.sheep){ var o={g:B.l,x:p.x,z:p.z,sp:0}; attachModel(o,'sheep',.40,function(){ return 'Idle'; }); c.undo.push(function(){ var i=modelRigs.indexOf(o); if(i>=0) modelRigs.splice(i,1); }); } c.run.push(function(){ B.l.position.set(p.x+Math.sin(p.face)*.36,groundY(p.x,p.z)+.92,p.z+Math.cos(p.face)*.36); B.l.rotation.y=p.face+PI/2; }); c.act(p,'hug'); K.chord(K.WARM,.2); },{fo:.4})
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 16:6-13 기름 부음 */
  S.anoint=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[2.9,1.9,2.7,-.4,1.15,-.6,2.4,1.8,2.2,-.4,1.15,-.6],['사무엘','사람은 겉모습을 보지만, 여호와는 마음을 보신다.'],function(){ c.to('house'); c.clear(0,0,5); B.s=K.cast(c,'samuel',-.5,-1.3,0); B.b=[0,1,2,3].map(function(i){ return c.add(bro(i),[-2.5,-2.3,2.2,2.5][i],[-.6,.6,-1.1,.1][i],[1.2,1.5,-1.3,-1.6][i]); }); B.j=c.add({name:'아버지 이새',tunic:0x7a5a3e,sash:0x3a2a1a,hair:0xc9c2b6,beard:true,mantle:0x4f3f58,carry:''},1.2,-1.9,-.8); c.put(p,-.3,1.8,PI); c.go(p,[[-.4,-.25]],.9,PI); }),
    sh(5.4,[1.9,1.5,.9,-.45,1.05,-.7,1.5,1.4,.6,-.45,1.1,-.7],['사무엘','바로 이 아이다. 일어나 그에게 기름을 부으라 하시는구나.'],function(){ c.put(p,-.45,-.35,PI); c.act(p,'kneel'); c.put(B.s,-.45,-1.05,0); c.act(B.s,'pour'); var h=c.prop(K.me(new THREE.ConeGeometry(.06,.34,12),K.M(0xd8c08a,{roughness:.4}))); K.inHand(c,B.s,h,'Right',0,.02,0); h.rotation.z=2.2; var o=B.o=c.prop(K.me(new THREE.CylinderGeometry(.010,.016,.5,7),new THREE.MeshStandardMaterial({color:0xffc83a,emissive:0x6a4200,roughness:.1,transparent:true,opacity:.9}))); c.run.push(function(){ o.position.set(p.x,1.45,p.z-.12); }); B.g=K.glow(c,-.45,1.5,-.4,3.6,0xffe09a,.0); K.chord([0,4,7,12,16,19],.26); },{up:function(q,k){ B.g.material.opacity=.42*K.E(k/.5); }}),
    sh(3.6,F(p,{d:1.5,h:1.45,l:1.0}),['','사무엘이 기름 뿔을 들어 형제들 가운데서 다윗에게 기름을 부었다. 그날부터 여호와의 영이 다윗에게 크게 임했다.'],function(){ c.put(p,-.45,-.35,PI*.9); c.act(p,'kneel'); B.o.visible=false; B.g.material.opacity=.3; c.act(B.s,null); c.put(B.s,-1.7,-.5,1.5); },{fo:.5})
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 16:23 수금으로 왕을 위로하다 */
  S.d_saul=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2.6,1.7,.6,0,1.2,-2.4,2.0,1.6,.1,0,1.2,-2.4],['','다윗이 수금을 타니 사울이 상쾌해지고, 괴롭히던 악한 영이 그에게서 떠났다.'],function(){ B.s=K.cast(c,'saul',0,-3.2,0); c.act(B.s,'cover'); c.put(p,-.9,-1.5,PI-.4); c.act(p,'sitg'); K.chord([0,7,12,16,12,7,4,0],.26); },{up:function(q,k){ if(k>.6) c.act(B.s,null); }}),
    sh(3.8,F(function(){ return B.s; },{d:1.9}),null,function(){ c.act(p,null); c.act(B.s,'talk'); turn(B.s,p); })
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 17:4-11 골리앗이 소리치다 */
  function lines(c,n){ var B=c.bag; B.is=[]; B.ph=[]; for(var i=0;i<(n||7);i++){ B.is.push(c.add(sol(i),-7+i*2.3,-13.4-(i%2)*1.1,0)); B.ph.push(c.add(phil(i),-7+i*2.3,21.5+(i%2)*1.2,PI)); } }
  S.taunt=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,[20,10,-22,0,1,8,16,8,-19,0,1,8],['','엘라 골짜기. 이스라엘은 이쪽 산에, 블레셋은 저쪽 산에 진을 치고 골짜기를 사이에 두고 마주 섰다.'],function(){ lines(c); B.g=K.giant(c,0,15,PI); K.chord(K.SAD,.18); },{title:['다윗과 골리앗','엘라 골짜기'],fi:.8,fov:50}),
    sh(5.0,[1.9,.7,9.6,-.1,2.5,14.6,1.5,.6,9.9,-.1,2.6,14.6],['골리앗','이스라엘아! 너희 가운데 한 사람을 골라 내게 보내라. 그가 나를 이기면 우리가 너희 종이 되리라!'],function(){ c.act(B.g,'raise'); shake(.1,.5); sfx('roar'); }),
    sh(4.0,[-3.4,1.6,-9.8,.4,1.2,-13.6,-2.6,1.55,-10.2,.4,1.2,-13.6],['','이스라엘 군사들은 그 말을 듣고 몹시 두려워 떨었다.'],function(){ B.is.forEach(function(a,i){ if(i%2) c.act(a,'cover'); else { a.back=true; a.way=[[a.x,a.z-1.2]]; a.v=.6; } }); })
  ],end:function(){}}; };
  /* 삼상 17:38-39 사울의 갑옷 */
  S.armour=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[7.6,1.6,-14.2,5.3,1.2,-16.6,7.0,1.55,-14.5,5.3,1.2,-16.6],['사울 왕','내 갑옷과 놋 투구를 입고 가거라.'],function(){ B.s=K.cast(c,'saul2',5.5,-17.5,0); c.clear(5.4,-16.5,2.4); c.put(p,5.2,-16.1,PI); turn(p,B.s); turn(B.s,p); c.act(B.s,'give'); var m=K.M(0xb08a3a,{metalness:.7,roughness:.35}), h=c.prop(new THREE.Group()); var d=K.me(new THREE.SphereGeometry(.17,20,12,0,6.3,0,1.7),m,0,0,0,h); K.me(new THREE.ConeGeometry(.03,.14,8),m,0,.22,0,h); B.h=h; var q=c.prop(K.me(new THREE.CylinderGeometry(.215,.185,.40,22,3,true),K.M(0xa8894a,{metalness:.25,roughness:.45,side:THREE.DoubleSide}))); q.scale.z=.72; B.q=q; c.run.push(function(){ if(!B.on) return; var W=window.__david&&window.__david.W, n=W&&W.B.Head; h.position.set(p.x,groundY(p.x,p.z)+1.66,p.z); if(n){ n.getWorldPosition(h.position); h.position.y+=.075; } q.position.set(p.x,groundY(p.x,p.z)+1.17,p.z); q.rotation.y=p.face; }); h.position.y=q.position.y=-20; },{up:function(q,k){ if(k>.55){ B.on=1; c.act(p,'held'); } }}),
    sh(4.6,F(p,{d:2.1}),['다윗','…이것을 입고는 걸을 수가 없습니다. 익숙하지 않습니다.'],function(){ p.face=p.ft=.5; },{up:function(q,k){ if(k>.45&&B.on){ B.on=0; B.h.position.set(p.x+.7,.12,p.z+.3); B.q.position.set(p.x+.8,.2,p.z-.3); B.q.rotation.x=1.5; sfx('hit'); c.act(p,'talk'); } }})
  ],end:function(){ c.act(p,null); }}; };
  /* 삼상 17:40-47 물매를 들고 나아가다 */
  S.faceoff=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[-3.4,1.0,-1.4,.3,2.0,10,-2.8,.9,-.8,.3,2.1,10],['골리앗','내가 개냐? 막대기를 들고 내게 나오다니!'],function(){ lines(c); B.g=K.giant(c,.6,11.6,PI); c.act(B.g,'point'); c.put(p,-.4,1.0,0); }),
    sh(5.0,F(p,{d:2.0,h:1.25,s:.7}),['다윗','너는 칼과 창과 단창으로 내게 오지만, 나는 네가 모욕한 이스라엘 군대의 하나님, 만군의 여호와의 이름으로 너에게 간다.'],function(){ c.act(B.g,null); c.act(p,'talk'); K.chord(K.WARM,.22); })
  ],end:function(){ c.act(p,null); c.put(p,0,-1.5,0); p.keep=1; }}; };
  /* 삼상 17:48-52 골리앗이 쓰러지다 */
  S.d_goliath=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(2.6,F(p,{d:2.5,h:1.2,s:.8}),null,function(){ lines(c); B.g=K.giant(c,0,11,PI); c.put(p,0,0,0); c.act(p,'sling'); }),
    sh(1.7,[1.5,1.7,-3.1,-.1,1.75,10,1.3,1.7,-2.7,-.1,1.9,10],null,function(){ c.act(p,'throw'); B.s=c.prop(K.me(new THREE.DodecahedronGeometry(.075,1),K.M(0xd9d4c8))); },{up:function(q,k){ var u=Math.min(1,k*1.5); B.s.position.set(c.A.x+K.lerp(-.2,0,u),K.lerp(1.6,3.05,u)+Math.sin(u*PI)*.35,c.A.z+K.lerp(.5,10.8,u)); if(u>=1&&!B.h){ B.h=1; B.s.visible=false; sfx('hit'); shake(.14,.3); burst(c.A.x,3.05,c.A.z+10.7,0xe8dcc0,12,3); } }}),
    sh(3.4,[5.6,1.3,6.4,0,1.7,10.4,5.0,1.0,5.8,0,.8,9.4],['','돌이 골리앗의 이마에 박히자, 거인이 얼굴을 땅에 대고 쓰러졌다.'],function(){ B.s.visible=false; c.act(B.g,'held'); },{fov:46,up:function(q,k){ var u=K.E((k-.18)/.42); u*=u; B.g.f.g.rotation.order='YXZ'; B.g.f.g.rotation.x=PI/2*u; B.g.y=.30*u; if(u>.97&&!B.d){ B.d=1; sfx('roar'); shake(.3,.6); for(var i=0;i<4;i++) burst(c.A.x+(i-1.5)*.8,.2,c.A.z+8+i*.6,0xcbb48c,14,3.4); } }}),
    sh(4.4,[-6.4,2.0,-1.6,0,1.1,-9.5,-5.2,1.8,-.6,0,1.2,-7.0],['','블레셋 사람들은 자기들의 용사가 쓰러진 것을 보고 모두 달아났다.'],function(){ c.act(p,null); K.acts(B.is,'cheer'); B.is.forEach(function(a,i){ c.go(a,[[a.x-c.A.x,-6+(i%2)]],2.6); }); B.ph.forEach(function(a){ c.go(a,[[a.x-c.A.x,40]],4.4); }); }),
    sh(4.8,[2.4,1.25,3.8,0,1.4,.2,1.9,1.15,3.4,0,1.45,.2],['다윗','칼과 창으로 구원하시는 것이 아니다. 전쟁은 여호와께 속한 것이다.'],function(){ B.is.forEach(function(a,i){ c.put(a,[-3.4,-2.2,-1.2,1.2,2.3,3.5,.2][i],[-3,-3.8,-4.4,-4.5,-3.7,-3,-5.2][i],0); a.act='cheer'; }); c.put(p,0,.2,0); c.act(p,'cheer'); K.chord([0,4,7,12,16,19],.26); },{fo:.7})
  ],end:function(){ c.act(p,null); }}; };

  /* 다윗 이야기 진행과 잇기 */
  var _da=doAnoint; doAnoint=function(){ CINE.play('anoint',null,function(){ NPCID.samuel.g.visible=false; showBanner('기름 부음'); completeQuest('samuel'); }); };
  if(DEVMODE&&window.__dev) window.__dev.dav={act:function(id){ qs[id]='active'; if(id==='saul'||id==='goliath') setupStory(id); },anoint:function(){ doAnoint(); },done:function(id){ completeQuest(id); },g:function(){ return qrt.goliath; },kill:function(){ killEnemy(gol); },stone:function(i){ takeStone(i); },qs:function(){ return JSON.stringify(qs)+where; }};
  CINE.dv=function(){ var g=qrt.goliath; if(qs.goliath!=='active'||!g||where!=='valley') return; g.sc=g.sc||{}; var k=g.stage<=1?'taunt':g.stage===3?'armour':g.stage===4?'faceoff':null; if(!k||g.sc[k]) return; g.sc[k]=1; CINE.play(k,null,function(){ save(); }); };
})();
