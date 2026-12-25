/* 시험용 봇: 놀이마다 잘하는 사람처럼 누른다 */
(()=>{const M=__dev.MINI,P=k=>M.press(k),up=()=>{M.G().hold={}};window.__bot=()=>{const G=M.G();if(!G||!G.on)return;up();const h=G.hold,id=__botId;
if(id==='manna'){const q=G.it.filter(q=>q.visible&&!q.down&&q.position.y>.9).sort((a,b)=>a.position.y/a.vy-b.position.y/b.vy)[0];if(q){const d=q.position.x-G.px;if(d>.2)h.R=1;if(d<-.2)h.L=1}}
if(id==='hands'){const c=.64+.15*Math.sin(G.t*.55)+.08*Math.sin(G.t*1.31+1);h.A=G.y+(G.vy||0)*.15<c}
if(id==='sheep'){const s=G.sh.filter(s=>!s.on).sort((a,b)=>Math.hypot(a.x-G.h.x,a.z-G.h.z)-Math.hypot(b.x-G.h.x,b.z-G.h.z))[0];if(s){const dx=s.x-G.h.x,dz=s.z-G.h.z;const w=Math.sin(G.t*.9)*.5;if(dx>.4)h.R=1;if(dx<-.4)h.L=1;if(dz>.4)h.D=1;if(dz<-.4)h.U=1;if(!h.L&&!h.R&&Math.abs(dx)>.1)h[dx>0?'R':'L']=1;if(G.pvx===G.h.x&&G.pvz===G.h.z)G.jam=20;if(G.jam>0){G.jam--;const t=h.L;h.L=h.U;h.U=h.R;h.R=h.D;h.D=t}G.pvx=G.h.x;G.pvz=G.h.z}}
if(id==='net'&&Math.abs(G.x)<.3)P('A');
if(id==='jordan'){const e=G.a+G.va*.6;if(e>.03)h.L=1;if(e<-.03)h.R=1}
if(id==='harp')G.N.forEach(n=>{if(!n.s&&Math.abs(G.t-2.4-n.b*G.bt)<.03)P('LDR'[n.l])});
if(id==='sling'&&!G.fly&&G.T.some(q=>!q.dn&&Math.abs(q.a-G.a)<.02))P('A');
if(id==='race'){const o=G.O.filter(o=>!o.h&&o.z<G.z+.6&&o.z>G.z-7);const z=o.length?Math.max(...o.map(q=>q.z)):null;const r=o.filter(q=>Math.abs(q.z-z)<.1);if(r.length){if(r[0].j){if(G.z-z<1.5)P('A')}else{const bad=r.map(q=>q.l);if(bad.includes(G.ln)){const f=[0,1,2].filter(l=>!bad.includes(l)).sort((a,b)=>Math.abs(a-G.ln)-Math.abs(b-G.ln))[0];P(f<G.ln?'L':'R')}}}}
if(id==='march'){if(G.sh){if(Math.random()<.3)P('L')}else{const n=Math.round(G.ph);if(!G.done[n]&&n>0&&Math.abs(G.ph-n)<.06)P(n%2?'R':'L')}}
if(id==='lions')G.L.forEach((b,i)=>{if(b.up&&b.an>.4)P(String(i+1))});
};window.__botId=document.querySelector('#mini .ttl b').textContent;window.__botId=__dev.MINI.L.find(l=>l.n===__botId).id;const s0=window.sim;window.sim=n=>{for(let i=0;i<n;i++){__bot();s0(1)}};})()
