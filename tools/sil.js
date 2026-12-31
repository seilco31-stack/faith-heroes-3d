(()=>{const w=__dev.W(),S=__dev.SND,o=[],seen={};const add=(who,t,src)=>{if(typeof t!=='string'||!/[가-힣]/.test(t)||S.dur(t)||seen[who+t])return;seen[who+t]=1;o.push([who,t,src])};
const D=__dev.talkData();(D.intro||[]).forEach(t=>add('',t,'intro'));const nm={};w.npcs.forEach(r=>nm[r.id]=r.name);
if(D.camp)D.camp.ch.forEach((c,i)=>c.s.forEach((s,j)=>{const who=s.who||nm[s.npc]||'?'+(s.npc||s.t);(s.p||[]).forEach(t=>add(who,t,'step'+i+'.'+j));if(s.wrong)add(who,s.wrong,'wrong'+i+'.'+j)}));
w.npcs.forEach(r=>{if(r.camp)add(r.name,r.idle,'idle '+r.id);else if(localStorage.getItem('bible-char')==='david')(r.lines||[]).forEach(t=>add(r.name,t,'vill'))});
return JSON.stringify(o)})()
