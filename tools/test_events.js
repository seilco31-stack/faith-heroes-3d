(()=>{const o=__dev.W(),P=o.P,F=__dev.FR,out=[];const S=()=>__dev.st();
const pick=n=>{let g=0;while(g++<8&&document.querySelector('#dlg').style.display==='block'){const b=[...document.querySelectorAll('#dlg button')].filter(b=>b.offsetParent);const last=b.length>1;if(last){b[n].click();sim(3);return b[n]&&b[n].textContent}dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',key:'e'}));sim(3)}};
const goto=(r)=>{P.x=r.x+1.1;P.z=r.z;sim(4)};const talk=()=>{__dev.act();sim(3)};
const st=()=>({r:S().sh,ev:F.ev&&F.ev.over,h:F.help});
o.inv.bread=5;
F.start('load');sim(2);let e=F.ev;goto(e.n[0]);out.push(S().act);talk();out.push(pick(0));let g=e.goal;P.x=g.x;P.z=g.z;e.n[0].x=g.x+2;e.n[0].z=g.z;sim(6);out.push(pick(0),st());
F.start('child');sim(2);e=F.ev;goto(e.n[1]);talk();out.push(pick(0));goto(e.n[0]);talk();out.push(pick(0));for(let i=0;i<260&&F.ev.on;i++){const m=e.n[1],d=Math.hypot(m.x-P.x,m.z-P.z);if(d>1.5){P.x+=(m.x-P.x)/d*.12;P.z+=(m.z-P.z)/d*.12}sim(1);if(S().ui)break}out.push(pick(0),st());
F.start('guest');sim(2);e=F.ev;goto(e.n[0]);talk();out.push(pick(0),st());
F.start('quarrel');sim(2);e=F.ev;goto(e.n[0]);talk();out.push(pick(0),st());
F.start('thief');sim(2);e=F.ev;goto(e.n[0]);sim(4);out.push(pick(0),st());
F.crime(2);sim(2);P.x=F.guards[0].x+1;P.z=F.guards[0].z;sim(4);out.push(pick(0),F.heat,F.guards.length);
o.npcs.filter(n=>n.name=='르우벤').forEach(r=>{goto(r);talk();out.push(pick(1),r.follow);P.x+=8;sim(60);out.push(Math.hypot(r.x-P.x,r.z-P.z).toFixed(1))});
return out})()
