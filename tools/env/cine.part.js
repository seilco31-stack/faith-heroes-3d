/* ===== 이야기 연출: 컷신, 대화 카메라, 길 안내 ===== */
var CINE=(function(){
  var S=Math.sin, C=Math.cos, PI=Math.PI, cur=null, SC={}, fov0=0, pitF=false, PITD=3.2;
  var st=document.createElement('style'); st.textContent='#cine{position:fixed;inset:0;z-index:40;pointer-events:none;display:none}#cine i{position:absolute;left:0;right:0;height:0;background:#000;transition:height .45s ease}#cine .a{top:0}#cine .b{bottom:0}body.cine #cine{display:block}#cine.in i{height:11vh}'+
    '#plagueTag{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 13vh);transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:7px;color:#fff;font:700 clamp(16px,2.2vw,22px) var(--serif);text-shadow:0 1px 4px #000;white-space:nowrap;transition:opacity .3s}#plagueTag span{display:flex;gap:6px}#plagueTag em{width:9px;height:9px;border-radius:50%;border:1px solid rgba(255,255,255,.75);background:rgba(0,0,0,.35)}#plagueTag em.on{background:#d8b46a}#plagueTag em.now{transform:scale(1.35);background:#ffe6a8}'+
    '#cineSub{position:absolute;left:50%;bottom:calc(11vh + 14px);transform:translateX(-50%);width:min(760px,88vw);text-align:center;color:#fff;font-size:clamp(16px,2.1vw,23px);line-height:1.5;text-shadow:0 1px 3px #000,0 0 10px rgba(0,0,0,.8);word-break:keep-all}#cineSub b{color:#ffd98a;margin-right:.5em;font-weight:700}'+
    '#cineSkip{position:absolute;left:max(14px,env(safe-area-inset-left));top:calc(11vh + 10px);pointer-events:none;opacity:0;transition:opacity .3s;overflow:hidden;background:rgba(0,0,0,.45);color:#fff;border:1px solid rgba(255,255,255,.45);border-radius:20px;padding:9px 16px;font-size:14px;min-height:40px}#cineSkip.on{pointer-events:auto;opacity:1}#cineSkip:before{content:"";position:absolute;left:0;top:0;bottom:0;width:0;background:rgba(255,216,74,.55)}#cineSkip.hold:before{width:100%;transition:width .7s linear}'+
    '#cineBlack,#cineTint{position:absolute;inset:0;opacity:0;height:auto!important}#cineBlack{background:#000}#cine.dream #cineTint{opacity:1;background:radial-gradient(ellipse at center,rgba(255,244,214,0) 38%,rgba(222,232,255,.55) 72%,rgba(240,244,255,.95) 100%)}#cineTitle{position:absolute;left:0;right:0;top:38%;text-align:center;color:#fff;opacity:0;text-shadow:0 2px 8px #000,0 0 24px rgba(0,0,0,.7);font-size:clamp(28px,5vw,58px);font-weight:700;letter-spacing:.06em}#cineTitle small{display:block;font-size:max(14px,.36em);color:#ffd98a;letter-spacing:.3em;margin-bottom:.5em}body.cine>*:not(#view):not(canvas):not(#cine):not(#fade):not(#mid){visibility:hidden!important}body.cine #hint,body.cine #thought,body.cine #enemy{display:none!important}'+
    '#goalTag{position:fixed;left:0;top:0;z-index:4;pointer-events:none;display:none;color:#ffe9a8;font-size:13px;font-weight:700;text-align:center;text-shadow:0 1px 3px #000,0 0 6px #000;white-space:nowrap}#goalTag:before{content:"";display:block;width:11px;height:11px;margin:0 auto 5px;background:#ffd84a;border:2px solid #3a2a10;transform:rotate(45deg)}'+
    '#goalLine{position:fixed;left:50%;bottom:17vh;transform:translateX(-50%);z-index:4;pointer-events:none;opacity:0;transition:opacity .4s;color:#fff;font-size:clamp(16px,1.9vw,21px);text-align:center;width:min(640px,64vw);text-shadow:0 1px 3px #000,0 0 9px #000;word-break:keep-all}@media(orientation:portrait){#goalLine{bottom:36vh;width:84vw}}#goalLine.on{opacity:1}#goalLine b{color:#ffd84a}body.dlgopen #goalLine,body.dlgopen #goalTag,body.cine #goalLine,body.cine #goalTag{opacity:0!important}'; document.head.appendChild(st);
  var box=document.createElement('div'); box.id='cine'; box.innerHTML='<div id="cineTint"></div><div id="cineBlack"></div><div id="cineTitle"></div><i class="a"></i><i class="b"></i><div id="cineSub"></div><button id="cineSkip"></button>'; document.body.appendChild(box);
  $('cineSkip').textContent=isTouch?'건너뛰기 »':'건너뛰기 (Space 길게)'; $('cineSkip').addEventListener('click',function(){ this.blur(); skip(); });
  /* 대화를 넘기던 Space 가 이어서 나온 장면까지 건너뛰지 않게, 장면은 0.7초 동안 눌러야 건너뛴다 */
  var holdT=0; function unhold(){ clearTimeout(holdT); holdT=0; $('cineSkip').classList.remove('hold'); }
  window.addEventListener('keyup',function(e){ if(e.code==='Space'||e.code==='Escape') unhold(); },true); window.addEventListener('blur',unhold);
  window.addEventListener('keydown',function(e){ if(!cur) return; e.stopImmediatePropagation(); e.preventDefault(); if(!e.repeat&&!holdT&&cur.all>=1&&(e.code==='Space'||e.code==='Escape')){ $('cineSkip').classList.add('hold'); holdT=setTimeout(function(){ unhold(); skip(); },700); } },true);
  function sub(s){ var d=$('cineSub'); d.textContent=''; if(!s) return; if(s[0]){ var b=document.createElement('b'); b.textContent=s[0]; d.appendChild(b); } d.appendChild(document.createTextNode(s[1])); }
  function ease(k){ return k<=0?0:k>=1?1:k*k*(3-2*k); }

  /* 배우: 이미 서 있는 사람을 그대로 데려다 쓰고, 끝나면 제자리로 돌려보낸다 */
  function Ctx(area){ this.run=[]; this.A=AREAS[area]||{x:0,z:0,r:120}; this.id=area; this.L=[]; this.X=[]; this.undo=[]; this.ps=null; this.ps=this.actor(player); }
  Ctx.prototype={
    actor:function(f){ var i, r=npcs.indexOf(f)>=0?f:null, a; for(i=0;i<this.L.length;i++) if(this.L[i].f===f) return this.L[i];
      a={f:f,r:r,x:f.g.position.x,z:f.g.position.z,y:0,face:f.g.rotation.y,ft:null,act:null,way:[],v:1.2}; a.s=[a.x,a.z,a.face,f.act,f.g.visible]; f.cine=1; this.L.push(a); return a; },
    /* 다른 땅으로 화면을 옮긴다 (끝나면 돌아온다) */
    to:function(id){ if(!this.home) this.home={w:where,i:inside,A:this.A}; if(where!==id){ where=id; inside=id!=='village'; } this.A=AREAS[id]||{x:0,z:0,r:120}; if(CINE.A0) this.A=CINE.A0(id)||this.A; var p=this.ps; p.x=this.A.x; p.z=this.A.z+Math.min(this.A.r||20,60)*.9; p.way=[]; p.y=0; P.x=p.x; P.z=p.z; if(RW) RW._t=0; },
    hour:function(h){ if(this.h0==null) this.h0=hour; hour=h; applyTime(); }, dream:function(on){ box.classList.toggle('dream',!!on); }, tint:function(col,op){ var d=$('cineTint'); d.style.background=col||''; d.style.opacity=op||0; },
    near:function(x,z,max){ var A=this.A, me=this, b=null, bd=max||3; (makeFigure.all||[]).forEach(function(f){ if(f===player||!f.g.visible||!f.g.parent||me.L.some(function(a){ return a.f===f; })) return; var d=Math.hypot(f.g.position.x-A.x-x,f.g.position.z-A.z-z); if(d<bd){ bd=d; b=f; } }); return b?this.actor(b):null; },
    clear:function(x,z,r){ var c=this; (makeFigure.all||[]).forEach(function(f){ if(f===player||!f.g.visible||c.L.some(function(a){ return a.f===f; })||c.X.indexOf(f.g)>=0) return; if(Math.hypot(f.g.position.x-c.A.x-x,f.g.position.z-c.A.z-z)<r) c.hide(f); }); },
    hide:function(f){ if(!f||f.cineHid) return; f.cineHid=1; f.g.visible=false; this.undo.push(function(){ f.cineHid=0; f.g.visible=true; }); this.HD=(this.HD||[]); this.HD.push(f); },
    npc:function(id){ return NPCID[id]?this.actor(NPCID[id]):null; },
    add:function(o,x,z,face){ var f=makeFigure(o); scene.add(f.g); f.g.position.set(this.A.x+x,0,this.A.z+z); f.g.rotation.y=face||0; this.X.push(f.g); return this.actor(f); },
    prop:function(o){ scene.add(o); this.X.push(o); return o; },
    put:function(a,x,z,face){ if(!a) return; a.x=this.A.x+x; a.z=this.A.z+z; a.way=[]; if(face!=null) a.face=a.ft=face; a.f.g.position.set(a.x,groundY(a.x,a.z)+a.y,a.z); if(a.f.real){ a.f.real.x=a.x; a.f.real.z=a.z; } },
    go:function(a,pts,v,ft){ if(!a) return; var A=this.A; a.way=pts.map(function(p){ return [A.x+p[0],A.z+p[1]]; }); a.v=v||1.25; a.back=false; a.ft=ft==null?null:ft; },
    look:function(a,x,z){ if(a) a.ft=Math.atan2(this.A.x+x-a.x,this.A.z+z-a.z); },
    act:function(a,n){ if(a) a.act=n; },
    fx:function(){ if(this.s&&!this.fxd){ this.fxd=true; effects(this.s); CINE.fxd=this.s; } }
  };
  function stepA(a,dt){
    var f=a.f; if(a.way.length){ var g=a.way[0], dx=g[0]-a.x, dz=g[1]-a.z, d=Math.hypot(dx,dz), m=a.v*dt; if(d<=m){ a.x=g[0]; a.z=g[1]; a.way.shift(); } else { a.x+=dx/d*m; a.z+=dz/d*m; } if(d>.02) a.face=turnTo(a.face,Math.atan2(dx,dz)+(a.back?PI:0),Math.min(1,dt*9)); }
    else if(a.ft!=null) a.face=turnTo(a.face,a.ft,Math.min(1,dt*6));
    f.act=a.act;
    if(f===player){ P.x=a.x; P.z=a.z; P.y=a.y; P.vy=0; P.face=a.face; P.speed=a.way.length?a.v:0; return; }
    if(a.r){ a.r.x=a.x; a.r.z=a.z; a.r.face=a.r.home=a.face; }
    f.g.position.set(a.x,groundY(a.x,a.z)+a.y,a.z); f.g.rotation.y=a.face;
  }
  function play(name,s,done){ if(VL&&VL.role) VL.role(null);
    var c=new Ctx(s?sArea(s):where); c.s=s; c.name=name; c.done=done; c.t=0; c.i=-1; c.all=0; c.bag={}; var d=SC[name](c); c.shots=d.shots; c.end=d.end; cur=c; pitF=false; fov0=fov0||camera.fov;
    uiOpen=true; document.body.classList.add('cine'); setTimeout(function(){ if(cur===c) box.classList.add('in'); },30); P.speed=0; next(c);
  }
  function title(t){ var d=$('cineTitle'); d.textContent=''; d.style.opacity=0; if(!t) return; var s=document.createElement('small'); s.textContent=t[0]; d.appendChild(s); d.appendChild(document.createTextNode(t[1])); }
  function next(c){ c.i++; c.t=0; c.hold0=0; var h=c.shots[c.i]; if(!h){ finish(c); return; } sub(h.sub); title(h.title); box.classList.toggle('dream',!!h.dream); if(typeof SND!=='undefined'&&SND) SND.shot(c,h); if(h.black) $('cineBlack').style.opacity=1; if(h.on) h.on(c); }
  function finish(c){ if(c.fin) return; c.fin=true; unhold(); $('cineSkip').classList.remove('on'); if(typeof SND!=='undefined'&&SND) SND.end(); sub(null); title(null); if(c.end) c.end(c); var s=c.s; c.hold=!!(s&&(s.go||s.fade)); if(!c.hold) stop(); c.done(); pitF=!cur&&inPit(); if(pitF) P.b=P.bv=-PITD; }
  function skip(){ var c=cur; if(!c||c.fin||c.all<1) return; finish(c); }
  function stop(){ var c=cur; if(!c) return; cur=null; c.L.forEach(function(a){ var f=a.f; f.cine=0; f.act=a.s[3]||null; if(f===player){ P.y=0; P.speed=0; return; } if(c.X.indexOf(f.g)>=0) return; if(!a.keep){ if(a.r){ a.r.x=a.s[0]; a.r.z=a.s[1]; a.r.face=a.r.home=a.s[2]; } f.g.position.set(a.s[0],groundY(a.s[0],a.s[1]),a.s[1]); f.g.rotation.y=a.s[2]; if(f.real){ f.real.x=a.s[0]; f.real.z=a.s[1]; } } });
    c.X.forEach(function(o){ scene.remove(o); if(makeFigure.all){ for(var i=makeFigure.all.length-1;i>=0;i--) if(makeFigure.all[i].g===o) makeFigure.all.splice(i,1); } }); c.undo.forEach(function(f){ f(); });
    if(c.home&&!(c.s&&c.s.go)){ where=c.home.w; inside=c.home.i; var p0=c.L[0]; if(!c.stay){ P.x=p0.s[0]; P.z=p0.s[1]; P.face=p0.s[2]; } } if(c.h0!=null){ hour=c.h0; applyTime(); } box.classList.remove('dream'); $('cineTint').style.opacity=''; $('cineTint').style.background=''; $('cineBlack').style.opacity=0;
    camera.fov=fov0; camera.updateProjectionMatrix(); fov0=0; uiOpen=false; document.body.classList.remove('cine'); box.classList.remove('in'); yaw=P.face; pitch=-.15; }

  /* 구덩이 안: 이야기 단계가 '구덩이 속' 이면 바닥이 깊어지고 밖으로 나갈 수 없다 */
  function pitC(){ return AREAS.hebron?[AREAS.hebron.x,AREAS.hebron.z-27]:null; }
  function inPit(){ if(CHAR_ID!=='joseph'||where!=='hebron') return false; var s=step(); return !!(s&&s.pit); }
  var hidPit=false;
  function pre(dt){
    if(cur){ uiOpen=true; cur.all+=dt; if(cur.all>=1&&!cur.fin&&!cur.sk){ cur.sk=1; $('cineSkip').classList.add('on'); } if(!cur.fin){ var h=cur.shots[cur.i]; cur.t+=dt;
      /* 목소리를 아직 받는 중이면 읽을 시간을 남겨 두고 기다린다 (인터넷이 느릴 때) */
      if(cur.hold0&&h) cur.t=Math.max(cur.t-dt,Math.min(cur.t,Math.max(.8,h.t-cur.hold0))); if(h&&h.up) h.up(cur,Math.min(1,cur.t/h.t),cur.t,dt); if(h&&cur.t>=h.t) next(cur); } if(cur){ cur.L.forEach(function(a){ stepA(a,dt); }); cur.run.forEach(function(f){ f(dt,cur.all); }); if(cur.HD) cur.HD.forEach(function(f){ if(f.cineHid) f.g.visible=false; }); } return; }
    pitF=inPit(); if(pitF){ var p=pitC(), dx=P.x-p[0], dz=P.z-p[1], d=Math.hypot(dx,dz); if(d>.75){ P.x=p[0]+dx/d*.75; P.z=p[1]+dz/d*.75; } P.speed=Math.min(P.speed,1.2); P.y=Math.min(P.y,.4); }
  }
  var a6=[0,0,0,0,0,0], v3=new THREE.Vector3(), curF=0;
  function setFov(f){ if(Math.abs(camera.fov-f)>.01){ camera.fov=f; camera.updateProjectionMatrix(); } }
  function cam(dt){
    if(cur){ var c=cur; if(c.HD) c.HD.forEach(function(f){ if(f.cineHid) f.g.visible=false; }); var h=c.shots[Math.min(c.i,c.shots.length-1)], k=ease(Math.min(1,c.t/h.t)), A=c.A, p=h.cam, q=h.to||p, i; if(typeof p==='function'){ p=q=p(c,Math.min(1,c.t/h.t)); }
      for(i=0;i<6;i++) a6[i]=p[i]+(q[i]-p[i])*k; var n=c.all, w=h.still?0:1; camera.position.set(A.x+a6[0]+S(n*.7)*.018*w,a6[1]+S(n*.9+1)*.014*w,A.z+a6[2]); camera.lookAt(A.x+a6[3],a6[4]+S(n*.6)*.01*w,A.z+a6[5]); var bk=Math.max(h.fi?1-c.t/h.fi:0,h.fo?1-(h.t-c.t)/h.fo:0); $('cineBlack').style.opacity=Math.max(0,Math.min(1,bk)); if(h.title) $('cineTitle').style.opacity=Math.max(0,Math.min(1,Math.min((c.t-.5)/.8,(h.t-.3-c.t)/.6))); setFov((h.fov||42)*(window.innerWidth<window.innerHeight?1.45:1)); if(h.shake) { camera.position.x+=(Math.random()-.5)*h.shake; camera.position.y+=(Math.random()-.5)*h.shake; } if(h.camUp) h.camUp(c); return; }
    if(pitF){ var pc=pitC(), cx=P.x-S(yaw)*1.75, cz=P.z-C(yaw)*1.75, dx=cx-pc[0], dz=cz-pc[1], d=Math.hypot(dx,dz); if(d>1.42){ cx=pc[0]+dx/d*1.42; cz=pc[1]+dz/d*1.42; } camera.position.set(cx,-PITD+2.05-pitch*.5,cz); camera.lookAt(P.x+S(yaw)*.6,-PITD+1.35+pitch*2.4,P.z+C(yaw)*.6); setFov2(66); return; }
    if(!talkCam(dt)&&fov0){ camera.fov=fov0; camera.updateProjectionMatrix(); fov0=0; }
  }
  function setFov2(f){ fov0=fov0||camera.fov; setFov(f*(window.innerWidth<window.innerHeight?1.3:1)); }

  /* 대화 카메라: 말하는 사람을 어깨 너머로 잡고, 대답할 때는 주인공 얼굴로 넘어간다 */
  var tc={r:null,i:-1,t:0,side:1};
  function clear(ax,ay,az,bx,bz,ex){ for(var i=0;i<=4;i++){ var k=i/4*.9; if(camBlocked(ax+(bx-ax)*k,ay,az+(bz-az)*k)) return false; } var L=makeFigure.all||[], dx=bx-ax, dz=bz-az, l2=dx*dx+dz*dz||1; for(i=0;i<L.length;i++){ var f=L[i]; if(!f.g.visible||!f.g.parent||f===player||f===ex) continue; var px=f.g.position.x-ax, pz=f.g.position.z-az, t=Math.max(0,Math.min(1,(px*dx+pz*dz)/l2)); if(Math.hypot(px-dx*t,pz-dz*t)<.5) return false; } return true; }
  function talkCam(dt){
    if(!dlg||firstPerson||inCombat){ tc.r=null; return false; } var r=dlg.r, s=step(), tx,tz,hy=1.55, fig=!!r.g;
    if(fig){ tx=r.x; tz=r.z; hy*=r.g.scale.x; } else { if(!s||s.t!=='voice'||!here(s)) return false; var w=sPos(s,s.at); tx=w.x; tz=w.z; var d0=Math.hypot(tx-P.x,tz-P.z); if(d0<3.2){ tx=P.x+S(P.face)*4; tz=P.z+C(P.face)*4; } hy=1.3; }
    var dx=tx-P.x, dz=tz-P.z, d=Math.hypot(dx,dz); if(d<.55) return false; dx/=d; dz/=d; if(fig) P.face=Math.atan2(dx,dz);
    if(tc.r!==r||tc.i!==dlg.i){ if(tc.r!==r) tc.side=0; tc.r=r; tc.i=dlg.i; tc.t=0; tc.me=null; } tc.t+=dt;
    var last=dlg.i>=dlg.pages.length-1, me=fig?(last&&tc.t>3):(dlg.i%2===1&&!last); var gy=groundY(P.x,P.z), hg=fig?r.g.position.y:gy;
    if(tc.me!==me){ tc.me=me; var ok=0; [tc.side||1,-(tc.side||1)].some(function(q){ var p=pos(q); if(clear(p[0],p[1],p[2],p[3],p[5],fig?r:null)){ ok=q; return true; } }); tc.ok=ok; if(ok) tc.side=ok; }
    if(!tc.ok) return false; var p=pos(tc.ok), z=Math.min(1,tc.t/9)*.16; camera.position.set(p[0]+(p[3]-p[0])*z,p[1],p[2]+(p[5]-p[2])*z); camera.lookAt(p[3],p[4],p[5]); setFov2(40); return true;
    function pos(q){ var sx=-dz*q, sz=dx*q; if(me) return fig?[tx+dx*.55+sx*.62,hg+1.62,tz+dz*.55+sz*.62,P.x-sx*.05,gy+1.40,P.z-sz*.05]:[P.x+dx*1.9+sx*.7,gy+1.25,P.z+dz*1.9+sz*.7,P.x,gy+1.45,P.z];
      return fig?[P.x-dx*.75+sx*.62,gy+1.68,P.z-dz*.75+sz*.62,tx-sx*.05,hg+hy-.17,tz-sz*.05]:[P.x-dx*2.3+sx*.9,gy+1.9,P.z-dz*2.3+sz*.9,tx,gy+hy,tz]; }
  }

  /* 길 안내: 막힌 곳을 피해 가는 길을 찾아 지도와 바닥에 보여 준다 */
  var hidM=false, route=[], rt=0, tag=document.createElement('div'); tag.id='goalTag'; document.body.appendChild(tag); var gl=document.createElement('div'); gl.id='goalLine'; document.body.appendChild(gl); var glT=0, last='';
  function findPath(tg){
    var A=inside?AREAS[where]:null; if(inside&&(!A||A.room)) return [[P.x,P.z],[tg.x,tg.z]];
    var ox=A?A.x:0, oz=A?A.z:0, R=(A?A.r:(RW&&RW.WR||63))+3, cs=R>52?1.4:1.1, N=Math.ceil(R*2/cs), G=new Uint8Array(N*N), i, x, z;
    function cx(v){ return Math.max(0,Math.min(N-1,Math.floor((v-ox+R)/cs))); } function cz(v){ return Math.max(0,Math.min(N-1,Math.floor((v-oz+R)/cs))); }
    boxes.forEach(function(b){ if(b.h<.5||b.x1<ox-R||b.x0>ox+R||b.z1<oz-R||b.z0>oz+R) return; for(var X=cx(b.x0-.35);X<=cx(b.x1+.35);X++) for(var Z=cz(b.z0-.35);Z<=cz(b.z1+.35);Z++) G[Z*N+X]=1; });
    circles.forEach(function(c){ if(Math.abs(c.x-ox)>R||Math.abs(c.z-oz)>R) return; var r=c.r+.4; for(var X=cx(c.x-r);X<=cx(c.x+r);X++) for(var Z=cz(c.z-r);Z<=cz(c.z+r);Z++) if(Math.hypot((X+.5)*cs-R+ox-c.x,(Z+.5)*cs-R+oz-c.z)<r) G[Z*N+X]=1; });
    if(A&&RW.landH) for(i=0;i<N*N;i+=1){ x=(i%N+.5)*cs-R+ox; z=((i/N|0)+.5)*cs-R+oz; if(!G[i]&&RW.landH(x,z,where)<-.25) G[i]=2; }
    var a=cz(P.z)*N+cx(P.x), b=cz(tg.z)*N+cx(tg.x), D=new Float32Array(N*N).fill(1e9), F=new Int32Array(N*N).fill(-1), Q=[[],[],[]], bk=[], best=a, bd=1e9; for(i=-2;i<=2;i++) for(var j=-2;j<=2;j++){ [a,b].forEach(function(e){ var q=e+i*N+j; if(q>=0&&q<N*N&&Math.abs(i)+Math.abs(j)<2) G[q]=0; }); }
    /* 단계별 넓혀 가기 (거리 양동이) */
    D[a]=0; bk[0]=[a]; var O=[[1,10],[-1,10],[N,10],[-N,10],[N+1,14],[N-1,14],[1-N,14],[-1-N,14]], hit=false; for(var k=0;k<bk.length&&!hit;k++){ var L=bk[k]; if(!L) continue; for(i=0;i<L.length;i++){ var u=L[i]; if(D[u]!==k) continue; if(u===b){ hit=true; break; } var ux=u%N, uz=u/N|0, h=Math.hypot(ux-b%N,uz-(b/N|0)); if(h<bd){ bd=h; best=u; } for(j=0;j<8;j++){ var o=O[j], w=u+o[0], wx=w%N; if(w<0||w>=N*N||Math.abs(wx-ux)>1||G[w]) continue; if(o[1]===14&&(G[uz*N+wx]||G[(w/N|0)*N+ux])) continue; var nd=k+o[1]; if(nd<D[w]){ D[w]=nd; F[w]=u; (bk[nd]=bk[nd]||[]).push(w); } } } }
    var out=[], e=hit?b:best; while(e>=0){ out.push([(e%N+.5)*cs-R+ox,((e/N|0)+.5)*cs-R+oz]); e=F[e]; } out.reverse(); out[0]=[P.x,P.z]; if(hit) out[out.length-1]=[tg.x,tg.z]; else out.push([tg.x,tg.z]);
    for(k=0;k<2;k++) for(i=1;i<out.length-1;i++) out[i]=[(out[i-1][0]+2*out[i][0]+out[i+1][0])/4,(out[i-1][1]+2*out[i][1]+out[i+1][1])/4]; return out; }
  var tcM=null, AR=(function(){ var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,.38, .32,0,-.02, .32,0,-.24, 0,0,.16, -.32,0,-.02, -.32,0,-.24],3)); g.setIndex([0,1,3,1,2,3,0,3,4,3,5,4]); var m=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:0xffb400,transparent:true,opacity:.92,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false}),9); m.frustumCulled=false; m.visible=false; m.renderOrder=3; scene.add(m); return m; })();
  var m4=new THREE.Matrix4(), qu=new THREE.Quaternion(), up=new THREE.Vector3(0,1,0), one=new THREE.Vector3(), off=0;
  function guide(dt){
    if(cur){ hidM=true; npcs.forEach(function(r){ if(r.mark) r.mark.visible=false; }); } else if(hidM){ hidM=false; npcs.forEach(function(r){ if(r.mark) r.mark.visible=!!r.ms; }); }
    if(cur||pitF||dlg) marker.visible=false; if(dlg||tcM){ tcM=dlg&&dlg.r.mark?dlg.r:tcM; if(tcM) tcM.mark.visible=!dlg&&!!tcM.ms; if(!dlg) tcM=null; } if(cur&&typeof PICKS!=='undefined') PICKS.forEach(function(q){ if(q.g&&q.g.visible){ q.g.visible=false; var c=cur; c.undo.push(function(){ q.g.visible=true; }); } });
    var tg=(cur||pitF||!started)?null:targetPos(), show=!!tg&&!inCombat&&!uiOpen, d=tg?Math.hypot(tg.x-P.x,tg.z-P.z):0;
    rt-=dt; if(show&&rt<=0){ rt=.8; try{ route=findPath(tg); }catch(e){ route=[]; } } if(!tg) route=[];
    AR.visible=show&&d>5&&route.length>1; if(AR.visible){ off=(off+dt*1.1)%1.7; var n=0, need=2.2+off, acc=0; for(var i=1;i<route.length&&n<9;i++){ var a=i===1?[P.x,P.z]:route[i-1], b=route[i], l=Math.hypot(b[0]-a[0],b[1]-a[1]); while(l>0&&acc+l>=need&&n<9){ var k=(need-acc)/l, x=a[0]+(b[0]-a[0])*k, z=a[1]+(b[1]-a[1])*k; if(Math.hypot(x-tg.x,z-tg.z)<1.5){ i=1e9; break; } v3.set(x,groundY(x,z)+.09,z); qu.setFromAxisAngle(up,Math.atan2(b[0]-a[0],b[1]-a[1])); var sc=Math.min(1,(need-2.2)*1.4+.1)*Math.min(1,(2.2+1.7*9-need)/4); one.setScalar(Math.max(.01,sc)); m4.compose(v3,qu,one); AR.setMatrixAt(n++,m4); need+=1.7; } acc+=l; } AR.count=n; AR.instanceMatrix.needsUpdate=true; }
    if(show&&d>4){ v3.set(tg.x,groundY(tg.x,tg.z)+2.75,tg.z).project(camera); var W=window.innerWidth, H=window.innerHeight, X=v3.x, Y=v3.y; if(v3.z>1){ X=-X*1.0; X=X<0?-1:1; Y=-.1; } var ed=v3.z>1||Math.abs(X)>.9||Math.abs(Y)>.8; if(ed){ var m=Math.max(Math.abs(X)/.9,Math.abs(Y)/.62); X/=m; Y/=m; } tag.style.display='block'; tag.textContent=Math.round(d)+'m'; tag.style.transform='translate('+((X*.5+.5)*W|0)+'px,'+((-Y*.5+.5)*H|0)+'px) translate(-50%,-100%)'; } else tag.style.display='none';
    /* 새 목표가 생기면 화면 아래에 한 줄로 알려 준다 */
    if(!IS_DAVID){ var s=camp.done?null:step(), id=s?camp.ch+'/'+camp.st:''; if(id!==last&&!cur&&!uiOpen&&started){ last=id; if(s&&!s.auto){ glT=6; gl.textContent=''; var t=s.o, b1=document.createElement('b'); b1.textContent='목표 '; gl.appendChild(b1); gl.appendChild(document.createTextNode(t)); } } if(glT>0&&!uiOpen) glT-=dt; gl.className=glT>0?'on':''; }
  }
  function drawRoute(c,ax,az){ if(route.length<2) return; c.save(); c.lineJoin=c.lineCap='round'; [[6,'rgba(40,20,0,.55)'],[3.4,'#ffd84a']].forEach(function(e){ c.lineWidth=e[0]; c.strokeStyle=e[1]; c.beginPath(); c.moveTo(ax(P.x),az(P.z)); for(var i=1;i<route.length;i++) c.lineTo(ax(route[i][0]),az(route[i][1])); c.stroke(); }); c.restore(); }

  /* ---------- 이야기 엔진과 잇기 ---------- */
  var _cq=completeQuest; completeQuest=function(id){ if(qs[id]==='active'&&SC['d_'+id]&&!cur){ play('d_'+id,null,function(){ _cq(id); }); return; } _cq(id); };
  var self={play:play,now:function(){ return cur&&!cur.fin?[cur,cur.shots[cur.i]]:null; },step:function(){ return IS_DAVID?null:step(); },bare:function(){ return !!(cur&&cur.bare); },skip:skip,stop:stop,ctx:function(){ return cur; },pre:pre,cam:cam,guide:guide,route:drawRoute,S:SC,fxd:null,on:function(){ return !!cur; },ctx:function(){ return cur; },shot:function(){ return cur?cur.i:-1; }, pit:function(){ return pitF; }, free:function(){ return !cur&&!pitF; }, at:function(){ var h=cur&&cur.shots[cur.i]; return h?cur.i+Math.min(.999,cur.t/h.t):99; },pitY:function(x,z){ if(!pitF) return null; var p=pitC(); return Math.hypot(x-p[0],z-p[1])<1.8?-PITD:null; },PITD:PITD,ease:ease,
    auto:function(){ if(cur||uiOpen||!started||inCombat) return; if(IS_DAVID){ if(!seen.cine0&&SC.i_david&&where==='village'&&!Object.keys(qs).some(function(k){ return qs[k]==='done'; })){ markSeen('cine0'); play('i_david',null,function(){}); return; } if(CINE.dv) CINE.dv(); return; } if(camp.lock||camp.done) return; var s=step(), k='i_'+CHAR_ID+camp.ch; if(!s||!here(s)) return;
      if(camp.st===0&&SC[k]&&!camp.f._i){ camp.f._i=1; play(k,null,function(){ save(); }); return; } if(s.pre&&SC[s.pre]&&!camp.f['p_'+s.pre]){ camp.f['p_'+s.pre]=1; play(s.pre,null,function(){ save(); }); return; } if(s&&s.auto&&here(s)) finishStep(); }};
  var _fs=finishStep; finishStep=function(){ var s=step(); if(!s||camp.lock) return; if(s.cut&&SC[s.cut]&&!cur){ closeDialog(); camp.lock=true; play(s.cut,s,function(){ camp.lock=false; _fs(); }); return; } _fs(); };
  var _ef=effects; effects=function(s){ if(self.fxd===s){ self.fxd=null; stop(); return; } if(cur&&cur.fin) stop(); _ef(s); };
  return self;
})();
/*SCENES*/
  /* 개발용 점검: 지금 화면의 사람과 배가 물 위·땅 위·벽 속·물건 속에 잘못 있는지 (env/SAGA.md "위치 점검") */
  if(DEVMODE&&window.__dev) __dev.aud=function(){ var c=CINE.ctx(), o=[]; if(!c) return o; var A=c.A, L2=c.act2||c.L.filter(function(a){ return a!==c.ps; }).concat([c.ps]), id=where, room=AREAS[id]&&AREAS[id].room, ST=CINE.ST||[], sq=(CINE.SGA||{})[id]||{}, vs=L2.filter(function(a){ return a.f&&a.f.g.visible; });
    function bed(x,z){ return room?0:where==='village'?RW.h(x,z):RW.landH(x,z,id); }
    function wl(x,z){ if(c.wtr&&c.wtr.visible) return c.wtr.position.y; if(room) return -9; if(sq.sea!=null&&z-A.z<-sq.sea+2) return -.32; if(sq.riv!=null&&Math.abs(z-A.z-sq.riv)<7) return -.16; var w=-9; ST.forEach(function(q){ if(q.k==='river'&&q.a===id&&q.g.visible&&Math.abs(z-q.g.position.z)<4.4*q.g.scale.x&&Math.abs(x-q.g.position.x)<30) w=q.g.position.y+.25; }); return w; }
    function nm(a){ return a===c.ps?'me':a.nm||(a.ex?'무리':'?'); }
    var hold=[], boats=[]; for(var k in c.XX||{}) if(c.XX[k].o.visible) hold.push(c.XX[k]); ST.forEach(function(q){ if(q.a===id&&q.g.visible) hold.push({k:q.k,o:q.g,st:1}); });
    hold.forEach(function(e){ if(!/^(boat|ship|ark)$/.test(e.k)) return; var b=new THREE.Box3().setFromObject(e.o), x=e.o.position.x, z=e.o.position.z; boats.push([x,z,e.k==='boat'?4:e.k==='ship'?9:17]); if(e.k==='ark') return; var L=(e.k==='boat'?2.6:6)*e.o.scale.x, r=e.o.rotation.y, p=[[x,z],[x+sin(r)*L,z+cos(r)*L],[x-sin(r)*L,z-cos(r)*L]], d=p.map(function(q){ return wl(q[0],q[1])-bed(q[0],q[1]); }); if(Math.min.apply(0,d)<.3) o.push((e.st?'[놓임]':'')+e.k+' 물깊이 '+d.map(function(v){ return v<-3?'땅':v.toFixed(1); }).join('/')+' @'+(x-A.x).toFixed(0)+','+(z-A.z).toFixed(0)); });
    vs.forEach(function(a){ var g=groundY(a.x,a.z), y=g+(a.y||0), b=bed(a.x,a.z), w=wl(a.x,a.z), at=' @'+(a.x-A.x).toFixed(1)+','+(a.z-A.z).toFixed(1), on=boats.some(function(q){ return Math.hypot(a.x-q[0],a.z-q[1])<q[2]; });
      if(w>-5&&w-y>.35&&!on) o.push(nm(a)+' 물속 '+(w-y).toFixed(2)+at); if((a.y||0)>.25&&!on) o.push(nm(a)+' 공중 '+a.y.toFixed(2)+at+(a.act?' '+a.act:''));
      boxes.forEach(function(q){ if(q.h>.9&&y<(q.top||q.h)-.3&&(q.b||0)<y+1&&a.x>q.x0+.12&&a.x<q.x1-.12&&a.z>q.z0+.12&&a.z<q.z1-.12) o.push(nm(a)+' 벽속 '+Math.min(a.x-q.x0,q.x1-a.x,a.z-q.z0,q.z1-a.z).toFixed(1)+at); });
      (c.OB||[]).forEach(function(q){ var d=Math.hypot(a.x-A.x-q[0],a.z-A.z-q[1]); if(q[2]>.5&&d<q[2]*.62&&!on) o.push(nm(a)+' 물건속 r'+q[2].toFixed(1)+' d'+d.toFixed(1)+at+(a.act?' '+a.act:'')); });
      vs.forEach(function(e){ if(e!==a&&vs.indexOf(e)>vs.indexOf(a)&&!/^(carry|ride|lie)$/.test(a.act||'')&&Math.hypot(a.x-e.x,a.z-e.z)<.26&&Math.abs((a.y||0)-(e.y||0))<.5) o.push(nm(a)+'와 '+nm(e)+' 겹침'+at); });
      if(!a.ex&&a.nm){ var hb=a._hb0; if(hb===undefined){ hb=null; a.f.g.traverse(function(q){ if(!hb&&q.isBone&&/Head$/.test(q.name)) hb=q; }); a._hb0=hb; } if(hb){ hb.updateWorldMatrix(true,false); camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); var hv=new THREE.Vector3().setFromMatrixPosition(hb.matrixWorld), cv=hv.clone(); hv.y+=.17; cv.y-=.35; var dz=camera.position.distanceTo(hv); hv.project(camera); cv.project(camera); if(hv.z<1&&dz<5&&Math.abs(cv.x)<.6&&cv.y<.85&&cv.y>-.9&&hv.y>.90) o.push(nm(a)+' 머리잘림 '+hv.y.toFixed(2)+at); } }
      var P=a._p; a._p=[a.x,a.z]; if(P){ var v=Math.hypot(a.x-P[0],a.z-P[1]); if(v>.02&&v<3&&a._f===a.act&&/^(sit|sitg|kneel|lie|bow|slump|clasp)$/.test(a.act||'')) o.push(nm(a)+' '+a.act+' 자세로 미끄러짐'); } a._f=a.act; });
    /* 아무도 안 보이는 화면: 장면에 사람이 있는데 카메라 안에 한 명도 없을 때 */
    camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert(); if(vs.length&&!vs.some(function(a){ var q=new THREE.Vector3(a.x,groundY(a.x,a.z)+(a.y||0)+1.1,a.z), d=camera.position.distanceTo(q); q.project(camera); return q.z<1&&d<45&&Math.abs(q.x)<.98&&q.y<1&&q.y>-.95; })) o.push('빈화면');
    return o; };
  /* 개발용: 소품 하나를 가까이 찍는다 (gal.sh) */
  if(DEVMODE&&window.__dev) __dev.gal=function(k,ang,up,dist){ var T=THREE, sc=new T.Scene(), g=RW.prop(k), b=new T.Box3().setFromObject(g), c=b.getCenter(new T.Vector3()), r=Math.min(11,b.getSize(new T.Vector3()).length()/2)||1, cam=new T.PerspectiveCamera(36,camera.aspect,.05,400), d=r*3.0*(dist||1), sn=new T.DirectionalLight(0xfff2dc,1.7), a=(ang==null?.5:ang), fl=new T.Mesh(new T.CircleGeometry(40,40),new T.MeshStandardMaterial({color:0xa08a64,roughness:1})); sc.background=new T.Color(0x9fb6c6); sc.add(g,new T.HemisphereLight(0xb4ccea,0x6a5a40,.75),sn,sn.target,fl); fl.rotation.x=-Math.PI/2; fl.position.y=Math.min(0,b.min.y)-.005; fl.receiveShadow=true; sn.position.set(c.x+r*2,c.y+r*3,c.z+r*2.4); sn.target.position.copy(c); sn.castShadow=true; var q=sn.shadow.camera; q.left=q.bottom=-r*1.6; q.right=q.top=r*1.6; q.near=.1; q.far=r*9; sn.shadow.mapSize.set(2048,2048); sn.shadow.normalBias=.01*r; cam.position.set(c.x+Math.sin(a)*d,c.y+d*(up==null?.32:up),c.z+Math.cos(a)*d); cam.lookAt(c); renderer.render(sc,cam); return renderer.domElement.toDataURL('image/jpeg',.9); };
if(DEVMODE&&window.__dev){ window.__dev.cine=function(){ return CINE.on(); }; window.__dev.CINE=CINE; CINE.go=function(n){ play(n); function play(n){ var s=step(); camp.lock=false; finishStep(); if(!CINE.on()) CINE.play(n,s,function(){}); } }; window.__dev.flags=function(ch,st){ if(IS_DAVID) return; camp.f={}; for(var i=0;i<=ch;i++) (CAMPS[CHAR_ID].ch[i]||{s:[]}).s.forEach(function(s,j){ if(s.set&&(i<ch||j<st)) camp.f[s.set]=1; }); }; window.__dev.setp=function(ch,st){ camp.ch=ch; camp.st=st; camp.got=[]; enterStep(); }; }
