/* ===== 말하는 얼굴: 입 벌리기, 입술 모양, 눈 깜빡임, 눈썹 =====
   얼굴 모델에는 입안과 이가 들어 있고 입술만 맞닿아 있다. 턱에서 가까운 살과 코밑에서 가까운 살을 겉면을 따라 재어 아래턱 몫을 정하고,
   그림자기(셰이더)에서 턱관절을 축으로 돌린다. 값은 점마다 aFx=(턱, 입술, 눈꺼풀 각도, 눈썹), 움직임은 사람마다 m._fx=(벌림 rad, 넓힘, 감음, 눈썹 cm) */
var MOUTH=(function(){
  var RIG=new WeakMap(), HK=new WeakSet(), HY=163.5, HZ=2.5;
  function ss(a,b,x){ x=(x-a)/(b-a); x=x<0?0:x>1?1:x; return x*x*(3-2*x); }
  /* 살(skin) 한 덩어리에서 입과 눈을 찾는다 */
  function build(g,fc){
    var P=g.attributes.position, N=g.attributes.normal, n=P.count, ix=g.index, S=fc[0], q=new Float32Array(n*3), i, j, k, id=new Int32Array(n), map={}, rep=[];
    for(i=0;i<n;i++){ q[i*3]=(P.getX(i)-fc[1])/S; q[i*3+1]=(P.getY(i)-fc[2])/S; q[i*3+2]=(P.getZ(i)-fc[3])/S; id[i]=-1; if(q[i*3+1]<148) continue;
      var key=Math.round(q[i*3]*250)+','+Math.round(q[i*3+1]*250)+','+Math.round(q[i*3+2]*250), L=map[key]||(map[key]=[]), nx=N.getX(i),ny=N.getY(i),nz=N.getZ(i); for(j=0;j<L.length;j++){ k=L[j]; if(N.getX(k)*nx+N.getY(k)*ny+N.getZ(k)*nz>.8*Math.hypot(nx,ny,nz)*Math.hypot(N.getX(k),N.getY(k),N.getZ(k))){ id[i]=id[k]; break; } } if(id[i]<0){ id[i]=rep.length; rep.push(i); L.push(i); } }
    var m=rep.length, ad=[], up=new Int32Array(m); for(i=0;i<m;i++){ ad.push([]); up[i]=i; } function root(a){ while(up[a]!==a) a=up[a]=up[up[a]]; return a; }
    for(i=0;i<ix.count;i+=3){ var t=[id[ix.getX(i)],id[ix.getX(i+1)],id[ix.getX(i+2)]]; if(t[0]<0||t[1]<0||t[2]<0) continue; for(j=0;j<3;j++){ var a=t[j], b=t[(j+1)%3]; if(a===b) continue; ad[a].push(b); ad[b].push(a); up[root(a)]=root(b); } }
    function X(a){ return q[rep[a]*3]; } function Y(a){ return q[rep[a]*3+1]; } function Z(a){ return q[rep[a]*3+2]; }
    var C={}, main=-1, mn=0; for(i=0;i<m;i++){ j=root(i); var c=C[j]||(C[j]={n:0,x0:99,x1:-99,y0:999,y1:-99,z0:99,z1:-99}); c.n++; c.x0=Math.min(c.x0,X(i)); c.x1=Math.max(c.x1,X(i)); c.y0=Math.min(c.y0,Y(i)); c.y1=Math.max(c.y1,Y(i)); c.z0=Math.min(c.z0,Z(i)); c.z1=Math.max(c.z1,Z(i)); } for(j in C) if(C[j].n>mn){ mn=C[j].n; main=+j; }
    function seed(y){ var b=-1, bd=99; for(var i=0;i<m;i++){ if(root(i)!==main||Z(i)<9) continue; var d=Math.abs(X(i))*2+Math.abs(Y(i)-y)+(14-Z(i))*.3; if(d<bd){ bd=d; b=i; } } return b; }
    function geo(s){ var D=new Float64Array(m).fill(1e9), H=[[0,s]], h, e, d, w; D[s]=0; /* 작은 무더기 */
      function push(x){ var i=H.length; H.push(x); while(i){ var p=i-1>>1; if(H[p][0]<=x[0]) break; H[i]=H[p]; i=p; } H[i]=x; } function pop(){ var t=H[0], x=H.pop(); if(H.length){ var i=0,c; while((c=i*2+1)<H.length){ if(c+1<H.length&&H[c+1][0]<H[c][0]) c++; if(H[c][0]>=x[0]) break; H[i]=H[c]; i=c; } H[i]=x; } return t; }
      while(H.length){ h=pop(); if(h[0]>D[h[1]]) continue; if(h[0]>14) break; var A=ad[h[1]]; for(e=0;e<A.length;e++){ w=A[e]; d=h[0]+Math.hypot(X(w)-X(h[1]),Y(w)-Y(h[1]),Z(w)-Z(h[1])); if(d<D[w]){ D[w]=d; push([d,w]); } } } return D; }
    /* 입술이 맞닿은 높이: 앞쪽 가운데에서 이웃이 아닌데 아주 가까운 위아래 두 점 */
    var sl=seed(156.9), su=seed(164.3), dl=geo(sl), du=geo(su), lip=0, ln=0, lz=0;
    for(i=0;i<m;i++){ if(root(i)!==main||Math.abs(X(i))>1.2||Z(i)<11||Y(i)<159.5||Y(i)>164||dl[i]-du[i]<3) continue; for(j=0;j<m;j++){ if(dl[i]-du[i]-dl[j]+du[j]<4||Math.abs(X(j)-X(i))>.2||Math.abs(Y(j)-Y(i))>.25||Math.abs(Z(j)-Z(i))>.25||root(j)!==main) continue; lip+=(Y(i)+Y(j))/2; lz+=Z(i); ln++; } }
    lip=ln?lip/ln:160.9; lz=ln?lz/ln:13; var bias=(Y(su)-lip)-(lip-Y(sl)), w=new Float32Array(m*4), eye=[];
    for(j in C){ c=C[j]; var cx=(c.x0+c.x1)/2, cy=(c.y0+c.y1)/2, r=(c.x1-c.x0)/2; if(+j!==main&&c.n>12&&r>.9&&r<2.8&&Math.abs(cy-168.6)<2.6&&Math.abs(Math.abs(cx)-3.3)<1.2&&c.y1-c.y0>1.6) eye.push({x:cx,y:cy,z:(c.z0+c.z1)/2,z1:c.z1,r:Math.max(r,(c.y1-c.y0)/2),c:+j,n:c.n}); }
    var E=[-1,1].map(function(s){ return eye.filter(function(e){ return e.x*s>0; }).sort(function(a,b){ return b.r-a.r; })[0]; }); E.forEach(function(e){ if(e) e.z=e.z1-e.r; });
    for(i=0;i<m;i++){ var x=X(i), y=Y(i), z=Z(i), o=i*4; j=root(i); if(j===main){ var f=du[i]-dl[i]-bias; if(dl[i]>1e8&&du[i]>1e8) f=0; var jw=dl[i]>1e8?0:ss(-2.6,2.6,f); w[o]=jw*ss(150.5,157,y)*ss(0,4,z)*ss(165,162.5,y); var ax=Math.abs(x); w[o+1]=Math.exp(-(x*x/9+(y-lip)*(y-lip)/3.2+(z-lz)*(z-lz)/9)); w[o+3]=Math.exp(-((ax-3.4)*(ax-3.4)/7+(y-171.3)*(y-171.3)/2.6))*ss(6,9,z); }
      else if(Math.abs(x)<4){ c=C[j]; if(c.y1<lip+4&&c.y1>lip-4&&c.z1<15&&c.z1>4) w[o]=(c.y0+c.y1)/2<lip-.05?1:0; } }
    /* 눈꺼풀: 눈알을 감싼 살의 위쪽 가장자리를 아래쪽 가장자리까지 돌리는 각도 */
    var EB={}; eye.forEach(function(e){ EB[e.c]=1; });
    E.forEach(function(e){ if(!e) return; var V=[], au=9, al=-9; for(i=0;i<m;i++){ var rt=root(i); if(EB[rt]) continue; var d=Math.hypot(X(i)-e.x,Y(i)-e.y,Z(i)-e.z); if(d>e.r*2.1||Z(i)<e.z-.1||d<e.r*.9) continue; var v=[i,(X(i)-e.x)/(e.r*.86),Math.atan2(Y(i)-e.y,Z(i)-e.z),d]; V.push(v); if(rt===main&&d<e.r*1.28&&Math.abs(v[1])<.28){ if(v[2]>.06) au=Math.min(au,v[2]); else if(v[2]<-.06) al=Math.max(al,v[2]); } }
      if(au>2||al<-2) return; e.au=au; e.al=al; V.forEach(function(v){ var k=Math.max(0,1-v[1]*v[1]), mid=al*.55, hi=mid+(au-mid)*k, lo=mid+(al-mid)*k; if(v[2]<Math.min(hi-.16,hi*.55)) return; var s=ss(hi+.62,hi+.10,v[2])*ss(e.r*2.1,e.r*1.45,v[3]); w[v[0]*4+2]=(hi-lo+.06*k)*s; }); });
    var A4=new Float32Array(n*4); for(i=0;i<n;i++) if(id[i]>=0) for(j=0;j<4;j++) A4[i*4+j]=w[id[i]*4+j];
    /* 수염이 따라 움직이도록 아래 얼굴의 점을 추려 둔다 */
    var B=[]; for(i=0;i<m;i++) if(root(i)===main&&Z(i)>2&&Y(i)<166&&(i%3===0||w[i*4+1]>.3)) B.push([X(i),Y(i),Z(i),w[i*4],w[i*4+1]]);
    
    return {a:new THREE.BufferAttribute(A4,4),B:B,lip:lip,lz:lz,ln:ln,E:E,ez:E[0]?[E[0].y,E[0].z]:[168.6,10]};
  }
  function beard(g,fc,R){ var P=g.attributes.position, A=new Float32Array(P.count*4), i, j, B=R.B, G={}, S=fc[0]; B.forEach(function(b){ var k=Math.floor(b[0]/2)+','+Math.floor(b[1]/2); (G[k]=G[k]||[]).push(b); });
    for(i=0;i<P.count;i++){ var x=(P.getX(i)-fc[1])/S, y=(P.getY(i)-fc[2])/S, z=(P.getZ(i)-fc[3])/S, gx=Math.floor(x/2), gy=Math.floor(Math.max(151,y)/2), bd=1e9, b=null; for(var a=-1;a<2;a++) for(var c=-1;c<2;c++){ var L=G[(gx+a)+','+(gy+c)]; if(L) for(j=0;j<L.length;j++){ var l=L[j], d=(x-l[0])*(x-l[0])+(y-l[1])*(y-l[1])+(z-l[2])*(z-l[2]); if(d<bd){ bd=d; b=l; } } } if(b){ A[i*4]=y<154?Math.max(b[3],.8*ss(4,8,z)):b[3]; A[i*4+1]=b[4]; } }
    return new THREE.BufferAttribute(A,4); }
  function brows(g){ var A=new Float32Array(g.attributes.position.count*4); for(var i=3;i<A.length;i+=4) A[i]=1; return new THREE.BufferAttribute(A,4); }
  function put(e,at){ if(!e.geometry.attributes.aFx) e.geometry.setAttribute('aFx',at); }
  function hook(a,U,fc,ez){ if(HK.has(a)) return; HK.add(a); var pv=a.onBeforeCompile, pk=a.customProgramCacheKey?a.customProgramCacheKey.call(a):''; a.onBeforeCompile=function(sh,r){ if(pv) pv.call(a,sh,r); sh.uniforms.uFx={value:U}; sh.uniforms.uFc={value:new THREE.Vector4(fc[0],fc[1],fc[2],fc[3])}; sh.uniforms.uEz={value:new THREE.Vector2(ez[0],ez[1])};
      sh.vertexShader='attribute vec4 aFx; uniform vec4 uFx; uniform vec4 uFc; uniform vec2 uEz;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n { vec3 fq=(transformed-uFc.yzw)/uFc.x; float fa=aFx.x*uFx.x, fc1=cos(fa), fs1=sin(fa); vec2 fr=fq.yz-vec2('+HY.toFixed(1)+','+HZ.toFixed(1)+'); fq.yz=vec2(fr.x*fc1-fr.y*fs1,fr.y*fc1+fr.x*fs1)+vec2('+HY.toFixed(1)+','+HZ.toFixed(1)+'); fq.x*=1.+aFx.y*uFx.y; fq.z+=aFx.y*max(0.,-uFx.y)*2.2; fa=-aFx.z*uFx.z; fc1=cos(fa); fs1=sin(fa); fr=fq.yz-uEz; fq.yz=vec2(fr.x*fc1+fr.y*fs1,fr.y*fc1-fr.x*fs1)+uEz; fq.y+=aFx.w*uFx.w; transformed=fq*uFc.x+uFc.yzw; }'); };
    a.customProgramCacheKey=function(){ return pk+'fx'; }; a.needsUpdate=true; }
  /* 모델 m 에 얼굴 움직임을 단다 (여러 번 불러도 된다) */
  function rig(m,G0){ var fc=m.userData&&m.userData.fc; if(!fc) return; var sk=null, L=[]; m.traverse(function(e){ if(!e.isMesh||!e.material) return; var n=e.material.name; if(n==='skin'&&e.geometry.boundingBox===null) e.geometry.computeBoundingBox(); if(n==='skin'&&(!sk||(sk.name==='body'&&e.name==='skin')||(!(e.name==='body'&&sk.name==='skin')&&e.geometry.boundingBox.max.y>sk.geometry.boundingBox.max.y))) sk=e; if(/^(skin|beard|beardold|brow|eyelashes)$/.test(n)) L.push(e); }); if(!sk) return;
    var g=G0.get(sk)||sk.geometry, R=RIG.get(g); if(!R){ try{ R=build(g,fc); }catch(x){ if(DEVMODE) console.log('WARN 얼굴 '+x.message); return; } RIG.set(g,R); } m._fx=m._fx||new THREE.Vector4(); m._fr=R;
    L.forEach(function(e){ var n=e.material.name; if(n==='skin'&&e!==sk) return; var at=n==='skin'?R.a:null; if(!at){ var g1=G0.get(e)||e.geometry; at=g1.userData.fx||(g1.userData.fx=n==='brow'?brows(g1):beard(g1,fc,R)); } put(e,at); hook(e.material,m._fx,fc,R.ez); }); }

  /* ---------- 누가 지금 말하는가, 소리는 얼마나 큰가 ---------- */
  var V={lvl:0,w:0,on:false,fig:null,mob:false,txt:'',syn:0}, pk=.06, T=0, tx='', tt=0, TV=new THREE.Vector3(), TD=new THREE.Vector3(), Q0=new THREE.Quaternion(), E0=new THREE.Euler();
  var NOFACE=/하나님|여호와|성령|해설|음성$|꿈$|^소리/, MOB=/들$|무리|백성|군중|군사$|사람들|형제들|온 |모두/;
  function pick(who,c){ var L=(makeFigure.all||[]).filter(function(f){ return f.g.parent&&f.g.visible&&!f.cineHid; }), a=L.filter(function(f){ return f===player?who===(window.ROLE?ROLE.o.name:CH.n):f.o&&(f.o.name===who||f.name===who); }); camera.getWorldDirection(TD); function sc(f){ f.g.getWorldPosition(TV); TV.y+=1.45*(f.g.scale.y||1); TV.sub(camera.position); var d=TV.length(); return d>16?9:1-TV.dot(TD)/d+d*.012; }
    if(!a.length&&c){ a=c.L.filter(function(x){ return x.act==='talk'&&L.indexOf(x.f)>=0; }).map(function(x){ return x.f; }); } if(!a.length) a=L; var b=null, bd=.35; a.forEach(function(f){ var s=sc(f); if(a!==L&&a.length===1) s=Math.min(s,.3); if(s<bd){ bd=s; b=f; } }); return b; }
  function tick(dt){ T+=dt; var who='', txt='', f=null, c=null, q=CINE.now?CINE.now():null; V.mob=false;
    if(q){ c=q[0]; var h=q[1]; if(h&&h.sub&&h.sub[0]&&!(NOFACE.test(h.sub[0])&&!/예수/.test(h.sub[0]))){ who=h.sub[0]; txt=h.sub[1]; if(h.who&&h.who.f) f=h.who.f; else { if((!h._sp||!h._sp.g.parent||!h._sp.g.visible)&&c.t>.06) h._sp=pick(who,c); f=h._sp; } V.mob=MOB.test(who); } }
    else if(dlg&&dlg.r&&dlg.r.g){ txt=String(dlg.pages[dlg.i]||''); if(txt[0]!=='('){ f=dlg.r; who=f.name||''; } else txt=''; }
    if(txt!==tx){ tx=txt; tt=0; } else tt+=dt; var a=typeof SND!=='undefined'&&SND&&SND.voice?SND.voice():null, lv=0, wd=0, on=false;
    if(f&&a){ on=true; pk=Math.max(.02,pk*(1-dt*.25),a[0]); lv=Math.min(1,Math.max(0,a[0]/pk-.07)*1.25); wd=a[1]*Math.min(1,lv*2.5); }
    else if(f&&txt&&!(a===0)&&tt>.15&&tt<txt.length*.125+.3){ on=true; lv=babble(tt,txt.length); wd=Math.sin(tt*7.3)*.5+.3; }
    V.lvl+=(lv-V.lvl)*Math.min(1,dt*(lv>V.lvl?26:15)); V.w+=(wd-V.w)*Math.min(1,dt*12); V.on=on; V.fig=f; V.txt=txt; }
  /* 소리가 없을 때: 음절처럼 열고 닫고, 가끔 숨을 쉰다 */
  function babble(t,k){ var s=Math.sin; if(s(t*1.9+k)+s(t*3.1+k*2)>1.15) return 0; return Math.max(0,Math.min(1,.45+.55*s(t*25+s(t*4.1)*2.2)+.25*s(t*11.3+k))); }
  function speaks(f){ if(!V.fig||!f) return false; if(f===V.fig) return true; return V.mob&&f!==player&&f.g.position.distanceTo(V.fig.g.position)<9; }
  /* 얼굴 하나를 움직인다. lv: 입 벌림 0~1, w: 넓힘 -1~1 */
  function face(m,S,dt,lv,w,act){ var U=m._fx; if(!U) return; if(S.b==null){ S.b=Math.random()*4+1; S.br=0; S.bt=2; } S.b-=dt; var bl=0; if(S.b<0){ bl=S.b>-.07?-S.b/.07:S.b>-.11?1:S.b>-.20?1-(-S.b-.11)/.09:0; if(S.b<-.20) S.b=Math.random()<.14?.18:1.8+Math.random()*3.6; }
    if(act==='lie'&&!lv&&S.sleep!==0||act==='pray'||act==='clasp'||(act==='kneel'||act==='bow')&&!lv) bl=Math.max(bl,1); S.cl=(S.cl||0)+(bl-(S.cl||0))*Math.min(1,dt*30); S.bt-=dt; if(S.bt<0){ S.bt=1+Math.random()*3; S.bg=Math.random()<(lv>.1?.6:.25)?.1+Math.random()*.22:0; } S.br+=((S.bg||0)+lv*.10-S.br)*Math.min(1,dt*6);
    U.set(lv*.105,w>0?w*.05:w*.12,S.cl,S.br); }
  /* 뼈를 지금 자세에서 조금 더 돌린다 */
  function add(W,n,x,y,z){ var b=W.B[n]; if(b) b.quaternion.multiply(Q0.setFromEuler(E0.set(x,y||0,z||0))); }
  /* ---------- 말할 때의 손짓: 몇 초마다 다른 몸짓으로 부드럽게 넘어간다 ---------- */
  var G=[[-.06,0,.68,-.28,0,0,-.06,0,-.68,-.28,0,0],[.11,.34,.39,-.64,.1,.06,-.06,0,-.68,-.28,0,0],[.11,.34,.39,-.64,.1,.06,.11,-.34,-.39,-.64,-.1,-.06],[.42,.6,.35,-1.01,.95,-.19,-.06,0,-.68,-.28,0,0],[-.45,.38,.14,-1.06,.41,-.01,-.06,0,-.68,-.28,0,0],[-.06,0,.68,-.28,0,0,-.02,-.19,-.37,-.47,-.25,-.04],[.38,.56,.62,0,.19,.15,.31,-.53,-.6,-.01,-.23,-.17],[-.8,.3,.25,-.75,.3,0,-.06,0,-.68,-.28,0,0]];
  function gest(W,t,lv,on,txt){ var q=W.gs||(W.gs={k:G[0].slice(),a:0,u:0,t:t,n:0,e:0}), d=Math.max(0,Math.min(.1,t-q.t)), i; q.t=t; q.u-=d; if(q.u<=0){ q.n++; var hot=on&&/!/.test(txt||''), ask=on&&/\?/.test(txt||''); q.a=!on&&Math.random()<.45?0:hot&&Math.random()<.5?(Math.random()<.5?4:7):ask&&Math.random()<.5?2:1+Math.floor(Math.random()*6); q.u=on?1.1+Math.random()*1.5:1.8+Math.random()*2.6; } var K=Math.min(1,d*4.2); for(i=0;i<12;i++) q.k[i]+=(G[q.a][i]-q.k[i])*K; q.e+=((on?lv:.35+.35*Math.sin(t*2.3))-q.e)*Math.min(1,d*9); var k=q.k, e=q.a?q.e:0, L=q.a===2||q.a===5||q.a===6, Rr=q.a!==5;
    W.rot('RightArm',k[0]-(Rr?e*.10:0),k[1],k[2]); W.rot('RightForeArm',k[3]-(Rr?e*.24:0),k[4],k[5]); W.rot('LeftArm',k[6]-(L?e*.10:0),k[7],k[8]); W.rot('LeftForeArm',k[9]-(L?e*.24:0),k[10],k[11]); W.rot('Spine',.02+e*.03,Math.sin(t*.8)*.05,Math.sin(t*.55)*.02); W.rot('Head',Math.sin(t*1.7)*.03+q.e*.07,Math.sin(t*.9)*.09,Math.sin(t*.63)*.04); }
  return {rig:rig,tick:tick,speaks:speaks,face:face,add:add,gest:gest,babble:babble,V:V};
})();
