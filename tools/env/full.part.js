/* ---------- 전체 화면: 로비 위쪽 단추, 메뉴 단추, 휴대폰은 처음 누를 때 자동으로 ---------- */
(function(){
  var R=document.documentElement, req=R.requestFullscreen||R.webkitRequestFullscreen, ex=document.exitFullscreen||document.webkitExitFullscreen, KEY='bible3d-full', btns=[], mine=false;
  function isFs(){ return !!(document.fullscreenElement||document.webkitFullscreenElement); }
  function inApp(){ try{ return matchMedia('(display-mode: fullscreen)').matches&&!isFs()||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true; }catch(_){ return false; } }
  function get(){ try{ return localStorage.getItem(KEY); }catch(_){ return null; } }
  function set(v){ try{ localStorage.setItem(KEY,v); }catch(_){} }
  if(inApp()) return;
  var ios=/iPhone|iPod/.test(navigator.userAgent)&&!req;
  if((!req||!ex)&&!ios) return;
  function want(){ var v=get(); return v?v==='1':isTouch; }
  function enter(){ if(isFs()) return; try{ var p=req.call(R,{navigationUI:'hide'}); if(p&&p.catch) p.catch(function(){}); }catch(_){} }
  function leave(){ mine=true; try{ var p=ex.call(document); if(p&&p.catch) p.catch(function(){}); }catch(_){} }
  function sync(){ var on=isFs(); btns.forEach(function(b){ b.setAttribute('aria-pressed',String(on)); b.textContent=b.id==='fsBtn'?(on?'전체 화면 끄기':'전체 화면으로 보기'):(on?'작게 보기':'전체 화면'); }); }
  function tip(){ MT.toast('아이폰은 Safari 공유 단추에서 "홈 화면에 추가"를 누르면 전체 화면으로 열려요'); }
  function toggle(e){ e.stopPropagation(); if(ios) return tip(); if(isFs()){ set('0'); leave(); } else { set('1'); enter(); } }
  function mk(id,cls){ var b=document.createElement('button'); b.type='button'; b.id=id; b.className=cls; b.addEventListener('click',toggle); btns.push(b); return b; }
  var c=document.querySelector('.lb-chips'); if(c) c.appendChild(mk('fsChip','lb-chip'));
  $('sndBtn').before(mk('fsBtn','btn mbtn'));
  /* 기기의 뒤로 가기로 나가면 이번에는 다시 켜지 않는다. 다음에 게임을 열면 다시 전체 화면 */
  var off=false, was=false;
  function chg(){ var on=isFs(); if(was&&!on&&!mine) off=true; if(on) off=false; mine=false; was=on; sync(); setTimeout(function(){ window.dispatchEvent(new Event('resize')); },120); }
  document.addEventListener('fullscreenchange',chg); document.addEventListener('webkitfullscreenchange',chg);
  if(!ios) window.addEventListener('click',function(e){ if(!e.isTrusted||off||isFs()||!want()) return; if(e.target.closest&&e.target.closest('#fsChip,#fsBtn,input,textarea,a')) return; enter(); },true);
  if(!ios) window.addEventListener('touchend',function(e){ if(!e.isTrusted||off||isFs()||!want()||!started) return; if(e.target.closest&&e.target.closest('#fsChip,#fsBtn')) return; enter(); },true);
  sync();
})();
