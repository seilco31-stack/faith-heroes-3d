/* ===== 소리: 성우 목소리와 실제 효과음 =====
   audio/audio.json = {voice:{'인물:글자해시':[초, 판]}, sfx:{이름: 판}}. 2D 게임의 녹음을 tools/audio/sync.py 가 잘라 넣는다.
   대사 글자가 녹음과 똑같을 때만 목소리가 난다. 파일을 못 받으면 예전 합성음과 자막만으로 그대로 돌아간다. */
var SND=(function(){
  var man={voice:{},sfx:{}}, buf={}, st={}, tri={}, keep={}, order=[], cur=null, bus={}, live=[], voOn=true, sig='', log=[];
  try{ voOn=localStorage.getItem('bible-voice')!=='off'; }catch(_){}
  function key(t){ var x=0x811c9dc5, i, c; for(i=0;i<t.length;i++){ c=t.charCodeAt(i); x^=c; x=Math.imul(x,0x01000193)>>>0; } return CHAR_ID+':'+('0000000'+x.toString(16)).slice(-8); }
  function get(u){ return fetch(u).then(function(r){ if(!r.ok) throw r.status; return r.arrayBuffer(); }); }
  /* 시험판은 파일 수를 줄이려고 소리를 인물별 묶음(audio/pack_*.json, base64)으로 올린다 */
  var PK={}; function packed(k,n){ PK[k]=PK[k]||fetch('audio/pack_'+k+'.json',{cache:'no-cache'}).then(function(r){ if(!r.ok) throw r.status; return r.json(); }); return PK[k].then(function(o){ var b=atob(o[n]), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u.buffer; }); }
  function out(k){ var c=AU.ctx; if(!c) return null; if(!bus[k]){ bus[k]=c.createGain(); bus[k].gain.value=k==='vo'||k==='god'?1:k==='amb'?.32:.75; bus[k].connect(voln(k==='amb'?'amb':k==='vo'||k==='god'?'vo':'fx')); if(k==='god'){ bus[k].disconnect(); bus[k].connect(out('vo')); var r=c.createConvolver(), w=c.createGain(), n=Math.floor(c.sampleRate*2.2), b=c.createBuffer(2,n,c.sampleRate), h,i,d; for(h=0;h<2;h++){ d=b.getChannelData(h); for(i=0;i<n;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3.2); } r.buffer=b; w.gain.value=.34; bus[k].connect(r); r.connect(w); w.connect(out('vo')); } } return bus[k]; }
  function duck(on){ var c=AU.ctx; if(!c||!AU.mus) return; var t=c.currentTime, k=on?.18:.7; function g(n,v){ if(n) n.gain.setTargetAtTime(v,t,k); } ducked=!!on; if(typeof BGM!=='undefined'&&BGM) BGM.duck(on); g(AU.mus,on?.16:.55); g(AU.sfx,on?.5:.8); g(AU.amb,on?.3:.6); g(bus.fx,on?.42:.75); g(bus.amb,on?.16:.32); } var ducked=false;
  /* 'v/해시' 는 목소리, 'f/이름' 은 효과음 */
  /* 새끼 양(lamb) 녹음은 사람 웃음처럼 들려서 쓰지 않는다: 어른 양 소리를 조금 높여 대신한다 */
  function real(id){ return id==='f/lamb'?'f/sheep':id; }
  function load(id){ id=real(id);
    var v=id[0]==='v', n=id.slice(2), m=v?man.voice[n]:man.sfx[n]; if(!m||st[id]||!AU.ctx) return; st[id]=1; var sg=sig;
    var p='audio/'+(v?'voice/'+n.replace(':','_'):'sfx/'+n)+'.mp3', ver=v?m[1]:m;
    (man.pack?packed(v?CHAR_ID:'sfx',v?n.split(':')[1]:n):get(p+'?v='+ver).catch(function(){ return get(p); })).then(function(b){ return new Promise(function(ok,no){ AU.ctx.decodeAudioData(b,ok,no); }); }).then(function(b){ if(st[id]!==1) return; buf[id]=b; st[id]=2; delete tri[id]; order.push(id); for(var i=0;order.length>80&&i<order.length;){ var o=order[i]; if(keep[o]||cur&&cur.id===o){ i++; continue; } order.splice(i,1); delete buf[o]; delete st[o]; } },
      /* 못 받으면 조금 뒤에 다시 받는다. 네 번 다 안 되면 20초 쉬었다가 다음에 또 해 본다 */
      function(){ if(sg!==sig||st[id]!==1) return; var n=tri[id]=(tri[id]||0)+1; if(n<5){ st[id]=4; setTimeout(function(){ if(st[id]===4){ delete st[id]; load(id); } },500*Math.pow(2,n-1)); } else { st[id]=3; setTimeout(function(){ if(st[id]===3){ delete st[id]; delete tri[id]; } },20000); } });
  }
  /* 지금 나오는 목소리의 크기와 밝기 (입 모양에 쓴다). 소리를 기다리는 중이면 0, 목소리가 없으면 null */
  var AN=null, AD=null; function voice(){ if(!cur) return null; if(!cur.e) return 0; if(!AN||AU.ctx.state!=='running') return null; AN.getByteTimeDomainData(AD); var s=0, z=0, i, v, p=0; for(i=0;i<1024;i++){ v=(AD[i]-128)/128; s+=v*v; if(v*p<0) z++; if(v) p=v; } return [Math.sqrt(s/1024),Math.max(-1,Math.min(1,(z/1024-.030)*26))]; }
  function start(id,k,o){ o=o||{}; if(id==='f/lamb'){ id='f/sheep'; o.rate=(o.rate||1)*1.12; } var oi=order.indexOf(id); if(oi>=0){ order.splice(oi,1); order.push(id); } var c=AU.ctx, s=c.createBufferSource(), g=c.createGain(), t=c.currentTime+(o.at||0), d=buf[id].duration; s.buffer=buf[id]; if(o.rate) s.playbackRate.value=o.rate; g.gain.value=o.g==null?1:o.g; s.connect(g); if(o.pan&&c.createStereoPanner){ var pn=c.createStereoPanner(); pn.pan.value=o.pan; g.connect(pn); pn.connect(out(k)); } else g.connect(out(k)); if((k==='vo'||k==='god')&&c.createAnalyser){ if(!AN){ AN=c.createAnalyser(); AN.fftSize=1024; AD=new Uint8Array(1024); } g.connect(AN); } s.start(t);
    if(o.len){ if(o.len>d){ s.loop=true; s.loopStart=Math.min(.12,d*.1); s.loopEnd=d-.12; } g.gain.setValueAtTime(g.gain.value,t+Math.max(.05,o.len-.7)); g.gain.linearRampToValueAtTime(.0001,t+o.len); s.stop(t+o.len+.05); }
    var e={s:s,g:g,id:id}; live.push(e); s.onended=function(){ var i=live.indexOf(e); if(i>=0) live.splice(i,1); }; log.push(id); if(log.length>400) log.shift(); return e; }
  function fade(e,sec){ if(!e||e.off) return; e.off=1; var t=AU.ctx.currentTime; try{ e.g.gain.cancelScheduledValues(t); e.g.gain.setTargetAtTime(0,t,sec/3); e.s.stop(t+sec*1.6); }catch(_){} }

  /* ---------- 목소리 ---------- */
  function dur(t){ var m=t&&man.voice[key(t)]; return m?m[0]:0; }
  function pre(L){ if(voOn) L.forEach(function(t){ if(dur(t)) load('v/'+key(t)); }); }
  /* 줄과 줄 사이에 음악이 커졌다 작아졌다 하지 않게, 장면이나 대화가 다 끝나야 음악을 되돌린다 */
  function hush(sec,all){ if(cur){ clearTimeout(cur.w); fade(cur.e,sec||.12); cur=null; } rest(all); }
  var talking=false; function rest(all){ if(all||!(CINE.on()||dlg||talking)) duck(false); }
  /* 같은 글을 남자, 여자, 아이가 다 말하는 이웃은 녹음을 따로 둔다 */
  function alt(t,who){ t=t.replace(/^내 좋은 벗 다윗! /,''); var g=/아이/.test(who||'')?'k':/할머니|아주머니|누이|여인/.test(who||'')?'f':''; return g&&man.voice[key(t+'\x01'+g)]?t+'\x01'+g:t; }
  function say(t,begin,who){ hush(); var god=t[0]!=='('&&/하나님|여호와의 음성/.test(who||''); t=alt(t,who); if(!voOn||AU.muted||!AU.ctx||!dur(t)) return false; if(AU.ctx.state!=='running') wake(); var id='v/'+key(t), me=cur={id:id,n:0}; load(id);
    (function go(){ if(cur!==me) return; if(!st[id]) load(id); if(buf[id]){ duck(true); me.e=start(id,god?'god':'vo'); if(begin) begin(buf[id].duration); me.w=setTimeout(function(){ if(cur===me){ cur=null; rest(); } },buf[id].duration*1000+60); } else if(st[id]===3||me.n++>190){ cur=null; if(begin) begin(0); } else me.w=setTimeout(go,80); })(); return true; }

  /* ---------- 효과음 ---------- */
  function fx(n,o){ var id='f/'+n; if(!AU.ctx||!man.sfx[n]) return false; if(!buf[real(id)]){ load(id); return false; } return start(id,'fx',o); }
  var MAP={hit:['stonehit',.8],coin:['coins',.7],eat:['eat',.9],water:['pour',.8],roar:['lion',.95],growl:['growl',.8],swing:['cloth',.35]}, synth=sfx;
  sfx=function(n,v){ if(CINE.on()){ if(shotCue&&(n==='roar'||n==='hit'||n==='water'||n==='coin')) return; if(n==='roar'&&fx('quake',{g:.8})) return; }
    var m=MAP[n]; if(n==='roar'&&camp.ch!=null&&!IS_DAVID&&!enemies.length) m=['quake',.8]; if(m&&fx(m[0],{g:m[1]*(v==null?1:v),rate:.95+Math.random()*.1})) return; synth(n,v); };

  /* 장면마다 나는 소리: '장면번호 이름 시작(초) 크기 길이(초)' 를 ; 로 이어 적는다. 길이가 소리보다 길면 이어서 되풀이한다 */
  var CUE={
    pit:'0 steps 0 .6 3;0 wind 0 .3 14;1 cloth .3 .7;3 slide .4 .6;4 bodyfall .9 .9;5 windsoft 0 .5 6',
    sold:'0 windsoft 0 .5 5;1 camels .5 .6;2 rope .2 .8;3 coins .3 .9;4 camels .8 .5;4 steps .2 .5 7;5 wind 0 .4 5',
    bush:'0 fire 0 .5 7;1 bigfire 0 .6 4;2 fire 0 .4 4',
    sea:'0 wind 0 .6 6;1 gale 0 .8 7;1 quake .2 .6;1 waves .6 .8 6;2 waves 0 .6 8;2 wind 0 .4 8',
    close:'0 wind 0 .5 4;1 waves 0 .9 7;1 plunge .8 .9;1 quake .3 .6;2 waves 0 .35 6',
    river:'0 river 0 .6 9;1 river 0 .7 3;1 waves .8 .8 6;1 quake .4 .5;2 steps .3 .6 4',
    fall:'0 shofar 0 .7;1 cheer 0 .9;1 shout .4 .8;2 collapse .2 1;2 quake 0 .8 6;2 stones 2 .7;3 collapse 0 .4;3 cheer .8 .5',
    fire:'0 windsoft 0 .5 9;1 thunder 0 .8;1 bigfire .4 1 6;1 ignite .2 .9;2 bigfire 0 .4 6;2 murmur .3 .5',
    calm:'0 growl 0 .5;1 holy 0 .5 7;1 growl 1.5 .25',
    i_joseph0:'0 sheep .8 .4;0 birds 0 .4 6;1 windsoft 0 .3 5', coat:'0 cloth .8 .8;2 grain .3 .5;2 harp .4 .35;3 harp 0 .45;4 windsoft 0 .3 5',
    i_joseph1:'0 camels .6 .5;0 murmur 0 .3 8;1 birds 0 .3 5', trust:'0 chain .4 .5;1 grain .4 .6;1 steps 1 .4 5',
    flee:'1 run 0 .9;1 cloth 0 .8;3 march .3 .4 5;3 gate 2.6 .5', vine:'1 harp .2 .4;1 pour 4.5 .5', forgot:'0 gateopen 0 .7;1 pour .8 .5;2 gate .1 .6;2 windsoft .6 .4 6',
    i_joseph2:'0 murmur .5 .35 6', cows:'1 river 0 .4 6;1 cow 1 .6;2 river 0 .4 8;2 cow .6 .5;2 cow 3 .4', ruler:'0 chain 1.8 .3;1 harp .2 .4;2 cheer .2 .7 6;2 chariot 0 .3 6',
    famine:'0 grain .2 .7;0 grain 2.4 .6;1 wind 0 .6 10;1 murmur 1 .3 8', reveal:'0 cloth .5 .5;0 murmur 0 .25 5;2 murmur .1 .4', embrace:'1 chariot 0 .35 4;1 harp 1 .4;2 windsoft 0 .3 6',
    i_moses0:'0 wind 0 .5 9;1 sheep .8 .5;1 windsoft 0 .4 9', holy:'0 bigfire 0 .4 7;0 leather .5 .6;1 fire 0 .4 8', staffsnake:'0 wood .5 .7;1 snake 0 1;1 snake 2 .7;2 snake .4 .5;3 holy 0 .3 5',
    i_moses1:'0 wind 0 .4 7;0 donkey 1.5 .3;1 windsoft 0 .4 9', aaron:'0 steps 0 .5 3;0 windsoft 0 .4 8', journey:'0 steps 0 .5 6;0 wind 0 .4 7',
    snakes:'0 wood .5 .7;0 snake 1.1 .8;1 snake .4 .8;1 snake 3 .6;2 snake .2 1', plagues:'0 murmur 0 .25 7;1 river 0 .8 5;1 splash .3 .8;2 frogs 0 .9 5;3 wood .5 .7;3 locust .4 .35 5;4 locust 0 .6 7;5 wind 0 .5 6;5 sheep 1 .3;6 gale .2 .35 5;6 murmur 1 .4 4;7 hail 0 .9 6;7 thunder .3 .9;8 locust 0 .9 6;8 gale 0 .5 6;9 wind 0 .5 7;10 windsoft 0 .5 7',
    exodus:'1 march 0 .5 8;1 sheep 1 .4;1 donkey 3 .35;2 steps 0 .4 5;2 bigfire .5 .35 6', i_moses2:'0 waves 0 .6 6;1 chariot 0 .9 6;1 hoof .2 .8 6;2 shout .1 .6;2 waves 0 .4 5',
    i_joshua0:'0 windsoft 0 .5 7;0 fire .5 .3 6;1 murmur 0 .35 5', commission:'0 holy 0 .25 6;1 cheer .5 .4', rahab:'1 leaves .5 .8;2 knock 0 1;2 steps .8 .6 3;4 rope .6 .8;4 crickets 0 .4 9',
    prepare:'0 murmur 0 .3 8;1 cloth .3 .7;1 donkey 1.6 .4;1 rope 1 .5', i_joshua1:'0 river 0 .8 6;1 river 0 .6 5;1 march .3 .4 4', stones:'0 steps 0 .5 7;0 river 0 .3 7;1 stone .4 .9;2 river 0 .3 9',
    i_joshua2:'0 wind 0 .5 6;0 gate .6 .6;1 sword 1.4 .7', captain:'0 holy 0 .3 6;1 holy 0 .2 6', sixdays:'0 march .4 .4 7;1 shofar .2 .7;1 march 0 .5 9', rescue:'0 stones .2 .5;0 wind 0 .3 7;2 cheer 5.5 .5',
    i_elijah0:'0 murmur 0 .3 8;1 steps .3 .5 4', drought:'0 windsoft 0 .3 9;1 march .3 .5 3;2 wind 0 .5 9', ravens:'0 river 0 .6 6;1 wings .3 .9;1 crow .8 .7;1 crow 4 .5;1 river 0 .4 8', dry:'0 wind 0 .6 6;1 wind 0 .4 10',
    widow:'0 wood .4 .3;0 windsoft 0 .3 8;1 holy 0 .25 7', flour:'0 grain .3 .9;1 fire 0 .4 7;1 kidlaugh 2.5 .4', i_elijah1:'0 wind 0 .5 6;1 murmur 0 .5 7',
    howlong:'0 windsoft 0 .3 10;1 wind 0 .5 4', baal:'0 shout 0 .7;0 tamb .4 .6 5;1 murmur 0 .3 9;2 wind 0 .5 8', water:'0 pour .8 .9;0 splash 2.4 .6;1 pour 0 .8;1 splash 1.2 .6',
    i_elijah2:'0 windsoft 0 .4 6;1 windsoft 0 .4 5', seven:'0 windsoft 0 .4 5;1 wind 0 .4 7;1 run 1 .4', cloud:'0 wind 0 .5 6;1 gale 0 .6 7;1 thunderfar 2.6 .8', storm:'0 rain 0 .9 9;0 thunder .4 1;0 chariot .6 .5 6;1 rain 0 .7 7;1 hoof 0 .5 6;1 thunderfar 2 .8',
    i_daniel0:'0 march 0 .5 7;0 wind 0 .4 7;1 chain .5 .5;1 steps .3 .4 10', resolve:'0 pour .8 .5;2 murmur .1 .2 4', tendays:'0 eat .5 .5;0 drink 2.6 .4;0 birds 0 .4 6', wise:'0 murmur .3 .3 7',
    i_daniel1:'0 murmur 0 .3 6;1 birds 0 .3 6', plot:'0 murmur 0 .4 7;2 scroll .2 .8;2 seal 1.8 1', pray1:'0 windsoft 0 .5 6', pray2:'0 birds 0 .5 7', caught:'1 door 0 .9;1 steps .2 .7 3;2 chain .6 .5',
    i_daniel2:'0 march 0 .4 8;1 steps 0 .7;2 collapse .4 .4;2 stone 1.6 1;2 seal 6.5 1;3 lion .3 .7;3 growl 2.2 .6', night:'0 growl .6 .25;0 birds 2 .4 5;1 steps 0 .5 3', lifted:'0 rope .3 .7;0 cheer 3.5 .4;2 cheer 8 .4',
    i_david:'0 sheep .7 .6;0 birds 0 .4 7;1 harp .3 .5;1 windsoft 0 .3 6', d_lion:'0 lamb .4 .7;0 lamb 2.6 .5;0 windsoft 0 .4 5', anoint:'1 pour .8 .5;2 holy 0 .5 8', d_saul:'0 harp 0 .7;1 harp 0 .35',
    taunt:'0 wind 0 .5 8;0 march .2 .3 7;1 clash .1 .5;2 murmur 0 .5 5', armour:'0 leather .4 .8;0 chain 1.2 .5;1 sword .5 .4;1 chain 2.5 .5', faceoff:'0 wind 0 .5 5;0 chain .4 .5;1 wind 0 .4 9',
    d_goliath:'0 gale .6 .35 2;1 stonehit .9 1;2 thud .6 1;2 collapse 1.6 .5;2 quake 1.8 .5;3 cheer 0 1 6;3 run .4 .6;4 cheer .2 .35 6' };
  if(SG&&SG.CUE) for(var ck in SG.CUE) CUE[ck]=SG.CUE[ck];
  var shotCue=null, T={}; Object.keys(CUE).forEach(function(k){ T[k]=CUE[k].split(';').map(function(q){ q=q.split(' '); return {i:+q[0],n:q[1],at:+q[2],g:+q[3],len:+q[4]||0}; }); });
  function scene(c){ sceneOff(); shotCue=null; (T[c.name]||[]).forEach(function(q){ load('f/'+q.n); }); keep={}; var L=c.shots.map(function(h){ return h.sub&&h.sub[1]; }).filter(Boolean); L.forEach(function(t){ if(dur(t)) keep['v/'+key(t)]=1; }); pre(L); }
  function sceneOff(){ live.forEach(function(e){ if(e.scene) fade(e,.9); }); }
  function shot(c,h){ if(!c.i) scene(c); else live.forEach(function(e){ if(e.scene) fade(e,.7); }); hush();
    var Q=(T[c.name]||[]).filter(function(q){ return q.i===c.i; }); shotCue=Q.length&&Q.some(function(q){ return man.sfx[q.n]; }); 
    if(AU.ctx&&!AU.muted) Q.forEach(function(q){ var n=0; (function go(){ if(c.shots[c.i]!==h||c.fin) return; if(buf[real('f/'+q.n)]){ var e=start('f/'+q.n,'fx',{at:n?0:q.at,g:q.g,len:q.len}); e.scene=1; } else if(st[real('f/'+q.n)]!==3&&n++<25) setTimeout(go,100); })(); });
    var t=h.sub&&h.sub[1], d=dur(t); if(!d) return; h.t=Math.max(h.t,d+.5); if(say(t,function(b){ if(c.shots[c.i]!==h) return; c.hold0=0; if(b) h.t=Math.max(h.t,c.t+b+.45); },h.sub[0])&&!(cur&&cur.e)&&AU.ctx.state==='running') c.hold0=d+.45; }
  function end(){ shotCue=null; hush(.4,1); sceneOff(); }

  /* ---------- 대화 ---------- */
  var _rd=renderDlg, _od=openDialog, _cd=closeDialog; renderDlg=function(){ _rd(); if(dlg) say(String(dlg.pages[dlg.i]),null,$('dlgName').textContent); };
  openDialog=function(r,pages,ch){ pre(pages.map(function(t){ return alt(String(t),r&&r.name); })); _od(r,pages,ch); }; closeDialog=function(){ var on=!!dlg; _cd(); if(on) hush(.25,1); };

  /* ---------- 땅에서 늘 나는 소리 ---------- */
  var LAND={redsea:'waves',shittim:'river',cherith:'river',den:'growl',carmel:'wind',midian:'wind',valley:'wind'}, tA=2, tB=6, _s=SG&&Object.keys(SG.A).forEach(function(k){ if(SG.A[k].snd) LAND[k]=SG.A[k].snd; }), _amb=ambTick, _bl=bleat;
  var blT=0; bleat=function(v){ var n=Date.now(); if(CINE.on()||n<blT) return; blT=n+14000+Math.random()*16000; if(!fx('sheep',{g:.34*v,rate:.94+Math.random()*.14})) { if(!man.sfx.sheep) _bl(v); } };
  function amb(n,g,len,pan){ var id='f/'+n; if(!man.sfx[n]) return; if(!buf[real(id)]){ load(id); return; } start(id,'amb',{g:g,len:len,pan:pan,rate:.94+Math.random()*.12}); }
  ambTick=function(dt){ if(!AU.ctx) return; var real=man.sfx.birds, b=AU.bird, c=AU.cric; if(real){ AU.bird=AU.cric=9; } _amb(dt); if(!real) return; AU.bird=b; AU.cric=c; if(CINE.on()||AU.muted) return; var A=AREAS[where], room=A&&A.room||where==='hall'||where==='home'||where==='house', nk=1-dayK();
    if((tA-=dt)<=0){ tA=9+Math.random()*12; if(!room) amb(nk>.6?'crickets':'birds',nk>.6?.5:.55); } if((tB-=dt)<=0){ var n=LAND[where]; tB=n==='waves'||n==='river'?6.2:11+Math.random()*9; if(n) amb(n,n==='growl'?.6:.8,n==='waves'||n==='river'?7:0); else if(!room) amb('windsoft',.5); } };

  /* ---------- 새 소리가 올라오면 켜 둔 채로도 바꾼다 ---------- */
  function pull(){ return fetch('audio/audio.json',{cache:'no-cache'}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(t){ if(t===sig) return; var m=JSON.parse(t), o=man; if(!m.voice||!m.sfx) return; sig=t; man=m; PK={};
    Object.keys(st).forEach(function(id){ var v=id[0]==='v', n=id.slice(2), a=v?(o.voice[n]||[])[1]:o.sfx[n], b=v?(m.voice[n]||[])[1]:m.sfx[n]; if(a!==b){ delete buf[id]; delete st[id]; var i=order.indexOf(id); if(i>=0) order.splice(i,1); } }); }).catch(function(){}); }
  pull(); setInterval(function(){ if(!document.hidden) pull(); },180000);
  var _ai=auInit; auInit=function(){ var n=!AU.ctx; _ai(); if(n&&AU.ctx){ var L=AU.ctx.createDynamicsCompressor(); L.threshold.value=-8; L.knee.value=6; L.ratio.value=10; L.attack.value=.004; L.release.value=.18; AU.master.disconnect(); AU.master.connect(L); L.connect(AU.ctx.destination); ['coins','stonehit','eat','pour','cloth','lamb','birds','lion','growl','knock','donkey'].forEach(function(k){ load('f/'+k); }); } };
  $('sndBtn').addEventListener('click',function(){ if(AU.muted) hush(); });
  var b=document.createElement('button'); b.id='voBtn'; b.className='btn mbtn'; function lab(){ b.textContent=voOn?'성우 목소리: 켜짐':'성우 목소리: 꺼짐'; } lab(); $('sndBtn').after(b);
  b.addEventListener('click',function(){ voOn=!voOn; if(!voOn) hush(); lab(); try{ localStorage.setItem('bible-voice',voOn?'on':'off'); }catch(_){} });
  /* 화면을 가렸다 돌아오거나 전화가 오면 소리가 멈춘 채로 있다. 다음에 누를 때 다시 켠다 */
  function wake(){ var c=AU.ctx; if(c&&c.state!=='running'&&c.state!=='closed') try{ var p=c.resume(); if(p&&p.catch) p.catch(function(){}); }catch(_){} }
  ['pointerdown','pointerup','touchend','click','keydown'].forEach(function(n){ window.addEventListener(n,wake,true); }); document.addEventListener('visibilitychange',function(){ if(!document.hidden) wake(); });
  return {voice:voice,pre:pre,talk:function(on){ talking=on; if(!on) hush(.4,1); },ducked:function(){ return ducked; },bus:out,amb:amb,shot:shot,end:end,fx:fx,say:say,hush:hush,dur:dur,pull:pull,cues:T,log:log,man:function(){ return man; },state:function(){ return {st:st,cur:cur&&cur.id,live:live.map(function(e){ return e.id; })}; }};
})();
/* 여는 글: 줄마다 목소리가 끝날 때까지 글을 띄워 둔다. 소리가 꺼져 있으면 예전처럼 3.6초씩 */
(function(){ var D=['유다 땅, 베들레헴.','나는 다윗.\n이새의 여덟 아들 가운데 막내다.','형들이 집안의 일을 맡는 동안\n나는 들에서 아버지의 양을 친다.','아무도 눈여겨보지 않는 목동.\n그러나 주님은 사람의 중심을 보신다.'];
  playIntro=function(done){ var el=$('intro'), p=$('introText'), sk=$('introSkip'), i=0, tm=null, over=false, L=CH.intro||D; el.style.display='flex'; el.style.opacity=1; uiOpen=true; SND.talk(true); SND.pre(L);
    function end(){ if(over) return; over=true; clearTimeout(tm); SND.talk(false); sk.classList.remove('on'); el.style.opacity=0; setTimeout(function(){ el.style.display='none'; },900); uiOpen=false; done(); }
    function next(){ if(over) return; if(i>=L.length){ end(); return; } p.classList.remove('on');
      tm=setTimeout(function(){ if(over) return; var t=L[i++], n=i, v=SND.dur(t); p.textContent=t; p.classList.add('on'); if(AU.ctx) pluck(293.66*ratio([0,2,4,7][i-1]||0),AU.ctx.currentTime,v?.1:.25);
        if(!SND.say(t,function(b){ if(over||i!==n) return; clearTimeout(tm); tm=setTimeout(next,b?Math.max(2600,b*1000+650):3600); })) tm=setTimeout(next,3600); },550); }
    sk.classList.remove('on'); setTimeout(function(){ if(!over) sk.classList.add('on'); },1000); sk.onclick=end; next(); }; })();
if(DEVMODE&&window.__dev){ window.__dev.SND=SND; __dev.dlg=function(r,p){ if(p) openDialog(r,p); else closeDialog(); }; __dev.talkData=function(){ return {intro:CH.intro||null,camp:CAMPS[CHAR_ID]||null}; }; }
