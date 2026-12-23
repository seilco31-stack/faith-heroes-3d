(async()=>{const D=__dev,v=D.dav,out=[];const wait=async(ms)=>new Promise(r=>setTimeout(r,ms));
const scene=async(tag)=>{let g=0,n=0;while(!D.cine()&&g++<40){sim(4);await wait(60)}if(!D.cine()){out.push('장면 없음 '+tag);return}let last=-1;while(D.cine()&&g++<3000){sim(12);if(D.CINE.shot()!==last){last=D.CINE.shot();n++}await wait(2)}out.push(tag+' '+n+'컷');sim(6);await wait(80);const q=document.querySelector('#qres');if(q.style.display==='flex'){out.push(document.querySelector('#qrName').textContent);const b=document.querySelector('#qrBtns button');b&&b.click();sim(4);await wait(700);sim(10)}};
if(D.cine())await scene('시작');
D.warp('village');sim(5);v.act('lion');v.done('lion');await scene('사자');
D.warp('house');sim(5);v.act('samuel');v.anoint();await scene('기름 부음');
D.warp('hall');sim(5);v.act('saul');v.done('saul');await scene('수금');
D.warp('valley');sim(5);v.act('goliath');sim(5);await scene('골짜기');
v.g().stage=3;sim(3);await scene('갑옷');
D.warp('valley');for(let i=0;i<5;i++)v.stone(i);sim(3);await scene('마주 섬');
out.push('위치 '+D.W().P.x.toFixed(1)+','+D.W().P.z.toFixed(1));
v.kill();await wait(1700);await scene('승리');
return out.join(' / ')+v.qs()})()
