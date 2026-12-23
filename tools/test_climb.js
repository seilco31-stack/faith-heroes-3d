(()=>{const o=__dev.W(),P=o.P,B=o.boxes,R=o.RW;const out=[];
const st=B.filter(b=>b.stair);out.push('stair boxes '+st.length);
// 계단 무리별 오르기
const top=R.roofs.map((r,i)=>i);let ok=0,no=[];
R.stairs&&R.stairs.forEach((s,i)=>{P.x=s.p[0][0];P.z=s.p[0][1];P.b=0;P.y=0;sim(4);let mx=0;for(let k=1;k<s.p.length;k++){const a=s.p[k-1],b=s.p[k];for(let t=1;t<=70;t++){const dx=b[0]-P.x,dz=b[1]-P.z,d=Math.hypot(dx,dz);if(d<.1)break;P.x+=dx/d*Math.min(.14,d);P.z+=dz/d*Math.min(.14,d);sim(1);mx=Math.max(mx,P.b)}}out.push([i,+mx.toFixed(2),+s.h.toFixed(2),+Math.hypot(P.x-s.p.at(-1)[0],P.z-s.p.at(-1)[1]).toFixed(2)])});
P.x=60;P.z=0;P.b=0;P.y=0;sim(4);for(const [dx,dz] of [[1,0],[0,1],[-.7,.7]]){for(let i=0;i<80;i++){P.x+=dx*.3;P.z+=dz*.3;sim(1)}out.push(['hill',+P.x.toFixed(1),+P.z.toFixed(1),+P.b.toFixed(2),+R.h(P.x,P.z).toFixed(2)])}
return out})()
