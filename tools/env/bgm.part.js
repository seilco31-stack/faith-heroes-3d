/* ===== 배경 음악: 장면과 땅에 맞춰 녹음된 음악을 튼다 =====
   music/*.mp3 = 2D 게임과 같은 24곡(FreePD, CC0). 장면마다 어느 곡인지는 env/mood.json (mood.py 가 만들고 mood_fix.json 이 바로잡는다).
   땅에서는 한 곡이 끝나면 잠시 쉬며 바람과 새소리를 들려준다. 음악을 못 받으면 예전 합성음이 난다. */
var BGM=(function(){
  var MOOD=/*MOOD*/{}/*MOOD*/, SCN=MOOD[CHAR_ID]||{}, V='1', LOUD=.5, LOW=.2, FADE=2.4;
  var on=true, cur=null, bus=null, want='', busy='', bad={}, sc='', scT=0, fight=0, calm=9, rest=0, idx={}, talk=false, log=[];
  try{ on=localStorage.getItem('bible-music')!=='off'; }catch(_){}
  /* 땅의 종류마다 번갈아 트는 곡 */
  var DAY={town:['pastoral','joy','hymn2'],green:['pastoral','hymn','eden'],hill:['journey','hymn2','pastoral'],dry:['desert','journey','prayer2'],shore:['sea','hymn','journey'],city:['palace','journey','hymn2'],wild:['desert','tense2'],room:['prayer2','hymn2']}, NIGHT=['night','prayer2','hymn2'];
  var KIND={village:'town',home:'room',house:'room',hall:'city',valley:'dry',midian:'dry',redsea:'shore',hebron:'hill',estate:'city',court:'city',prison:'room',shittim:'dry',jericho:'dry',cherith:'green',carmel:'hill',babylon:'city',dhouse:'room',den:'wild',eden:'green'};
  function kind(){ var S=SG&&SG.A[where], A=AREAS[where]; if(where==='village'&&P.z>27) return 'green'; return KIND[where]||(A&&A.room?'room':S&&S.k)||'town'; }
  function out(){ var c=AU.ctx; if(!bus&&c){ bus=c.createGain(); bus.gain.value=LOUD; bus.connect(voln('mus')); } return bus; }
  function duck(d){ talk=!!d; level(); }
  function level(){ if(!bus) return; var v=lyreT>0?0:talk?LOW:CINE.on()?LOUD:LOUD*.8; if(bus._v===v) return; bus._v=v; bus.gain.setTargetAtTime(v,AU.ctx.currentTime,talk?.25:.8); }
  /* 기억 공간을 아끼려고 32kHz 로 풀고, 한 번에 한두 곡만 들고 있는다 */
  function decode(b){ var c=AU.ctx, O=window.OfflineAudioContext||window.webkitOfflineAudioContext, k=c; try{ if(O) k=new O(2,32,32000); }catch(_){} return new Promise(function(ok,no){ var b2=b.slice(0); k.decodeAudioData(b,ok,function(){ c.decodeAudioData(b2,ok,no); }); }); }
  function voice(buf,sec){ var c=AU.ctx, s=c.createBufferSource(), g=c.createGain(), t=c.currentTime; s.buffer=buf; s.connect(g); g.connect(out()); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(1,t+sec); s.start(t); return {s:s,g:g,t0:t,d:buf.duration}; }
  function drop(v,sec){ if(!v) return; var t=AU.ctx.currentTime; try{ v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0,t,sec/3); v.s.stop(t+sec*1.6); v.s.onended=function(){ v.g.disconnect(); }; }catch(_){} }
  function off(sec){ if(cur){ drop(cur.v,sec||FADE); cur=null; } }
  function go(n,loop){
    if(cur&&cur.n===n){ cur.loop=loop; return; } if(busy===n||bad[n]>Date.now()) return; busy=n;
    fetch('music/'+n+'.mp3?v='+V).then(function(r){ if(!r.ok) throw r.status; return r.arrayBuffer(); }).then(decode).then(function(b){ if(busy!==n) return; busy=''; if(want!==n||!on) return; off(); cur={n:n,b:b,loop:loop,v:voice(b,1.8)}; log.push(n); },function(){ if(busy===n) busy=''; bad[n]=Date.now()+20000; });
  }
  function pick(){ /* 지금 어울리는 곡과 되풀이할지 */
    if(CINE.on()){ if(sc) return [sc,true]; } else if(sc&&(dlg||(scT-=.4)>0)) return [sc,true]; else sc='';
    fight=inCombat?fight+.4:0; calm=inCombat?0:calm+.4; if(fight>.7||(cur&&cur.n==='battle'&&calm<4)) return ['battle',true];
    var k=kind(), L=isNight()&&k!=='room'?NIGHT:DAY[k]||DAY.town, key=L.join(); if(L.indexOf(want)>=0&&(cur&&cur.n===want||busy===want)) return [want,false];
    if(rest>0){ rest-=.4; return null; } var i=idx[key]=((idx[key]==null?-1:idx[key])+1)%L.length; return [L[i],false];
  }
  function tick(){
    var c=AU.ctx; if(!c||c.state!=='running'||document.hidden) return; out(); level();
    if(!on||AU.muted||!started){ want=''; off(1); return; }
    if(cur&&c.currentTime-cur.v.t0>cur.v.d-3.6){ var o=cur.v; cur.sum=(cur.sum||0)+o.d; if(cur.loop||cur.sum<85){ cur.v=voice(cur.b,3); drop(o,3); } else { drop(o,3); cur=null; want=''; rest=22+Math.random()*20; } }
    var p=pick(); if(!p){ want=''; off(); return; } if(p[0]!==want){ want=p[0]; if(p[1]) rest=0; } go(p[0],p[1]);
  }
  setInterval(tick,400);
  var _shot=SND.shot, _end=SND.end;
  SND.shot=function(c,h){ if(!c.i){ sc=SCN[c.name]||'journey'; tick(); } _shot(c,h); };
  SND.end=function(){ scT=9; _end(); };
  /* 예전 합성음은 수금을 탈 때, 또는 음악을 껐거나 못 받았을 때만 난다 */
  var _mt=musicTick; musicTick=function(){ if(lyreT>0||(on&&bad[want]>Date.now()&&!cur)) _mt(); else if(AU.ctx) AU.next=0; level(); };
  var b=document.createElement('button'); b.id='bgBtn'; b.className='btn mbtn'; function lab(){ b.textContent=on?'배경 음악: 켜짐':'배경 음악: 꺼짐'; } lab(); $('voBtn').after(b);
  b.addEventListener('click',function(){ on=!on; lab(); tick(); try{ localStorage.setItem('bible-music',on?'on':'off'); }catch(_){} });
  return {duck:duck,kind:kind,log:log,decode:decode,mood:SCN,state:function(){ return {cur:cur&&cur.n,want:want,busy:busy,sc:sc,rest:rest,kind:kind(),v:bus&&bus._v}; }};
})();
if(DEVMODE&&window.__dev) { window.__dev.BGM=BGM; window.__dev.AU=function(){ return AU.ctx; }; }

