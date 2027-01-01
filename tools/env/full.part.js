/* ---------- 전체 화면: 로비 위쪽 단추, 메뉴 단추, 휴대폰은 처음 누를 때 자동으로 ---------- */
var FULL={state:function(){ return 'app'; },is:function(){ return true; },toggle:function(){}};
(function(){
  var R=document.documentElement, req=R.requestFullscreen||R.webkitRequestFullscreen, ex=document.exitFullscreen||document.webkitExitFullscreen, KEY='bible3d-full', btns=[], mine=false;
  function isFs(){ return !!(document.fullscreenElement||document.webkitFullscreenElement); }
  function inApp(){ try{ return matchMedia('(display-mode: fullscreen)').matches&&!isFs()||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true; }catch(_){ return false; } }
  function get(){ try{ return localStorage.getItem(KEY); }catch(_){ return null; } }
  function set(v){ try{ localStorage.setItem(KEY,v); }catch(_){} }
  if(inApp()) return;
  var ios=/iPhone|iPod/.test(navigator.userAgent)&&!req;
  var addr=location.href.split('#')[0];
  function chrome0(){ if(/Android/.test(navigator.userAgent)) location.href='intent://'+addr.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end'; }
  FULL={state:function(){ return ios?'ios':(!req||!ex||FULL.bad)?'none':'ok'; },is:isFs,toggle:function(){},chrome:chrome0,addr:addr,android:/Android/.test(navigator.userAgent)};
  if((!req||!ex)&&!ios){ var s0=document.querySelector('.lb-chips'); if(s0){ var q0=document.createElement('button'); q0.type='button'; q0.id='fsChip'; q0.className='lb-chip'; q0.textContent='전체 화면'; q0.addEventListener('click',function(){ MT.open('set'); }); s0.appendChild(q0); } return; }
  function want(){ var v=get(); return v?v==='1':isTouch; }
  function enter(ask){ if(isFs()) return; function no(){ if(!ask) return; FULL.bad=1; MT.toast('이 창에서는 전체 화면을 쓸 수 없어요. 설정에서 여는 방법을 볼 수 있어요'); if(FULL.redraw) FULL.redraw(); } try{ var p=req.call(R,{navigationUI:'hide'}); if(p&&p.catch) p.catch(no); }catch(_){ no(); } }
  function leave(){ mine=true; try{ var p=ex.call(document); if(p&&p.catch) p.catch(function(){}); }catch(_){} }
  function sync(){ var on=isFs(); btns.forEach(function(b){ b.setAttribute('aria-pressed',String(on)); if(b.id==='fsSide'){ b.setAttribute('aria-label',on?'전체 화면 끄기':'전체 화면으로 보기'); b.innerHTML='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(on?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')+'"/></svg>'; return; } b.textContent=b.id==='fsBtn'?(on?'전체 화면 끄기':'전체 화면으로 보기'):(on?'작게 보기':'전체 화면'); }); }
  function tip(){ MT.toast('아이폰은 Safari 공유 단추에서 "홈 화면에 추가"를 누르면 전체 화면으로 열려요'); }
  function toggle(e){ e.stopPropagation(); if(ios) return tip(); if(isFs()){ set('0'); leave(); } else { set('1'); enter(1); } }
  FULL.toggle=function(){ toggle({stopPropagation:function(){}}); }; FULL.auto=want; FULL.setAuto=function(v){ set(v?'1':'0'); };
  function mk(id,cls){ var b=document.createElement('button'); b.type='button'; b.id=id; b.className=cls; b.addEventListener('click',toggle); btns.push(b); return b; }
  var c=document.querySelector('.lb-chips'); if(c) c.appendChild(mk('fsChip','lb-chip'));
  $('sndBtn').before(mk('fsBtn','btn mbtn')); $('menuBtn').before(mk('fsSide','panel sbtn'));
  /* 기기의 뒤로 가기로 나가면 이번에는 다시 켜지 않는다. 다음에 게임을 열면 다시 전체 화면 */
  var off=false, was=false;
  function chg(){ var on=isFs(); if(was&&!on&&!mine) off=true; if(on) off=false; mine=false; was=on; sync(); if(FULL.redraw) FULL.redraw(); setTimeout(function(){ window.dispatchEvent(new Event('resize')); },120); }
  document.addEventListener('fullscreenchange',chg); document.addEventListener('webkitfullscreenchange',chg);
  if(!ios) window.addEventListener('click',function(e){ if(!e.isTrusted||off||isFs()||!want()) return; if(e.target.closest&&e.target.closest('#fsChip,#fsBtn,#fsSide,.st-fs,input,textarea,a')) return; enter(); },true);
  if(!ios) window.addEventListener('touchend',function(e){ if(!e.isTrusted||off||isFs()||!want()||!started) return; if(e.target.closest&&e.target.closest('#fsChip,#fsBtn,#fsSide,.st-fs')) return; enter(); },true);
  sync();
})();
