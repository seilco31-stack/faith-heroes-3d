/* ===== 요셉 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='joseph') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn, face=K.face;
  var JAC={name:'아버지 야곱',tunic:0x7a5a3e,hair:0xd9d2c6,beard:true,mantle:0x5a3f58,carry:''}, BR={tunic:0x7a5a3e,cover:0x8a6a34,hair:0x1c1410,beard:true};
  function bro(i){ return K.man(i,{name:'형 '+i,tunic:[0x7a5a3e,0x6f7f55,0x9a8a6a,0x54657a,0x8a5a3a,0x7a8fa6][i%6],cover:i%2?0x8a6a34:0x5c3a2a}); }

  K.intro('i_joseph0',['요셉 · 1장','채색옷'],[['','야곱은 가나안 땅, 곧 자기 아버지가 나그네로 살던 땅에 살았다. 요셉은 열일곱 살로, 형들과 함께 아버지의 양 떼를 치고 있었다.'],['','야곱은 요셉을 그의 노년에 얻은 아들이라 다른 어느 아들보다 사랑하였다.']],[[17,9,31,-2,1,12,11,6.5,27,-1,1,10],[5.4,1.9,14.6,2,1.3,10,4.4,1.75,13.4,2,1.35,10]]);
  /* 창 37:3-11 채색옷과 두 꿈 */
  S.coat=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.8,D(p,c.npc('jacob'),{d:2.7,side:1}),['','야곱은 요셉을 다른 어떤 아들보다 사랑하여, 그를 위해 채색옷을 지어 주었다.'],function(){ var j=B.j=c.npc('jacob'); c.clear(2,8.6,4); c.put(j,2.0,9.6,PI); c.put(p,2.0,8.55,0); c.act(j,'give'); },{up:function(q,k){ if(k>.55) c.fx(); }}),
    sh(3.2,[4.6,1.5,6.0,2.0,.25,8.3,4.1,1.3,6.5,2.0,.25,8.3],['','요셉은 곡식 단을 다 묶고 쉬다가 깊이 잠들어 꿈을 꾸었다.'],function(){ c.fx(); c.put(B.j,40,40,0); c.put(p,2.0,8.3,PI/2); c.act(p,'lie'); [[.6,9.6],[1.5,10.2],[2.5,10.0]].forEach(function(q){ K.sheaf(c,q[0],q[1]); }); },{fi:.4,fo:.4}),
    sh(6.0,[5.4,3.3,-1.6,0,.6,-7,3.4,2.6,-2.6,0,.6,-7],['요셉의 꿈','"우리가 밭에서 곡식 단을 묶는데, 내 단은 일어서고 형들의 단이 둘러서서 내 단에게 절하였다."'],function(){ c.clear(0,-7,9); c.put(p,-3.2,-3.6,2.5); c.act(p,'look'); B.s=K.sheaf(c,0,-7); B.o=[]; for(var i=0;i<11;i++){ var a=i/11*6.283, g=K.sheaf(c,Math.sin(a)*2.3,-7+Math.cos(a)*2.3); g.rotation.order='YXZ'; g.rotation.y=a+PI; B.o.push(g); } K.chord(K.WARM,.18); },{dream:1,fi:.6,fo:.4,fov:46,up:function(q,k){ B.s.scale.setScalar(1+.45*K.E(k/.5)); B.o.forEach(function(g,i){ g.rotation.x=1.0*K.E((k-.35-i*.012)/.4); }); }}),
    sh(6.0,function(q,k){ var x=0,z=-2; return [x+.9,.75,z-2.6+k*.2,x-.05,2.9+k*.25,z+3.2]; },['요셉의 꿈','또 다른 꿈을 꾸었다. 해와 달과 열한 별이 요셉에게 절하였다.'],function(){ B.s.visible=false; B.o.forEach(function(g){ g.visible=false; }); c.hour(23); c.clear(0,-2,14); c.put(p,0,-2,.2); c.act(p,'look'); B.st=[K.glow(c,-3.4,8.4,16,5.4,0xffd070,.95),K.glow(c,4.2,8.2,16,3.6,0xe6eeff,.9)]; for(var i=0;i<11;i++) B.st.push(K.glow(c,-6.4+i*1.28,10.6+Math.sin(i*2.1)*1.1,16,1.5,0xffffff,1)); B.y=B.st.map(function(q){ return q.position.y; }); },{dream:1,fi:.6,fo:.5,fov:52,up:function(q,k,t){ B.st.forEach(function(g,i){ var u=K.E((k-.3-i*.02)/.4); g.position.y=B.y[i]-u*3.3; g.material.opacity=.75+.25*Math.sin(t*3+i); }); }}),
    sh(3.6,O(p,B.j||c.npc('jacob'),{d:1.1}),['','형들은 그를 시기하였으나, 그의 아버지는 그 말을 마음에 두었다.'],function(){ c.hour(9); B.st.forEach(function(g){ g.visible=false; }); c.put(B.j,2.0,9.9,PI); c.put(p,2.0,8.4,0); c.act(p,null); c.act(B.j,'point'); },{fi:.5})
  ],end:function(){ c.fx(); }}; };

  K.intro('i_joseph1',['요셉 · 2장','보디발의 집과 감옥'],[['','이스마엘 상인들은 요셉을 애굽으로 끌고 가서, 바로의 신하 친위대장 보디발에게 팔았다.'],['','그러나 여호와께서 요셉과 함께 계시므로 그는 형통한 사람이 되어 그 애굽 사람 주인의 집에 있게 되었다.']],[[20,8.5,26,0,2,-8,14,6.5,22,0,2,-8],[1.9,1.6,12.9,0,1.35,16,1.4,1.55,13.3,0,1.38,16]]);
  /* 창 39:3-6 온 집을 맡다 */
  S.trust=function(c){ var p=c.ps, B=c.bag, P0=c.npc('potiphar'); return {shots:[
    sh(3.8,D(p,P0,{d:2.6}),['','보디발은 요셉을 자기 집의 총무로 삼고, 자기의 모든 소유를 그의 손에 맡겼다.'],function(){ c.put(P0,1.0,-5.4,PI/2*0); c.put(p,1.0,-4.2,PI); turn(P0,p); c.act(P0,'give'); sfx('coin'); }),
    sh(5.0,[9,3.4,9.5,0,1.1,1.5,6.4,2.7,8.4,0,1.1,1.5],['','곡식 자루가 모두 곳간에 가지런히 쌓였다. 보디발은 먹는 음식 외에는 아무것도 상관하지 않고 모든 것을 요셉에게 맡겼다.'],function(){ c.act(P0,null); c.put(p,0,1.2,.4); c.act(p,'point'); B.w=K.many(c,[[-4.5,6],[-1,8],[4,5],[5.5,-1],[-5,-1]],function(i){ return i%2?K.woman(i,{carry:['jar','basket'][i%2]}):K.man(i); }); K.march(c,B.w,4,-2.4,1.15); },{fi:.4,up:function(q,k){ if(k>.6) c.act(p,'talk'); }})
  ],end:function(){}}; };
  /* 창 39:7-20 유혹을 피해 달아나다, 누명 */
  S.flee=function(c){ var p=c.ps, B=c.bag, P0=c.npc('potiphar'); return {shots:[
    sh(3.8,[2.4,1.7,-2.6,-.2,1.25,-5.2,1.9,1.62,-3.0,-.2,1.28,-5.2],['','요셉이 붙든 것은 주인의 신뢰와 하나님이셨다.'],function(){ c.bare=1; c.put(P0,16,-6,0); c.clear(0,-5,5); B.w=c.add({name:'보디발의 아내 한나',tunic:0xb9402f,cover:0xe9d9a8,sash:0xe2b63a,hair:0x120c08,carry:''},-.72,-5.3,PI/2); c.put(p,.2,-5.2,.7); c.act(B.w,'grab'); c.act(p,'held'); }),
    sh(3.0,[1.9,1.5,1.4,0,1.0,-5,1.6,1.4,2.6,0,1.0,-4.4],null,function(){ c.act(p,null); p.v=6; c.go(p,[[.5,-1],[.2,8]],6); var g=B.g=c.prop(new THREE.Mesh(new THREE.PlaneGeometry(.34,.9,9,7),K.M(0x8a7a5a,{side:THREE.DoubleSide}))); K.inHand(c,B.w,g,'Right',0,-.40,0); var a=g.geometry.attributes.position; for(var i=0;i<a.count;i++) { var y=a.getY(i), f=.35+.65*(.45-y)/.9; a.setX(i,a.getX(i)*f); a.setZ(i,Math.sin(i%10*1.9)*.05*(.4+f)); } g.geometry.computeVertexNormals(); g.rotation.y=.9; c.act(B.w,'give'); },{fov:46}),
    sh(3.8,F(function(){ return B.w; },{d:2.4,s:.8,h:1.55}),['보디발의 아내','히브리 종이 나를 욕보이려고 들어왔소! 내가 크게 소리 지르니 그가 옷을 내 곁에 버려두고 도망하였소.'],function(){ c.put(P0,.9,-5.0,PI); turn(P0,B.w); face(B.w,P0); }),
    sh(4.2,[3.0,1.7,6.6,0,1.15,3,2.3,1.6,6.2,0,1.2,3],['','요셉의 주인은 그 아내의 말을 듣고 몹시 화가 나서 요셉을 잡아 왕의 죄수를 가두는 옥에 넣었다.'],function(){ B.g.visible=false; c.act(p,'held'); c.put(p,0,3,0); B.s=[c.add(K.guard(1,{staff:false}),-.72,2.9,PI/2),c.add(K.guard(2,{staff:false}),.72,2.9,-PI/2)]; B.s.forEach(function(a){ c.act(a,'grab'); }); B.w&&c.hide(B.w.f); c.put(P0,1.5,.2,0); c.act(P0,'point'); })
  ],end:function(){ c.act(p,null); }}; };
  /* 창 40장 술 맡은 관원장의 꿈 */
  S.vine=function(c){ var p=c.ps, B=c.bag, q0=c.npc('cup'); return {shots:[
    sh(3.0,F(q0,{d:1.9}),['','요셉은 하나님이 주시는 뜻을 헤아린다.'],function(){ c.bare=1; c.put(p,-1.2,-.4,PI); turn(p,q0); turn(q0,p); c.act(q0,'talk'); }),
    sh(6.4,[1.5,1.45,2.5,0,1.45,-1,1.0,1.4,1.5,0,1.45,-1],null,function(){ c.put(p,3.4,3.2,0); c.put(q0,-.95,-.9,PI/2); c.act(q0,'give'); (function(){ var g=B.v=new THREE.Group(), wd=K.M(0x5a3a20), lf=K.M(0x4f7a2f,{side:THREE.DoubleSide}), gr=K.M(0x4a1a4a,{roughness:.35}); c.prop(g); g.position.set(c.A.x+.1,0,c.A.z-1.3); K.me(new THREE.CylinderGeometry(.05,.09,1.2,8),wd,0,.6,0,g); B.g=[]; [-.75,0,.75].forEach(function(a,i){ var h=new THREE.Group(); h.position.y=1.15; h.rotation.z=-a; g.add(h); K.me(new THREE.CylinderGeometry(.02,.04,1.1,6),wd,0,.55,0,h); for(var j=0;j<11;j++){ var l=K.me(new THREE.CircleGeometry(.12,7),lf,Math.sin(j*2.4)*.16,.22+j*.09,Math.cos(j*2.4)*.13,h); l.rotation.set(Math.sin(j)*.8,j*1.3,Math.cos(j)*.6); B.g.push([l,.10+j*.02,1]); } [.45,.85].forEach(function(y,m){ for(j=0;j<22;j++){ var r=K.me(new THREE.SphereGeometry(.038,9,7),gr,Math.sin(j*2.4)*.075*(1-j/30)+(m?.1:-.12),y-.06-j*.013,.13+Math.cos(j*2.4)*.075*(1-j/30),h); B.g.push([r,.45+j*.006,1]); } }); }); })(); B.gl=K.glow(c,0,1.7,-1.6,5,0xfff0c0,.35); B.cup=K.inHand(c,q0,c.prop(K.me(new THREE.CylinderGeometry(.075,.035,.15,14),K.M(0xe2b63a,{metalness:.7,roughness:.3}))),'Right',0,.06,0); },{dream:1,fi:.5,fo:.4,up:function(q,k){ B.g.forEach(function(e){ e[0].scale.setScalar(Math.max(.001,K.E((k-e[1])/.2))); }); }}),
    sh(3.6,O(q0,p,{d:1.0}),['요셉','사흘 안에 바로가 그대의 머리를 들어 그대를 전 직위에 복직시킬 것입니다. 그대가 형통하게 되거든 나를 생각하고, 바로에게 내 사정을 말하여 이 집에서 나를 건져 주십시오.'],function(){ B.v.visible=B.gl.visible=B.cup.visible=false; c.put(p,-1.2,-.3,PI); c.put(q0,-2,-1.7,0); turn(p,q0); turn(q0,p); c.act(q0,null); c.act(p,'talk'); },{fi:.4})
  ],end:function(){}}; };
  /* 창 40:21-23 복직, 그리고 잊힘 */
  S.forgot=function(c){ var p=c.ps, B=c.bag, q0=c.npc('cup'); return {shots:[
    sh(4.0,[2.8,2.0,.6,-.6,1.1,1.6,2.4,1.9,.2,-.6,1.1,2.0],['','술 맡은 관원장은 기뻐하며 고개를 끄덕였다.'],function(){ c.bare=1; c.put(p,-1.9,.4,1.2); B.g=c.add(K.guard(3),-.4,3.1,PI); c.put(q0,-1.0,-.6,0); c.go(q0,[[-.4,2.0]],1.1); },{up:function(){ c.look(p,-.4,2.6); }}),
    sh(3.8,[2.2,1.9,-.4,.2,1.35,-3.2,1.8,1.8,-.9,.2,1.35,-3.2],['','사흘째 되는 날은 바로의 생일이었다.'],function(){ c.to('court'); c.clear(0,-2,6); B.p=K.cast(c,'pharaoh',.3,-3.4,0); B.q=c.add({name:'술 맡은 관원장',tunic:0xb89a5a,hair:0x1c1410,beard:true,carry:''},.3,-2.3,PI); c.act(B.q,'give'); B.cup=K.inHand(c,B.q,c.prop(K.me(new THREE.CylinderGeometry(.075,.035,.15,14),K.M(0xe2b63a,{metalness:.7,roughness:.3}))),'Right',0,.06,0); },{fi:.4,fo:.4}),
    sh(5.4,[2.6,1.5,2.4,-.2,.75,-.2,1.5,1.2,1.7,-.2,.8,-.2],['','그러나 술 맡은 관원장은 요셉을 기억하지 못하고 잊어버렸다.'],function(){ c.to('prison'); B.cup.visible=false; c.hide(B.g.f); c.hide(q0.f); c.put(p,-.2,-.2,.5); c.act(p,'sitg'); K.chord(K.SAD,.16); },{fi:.5,fo:.6})
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_joseph2',['요셉 · 3장','바로의 꿈'],[['','바로가 아침에 마음이 번민하여 애굽의 모든 점술가와 현인을 불렀으나, 그 꿈을 해석하는 자가 없었다.'],['관원장','내가 오늘 내 죄를 기억합니다. 옥에 히브리 청년 하나가 있었는데 우리 꿈을 해석하였고, 그 해석대로 되었습니다.']],[[4.8,3.2,5.6,0,1.4,-4,3.6,2.6,4.4,0,1.4,-4],[1.9,1.75,.9,-.1,1.3,-2.6,1.6,1.7,.5,-.1,1.32,-2.6]]);
  (function(){ var I=S.i_joseph2; S.i_joseph2=function(c){ var r=I(c), h=r.shots[1]; h.on=function(){ c.clear(.4,-1.2,1.2); var P0=c.npc('pharaoh'); if(P0){ c.put(P0,0,-3.4,0); } else c.add(K.PHA,0,-3.4,0); var b=c.add({name:'술 맡은 관원장',tunic:0xe9dcc0,sash:0x8a3b24,hair:0x1c1410,carry:''},-.95,-1.5,PI-.25); b.act='give'; }; return r; }; })();
  /* 창 41:1-4 살진 소와 마른 소 */
  S.cows=function(c){ var p=c.ps, B=c.bag, P0=c.npc('pharaoh'); return {shots:[
    sh(3.4,F(P0,{d:1.9}),['바로','꿈에 내가 나일 강가에 서 있었다.'],function(){ c.act(P0,'talk'); c.put(p,0,-.4,PI); }),
    sh(6.0,[-7.5,2.3,-15.5,1.4,.7,-20.6,-6.0,2.0,-15.2,1.4,.8,-20.0],['바로의 꿈','살진 암소 일곱 마리가 올라와 갈밭에서 풀을 뜯었다.'],function(){ c.to('estate'); c.put(p,30,30,0); var w=c.prop(new THREE.Mesh(new THREE.PlaneGeometry(90,18,40,10),RW.waterM(0x2f6f8a,.95))); w.rotation.x=-PI/2; w.position.set(c.A.x,.16,c.A.z-33); B.a=[]; B.b=[]; for(var i=0;i<7;i++){ var o=K.cow(c,-3.6+i*1.75,-24.5-(i%3)*1.2,(i%2?.25:-.2),1); o.v=.95; B.a.push(o); } B.w=w; },{dream:1,fi:.5,fov:46,up:function(q,k){ B.a.forEach(function(o,i){ if(k>.55+i*.03){ o.v=0; o.eat=Math.min(1,o.eat+.03); } }); }}),
    sh(6.4,[-6.2,1.6,-15.2,1.2,.9,-20.6,-3.8,1.35,-15.0,1.2,.95,-20.2],['바로의 꿈','그 뒤에 흉하고 여윈 암소 일곱이 올라와 살진 암소를 먹어 버렸으나, 배 속에 들어간 줄 모를 만큼 여전히 흉하였다.'],function(){ for(var i=0;i<7;i++){ var o=K.cow(c,-3.4+i*1.75,-25.2-(i%2)*1.1,0,0); o.v=1.0; B.b.push(o); } },{dream:1,fo:.4,fov:44,up:function(q,k){ B.b.forEach(function(o,i){ if(k>.5) o.v=Math.max(0,o.v-.06); }); B.a.forEach(function(o,i){ var u=K.E((k-.5-i*.03)/.22); o.g.scale.setScalar(Math.max(.001,1-u)); if(k>.45){ o.eat=0; } }); }}),
    sh(3.2,O(P0,p,{d:1.0}),['바로','이것을 점술가들에게 말해도 풀어 줄 자가 없었다.'],function(){ c.to('court'); c.put(p,0,-.6,PI); c.act(p,null); },{fi:.4})
  ],end:function(){}}; };
  /* 창 41:41-43 총리가 되다 */
  S.ruler=function(c){ var p=c.ps, B=c.bag, P0=c.npc('pharaoh'); return {shots:[
    sh(4.0,D(p,P0,{d:2.3,h:1.6}),['','바로가 인장 반지를 빼어 요셉의 손에 끼우고, 고운 베 옷을 입히고 금 사슬을 목에 걸어 주었다.'],function(){ c.put(P0,0,-2.9,0); c.put(p,0,-1.8,PI); c.bare=1; c.act(P0,'give'); c.act(p,'kneel'); B.r=K.inHand(c,P0,c.prop(K.me(new THREE.TorusGeometry(.026,.008,8,18),K.M(0xffd84a,{metalness:.8,roughness:.25}))),'Right',0,.05,0); },{up:function(q,k){ if(k>.6) c.act(p,null); }}),
    sh(3.4,F(p,{d:2.0}),['','요셉이 애굽 땅을 다스리게 되었을 때 그는 서른 살이었다.'],function(){ B.r.visible=false; p.face=p.ft=0; c.act(p,null); K.chord(K.WARM,.2); }),
    sh(6.0,function(q,k){ var z=B.c?B.c.z:15; return [-4.6+k*.6,2.1,z-5.6,-.2,1.35,z-.7]; },['','요셉을 자기의 둘째 수레에 태우니 사람들이 "엎드리라!" 하고 외쳤다.'],function(){ c.to('estate'); var gc=c.prop(K.me(new THREE.TorusGeometry(.135,.028,10,26),K.M(0xffc93a,{metalness:.75,roughness:.3}))); gc.rotation.x=PI/2-.35; c.run.push(function(){ var n=p.f.real&&p.f.real.W.B.Neck; if(n){ n.getWorldPosition(gc.position); gc.position.y-=.035; } }); c.clear(0,2,12); B.c=K.chariot(c,0,15.5,PI,K.guard(5,{staff:false})); B.c.v=2.6; B.f=K.many(c,[[-2.6,8],[-2.9,5.2],[-2.7,2.2],[2.6,7],[2.9,4.0],[2.7,1.2],[-3.6,-1],[3.6,-2]],function(i){ return i%3===1?K.woman(i):K.man(i); }); B.f.forEach(function(a){ c.look(a,0,a.z-c.A.z+1); }); },{fi:.4,fov:48,up:function(q,k){ if(k>.12) K.acts(B.f,'bow'); p.x=c.A.x+B.c.x-.28; p.z=c.A.z+B.c.z+.25; p.y=.62; p.face=PI; p.ft=PI; p.way=[]; if(B.c.rider){ B.c.rider.x+=.32; B.c.rider.f.g.position.x+=.32; } }})
  ],end:function(){ p.y=0; }}; };
  /* 창 41:47-57 풍년과 흉년 */
  S.famine=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.4,[6.5,2.7,13.5,0,1.0,6,5.2,2.4,12.4,0,1.0,6],['','일곱 해 풍년 동안 요셉은 성읍마다 그 주변 밭의 곡식을 거두어 쌓았다. 곡식이 바다의 모래같이 많아 셀 수 없었다.'],function(){ c.clear(0,6,9); B.s=[]; for(var i=0;i<16;i++) B.s.push(K.sheaf(c,-3.2+(i%6)*1.2,3.2+Math.floor(i/6)*1.1)); c.put(p,2.4,7.4,-2.4); c.act(p,'point'); B.w=K.many(c,[[-4,8],[-2,9.5],[3.6,4]],function(i){ return K.man(i,{carry:['','basket','jar'][i]}); }); K.acts([B.w[0]],'work'); c.go(B.w[1],[[-1,5.6]],1.1); },{fi:.4,fo:.4}),
    sh(5.2,[-6.5,2.2,14,0,.9,9,-5.4,1.9,13,0,.95,8.5],['','일곱 해 풍년이 그치고 기근이 시작되었다. 모든 땅에 기근이 심하였으나 애굽에는 양식이 있었다. 사람들이 요셉에게 곡식을 사러 왔다.'],function(){ B.s.forEach(function(g,i){ g.visible=i<5; }); c.tint('rgba(170,110,40,.22)',1); K.acts(B.w,null); c.put(p,0,4.6,0); c.act(p,'talk'); B.f=K.many(c,[[-1,9],[.6,10.4],[-.8,12],[.9,13.4],[-.7,15],[.8,16.5]],function(i){ return i%2?K.woman(i):K.man(i); }); K.march(c,B.f,0,-2.2,.55); },{fi:.4})
  ],end:function(){}}; };
  /* 창 45:1-15 나는 요셉입니다 */
  function brosIn(c,n){ var B=c.bag; B.q=c.npc('bros'); c.clear(0,10,8); B.b=[B.q].concat(K.many(c,[[-1.4,10.6],[1.4,10.5],[-2.5,11.4],[2.5,11.3]],bro)); B.ben=c.add({name:'막내 베냐민',tunic:0x7aa0b0,hair:0x2a1c12,scale:.94,carry:''},.8,11.9,PI); B.b.forEach(function(a){ a.face=a.ft=PI; }); }
  S.reveal=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(3.8,[2.7,1.8,6.0,-.1,1.1,10.4,2.2,1.7,6.4,-.1,1.1,10.4],['','요셉은 땅의 총리로서 곡식을 팔고 있었다. 그때 요셉의 형들이 와서 땅에 엎드려 절하였다.'],function(){ brosIn(c); c.put(p,0,7.6,0); K.acts(B.b,'bow'); c.act(B.ben,'bow'); }),
    sh(4.2,F(p,{d:1.7}),['요셉','나는 요셉입니다. 내 아버지가 아직도 살아 계십니까?'],function(){ c.act(p,'talk'); K.chord(K.SAD,.18); }),
    sh(3.8,[1.7,1.5,7.6,-.3,1.35,10.6,1.3,1.5,7.9,-.3,1.35,10.6],['','요셉이 큰 소리로 우니 애굽 사람과 바로의 궁정에도 들렸다.'],function(){ B.b.forEach(function(a,i){ c.act(a,i%2?'cover':null); }); c.act(B.ben,null); },{fov:40})
  ],end:function(){ K.acts(B.b,null); }}; };
  S.embrace=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.2,[2.5,1.7,10.0,-.05,1.25,8.7,2.0,1.65,9.8,-.05,1.3,8.7],['요셉','그러므로 나를 이리로 보낸 이는 당신들이 아니요 하나님이십니다.'],function(){ brosIn(c); c.put(p,-.04,8.42,0); c.put(B.ben,.04,8.92,PI); c.act(p,'hug'); c.act(B.ben,'hug'); B.b.forEach(function(a){ c.look(a,0,8.6); }); K.chord(K.WARM,.2); }),
    sh(4.4,[-9,2.6,17,1,1.2,22,-6,2.2,15.5,.5,1.2,19.5],['','요셉이 수레를 갖추고 고센으로 올라가 아버지 이스라엘을 맞이하였다. 그를 보고 목을 안고 얼마 동안 울었다.'],function(){ c.hide(B.ben.f); B.b.forEach(function(a){ c.hide(a.f); }); c.clear(0,18,10); B.j=c.add(JAC,.6,23.5,PI); c.go(B.j,[[.3,16.9]],1.0); B.c=[K.beast(c,'camel',-1.8,26,PI,1,{pack:1}),K.beast(c,'camel',2.6,28,PI,1,{pack:1})]; B.c.forEach(function(o){ o.v=1.0; }); B.f=K.many(c,[[-1.0,25],[1.9,25.2],[0,27]],function(i){ return i===1?K.woman(4):bro(i); }); K.march(c,B.f,0,-5.5,1.0); c.put(p,0,8,0); c.act(p,null); c.go(p,[[0,15.9]],3.2); },{fi:.4,fov:46}),
    sh(5.0,[2.2,1.65,17.6,.12,1.25,16.4,1.7,1.6,17.3,.12,1.3,16.4],['야곱','내가 네 얼굴을 보았고 네가 아직 살아 있으니, 이제는 죽어도 한이 없겠다.'],function(){ c.put(p,.1,16.15,0); c.put(B.j,.14,16.66,PI); c.act(p,'hug'); c.act(B.j,'hug'); B.c.forEach(function(o){ o.v=0; }); K.chord(K.WARM,.22); },{fo:.6})
  ],end:function(){ c.act(p,null); }}; };
})();

