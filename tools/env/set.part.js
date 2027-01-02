/* ---------- 설정: 화면(전체 화면·화질·글자 크기), 소리(갈래별 크기), 둘러보기 속도. 저장 키 bible3d-set ---------- */
var SET=(function(){
  var KEY='bible3d-set', S={m:0,vo:5,mus:5,fx:5,amb:5,tx:0,q:'auto'}, CAP=[0,.25,.45,.65,.82,1], inst=null, last=null;
  try{ var d=JSON.parse(localStorage.getItem(KEY)||'{}'); for(var k in S) if(typeof d[k]===typeof S[k]) S[k]=d[k]; }catch(_){}
  function keep(){ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(_){} }
  function vols(){ ['vo','mus','fx','amb'].forEach(function(k){ S[k]=Math.max(0,Math.min(5,Math.round(S[k]))); VOL[k]=CAP[S[k]]; if(VOLG[k]) VOLG[k].gain.setTargetAtTime(VOL[k],AU.ctx.currentTime,.04); }); }
  /* 옛 메뉴의 목소리·음악 단추와 맞춘다: 0이면 아예 끄고, 올리면 다시 켠다 */
  function isOn(id){ var b=$(id); return !b||/켜짐/.test(b.textContent); }
  function link(){ [['voBtn','vo'],['bgBtn','mus']].forEach(function(q){ if($(q[0])&&isOn(q[0])!==S[q[1]]>0) $(q[0]).click(); }); }
  function text(){ var c=document.documentElement.classList; c.toggle('tx1',S.tx===1); c.toggle('tx2',S.tx===2); }
  function mute(on){ if(!!AU.muted!==!!on) $('sndBtn').click(); }
  if(!isOn('voBtn')) S.vo=0; else if(!S.vo) S.vo=5; if(!isOn('bgBtn')) S.mus=0; else if(!S.mus) S.mus=5; vols(); text(); if(S.q!=='auto'&&VL.quality) VL.quality(S.q);
  if(S.m){ AU.muted=true; $('sndBtn').textContent='소리: 꺼짐'; }
  $('sndBtn').addEventListener('click',function(){ S.m=AU.muted?1:0; keep(); });
  window.addEventListener('beforeinstallprompt',function(e){ e.preventDefault(); inst=e; if(FULL.redraw) FULL.redraw(); });
  function panel(B,el,btn,app,backup){ last=[B,el,btn,app,backup]; B.textContent=''; var W=el('div','st-w'); B.appendChild(W);
    function again(){ panel(B,el,btn,app,backup); } FULL.redraw=function(){ if(B.className==='mp-set'&&B.isConnected&&$('mpanel').style.display!=='none') again(); };
    function sec(t){ var s=el('section','st-s'); s.appendChild(el('h3','',t)); W.appendChild(s); return s; }
    function row(s,t,n){ var r=el('div','st-r'), l=el('div','st-l'); app(l,el('b','',t),n?el('small','',n):null); var c=el('div','st-c'); app(r,l,c); s.appendChild(r); return c; }
    function pick(c,L,v,f,name){ c.setAttribute('role','group'); c.setAttribute('aria-label',name); L.forEach(function(o){ var b=btn(o[0]===v?'on':'',o[1],function(){ f(o[0]); again(); }); b.setAttribute('aria-pressed',String(o[0]===v)); c.appendChild(b); }); }
    function onoff(c,v,f,name){ pick(c,[[true,'켜기'],[false,'끄기']],!!v,f,name); }
    var a=sec('화면'), st=FULL.state(), c;
    if(st==='app') row(a,'전체 화면','지금 전체 화면 앱으로 열려 있어요.');
    else if(st==='ok'){ c=row(a,'전체 화면','주소창 없이 화면을 가득 채워요.'); var b=btn('st-fs'+(FULL.is()?' on':''),FULL.is()?'끄기':'전체 화면으로 보기',function(){ FULL.toggle(); }); c.appendChild(b); onoff(row(a,'자동으로 전체 화면','게임을 열고 처음 누를 때 바로 켜져요.'),FULL.auto(),FULL.setAuto,'자동으로 전체 화면'); }
    else if(st==='ios') row(a,'전체 화면','아이폰은 Safari 공유 단추에서 "홈 화면에 추가"를 누른 뒤, 홈 화면 아이콘으로 열면 전체 화면이 돼요.');
    else { c=row(a,'전체 화면',FULL.android?'지금 열린 창은 다른 앱 안의 작은 창이라 전체 화면을 쓸 수 없어요. 크롬에서 열면 돼요.':'지금 열린 창에서는 전체 화면을 쓸 수 없어요. 크롬이나 Safari에서 이 주소를 열어 주세요: '+FULL.addr); if(FULL.android) c.appendChild(btn('st-fs','크롬에서 열기',FULL.chrome)); }
    if(inst) row(a,'앱처럼 설치하기','홈 화면에 아이콘이 생기고 늘 전체 화면으로 열려요.').appendChild(btn('','설치하기',function(){ var p=inst; inst=null; p.prompt(); again(); }));
    pick(row(a,'글자 크기','대화와 자막의 글자예요.'),[[0,'보통'],[1,'크게'],[2,'아주 크게']],S.tx,function(v){ S.tx=v; text(); keep(); },'글자 크기');
    pick(row(a,'화질','느리거나 뜨거워지면 가볍게로 바꿔 보세요.'),[['auto','자동'],['good','좋게'],['light','가볍게']],S.q,function(v){ S.q=v; VL.quality(v); keep(); },'화질');
    var s=sec('소리'); onoff(row(s,'전체 소리'),!AU.muted,function(v){ mute(!v); },'전체 소리');
    [['vo','목소리','해설과 인물의 대사'],['mus','음악','배경 음악'],['fx','효과음','발소리, 문, 싸움'],['amb','배경 소리','바람, 새, 물결']].forEach(function(v){ var c=row(s,v[1],v[2]); c.classList.add('st-v'); var dn=btn('','−',function(){ set(-1); }), up=btn('','+',function(){ set(1); }), bar=el('span','st-b'); bar.setAttribute('role','status'); dn.setAttribute('aria-label',v[1]+' 작게'); up.setAttribute('aria-label',v[1]+' 크게'); function show(){ bar.textContent=''; for(var i=1;i<=5;i++) bar.appendChild(el('em',i<=S[v[0]]?'on':'')); bar.setAttribute('aria-label',S[v[0]]?S[v[0]]+'단계':'꺼짐'); } function set(d){ S[v[0]]=Math.max(0,Math.min(5,S[v[0]]+d)); vols(); link(); keep(); show(); } show(); app(c,dn,bar,up); });
    var q=sec('조작과 저장'); c=row(q,'둘러보기 속도','화면을 밀어 둘러볼 때의 빠르기예요.'); c.classList.add('st-v'); var lb=el('span','st-t',$('sensLbl').textContent); app(c,btn('','−',function(){ $('sensDn').click(); lb.textContent=$('sensLbl').textContent; }),lb,btn('','+',function(){ $('sensUp').click(); lb.textContent=$('sensLbl').textContent; }));
    row(q,'저장 백업','다른 휴대폰으로 진행을 옮길 수 있어요.').appendChild(btn('','백업 코드 보기',backup)); }
  /* 게임 화면에서 바로 바꾸는 글자 크기 단추: 옆 단추, 대화 창, 이야기 장면 */
  var NM=['보통','크게','아주 크게'], TB=[], tip=null, tipT=0;
  function lab(){ TB.forEach(function(b){ b.innerHTML='<span>가</span><small>'+(S.tx?(S.tx===1?'+':'++'):'')+'</small>'; b.setAttribute('aria-label','글자 크기: 지금 '+NM[S.tx]+'. 누르면 바뀝니다'); }); }
  function cycle(e){ if(e){ e.stopPropagation(); e.preventDefault(); } S.tx=(S.tx+1)%3; text(); keep(); lab(); if(!tip){ tip=document.createElement('div'); tip.id='txTip'; document.body.appendChild(tip); } tip.textContent='글자 크기: '+NM[S.tx]; tip.className='on'; clearTimeout(tipT); tipT=setTimeout(function(){ tip.className=''; },1600); if(last&&last[0].className==='mp-set'&&last[0].isConnected&&$('mpanel').style.display!=='none') panel.apply(null,last); }
  function mkT(id,cls){ var sp=id==='txDlg', b=document.createElement(sp?'span':'button'); b.id=id; b.className=cls+' txb'; if(sp){ b.setAttribute('role','button'); b.tabIndex=0; b.addEventListener('keydown',function(e){ if(e.key==='Enter'){ cycle(e); } }); } else b.type='button'; b.addEventListener('click',cycle); ['pointerdown','touchstart','mousedown'].forEach(function(n){ b.addEventListener(n,function(e){ e.stopPropagation(); }); }); TB.push(b); return b; }
  $('menuBtn').before(mkT('txSide','panel sbtn')); if($('dlgHead')) $('dlgHead').appendChild(mkT('txDlg','')); setTimeout(function(){ if($('cine')) $('cine').appendChild(mkT('txCine','')); lab(); },0); lab();
  return {panel:panel,S:S,cycle:cycle};
})();
