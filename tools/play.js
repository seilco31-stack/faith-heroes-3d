(async()=>{const w=__dev.W(),P=w.P,out=[];let last='',n=0,g=0;
const vis=e=>e&&getComputedStyle(e).display!=='none';
while(g++<1500){const c=__dev.camp();if(c.done){out.push('끝');break}
if(__dev.cine()){sim(30);await new Promise(r=>setTimeout(r,30));last='';continue}const k=c.ch+'/'+c.st;if(k!==last){last=k;n=0}else if(++n>90){out.push('막힘 '+JSON.stringify(c).slice(0,300)+' P '+P.x.toFixed(1)+','+P.z.toFixed(1)+' act '+__dev.st().act+' ui '+__dev.st().ui+' hp '+__dev.st().hp+' 덮개 '+[...document.querySelectorAll('body *')].filter(e=>e.id&&vis(e)&&e.getBoundingClientRect().width>150&&+getComputedStyle(e).opacity>.2).map(e=>e.id).join()+' dlg '+[...document.querySelectorAll('#dlg button')].filter(vis).map(b=>b.textContent).join('|'));break}
const qr=document.querySelector('#qres');if(qr.style.display==='flex'){out.push(document.querySelector('#qrTitle').textContent+' '+document.querySelector('#qrName').textContent);document.querySelector('#qrBtns button').click();sim(2);continue}
const ga=document.querySelector('#gauge');if(vis(ga)){sim(1+(Math.random()*9|0));ga.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));sim(32);await new Promise(r=>setTimeout(r,60));continue}
const dlg=document.querySelector('#dlg');
if(vis(dlg)||(dlg&&dlg.style.display==='block')){const b=[...dlg.querySelectorAll('button')].filter(b=>b.style.display!=='none');const ok=b.find(x=>c.ok&&x.textContent.includes(c.ok));if(ok)ok.click();else if(b.length>1)b[0].click();else dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e',bubbles:true}));sim(2);continue}
if(c.lock||__dev.st().ui){await new Promise(r=>setTimeout(r,150));dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e',bubbles:true}));sim(6);continue}
if(c.area&&c.area!==c.where){__dev.warp(c.area);sim(2);continue}
let t=c.at;if(c.type==='talk'){const r=w.npcs.find(r=>r.id===c.npc);t=[r.x+.9,r.z+.9]}
if(c.type==='collect'){for(const p of c.pts){P.x=p[0]+.8;P.z=p[1]+.8;sim(2);const a=__dev.st().act;if(a){__dev.act();sim(2)}else out.push('줍기 안 됨 '+k+' '+p)}continue}
if(c.type==='defeat'){__dev.killall();sim(6);continue}
if(t){P.x=t[0]+.3;P.z=t[1]+.3;sim(3);const d=Math.hypot(P.x-t[0],P.z-t[1]);if(d>2)out.push('밀려남 '+k+' '+d.toFixed(1));if(c.type!=='reach'){__dev.act();sim(2)}}else sim(6)}
return [__dev.camp().ch+'장까지',g+'번',...new Set(out)].join(' / ')})()
