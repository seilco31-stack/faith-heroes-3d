/* ---------- 주민: 사람 비율 모델 6종 (MakeHuman CC0로 만듦) ---------- */
var VL=null;
(function(){
  var G=window.VILL_GLB; if(!G||!THREE.GLTFLoader||!THREE.SkeletonUtils||/[?&]oldfolk/.test(location.search)) return;
  var LOW=isTouch, src={}, FAR=LOW?26:48, MAXN=LOW?8:16, v=new THREE.Vector3(), q=new THREE.Vector3(), tm=0, dirV=new THREE.Vector3();
  function lum(c){ return ((c>>16&255)*.3+(c>>8&255)*.59+(c&255)*.11)/255; }
  function hash(s){ var h=7; for(var i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; return Math.abs(h); }
  var EARTH=new THREE.Color(0xa08a68).convertSRGBToLinear();
  function lin(c,k){ var a=new THREE.Color(c).convertSRGBToLinear(), g=a.r*.3+a.g*.59+a.b*.11; a.lerp(new THREE.Color(g,g*.96,g*.88),.30).lerp(EARTH,.10); return a.multiplyScalar(k||1); }
  VL={kindOf:function(o,f){ if(o.vk) return o.vk;
    var n=o.name||'', hr=o.hair==null?0x3a2a1a:o.hair, light=lum(hr)>.5, kid=f.g.scale.x<.8||(o.scale&&o.scale<.8);
    if(kid) return 'boy';
    if(!o.beard&&(/한나|미리암|드보라|나오미|아주머니|할머니|여인|어머니|누이|하녀|과부|십보라|아내|공주|라합|처녀/.test(n)||(!n&&o.cover!=null))) return light||/할머니/.test(n)?'womB':'womA';
    if(light) return 'old'; return o.mantle!=null?'manB':'manA'; }};
  Object.keys(G).forEach(function(k){ var b=atob(G[k]), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); G[k]=null; new THREE.GLTFLoader().parse(u.buffer,'',function(gl){ prep(gl.scene); drape(gl.scene); src[k]=gl.scene; }); });
  /* 주인공은 따로 만든 자세한 모델을 그 인물만 내려받아 바꿔 입힌다 */
  if(!IS_DAVID) (function(){ var sc=document.createElement('script'); sc.src='models/h_'+CHAR_ID+'.js'; sc.onload=function(){ var b=atob(window.HERO_GLB||''), u=new Uint8Array(b.length); for(var i=0;i<b.length;i++) u[i]=b.charCodeAt(i); window.HERO_GLB=null; if(u.length) new THREE.GLTFLoader().parse(u.buffer,'',function(gl){ prep(gl.scene); drape(gl.scene); src.hero=gl.scene; if(player.real){ player.g.remove(player.real.m); player.real=null; } }); }; document.head.appendChild(sc); })();
  /* 긴 옷자락이 허벅지와 정강이를 따라 움직이게 뼈 무게를 다시 준다 */
  function drape(root){ root.updateMatrixWorld(true); var B={}, v=new THREE.Vector3(); root.traverse(function(o){ if(o.isBone) B[o.name.replace(/^mixamorig:?/,'')]=o; }); function Y(n){ return v.setFromMatrixPosition(B[n].matrixWorld).y; } var y0=Y('LeftUpLeg')-.05, ky=Y('LeftLeg'), sm=function(t){ t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
    root.traverse(function(o){ if(!o.isSkinnedMesh||!/linen|mantle/.test(o.material.name)) return; var g=o.geometry, p=g.attributes.position, si=g.attributes.skinIndex, wt=g.attributes.skinWeight, bs=o.skeleton.bones, nm=bs.map(function(b){ return b.name.replace(/^mixamorig:?/,''); }), ix=function(n){ return nm.indexOf(n); }, L=ix('LeftUpLeg'), R=ix('RightUpLeg'), H=ix('Hips'), l=ix('LeftLeg'), r=ix('RightLeg'), n=p.count, J=new Uint16Array(n*4), W=new Float32Array(n*4), k=wt.normalized?1/255:1;
      for(var i=0;i<n;i++){ var arm=0, best=0, bw=-1; for(var q=0;q<4;q++){ J[i*4+q]=si.array[i*si.itemSize+q]; var w=W[i*4+q]=wt.array[i*wt.itemSize+q]*k; if(/Arm|Hand|Shoulder/.test(nm[J[i*4+q]])) arm+=w; if(w>bw){ bw=w; best=J[i*4+q]; } } var y=p.getY(i); if(y>y0||arm>.3) continue;
        var t=sm((y0-y)/.24), s=sm((p.getX(i)+.10)/.20), f=Math.min(1,(y0-y)/.05), sh=sm((ky+.10-y)/.24)*.72, a=[L,R,H,best], c; if(y>ky+.10) c=[.94*t*s*f,.94*t*(1-s)*f,(1-.94*t)*f,1-f]; else { a=[L,R,l,r]; c=[s*(1-sh),(1-s)*(1-sh),s*sh,(1-s)*sh]; }
        for(q=0;q<4;q++){ J[i*4+q]=a[q]; W[i*4+q]=c[q]; } }
      g.setAttribute('skinIndex',new THREE.BufferAttribute(J,4)); g.setAttribute('skinWeight',new THREE.BufferAttribute(W,4)); g.computeBoundingBox(); });
    /* 옷 속의 다리는 가늘게 해서 걸을 때 옷 밖으로 비치지 않게 한다 */
    var hem=9; root.traverse(function(o){ if(o.isSkinnedMesh&&o.material.name==='linen'){ o.geometry.computeBoundingBox(); hem=Math.min(hem,o.geometry.boundingBox.min.y); } });
    var P3=['LeftUpLeg','LeftLeg','LeftFoot','RightUpLeg','RightLeg','RightFoot'].map(function(n){ return new THREE.Vector3().setFromMatrixPosition(B[n].matrixWorld); });
    root.traverse(function(o){ if(!o.isSkinnedMesh||!/skin|body/i.test(o.material.name)) return; var p=o.geometry.attributes.position; for(var i=0;i<p.count;i++){ var y=p.getY(i), x=p.getX(i); if(y<hem+.03||y>y0+.02||Math.abs(x)>.30) continue; var q=x>0?0:3, a=P3[q],b=P3[q+1],c=P3[q+2], u=y>b.y?b:c, w=y>b.y?a:b, t=Math.max(0,Math.min(1,(y-u.y)/(w.y-u.y))), ax=u.x+(w.x-u.x)*t, az=u.z+(w.z-u.z)*t, k=1-.42*sm((y-hem-.03)/.10)*sm((y0+.02-y)/.12); p.setX(i,ax+(x-ax)*k); p.setZ(i,az+(p.getZ(i)-az)*k); } p.needsUpdate=true; }); }
  /* 옷 무늬: 몸에 붙은 자리를 기준으로 그린다. 1 단 두른 옷 2 세로 줄 3 가로 띠 4 채색옷 5 비늘 갑옷 6 털옷 7 바벨론 술 장식 8 체크 */
  function weave(m,kind,c2,c3,lo){ var K={value:new THREE.Color(c2).convertSRGBToLinear()}, K3={value:new THREE.Color(c3==null?c2:c3).convertSRGBToLinear()}, H={value:lo}; m.onBeforeCompile=function(s){ s.uniforms.uC2=K; s.uniforms.uC3=K3; s.uniforms.uH=H;
      s.vertexShader='varying vec3 vR;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vR=position;');
      var body={1:'float e=vR.y-uH+.012*sin(an*9.0); K=max(bd(e,.045,.105),bd(e,.125,.140));',
        2:'float u=slv?vR.x*14.0:an*7.0; float f=abs(fract(u)-.5); K=smoothstep(.24,.27,f)*.9; T=smoothstep(.10,.08,f)*smoothstep(.04,.06,f); float e=vR.y-uH; K=max(K*step(.05,e),bd(e,.012,.045));',
        3:'float u=slv?abs(vR.x)*7.0:(vR.y-uH)*5.2; float f=fract(u); K=smoothstep(.62,.64,f)*smoothstep(.98,.96,f); T=smoothstep(.40,.42,f)*smoothstep(.50,.48,f);',
        4:'float u=slv?abs(vR.x)*22.0:an*9.0; float id=mod(floor(u),7.0), f=fract(u), fa=clamp(fwidth(vR.y)*60.0,0.0,1.0); vec3 q=id<1.0?vec3(.30,.040,.028):id<2.0?vec3(.46,.26,.055):id<3.0?vec3(.035,.075,.15):id<4.0?vec3(.50,.42,.29):id<5.0?vec3(.075,.13,.055):id<6.0?vec3(.16,.045,.11):vec3(.38,.12,.035); float dz=abs(fract(vR.y*9.0+id*.37)-.5)+abs(f-.5); q=mix(q,vec3(.50,.42,.24),smoothstep(.26,.22,dz)*step(.5,fract(id*.5))*(1.0-fa)); q*=1.0-.5*smoothstep(.40,.5,abs(f-.5)); q=mix(q,vec3(.23,.15,.09),fa*.45); float e=vR.y-uH; q=mix(q,vec3(.42,.25,.06),max(bd(e,.02,.075),bd(e,.095,.108))); diffuseColor.rgb=q*(.50+.70*lum);',
        5:'vec2 g=vec2(an*8.5+step(.5,fract(vR.y*13.0))*.5,vR.y*26.0); vec2 c=vec2(fract(g.x)-.5,fract(g.y)); float d=length(vec2(c.x*1.05,c.y-.95)); float sc=smoothstep(1.0,.88,d); diffuseColor.rgb=mix(vec3(.05,.022,.012),mix(uC2,uC3,.5+.5*sin(g.x*3.1+floor(g.y)*1.7)*.4),sc)*(.55+.75*smoothstep(1.0,.2,d));',
        6:'float n=fract(sin(floor(an*70.0+3.0*sin(vR.y*9.0+an*5.0))*127.1)*43758.5), n2=fract(sin(floor(an*23.0+2.0*sin(vR.y*5.0))*311.7+floor(vR.y*9.0+n*2.0)*74.7)*4375.5); diffuseColor.rgb*=.35+.95*n*n2+.35*n; ',
        7:'float e=vR.y-uH; K=max(bd(e,.055,.075),bd(e,.165,.185)); float ro=length(vec2(fract(an*9.0)-.5,(e-.12)*9.0)); K=max(K,smoothstep(.30,.26,ro)*step(.12,ro)); T=step(e,.045)*step(.35,fract(an*46.0)); if(slv) K=max(K,bd(abs(vR.x),.40,.425));',
        8:'float a1=slv?abs(vR.x)*16.0:an*9.0,a2=vR.y*17.0; K=.55*smoothstep(.62,.66,fract(a1))+.45*smoothstep(.62,.66,fract(a2)); T=.8*smoothstep(.93,.95,fract(a1));'}[kind];
      s.fragmentShader='varying vec3 vR;\nuniform vec3 uC2,uC3;\nuniform float uH;\nfloat bd(float e,float a,float b){ return smoothstep(a-.004,a+.002,e)*smoothstep(b+.004,b-.002,e); }\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n { float lum=dot(diffuseColor.rgb,vec3(.3,.6,.1))*2.2, an=atan(vR.x,vR.z-.03), K=0.0, T=0.0; bool slv=abs(vR.x)>.235&&vR.y>.62; '+body+' diffuseColor.rgb=mix(diffuseColor.rgb,uC2*(.45+.8*lum),clamp(K,0.0,1.0)); diffuseColor.rgb=mix(diffuseColor.rgb,uC3*(.45+.8*lum),clamp(T,0.0,1.0)); }'); };
    m.customProgramCacheKey=function(){ return 'wv'+kind; }; return m; }
  VL.weave=weave;
  var HERO={ joseph:{linen:[0xf0e0bc,1,0x9c3b26],mantle:[0xffffff,4,0xffffff],sash:0x8a3b24}, moses:{linen:[0xb89a70,1,0x6b3a2a],mantle:[0x7a3f2c,2,0x2c1a14,0xb58a4a],sash:0x3a2618}, joshua:{linen:[0xb8763a,1,0x6a2016],mantle:[0x8f2018,1,0xc99a3a],armor:[0x8a6a3a,5,0x8a6230,0x5a3a1c],sash:0x3a2214}, elijah:{linen:[0x8f7a5c,1,0x4a3826],mantle:[0x6a5038,6,0x3a2a1a],sash:0x2a1a10}, daniel:{linen:[0x2f5688,7,0xd6a53a,0xd6a53a],mantle:[0x6a2f4a,7,0xd6a53a,0xd6a53a],sash:0xc9973c} };
  if(SG&&SG.cl) HERO[CHAR_ID]=SG.cl;
  var IDLE=4, POT=null; function carryM(k){ if(!POT&&RW) RW.model('vase',function(p){ POT=p; }); var g=new THREE.Group(); if(k==='jar'){ if(!POT) return null; POT.forEach(function(p){ var a=p.mat.clone(); a.color.setHex(0xb87448); g.add(new THREE.Mesh(p.geo,a)); }); g.scale.setScalar(1.05); } else { var m=RW.worldMat({d:'bark',m:.5,color:0xd9b98a}); mesh(new THREE.CylinderGeometry(.20,.15,.17,16,1,true),m,0,.085,0,g); mesh(new THREE.CylinderGeometry(.15,.15,.02,14),m,0,.01,0,g); m.side=THREE.DoubleSide; for(var i=0;i<9;i++) mesh(new THREE.SphereGeometry(.052,8,6),lam([0xa8432f,0xc99a4a,0x6a7a3a][i%3]),Math.cos(i*2.4)*.10*(i%3?1:.4),.16+(i%2)*.03,Math.sin(i*2.4)*.10*(i%3?1:.4),g); } g.traverse(function(o){ if(o.isMesh) o.castShadow=true; }); return g; }
  function lowOf(e){ var g=e.geometry; if(!g.boundingBox) g.computeBoundingBox(); return g.boundingBox.min.y; }
  function build(f){
    var o=f.o, k=VL.kindOf(o,f), HR=f===player&&src.hero?HERO[CHAR_ID]:null, S=HR?src.hero:src[k]; if(!S) return false;
    var m=THREE.SkeletonUtils.clone(S), M={}, h=hash((o.name||'')+(o.tunic||0)), fem=/wom/.test(k), cov=o.nc?null:o.cover!=null?o.cover:(fem?0xd8c8a8:null), shade=.86+(h%29)/100;
    m.traverse(function(e){ if(!e.isMesh) return; var n=e.material.name, a=M[n]; if(!a){ a=M[n]=e.material.clone();
        if(n==='linen') a.color.copy(lin(o.tunic,1.25)); else if(n==='sash') a.color.copy(lin(o.sash||0x6b4a2a,1.1)); else if(n==='mantle') a.color.copy(lin(o.mantle||0x5a4636,1.25)); else if(n==='cover') a.color.copy(lin(cov||0xffffff,1.05));
        else if(n==='skin') a.color.setRGB(shade*1.12,shade*1.10,shade*1.08); else if(!HR&&/hair|beard/.test(n)&&k!=='old'&&k!=='womB') a.color.setScalar(1.1+(h%7)*.16);
        if(HR){ if(n==='skin') a.color.setScalar(1.06); var q=HR[n]; if(q&&q.length){ a.color.copy(lin(q[0],n==='linen'?1.2:1.15)); if(q[0]!==0xffffff) weave(a,q[1],q[2],q[3],lowOf(e)); else { a.color.setRGB(1,1,1); weave(a,q[1],q[2],q[3],lowOf(e)); } } else if(q) a.color.copy(lin(q,1.1)); }
        else if(n==='linen'||n==='mantle'||n==='cover'){ var pk=(h>>(n==='linen'?2:n==='mantle'?5:8))%9, kd=n==='linen'?[1,0,1,2,0,8,1,3,0][pk]:n==='mantle'?[2,1,2,6,3,1,2,8,1][pk]:[2,0,1,0,8,0,0,2,0][pk]; if(o.wv!=null) kd=n==='linen'?o.wv:0; if(kd) weave(a,kd,[0x6a2a1e,0x2a3f5a,0x4a3a22,0xd8c49a,0x5a3f5a,0x8a6a34][(h>>4)%6],[0xc99a4a,0xe0d0a8,0x9a3a24][(h>>7)%3],lowOf(e)); } }
      e.material=a; if(HR){ if(n==='hair'&&HR.cover) e.visible=false; e.userData.on=e.visible; if(/eye|brow/.test(n)) e.castShadow=false; return; }
      if(n==='cover') e.visible=cov!=null; else if(n==='cord') e.visible=cov!=null&&!fem; else if(n==='hair') e.visible=cov==null; else if(n==='beard') e.visible=!!o.beard; else if(n==='mantle') e.visible=o.mantle!=null;
      e.userData.on=e.visible; if(/eye|brow/.test(n)) e.castShadow=false; });
    var W=makeWalker(m); f.base.forEach(function(c){ c.visible=false; }); f.g.add(m);
    if(k==='boy') W.B.Head.scale.setScalar(1.16); else if(!HR) W.B.Spine1.scale.x=1+((h>>3)%9-4)*.008;
    if(RW&&f!==player&&!f.staffM&&!f.arms&&o.carry===undefined&&!o.id&&k!=='boy'&&(fem?h%5<2:h%7===0)) o.carry=fem&&h%5===0?'jar':'basket';
    f.real={W:W,m:m,k:k,h:h,hy:0,sp:0,ph:h%6,t:h%17,x:f.g.position.x,z:f.g.position.z}; return true;
  }
  VL.pose=function(W,a,t,talk){ var y=0, S=Math.sin;
    if(a==='sit'){ y=-.44; W.rot('LeftUpLeg',-1.5,0,-.10); W.rot('RightUpLeg',-1.42,0,.10); W.rot('LeftLeg',1.42); W.rot('RightLeg',1.36); W.rot('Spine',.10+S(t*.7)*.02); W.rot('LeftArm',-.35,0,-.72); W.rot('RightArm',-.35,0,.72); W.rot('LeftForeArm',-.35); W.rot('RightForeArm',talk?-.7+S(t*3)*.25:-.35); }
    else if(a==='talk'){ W.rot('RightArm',-.18+S(t*2.1)*.10,0,.60); W.rot('RightForeArm',-.75+S(t*2.9)*.28,.2,.15); W.rot('Head',S(t*2.2)*.05,S(t*.9)*.08); }
    else if(a==='work'){ W.rot('LeftArm',-.35,0,-.70); W.rot('RightArm',-.42+S(t*1.4)*.12,0,.70); W.rot('LeftForeArm',-.55); W.rot('RightForeArm',-.7+S(t*1.4+1)*.25); W.rot('Head',.12+S(t*.5)*.08,S(t*.37)*.35); }
    else if(a==='wave'){ W.rot('RightArm',-.5,0,-1.15); W.rot('RightForeArm',-.3,0,-.5+S(t*8)*.35); }
    else if(a==='cheer'){ var j=Math.abs(S(t*5)); y=j*.10; W.rot('RightArm',-.4,0,-1.5-S(t*9)*.2); W.rot('LeftArm',-.4,0,1.5+S(t*9)*.2); }
    else if(a==='clap'){ W.rot('RightArm',-.75,0,.62); W.rot('LeftArm',-.75,0,-.62); W.rot('RightForeArm',-.75,.55+S(t*11)*.18,0); W.rot('LeftForeArm',-.75,-.55-S(t*11)*.18,0); }
    else if(a==='dance'){ y=Math.abs(S(t*4))*.06; W.rot('Hips',0,S(t*2)*.5,0); W.rot('RightArm',-.6,0,-.9+S(t*4)*.3); W.rot('LeftArm',-.6,0,.9+S(t*4)*.3); W.rot('LeftUpLeg',-.35*Math.max(0,S(t*4))); W.rot('LeftLeg',.6*Math.max(0,S(t*4))); W.rot('RightUpLeg',-.35*Math.max(0,-S(t*4))); W.rot('RightLeg',.6*Math.max(0,-S(t*4))); }
    else if(a==='flee'){ W.rot('RightArm',-1.6,0,.1); W.rot('LeftArm',-1.6,0,-.1); }
    else if(a==='gaze'){ W.rot('Neck',-.16+S(t*.6)*.02); W.rot('Head',-.24+S(t*.5)*.03,S(t*.31)*.10); }
    else if(a==='lie'){ y=.12; }
    else if(a==='kneel'||a==='bow'){ var bw=a==='bow'?1:0; y=-.43; W.rot('LeftUpLeg',-.12-.75*bw); W.rot('RightUpLeg',-.12-.75*bw); W.rot('LeftLeg',1.62+.35*bw); W.rot('RightLeg',1.62+.35*bw); W.rot('LeftFoot',.9); W.rot('RightFoot',.9); if(bw){ y=-.62; W.rot('Spine',.80); W.rot('Spine1',.56); W.rot('LeftArm',-1.62,0,-.16); W.rot('RightArm',-1.62,0,.16); W.rot('LeftForeArm',-.30); W.rot('RightForeArm',-.30); W.rot('Neck',.1); W.rot('Head',.12); } else { W.rot('LeftArm',-.42,0,-.72); W.rot('RightArm',-.42,0,.72); W.rot('LeftForeArm',-1.15,-1.02); W.rot('RightForeArm',-1.15,1.02); W.rot('Head',.28+S(t*.8)*.04); W.rot('Neck',.12); } }
    else if(a==='grab'){ W.rot('RightArm',-1.02+S(t*5)*.05,0,.42); W.rot('LeftArm',-1.02+S(t*5+1)*.05,0,-.42); W.rot('RightForeArm',-.42,.25); W.rot('LeftForeArm',-.42,-.25); W.rot('Spine',.12); }
    else if(a==='held'){ W.rot('Spine',-.10+S(t*4.1)*.05,S(t*3.3)*.16,S(t*2.7)*.07); W.rot('RightArm',.42+S(t*5)*.10,0,.30); W.rot('LeftArm',.42+S(t*4.4)*.10,0,-.30); W.rot('RightForeArm',-.55); W.rot('LeftForeArm',-.55); W.rot('Head',-.06,S(t*3.6)*.32); }
    else if(a==='bound'){ W.rot('RightArm',-.20,0,.74); W.rot('LeftArm',-.20,0,-.74); W.rot('RightForeArm',-.86,1.02); W.rot('LeftForeArm',-.86,-1.02); W.rot('Head',.30); W.rot('Neck',.14); W.rot('Spine',.10); }
    else if(a==='drop'){ W.rot('Spine',-.18); W.rot('RightArm',-1.9+S(t*13)*.3,0,-.5); W.rot('LeftArm',-1.9+S(t*12+1)*.3,0,.5); W.rot('RightForeArm',-.5); W.rot('LeftForeArm',-.5); W.rot('LeftUpLeg',-.9); W.rot('LeftLeg',.9); W.rot('RightUpLeg',-.35); W.rot('RightLeg',.8); W.rot('Head',-.3); }
    else if(a==='slump'){ y=-.60; W.rot('LeftUpLeg',-.9); W.rot('RightUpLeg',-.9); W.rot('LeftLeg',1.98); W.rot('RightLeg',1.98); W.rot('LeftFoot',.9); W.rot('RightFoot',.9); W.rot('Spine',.34); W.rot('Spine1',.16+S(t*2.2)*.03); W.rot('LeftArm',-.45,0,-.62); W.rot('RightArm',-.45,0,.62); W.rot('LeftForeArm',-.3); W.rot('RightForeArm',-.3); W.rot('Head',.15); }
    else if(a==='up'){ W.rot('Spine',-.08); W.rot('Neck',-.28); W.rot('Head',-.42+S(t*.7)*.04); W.rot('RightArm',-.62,0,.56); W.rot('LeftArm',-.2,0,-.62); W.rot('RightForeArm',-.9,.2); }
    else if(a==='look'){ W.rot('Spine',.30); W.rot('Spine1',.16); W.rot('Neck',.20); W.rot('Head',.34+S(t*.8)*.05,S(t*.5)*.12); W.rot('RightArm',-.52,0,.58); W.rot('LeftArm',-.52,0,-.58); W.rot('RightForeArm',-.35); W.rot('LeftForeArm',-.35); }
    else if(a==='hug'){ W.rot('RightArm',-.98,0,.34); W.rot('LeftArm',-.80,0,-.38); W.rot('RightForeArm',-.05,1.15); W.rot('LeftForeArm',-.10,-1.15); W.rot('Spine',.12+S(t*2.4)*.02); W.rot('Neck',.12,.25); W.rot('Head',.16,.30); }
    else if(a==='cover'){ W.rot('Spine',.22); W.rot('Neck',.2); W.rot('Head',.30); W.rot('RightArm',-.92,0,.42); W.rot('LeftArm',-.92,0,-.42); W.rot('RightForeArm',-1.75,.62); W.rot('LeftForeArm',-1.75,-.62); }
    else if(a==='eat'){ var ea=.5+.5*S(t*1.5); y=-.62; W.rot('LeftUpLeg',-1.42,0,-.42); W.rot('RightUpLeg',-1.42,0,.42); W.rot('LeftLeg',2.1); W.rot('RightLeg',2.1); W.rot('Spine',.14); W.rot('LeftArm',-.45,0,-.62); W.rot('LeftForeArm',-.75,-.3); W.rot('RightArm',-.55-.35*ea,0,.60); W.rot('RightForeArm',-.7-1.15*ea,.45); W.rot('Head',.18); }
    else if(a==='sitg'){ y=-.62; W.rot('LeftUpLeg',-1.42,0,-.42); W.rot('RightUpLeg',-1.42,0,.42); W.rot('LeftLeg',2.1); W.rot('RightLeg',2.1); W.rot('Spine',.16+S(t*1.1)*.01); W.rot('LeftArm',-.45,0,-.60); W.rot('RightArm',-.45,0,.60); W.rot('LeftForeArm',-.6,-.4); W.rot('RightForeArm',-.6,.4); W.rot('Head',.14+S(t*.6)*.04,S(t*.4)*.12); }
    else if(a==='pour'){ W.rot('RightArm',-1.95,0,.30); W.rot('RightForeArm',-.55,.2); W.rot('LeftArm',-.45,0,-.62); W.rot('LeftForeArm',-.6); W.rot('Head',.24); }
    else if(a==='sling'){ W.rot('RightArm',-2.7+S(t*11)*.22,0,.10+Math.cos(t*11)*.30); W.rot('RightForeArm',-.35); W.rot('LeftArm',-1.2,0,-.35); W.rot('Spine',0,.22); W.rot('LeftUpLeg',-.32); W.rot('LeftLeg',.30); W.rot('RightUpLeg',.20); W.rot('RightLeg',.14); }
    else if(a==='throw'){ W.rot('RightArm',-1.35,0,-.10); W.rot('RightForeArm',-.05); W.rot('LeftArm',.35,0,-.5); W.rot('Spine',.22,-.35); W.rot('LeftUpLeg',-.55); W.rot('LeftLeg',.45); W.rot('RightUpLeg',.42); W.rot('RightLeg',.25); }
    else if(a==='trump'){ W.rot('RightArm',-1.22,0,.50); W.rot('RightForeArm',-1.05,.55); W.rot('LeftArm',-1.22,0,-.50); W.rot('LeftForeArm',-1.05,-.55); W.rot('Head',-.10); W.rot('Spine',-.06); }
    else if(a==='shade'){ W.rot('RightArm',-1.35,0,.62); W.rot('RightForeArm',-1.75,.35); W.rot('Head',S(t*.4)*.03,S(t*.7)*.12); }
    else if(a==='pushd'){ W.rot('RightArm',-1.40,0,.32); W.rot('LeftArm',-1.40,0,-.32); W.rot('RightForeArm',-.18); W.rot('LeftForeArm',-.18); W.rot('Spine',.30); W.rot('LeftUpLeg',-.55); W.rot('LeftLeg',.5); W.rot('RightUpLeg',.35); W.rot('RightLeg',.15); }
    else if(a==='point'){ W.rot('RightArm',-1.36+S(t*2)*.03,0,.22); W.rot('RightForeArm',-.10); W.rot('Head',S(t*2.2)*.05); }
    else if(a==='give'){ W.rot('RightArm',-.92,0,.38); W.rot('RightForeArm',-.42+S(t*1.7)*.05); W.rot('Head',.16); }
    else if(a==='pull'){ var pl=S(t*4.4); W.rot('Spine',.16-.14*pl); W.rot('RightArm',-.95+.32*pl,0,.42); W.rot('LeftArm',-.95-.32*pl,0,-.42); W.rot('RightForeArm',-.62-.3*pl,.2); W.rot('LeftForeArm',-.62+.3*pl,-.2); W.rot('LeftUpLeg',-.42); W.rot('LeftLeg',.42); W.rot('RightUpLeg',.22); W.rot('RightLeg',.18); W.rot('Head',.25); y=-.05; }
    else if(a==='raise'){ W.rot('RightArm',-2.45,0,.18); W.rot('RightForeArm',-.22); W.rot('LeftArm',-.35,0,-.62); W.rot('LeftForeArm',-.4); W.rot('Head',-.16); }
    else if(a==='pray'){ W.rot('RightArm',-1.75,0,-.25); W.rot('LeftArm',-1.75,0,.25); W.rot('RightForeArm',-.55); W.rot('LeftForeArm',-.55); W.rot('Neck',-.18); W.rot('Head',-.30); }
    return y; };
  function drive(f,dt){ var S=Math.sin;
    var r=f.real, W=r.W, p=f.g.position, d=Math.hypot(p.x-r.x,p.z-r.z), s=dt>0?d/dt:0, sc=f.g.scale.x; r.x=p.x; r.z=p.z; if(s>14) s=0;
    var want=gaitSp(s/sc); r.sp+=(want-r.sp)*Math.min(1,dt*7); r.t+=dt; if(s>.12) r.ph+=dt*gaitRate(s/sc);
    W.pose(r.ph,r.sp,r.t); var a=f.act||(f.talking?'talk':null), y=VL.pose(W,a,r.t,f.talking);
    /* 가만히 서 있을 때: 무게 옮기기, 손 모으기, 허리에 손, 수염 만지기 */
    if(!f.arms&&!a&&r.sp<.5&&!f.carryM){ var w1=1-r.sp*2, md=(r.h+Math.floor((r.t+r.h%9)/11))%6, wq=S(r.t*.42+r.h)*.05*w1; W.rot('Hips',0,0,wq); W.rot('Spine',.01,0,-wq*1.3); W.rot('LeftUpLeg',-.03-Math.max(0,wq)*2.2,0,-.05-wq); W.rot('LeftLeg',.05+Math.max(0,wq)*3.6); W.rot('RightUpLeg',-.03+Math.min(0,wq)*2.2,0,.05-wq); W.rot('RightLeg',.05-Math.min(0,wq)*3.6);
      r.im=r.im||0; if(md!==r.md){ r.md=md; r.im=0; } r.im=Math.min(1,r.im+dt*.9); var e1=r.im*r.im*(3-2*r.im)*w1;
      var ov=function(L){ var hs=L.map(function(a){ return W.B[a[0].replace('ForeArm','Hand')]; }), q0=L.map(function(a){ return W.B[a[0]].quaternion.clone(); }), h0=hs.map(function(b){ return b.quaternion.clone(); }); L.forEach(function(a){ W.rot(a[0],a[1],a[2],a[3]); }); L.forEach(function(a,i){ var b=W.B[a[0]], n=b.quaternion.clone(); b.quaternion.copy(q0[i]).slerp(n,e1); if(hs[i]!==b){ n.copy(hs[i].quaternion); hs[i].quaternion.copy(h0[i]).slerp(n,e1); } }); };
      if(md===1&&r.k!=='boy') ov([['LeftArm',-.18,0,-.70],['RightArm',-.18,0,.70],['LeftForeArm',-.75,-.72,0],['RightForeArm',-.80,.72,0]]);
      else if(md===3&&f.o.beard) ov([['RightArm',-.42,0,.66],['RightForeArm',-1.75+S(r.t*2.2)*.05,.40,0],['LeftArm',-.10,0,-.66],['LeftForeArm',-.9,-.75,0]]);
      else if(md===4) ov([['RightArm',.42,0,.22],['RightForeArm',-.35,1.15,.3]]); }
    if(f.g.userData.crown&&W.B.Head){ var cr=f.g.userData.crown; f.g.updateMatrixWorld(true); W.B.Head.getWorldPosition(cr.position); f.g.worldToLocal(cr.position); cr.position.y+=.185; cr.position.z+=.012; }
    if(f.o&&f.o.carry&&!f.carryM&&!f.arms){ f.carryM=carryM(f.o.carry); if(f.carryM) f.g.add(f.carryM); }
    if(f.carryM){ var up1=(!a||a==='talk')&&!f.cine; f.carryM.visible=up1; if(up1){ if(f.o.carry==='jar'){ W.rot('RightArm',-.25,0,-1.62); W.rot('RightForeArm',-.25,0,-1.30); W.rot('RightHand',0,0,-.5); r.m.updateMatrixWorld(true); W.B.Head.getWorldPosition(v); f.g.worldToLocal(v); f.carryM.position.set(v.x,v.y+.185,v.z+.01); f.carryM.rotation.z=S(r.ph)*.02*Math.min(1,r.sp); } else { W.rot('LeftArm',-.30,0,-.66); W.rot('RightArm',-.30,0,.66); W.rot('LeftForeArm',-1.05,-.42,0); W.rot('RightForeArm',-1.05,.42,0); r.m.updateMatrixWorld(true); W.B.LeftHandMiddle1.getWorldPosition(v); f.g.worldToLocal(v); var vy=v.y, vz=v.z; W.B.RightHandMiddle1.getWorldPosition(v); f.g.worldToLocal(v); f.carryM.position.set(0,(vy+v.y)/2-.07,(vz+v.z)/2+.05); } } }
    /* 가까이 오면 고개를 돌려 바라본다 */
    if(f!==player&&a!=='lie'&&a!=='dance'){ var lx=P.x-p.x, lz=P.z-p.z, ld=Math.hypot(lx,lz), wy=0; if(ld<6.5&&ld>.4){ wy=Math.atan2(lx,lz)-f.g.rotation.y; wy=Math.atan2(S(wy),Math.cos(wy)); if(Math.abs(wy)>1.75) wy=0; wy=Math.max(-1.05,Math.min(1.05,wy)); } r.hy+=(wy-r.hy)*Math.min(1,dt*3.2); if(Math.abs(r.hy)>.02){ W.rot('Spine2',0,r.hy*.15); W.rot('Neck',0,r.hy*.35); W.rot('Head',S(r.t*.9)*.03+(f.talking?S(r.t*2.4)*.05:0),r.hy*.55+S(r.t*.45)*.03,S(r.t*.6)*.03); } }
    r.m.rotation.x=f.tilt!=null?f.tilt:a==='lie'?-Math.PI/2:0; r.m.position.y=y;
    if(f.arms===2){ if(r.cl!==equip.cloth){ r.cl=equip.cloth; VL.dress(); } if(P.y>.02){ W.rot('LeftUpLeg',-.85); W.rot('LeftLeg',1.05); W.rot('RightUpLeg',.12); W.rot('RightLeg',.55); }
      if(sw){ W.rot('Spine1',.10,sw.type==='melee'?.30*Math.sin(f.armR.rotation.y):0); if(sw.type==='melee'){ W.rot('LeftUpLeg',-.42,0,-.06); W.rot('LeftLeg',.42); W.rot('RightUpLeg',.26,0,.08); W.rot('RightLeg',.22); } }
      if(!r.hold){ r.hg=new THREE.Group(); f.g.add(r.hg); for(var wk in WMESH) r.hg.add(WMESH[wk]); r.hold=makeHold(W,f.g); }
      if(lyreT>0){ W.rot('RightArm',f.armR.rotation.x*1.1,-f.armR.rotation.y,.5); W.rot('RightForeArm',-.35); W.rot('LeftArm',-.6,0,-.5); W.rot('LeftForeArm',-1.0); }
      else { var wm=WMESH[equip.weapon]; W.raise=Math.max(0,Math.min(1,(W.raise||0)+(a==='raise'?1:-1)*dt*1.8)); r.hg.visible=(!a||a==='talk'||a==='raise')&&!(SG&&SG.nostaff&&!inCombat&&!sw)&&!(CINE&&(CINE.pit()||(f===player&&CINE.bare()))); if(wm&&wm.visible&&r.hg.visible) r.hold(equip.weapon,wm,r.ph,r.sp,dt,sw,f.armR.rotation.x,f.armR.rotation.y); } }
    else if(f.arms){ W.rot('RightArm',f.armR.rotation.x*1.1-.2,0,.45); W.rot('RightForeArm',-.35); W.rot('LeftArm',-.35,0,-.5); W.rot('LeftForeArm',-.8); }
    if(f.staffM&&!f.arms){ if(!r.hold){ f.g.add(f.staffM); r.hold=makeHold(W,f.g); } f.staffM.visible=(!a||a==='talk')&&!(f.carryM&&f.carryM.visible); if(f.staffM.visible) r.hold('staff',f.staffM,r.ph,Math.min(1,r.sp),dt); }
    if(f.arms===1||(f.arms===2&&lyreT>0)){ r.m.updateMatrixWorld(true); [['RightHandMiddle1',f.armR],['LeftHandMiddle1',f.armL]].forEach(function(e,i){ W.B[e[0]].getWorldPosition(v); f.g.worldToLocal(v); q.set(0,-.55,0).applyEuler(e[1].rotation); e[1].position.set(v.x-q.x,v.y-q.y,v.z-q.z-.04); }); }
  }
  if(RW&&typeof PICKS!=='undefined') RW.model('pome',function(p){ PICKS.forEach(function(q){ if(q.kind!=='food'||!q.g||!q.g.core) return; var c=q.g.core; c.geometry=new THREE.BufferGeometry(); c.children.slice().forEach(function(x){ c.remove(x); }); p.forEach(function(e){ var m=new THREE.Mesh(e.geo,e.mat); m.scale.setScalar(2.4); m.position.y=-.1; c.add(m); }); }); });
  VL.list=function(){ return makeFigure.all; };
  VL.update=function(dt){
    tm+=dt; camera.getWorldDirection(dirV); if(VL.stroll) VL.stroll(dt); var L=makeFigure.all, near=[], made=false, i, f;
    adapt();
    for(i=0;i<L.length;i++){ f=L[i]; if((f===player&&IS_DAVID)||!f.g.parent||!f.g.visible) continue; var dx=f.g.position.x-camera.position.x, dz=f.g.position.z-camera.position.z, d=Math.hypot(dx,dz); f._d=d; if(d<(LOW?60:85)*(f.g.scale.x>1.4?1.6:1)) near.push(f); else { if(f.real) f.real.m.visible=false; else if(!f.hid){ f.hid=1; f.base.forEach(function(c){ c.visible=false; }); } } }
    near.sort(function(a,b){ return a._d-b._d; });
    for(i=0;i<near.length;i++){ f=near[i]; if(!f.real){ if(!made) made=build(f); if(!f.real) continue; }
      var r=f.real, bk=(f.g.position.x-camera.position.x)*dirV.x+(f.g.position.z-camera.position.z)*dirV.z, full=i<MAXN&&f._d<FAR*(f.g.scale.x>1.4?1.6:1); r.m.visible=bk>-3||f._d<5;
      if(r.sh!==full){ r.sh=full; r.m.traverse(function(e){ if(e.isMesh){ if(e.userData.cs==null) e.userData.cs=e.castShadow; e.castShadow=full&&e.userData.cs; if(/eye|brow/.test(e.material.name)) e.visible=full&&e.userData.on; } }); }
      if(!r.m.visible){ r.x=f.g.position.x; r.z=f.g.position.z; } else if(!r.go||f._d<20) { r.go=1; drive(f,dt); } else if(((i+(tm*30|0))%(full?2:4))===0) drive(f,dt*(full?2:4)); }
  };
  /* 주인공 옷: 장비한 옷에 따라 겉옷과 색을 바꾼다 */
  VL.dress=function(){ var r=player.real; if(!r||!src.hero||IS_DAVID) return; var c=equip.cloth; r.m.traverse(function(e){ if(!e.isMesh) return; var n=e.material.name; if(n==='mantle'&&CHAR_ID==='joseph') e.visible=e.userData.on=c==='coat'; if(n==='linen'&&!/linen|coat/.test(c)) e.material.color.copy(lin(ITEMS[c].color,1.2)); }); };
  /* 느린 기기에서는 화질을 스스로 한 단계씩 낮춘다 */
  var aT=0, aN=0, aS=0, aP=0, lvl=0;
  function adapt(){ if(window.__nr!=null) return; var n=performance.now(), d=n-aP; aP=n; if(d>400||uiOpen){ aT=aN=0; return; } aT+=d; aN++; if(aN<90) return; var a=aT/aN; aT=aN=0; if(a>36) aS++; else aS=0; if(aS>=2&&lvl<4){ aS=0; lvl++; VL.lvl=lvl;
      if(lvl===1) renderer.setPixelRatio(Math.min(renderer.getPixelRatio(),1.25)); if(lvl===2){ sun.shadow.mapSize.set(1024,1024); if(sun.shadow.map){ sun.shadow.map.dispose(); sun.shadow.map=null; } renderer.setPixelRatio(1); MAXN=6; FAR=20; } if(lvl===3){ renderer.setPixelRatio(.8); MAXN=4; if(RW) RW.near=.6; } if(lvl===4){ renderer.shadowMap.autoUpdate=false; renderer.shadowMap.needsUpdate=true; setInterval(function(){ renderer.shadowMap.needsUpdate=true; },400); }
      renderer.setSize(window.innerWidth,window.innerHeight); } }
  merchants.forEach(function(m){ m.act='work'; });
  /* 다른 주인공의 땅에도 길을 오가는 사람들을 둔다: 길을 따라 걷고, 가끔 멈춰 서고, 말을 걸면 대답한다 */
  if(!IS_DAVID&&RW&&RW.landH) (function(){
    var wr=seeded('walk-'+CHAR_ID), W2=[], N=isTouch?3:5; function Q(a,b){ return a+(b-a)*wr(); }
    var SAY={ hebron:['야곱 어른 댁 양 떼가 또 늘었다더군요.','저 언덕 너머 세겜까지 풀이 좋답니다.','채색옷을 입은 아이가 지나가면 다들 돌아본답니다.'], estate:['보디발 어른 댁은 이 근방에서 제일 큰 집이지요.','강가 밭에서 막 돌아오는 길이에요.','오늘은 시장에 무화과가 많이 나왔어요.'], midian:['우물가엔 목자들이 늘 북적이지요.','저 산은 하나님의 산이라고들 부릅니다.','이 광야에서는 물 있는 곳을 아는 게 재산이에요.'], redsea:['짐은 다 꾸렸는데, 어디로 가야 할지…','아이들이 밤새 구름 기둥을 바라봤어요.','발이 부르트도록 걸었지만 이제 종이 아니에요.'], shittim:['내일은 요단을 건넌다고 하네요.','사흘 먹을 양식을 준비하라는 명이 내려왔어요.','강물이 언덕까지 넘쳤던데, 어떻게 건널까요.'], jericho:['오늘도 말없이 성을 한 바퀴 돌았습니다.','성벽이 저렇게 높은데 나팔을 불라니요.','길갈에서 지고 온 돌을 보면 마음이 든든해져요.'], cherith:['비가 안 온 지 벌써 오래됐어요.','시냇물도 날마다 줄어드네요.','까마귀가 자꾸 저쪽으로 날아가더군요.'], carmel:['바알 선지자가 사백오십 명이나 모였답니다.','오늘 누가 참 하나님인지 알게 되겠지요.','삼 년 만에 비가 올까요?'], babylon:['저 푸른 성문은 언제 봐도 눈이 부시지요.','먼 나라에서 온 상인들이 늘었어요.','왕궁에 유다에서 온 지혜로운 이가 있다더군요.'] };
    var NM=[['나그네',0],['물 긷는 여인',1],['짐 진 일꾼',0],['장 보러 온 여인',1],['심부름하는 아이',2]], TN=[0x7a8fa6,0xa6694a,0x6f7f55,0xb89a5a,0x8b6f8f,0xc9b99a,0x9a8a6a], CV=[0xe6dcc6,0x5c3a2a,0x9a3d2f,0x54657a];
    function good(x,z,id){ return RW.landH(x,z,id)>-.25; }
    Object.keys(AREAS).forEach(function(id){ var A=AREAS[id], S2=SAY[id]||(A.saga&&A.saga.say); if(A.room||!S2) return; var PT=(A.paths||[]).filter(function(p){ return good(A.x+p[0],A.z+p[1],id)||good(A.x+p[2],A.z+p[3],id); }); if(!PT.length) return;
      for(var i=0;i<N;i++){ var nm=NM[i], pi=Math.floor(wr()*PT.length), t=Q(.15,.85), p=PT[pi], o={name:nm[0],lines:[S2[i%3],S2[(i+1)%3]],fixed:true,tunic:TN[Math.floor(wr()*7)],sash:0x5a3a22,hair:0x2a1c12,x:A.x+p[0]+(p[2]-p[0])*t,z:A.z+p[1]+(p[3]-p[1])*t}; if(!good(o.x,o.z,id)) continue;
        if(nm[1]===1){ o.cover=CV[Math.floor(wr()*4)]; if(i===1) o.carry='jar'; } else if(nm[1]===2){ o.scale=.7; } else { o.beard=true; if(i===2) o.carry='basket'; else o.staff=true; if(wr()<.6) o.cover=CV[Math.floor(wr()*4)]; }
        var r=addNpc(o); W2.push({r:r,A:A,id:id,PT:PT,p:pi,way:[],wait:Q(0,3),v:nm[1]===2?1.5:Q(1.05,1.35),side:Q(.5,1.1)*(wr()<.5?-1:1),stuck:0}); } });
    function plan(w){ var q=Math.random()<.5?w.p:Math.floor(Math.random()*w.PT.length), a=w.PT[w.p], b=w.PT[q], way=[]; if(q!==w.p){ var best=1e9,E1,E2; [[a[0],a[1]],[a[2],a[3]]].forEach(function(e){ [[b[0],b[1]],[b[2],b[3]]].forEach(function(g){ var d=Math.hypot(e[0]-g[0],e[1]-g[1]); if(d<best){ best=d; E1=e; E2=g; } }); }); if(best>9) return; way.push(E1,E2); }
      var t=.08+Math.random()*.84, dx=b[2]-b[0], dz=b[3]-b[1], L=Math.hypot(dx,dz)||1; way.push([b[0]+dx*t-dz/L*w.side,b[1]+dz*t+dx/L*w.side]); way=way.map(function(e){ return [w.A.x+e[0],w.A.z+e[1]]; }); if(way.every(function(e){ return good(e[0],e[1],w.id); })){ w.way=way; w.p=q; } }
    VL.walkers=W2; VL.stroll=function(dt){ for(var i=0;i<W2.length;i++){ var w=W2[i], r=w.r, pd=Math.hypot(P.x-r.x,P.z-r.z); if(pd>70||r.talking||uiOpen) continue; if(pd<1.25){ if(P.speed>.5||pd<.9){ var fx=Math.sin(P.face), fz=Math.cos(P.face), sd=(r.x-P.x)*fz-(r.z-P.z)*fx>0?1:-1, q0={x:r.x+fz*sd*1.7*dt,z:r.z-fx*sd*1.7*dt,y:0,b:0}; RSELF=r; resolve(q0); RSELF=null; r.x=q0.x; r.z=q0.z; } continue; } /* 주인공이 걸어오면 옆으로 비켜선다 */
        if(w.wait>0){ w.wait-=dt; continue; } if(!w.way.length){ plan(w); if(!w.way.length) w.wait=.5; continue; }
        var g=w.way[0], dx=g[0]-r.x, dz=g[1]-r.z, d=Math.hypot(dx,dz); if(d<.35){ w.way.shift(); if(!w.way.length) w.wait=2+Math.random()*7; continue; }
        var s=Math.min(w.v*dt,d), q={x:r.x+dx/d*s,z:r.z+dz/d*s,y:0,b:0}; for(var j=0;j<npcs.length;j++){ var e=npcs[j], ex=q.x-e.x, ez=q.z-e.z, ed=ex*ex+ez*ez; if(e!==r&&e.g.visible&&ed<.72&&ed>1e-6){ ed=Math.sqrt(ed); var ps=(.85-ed)*.35; q.x+=(ex/ed+ez/ed*.7)*ps; q.z+=(ez/ed-ex/ed*.7)*ps; } } RSELF=r; resolve(q); RSELF=null; var m=Math.hypot(q.x-r.x,q.z-r.z); w.stuck=m<s*.4?w.stuck+dt:0; if(w.stuck>1.2){ w.way=[]; w.stuck=0; w.wait=1; } r.x=q.x; r.z=q.z; r.home=r.face=turnTo(r.face,Math.atan2(dx,dz),Math.min(1,dt*6)); r.g.position.set(r.x,groundY(r.x,r.z),r.z); r.g.rotation.y=r.face; } };
  })();
  /* 다윗이 아닌 주인공도 사람 비율 모델로 */
  if(!IS_DAVID){ var lk={name:CH.n}; for(var kk in CH.look) lk[kk]=CH.look[kk]; player.o=lk; player.arms=2; player.g.children.forEach(function(c){ if(c.isMesh&&c.geometry.type==='BoxGeometry'&&c!==headJar) c.visible=false; }); }
})();
if(DEVMODE&&window.__dev){ window.__dev.walkers=function(){ return VL.walkers||[]; }; window.__dev.figs=function(){ return makeFigure.all||[]; }; window.__dev.W=function(){ return {RW:RW,boxes:boxes,circles:circles,P:P,npcs:npcs,inv:inv,qs:qs}; };
  window.__dev.census=function(){ var C={}; scene.traverse(function(o){ if(!o.isMesh) return; for(var q=o;q;q=q.parent) if(!q.visible) return; var g=o.geometry, n=(g.index?g.index.count:g.attributes.position.count)/3*(o.isInstancedMesh?o.count:1), k=(o.isSkinnedMesh?'skin ':o.isInstancedMesh?'inst ':'mesh ')+g.type+'|'+(o.material.name||o.material.type), c=C[k]=C[k]||[0,0,0]; c[0]++; c[1]+=n|0; if(o.castShadow) c[2]++; }); return Object.keys(C).map(function(k){ return [k].concat(C[k]); }).sort(function(a,b){ return b[1]/600+b[1+0]*0-a[1]/600+(b[1+0]*0)+(C[b[0]][0]-C[a[0]][0]); }).slice(0,28); }; window.__dev.info=function(){ var r=renderer.info.render; return [r.calls,r.triangles,renderer.info.memory.textures,renderer.getPixelRatio()]; }; window.__dev.near=function(n,r,h){ var f=makeFigure.all.filter(function(f){ return (f.o.name||'').indexOf(n)>=0; })[0], a=f.g.rotation.y+.4, x=f.g.position.x, z=f.g.position.z; r=r||2.4; devCam=[x+Math.sin(a)*r,h||1.5,z+Math.cos(a)*r,x,1.1,z]; }; }
