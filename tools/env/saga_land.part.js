/* ===== 나머지 인물들: 대본 파일(models/s_<이름>.js 의 SAGA)을 읽어 땅, 사람, 이야기 단계를 세운다 ===== */
var SG=null, LKIND={
  green:{am:.75,gr:1,tint:0xf4f6dc,like:'hebron',pc:'wheat olive flock olive rocks olive wheat'}, hill:{am:.95,gr:1,tint:0xe6f0c8,like:'carmel',pc:'oak rocks oak olive rocks oak'},
  dry:{am:1.1,rough:1,gr:.35,tint:0xffe4c4,like:'midian',pc:'acacia rocks acacia rocks acacia rocks'}, wild:{am:1.35,rough:1,gr:.16,tint:0xffdfbc,like:'midian',pc:'rocks rocks acacia rocks rocks acacia'},
  sand:{am:.45,gr:.2,tint:0xfff0d8,like:'jericho',pc:'palms rocks palms rocks'}, town:{am:.7,gr:.55,tint:0xfff0d6,like:'hebron',pc:'olive well stall olive cart olive'},
  city:{am:.4,gr:.16,tint:0xf6ecd8,like:'jericho',pc:'stall cart palms stall palms',cob:1}, shore:{am:.8,rough:1,gr:.3,tint:0xffefd2,like:'jericho',pc:'rocks palms rocks acacia'}
};
/* '이름 0xRRGGBB…' 꼴의 옷 설명: m/w/k/o/g(할머니) 겉옷색 쓰개(-는 없음) 그 밖에 b수염 s지팡이 c왕관 m띠색… */
function sgLook(q){ var s=q[1].split(' '), k=s[0], o={name:q[0],tunic:parseInt(s[1],16),hair:/[og]/.test(k)?0xd9d2c6:0x2a1c12,carry:'',vk:{m:'manA',w:'womA',k:'boy',o:'old',g:'womB'}[k]}; if(s[2]&&s[2]!=='-') o.cover=parseInt(s[2],16); if(k==='k') o.scale=.7; if(k==='o') o.beard=true;
  s.slice(3).forEach(function(t){ var v=t.slice(1); if(t==='n') o.nc=1; else if(t[0]==='H'){ o.hero=v; if(window.VL&&VL.src) VL.src(v,function(){}); } else if(/^p\d$/.test(t)) o.wv=+v; else if(t==='b') o.beard=true; else if(t==='s') o.staff=true; else if(t==='c') o.crown=true; else if(t[0]==='m'){ o.mantle=parseInt(v,16); if(k==='m') o.vk='manB'; } else if(t[0]==='z') o.scale=+v; else if(t[0]==='a') o.sash=parseInt(v,16); else if(t[0]==='h') o.hair=parseInt(v,16); }); return o; }
