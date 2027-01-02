/* ===== 얼굴 꾸미기: 인물마다 눈썹·눈·코·입·턱·머리·수염·살빛·키를 바꾼다 =====
   모델(gltf 장면)의 userData.fc = [cm→m 배율, 옮김 x,y,z] 로 머리를 얼굴 좌표(cm, 눈 높이 168.6)로 되돌려 real.py 의 shape() 와 같은 방식으로 움직인다.
   눈썹은 얼굴에 얹은 얇은 판(재질 brow) + img/brow.webp(8가지). DEF = 모두에게 보이는 기본값, MY = 이 기기에서 바꾼 값('bible3d-face') */
var FACE=(function(){
  var KEY='bible3d-face', MY={}, G0=new WeakMap(), C0=new WeakMap(), TX={};
  try{ MY=JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(_){}
  var DEF={ goliath:{bs:4,bt:.55,ba:-.55,bh:-.35}, adam:{bs:2,bt:-.1},isaac:{bs:5},jacob:{bs:1},joseph:{bs:1,bt:.2},joshua:{bs:2},gideon:{bs:4,bt:-.35},samson:{bs:4,bt:-.1},saul:{bs:2,bt:.15},solomon:{bs:0},elijah:{bs:3,bt:.5},elisha:{bs:5,bt:.1},jonah:{bs:3,ba:.35},hezekiah:{bs:1,bt:-.1},jeremiah:{bs:5,ba:.55,bt:-.2},daniel:{bs:1,bt:-.2},nehemiah:{bs:2},baptist:{bs:4,bt:-.15},jesus:{bs:0,bt:-.1,ba:.3},peter:{bs:3,bt:.3},paul:{bs:2,bg:-1},david:{bs:0,bt:.1},moses:{bs:3,bt:.45},noah:{bs:3,bt:.35,ba:.2},abraham:{bs:3,bt:.2},samuel:{bs:5,ba:.15},
    deborah:{bs:7,bt:-.1},ruth:{bs:7},hannah:{bs:6,ba:.4},esther:{bs:7,bt:.1},mary:{bs:7,bt:-.25}, manA:{bs:0},manB:{bs:4,bt:-.2},old:{bs:3},womA:{bs:6},womB:{bs:7,bt:-.2},boy:{bs:1,bt:-.2} };
  var HAIR=['peter','daniel','isaac','joseph','gideon','adam','samson'], BEARD=['peter','saul','paul','moses'], WOMEN=/^(deborah|ruth|hannah|esther|mary)$/;
  function cfg(id){ return Object.assign({bh:.2,ba:.25},DEF[id],MY[id]); }
  function set(id,k,v){ var o=MY[id]||(MY[id]={}), d=Object.assign({bh:.2,ba:.25},DEF[id])[k]; if(v==null||v===(d==null?0:d)) delete o[k]; else o[k]=v; if(!Object.keys(o).length) delete MY[id]; save(); }
  function save(){ try{ localStorage.setItem(KEY,JSON.stringify(MY)); }catch(_){} }
  function lc(h){ return new THREE.Color(typeof h==='number'?h:parseInt(h,16)).convertSRGBToLinear(); }
  function tex(n){ if(TX[n]) return TX[n]; var t=TX[n]=new THREE.TextureLoader().load('img/'+n+'.webp'); t.flipY=false; t.encoding=THREE.sRGBEncoding; if(n==='hair') t.wrapS=t.wrapT=THREE.RepeatWrapping; else t.anisotropy=4; return t; }
  function smooth(t){ t=t<0?0:t>1?1:t; return t*t*(3-2*t); }
  /* 덩어리 하나 = 가운데, 반지름, 움직임(cm). real.py shape() 와 같은 값 */
  function bumps(c){ var L=[], w; function g(k,x,y,z,rx,ry,rz,a,b,d){ k=(k||0)*1.55; if(k) L.push([x,y,z,rx,ry,rz,a*k,b*k,d*k]); }
    w=c.jw||0; g(w,6.3,159.2,4.2,2.6,2.8,4.2,.95,-.12,.15); g(w,3.2,156.8,9.5,2.2,1.8,3,.45,0,0); g(c.ck,5.3,161.9,8.4,2.1,2.3,3,.55,0,.45); g(c.cb,5.7,165.6,8.4,2.1,1.4,2.8,.42,.08,.32);
    w=c.nl||0; g(w,0,164.1,14.6,1.7,1.5,2.6,0,-.55,.25); g(w,0,166.4,13.6,1.1,1.8,2.2,0,-.15,.12); w=c.nh||0; g(w,0,167.2,13.2,1,1.15,2,0,0,.55); g(w,0,163.9,15,1.1,.8,1.6,0,-.28,-.06); w=c.nw||0; g(w,1.6,164,12.9,1.1,1.1,2,.48,0,.05); g(w,.7,164.6,14.6,1,1.1,1.8,.22,0,.05);
    g(c.ch,0,156.6,11,2.4,1.8,3,0,0,.75); g(c.cd,0,156.2,9,4,2.6,5,0,-1,0); w=c.lp||0; g(w,0,160.2,12.8,2.3,.6,2,0,-.16,.30); g(w,0,161.6,13,2.3,.6,2,0,.12,.24); g(c.sm,2.5,161.3,11.5,1,.9,2,.10,.36,-.08); g(c.mw,2.4,161,11.5,1.3,1.2,2.4,.38,0,-.06);
    g(c.es,3.3,168.6,10.4,2.4,2.1,3.2,.32,0,0); return L; }
  /* q(cm) 한 점을 옮긴다. s = 살(1) 또는 머리카락(0) */
  function move(q,L,c,s,o){ var sx=q[0]<0?-1:1, x=q[0]*sx, y=q[1], z=q[2], dx=0, dy=0, dz=0, i, b, u, v, w, e;
    if(s){ for(i=0;i<L.length;i++){ b=L[i]; u=(x-b[0])/b[3]; v=(y-b[1])/b[4]; w=(z-b[2])/b[5]; e=u*u+v*v+w*w; if(e>9) continue; e=Math.exp(-e); dx+=b[6]*e; dy+=b[7]*e; dz+=b[8]*e; }
      if(c.eye){ u=x-3.35; v=y-168.4; w=z-9.6; e=smooth((4.2-Math.sqrt(u*u+v*v+w*w/1.96))/2.4)*c.eye*.2; dx+=u*e; dy+=v*e; dz+=w*e; } if(c.et){ u=(x-3.35)/2.7; v=(y-168.5)/1.5; w=(z-10)/3; dy+=c.et*Math.exp(-(u*u+v*v+w*w))*(x-3.35)*.17; } }
    if(c.fh) dy+=c.fh*1.2*smooth((y-171.5)/6)*smooth((z+4)/8);
    o[0]=q[0]+dx*sx; o[1]=y+dy; o[2]=z+dz; if(c.wid) o[0]*=1+c.wid*.075*smooth((183-y)/8)*smooth((y-152)/6); }
  var MOVES=/^(skin|brow|eyelashes|beard|locks|hair|cover|headwear2?|headband)$/;
  function browUV(g,raw,c){ var a=g.attributes.uv, n=a.count, s=c.bs||0, u0=(s%4)/4, v0=(s>>2)/2, t=Math.pow(1.75,-(c.bt||0)), i, x, y, X, Y; for(i=0;i<n;i++){ x=raw[i*2]*8; y=174.5-raw[i*2+1]*8; X=x-(c.bg||0)*.75*(1-x/7); Y=170.35+(y-170.35-(c.bh||0)*.55+(c.ba||0)*.24*(x-3.3))*t; X=Math.max(.02,Math.min(6.98,X)); Y=Math.max(.02,Math.min(3.98,172.5-Y)); a.setXY(i,u0+X/28,v0+Y/8); } a.needsUpdate=true; }
  function geoOf(e){ var g=G0.get(e); if(!g){ g=e.geometry; G0.set(e,g); } return g; }
  function warp(e,c,fc,on){ var n=e.material.name, g0=geoOf(e), P=g0.attributes.position, brow=n==='brow', g; if(!on&&!brow){ if(e.geometry!==g0){ e.geometry.dispose(); e.geometry=g0; } return; }
    g=e.geometry; if(g===g0){ g=new THREE.BufferGeometry(); for(var k in g0.attributes) g.setAttribute(k,/^(position|normal)$/.test(k)&&on?g0.attributes[k].clone():g0.attributes[k]); if(brow){ g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(P.count*2),2)); } g.setIndex(g0.index); g.boundingSphere=g0.boundingSphere; g.boundingBox=g0.boundingBox; g._p=on; e.geometry=g; } else if(on&&!g._p){ g.setAttribute('position',P.clone()); g.setAttribute('normal',g0.attributes.normal.clone()); g._p=true; }
    if(brow){ if(!g0._raw){ var a=g0.attributes.uv, r=new Float32Array(a.count*2), d=a.normalized?1/65535:1; for(i=0;i<a.count;i++){ r[i*2]=a.getX(i)*d; r[i*2+1]=a.getY(i)*d; } g0._raw=r; } browUV(g,g0._raw,c); }
    if(!g._p) return; var Q=g.attributes.position, L=bumps(c), q=[0,0,0], o=[0,0,0], S=fc[0], s=/skin|brow|eyelashes|beard/.test(n)?1:0, i, y; for(i=0;i<P.count;i++){ y=(P.getY(i)-fc[2])/S; q[0]=(P.getX(i)-fc[1])/S; if(y<150||q[0]>16||q[0]<-16){ Q.setXYZ(i,P.getX(i),P.getY(i),P.getZ(i)); continue; } q[1]=y; q[2]=(P.getZ(i)-fc[3])/S; move(q,L,c,s,o); Q.setXYZ(i,o[0]*S+fc[1],o[1]*S+fc[2],o[2]*S+fc[3]); } Q.needsUpdate=true;
    if(n==='skin'){ var N0=g0.attributes.normal, N=g.attributes.normal, k0=g0._cn||(g0._cn=cvn(P,g0.index)), k1=cvn(Q,g.index), m=N0.normalized&&N0.array.BYTES_PER_ELEMENT===1?127:1; for(i=0;i<P.count;i++){ N.setXYZ(i,Math.max(-m,Math.min(m,N0.getX(i)+(k1.getX(i)-k0.getX(i))*m)),Math.max(-m,Math.min(m,N0.getY(i)+(k1.getY(i)-k0.getY(i))*m)),Math.max(-m,Math.min(m,N0.getZ(i)+(k1.getZ(i)-k0.getZ(i))*m))); } N.needsUpdate=true; } }
  function cvn(P,ix){ var t=new THREE.BufferGeometry(); t.setAttribute('position',P); t.setIndex(ix); t.computeVertexNormals(); return t.attributes.normal; }
  /* 살갗 그림에 칠한 머리 밑(어두운 자리)이 땀처럼 하얗게 번들거리지 않게 */
  function matte(a){ if(a.userData.matte) return; a.userData.matte=1; a.onBeforeCompile=function(sh){ sh.fragmentShader=sh.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(1.,roughnessFactor,smoothstep(.02,.11,dot(diffuseColor.rgb,vec3(.34))));').replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.directSpecular*=smoothstep(.015,.09,dot(diffuseColor.rgb,vec3(.34)));'); }; a.customProgramCacheKey=function(){ return 'skinmatte'; }; a.needsUpdate=true; }
  function shapeOn(c){ return ['jw','ck','cb','nl','nh','nw','ch','cd','lp','sm','mw','es','eye','et','fh','wid'].some(function(k){ return c[k]; }); }
  function tint(e,hex,base,neutral){ var a=e.material, o=C0.get(a); if(!o) C0.set(a,o={c:a.color.clone(),map:a.map}); if(hex==null){ a.color.copy(o.c); if(a.map!==o.map){ a.map=o.map; a.needsUpdate=true; } return; } var t=lc(hex); if(neutral){ a.color.copy(t).multiplyScalar(1/.25); if(a.map!==tex('hair')){ a.map=tex('hair'); a.needsUpdate=true; } } else { var b=lc(base); a.color.setRGB(o.c.r*t.r/b.r,o.c.g*t.g/b.g,o.c.b*t.b/b.b); } }
  /* 다른 인물의 머리나 수염을 이 머리에 맞춰 씌운다 */
  function graft(m,id,kind,donor,c,done){ var tag='_g'+kind, old=m[tag]; if(old&&old.d===donor){ done(old.e); return; } m[tag+'w']=donor; if(!donor){ if(old){ old.e.parent.remove(old.e); m[tag]=null; } done(null); return; }
    VL.src(donor,function(S){ if(m[tag+'w']!==donor||!S) return; var d=null, sk=null; S.traverse(function(e){ if(e.isMesh&&e.material.name===kind) d=e; }); m.traverse(function(e){ if(e.isSkinnedMesh&&e.material.name==='brow') sk=e; }); if(!sk) return; if(m[tag]){ m[tag].e.parent.remove(m[tag].e); m[tag]=null; } if(!d){ done(null); return; }
      var A=S.userData, B=m.userData, a=A.fc, b=B.fc, g=new THREE.BufferGeometry(), P=(G0.get(d)||d.geometry).attributes.position.clone(), r=b[0]/a[0], w=(1+(B.wid||0))/(1+(A.wid||0))*r; for(var k in d.geometry.attributes) g.setAttribute(k,k==='position'?P:d.geometry.attributes[k]); g.setIndex(d.geometry.index); for(var i=0;i<P.count;i++) P.setXYZ(i,(P.getX(i)-a[1])*w+b[1],(P.getY(i)-a[2])*r+b[2],(P.getZ(i)-a[3])*r+b[3]);
      var e=new THREE.SkinnedMesh(g,d.material.clone()); e.bind(sk.skeleton,sk.bindMatrix); e.castShadow=true; e.frustumCulled=sk.frustumCulled; e.userData.graft=1; sk.parent.add(e); m[tag]={d:donor,e:e}; done(e); }); }
  /* 모델 m 에 id 의 얼굴을 입힌다. 여러 번 불러도 된다 */
  function apply(m,id,W,c){ var u=m.userData||{}, fc=u.fc; if(!fc) return; c=c||cfg(id); var on=shapeOn(c), L=[], hat=false, hr=null; m.traverse(function(e){ if(e.isMesh&&e.material&&MOVES.test(e.material.name)) L.push(e); if(e.isMesh&&/^headwear/.test(e.material.name)) hat=true; });
    var hs=c.hs||(hat&&c.hw?'isaac':''), bd=c.bd||'';
    function one(e){ var n=e.material.name; warp(e,c,fc,on); if(n==='brow'){ var a=e.material; if(a.map!==tex('brow')){ a.map=tex('brow'); a.transparent=true; a.depthWrite=false; a.polygonOffset=true; a.polygonOffsetFactor=-2; a.polygonOffsetUnits=-2; a.needsUpdate=true; } a.color.copy(lc(c.bc||c.hc||u.brow||'2a1a12')).multiplyScalar(c.hc&&!c.bc&&lc(c.hc).g<.2?.4:.6); e.castShadow=false; e.renderOrder=1; } else if(n==='skin'){ tint(e,c.sk,u.sk); matte(e.material); } else if(n==='locks'||n==='hair') tint(e,c.hc||(e.userData.graft?u.hair:null),null,1); else if(n==='beard') tint(e,c.hc||(e.userData.graft?u.bc||u.hair:null),null,1); }
    L.forEach(function(e){ if(e.userData.v0==null) e.userData.v0=e.visible; var n=e.material.name; if(!e.userData.graft){ if(n==='locks') e.visible=e.userData.v0&&!hs; if(n==='beard') e.visible=e.userData.v0&&!bd; if(/^headwear/.test(n)) e.visible=e.userData.v0&&!c.hw; e.userData.on=e.visible; if(n==='locks') hr=e; } one(e); });
    if(!/^(manA|manB|old|womA|womB|boy)$/.test(id)&&!WOMEN.test(id)&&id!=='david'){ graft(m,id,'locks',hs&&hs!=='none'?hs:'',c,function(e){ if(e){ if(hr) e.visible=hr.userData.v0; one(e); } }); graft(m,id,'beard',bd&&bd!=='none'?bd:'',c,function(e){ if(e){ one(e); MOUTH.rig(m,G0); } }); }
    MOUTH.rig(m,G0);
    if(W){ if(!m._s0) m._s0=m.scale.x; m.scale.setScalar(m._s0*(1+(c.ht||0)*.08)); var s=W.B.Spine1, nk=W.B.Neck; if(s){ if(m._x0==null) m._x0=s.scale.x; s.scale.x=m._x0*(1+(c.sw||0)*.09); if(nk) nk.scale.x=1/s.scale.x; } } }
  function code(id){ return 'FACE.'+btoa(unescape(encodeURIComponent(JSON.stringify({h:id,c:cfg(id)})))); }
  return {cfg:cfg,set:set,apply:apply,code:code,my:function(id){ return MY[id]; },reset:function(id,o){ if(o) MY[id]=o; else delete MY[id]; save(); },HAIR:HAIR,BEARD:BEARD,women:WOMEN,def:DEF};
})();
