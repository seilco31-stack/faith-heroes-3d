/* ---------- 장면 대본: 숫자는 그 땅의 중심에서 잰 자리 [카메라 x,높이,z, 바라보는 곳 x,높이,z] ---------- */
if(CINE) (function(){
  var S=CINE.S, PI=Math.PI, L=function(a,b,k){ return a+(b-a)*k; }, E=CINE.ease;

  /* 요셉: 형들이 붙잡아 채색옷을 벗기고 구덩이에 던진다 (창 37:18-24) */
  function brothers(c){ var B=c.bag; B.ju=c.npc('judah'); B.b=[[-6,-20],[2,-22],[5,-19],[-1,-18]].map(function(p){ return c.near(p[0],p[1],2.5); }).filter(Boolean); while(B.b.length<4) B.b.push(c.add({name:'형 '+B.b.length,tunic:[0x7a8fa6,0x6f7f55,0x8a5a3a,0x9a8a6a][B.b.length],hair:0x2a1c12,beard:true},[-6,2,5,-1][B.b.length],[-20,-22,-19,-18][B.b.length],0));
    (makeFigure.all||[]).forEach(function(f){ if(f===player||!f.g.visible||c.L.some(function(a){ return a.f===f; })) return; var x=f.g.position.x-c.A.x, z=f.g.position.z-c.A.z; if(x>-20&&x<9&&z<-15){ f.g.visible=false; c.undo.push(function(){ f.g.visible=true; }); } }); }
  function coatOff(c){ if(c.bag.off) return; c.bag.off=1; equip.cloth='linen'; if(!has('linen')) addItem('linen',1); if(has('coat')) addItem('coat',-1); applyEquip(); sfx('step'); }
  S.pit=function(c){ var p=c.ps, B=c.bag; return {shots:[
    {t:3.4,cam:[4.4,2.0,-14.6,.1,1.1,-20],to:[3.0,1.6,-16.0,0,1.2,-20.2],sub:['형들','저기 꿈꾸는 자가 오는도다!'],on:function(){ brothers(c); c.put(p,0,-19.6,PI); c.put(B.ju,-.5,-21.6,0); c.act(B.ju,'point'); var b=B.b; c.go(b[0],[[-1.35,-20.1]],1.7); c.go(b[1],[[1.15,-21.0]],1.2); c.go(b[2],[[1.3,-19.2]],1.7); c.go(b[3],[[-.7,-18.2]],.6); },up:function(){ B.b.forEach(function(a){ if(!a.way.length) c.look(a,0,-19.6); }); }},
    {t:3.2,fov:36,cam:[-.75,1.62,-21.9,.05,1.42,-19.6],to:[-.55,1.60,-21.6,.05,1.42,-19.6],sub:['형들','자, 그를 죽여 구덩이에 던지고, 사나운 짐승이 잡아먹었다고 하자. 그의 꿈이 어찌 되나 보자.'],on:function(){ c.act(B.ju,null); c.put(B.ju,-3.2,-22.6,.7); c.act(p,'held'); var b=B.b; c.put(b[0],-.72,-19.72,PI/2+.1); c.act(b[0],'grab'); c.put(b[2],.72,-19.5,-PI/2+.1); c.act(b[2],'grab'); c.put(b[1],2.4,-22.2,0); c.put(b[3],.3,-18.2,PI); },up:function(q,k){ if(k>.5) coatOff(c); }},
    {t:3.4,fov:36,cam:[-.3,1.6,-20.6,1.75,1.42,-22.7],to:[0,1.58,-20.9,1.75,1.42,-22.7],sub:['르우벤','우리가 그의 목숨을 해하지는 말자. 피를 흘리지 말고 이 광야의 구덩이에 던지라.'],on:function(){ coatOff(c); c.put(B.b[1],1.75,-22.7,-.6); c.act(B.b[1],'talk'); c.put(B.b[0],-1.6,-19.4,PI); c.put(B.b[2],-2.6,-19.2,PI); }},
    {t:3.7,cam:[5.4,1.5,-20.6,0,1.0,-21.8],to:[4.3,2.1,-23.4,0,.7,-25.6],sub:null,on:function(){ var b=B.b; c.act(b[1],null); c.put(b[1],-2.4,-23.8,PI/2); c.put(b[3],-1.9,-20.4,PI); c.go(b[3],[[-2.2,-24.6]],1.1,1.2); c.put(p,0,-20.7,0); p.back=true; p.way=[[c.A.x,c.A.z-24.75]]; p.v=1.16; c.put(b[0],-.66,-20.85,PI); c.put(b[2],.66,-20.85,PI); c.act(b[0],'grab'); c.act(b[2],'grab'); [b[0],b[2]].forEach(function(a,i){ c.go(a,[[i?.66:-.66,-24.75]],1.16,i?-PI/2-.4:PI/2+.4); }); }},
    {t:1.5,fov:50,still:1,cam:[2.6,1.7,-29.6,0,.5,-25.9],to:[2.3,1.9,-29.2,0,-1.2,-26.8],on:function(){ p.back=false; c.put(p,0,-24.85,0); c.act(p,'drop'); c.act(B.b[0],'grab'); c.act(B.b[2],'grab'); },up:function(q,k){ p.z=c.A.z+L(-24.85,-27.1,Math.min(1,k*1.7)); var u=Math.max(0,k-.16)/.62; p.y=k<.16?k*1.2:Math.max(-CINE.PITD,.19-u*u*3.6); if(p.y<=-CINE.PITD&&!B.hit){ B.hit=1; sfx('step'); shake(.14,.3); burst(p.x,-3,p.z,0xb09a78,14,2); } }},
    {t:3.4,fov:58,cam:[1.05,-1.35,-28.2,-.1,-2.75,-26.9],to:[.85,-1.55,-28.05,-.1,-2.7,-26.9],sub:['','형들이 요셉의 옷, 곧 그가 입은 채색옷을 벗기고 그를 잡아 구덩이에 던졌다. 구덩이는 비어 물이 없었다.'],on:function(){ p.y=-CINE.PITD; c.put(p,-.1,-26.9,2.4); c.act(p,'slump'); B.b.concat(B.ju).forEach(function(a,i){ if(!a) return; c.act(a,'look'); c.put(a,[-1.75,-.6,.55,1.7,-2.4][i],[-24.85,-24.35,-24.35,-24.85,-25.6][i],PI+[-.5,-.1,.1,.5,-.9][i]); }); }},
    {t:3.8,fov:64,cam:[.55,-2.35,-28.25,-.2,-.6,-26.0],to:[.5,-2.45,-28.2,-.2,-.35,-26.0],sub:null,on:function(){ c.put(p,-.25,-27.1,.12); c.act(p,'up'); }}
   ],end:function(){ coatOff(c); p.y=-CINE.PITD; c.put(p,0,-27,0); }}; };

  /* 요셉: 미디안 상인들에게 은 이십에 팔려 애굽으로 끌려간다 (창 37:25-28, 39:2) */
  S.sold=function(c){ var p=c.ps, B=c.bag, D=-CINE.PITD; function cam3(i,x,z){ var o=B.cm[i]; o.x=x; o.z=z; } function walk(dt,v){ if(!B.cm) return; B.cm.forEach(function(o){ o.x+=v*dt; o.g.position.set(c.A.x+o.x,groundY(c.A.x+o.x,c.A.z+o.z),c.A.z+o.z); o.g.rotation.y=v>=0?PI/2:-PI/2; o.R.pose(dt,Math.abs(v),null); }); }
    function caravan(){ B.cm=[0,1,2].map(function(i){ var g=new THREE.Group(); c.prop(g); var o={g:g,x:-20-i*4.2,z:-28.2+(i%2)*.5}; try{ o.R=BST.make('camel',{pack:1}); g.add(o.R.g); BST.saddle(o.R); }catch(e){ o.R={pose:function(){}}; } return o; });
      B.mm=[{tunic:0x2f4a6a,cover:0xe9e0cf,mantle:0x7a2f22,sash:0xc9973c},{tunic:0x7a3f22,cover:0x9a3d2f,mantle:0x2f3f3a},{tunic:0x9a8a6a,cover:0x54657a}].map(function(o,i){ o.name='미디안 상인 '+i; o.beard=true; o.hair=0x1c1410; return c.add(o,-18.2-i*4.2,-27.0,PI/2); }); }
    return {shots:[
    {t:4.0,fov:58,cam:[1.15,-1.25,-28.15,-.05,-2.4,-26.95],to:[.85,-1.7,-27.95,-.05,-2.35,-26.95],sub:['','그러나 하나님은 그곳에도 계셨다.'],on:function(){ brothers(c); caravan(); p.y=D; c.put(p,-.05,-26.95,2.3); c.act(p,'kneel'); B.b.forEach(function(a,i){ c.put(a,[-3.4,-2.6,3.0,4.0][i],[-23.4,-22.2,-22.6,-21.4][i],[-1.2,-1.4,-1.5,-1.6][i]); }); c.put(B.ju,-3.9,-24.6,-PI/2); },up:function(q,k,t,dt){ walk(dt,0); }},
    {t:4.8,cam:[-1.9,1.75,-22.4,-9,1.35,-26.6],to:[-2.2,1.7,-22.9,-8,1.35,-26.8],sub:['유다','저기 애굽으로 가는 이스마엘 상인들이 온다. 아우를 죽여 무슨 유익이 있겠느냐? 그는 우리 형제다. 상인들에게 팔자.'],on:function(){ c.act(B.ju,'point'); B.mm.forEach(function(a){ c.go(a,[[(a.x-c.A.x)+6.2,-27.0]],1.25); }); },up:function(q,k,t,dt){ walk(dt,1.25); if(k>.6) c.act(B.ju,'talk'); }},
    {t:4.0,fov:46,cam:[2.5,3.5,-23.9,-.1,-1.3,-26.4],to:[3.2,2.0,-22.6,0,.7,-25.2],on:function(){ var b=B.b; c.act(B.ju,null); c.put(b[2],-.5,-23.7,PI); c.put(b[3],.55,-23.1,PI); c.act(b[2],'pull'); c.act(b[3],'pull'); c.put(b[0],-2.8,-23.8,PI/2+.6); c.put(b[1],-3.4,-22.4,PI/2+.4); c.put(p,0,-25.75,0); c.act(p,'grab'); var r=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,1,6),lam(0x5a4224)); r.castShadow=true; B.rope=c.prop(r); },
      up:function(q,k,t,dt){ walk(dt,0); var u=E(Math.min(1,k/.8)); p.y=L(D,0,u); p.z=c.A.z+L(-25.75,-24.75,E((k-.72)/.28)); var a=new THREE.Vector3(c.A.x-.35,1.02,c.A.z-24.1), b=new THREE.Vector3(p.x,p.y+1.18,p.z+.42), d=b.clone().sub(a), l=d.length(); B.rope.position.copy(a).addScaledVector(d,.5); B.rope.scale.y=l; B.rope.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); B.rope.visible=k<.86; if(k>.86) c.act(p,'bound'); }},
    {t:4.0,fov:34,cam:[-3.55,1.62,-21.3,-4.25,1.28,-24.6],to:[-3.75,1.6,-21.7,-4.25,1.28,-24.6],sub:null,on:function(){ c.act(p,'bound'); p.y=0; c.put(p,-2.0,-26.4,-PI/2); c.put(B.ju,-3.62,-24.6,-PI/2); c.act(B.ju,'give'); c.put(B.mm[0],-4.9,-24.6,PI/2); c.act(B.mm[0],'give'); B.b.forEach(function(a,i){ c.act(a,null); c.put(a,[-1.6,-1.0,-.4,.4][i],[-25.0,-24.2,-23.2,-24.6][i],-PI/2); }); var g=new THREE.Mesh(new THREE.SphereGeometry(.062,14,10),lam(0x2c1a0c)); g.scale.set(1,1.15,1); g.castShadow=true; B.bag=c.prop(g); sfx('coin'); },up:function(q,k,t,dt){ walk(dt,0); var a=(k<.45?B.ju:B.mm[0]).f, h=a.real&&a.real.W.B.RightHandMiddle1; if(h){ h.getWorldPosition(B.bag.position); B.bag.position.y+=.03; } }},
    {t:5.6,cam:[1.4,1.8,-21.4,-6,1.1,-26.8],to:[2.6,4.6,-18.6,-11,.8,-27.4],sub:['','형들이 요셉을 구덩이에서 끌어올려 은 이십에 이스마엘 사람에게 팔았다. 그들은 요셉을 애굽으로 끌고 갔다.'],on:function(){ B.bag.visible=false; c.act(B.ju,null); c.look(B.ju,-12,-27); cam3(0,-9.2,-28.2); cam3(1,-13.4,-27.7); cam3(2,-17.6,-28.2); c.put(p,-6.6,-27.8,-PI/2); c.go(p,[[-16,-27.8]],1.2); B.mm.forEach(function(a,i){ c.act(a,null); c.put(a,[-5.0,-10.8,-15.2][i],[-26.9,-26.4,-26.4][i],-PI/2); c.go(a,[[a.x-c.A.x-9,a.z-c.A.z]],1.2); }); },up:function(q,k,t,dt){ walk(dt,-1.2); }},
    {t:4.0,fov:36,cam:function(q,k){ var x=p.x-c.A.x; return [x-2.6+k*.3,1.5,-26.7,x+.1,1.38,-27.8]; },sub:['','형들은 요셉의 옷에 숫염소의 피를 적셔 아버지에게 보냈다. 야곱은 옷을 찢고 여러 날 슬퍼하였다.'],on:function(){ c.put(p,-8,-27.8,-PI/2); c.go(p,[[-16,-27.8]],1.2); c.put(B.mm[0],-6.2,-27.2,-PI/2); c.go(B.mm[0],[[-15,-27.2]],1.2); cam3(0,-13.6,-28.4); cam3(1,-17.8,-27.7); cam3(2,-32,-28); },up:function(q,k,t,dt){ walk(dt,-1.2); }}
   ],end:function(){ p.y=0; }}; };

  /* 모세: 불붙은 떨기나무 */
  if(CHAR_ID==='moses'&&RW) (function(){ var A=AREAS.midian, x=A.x, z=A.z-27, L=[]; [[0,0,.36,0],[.75,-.35,.27,2.1],[-.7,-.25,.29,4.0],[.15,.6,.21,5.2]].forEach(function(q){ L.push({x:x+q[0],z:z+q[1],y:-.75*q[2]/.36,s:q[2],ry:q[3],own:1}); }); RW.model('tree',function(p){ RW.plant(p,L,{leaf:0xc9b070,wind:.01,cast:1,far:200}); });
    fires.forEach(function(f){ if(Math.hypot(f.fl.parent.position.x-x,f.fl.parent.position.z-z)>.1) return; f.sc=1; [[0,.5,.1,2.0,2.6],[.75,.2,-.2,1.3,1.8],[-.75,.25,-.1,1.4,2.0],[.2,.0,.7,1.0,1.3],[-.35,1.2,.2,1.1,1.6],[.4,1.1,.25,1.0,1.5]].forEach(function(q){ var m=flameMesh(q[3],q[4]); m.position.set(q[0],q[1]-.5,q[2]); f.fl.add(m); }); }); })();
  S.bush=function(c){ var p=c.ps; return {shots:[
    {t:4.2,cam:[2.7,1.9,-14.6,-.2,1.2,-24],to:[1.7,1.75,-17.2,-.2,1.2,-26],sub:['모세','내가 돌이켜 가서 이 큰 광경을 보리라. 떨기나무가 어찌하여 타지 않는가?'],on:function(){ c.put(p,-.5,-17.6,PI); c.go(p,[[-.3,-21.8]],1.0,PI); }},
    {t:3.4,fov:36,cam:[1.5,.8,-22.4,0,1.0,-27],to:[1.0,.9,-23.3,0,1.15,-27]},
    {t:3.0,fov:34,cam:[1.1,1.35,-24.2,-.3,1.5,-21.8],to:[.8,1.4,-23.9,-.3,1.5,-21.8]}
   ],end:function(){ c.put(p,-.3,-22.2,PI); }}; };

  /* 모세: 홍해가 갈라지고 다시 합쳐진다 */
  function sea(k){ (RW.seaW||[]).forEach(function(o){ if(o.userData.y0==null) o.userData.y0=o.position.y; o.position.y=o.userData.y0-6.6*(1-k); }); }
  S.sea=function(c){ var p=c.ps; return {shots:[
    {t:3.8,fov:40,cam:[1.9,1.0,-8.2,-.1,1.55,-3.6],to:[1.5,.9,-7.6,-.1,1.6,-3.6],sub:['모세','두려워하지 말고 가만히 서서, 여호와께서 오늘 너희를 위하여 행하시는 구원을 보라.'],on:function(){ c.put(p,0,-3.7,PI); },up:function(q,k){ if(k>.25) c.act(p,'raise'); }},
    {t:5.4,fov:50,shake:.035,cam:[7.5,4.6,5.5,-.5,.4,-16],to:[4.5,7.2,4.2,0,.2,-18],on:function(){ sea(0); c.fx(); },up:function(q,k){ sea(E(k/.85)); }},
    {t:4.2,fov:56,cam:[.9,1.5,-6.0,0,2.0,-22],to:[.4,1.6,-10.5,0,2.0,-28],sub:['','여호와께서 큰 동풍이 밤새도록 불게 하시니, 바닷물이 물러가 바다가 마른 땅이 되고 물이 갈라졌다.'],on:function(){ sea(1); c.act(p,null); c.put(p,-1.1,-5.2,PI); }}
   ],end:function(){ sea(1); c.put(p,0,-4.2,PI); }}; };
  S.close=function(c){ var p=c.ps; return {shots:[
    {t:3.0,fov:40,cam:[1.6,1.2,-28.6,0,1.6,-33.2],to:[1.3,1.1,-29.2,0,1.6,-33.2],on:function(){ c.put(p,0,-33.4,0); c.act(p,'raise'); sea(1); }},
    {t:4.6,fov:50,shake:.04,cam:[3.6,4.6,-41,-.4,.6,-20],to:[3.0,5.6,-42,-.4,.4,-20],sub:['','모세가 손을 바다 위로 내밀자, 새벽에 바닷물이 다시 원래대로 흘렀다.'],up:function(q,k){ sea(1-E(k/.75)); if(k>.75) c.fx(); }},
    {t:3.4,fov:38,cam:[2.4,1.5,-30.6,0,1.45,-33.4],to:[2.0,1.5,-30.9,0,1.45,-33.4],sub:['','백성이 여호와를 두려워하며, 여호와와 그의 종 모세를 믿었다.'],on:function(){ c.act(p,'pray'); }}
   ],end:function(){ sea(1); }}; };

  /* 여호수아: 요단 물이 멈추고, 여리고 성벽이 무너진다 */
  S.river=function(c){ var p=c.ps, B=c.bag; return {shots:[
    {t:4.0,cam:[4.4,1.5,-14.6,-.2,1.1,-9.4],to:[3.4,1.3,-15.2,-.2,1.0,-10.8],sub:['여호수아','언약궤를 멘 제사장들의 발바닥이 요단 물을 밟고 멈추면, 위에서 흘러내리던 물이 끊어지고 쌓여 설 것이다.'],on:function(){ B.pr=c.npc('priest'); c.put(p,-1.8,-8.4,PI); c.act(p,'point'); if(B.pr){ c.put(B.pr,0,-7.2,PI); c.go(B.pr,[[0,-11.6]],1.05,PI); } }},
    {t:5.2,fov:50,shake:.03,cam:[-6.5,4.6,-7,4,-.2,-16.8],to:[-8,5.4,-7.4,8,.6,-17],sub:['','언약궤를 멘 제사장들의 발이 물가에 잠기자, 위에서 흘러내리던 물이 멀리 아담 성읍 곁에서 멈추어 둑처럼 일어섰다.'],on:function(){ c.act(p,null); B.w=RW.wat('shittim',-17); if(B.w){ B.y=B.w.o.position.y; c.undo.push(function(){ B.w.o.position.y=B.y; }); var g=new THREE.Mesh(new THREE.BoxGeometry(30,5.2,11.5,10,4,10),RW.waterM(0x1f5a60,.93)); B.h=c.prop(g); g.position.set(c.A.x+38,-3,c.A.z-17); } sfx('roar'); },up:function(q,k){ if(!B.w) return; B.w.o.position.y=B.y-1.6*E(k/.8); B.h.position.y=L(-3,1.5,E(k/.9)); if(k>.8) c.fx(); }},
    {t:3.4,cam:[2.4,1.7,-7.2,-.6,.9,-14],to:[1.8,1.7,-8.2,-.6,.9,-16],on:function(){ c.fx(); }}
   ],end:function(){}}; };
  function folk(c,n,x,z,r){ var o=[], a; while(o.length<n&&(a=c.near(x,z,r))) o.push(a); return o; }
  S.fall=function(c){ var p=c.ps, B=c.bag; return {shots:[
    {t:3.6,fov:38,cam:[1.7,1.3,19.2,-.1,1.5,22.4],to:[1.3,1.25,19.6,-.1,1.5,22.4],sub:['여호수아','외치라! 여호와께서 너희에게 이 성을 주셨다!'],on:function(){ c.put(p,0,22.4,PI); c.act(p,'raise'); B.f=folk(c,8,0,28,9); B.f.forEach(function(a){ c.look(a,0,10); }); }},
    {t:2.4,cam:[4.5,1.7,22.6,0,1.3,28],to:[3.6,1.6,22.9,0,1.3,28],on:function(){ B.f.forEach(function(a){ c.act(a,'cheer'); }); sfx('roar'); }},
    {t:5.4,fov:52,shake:.10,cam:[7.5,2.6,24,-.5,2.6,10],to:[6.2,3.4,22,-.5,1.8,8],on:function(){ c.fx(); },up:function(q,k,t){ var n=Math.floor(t*9); if(n!==B.n&&k<.75){ B.n=n; var a=Math.random()*6.28; burst(c.A.x+Math.cos(a)*11,.6+Math.random()*2,c.A.z+Math.sin(a)*11,0xcbb48c,14,4); } }},
    {t:3.0,fov:40,cam:[-1.9,1.7,25.2,.2,1.3,12],to:[-1.5,1.8,24.4,.2,1.3,12],sub:['','백성이 나팔 소리를 듣고 크게 소리 질러 외치니, 성벽이 무너져 내렸다.'],on:function(){ c.act(p,null); }}
   ],end:function(){}}; };

  /* 엘리야: 제단에 불이 내린다 */
  S.fire=function(c){ var p=c.ps, B=c.bag; return {shots:[
    {t:4.4,fov:38,cam:[1.7,1.0,-6.4,-.1,1.5,-3.4],to:[1.4,.95,-6.0,-.1,1.55,-3.4],sub:['엘리야','아브라함과 이삭과 이스라엘의 하나님 여호와여, 주께서 이스라엘 가운데 하나님이신 것과 내가 주의 종인 것과 내가 주의 말씀대로 이 모든 일을 한 것을 오늘 알게 하옵소서.'],on:function(){ c.put(p,0,-3.4,PI); c.act(p,'pray'); }},
    {t:4.6,fov:52,shake:.06,cam:[6.8,1.9,1.2,-.4,3.2,-8],to:[6.0,1.7,.2,-.4,2.0,-8],on:function(){ B.g=[[3.6,34],[2.4,40],[5.0,26]].map(function(q,i){ var m=flameMesh(q[0]*1.25,q[1]); c.prop(m); m.position.set(c.A.x+(i-1)*.25,60,c.A.z-8+i*.05); return m; }); var s=B.s=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xffb060,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,transparent:true,opacity:0,fog:false})); s.scale.set(11,11,1); s.position.set(c.A.x,2.6,c.A.z-8); c.prop(s); },up:function(q,k,t){ var y=L(60,0,Math.min(1,t/.35)), g=1-E((k-.5)/.35); B.g.forEach(function(m,i){ var h=[34,40,26][i]; m.position.y=.5+y; m.scale.set(Math.max(.01,g),1,1); m.visible=g>.02; }); B.s.material.opacity=t>.3?(.42*g+.16)*(.88+.12*Math.sin(t*37)):0; if(t>.33) c.fx(); }},
    {t:4.0,cam:[2.6,1.8,9.5,0,.8,17],to:[1.8,1.6,10.6,0,.8,17],sub:['백성','여호와 그는 하나님이시로다! 여호와 그는 하나님이시로다!'],on:function(){ folk(c,9,0,17,11).forEach(function(a){ c.look(a,0,-8); c.act(a,'bow'); }); }}
   ],end:function(){}}; };

  /* 다니엘: 사자들이 잠잠해진다 */
  S.calm=function(c){ var p=c.ps, B=c.bag; return {shots:[
    {t:3.8,fov:46,cam:[1.6,.9,-2.9,0,.95,-.5],to:[1.3,.85,-2.6,0,.95,-.5],sub:null,on:function(){ c.put(p,0,-.5,PI); c.act(p,'kneel'); /* 사자는 다니엘 뒤와 옆에: 앞을 가리지 않게 */ var i=0, Lp=[[-1.9,1.5],[2.5,1.2],[.5,3.2]]; enemies.forEach(function(e){ if(e.kind!=='lion'||Math.hypot(e.x-c.A.x,e.z-c.A.z)>14||i>2) return; e.x=e.tx=c.A.x+Lp[i][0]; e.z=e.tz=c.A.z+Lp[i][1]; e.wait=9; e.g.position.x=e.x; e.g.position.z=e.z; i++; }); }},
    {t:5.2,fov:46,cam:[2.3,1.05,-3.9,0,.62,-.64],to:[2.0,1.0,-3.4,0,.64,-.64],sub:['','그때 하나님께서 천사를 보내셨다.'],on:function(){ c.fx(); B.g=c.prop(new THREE.Sprite(new THREE.SpriteMaterial({map:GLOW,color:0xffdf9a,blending:THREE.AdditiveBlending,depthTest:false,depthWrite:false,transparent:true,opacity:0,fog:false}))); B.g.scale.set(8,8,1); B.g.position.set(c.A.x,1.6,c.A.z-1.6); B.l=c.prop(new THREE.PointLight(0xffdf9a,0,12,2)); B.l.position.set(c.A.x,3,c.A.z-.6); },up:function(q,k){ B.g.material.opacity=.42*Math.min(1,k*3); B.l.intensity=1.6*Math.min(1,k*3); }}
   ],end:function(){}}; };
})();
