// art.js 종류 [거르기] : 게임 속 3D 로 카드 그림을 그려 tmp/art/*.png 로 저장. 종류 = hero | skin | animal | bg | card | mini
// 여러 개를 나눠 돌리기: PART=0/3
const {chromium}=require('playwright'),fs=require('fs');const [,,kind,flt]=process.argv,[pi,pn]=(process.env.PART||'0/1').split('/').map(Number);
const SZ={hero:[420,420],role:[420,420],skin:[330,370],animal:[300,300],bg:[640,360],card:[800,450],mini:[640,360]}[kind];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:SZ[0],height:SZ[1]},deviceScaleFactor:+(process.env.DPR||1)});const p=await c.newPage();p.setDefaultTimeout(110000);
p.on('pageerror',e=>console.log('E',e.message.slice(0,300),(e.stack||'').split('\n').slice(1,4).join('|')));
await p.addInitScript(()=>{try{localStorage.setItem('bible-char','moses')}catch(e){};let q=[],T=1000;window.requestAnimationFrame=f=>{q.push(f);return q.length};window.__nr=1;window.sim=n=>{window.__nr=1;for(let i=0;i<n;i++){T+=33;const c=q;q=[];c.forEach(f=>f(T))}};window.draw=()=>{window.__nr=0;T+=1;const c=q;q=[];c.forEach(f=>f(T));window.__nr=1}});
await p.goto('http://localhost:8123/game/index.html#dev');await p.waitForTimeout(3000);await p.evaluate(()=>{sim(3);const s=document.createElement('style');s.textContent='body *{visibility:hidden!important} .artc{visibility:visible!important}';document.head.appendChild(s);document.querySelector('#view canvas').classList.add('artc')});
await p.addScriptTag({content:fs.readFileSync(__dirname+'/artpage.js','utf8')});
await p.evaluate(()=>Promise.all(['sheep','goat','camel','donkey','horse','cow','cowthin','deer','wolf','fox','hen','dove','raven','snake','whale','elephant','lion'].map(k=>k==='lion'?(__dev.bst().make('lion'),new Promise(r=>setTimeout(r,2500))):new Promise(r=>__dev.bst().need(k,r)))));
if(kind==='role')await p.evaluate(r=>{window.ROLES=r},JSON.parse(fs.readFileSync(__dirname+'/roles.json')));
let L=await p.evaluate(([k,f])=>ART.list(k,f),[kind,flt||'']);L=L.filter((_,i)=>i%pn===pi);
for(const n of L){try{await p.evaluate(([k,n])=>ART.make(k,n),[kind,n]);await p.evaluate(()=>{sim(ART.pre||24);draw();return 1});await p.screenshot({path:`tmp/art/${n}.png`})}catch(e){console.log('X',n,String(e).slice(0,200))}}
console.log(kind,L.length);await b.close()})()