/* ---------- 땅마다 다른 주변 소리: 이쪽저쪽에서 가끔 하나씩 들린다 ---------- */
(function(){
  /* 이름 크기 (길이) */
  var A={town:'murmur .35 7;hammer .3;donkey .3;dove .4;pots .3;kidlaugh .28;chop .28;cow .28;grain .3;loom .25;wings .3',
    green:'leaves .45;dove .4;sheep .3;wings .35;cow .22;birds .5;windsoft .4 6',hill:'leaves .4;dove .35;crow .22;windsoft .5 7;wings .3;donkey .2',
    dry:'wind .4 7;windsoft .5 7;camels .25;crow .22;donkey .2;stones .18',shore:'splash .3;oar .3;shipcreak .3;wings .35;net .3;windsoft .4 6',
    city:'murmur .4 7;hammer .25;hoof .25 4;dove .4;harp .22;chariot .16 4;cheer .1;pots .25',wild:'wind .5 7;stones .25;crow .22;leaves .3',room:'fire .3 7;steps .16 3'};
  var N='windsoft .45 7;fire .22 6;leaves .25;wings .15', M='rooster .4;dove .45;birds .5', P2={prison:'chain .25;drip .35;steps .2 3',den:'drip .35;growl .25;stones .2',court:'harp .3;steps .2 3;murmur .2 6',hall:'harp .3;steps .2 3;murmur .2 6'};
  Object.keys(A).forEach(function(k){ A[k]=sp(A[k]); }); Object.keys(P2).forEach(function(k){ P2[k]=sp(P2[k]); }); N=sp(N); M=sp(M);
  function sp(s){ return s.split(';').map(function(q){ q=q.split(' '); return [q[0],+q[1],+q[2]||0]; }); }
  /* 늘 깔리는 배경 소리: amb/*.mp3 는 42초이고 뒤 2초가 앞과 같아서 40초마다 이으면 이음새가 없다 */
  var BED={town:'town',green:'field',hill:'garden',dry:'desert',shore:'sea',city:'palace',wild:'desert',room:'camp'}, BEDW={prison:'cave',den:'den',cherith:'river',court:'palace',hall:'palace',eden:'garden',redsea:'sea'}, bed=null, want='', load='', wait=0;
  function bedName(){ var k=BGM.kind(); if(BEDW[where]&&(where!=='cherith'||!isNight())) return BEDW[where]; if(k==='room') return BED.room; return isNight()&&k!=='shore'?'night':hour>=5&&hour<7&&k!=='shore'?'dawn':BED[k]||'field'; }
  function bedTick(){ var c=AU.ctx; if(!c||c.state!=='running'||document.hidden||!started) return; var t=c.currentTime;
    if(!CINE.on()) want=bedName(); if(bed){ var v=SND.ducked()?.2:CINE.on()?.3:.5; if(bed.v!==v){ bed.v=v; bed.g.gain.setTargetAtTime(v,t,1); } }
    if(!want||load===want||bed&&bed.n===want||wait>Date.now()) return; var n=load=want;
    fetch('amb/'+n+'.mp3?v=1').then(function(r){ if(!r.ok) throw r.status; return r.arrayBuffer(); }).then(BGM.decode).then(function(b){ if(load!==n) return; load=''; if(want!==n) return; var c=AU.ctx, t=c.currentTime, s=c.createBufferSource(), g=c.createGain(); if(bed){ var o=bed; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0,t,1); o.s.stop(t+6); }
      s.buffer=b; s.loop=true; s.loopStart=1; s.loopEnd=Math.min(41,b.duration); s.connect(g); g.connect(voln('amb')); g.gain.value=0; s.start(t); bed={n:n,s:s,g:g,v:-1}; },function(){ if(load===n) load=''; wait=Date.now()+20000; }); }
  setInterval(bedTick,500); BGM.bed=function(){ return bed&&bed.n; };
  var t=5, last='';
  var _amb=ambTick; ambTick=function(dt){ _amb(dt); if(!AU.ctx||AU.muted||CINE.on()||dlg||!started) return; if((t-=dt)>0) return; t=4+Math.random()*8;
    var k=BGM.kind(), L=P2[where]||(k==='room'?A.room:isNight()?N:hour>=5&&hour<7?M:A[k])||A.town, q=L[Math.floor(Math.random()*L.length)]; if(q[0]===last&&L.length>1) q=L[(L.indexOf(q)+1)%L.length]; last=q[0];
    if(where==='eden'&&CHAR_ID==='adam'&&/murmur|hammer|pots|kidlaugh|chop|loom/.test(q[0])) return;
    SND.amb(q[0],q[1],q[2],(Math.random()*2-1)*.8); };
  /* 발소리는 땅에 따라 다르게: 돌길은 또각, 모래는 사각, 풀은 부드럽게 */
  var _sfx=sfx, G={town:[900,1.1,.085,.06],city:[1250,1.6,.085,.055],room:[700,1.4,.07,.06],dry:[2300,.5,.045,.13],wild:[1500,.6,.06,.11],shore:[2000,.5,.05,.14],green:[620,.6,.075,.09],hill:[820,.7,.08,.08]};
  sfx=function(n,v){ if(n!=='step'||!AU.ctx) return _sfx(n,v); var g=G[BGM.kind()]||G.green, r=.85+Math.random()*.3, t=AU.ctx.currentTime, run=P.speed>4.2?1.35:1; noiseHit(t,g[3],g[0]*r,g[1],g[2]*r*run,'bandpass'); if(Math.random()<.6) noiseHit(t+.05+Math.random()*.02,g[3]*.7,g[0]*1.5*r,g[1],g[2]*.4*run,'bandpass'); };
})();
