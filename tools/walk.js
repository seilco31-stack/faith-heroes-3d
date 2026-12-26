/* 새 사람 모델: 재질 손질과 걷기·달리기·서 있기 동작 */
function prep(m){m.traverse(function(o){if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;var a=o.material;if(!a)return;
  if(/^(hair|locks|beard)$/.test(a.name)){a.transparent=false;a.alphaTest=.42;a.alphaToCoverage=true;a.side=THREE.DoubleSide;a.depthWrite=true;}
  if(a.name==='leather'&&a.emissive)a.emissive.setRGB(.045,.026,.014);
  if(/brow|lash/.test(a.name)){a.transparent=true;a.depthWrite=false;o.renderOrder=2;}
  if(a.name==='eyes'){a.transparent=true;a.depthWrite=false;o.castShadow=false;}
  if(/lash|brow|locks|beard|^hair$/.test(a.name))o.castShadow=false;
  if(a.name==='skin'&&a.emissive&&a.map){a.emissive.setRGB(.15,.125,.11);a.emissiveMap=a.map;}
  [a.map,a.normalMap].forEach(function(t){if(t)t.anisotropy=4;});});}
function makeWalker(root){
  var B={},R={},P0={};root.traverse(function(o){if(o.isBone){var n=o.name.replace(/^mixamorig:?/,'');B[n]=o;}});
  root.updateMatrixWorld(true);var inv=new THREE.Matrix4().copy(root.matrixWorld).invert();
  Object.keys(B).forEach(function(n){var q=new THREE.Quaternion();new THREE.Matrix4().multiplyMatrices(inv,B[n].matrixWorld).decompose(new THREE.Vector3(),q,new THREE.Vector3());R[n]={l:B[n].quaternion.clone(),w:q};P0[n]=B[n].position.clone();});
  var X=new THREE.Vector3(1,0,0),Y=new THREE.Vector3(0,1,0),Z=new THREE.Vector3(0,0,1),q1=new THREE.Quaternion(),q2=new THREE.Quaternion();
  /* 몸 기준 축(x 옆, y 위, z 앞)으로 뼈를 돌린다 */
  function rot(n,x,y,z){var b=B[n];if(!b)return;if(/ForeArm$/.test(n)){var hn=n.replace('ForeArm','Hand');B[hn].quaternion.copy(R[hn].l);}var w=R[n].w;q1.setFromAxisAngle(Z,z||0).multiply(q2.setFromAxisAngle(Y,y||0)).multiply(q2.setFromAxisAngle(X,x||0));
    q2.copy(w).invert().multiply(q1).multiply(w);b.quaternion.copy(R[n].l).multiply(q2);}
  var S=Math.sin,C=Math.cos;
  /* 온몸 걸음 자료: 사람의 실제 걸음 기록(CMU 07, 08 걷기 · 09, 16, 35 달리기)에서 잰 각도의 푸리에 계수. gait_full.py 가 만든다.
     F 허벅지, K 무릎, ab 다리 벌림, ft 발바닥 기울기(+발끝 아래), hy/hr 골반 돌림/기울임, cy/cr 가슴 돌림/기울임, tp 윗몸 숙임, bob 골반 높이(다리 길이 배), lat 골반 좌우 */
  var GT=window.GAITT||(window.GAITT=(function(){var D={W:{F:[0.185,0.1189,0.4719,0.0975,0.0072,0.0207,-0.0464,-0.0104,0.0092,-0.0066,0.0023],K:[0.5312,0.3245,0.0662,0.257,-0.189,0.0622,-0.0984,-0.0168,0.0323,-0.0137,0.0119],ab:[-0.0345,0.104,0.0678,-0.0092,-0.0164,-0.0086,-0.0233],ft:[0.2375,0.3137,-0.5075,0.1096,-0.3784,0.0212,-0.0815,-0.0251,0.0531,-0.0232,0.036],hy:[0.0,0.0191,-0.1655,0.0,0.0,0.0107,-0.0125],hr:[0.0,-0.0561,-0.0651,0.0,0.0,0.0147,0.0225],cy:[0.0,0.0132,-0.0015,0.0,0.0,0.0219,-0.004],cr:[0.0,0.0138,-0.0258,0.0,0.0,-0.0062,-0.004],tp:[-0.0293,0.0,-0.0,-0.0001,-0.0043,0.0,-0.0],bob:[1.1649,0.0,-0.0,0.0204,0.0056,0.0,-0.0],lat:[-0.0,-0.0005,-0.0087,-0.0,-0.0,0.0005,0.001]},R:{F:[0.1654,0.2334,0.4862,0.1277,-0.0327,0.0004,0.0267,0.0038,0.0042,0.0097,-0.0089],K:[0.7415,0.5716,-0.0578,0.3627,-0.2039,-0.0272,0.047,-0.0145,0.0105,0.0086,-0.0214],ab:[-0.0466,0.1265,0.0566,0.0348,0.0006,0.0473,-0.0446],ft:[0.8459,0.4895,-0.8036,0.0449,-0.1072,0.0592,-0.0388,-0.0445,0.0005,0.0029,0.0081],hy:[0.0,-0.033,0.0456,0.0,0.0,-0.0048,0.0027],hr:[0.0,-0.0471,-0.0623,0.0,0.0,-0.0183,0.0242],cy:[0.0,0.0048,0.1921,0.0,0.0,-0.0039,0.0171],cr:[0.0,0.0418,-0.0084,0.0,0.0,0.0026,-0.0024],tp:[0.2957,0.0,-0.0,0.0354,-0.0166,0.0,-0.0],bob:[1.1796,0.0,-0.0,-0.0387,0.0319,0.0,-0.0],lat:[0.0,0.0005,0.0034,0.0,0.0,-0.0003,0.0026]}},N=96,o={};for(var m in D){o[m]={};for(var k in D[m]){var c=D[m][k],t=new Float32Array(N+1);for(var i=0;i<=N;i++){var v=c[0];for(var h=1;h*2<=c.length;h++)v+=c[2*h-1]*Math.cos(h*i/N*2*Math.PI)+(c[2*h]||0)*Math.sin(h*i/N*2*Math.PI);t[i]=v;}o[m][k]=t;}}return o;})());
  function key(a,p){var u=p/(2*Math.PI);u=(u-Math.floor(u))*96;var i=u|0;return a[i]+(a[i+1]-a[i])*(u-i);}
  function rp(n){return new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().multiplyMatrices(inv,B[n].matrixWorld));}
  var pU=rp('LeftUpLeg'),pK=rp('LeftLeg'),pA=rp('LeftFoot'),pT=rp('LeftToeBase'),L1=pU.distanceTo(pK),L2=pK.distanceTo(pA),fh=pA.y,ft=Math.max(.08,pT.z-pA.z),k0=Math.atan2(pK.z-pU.z,pU.y-pK.y),k1=Math.atan2(pA.z-pK.z,pK.y-pA.y);
  function reach(F,K,A){var t=K-F+A;return L1*C(F+k0)+L2*C(F-K+k1)+Math.max(fh*C(t)+ft*S(t),fh*C(t)-.05*S(t));}
  var R0=reach(0,0,0),LL=L1+L2;
  function legRot(m,p){var F=key(GT[m].F,p),K=key(GT[m].K,p),t=key(GT[m].ft,p);if(m==='R'){F=.12+(F-.12)*1.38;K=.45+(K-.45)*1.14;}else F=.12+(F-.12)*1.1;F-=k0;K=Math.max(.02,K+k1-k0);return [F,K,t+F-K];}
  var LIFT=(function(){var o=[],mn=9,i,p,a,b,h;for(i=0;i<=96;i++){p=i/96*2*Math.PI;a=legRot('R',p);b=legRot('R',p+Math.PI);h=key(GT.R.bob,p)*LL-Math.max(reach(a[0],a[1],a[2]),reach(b[0],b[1],b[2]));o.push(h);mn=Math.min(mn,h);}for(i=0;i<=96;i++)o[i]=Math.max(0,o[i]-mn-.02)*.8;return o;})();
  /* 팔: 사람의 실제 걸음 기록(CMU 동작 자료 07, 08 걷기 · 02, 35 달리기)에서 잰 각도. 걷기는 거의 편 팔이 어깨에서 흔들리고, 달리기는 팔꿈치를 직각쯤 접고 뒤로 당긴다 */
  var AR={};function basis(u,w){return new THREE.Matrix4().makeBasis(u,w,u.clone().cross(w));}
  function perp(a,u){return a.addScaledVector(u,-a.dot(u)).normalize();}
  function armRest(s){if(AR[s])return AR[s];var a=rp0(s+'Arm'),e=rp0(s+'ForeArm'),c=rp0(s+'Hand'),u=e.clone().sub(a).normalize(),w=perp(V(0,0,1),u),h=hd(s);
    return AR[s]={u:u,w:w,i:basis(u,w).transpose(),f:c.sub(e).normalize(),hf:h.u.clone().cross(h.n).negate()};}
  function rp0(n){return new THREE.Vector3().setFromMatrixPosition(HR[n]);}
  var DA=new THREE.Quaternion(),DF=new THREE.Quaternion(),DH=new THREE.Quaternion(),tq=new THREE.Quaternion(),tm=new THREE.Matrix4();
  function put(n,D,par){var b=B[n],w=R[n].w;q1.copy(par).invert().multiply(D);q2.copy(w).invert().multiply(q1).multiply(w);b.quaternion.copy(R[n].l).multiply(q2);}
  function limb(s,k,sw,ab,el,inn,pr,wr){ /* sw 앞뒤, ab 벌림, el 팔꿈치 굽힘, inn 아래팔이 안쪽으로 향함, pr 손등이 앞을 봄, wr 손목 */
    var o=armRest(s),u=V(k*S(ab),-C(ab)*C(sw),C(ab)*S(sw)),w=perp(V(-k*S(inn),S(sw),C(inn)),u);
    DA.setFromRotationMatrix(basis(u,w).multiply(o.i));put(s+'Arm',DA,tq.set(0,0,0,1));
    var f=u.clone().multiplyScalar(C(el)).addScaledVector(w,S(el)),U=w.clone().multiplyScalar(C(el)).addScaledVector(u,-S(el)),f1=o.f.clone().applyQuaternion(DA);
    DF.setFromUnitVectors(f1,f).multiply(DA);
    var N=U.clone().cross(f);U.multiplyScalar(C(pr)).addScaledVector(N,-k*S(pr));N.copy(U).cross(f);
    var F=f.clone().multiplyScalar(C(wr)).addScaledVector(N,-k*S(wr)),h=hd(s);N.copy(U).cross(F);DH.setFromRotationMatrix(tm.makeBasis(U,F,N).multiply(h.i));
    var d=DH.clone().multiply(tq.copy(DF).invert());if(d.w<0){d.x*=-1;d.y*=-1;d.z*=-1;d.w*=-1;}var tw=2*Math.atan2(d.x*f.x+d.y*f.y+d.z*f.z,d.w);
    DF.premultiply(tq.setFromAxisAngle(f,tw*.6));put(s+'ForeArm',DF,DA);put(s+'Hand',DH,DF);}
  var fa=V(0,0,0);function swing(s,k,p,w,run,br){var a=S(p),b=S(p-.4),c=S(p-.2),m=function(x,y,z){x+=(y-x)*w;return x+(z-x)*run;};
    limb(s,k,m(-.02,-.05-.36*a,-.29-.52*a),m(.13+br*.01,.12,.17+.05*a),m(.24,.34-.24*b,1.62-.24*c),m(.10,.12-.10*a,.27-.23*a),m(.35,.32,.22),m(.05,.05-.08*b,.02));
    ['Index','Middle','Ring','Pinky'].forEach(function(f,i){[[.30,.95],[.42,1.35],[.26,.80]].forEach(function(v,j){var a1=-k*(v[0]+.06*i+(v[1]-v[0])*run),b1=j?0:[.05,0,-.06,-.13][i],h=hd(s),L=Math.hypot(a1,b1);bend(s+'Hand'+f+(j+1),fa.copy(h.u).multiplyScalar(a1/L).addScaledVector(h.n,b1/L),L);});});
    bend(s+'HandThumb1',hd(s).n,.34+.14*run);bend(s+'HandThumb2',hd(s).u,k*(.12+.38*run));bend(s+'HandThumb3',hd(s).u,k*(.12+.43*run));}
  function pose(ph,sp,t){ /* ph 걸음 위상, sp 0 서 있기 · 1 걷기 · 2 달리기 */
    t=t||0;var w=Math.min(1,sp),run=Math.max(0,sp-1),br=S(t*1.7)*(1-w),lean=.03*w+.07*run,rc=[];run=run*run*(3-2*run);
    function g(n){return (key(GT.W[n],ph)*(1-run)+key(GT.R[n],ph)*run)*w;}
    [['Left',1],['Right',-1]].forEach(function(a){var s=a[0],k=a[1],p=ph+(k>0?0:Math.PI),A0=legRot('W',p),B0=legRot('R',p),
      F=(A0[0]*(1-run)+B0[0]*run)*w,K=(A0[1]*(1-run)+B0[1]*run)*w+.02,A=(A0[2]*(1-run)+B0[2]*run)*w,ab=(key(GT.W.ab,p)*(1-run)+key(GT.R.ab,p)*run+.045)*w,ft=K-F+A;rc.push(reach(F,K,A));
      A=Math.max(-.62,Math.min(.62,A));
      rot(s+'UpLeg',-F-lean,0,k*(ab*.8-.045*(1-.4*w)));rot(s+'Leg',K);rot(s+'Foot',A);rot(s+'ToeBase',-Math.max(0,Math.min(.62,ft-.12))*w*Math.max(0,-S(p-.35)));
      rot(s+'Shoulder',0,-k*S(p)*.10*run,-k*.05);swing(s,k,p,w,run,br);});
    var hy=g('hy')*1.1,hr=g('hr'),cy=g('cy')*.8+S(ph)*.05*w,cr=g('cr')*.7,tw=(cy-hy)/3,tr=(cr-hr)/3;
    rot('Hips',lean,hy,hr);rot('Spine',.01*w+.10*run+br*.006,tw,tr);rot('Spine1',.05*run+br*.012,tw,tr);rot('Spine2',-.01+br*.010,tw,tr);
    rot('Neck',-.02*w-.10*run,-cy*.5,-cr*.5);rot('Head',-.075-.05*run+br*.008,-cy*.4+S(t*.45)*.10*(1-w),-cr*.4);
    var h=B.Hips,d=rc[0]-rc[1],m=(rc[0]+rc[1]+Math.sqrt(d*d+.0012))/2-.017-R0;h.position.copy(P0.Hips);h.position.y+=(m+run*key(LIFT,ph))*w+br*.002;h.position.x-=C(ph)*.018*w*(1-.5*run);
  }
  /* ---- 손에 쥐기: 손이 갈 자리와 물건 방향을 주면 팔꿈치와 손목을 맞춘다 ---- */
  function V(x,y,z){return new THREE.Vector3(x,y,z);}
  var HD={};function hd(s){if(HD[s])return HD[s];var k=s==='Left'?1:-1,inR=function(n){return new THREE.Vector3().setFromMatrixPosition(HR[s+n]);},w=inR('Hand'),f=inR('HandMiddle1').sub(w).normalize(),u=inR('HandIndex1').sub(inR('HandPinky1'));u.addScaledVector(f,-u.dot(f)).normalize();
    var n=u.clone().cross(f);return HD[s]={u:u,n:n,i:new THREE.Matrix4().makeBasis(u,f,n).transpose(),g:f.clone().multiplyScalar(.078).addScaledVector(n,-k*.030),k:k};}
  var HR={};['Left','Right'].forEach(function(s){['Arm','ForeArm','Hand','HandMiddle1','HandIndex1','HandPinky1'].forEach(function(n){if(B[s+n])HR[s+n]=new THREE.Matrix4().multiplyMatrices(inv,B[s+n].matrixWorld);});});
  var gq=new THREE.Quaternion(),pq=new THREE.Quaternion(),dq=new THREE.Quaternion(),cq=new THREE.Quaternion(),M4=new THREE.Matrix4();
  function at(b,g){return g.worldToLocal(V().setFromMatrixPosition(b.matrixWorld));}
  function setQ(b,q){b.parent.getWorldQuaternion(pq);b.quaternion.copy(pq.invert().multiply(gq).multiply(q));b.updateMatrixWorld(true);}
  function bend(n,ax,a){var b=B[n];if(!b)return;var w=R[n].w;q1.setFromAxisAngle(ax,a);q2.copy(w).invert().multiply(q1).multiply(w);b.quaternion.copy(R[n].l).multiply(q2);}
  function getQ(b,o){b.getWorldQuaternion(o);return o.premultiply(gq.clone().invert());}
  function grip(s,g,H,dir,pref,curl){ /* s 손, g 기준 묶음, H 쥐는 점, dir 엄지 쪽으로 뻗는 물건 방향, pref 손가락이 향할 쪽 */
    var h=hd(s),k=h.k,u=dir.clone().normalize(),f=pref.clone().addScaledVector(u,-pref.dot(u));if(f.lengthSq()<1e-4)f.set(0,-1,.1).addScaledVector(u,.1);f.normalize();
    g.getWorldQuaternion(gq);M4.makeBasis(u,f,u.clone().cross(f)).multiply(h.i);var qd=new THREE.Quaternion().setFromRotationMatrix(M4),w=H.clone().sub(h.g.clone().applyQuaternion(qd));qd.multiply(R[s+'Hand'].w);
    var a=B[s+'Arm'],e=B[s+'ForeArm'],c=B[s+'Hand'],A=at(a,g),E=at(e,g),W=at(c,g),l1=A.distanceTo(E),l2=E.distanceTo(W),t=w.clone().sub(A),d=Math.min(t.length(),(l1+l2)*.985);t.normalize();
    var ca=Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))),pl=V(k*.26,-.65,-.9);pl.addScaledVector(t,-pl.dot(t)).normalize();var E2=A.clone().addScaledVector(t,l1*ca).addScaledVector(pl,l1*Math.sqrt(1-ca*ca)),W2=A.clone().addScaledVector(t,d);
    dq.setFromUnitVectors(E.sub(A).normalize(),E2.clone().sub(A).normalize());setQ(a,dq.multiply(getQ(a,cq)));
    E=at(e,g);W=at(c,g);var fa=W2.clone().sub(E).normalize();dq.setFromUnitVectors(W.sub(E).normalize(),fa);setQ(e,dq.multiply(getQ(e,cq)));
    var r=qd.clone().multiply(getQ(c,cq).invert());if(r.w<0){r.x*=-1;r.y*=-1;r.z*=-1;r.w*=-1;}var tw=2*Math.atan2(r.x*fa.x+r.y*fa.y+r.z*fa.z,r.w);if(tw>Math.PI)tw-=2*Math.PI;dq.setFromAxisAngle(fa,tw*.55);setQ(e,dq.multiply(getQ(e,cq)));
    setQ(c,qd);curl=curl==null?1:curl;
    ['Index','Middle','Ring','Pinky'].forEach(function(n,i){bend(s+'Hand'+n+'1',h.u,-k*(1.05+.05*i)*curl);bend(s+'Hand'+n+'2',h.u,-k*1.45*curl);bend(s+'Hand'+n+'3',h.u,-k*.85*curl);});
    bend(s+'HandThumb1',h.n,.45*curl);bend(s+'HandThumb2',h.u,k*.55*curl);bend(s+'HandThumb3',h.u,k*.65*curl);
    var o=at(c,g).add(h.g.clone().applyQuaternion(qd.multiply(R[s+'Hand'].w.clone().invert())));return o; /* 실제로 쥔 점 */
  }
  return {pose:pose,B:B,rot:rot,grip:grip,at:at};
}
/* 걸음 빠르기에 맞는 위상 속도와 동작 단계 */
window.gaitRate=gaitRate;function gaitRate(v){return v<=1.8?6.9*Math.pow(Math.max(.05,v)/1.7,.4):Math.min(11.8,7.05+1.75*(v-1.8));} /* 딛은 발이 땅에서 미끄러지지 않는 빠르기(gaitslip.js 로 잰다) */
function gaitSp(v){return v<.12?0:v<2.1?Math.min(1,Math.pow(v/1.7,.6)):1+Math.min(1,(v-2.1)/1.9);}
/* 무기 드는 자세. o:{kind,mesh,L(지팡이 아래 끝에서 쥔 곳까지)} */
function makeHold(W,g){
  var V=function(x,y,z){return new THREE.Vector3(x,y,z);},UP=V(0,1,0),ml=function(a,b,t){return a+(b-a)*t;},sm=function(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);},q=new THREE.Quaternion(),ab=0,sway=0;
  function st(kind,ph,sp){ var w=Math.min(1,sp),r=sm(sp-1),S=Math.sin(ph),C=Math.cos(ph),o;
    if(kind==='staff'){ var L=.98,T=V(-.35,Math.max(0,C)*.09*w,.24*(1-w)+(.15+.34*S)*w),hz=.19*(1-w)+(.19+.12*S)*w,dz=hz-T.z,H=V(-.33,T.y+Math.sqrt(L*L-dz*dz),hz);
      o={H:H,d:H.clone().sub(T).normalize(),p:V(.12,-.35,1),L:L};
      if(r>0){ var b=Math.abs(Math.cos(ph))*.03; o.H.lerp(V(-.285+.02*S,.745+b+.045*S*S+.03*S,.075+.25*S),r); o.d.lerp(V(.04,.11+.04*S,1).normalize(),r).normalize(); o.p.lerp(V(.05,-1,.1+.45*S),r); o.L=ml(L,.86,r); }
      if(W.raise>0){ var k=sm(W.raise); o.H.lerp(V(-.27,1.66,.30),k); o.d.lerp(V(-.02,.93,.38).normalize(),k).normalize(); o.p.lerp(V(-.6,-.5,.6),k); } }
    else { o={H:V(-.25,.75,.07+.14*S*w),d:V(-.06,-.42-.10*S*w,.9),p:V(.1,-1,-.25),L:0}; if(kind==='sling') o.d.set(0,.25,.95);
      o.H.lerp(V(-.25,.98+.05*S,.24+.20*S),r); o.d.lerp(kind==='sling'?V(0,.8,.5):V(-.10,.85,.50),r).normalize(); o.p.lerp(V(.15,-.25,1),r); }
    return o; }
  return function(kind,mesh,ph,sp,dt,sw,rx,ry){
    var o=st(kind,ph,sp),two=null; ab+=((sw?1:0)-ab)*Math.min(1,dt*(sw?22:9));
    if(sw) this_sw(o); else if(ab>.02&&last){ mix(o,last,ab); two=last.two&&ab>.5?last.two:null; }
    function mix(a,b,t){ a.H.lerp(b.H,t); a.d.lerp(b.d,t).normalize(); a.p.lerp(b.p,t); a.L=ml(a.L,b.L,t); }
    function this_sw(a){ var c={}; if(kind==='sling'){ var k=Math.min(1,sw.t/sw.dur),f=sm((k-.68)/.14); c={H:V(-.27,1.40,.04).lerp(V(-.16,1.20,.40),f),d:V(0,1,.15),p:V(.2,.1,1),L:0}; }
      else { var D=V(0,-1,0).applyEuler(new THREE.Euler(rx,ry,0,'YXZ')); if(kind==='staff'){ c={H:V(-.08,1.06,.17).addScaledVector(D,.27),d:D,p:V(.5,-.7,Math.max(0,D.y)*1.6),L:.44,two:1}; }
        else c={H:V(-.17,1.17,.05).addScaledVector(D,.36),d:D.clone().lerp(UP,sw.t/sw.dur<sw.w1?.45:.12).normalize(),p:V(.5,-.7,Math.max(0,D.y)*1.6),L:0}; }
      last=c; mix(a,c,ab); two=c.two&&ab>.5; }
    g.updateMatrixWorld(true); var P=W.grip('Right',g,o.H,o.d,o.p);
    if(two) W.grip('Left',g,P.clone().addScaledVector(o.d,-.25),o.d,V(-.5,-.7,Math.max(0,o.d.y)*1.6));
    if(kind==='sling'){ var hang; if(sw&&sw.t/sw.dur<.72){ var an=sw.t/sw.dur*27; hang=V(Math.cos(an),.12,Math.sin(an)); } else if(sw) hang=V(0,-.15,1); else { sway+=((-.10*Math.min(1,sp)-.45*Math.max(0,sp-1)+.16*Math.sin(ph)*Math.min(1,sp))-sway)*Math.min(1,dt*8); hang=V(.02,-1,sway); } q.setFromUnitVectors(V(0,-1,0),hang.normalize()); }
    else q.setFromUnitVectors(UP,o.d);
    mesh.quaternion.copy(q); mesh.position.copy(P).addScaledVector(o.d,kind==='staff'?.925-o.L:0);
  }; 
  var last;
}