function sgCond(t){ if(!t) return null; var L=t.split(','); return function(){ return L.every(function(q){ if(q[0]==='#'){ if(q[1]==='<') return camp.ch<=+q.slice(2)-1; if(q[1]==='.'){ return true; } var r=q.slice(1).split('-'), a=+r[0]-1, b=r[1]==null?a:r[1]===''?9:+r[1]-1; return camp.ch>=a&&camp.ch<=b; } if(q[0]==='@') return !!camp.f[q.slice(1)]||false; if(q[0]==='!') return !camp.f[q.slice(1)]; return true; }); }; }
/* '이름 x z 숫자… ?조건' 을 ; 로 이은 목록 */
function sgList(s){ return (s||'').split(';').map(function(q){ q=q.trim(); if(!q) return null; var c=q.split('?'), a=c[0].trim().split(/\s+/); return {k:a[0],v:a.slice(1).map(function(t){ return isNaN(+t)?t:+t; }),c:sgCond(c[1]&&c[1].trim())}; }).filter(Boolean); }
/* 땅에 붙박이로 짓는 것 */
var SGB={
  tent:function(x,z,s,col){ tentAt(x,z,col?parseInt(col,16):0x7a5a44,s||1); },
  linen:function(x,z,s){ tentAt(x,z,0xe6dcc0,s||1); },
  house:function(x,z,w,d,h,ry,up){ w=w||5; d=d||w; h=h||3.2; grab2('ghouse',[x,z,w,d,h,(ry||0)*Math.PI/2,up||0]); addBox(x,z,w,d,h); },
  wall:function(x0,z0,x1,z1,h,t){ grab2('gwall',[(x0+x1)/2,(z0+z1)/2,x0,z0,x1,z1,h||4.6,t||1.2]); var a=Math.abs(x1-x0)>Math.abs(z1-z0); addBox((x0+x1)/2,(z0+z1)/2,a?Math.abs(x1-x0):t||1.2,a?t||1.2:Math.abs(z1-z0),h||4.6); },
  gate:function(x,z,w,h,ry){ w=w||4; h=h||5.6; grab2('ggate',[x,z,w,h,ry||0]); [-1,1].forEach(function(s){ if(ry) addBox(x,z+s*(w/2+1.5),3,3,h); else addBox(x+s*(w/2+1.5),z,3,3,h); }); },
  temple:function(x,z,s){ grab2('gtemple',[x,z,s||1]); s=s||1; addBox(x,z,11*s,20*s,9); },
  palace:function(x,z){ grab2('gpalace',[x,z]); addBox(x,z-1,18,9,7); },
  tower:function(x,z,n){ grab2('gtower',[x,z,n||5]); addBox(x,z,16,16,6); },
  cave:function(x,z,s){ grab2('gcave',[x,z,s||1]); s=s||1; addBox(x-3.2*s,z-1,4*s,4*s,4); addBox(x+3.2*s,z-1,4*s,4*s,4); addBox(x,z-3.2*s,8*s,2*s,4); },
  palm:palmAt, rock:function(x,z,s){ rockAt(x,z,s||1); }, bush:function(x,z,s){ shrubAt(x,z,s||.7); }, stall:function(x,z,c){ stallAt(x,z,c?parseInt(c,16):0xa63d2f); }, bed:bedAt, fire:function(x,z,k){ addFire(x,z,k||'camp'); }, lamp:function(x,z){ addFire(x,z,'lamp'); }, pillar:function(x,z,h){ pillarAt(x,z,h||4.2,0xd9c9a0); },
  throne:function(x,z){ grab('throneE',x,z+4.7,function(){ box(1.8,.5,1.3,0xe2b63a,x,.25,z); }); addBox(x,z,1.8,1.4,1); }, sheep:function(x,z,n){ for(var i=0;i<(n||5);i++) makeSheep({x0:x-5,x1:x+5,z0:z-5,z1:z+5}); }
};
function grab2(k,a){ LQ.push({k:k,a:a,objs:[]}); }
var SGLATE=[], SGPROP=[];   /* 묶음 소품과 이야기 소품은 재료가 준비된 뒤에 세운다 */
function buildSaga(){
  SG=window.SAGA; var n=0, id;
  for(id in SG.A) (function(id,q){
    var K0=LKIND[q.k]||LKIND.green, A=defArea(id,{x:500+(n%4)*330,z:Math.floor(n/4)*330,r:q.rr||q.room&&Math.min(q.room[0],q.room[1])/2-.2||q.r||38,name:q.n,col:q.col||{green:'#9aab60',hill:'#a9a566',dry:'#c2a878',wild:'#b89c6a',sand:'#d6c092',town:'#bfae74',city:'#c9b68c',shore:'#d2bd8a'}[q.k]||'#c2a878',sp:q.sp||[0,14]}); n++; A.saga=q; q.K=K0;
    if(q.shop) A.shop=[q.shop[0],q.shop[1]+1.2]; if(q.bed) A.bed=[q.bed[0],q.bed[1]-1.2]; if(q.pray) A.pray=q.pray;
    if(q.room){ A.room=1; A.like=q.like||''; A.wall=q.wall; A.nobone=q.nobone; roomAt(A.x,A.z,q.room[0],q.room[1],q.room[2]||4.4,0xe6cf98,0xc8b488,4); }
    else { gDisc(A.x,A.z,150,0xc9b07c,/green|hill/.test(q.k)?TEX.grass:TEX.sand,60); if(K0.cob) gDisc(A.x,A.z,(q.r||38)*.9,0xcdbfa0,TEX.cobble,22,.06); (q.disc||[]).forEach(function(d){ gDisc(A.x+d[0],A.z+d[1],d[2],0xc9b07c,d[3]==='g'?TEX.grass:d[3]==='c'?TEX.cobble:TEX.sand,6,.06); }); ringHills(A.x,A.z,(q.r||38)+36,0xb9a26c);
      if(q.riv!=null){ gPlane(A.x,A.z+q.riv,320,10,0x3f8fb8,.1,.9); } if(q.sea!=null) gPlane(A.x,A.z-q.sea-50,320,100,0x2f7fa8,.1,.93);
      if(q.shop) stallAt(A.x+q.shop[0],A.z+q.shop[1],0xa63d2f); if(q.bed) bedAt(A.x+q.bed[0],A.z+q.bed[1]);
      var sea=q.sea, riv=q.riv; A.fx=function(){ var rz=P.z-A.z; if(sea!=null&&rz<-sea+.4&&!(q.wade&&rz>-sea-q.wade)&&!(q.free&&q.free())) P.z=A.z-(q.wade?sea+q.wade:sea-.4); if(q.fx) q.fx(A); };
      if(sea!=null||riv!=null) A.map=function(c,ax,az,k){ if(sea!=null) mapRect(c,ax,az,k,A,-90,-90,90,-sea,'#2f7fa8'); if(riv!=null) mapRect(c,ax,az,k,A,-90,riv-4,90,riv+4,'#3f8fb8'); }; }
    sgList(q.set).forEach(function(e){ var v=e.v, f=SGB[e.k]; if(f&&!e.c) f.apply(null,/wall/.test(e.k)?[A.x+v[0],A.z+v[1],A.x+v[2],A.z+v[3]].concat(v.slice(4)):[A.x+v[0],A.z+v[1]].concat(v.slice(2))); else if(/^(wheat|flock|well|cart|granary|columns|garden|fountain|pool|obelisk|statue|camp|olive|oak|acacia|rocks|palms|jar)$/.test(e.k)) SGLATE.push([e.k,A.x+v[0],A.z+v[1],v[2]||0]); else { SGPROP.push([id,e]); var r=SGR[e.k]; if(r&&!e.c) circles.push({x:A.x+v[0],z:A.z+v[1],r:r*(v[2]||1)}); } });
    (q.npc||[]).forEach(function(p){ var L=SG.P[p[0]], o=sgLook(L), x=p[4]||{}; o.id=(x.id||p[0]); o.at=[p[1],p[2]]; o.face=p[3]==null?Math.atan2(-p[1],14-p[2]):p[3]; o.idle=x.idle||L[2]||'……'; o.vis=sgCond(x.c)||function(){ return true; }; o.act0=x.act; var r=cnpc(id,o); r.pk=p[0]; if(o.scale) r.g.scale.setScalar(o.scale); if(x.act){ (r.f||r).act=x.act; r.act=x.act; } });
    if(q.crowd) crowd(A,q.crowd);
  })(id,SG.A[id]);
  CAMPS[CHAR_ID]={ch:SG.C}; QUIZ_SG=SG.Q; if(!SG.staff) SG.nostaff=1;
}
var QUIZ_SG=null, SGR={altar:1.4,laver:.7,well:1.4,ark:0,bigtree:.8,sycam:.8,table:1.1,manger:.7,tomb:0,cross:0,trough:.8,idol:.8,boat:1.6,press:1.2,pressdry:1.2,rockspring:1.2,heap:1.2,stonepile:1};
