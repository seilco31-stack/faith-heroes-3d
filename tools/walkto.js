(async()=>{ /* 실제 방향키로 목표까지 걸어가 본다. 사람이 한 프레임에 튀는지도 잰다 */
const w=__dev.W(),P=w.P,out=[];const key=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,key:c,bubbles:true}));
let last='',stuck=0,px=P.x,pz=P.z,jump={};let prev=new Map();key('KeyW',1);key('ShiftLeft',1);
const chk=()=>w.npcs.forEach(r=>{const q=prev.get(r);if(q){const d=Math.hypot(r.x-q[0],r.z-q[1]);if(d>.25)jump[r.name]=Math.max(jump[r.name]||0,+d.toFixed(2))}prev.set(r,[r.x,r.z])});
for(let g=0;g<(window.MAXG||2600);g++){const c=__dev.camp();if(__dev.cine()){const i=__dev.CINE.shot();if(last!=='c'+i){last='c'+i;out.push('장면'+i)}sim(6);await new Promise(r=>setTimeout(r,15));prev=new Map();continue}const k=c.ch+'/'+c.st;if(k!==last){last=k;stuck=0;out.push(k+' '+(c.o||'').slice(0,14))}
if(c.done||c.ch>=(window.TOCH||1)){break}
const vis=e=>e&&getComputedStyle(e).display!=='none';const qr=document.querySelector('#qres');if(vis(qr)){document.querySelector('#qrBtns button').click();sim(1);continue}
const ga=document.querySelector('#gauge');if(vis(ga)){sim(1+(Math.random()*9|0));ga.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));sim(32);continue}
const dlg=document.querySelector('#dlg');if(vis(dlg)){const b=[...dlg.querySelectorAll('button')].filter(vis);const ok=b.find(x=>c.ok&&x.textContent.includes(c.ok))||b[0];ok?ok.click():0;dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e',bubbles:true}));sim(1);continue}
if(c.lock||__dev.st().ui){await new Promise(r=>setTimeout(r,60));sim(1);chk();continue}
let t=c.at;if(c.type==='talk'){const r=w.npcs.find(r=>r.id===c.npc);t=[r.x,r.z]}if(c.pts)t=c.pts[c.got]||c.pts[0];if(!t){__dev.killall&&__dev.killall();sim(2);continue}
__dev.aim(Math.atan2(t[0]-P.x,t[1]-P.z)+(stuck>40?Math.sin(g/30)*1.4:0));sim(1);chk();
const a=__dev.st().act;if(a&&a!=='가게 보기'&&Math.hypot(P.x-t[0],P.z-t[1])<3){__dev.act();sim(1)}
const m=Math.hypot(P.x-px,P.z-pz);px=P.x;pz=P.z;stuck=m<.04?stuck+1:0;if(stuck>400){out.push('막힘 '+k+' P '+[P.x-t[0],P.z-t[1]].map(v=>v.toFixed(1))+' act '+a);break}}
return out.join(' / ')+' || 튐 '+JSON.stringify(jump)})()
