// 누르기·목소리 시험(진짜 터치와 자판, 느린 인터넷): CHAR=인물 node voskip.js W H touch|key [늦춤ms] [첫 실패 횟수]
const {chromium}=require('playwright');(async()=>{const [,,W,H,mode,lag='0',fail='0']=process.argv,touch=mode==='touch';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--autoplay-policy=document-user-activation-required']});
const cx=await b.newContext({viewport:{width:+W,height:+H},hasTouch:touch,isMobile:touch});const p=await cx.newPage();p.setDefaultTimeout(60000);const out=[],no=(k,v)=>out.push((v?'좋음 ':'나쁨 ')+k);
p.on('pageerror',e=>out.push('오류 '+e.message.slice(0,200)));const F={};
await p.route(/audio\/voice\//,async r=>{const u=r.request().url();F[u]=(F[u]||0)+1;await new Promise(x=>setTimeout(x,+lag));if(F[u]<=+fail)return r.abort();return r.continue()});
await p.addInitScript(c=>{localStorage.setItem('bible-char',c);localStorage.setItem('bible-boot','new');let q=[],T=1000;window.requestAnimationFrame=f=>{q.push(f);return q.length};window.sim=n=>{window.__nr=1;for(let i=0;i<n;i++){T+=33;const c=q;q=[];c.forEach(f=>f(T))}window.__nr=0}},process.env.CHAR||'abraham');
await p.goto('http://localhost:8123/game/index.html?new&tap#dev');await p.waitForSelector('#tapGo');no('소리가 막혀 있으면 누르기 안내',true);
const tap=async(x,y)=>touch?p.touchscreen.tap(x,y):p.mouse.click(x,y),run=async ms=>p.evaluate(async ms=>{const e=performance.now()+ms;let l=performance.now();while(performance.now()<e){await new Promise(r=>setTimeout(r,25));const n=performance.now();sim(Math.max(1,Math.round((n-l)/33)));l=n}},ms);
await tap(W/2,H/2);await run(1500);if(process.env.ISHOT)await p.screenshot({path:process.env.ISHOT});
no('누른 뒤 소리 켜짐',await p.evaluate(()=>__dev.AU().state==='running'));
const box=s=>p.evaluate(s=>[...document.querySelectorAll(s)].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'}).map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.right,r.bottom].map(Math.round).concat(e.textContent.slice(0,14))}),s);
const I=(await box('#introSkip'))[0];out.push('첫 건너뛰기 '+I);const hit=(a,b)=>a&&b&&a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3];
out.push('첫 글 녹음 '+await p.evaluate(()=>JSON.stringify([document.querySelector('#introText').textContent].map(t=>__dev.SND.dur(t)))));
if(I){await run(700);await tap((I[0]+I[2])/2,(I[1]+I[3])/2)}await run(1500);no("첫 건너뛰기 한 번에 넘어감",await p.evaluate(()=>+document.querySelector("#intro").style.opacity===0));
// 이야기에 다가가 대화 → 장면
const st=()=>p.evaluate(()=>({c:__dev.cine(),d:getComputedStyle(document.querySelector('#dlg')).display!=='none',a:getComputedStyle(document.querySelector('#actBtn')).display!=='none',s:__dev.SND.state().cur}));
let scenes=0,g=0,ov=new Set(),lastBtn=null,miss=[];
while(g++<60&&scenes<3){let s=await st();
 if(s.c){scenes++;const n0=await p.evaluate(()=>__dev.CINE.ctx().name);
  if(lastBtn)for(let i=0;i<5;i++){await tap(...lastBtn);await run(120)}
  if(!touch){for(let i=0;i<4;i++){await p.keyboard.press('Space');await p.keyboard.press('KeyE');await run(150)}}
  await run(700);no('장면 '+n0+': 대화 자리를 이어 눌러도 장면이 계속됨',await p.evaluate(n=>{const c=__dev.CINE.ctx();return c&&c.name===n},n0));
  if(scenes<3){ // 끝까지 보며 목소리가 다 나오는지
   const R=await p.evaluate(async()=>{const c=__dev.CINE.ctx(),h=c.shots.map(h=>h.sub&&__dev.SND.dur(h.sub[1])?h.sub:null),t0=performance.now(),L=[];let l=t0,seen={},wait=0;__dev.SND.log.forEach(x=>{if(x[0]==='v')seen[x]=1});
    while(__dev.CINE.ctx()===c&&performance.now()-t0<48000){await new Promise(r=>setTimeout(r,25));const n=performance.now();sim(Math.max(1,Math.round((n-l)/33)));l=n}
    return {need:h.slice(0,c.i+1).filter(Boolean).length,said:__dev.SND.log.filter(x=>x[0]==='v').length,sec:Math.round((performance.now()-t0)/1000),bg:__dev.BGM.log.slice(-3),shots:c.shots.length,at:c.i}});
   out.push('장면 '+n0+' '+JSON.stringify(R));no('목소리 '+R.said+'/'+R.need,R.said>=R.need);if(await p.evaluate(()=>!!__dev.CINE.ctx()))scenes=3;await p.evaluate(()=>{__dev.SND.log.length=0})}
  if(await p.evaluate(()=>!!__dev.CINE.ctx())){const k=(await box('#cineSkip'))[0];out.push('장면 건너뛰기 '+k);if(touch)await tap((k[0]+k[2])/2,(k[1]+k[3])/2);else{await p.keyboard.down('Space');await run(900);await p.keyboard.up('Space')}await run(300);no('건너뛰기를 제대로 누르면 넘어감',await p.evaluate(n=>{const c=__dev.CINE.ctx();return !c||c.name!==n},n0))}
  await p.evaluate(()=>{__dev.SND.log.length=0});continue}
 if(s.d){const B=await box('#dlgBtns button'),k=B[0];if(k){lastBtn=[(k[0]+k[2])/2,(k[1]+k[3])/2];B.forEach(q=>{if(hit(q,I))ov.add('첫 건너뛰기~'+q[4])});if(touch)await tap(...lastBtn);else await p.keyboard.press('Space')}await run(330);continue}
 await p.evaluate(()=>{const c=__dev.camp(),P=__dev.W().P,r=c.type==='talk'&&__dev.W().npcs.find(r=>r.id===c.npc),t=r?[r.x,r.z]:null;if(c.area&&c.area!==c.where)__dev.warp(c.area);if(t){P.x=t[0]+.9;P.z=t[1]+.9}else if(c.at){P.x=c.at[0];P.z=c.at[1]}else if(c.pts&&c.pts.length){const q=c.pts[c.got?0:0];P.x=q[0];P.z=q[1]}});await run(400);
 const A=(await box('#actBtn'))[0];if(A){if(touch)await tap((A[0]+A[2])/2,(A[1]+A[3])/2);else await p.keyboard.press('KeyE')}await run(400)}
no('건너뛰기와 대화 단추가 겹치지 않음'+[...ov],!ov.size);out.push('장면 '+scenes+' BGM '+await p.evaluate(()=>JSON.stringify(__dev.BGM.state())+__dev.BGM.bed()+' '+__dev.BGM.log));
if(process.env.SHOT)await p.screenshot({path:process.env.SHOT});console.log((process.env.CHAR||'')+' '+process.argv.slice(2).join(' ')+'\n  '+out.join('\n  '));await b.close()})().catch(e=>{console.log('시험 멈춤',e.message.slice(0,300));process.exit(1)});
