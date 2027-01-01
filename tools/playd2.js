(async()=>{const D=__dev,w=D.W(),P=w.P,out=[];const wait=ms=>new Promise(r=>setTimeout(r,ms));const q=()=>JSON.parse(D.dav.qs().replace(/}.*/,'}'));
while(D.cine()){D.CINE.stop();sim(10);await wait(20)}
const go=(x,z)=>{P.x=x;P.z=z;sim(4);return D.st().act};
const press=async()=>{D.act();sim(4);await wait(30);const d=document.querySelector('#dlg');let g=0;while(d&&getComputedStyle(d).display!=='none'&&g++<14){const b=[...d.querySelectorAll('button')].filter(b=>b.offsetParent);const k=b.find(x=>/건네기|맡|하겠|알겠|다녀|네/.test(x.textContent))||b[0];if(k)k.click();else dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e',bubbles:true}));sim(3);await wait(30)}};
const close=async()=>{await wait(900);sim(6);const r=document.querySelector('#qres');if(getComputedStyle(r).display!=='none'){out.push('결과 '+document.querySelector('#qrName').textContent+' '+r.className);document.querySelector('#qrBtns button').click();sim(4);await wait(600);sim(6)}};
const npc=id=>{const r=w.npcs.find(r=>r.id===id);return go(r.x+.9,r.z+.9)};
out.push('이새 '+npc('jesse'));await press();out.push(q().water);out.push('우물 '+go(1.9,1.2));await press();
out.push('물통 '+go(4.5,38.9));await press();await close();out.push(q().water);
out.push('드보라 '+npc('debora'));await press();out.push(q().bread);out.push('가게 '+go(3,-9.4));D.act();sim(4);await wait(80);
const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/사기|보리빵|구매|세겔/.test(b.textContent+(b.parentElement||{}).textContent));out.push('단추 '+b.map(x=>x.textContent).join('|').slice(0,80));const row=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>{let p=b;for(let i=0;i<3&&p;i++){if(/보리빵/.test(p.textContent)&&!/무교병/.test(p.textContent))return 1;p=p.parentElement}});if(row)row.click();sim(3);dispatchEvent(new KeyboardEvent('keydown',{code:'Escape',key:'Escape',bubbles:true}));sim(3);await wait(50);out.push('빵 '+(D.st().inv.bread||0)+' ui '+D.st().ui);
const cl=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/닫기|나가기|그만/.test(b.textContent));if(cl&&D.st().ui)cl.click();sim(3);
out.push('드보라 '+npc('debora'));await press();await close();out.push(q().bread);
out.push('요나 '+npc('jona'));await press();out.push(q().wolves);
P.x=46;P.z=32;let g=0;while(q().wolves==='active'&&g++<220){D.hp(100);dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF',key:'f',bubbles:true}));dispatchEvent(new KeyboardEvent('keyup',{code:'KeyF',key:'f',bubbles:true}));const e=(D.en?D.en():[]).find(e=>e.kind==='wolf'&&e.alive);if(e){P.x=e.x+1;P.z=e.z;D.aim&&D.aim(Math.atan2(1,0))}sim(6);await wait(15)}
await close();out.push(q().wolves+' '+g);
return out.join(' / ')+' '+JSON.stringify(D.st()).slice(0,200)})()