/* ===== 모세 ===== */
if(CINE&&RW&&VL&&CHAR_ID==='moses') (function(){
  var S=CINE.S, K=CINE.K, PI=Math.PI, sh=K.sh, F=K.F, O=K.O, D=K.D, turn=K.turn, face=K.face;
  var AAR={name:'형 아론',tunic:0x7a8fa6,hair:0x8a8478,beard:true,mantle:0x3f4f6a,carry:''};
  function mob(i){ return i%3===1?K.woman(i,{carry:i%2?'basket':''}):i%5===4?K.kid(i):K.man(i,{staff:i%4===0}); }
  function rod(c){ return c.prop(K.me(new THREE.CylinderGeometry(.018,.024,1.7,8),K.M(0x6a4522))); }

  K.intro('i_moses0',['모세 · 1장','불타는 떨기나무'],[['','모세는 애굽의 왕궁에서 자랐으나, 바로를 피해 멀리 미디안 땅까지 도망쳤다. 그가 우물 곁에 앉아 쉬려 했다.'],['','모세는 장인 이드로의 양 떼를 치는 목자가 되었다. 어느 날 그는 양 떼를 몰고 광야 서쪽, 하나님의 산 호렙으로 갔다.']],[[22,11,30,0,3,-10,16,9,26,0,3,-10],[2.6,1.7,15.4,0,1.35,12,2.0,1.6,14.8,0,1.38,12]]);
  /* 출 3:5-6 신을 벗고 얼굴을 가리다 */
  S.holy=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.6,[2.4,1.2,-19.6,-.2,.7,-23.0,1.9,1.05,-20.2,-.2,.7,-23.0],['','모세는 하나님을 뵙는 것이 두려워 얼굴을 가렸다.'],function(){ c.put(p,-.3,-22.6,PI); c.act(p,'kneel'); B.s=[-.12,.12].map(function(x){ var s=K.me(new THREE.BoxGeometry(.10,.035,.27),K.M(0x6a4522),c.A.x+.75+x,.03,c.A.z-21.9); s.rotation.y=.3; return c.prop(s); }); },{up:function(q,k){ if(k>.45) c.act(p,'bow'); }}),
    sh(4.2,[1.2,1.2,-24.6,-.3,1.0,-22.4,1.0,1.2,-24.3,-.3,1.0,-22.4],['모세','제가 누구이기에 바로에게 가며, 이스라엘 자손을 애굽에서 인도해 내겠습니까?'],function(){ c.act(p,'kneel'); })
  ],end:function(){ c.act(p,null); }}; };
  /* 출 4:2-4 지팡이가 뱀이 되다 */
  S.staffsnake=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(1.6,[2.8,1.3,-20.6,-.4,.9,-22.8],null,function(){ c.put(p,-.4,-21.9,PI); c.act(p,'throw'); B.r=rod(c); B.r.rotation.x=PI/2; },{up:function(q,k){ var u=Math.min(1,k*1.6); B.r.position.set(c.A.x-.3,1.25*(1-u*u)+.04,c.A.z-22.4-u*1.5); B.r.rotation.x=PI/2-Math.sin(u*PI)*.4; }}),
    sh(4.4,[1.9,.75,-22.6,-.3,.2,-24.1,1.2,.6,-22.9,-.3,.3,-24.1],['','지팡이가 뱀이 되었다! 모세가 놀라 뱀 앞에서 피하였다.'],function(){ B.r.visible=false; B.s=K.snake(c,-.3,-23.6,.5,1.15); B.s.v=.16; c.act(p,null); p.back=true; p.way=[[c.A.x-.7,c.A.z-20.4]]; p.v=2.2; sfx('hit'); },{fov:46,up:function(q,k){ B.s.up=.34*Math.min(1,k*3); B.s.f=.5+Math.sin(k*9)*.4; }}),
    sh(3.0,[1.8,1.0,-21.6,-.3,.5,-23.9,1.4,.95,-22.0,-.3,.5,-23.9],['여호와의 음성','네 손을 내밀어 그 꼬리를 잡으라.'],function(){ p.back=false; B.s.f=PI; B.s.v=0; B.s.up=0; B.s.z=-24.0; B.s.x=-.3; c.put(p,-.3,-22.55,PI); c.act(p,'work'); }),
    sh(3.0,F(p,{d:2.0,h:1.2}),['','모세가 손을 내밀어 뱀을 잡으니, 그것이 손에서 다시 지팡이가 되었다.'],function(){ B.s.g.visible=false; c.act(p,'raise'); K.chord(K.WARM,.2); })
  ],end:function(){ c.act(p,null); }}; };

  K.intro('i_moses1',['모세 · 2장','내 백성을 보내라'],[['','모세는 장인 이드로에게 돌아가 작별하고, 아내와 아들들을 데리고 애굽으로 길을 떠났다. 그의 손에는 하나님의 지팡이가 들려 있었다.'],['여호와의 음성','네 형 아론이 말을 잘한다. 그가 너를 맞으러 오고 있다. 그가 너를 대신하여 백성에게 말할 것이다.']],[[-16,7,34,2,1.5,16,-11,5.6,34,2,1.5,18],[6.4,1.8,33,3,1.3,29,5.6,1.7,32,3,1.35,29]]);
  S.aaron=function(c){ var p=c.ps, B=c.bag, a=c.npc('aaron'); return {shots:[
    sh(3.8,[5.2,1.7,30.0,3,1.2,28.8,4.8,1.65,30.0,3,1.25,28.8],['','두 형제는 서로 입을 맞추었다. 모세는 여호와께서 맡기신 모든 말씀과 이적을 아론에게 알렸다.'],function(){ c.clear(3,28.8,3); c.put(a,3,29.06,PI); c.put(p,2.94,28.56,0); c.act(a,'hug'); c.act(p,'hug'); K.chord(K.WARM,.2); })
  ],end:function(){}}; };
  S.journey=function(c){ var p=c.ps, B=c.bag, a=c.npc('aaron'); return {shots:[
    sh(5.6,[-7,2.2,29,0,1.2,24.5,-6,2.0,33.5,0,1.2,31],['','모세는 하나님의 지팡이를 손에 잡고 애굽 땅으로 돌아왔다.'],function(){ c.hour(17.6); c.clear(0,27,9); c.put(p,-.5,21,0); c.put(a,.6,20.6,0); c.go(p,[[-.5,34]],1.35); c.go(a,[[.6,34]],1.35); B.h=K.horse(c,.1,18.6,0); K.chord([0,7,12,7,16],.18); },{fov:46,fo:.5,up:function(q,k,t,dt){ B.h.z+=1.35*dt; B.h.g.position.z=B.h.z; }})
  ],end:function(){}}; };
  /* 출 7:10-13 술사들의 지팡이를 삼키다 */
  S.snakes=function(c){ var p=c.ps, B=c.bag, P0=c.npc('pharaoh'); return {shots:[
    sh(3.0,[2.9,1.6,1.6,0,1.0,-1.4,2.4,1.5,1.2,0,.9,-1.4],null,function(){ c.clear(0,-1,3.2); c.put(p,-.5,.9,PI); B.a=c.add(AAR,.5,.9,PI); c.act(B.a,'throw'); B.r=rod(c); c.act(p,'point'); },{up:function(q,k){ var u=Math.min(1,k*1.7); B.r.position.set(c.A.x+.4,1.2*(1-u*u)+.16,c.A.z+.4-u*1.5); B.r.rotation.x=PI/2; B.r.visible=u<1; if(u>=1&&!B.s){ B.s=K.snake(c,.4,-.9,.8,1.25); B.s.y=.12; B.s.v=.1; B.s.up=.3; sfx('hit'); } }}),
    sh(4.6,[-2.6,1.3,.8,.6,.2,-1.0,-2.0,1.05,.4,.6,.2,-1.0],['','아론이 바로 앞에 지팡이를 던지니 뱀이 되었다. 바로의 요술사들도 저마다 지팡이를 던지니 그것들도 뱀이 되었다.'],function(){ if(!B.s){ B.r.visible=false; B.s=K.snake(c,.4,-.9,.8,1.25); B.s.y=.12; B.s.up=.3; } B.m=[c.add(K.man(3,{name:'술사 1',tunic:0xf1ece0,cover:0x2a2018,sash:0x7a1f2a}),2.6,-1.6,-1.3),c.add(K.man(2,{name:'술사 2',tunic:0xf1ece0,cover:0x2a2018,sash:0x2f5f9a}),2.7,-.4,-1.5)]; K.acts(B.m,'throw'); B.e=[K.snake(c,1.7,-1.5,-1.2,.8,0x7a5a2a),K.snake(c,1.7,-.4,-1.6,.8,0x6a3a22)]; B.e.forEach(function(s){ s.y=.12; s.v=.12; }); },{up:function(q,k){ if(k>.55){ B.e.forEach(function(s,i){ var u=K.E((k-.55-i*.16)/.2); s.g.scale.setScalar(Math.max(.001,1-u)); }); B.s.f=1.4; B.s.up=.34; B.s.v=k<.95?.35:0; } }}),
    sh(3.8,F(P0,{d:1.9}),['','아론의 지팡이가 그들의 지팡이를 삼켰다.'],function(){ B.s.g.visible=false; c.act(P0,null); P0.ft=.5; })
  ],end:function(){ P0.ft=0; }}; };
  /* 출 7-12장 열 재앙 */
  S.plagues=function(c){ var p=c.ps, B=c.bag, P0=c.npc('pharaoh'); return {shots:[
    sh(4.6,[1.9,1.55,-1.7,-.1,1.35,1.0,1.5,1.5,-1.3,-.15,1.38,1.0],['아론','이스라엘의 하나님 여호와께서 이렇게 말씀하십니다. "내 백성을 보내라. 그들이 광야에서 내 앞에 절기를 지킬 것이다."'],function(){ c.clear(0,1,3.2); c.put(p,.65,1.9,PI); c.act(p,null); B.ar=c.add(AAR,-.35,.9,PI); c.act(B.ar,'give'); }),
    sh(4.4,[6,2.4,-1.5,-3,.1,-14,3,2.2,-2.5,-3,.1,-14],['','지팡이를 들어 나일 강을 치니, 강물이 다 피로 변하였다.'],function(){ c.to('redsea'); c.clear(0,-3,14); c.put(B.ar,60,60,0); c.put(p,-1.5,-3.6,PI); c.act(p,'raise'); var w=B.w=c.prop(new THREE.Mesh(new THREE.PlaneGeometry(120,60,60,30),K.M(0x7a1610,{roughness:.22}))); w.rotation.x=-PI/2; w.position.set(c.A.x,.42,c.A.z-36.6); var w2=c.prop(new THREE.Mesh(w.geometry,RW.waterM(0x7a0f0c,.30))); w2.rotation.x=-PI/2; w2.position.set(c.A.x,.46,c.A.z-36.6); B.w2=w2; K.chord(K.SAD,.18); },{fi:.4,fo:.3,fov:50}),
    sh(3.8,[2.6,1.1,1.8,0,.2,-1.8,2.0,.9,1.4,0,.3,-1.8],['','둘째 재앙 · 개구리가 올라와 애굽 땅을 덮었다.'],function(){ c.to('court'); B.w.visible=B.w2.visible=false; c.put(p,4,4,PI); c.act(p,null); c.fy=.12; K.frogs(c,0,-1.6,34,2.6); B.fl=K.swarm(c,0,-1,380,0x15110c,4,2.6,.022); c.act(P0,'cover'); },{fi:.3,fo:.3,fov:50}),
    sh(3.8,[-7,1.6,11,2,2.0,22,-6,1.6,12,2,1.6,22],['','일곱째 재앙 · 하늘에서 우박이 쏟아지고 불덩이가 땅에 내렸다.'],function(){ c.to('redsea'); B.fl.p.visible=false; c.clear(0,20,16); c.hour(20.5); B.rn=K.rain(c,1500); B.rn.l.material.color.set(0xffffff); B.m=K.many(c,[[-1,17],[1.6,19],[3.4,16]],mob); K.acts(B.m,'cover'); B.m.forEach(function(a,i){ c.go(a,[[a.x-c.A.x+(i-1)*3,24]],3.4); }); sfx('roar'); },{fi:.3,fo:.3,fov:52,shake:.03,up:function(q,k,t){ c.tint('#fff',(t%1.3<.09||(t%1.3>.18&&t%1.3<.24))?.55:0); }}),
    sh(3.6,[5,1.5,12,-1,1.8,24,3.4,1.5,13,-1,1.8,24],['','여덟째 재앙 · 동풍이 메뚜기 떼를 몰고 와 땅의 채소를 모두 먹어 버렸다.'],function(){ c.hour(15); B.rn.l.visible=false; B.sw=K.swarm(c,-1,20,3400,0x4a3a14,15,7); c.tint('rgba(90,70,20,.25)',1); },{fi:.3,fo:.3,fov:50}),
    sh(3.8,[2.2,1.6,-.6,0,1.35,-3.4,1.7,1.5,-1.0,0,1.35,-3.4],['','아홉째 재앙 · 사흘 동안 캄캄한 흑암이 애굽 온 땅을 덮었다. 그러나 이스라엘 자손이 사는 곳에는 빛이 있었다.'],function(){ c.to('court'); B.sw.p.visible=false; c.act(P0,'cover'); c.tint('radial-gradient(circle at 50% 48%,rgba(0,0,0,.45) 0%,rgba(0,0,0,.94) 46%)',1); },{fi:.3,fo:.4}),
    sh(5.6,[1.9,1.6,17.6,0,1.45,22,1.0,1.55,18.3,0,1.45,22],['','한밤중, 여호와께서 애굽 땅을 지나가셨다. 그러나 문에 피가 발린 집은 넘어가셨다.'],function(){ c.to('redsea'); c.tint('',0); c.hour(22); c.clear(0,22,9); c.put(p,14,30,0); K.lamp(c,-1.6,2.2,19.2,1.5,9); var st=K.M(0xc9b48a), wd=K.M(0x6a4522), bl=K.M(0x7a0a08,{roughness:.35}), g=new THREE.Group(); c.prop(g); g.position.set(c.A.x,groundY(c.A.x,c.A.z+22),c.A.z+22); [[-2.3,3.2],[2.3,3.2]].forEach(function(q){ K.me(new THREE.BoxGeometry(3.4,3.1,.4),st,q[0],1.55,0,g); }); K.me(new THREE.BoxGeometry(8,.9,.4),st,0,2.7,0,g); [-.62,.62].forEach(function(x){ K.me(new THREE.BoxGeometry(.16,2.25,.5),wd,x,1.12,0,g); for(var i=0;i<4;i++){ var b=K.me(new THREE.BoxGeometry(.13,.26+.12*(i%2),.02),bl,x,1.0+i*.32,-.26,g); b.rotation.z=(i%2?.05:-.06); } }); K.me(new THREE.BoxGeometry(1.42,.18,.5),wd,0,2.28,0,g); for(var i=0;i<4;i++) K.me(new THREE.BoxGeometry(.30,.11,.02),bl,-.48+i*.32,2.28+(i%2)*.02,-.26,g); K.me(new THREE.BoxGeometry(5,3,.1),K.M(0x8a6a44),0,1.5,3,g); var l=new THREE.PointLight(0xffb060,1.6,8,2); l.position.set(0,1.7,1.4); g.add(l); B.fm=[c.add(K.man(1),-.32,23.2,PI),c.add(K.woman(2),.34,23.3,PI),c.add(K.kid(1),.02,22.95,PI)]; c.act(B.fm[0],'pray'); K.chord(K.SAD,.2); },{fi:.5,fo:.6})
  ],end:function(){ c.act(P0,null); c.tint('',0); }}; };
  /* 출 12:31-42, 13:21 출애굽 */
  S.exodus=function(c){ var p=c.ps, B=c.bag, P0=c.npc('pharaoh'); return {shots:[
    sh(3.6,F(P0,{d:1.9}),['바로','너희와 이스라엘 자손은 일어나 내 백성 가운데서 떠나라. 너희 말대로 가서 여호와를 섬기라!'],function(){ c.act(P0,'point'); }),
    sh(6.4,[11,5.2,3,0,1.0,16,9,4.2,4,0,1.0,12],['','이스라엘 자손이 애굽을 떠났다. 애굽에 산 지 사백삼십 년 만이었다.'],function(){ c.to('redsea'); c.act(P0,null); c.hour(8); c.clear(0,14,26); c.put(p,0,9,PI); c.go(p,[[0,-2]],1.2); B.m=[]; for(var i=0;i<16;i++) B.m.push(c.add(mob(i),-3.2+(i%4)*2.1+Math.sin(i*3)*.5,12+Math.floor(i/4)*2.4+Math.cos(i*2)*.4,PI)); K.march(c,B.m,0,-12,1.2); B.a=[K.beast(c,'goat',-4.6,13,PI),K.beast(c,'goat',-5.3,15,PI),K.beast(c,'camel',5.2,18,PI,1,{pack:1})]; B.a.forEach(function(o){ o.v=1.2; }); K.chord(K.WARM,.22); },{fi:.4,fov:50}),
    sh(5.0,[-4.6,1.4,14,1,3.6,-2,-3.8,1.3,12,1,4.4,-3],['','여호와께서 낮에는 구름 기둥으로 그들 앞에서 길을 인도하셨다.'],function(){ B.cl=[]; for(var i=0;i<13;i++) B.cl.push(K.cloud(c,1.5+Math.sin(i*1.9)*.8,1.5+i*1.9,-14,6.5+i*.25,0xffffff,.8)); },{fo:.6,fov:52,up:function(q,k,t){ B.cl.forEach(function(s,i){ s.position.x=c.A.x+1.5+Math.sin(i*1.9+t*.6)*.8; }); }})
  ],end:function(){}}; };

  /* 출 14장 병거의 추격 */
  S.i_moses2=function(c){ var p=c.ps, B=c.bag; return {shots:[
    sh(4.8,[17,8,28,0,1,-6,12,6.5,24,0,1,-8],['','이스라엘 자손이 애굽을 떠나 홍해 앞 비하히롯에 진을 쳤다.'],function(){ K.chord(K.WARM,.16); },{title:['모세 · 3장','홍해'],fi:1,fov:50}),
    sh(5.2,[4.4,1.3,20,-1.5,1.5,33,3.6,1.1,20,-1.0,1.2,31],['','그때 바로가 마음을 바꾸어, 병거들을 이끌고 뒤쫓아 왔다!'],function(){ c.clear(0,34,16); B.c=[[-3.6,46],[0,43.5],[3.8,47],[-7.6,50],[7.4,51]].map(function(q,i){ var o=K.chariot(c,q[0],q[1],PI,i===1?K.PHA:K.guard(i)); o.v=5.0; return o; }); sfx('roar'); },{fov:44,shake:.03,up:function(q,k,t){ var n=Math.floor(t*7); if(n!==B.n){ B.n=n; var o=B.c[n%5]; burst(c.A.x+o.x,.3,c.A.z+o.z+1,0xcbb48c,8,2.4); } }}),
    sh(4.0,[-2.6,1.6,6.2,1.4,1.2,10.5,-1.9,1.55,6.6,1.4,1.2,10.5],['','백성이 몹시 두려워하고 있다.'],function(){ B.c.forEach(function(o){ o.v=0; o.y=-40; }); B.m=[]; var a; while(B.m.length<8&&(a=c.near(1,10,8))) B.m.push(a); B.m.forEach(function(a,i){ c.act(a,i%3===0?'cover':i%3===1?'talk':null); }); },{shake:.01})
  ],end:function(){}}; };
  /* 바다가 덮은 뒤: 병거가 물에 잠기고, 미리암이 소고를 들다 (출 14:26-15:21) */
  var _close=S.close; S.close=function(c){ var d=_close(c), p=c.ps, B=c.bag, u1=d.shots[1].up; d.shots[0].sub=['','새벽에 여호와께서 구름 기둥 가운데서 애굽 군대를 어지럽게 하시고, 병거 바퀴를 벗겨 달리기 어렵게 하셨다.'];
    d.shots[0].on=(function(f){ return function(){ f(); B.c=[[-1.3,-9],[1.4,-11.5],[-1.2,-14]].map(function(q,i){ var o=K.chariot(c,q[0],q[1],PI,i===2?K.PHA:K.guard(i)); o.v=1.6; return o; }); }; })(d.shots[0].on);
    d.shots[0].cam=[2.2,2.1,-35.8,-.2,1.0,-22]; d.shots[0].to=[2.0,1.9,-35.4,-.2,.9,-20]; d.shots[0].fov=46; d.shots[0].t=3.6;
    d.shots[1].up=function(q,k,t,dt){ u1(q,k,t,dt); B.c.forEach(function(o){ o.v=Math.max(0,1.6-k*4); if(k>.3) o.y=-6*K.E((k-.3)/.4); }); };
    d.shots.push(sh(6.0,[3.4,1.6,-37.6,-.2,1.2,-34.4,2.6,1.5,-37.9,-.2,1.2,-34.4],['미리암','여호와를 찬송하라. 그는 높고 영화로우심이요, 말과 그 탄 자를 바다에 던지셨음이로다!'],function(){ c.put(p,2.6,-32.4,PI); c.act(p,'clap'); B.w=K.many(c,[[-.2,-34.6],[-1.6,-33.8],[1.1,-33.7],[-2.8,-34.6],[-.6,-32.8]],function(i){ return K.woman(i); }); K.acts(B.w,'dance'); var g=new THREE.Group(); c.prop(g); var t=K.me(new THREE.CylinderGeometry(.17,.17,.05,20),K.M(0xe6d2a8),0,0,0,g); t.rotation.x=PI/2; K.inHand(c,B.w[0],g,'Right',0,.1,.05); K.chord([0,4,7,12,7,12,16],.24); },{fov:44,fo:.6}));
    return d; };
})();
