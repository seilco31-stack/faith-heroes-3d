/* 새 사람 모델: 재질 손질과 걷기·달리기·서 있기 동작 */
function prep(m){m.traverse(function(o){if(!o.isMesh)return;o.castShadow=o.receiveShadow=true;o.frustumCulled=false;var a=o.material;if(!a)return;
  if(a.name==='hair'){a.transparent=false;a.alphaTest=.42;a.side=THREE.DoubleSide;a.depthWrite=true;}
  if(/brow|lash/.test(a.name)){a.transparent=true;a.depthWrite=false;o.renderOrder=2;}
  if(a.name==='eyes'){a.transparent=true;a.depthWrite=false;o.castShadow=false;}
  if(/lash|brow/.test(a.name))o.castShadow=false;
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
  /* 한 걸음을 여덟 순간으로 나눈 값. 0 발이 몸 밑을 지나 앞으로, 2 앞발 닿기, 4 몸 밑에 딛기, 6 뒷발로 밀기 */
  var WK={F:[.24,.47,.47,.28,.03,-.24,-.40,-.16],K:[.98,.52,.09,.27,.13,.11,.38,.98],A:[-.08,-.10,.03,0,-.10,-.26,.16,.12]};
  var RN={F:[.58,.96,.82,.50,.12,-.30,-.56,-.12],K:[1.95,1.55,.72,.42,.66,.46,.42,1.45],A:[.22,.05,-.08,.04,-.50,-.36,.34,.50]};
  function key(a,p){var u=p/(Math.PI/4);u-=Math.floor(u/8)*8;var i=Math.floor(u),f=u-i,a0=a[(i+7)%8],a1=a[i%8],a2=a[(i+1)%8],a3=a[(i+2)%8];return a1+.5*f*(a2-a0+f*(2*a0-5*a1+4*a2-a3+f*(3*(a1-a2)+a3-a0)));}
  function rp(n){return new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().multiplyMatrices(inv,B[n].matrixWorld));}
  var pU=rp('LeftUpLeg'),pK=rp('LeftLeg'),pA=rp('LeftFoot'),pT=rp('LeftToeBase'),L1=pU.distanceTo(pK),L2=pK.distanceTo(pA),fh=pA.y,ft=Math.max(.08,pT.z-pA.z),k0=Math.atan2(pK.z-pU.z,pU.y-pK.y),k1=Math.atan2(pA.z-pK.z,pK.y-pA.y);
  function reach(F,K,A){var t=K-F+A;return L1*C(F+k0)+L2*C(F-K+k1)+Math.max(fh*C(t)+ft*S(t),fh*C(t)-.05*S(t));}
  var R0=reach(0,0,0);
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
    t=t||0;var w=Math.min(1,sp),run=Math.max(0,sp-1),br=S(t*1.7)*(1-w),lean=.03*w+.07*run,rc=[];
    [['Left',1],['Right',-1]].forEach(function(a){var s=a[0],k=a[1],p=ph+(k>0?0:Math.PI);
      function v(n){return (key(WK[n],p)*(1-run)+key(RN[n],p)*run)*w;}
      var F=v('F'),K=v('K')+.02,A=v('A'),fw=Math.max(0,-S(p));rc.push(reach(F,K,A));
      rot(s+'UpLeg',-F-lean,0,-k*.045*(1-.4*w));rot(s+'Leg',K);rot(s+'Foot',A);rot(s+'ToeBase',-Math.max(0,Math.min(.6,K-F+A-.15))*w*Math.max(0,-S(p-.3)));
      rot(s+'Shoulder',0,-k*S(p)*.10*run,-k*.05);swing(s,k,p,w,run,br);});
    rot('Hips',lean,S(ph)*(.09+.07*run)*w,C(ph)*(.035-.01*run)*w);rot('Spine',.01*w+.11*run+br*.006,-S(ph)*(.05+.05*run)*w);rot('Spine1',.05*run+br*.012,-S(ph)*(.07+.09*run)*w);rot('Spine2',-.01+br*.010,-S(ph)*(.06+.07*run)*w);
    rot('Neck',-.02*w-.10*run,S(ph)*(.05+.06*run)*w);rot('Head',-.02-.10*run+br*.008,S(ph)*(.05+.03*run)*w+S(t*.45)*.10*(1-w));
    var h=B.Hips,d=rc[0]-rc[1],m=(rc[0]+rc[1]+Math.sqrt(d*d+.0012))/2-.017-R0;h.position.copy(P0.Hips);h.position.y+=(m+run*(.075*Math.max(0,C(2*(ph-5.15)))-.012))*w+br*.002;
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
window.gaitRate=gaitRate;function gaitRate(v){return 5.2+2.3*Math.min(1,v/1.7)+.42*Math.max(0,v-1.8);}
function gaitSp(v){return v<.12?0:v<2.1?Math.min(1,v/1.7):1+Math.min(1,(v-2.1)/3);}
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
