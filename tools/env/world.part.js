/* ---------- 실사 환경: 사진 재질, 하늘, 지형, 집, 식생 (Poly Haven, CC0) ---------- */
var RW=null;
function groundY(x,z){ var pt=CINE?CINE.pitY(x,z):null; if(pt!=null) return pt; pt=!RW?0:!inside?RW.h(x,z):RW.lands&&AREAS[where]&&!AREAS[where].room?RW.landH(x,z,where):0; return CINE&&CINE.floor!=null?Math.max(CINE.floor,pt):pt; }
function supportY(p){
  var y=groundY(p.x,p.z), feet=(p.b||0)+p.y+0.45; if(y<-3) return y;
  for(var i=0;i<boxes.length;i++){ var b=boxes[i], t=b.top!=null?b.top:b.h; if(t<=feet&&t>y&&p.x>b.x0-0.12&&p.x<b.x1+0.12&&p.z>b.z0-0.12&&p.z<b.z1+0.12) y=t; }
  return y;
}
(function(){
  var WA=window.WORLD_ASSETS; if(!WA||!THREE.GLTFLoader||/[?&]oldenv/.test(location.search)) return;
  var LOW=isTouch, V=IS_DAVID, WR=122, rs=seeded('realworld'), TIME={value:0};
  function R(a,b){ return a+(b-a)*rs(); }
  function ss(a,b,x){ x=Math.max(0,Math.min(1,(x-a)/(b-a))); return x*x*(3-2*x); }
  renderer.domElement.style.filter='contrast(1.05) saturate(1.06)';

  /* --- 재질 --- */
  var TX={};
  function tex(n){ if(TX[n]) return TX[n]; var t=TX[n]=new THREE.Texture(), im=new Image(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=LOW?2:8; im.onload=function(){ t.image=im; t.needsUpdate=true; }; im.src='data:image/webp;base64,'+WA.tex[n]; return t; }
  Object.keys(WA.tex).forEach(tex);
  var NOISE=(function(){ var n=128, g=[], d=new Uint8Array(n*n*4), i,j,k; [8,16,32,64].forEach(function(f){ var a=[]; for(i=0;i<f*f;i++) a.push(rs()); g.push([f,a]); });
    for(j=0;j<n;j++) for(i=0;i<n;i++){ var ch=[0,0]; for(k=0;k<4;k++){ var f=g[k][0], a=g[k][1], x=i/n*f, y=j/n*f, x0=Math.floor(x), y0=Math.floor(y), u=x-x0, v=y-y0; u=u*u*(3-2*u); v=v*v*(3-2*v);
        function q(p,r){ return a[(r%f)*f+(p%f)]; } var val=(q(x0,y0)*(1-u)+q(x0+1,y0)*u)*(1-v)+(q(x0,y0+1)*(1-u)+q(x0+1,y0+1)*u)*v; ch[0]+=val*[.5,.26,.15,.09][k]; ch[1]+=val*[.1,.2,.3,.4][k]; }
      var o=(j*n+i)*4; d[o]=ch[0]*255; d[o+1]=ch[1]*255; d[o+3]=255; }
    var t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.magFilter=THREE.LinearFilter; t.minFilter=THREE.LinearMipmapLinearFilter; t.generateMipmaps=true; t.needsUpdate=true; return t; })();
  var VHEAD='#include <common>\nvarying vec3 vWP;\nvarying vec3 vWN;', VTAIL='#include <project_vertex>\n{ vec4 w0=vec4(transformed,1.0); vec3 n0=objectNormal;\n#ifdef USE_INSTANCING\n w0=instanceMatrix*w0; n0=mat3(instanceMatrix)*n0;\n#endif\n vWP=(modelMatrix*w0).xyz; vWN=normalize(mat3(modelMatrix)*n0); }';
  var LIN='vec3 toLin(vec3 c){ return c*(c*(c*0.305306+0.682171)+0.012523); }\nvarying vec3 vWP;\nvarying vec3 vWN;\nuniform sampler2D uNoise;\n';
  /* 모양과 상관없이 실제 크기로 붙는 재질 (o: d 재질, m 한 장의 크기, color, base 아래쪽 흙때, ns 요철) */
  var WM={};
  /* 쇠붙이(금·놋·은): 하늘과 땅이 비치는 작은 그림을 비춰 진짜 금속처럼 보이게 한다. 밤에는 덜 비친다 */
  var GENV=null, GML=[], GK=1; function genv(){ if(GENV) return GENV; var c=document.createElement('canvas'); c.width=256; c.height=128; var g=c.getContext('2d'), a=g.createLinearGradient(0,0,0,128), i; [[0,'#8fa6bd'],[.3,'#dfe6ea'],[.46,'#fff3dc'],[.5,'#a88a62'],[.56,'#7a6244'],[.8,'#96794f'],[1,'#6a5236']].forEach(function(q){ a.addColorStop(q[0],q[1]); }); g.fillStyle=a; g.fillRect(0,0,256,128); [[40,22,26,'#ffffff'],[150,34,16,'#fff6e0'],[215,18,20,'#ffffff']].forEach(function(q){ var r=g.createRadialGradient(q[0],q[1],1,q[0],q[1],q[2]); r.addColorStop(0,q[3]); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,256,128); }); for(i=0;i<14;i++){ g.fillStyle=i%2?'rgba(40,30,20,.5)':'rgba(90,76,54,.5)'; g.fillRect(i*19,52+i%3*4,7+i%4*3,18-i%3*4); }
    var t=new THREE.CanvasTexture(c); t.mapping=THREE.EquirectangularReflectionMapping; t.encoding=THREE.sRGBEncoding; var P=new THREE.PMREMGenerator(renderer), rt=renderer.getRenderTarget(); GENV=P.fromEquirectangular(t).texture; renderer.setRenderTarget(rt); P.dispose(); t.dispose(); return GENV; }
  function goldLight(k){ k=.22+.78*k; if(Math.abs(k-GK)<.01) return; GK=k; GML.forEach(function(m){ m.envMapIntensity=k; }); }
  function worldMat(o){
    var key=[o.d,o.m,o.color,o.base,o.ns,o.soft].join('|'); if(WM[key]) return WM[key];
    var m=WM[key]=new THREE.MeshStandardMaterial({color:o.color!=null?o.color:0xffffff,roughness:o.rough||0.93,metalness:0,side:o.side||THREE.FrontSide}), nor=!LOW&&WA.tex[o.d+'_n'];
    m.onBeforeCompile=function(s){
      s.uniforms.uD={value:tex(o.d+'_d')}; if(nor) s.uniforms.uN={value:tex(o.d+'_n')}; s.uniforms.uNoise={value:NOISE}; var pl=o.d==='plaster'; if(o.base) s.uniforms.uE={value:tex(pl?'wall_d':'plaster_d')};
      s.vertexShader=s.vertexShader.replace('#include <common>',VHEAD+(o.base?'\nattribute float aTop; varying float vTop;':'')).replace('#include <project_vertex>',VTAIL+(o.base?'\n vTop=aTop;':''));
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+LIN+(o.base?'uniform sampler2D uE;\nvarying float vTop;\n':'')+'uniform sampler2D uD;\n'+(nor?'uniform sampler2D uN;':''))
        .replace('#include <map_fragment>','vec3 aN=abs(vWN); int ax=(aN.y>0.65)?1:((aN.x>aN.z)?0:2);\n vec2 wuv=((ax==1)?vWP.xz:((ax==0)?vWP.zy:vWP.xy))/'+o.m.toFixed(3)+';\n vec2 gx=dFdx((ax==1)?vWP.xz:((ax==0)?vWP.zy:vWP.xy)); \n vec3 tc=toLin(texture2D(uD,wuv).rgb);\n float mac=texture2D(uNoise,(vWP.xz+vWP.yy*1.3)/23.0).r; '+(o.soft?'tc=mix(tc,vec3(.30,.235,.16),'+o.soft.toFixed(2)+'*(1.0-smoothstep(.02,.22,dot(tc,vec3(.33)))));':'')+' tc*=0.82+0.36*mac; float bmpK=1.0;\n'
          /* 생활감: 군데군데 벗겨지거나 덧바른 흙칠, 지붕 끝에서 흘러내린 빗물 자국, 아래쪽에 튄 흙 */
          +(o.base?' float hu=(ax==0)?vWP.z:vWP.x; vec2 sq=vec2(hu+vWP.y*.07,vWP.y); float pn=texture2D(uNoise,sq/9.0+(ax==0?.31:0.0)).r*.72+texture2D(uNoise,sq/2.3).g*.28; float ph=pn+(texture2D(uNoise,sq/.55).g-.5)*.10;\n'
            +(pl?' float pk=smoothstep(.604,.622,ph-.05*smoothstep(1.2,0.0,vWP.y));\n vec3 tE=toLin(texture2D(uE,wuv*1.25).rgb)*.86;\n'
                :' float pk=smoothstep(.600,.622,ph);\n vec3 tE=toLin(texture2D(uE,wuv*.9).rgb)*vec3(.98,.90,.76);\n')
            +' if(ax!=1){ float ed=smoothstep(.570,.606,ph)*(1.0-pk); tc=mix(tc*(1.0-.30*ed),tE,pk*.93); bmpK=1.0-pk*'+(pl?'0.0':'.65')+'; }\n'
            +' if(ax!=1&&vTop>.05){ float dn=vTop-vWP.y, st=texture2D(uNoise,vec2(hu/1.7,vWP.y/31.0)).g*.55+texture2D(uNoise,vec2(hu/.62,vWP.y/19.0)).g*.45, ln=.5+2.1*texture2D(uNoise,vec2(hu/3.1,.37)).g; float wk=smoothstep(.47,.66,st)*(1.0-smoothstep(ln*.35,ln*1.45,dn)); tc*=mix(vec3(1.0),vec3(.56,.50,.44),wk*.85); float cap=1.0-smoothstep(.0,.16,dn+(st-.5)*.3); tc*=1.0-.26*cap; }\n'
            +' float gn=texture2D(uNoise,vec2(hu,vWP.y)/5.0).g-.5, g2=texture2D(uNoise,vec2(hu,vWP.y)/1.1).g-.5, gr=smoothstep(0.0,0.95,vWP.y+gn*1.1+g2*.35); tc*=mix(vec3(0.50,0.41,0.32),vec3(1.0),gr);\n':'')+' diffuseColor.rgb*=tc;')
        .replace('#include <normal_fragment_maps>',nor?'{ vec3 nt=texture2D(uN,wuv).xyz*2.0-1.0; nt.xy*='+(o.ns||1).toFixed(2)+'*bmpK; vec3 T=(ax==0)?vec3(0,0,1):vec3(1,0,0), B=(ax==1)?vec3(0,0,1):vec3(0,1,0); vec3 wn=normalize(T*nt.x+B*nt.y+vWN*max(nt.z,0.2)); normal=normalize((viewMatrix*vec4(wn,0.0)).xyz); }':'');
    };
    m.wear=!!o.base; m.customProgramCacheKey=function(){ return 'wm'+o.m+(o.base?(o.d==='plaster'?2:1):0)+(o.soft||0)+(o.ns||1)+(nor?1:0); };
    return m;
  }
  /* 땅: 마른 흙·길·풀·돌길·바위를 자연스럽게 섞음 */
  function groundMat(splat,grassK,off,hole){
    var m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.97,metalness:0});
    m.onBeforeCompile=function(s){
      var U=s.uniforms; U.uNoise={value:NOISE}; ['dry','dirt','grass','cliff'].concat(splat?['cobble']:[]).forEach(function(k){ U['d_'+k]={value:tex(k+'_d')}; if(!LOW) U['n_'+k]={value:tex(k+'_n')}; }); if(splat){ U.uSplat={value:splat}; U.uOff={value:off||new THREE.Vector2()}; }
      s.vertexShader=s.vertexShader.replace('#include <common>',VHEAD).replace('#include <project_vertex>',VTAIL);
      var N=!LOW, L=['dry','dirt','grass','cliff'].concat(splat?['cobble']:[]);
      s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+LIN+(splat?'uniform sampler2D uSplat;\nuniform vec2 uOff;\n':'')+L.map(function(k){ return 'uniform sampler2D d_'+k+';\n'+(N?'uniform sampler2D n_'+k+';\n':''); }).join(''))
       .replace('#include <map_fragment>',[
        'vec2 gp=vWP.xz; '+(hole?'if(distance(gp,vec2('+hole.map(function(v){ return v.toFixed(2); }).slice(0,2).join(',')+'))<'+hole[2].toFixed(2)+') discard; ':'')+'vec2 na=texture2D(uNoise,gp/71.0).rg, nb=texture2D(uNoise,gp/13.0).rg; float nz=na.r*0.6+nb.r*0.4, sl=1.0-vWN.y;',
        splat?'vec4 sp=texture2D(uSplat,(gp-uOff)/300.0+0.5);':'vec4 sp=vec4(0.0,'+(grassK||0).toFixed(2)+',0.0,1.0);',
        'float wg=smoothstep(0.36,0.62,sp.g+(nz-0.5)*1.5), wp=smoothstep(0.32,0.68,sp.r+(nb.g-0.5)*0.7), wc=smoothstep(0.42,0.58,sp.b+(nb.g-0.5)*0.55), wr=smoothstep(0.10,0.24,sl+(nb.r-0.5)*0.12);',
        'wg*=1.0-wp;',
        'vec3 cDry=mix(toLin(texture2D(d_dry,gp/3.6).rgb),toLin(texture2D(d_dry,gp.yx/11.0).rgb),0.45)*vec3(1.04,1.0,0.9);',
        'vec3 cG=mix(toLin(texture2D(d_grass,gp/3.1).rgb),toLin(texture2D(d_grass,gp.yx/9.0).rgb),0.4)*vec3(1.0,0.97,0.78);',
        'vec3 cP=mix(toLin(texture2D(d_dirt,gp/2.6).rgb),toLin(texture2D(d_dirt,gp.yx/8.3).rgb),0.4)*vec3(1.12,1.06,0.96);',
        'vec3 aw=abs(vWN); vec2 ruv=((aw.x>aw.z)?vWP.zy:vWP.xy)/5.0; vec3 cR=mix(toLin(texture2D(d_cliff,ruv).rgb),toLin(texture2D(d_cliff,ruv.yx*0.31+0.37).rgb),0.25+0.6*smoothstep(0.35,0.65,na.g)); cR=mix(cR,toLin(texture2D(d_cliff,gp/17.0).rgb),0.7*smoothstep(0.55,0.85,vWN.y)); cR*=0.62+0.6*texture2D(uNoise,vec2(vWP.x+vWP.z,vWP.y*3.0)/90.0).r;',
        'vec3 gc=mix(cDry,cG,wg); gc=mix(gc,cP,wp); gc=mix(gc,cR*vec3(0.78,0.67,0.53),wr);',
        splat?'vec3 cC=toLin(texture2D(d_cobble,gp/2.7).rgb)*vec3(1.1,1.03,0.9); gc=mix(gc,cC,wc);':'',
        'gc*=0.74+0.52*nz; diffuseColor.rgb*=gc;'].join('\n'))
       .replace('#include <normal_fragment_maps>',N?['{ vec3 nt=texture2D(n_dry,gp/3.6).xyz; nt=mix(nt,texture2D(n_grass,gp/3.1).xyz,wg); nt=mix(nt,texture2D(n_dirt,gp/2.6).xyz,wp); nt=mix(nt,texture2D(n_cliff,ruv).xyz,wr);',splat?'nt=mix(nt,texture2D(n_cobble,gp/2.7).xyz,wc);':'','nt=nt*2.0-1.0; vec3 wn=normalize(vWN*max(nt.z,0.2)+vec3(nt.x,0.0,nt.y)); normal=normalize((viewMatrix*vec4(wn,0.0)).xyz); }'].join('\n'):'');
    };
    m.customProgramCacheKey=function(){ return 'gm'+(splat?1:0)+(grassK||0); };
    return m;
  }

  /* --- 하늘과 빛 --- */
  CLOUD_MAT.visible=false; camera.far=900; camera.updateProjectionMatrix();
  var skyT=new THREE.Texture(), skyI=new Image(); skyT.minFilter=skyT.magFilter=THREE.LinearFilter; skyT.generateMipmaps=false; skyT.wrapS=THREE.RepeatWrapping; skyI.onload=function(){ skyT.image=skyI; skyT.needsUpdate=true; }; skyI.src='data:image/webp;base64,'+WA.sky;
  var SU={map:{value:skyT},rot:{value:0},k:{value:1},fogc:{value:new THREE.Color()},tint:{value:new THREE.Color(1,1,1)}};
  var dome2=new THREE.Mesh(new THREE.SphereGeometry(372,32,20),new THREE.ShaderMaterial({uniforms:SU,side:THREE.BackSide,depthWrite:false,transparent:true,fog:false,toneMapped:false,
    vertexShader:'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader:'uniform sampler2D map; uniform float rot,k; uniform vec3 fogc,tint; varying vec3 vP;\nvoid main(){ vec3 d=normalize(vP); float u=(atan(d.z,d.x)-rot)/6.2831853+0.5, v=acos(clamp(d.y,-1.0,1.0))/3.14159265/0.53; vec3 c=texture2D(map,vec2(fract(u),1.0-min(v,0.86))).rgb; c=pow(c,vec3(2.2))*tint; c=mix(fogc,c,smoothstep(0.13,0.34,d.y)); gl_FragColor=LinearTosRGB(vec4(c,k)); }'}));
  dome2.renderOrder=-9; dome2.frustumCulled=false; skyG.add(dome2);
  sun.shadow.normalBias=0.035; sun.shadow.bias=-0.0004; sun.shadow.camera.far=190;
  var fogCol=new THREE.Color(0xb9cbd9), fogDusk=new THREE.Color(0xe0a67e), _at=applyTime;
  applyTime=function(){
    _at(); var h=hour, k=(h>=7&&h<=17)?1:(h<5||h>19.5)?0:(h<7)?(h-5)/2:1-(h-17)/2.5; k=k*k*(3-2*k); var w=4*k*(1-k), lo=ss(3.2,0,Math.min(Math.abs(h-6.6),Math.abs(h-17.4)));
    SU.k.value=k; SU.rot.value=Math.atan2(SUN_OFF.z,SUN_OFF.x)-0.595;
    if(!inside||(AREAS[where]&&!AREAS[where].room)){ scene.fog.color.lerp(fogCol,k*0.85).lerp(fogDusk,w*0.35); scene.fog.near=V?45:50; scene.fog.far=V?430:340; }
    SU.fogc.value.copy(scene.fog.color); SU.tint.value.setRGB(1,1-0.16*lo-0.2*w,1-0.34*lo-0.35*w);
    hemi.color.setRGB(0.30+0.40*k,0.38+0.44*k,0.62+0.38*k); hemi.groundColor.setRGB(0.16+0.40*k,0.14+0.33*k,0.12+0.24*k); hemi.intensity=0.40+0.30*k; if(SG&&AREAS[where]&&AREAS[where].room&&AREAS[where].like==='hall'){ hemi.intensity=1.25; hemi.color.setRGB(1,.9,.74); hemi.groundColor.setRGB(.62,.48,.34); }
    sun.color.setRGB(0.55+0.45*k,0.66+0.28*k-0.16*lo*k,1.0-0.2*k-0.34*lo*k); sun.intensity=0.32+1.42*k;
    goldLight(inside&&AREAS[where]&&AREAS[where].room?.72:k); var hide=k>0.75; sunDisc.visible=!hide; sunGlow.visible=!hide;
  };

  /* --- 다른 이야기 지역까지: 돌·나무·땅 재질 한꺼번에 바꾸기 --- */
  function tintOf(c,amt){ var m=Math.max(c.r,c.g,c.b)||1, t=new THREE.Color(1,1,1).lerp(new THREE.Color(c.r/m,c.g/m,c.b/m),amt); return t.getHex(); }
  var WOODS={}; [0x6b4a2a,0x7a5a38,0x8a6a44,0x5b3d22,0x4a3320,0x7a5632,0x6e5538,0x8a6b45].forEach(function(c){ WOODS[c]=1; });
  var dyn=[player.g,camera,skyG].concat(npcs.map(function(n){ return n.g; }),sheep.map(function(n){ return n.g; }),enemies.map(function(n){ return n.g; }),merchants.map(function(n){ return n.g; })), gmN=groundMat(null,0.12), gmG=groundMat(null,0.62);
  function smooth(g){ var p=g.attributes.position, m={}, i, k, n=new Float32Array(p.count*3), a=new THREE.Vector3(), b=new THREE.Vector3(), c=new THREE.Vector3();
    for(i=0;i<p.count;i+=3){ a.fromBufferAttribute(p,i); b.fromBufferAttribute(p,i+1); c.fromBufferAttribute(p,i+2); b.sub(a); c.sub(a); b.cross(c); for(var j=0;j<3;j++){ k=[p.getX(i+j).toFixed(3),p.getY(i+j).toFixed(3),p.getZ(i+j).toFixed(3)].join(); (m[k]=m[k]||new THREE.Vector3()).add(b); } }
    for(i=0;i<p.count;i++){ k=[p.getX(i).toFixed(3),p.getY(i).toFixed(3),p.getZ(i).toFixed(3)].join(); a.copy(m[k]).normalize(); n[i*3]=a.x; n[i*3+1]=a.y; n[i*3+2]=a.z; } g.setAttribute('normal',new THREE.BufferAttribute(n,3)); }
  (function walk(o){
    if(dyn.indexOf(o)>=0) return;
    if(o.isMesh&&o.material&&!o.isInstancedMesh){ var m=o.material, im=m.map&&m.map.image, wp;
      if(im&&im===TEX.stone.image){ o.material=worldMat({d:'wall',m:2.6,color:tintOf(m.color,0.45),base:1}); }
      else if(im&&(im===TEX.sand.image||im===TEX.grass.image)){ if(!m.transparent){ o.material=im===TEX.grass.image?gmG:gmN; } }
      else if(im&&im===TEX.cobble.image) o.material=worldMat({d:'cobble',m:2.7,color:tintOf(m.color,0.3)});
      else if(!im&&(m.isMeshLambertMaterial||m.isMeshStandardMaterial)&&!m.transparent&&WOODS[m.color.getHex()]&&m.emissive.getHex()===0) o.material=worldMat({d:'plank',m:1.5,color:tintOf(m.color,0.75)});
      else if(m.vertexColors&&m.flatShading&&o.scale.x>5){ smooth(o.geometry); o.material=gmN; if(V&&Math.hypot(o.position.x,o.position.z)<330&&Math.hypot(o.position.x-VAL.x,o.position.z-VAL.z)>80) o.visible=false; }
    }
    for(var i=0;i<o.children.length;i++) walk(o.children[i]);
  })(scene);

  /* --- 모델 심기 --- */
  var MOD={}, WAIT=[], left=0;
  function model(k,fn){ if(MOD[k]) fn(MOD[k]); else WAIT.push([k,fn]); }
  Object.keys(WA.glb).forEach(function(k){ var bs=atob(WA.glb[k]), u=new Uint8Array(bs.length); for(var i=0;i<bs.length;i++) u[i]=bs.charCodeAt(i); left++;
    new THREE.GLTFLoader().parse(u.buffer,'',function(g){ g.scene.updateMatrixWorld(true); var parts=[]; g.scene.traverse(function(o){ if(o.isMesh){ var ge=o.geometry.clone(); ge.applyMatrix4(o.matrixWorld); parts.push({geo:ge,mat:o.material}); } }); MOD[k]=parts; left--; WAIT=WAIT.filter(function(w){ if(w[0]!==k) return true; w[1](parts); return false; }); },function(e){ left--; console.warn('model',k,e); }); });
  WA.glb=null;
  var LEAF={};
  function leafMat(map,color,wind,glow){ var m=new THREE.MeshLambertMaterial({map:map,color:color,alphaTest:0.42,side:THREE.DoubleSide,emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow||0.05});
    m.onBeforeCompile=function(s){ s.uniforms.uT=TIME; s.fragmentShader=s.fragmentShader.replace(/\(\s*gl_FrontFacing\s*\)/g,'( true )');
      s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vec3 ip=vec3(0.0);\n#ifdef USE_INSTANCING\n ip=instanceMatrix[3].xyz;\n#endif\n float wv=sin(uT*1.7+ip.x*0.35+ip.z*0.27+position.x*0.8)+0.5*sin(uT*3.9+ip.z+position.z*1.7); transformed.xz+=wv*'+wind.toFixed(4)+'*max(position.y,0.0);');
      /* 나무 잎은 카메라에 아주 가까우면 비켜 준다: 나무 밑에서 찍는 장면이나 지나갈 때 얼굴을 가리지 않게 */
      if(wind<.0045){ s.vertexShader='varying float vFd;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n vFd=-mvPosition.z;');
        s.fragmentShader='varying float vFd;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\n if(vFd<3.8&&fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584))))>smoothstep(2.4,3.8,vFd)) discard;'); } };
    m.customProgramCacheKey=function(){ return 'lf'+wind; }; return m; }
  function depthMat(map){ return new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:map,alphaTest:0.42}); }
  var tmpO=new THREE.Object3D(), tmpC=new THREE.Color();
  /* list: {x,y,z,s,ry,rx,rz,c} — 24m 칸으로 나눠 보이는 곳만 그림 */
  var CELLS=[];
  function plant(parts,list,o){ o=o||{}; if(RW.keep&&!o.into) list=list.filter(function(q){ return q.own||!RW.keep.some(function(k){ return Math.hypot(q.x-k[0],q.z-k[1])<k[2]; }); }); if(!list.length) return; var cells={}; list.forEach(function(q){ var k=Math.floor(q.x/28)+','+Math.floor(q.z/28); (cells[k]=cells[k]||[]).push(q); });
    parts.forEach(function(p){ var mat=p.wmat||p.mat;
      if(!p.wmat){ if(o.leaf&&(p.mat.transparent||p.mat.alphaTest>0)) mat=p.wmat=leafMat(p.mat.map,o.leaf,o.wind||0.004,o.glow); else { mat=p.mat; mat.transparent=false; if(o.rough) mat.roughness=o.rough; if(o.color!=null){ mat=mat.clone(); mat.color.setHex(o.color); } else mat.color.setRGB(1,1,1).multiplyScalar(o.gain||1); if(LOW) mat.normalMap=null; } }
      if(!p.geo.boundingSphere) p.geo.computeBoundingSphere(); if(!p.geo.boundingBox) p.geo.computeBoundingBox();
      for(var k in cells){ var L=cells[k], c=k.split(','), cx=(+c[0]+.5)*28, cz=(+c[1]+.5)*28, g=new THREE.BufferGeometry(), sm=0, ym=0; for(var a in p.geo.attributes) g.setAttribute(a,p.geo.attributes[a]); if(p.geo.index) g.setIndex(p.geo.index);
        var im=new THREE.InstancedMesh(g,mat,L.length);
        L.forEach(function(q,i){ var y=q.y!=null?q.y:RW.h(q.x,q.z); tmpO.position.set(q.x-cx,y,q.z-cz); tmpO.rotation.set(q.rx||0,q.ry||0,q.rz||0); var s=q.s||1; tmpO.scale.set(s*(q.sx||1),s*(q.sy||1),s*(q.sz||1)); tmpO.updateMatrix(); im.setMatrixAt(i,tmpO.matrix); sm=Math.max(sm,s*2); ym=Math.max(ym,y); im.setColorAt(i,tmpC.setHex(q.c!=null?q.c:0xffffff)); });
        g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,ym/2,0),20+ym/2+p.geo.boundingSphere.radius*sm); im.position.set(cx,0,cz); im.receiveShadow=o.recv!==false; im.castShadow=!!o.cast&&(!LOW||o.cast>1); if(mat.alphaTest>0&&im.castShadow) im.customDepthMaterial=p.dm||(p.dm=depthMat(mat.map));
        if(o.into) o.into.add(im); else { scene.add(im); CELLS.push({m:im,x:cx,z:cz,far:o.far||400,area:o.area}); } } }); }
  /* 풀·꽃·덤불 그림 카드 (4x2 칸) */
  var cardT=new THREE.Texture(), cardI=new Image(); cardT.encoding=THREE.sRGBEncoding; cardT.anisotropy=4; cardI.onload=function(){ cardT.image=cardI; cardT.needsUpdate=true; }; cardI.src='data:image/webp;base64,'+WA.cards;
  function cardGeo(i,w,h,n){ var g=new THREE.BufferGeometry(), P1=[],U=[],N=[],I=[], u0=(i%4)/4, v0=i<4?0.5:0, top=h; for(var k=0;k<n;k++){ var a=k/n*Math.PI, c=Math.cos(a)*w/2, s=Math.sin(a)*w/2, b=P1.length/3; P1.push(-c,0,-s, c,0,s, c,top,s, -c,top,-s); var vt=h/w; U.push(u0+.004,v0+.004, u0+.246,v0+.004, u0+.246,v0+.5*vt-.004, u0+.004,v0+.5*vt-.004); for(var q=0;q<4;q++) N.push(0,1,0); I.push(b,b+1,b+2,b,b+2,b+3); }
    g.setAttribute('position',new THREE.Float32BufferAttribute(P1,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); g.setIndex(I); return g; }
  var grassM=leafMat(cardT,0xbfb688,0.10,0.05), bushM=leafMat(cardT,0xd8dcae,0.012,0.03);
  var CARD=[cardGeo(0,1.0,0.62,LOW?2:3),cardGeo(1,0.8,0.5,2),cardGeo(2,0.8,0.62,2),cardGeo(3,0.62,0.4,2),cardGeo(4,0.6,0.5,2),cardGeo(5,1.5,1.5,3),cardGeo(6,2.0,2.0,3),cardGeo(7,1.8,1.8,3)];
  function cards(i,list,far,cast,area,into){ plant([{geo:CARD[i],mat:i<5?grassM:bushM,wmat:i<5?grassM:bushM}],list,{far:far,cast:cast,area:area,into:into}); }

  /* 대추야자 */
  var frondT=canvasTex(512,function(g,s){ g.clearRect(0,0,s,s); g.lineCap='round'; for(var i=0;i<120;i++){ var y=s-8-i*(s-30)/120, L=(0.5-0.36*Math.pow(i/120,3))*s*(0.55+0.45*Math.min(1,i/14)); for(var d=-1;d<=1;d+=2){ var v=88+rs()*50; g.strokeStyle='rgb('+(v*.82|0)+','+(v|0)+','+(v*.52|0)+')'; g.lineWidth=3.2; g.beginPath(); g.moveTo(s/2,y); g.quadraticCurveTo(s/2+d*L*.55,y-14,s/2+d*L*.96,y-44-rs()*18); g.stroke(); } } g.strokeStyle='#a89a62'; g.lineWidth=6; g.beginPath(); g.moveTo(s/2,s); g.lineTo(s/2,14); g.stroke(); });
  frondT.wrapS=frondT.wrapT=THREE.ClampToEdgeWrapping;
  var palmParts=(function(){ var P1=[],U=[],N=[],I=[],n=LOW?16:26, seg=6; for(var k=0;k<n;k++){ var a=k*2.39996, up=k<n*.25?1.15:k<n*.7?0.62:-0.05, L=2.9+rs()*.6, x=0,y=6,r=.1, ang=up, wd=.62; for(var j=0;j<=seg;j++){ var b=P1.length/3, ca=Math.cos(a), sa=Math.sin(a), w=wd*(j===seg?.7:1), dr=w*.28; P1.push(ca*r-sa*w,y-dr,sa*r+ca*w, ca*r,y+.05,sa*r, ca*r+sa*w,y-dr,sa*r-ca*w); U.push(0,j/seg,.5,j/seg,1,j/seg); for(var q=0;q<3;q++) N.push(ca*.45,.85,sa*.45); if(j<seg){ I.push(b,b+1,b+3,b+1,b+4,b+3,b+1,b+2,b+4,b+2,b+5,b+4); } r+=Math.cos(ang)*L/seg; y+=Math.sin(ang)*L/seg; ang-=(up<0?.22:.33); } }
    var g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P1,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2)); g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); g.setIndex(I);
    var t=new THREE.CylinderGeometry(.15,.24,6.1,LOW?7:10,24); t.translate(0,3,0); var p=t.attributes.position; for(var i=0;i<p.count;i++){ var y2=p.getY(i), f=1+(Math.round(y2/.25)%2?.10:-.05); p.setX(i,p.getX(i)*f+.0); p.setZ(i,p.getZ(i)*f); } t.computeVertexNormals();
    var fm=leafMat(frondT,0xe6e2b4,0.006,0.03); var tm=worldMat({d:'bark',m:.9,color:0xfffffe}); tm.color.setRGB(2.6,2.3,1.9); return [{geo:g,mat:fm,wmat:fm},{geo:t,mat:tm,wmat:tm}]; })();

  /* --- 지형 --- */
  var H0=(function(){ var n=64,a=[]; for(var i=0;i<n*n;i++) a.push(rs()); return function(x,z){ var x0=Math.floor(x),z0=Math.floor(z),u=x-x0,v=z-z0; u=u*u*(3-2*u); v=v*v*(3-2*v); function q(p,r){ return a[((r%n+n)%n)*n+((p%n+n)%n)]; } return (q(x0,z0)*(1-u)+q(x0+1,z0)*u)*(1-v)+(q(x0,z0+1)*(1-u)+q(x0+1,z0+1)*u)*v; }; })();
  function fbm(x,z){ return H0(x,z)*.57+H0(x*2.1+9,z*2.1+4)*.28+H0(x*4.3+3,z*4.3+17)*.15; }
  var FLAT=[[VAL.x,VAL.z,44,40],[INT.x,INT.z,16,30],[HALL.x,HALL.z,20,34]];
  function hAt(x,z){ if(!V) return 0; var r=Math.hypot(x,z); if(r<59) return 0;
    var h=ss(59,104,r)*(1.5+13*fbm(x/46,z/46))+ss(105,260,r)*(5+34*Math.pow(fbm(x/88+7,z/88),1.5))+ss(230,400,r)*30*fbm(x/60,z/60+5);
    var t=h/1.9, f=t-Math.floor(t), st=(Math.floor(t)+ss(.42,.92,f))*1.9; h+= (st-h)*.72*ss(62,70,r)*(1-ss(128,170,r));
    var rd=1e9; if(z<0) rd=Math.min(rd,Math.abs(x+Math.sin(z*.05)*3)); if(x<0) rd=Math.min(rd,Math.abs(z-Math.sin(x*.045)*4)); if(x>0) rd=Math.min(rd,Math.abs(z+Math.sin(x*.05)*4)); h*=.30+.70*ss(2.5,24,rd);
    for(var i=0;i<3;i++){ var F=FLAT[i]; h*=ss(F[2],F[2]+F[3],Math.hypot(x-F[0],z-F[1])); } return h; }

  /* 다른 인물들의 땅 모양: 다니는 곳은 평평하고 둘레는 언덕. dip = 물길, bump = 오를 수 있는 언덕 */
  var LAND={
    midian:{am:1.25,rough:1,bump:[[0,-62,34,30]]}, redsea:{am:.9,rough:1,sea:[0,-1,-5.4,14]}, hebron:{am:.75}, estate:{am:.32},
    shittim:{am:.8,riv:[-17,6.2,4.4,.85]}, jericho:{am:1.0,rough:1}, cherith:{am:1.35,rough:1,riv:[-6,2.6,1.5,.42],bump:[[-31,-22,15,9],[29,-26,14,8]]}, carmel:{am:.85,sea:[-1,0,-50,30],bump:[[0,-29,10.5,3.4]]}, babylon:{am:.12}, valley:{am:1}
  };
  if(SG) Object.keys(SG.A).forEach(function(k){ var q=SG.A[k], L; if(q.room) return; L=LAND[k]={am:q.am!=null?q.am:q.K.am}; if(q.K.rough) L.rough=1; if(q.riv!=null) L.riv=[q.riv,6.2,4.4,.85]; if(q.sea!=null) L.sea=[0,-1,-q.sea,q.wade?q.wade*2.6:14]; if(q.bump) L.bump=q.bump; if(q.deep) L.deep=1; });
  function landOf(x,z){ var b=null,bd=170; for(var id in LAND){ var A=AREAS[id]; if(!A) continue; var d=Math.hypot(x-A.x,z-A.z); if(d<bd){ bd=d; b=id; } } return b; }
  function landH(x,z,id){ id=id||landOf(x,z); if(!id) return 0; var A=AREAS[id], L=LAND[id], dx=x-A.x, dz=z-A.z, r=Math.hypot(dx,dz), h=0, i; if(L.deep) return -7*ss(A.r-6,A.r+10,r);
    if(r>A.r+2){ h=L.am*(ss(A.r+2,A.r+40,r)*(1.2+11*fbm(x/38,z/38))+ss(A.r+34,A.r+120,r)*(4+42*Math.pow(fbm(x/74+7,z/74),1.5))); if(L.rough){ var t=h/2.4, f=t-Math.floor(t); h+=((Math.floor(t)+ss(.45,.9,f))*2.4-h)*.6*ss(A.r+4,A.r+14,r); h+=ss(A.r+6,A.r+20,r)*(fbm(x/5,z/5)-.5)*2.2; } }
    if(L.bump) for(i=0;i<L.bump.length;i++){ var b=L.bump[i], q=Math.hypot(dx-b[0],dz-b[1]); if(q<b[2]){ var k=1-ss(0,b[2],q); h+=b[3]*k*(1+.35*(fbm(x/4,z/4)-.5)); } }
    if(L.riv){ var v=Math.abs(dz-L.riv[0]+(r>A.r?Math.sin(dx*.03)*6*ss(A.r,A.r+40,Math.abs(dx)):0)); h*=ss(L.riv[1],L.riv[1]+26,v); h-=L.riv[3]*(1-ss(L.riv[2],L.riv[1],v)); }
    if(L.sea){ var u=dx*L.sea[0]+dz*L.sea[1], e=-L.sea[2], c=ss(e,e+L.sea[3],u), isl=id==='redsea'?(ss(29,31.5,u)*(1-ss(43,49,u))*(1-ss(30,40,Math.abs(dx)))):0; c*=1-isl; h=h*(1-c)*(1-isl*1)-1.5*c; if(u>e-14&&c<=0) h*=1-ss(e-14,e,u); }
    return h; }
  RW={h:V?hAt:landH,LAND:LAND,landH:landH,groundMat:groundMat,fbm:fbm,TREES:null,WR:WR,V:V,plant:plant,model:model,cards:cards,worldMat:worldMat,ss:ss,R:R,rs:rs,tex:tex,TIME:TIME,NOISE:NOISE,skyT:skyT,palm:palmParts};
  RW.metal=function(r,g,b,rough,o){ var m=new THREE.MeshStandardMaterial({metalness:1,roughness:rough==null?.3:rough,envMap:genv(),envMapIntensity:GK}); m.color.setRGB(r,g,b); for(var k in o||{}) m[k]=o[k]; GML.push(m); return m; };
  RW.gold=function(o){ return RW.metal(.83,.52,.17,.30,o); }; RW.bronze=function(o){ return RW.metal(.50,.27,.10,.42,o); }; RW.silver=function(o){ return RW.metal(.72,.71,.68,.34,o); };
  if(CHAR_ID==='moses') RW.keep=[[500,-23.6,4.2]];   /* 떨기나무 앞은 비워 둔다 */
  /* --- 짓기 도구 (마을과 다른 인물들의 땅이 함께 씀) --- */
    var BT={}; function add(mk,geo,x,y,z,ry,rx,rz,sc){ tmpO.rotation.order='YXZ'; tmpO.position.set(x||0,y||0,z||0); tmpO.rotation.set(rx||0,ry||0,rz||0); if(sc&&sc.length) tmpO.scale.set(sc[0],sc[1],sc[2]); else tmpO.scale.setScalar(sc||1); tmpO.updateMatrix(); addM(mk,geo,tmpO.matrix); tmpO.rotation.order='XYZ'; }
    function addM(mk,geo,M){ var ge=geo.index?geo.toNonIndexed():geo.clone(); ge.applyMatrix4(M); if(MT[mk]&&MT[mk].wear){ var q=ge.attributes.position, t=-1e9, i; for(i=0;i<q.count;i++) t=Math.max(t,q.getY(i)); ge.userData={top:t}; } (BT[mk]=BT[mk]||[]).push(ge); }
    function flush(par){ var out=[]; for(var mk in BT){ var n=0,L=BT[mk],uvs=!!(MT[mk].map||MT[mk].normalMap); L.forEach(function(q){ n+=q.attributes.position.count; }); var p=new Float32Array(n*3), no=new Float32Array(n*3), uv=uvs?new Float32Array(n*2):null, tp=MT[mk].wear?new Float32Array(n):null, o=0; L.forEach(function(q){ if(tp) tp.fill(q.userData.top||0,o/3,o/3+q.attributes.position.count); p.set(q.attributes.position.array,o); no.set(q.attributes.normal.array,o); if(uv&&q.attributes.uv) uv.set(q.attributes.uv.array,o/3*2); o+=q.attributes.position.count*3; });
        var ge=new THREE.BufferGeometry(); ge.setAttribute('position',new THREE.BufferAttribute(p,3)); ge.setAttribute('normal',new THREE.BufferAttribute(no,3)); if(uv) ge.setAttribute('uv',new THREE.BufferAttribute(uv,2)); if(tp) ge.setAttribute('aTop',new THREE.BufferAttribute(tp,1)); var m=new THREE.Mesh(ge,MT[mk]); m.castShadow=!MT[mk].transparent; m.receiveShadow=true; m.userData.rw=1; (par||scene).add(m); out.push(m); } BT={}; return out; }
    var MT={wood:worldMat({d:'plank',m:1.6,color:0xc9a988}),woodD:worldMat({d:'plankD',m:1.1,color:0xc7a37c}),roof:worldMat({d:'plaster',m:3.4,color:0xe6d6b8}),dark:lam(0x120d09),win:(typeof WINM!=='undefined'?WINM:lam(0x2c2117)),reed:worldMat({d:'bark',m:.5,color:0xd9b98a}),roller:worldMat({d:'rock',m:.9,color:0xe6dac0})};
    var WT3=[['wall',2.7,0xf3ead8],['rubbleW',2.2,0xefe2c8],['wall2',2.8,0xe9dcc4],['wall',2.4,0xe9d9ba],['plaster',3.0,0xf0e4cc]];
    WT3.forEach(function(w,j){ MT['w'+j]=worldMat({d:w[0],m:w[1],color:w[2],base:1,ns:1.2,soft:w[0]==='wall'?.66:0}); });
    /* 얼룩 그림 네 칸: 0 창턱과 들보 밑 빗물, 1 문 위 그을음, 2 벽의 금, 3 지붕과 바닥의 진흙 물 자국 */
    var wr2=seeded('wear'), stainT=canvasTex(512,function(g,s){ g.clearRect(0,0,s,s); var h=s/2, i, j; function cell(cx,cy,f){ g.save(); g.beginPath(); g.rect(cx*h+2,cy*h+2,h-4,h-4); g.clip(); g.translate(cx*h,cy*h); f(); g.restore(); }
      cell(0,0,function(){ for(i=0;i<46;i++){ var x=h*(.12+.76*wr2()), L=h*(.25+.7*wr2()*wr2()), w=2+wr2()*9, gr=g.createLinearGradient(0,4,0,L); gr.addColorStop(0,'rgba(58,44,30,'+(.10+.16*wr2())+')'); gr.addColorStop(.5,'rgba(70,54,38,'+(.05+.10*wr2())+')'); gr.addColorStop(1,'rgba(80,62,44,0)'); g.fillStyle=gr; g.fillRect(x-w/2,4,w,L); } });
      cell(1,0,function(){ for(i=0;i<70;i++){ var x=h*(.5+(wr2()-.5)*.62), y=h*(1-wr2()*.85), r2=h*(.06+.16*wr2())*(y/h+.25), gr=g.createRadialGradient(x,y,0,x,y,r2); gr.addColorStop(0,'rgba(26,20,16,'+(.05+.10*(y/h))+')'); gr.addColorStop(1,'rgba(26,20,16,0)'); g.fillStyle=gr; g.fillRect(x-r2,y-r2,r2*2,r2*2); } });
      cell(0,1,function(){ g.lineCap='round'; for(j=0;j<2;j++){ var x=h*(.3+.4*j), y=6, w=3.4-j; (function go(x,y,a,w,n){ for(var k=0;k<n&&w>.35&&y<h-8;k++){ var nx=x+Math.sin(a)*13, ny=y+Math.cos(a)*13; g.strokeStyle='rgba(34,24,16,'+(.30+.35*wr2())+')'; g.lineWidth=w*(.6+.6*wr2()); g.beginPath(); g.moveTo(x,y); g.lineTo(nx,ny); g.stroke(); x=Math.max(8,Math.min(h-8,nx)); y=ny; a=a*.7+(wr2()-.5)*1.5; w*=.965; if(wr2()<.16) go(x,y,a+(wr2()<.5?-1:1)*.9,w*.6,8); } })(x,y,0,w,22); } });
      cell(1,1,function(){ for(i=0;i<16;i++){ var x=h*(.25+.5*wr2()), y=h*(.25+.5*wr2()), r2=h*(.10+.14*wr2()), gr=g.createRadialGradient(x,y,r2*.2,x,y,r2); gr.addColorStop(0,'rgba(70,52,34,.13)'); gr.addColorStop(.85,'rgba(60,44,28,.16)'); gr.addColorStop(1,'rgba(60,44,28,0)'); g.fillStyle=gr; g.fillRect(x-r2,y-r2,r2*2,r2*2); } }); });
    stainT.wrapS=stainT.wrapT=THREE.ClampToEdgeWrapping;
    function flatM(t,op){ return new THREE.MeshStandardMaterial({map:t,transparent:true,opacity:op||1,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}); }
    MT.stain=flatM(stainT);
    MT.ao=flatM(canvasTex(128,function(g,s){ var d=g.createImageData(s,s); for(var y=0;y<s;y++) for(var x=0;x<s;x++){ var e=Math.min(x,y,s-1-x,s-1-y)/s, cx=Math.max(0,.2-Math.min(x,s-1-x)/s), cy=Math.max(0,.2-Math.min(y,s-1-y)/s), q=Math.max(0,1-Math.hypot(cx,cy)/.2), k=(y*s+x)*4; d.data[k]=34; d.data[k+1]=25; d.data[k+2]=16; d.data[k+3]=165*q*q; } g.putImageData(d,0,0); }));
    /* 길 위의 수레바퀴 자국, 짐승 발굽, 사람 발자국 */
    MT.rut=flatM(canvasTex(512,function(g,s){ var i,x,y,e; for(e=0;e<2;e++) for(i=0;i<s;i+=3){ x=s*(.27+.46*e)+Math.sin(i/s*12.566+e*2)*6; g.fillStyle='rgba(74,52,32,'+(.03+.15*wr2()*(.55+.45*Math.sin(i/s*25.13+e*2)))+')'; g.fillRect(x-11-wr2()*7,i,22+wr2()*14,4); g.fillStyle='rgba(255,236,200,'+.16*wr2()+')'; g.fillRect(x+12+wr2()*3,i,5,4); }
      for(i=0;i<34;i++){ x=s*(.38+.24*wr2()); y=s*wr2(); g.fillStyle='rgba(48,33,20,.34)'; [-3.4,3.4].forEach(function(o){ g.beginPath(); g.ellipse(x+o,y,2.9,6,o*.05,0,7); g.fill(); }); }
      for(i=0;i<18;i++){ x=s*(i%2?.10:.145)+wr2()*5; y=(i+.5)*s/18; g.fillStyle='rgba(48,33,20,.36)'; g.beginPath(); g.ellipse(x,y,5,8,0,0,7); g.fill(); g.beginPath(); g.ellipse(x,y+12,4,4.5,0,0,7); g.fill(); } }));
    MT.rut.map.wrapS=THREE.ClampToEdgeWrapping; MT.rut.map.wrapT=THREE.RepeatWrapping;
    function dec(i,w,h,x,y,z,ry,rx,rz){ var ge=new THREE.PlaneGeometry(w,h), u=ge.attributes.uv, a=i%2*.5, b=i<2?.5:0; for(var k=0;k<4;k++) u.setXY(k,a+.004+u.getX(k)*.492,b+.004+u.getY(k)*.492); add('stain',ge,x,y,z,ry,rx||0,rz||0); }
    /* 점들을 이은 길을 따라 자국 띠를 깐다 */
    function ribbon(P,w,hf,far){ var po=[],no=[],uv=[],ix=[],L=0; P.forEach(function(p,i){ var a=P[Math.max(0,i-1)], b=P[Math.min(P.length-1,i+1)], dx=b[0]-a[0], dz=b[1]-a[1], l=Math.hypot(dx,dz)||1; if(i) L+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]); [-1,1].forEach(function(s){ var x=p[0]-dz/l*w/2*s, z=p[1]+dx/l*w/2*s; po.push(x,hf(x,z)+.02,z); no.push(0,1,0); uv.push(s<0?0:1,L/3.1); }); if(i){ var q=i*2; ix.push(q-2,q-1,q,q-1,q+1,q, q-2,q,q-1,q-1,q,q+1); } }); var ge=new THREE.BufferGeometry(); ge.setAttribute('position',new THREE.Float32BufferAttribute(po,3)); ge.setAttribute('normal',new THREE.Float32BufferAttribute(no,3)); ge.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); ge.setIndex(ix); add('rut',ge,0,0,0); }
    /* 지붕 위 살림: 지붕을 다지는 돌 굴림대, 널어 말리는 삼대와 곡식, 장작, 멍석 */
    function roofLife(x,z,w,d,H,key,prop){ var q=seeded('rl'+key), y=H+.03, iw=w-1.5, id=d-1.5, used=[]; if(iw<1||id<1) return; function spot(r2){ for(var t=0;t<14;t++){ var a=[x+(q()-.5)*iw,z+(q()-.5)*id]; if(used.every(function(u){ return Math.hypot(u[0]-a[0],u[1]-a[1])>u[2]+r2; })){ used.push([a[0],a[1],r2]); return a; } } return null; }
      for(var i=0;i<3;i++) dec(3,1.6+q()*1.8,1.6+q()*1.6,x+(q()-.5)*(w-2.4),y+.006+i*.002,z+(q()-.5)*(d-2.4),0,-Math.PI/2,q()*6);
      var p=spot(.75), a=q()*3, g, k; if(p){ g=cyl(.17,.92,12); g.rotateZ(Math.PI/2); add('roller',g,p[0],y+.17,p[1],a); g=cyl(.03,1.16,6); g.rotateZ(Math.PI/2); add('wood',g,p[0],y+.17,p[1],a); }
      p=spot(.95); if(p){ a=q()<.5?0:Math.PI/2; add('reed',bx(1.5,.03,1.1),p[0],y+.02,p[1],a); k=q()<.5; for(i=0;i<(k?9:5);i++){ var c=loc(p[0],p[1],a,(q()-.5)*1.1,(q()-.5)*.7); if(k) prop('pome',c[0],y+.07,c[1],.8,q()*6); else { g=cyl(.05,.8,7); g.rotateZ(Math.PI/2); add('reed',g,p[0]+(a?(i-2)*.17:0),y+.08,p[1]+(a?0:(i-2)*.17),a+.05*(q()-.5)); } } }
      p=q()<.65&&spot(.6); if(p){ a=q()<.5?0:Math.PI/2; for(i=0;i<9;i++){ var row=i<4?0:i<7?1:2, n=i<4?i:i<7?i-4:i-7, o=(n-(3-row)/2)*.15; g=cyl(.055+.02*q(),.8+.15*q(),6); g.rotateZ(Math.PI/2); add('wood',g,p[0]+(a?o:0),y+.07+row*.125,p[1]+(a?0:o),a); } }
      p=spot(.35); if(p) prop('vaseT',p[0],y,p[1],1.5+q()*.8,q()*6); p=q()<.6&&spot(.35); if(p) prop(q()<.5?'basket2':'tub',p[0],y,p[1],1.3+q()*.4,q()*6); }
    var bx=function(w,h,d){ return new THREE.BoxGeometry(w,h,d); }, cyl=function(r,l,n){ return new THREE.CylinderGeometry(r,r*1.08,l,n||7); };
    function wall(mk,len,h,holes,x,z,ry,y0){ var s=new THREE.Shape(); s.moveTo(-len/2,0); s.lineTo(len/2,0); s.lineTo(len/2,h); s.lineTo(-len/2,h); s.closePath(); holes.forEach(function(q){ var p=new THREE.Path(); p.moveTo(q[0]-q[2]/2,q[1]); p.lineTo(q[0]-q[2]/2,q[1]+q[3]); p.lineTo(q[0]+q[2]/2,q[1]+q[3]); p.lineTo(q[0]+q[2]/2,q[1]); p.closePath(); s.holes.push(p); });
      var ge=new THREE.ExtrudeGeometry(s,{depth:.34,bevelEnabled:false}); ge.translate(0,0,-.34); add(mk,ge,x,y0||0,z,ry); }
    function loc(cx,cz,ry,dx,dz){ return [cx+Math.cos(ry)*dx+Math.sin(ry)*dz,cz-Math.sin(ry)*dx+Math.cos(ry)*dz]; }
    function room(mk,cx,cz,w,d,h,y0,doorRy,hr,noDoor){ var wq=seeded('wq'+cx.toFixed(1)+cz.toFixed(1)+y0); if(!y0) add('ao',new THREE.PlaneGeometry(w+2.2,d+2.2),cx,.022,cz,0,-Math.PI/2); /* 네 벽 + 문·창 (돌벽 두께 34cm) */
      [[0,w,d],[Math.PI/2,d,w],[Math.PI,w,d],[-Math.PI/2,d,w]].forEach(function(f){ var ry=f[0], len=f[1], off=f[2]/2, holes=[], isD=!noDoor&&Math.abs(Math.atan2(Math.sin(ry-doorRy),Math.cos(ry-doorRy)))<.1, p;
        if(isD){ holes.push([0,.02,1.06,1.98]); holes.push([len*.33,h*.56,.5,.62]); holes.push([-len*.33,h*.56,.5,.62]); } else if(hr()<.8){ holes.push([len*(hr()-.5)*.45,h*.55,.46,.58]); }
        wall(mk,len,h,holes,loc(cx,cz,ry,0,off)[0],loc(cx,cz,ry,0,off)[1],ry,y0);
        (function(){ function at(i,u,top,dw,dh,rz){ u=Math.max(-len/2+dw/2,Math.min(len/2-dw/2,u)); var p2=loc(cx,cz,ry,u,off+.008); dec(i,dw,dh,p2[0],y0+top-dh/2,p2[1],ry,0,rz); }
          holes.forEach(function(q,qi){ if(isD&&!qi) at(1,q[0],Math.min(h,q[1]+q[3]+1.15),1.5,1.0); else at(0,q[0],q[1]-.06,q[2]+.5,Math.min(q[1]-.1,.8+wq()*.7)); });
          for(var c=0,n=Math.round(len/2.6);c<n;c++) if(wq()<.75) at(0,(wq()-.5)*len,h-.02,.8+wq()*1.1,.9+wq()*Math.max(.3,h-1.6)); if(wq()<.6) at(2,(wq()-.5)*(len-1),h-.05,1.1,Math.min(h-.2,1.5+wq()*1.3)); })();
        holes.forEach(function(q,qi){ var dr=isD&&qi===0; p=loc(cx,cz,ry,q[0],off-.20);
          if(dr){ add('woodD',bx(1.04,1.96,.07),p[0],y0+1.0,p[1],ry); [.35,1.0,1.62].forEach(function(yy){ p=loc(cx,cz,ry,q[0],off-.15); add('wood',bx(1.0,.11,.05),p[0],y0+yy,p[1],ry); }); p=loc(cx,cz,ry,.36,off-.12); add('dark',new THREE.TorusGeometry(.06,.013,5,10),p[0],y0+1.02,p[1],ry);
            p=loc(cx,cz,ry,0,off-.10); add('wood',bx(1.56,.2,.34),p[0],y0+2.1,p[1],ry); p=loc(cx,cz,ry,0,off+.22); add('roof',bx(1.5,.14,.62),p[0],y0+.06,p[1],ry); }
          else{ p=loc(cx,cz,ry,q[0],off-.30); add('win',bx(q[2]+.1,q[3]+.1,.04),p[0],y0+q[1]+q[3]/2,p[1],ry); p=loc(cx,cz,ry,q[0],off-.09); [-.12,0,.12].forEach(function(o2){ var p2=loc(cx,cz,ry,q[0]+o2,off-.1); add('wood',bx(.035,q[3],.035),p2[0],y0+q[1]+q[3]/2,p2[1],ry); }); add('wood',bx(q[2],.035,.03),p[0],y0+q[1]+q[3]/2,p[1],ry); p=loc(cx,cz,ry,q[0],off-.06); add('wood',bx(q[2]+.34,.11,.22),p[0],y0+q[1]+q[3]+.05,p[1],ry); add('roof',bx(q[2]+.2,.07,.24),p[0],y0+q[1]-.03,p[1],ry); } }); });
      /* 들보 끝 */
      for(var b=-Math.floor(w/1.1)/2;b<=Math.floor(w/1.1)/2;b++){ var ge=cyl(.075,d+.72+hr()*.24); ge.rotateX(Math.PI/2); add('reed',ge,cx+b*1.0+(hr()-.5)*.1,y0+h-.26,cz); }
      /* 흙 지붕과 낮은 난간 */
      add('roof',bx(w-.5,.16,d-.5),cx,y0+h-.06,cz);
      var pg=function(l,ry,off){ var n=Math.max(2,Math.round(l/.7)), s=new THREE.Shape(); s.moveTo(-l/2,0); s.lineTo(l/2,0); for(var i2=n;i2>=0;i2--) s.lineTo(-l/2+l*i2/n,.36+hr()*.13); s.closePath(); var g2=new THREE.ExtrudeGeometry(s,{depth:.26,bevelEnabled:false}); g2.translate(0,0,-.27); var p3=loc(cx,cz,ry,0,off); add(mk,g2,p3[0],y0+h-.01,p3[1],ry); };
      pg(w+.02,0,d/2+.01); pg(w+.02,Math.PI,d/2+.01); pg(d+.02,Math.PI/2,w/2+.01); pg(d+.02,-Math.PI/2,w/2+.01); }
    var CLO=[0xa8432f,0x2f5a7d,0xc08a35,0x5e7a49,0x7a4a6a,0xd8c9a6,0x9c5a34];
    function sagCloth(w,d,sag){ var ge=new THREE.PlaneGeometry(w,d,12,10); ge.rotateX(-Math.PI/2); var p=ge.attributes.position; for(var i=0;i<p.count;i++){ var u=p.getX(i)/w*2, v=p.getZ(i)/d*2; p.setY(i,-sag*(1-u*u)*(1-v*v)+.02*Math.sin(u*9+v*4)); } ge.computeVertexNormals(); return ge; }
    var stripeT=canvasTex(128,function(g2,s){ var sr=seeded('stripe'); g2.fillStyle='#fff'; g2.fillRect(0,0,s,s); for(var i=0;i<900;i++){ g2.fillStyle='rgba(60,40,20,'+sr()*.12+')'; g2.fillRect(sr()*s,sr()*s,2,1+sr()*8); } g2.fillStyle='#e9dfc8'; g2.fillRect(0,0,s*.18,s); g2.fillStyle='rgba(230,215,185,.85)'; g2.fillRect(s*.55,0,s*.1,s); });
    var CLM={}; function clothM(col,stripe){ var k2=col+'|'+(stripe||0); if(CLM[k2]) return CLM[k2]; var t=stripe?texClone(stripeT,stripe,1):null, n=tex('cloth_n'); return CLM[k2]=new THREE.MeshStandardMaterial({color:col,map:t,normalMap:LOW?null:n,roughness:.95,side:THREE.DoubleSide}); }
    function cloth(geo,mat,x,y,z,rx,ry,rz){ var m=mesh(geo,mat,x,y,z); m.rotation.order='YXZ'; m.rotation.set(rx||0,ry||0,rz||0); return m; }
  RW.clothM=clothM; RW.sagCloth=sagCloth; RW.kit={dec:dec,ribbon:ribbon,roofLife:roofLife,add:add,addM:addM,flush:flush,MT:MT,bx:bx,cyl:cyl,wall:wall,room:room,loc:loc,CLO:CLO};

  /* 다른 지역의 나무·바위·덤불·야자도 새 모델로 */
  function nearArea(x,z){ var best='village', bd=1e9; for(var id in AREAS){ var A=AREAS[id], d=Math.hypot(x-A.x,z-A.z); if(d<A.r+50&&d<bd){ bd=d; best=id; } } return best; }
  var NQ={}; NATQ.forEach(function(q){ if(q.hide) q.hide.visible=false; if(q.objs) q.objs.forEach(function(o){ o.visible=false; }); (NQ[q.k]=NQ[q.k]||[]).push(q); });
  function hash(q){ return ((q.x*12.9898+q.z*78.233)%1+1)%1; }
  var TREES=(NQ.olive||[]).concat(NQ.oak||[]).map(function(q){ return {x:q.x,z:q.z,y:-.13,s:.92*(q.s||1),ry:hash(q)*6.28,c:q.k==='oak'?0xb9c79a:0xffffff}; }), PALMS=(NQ.palm||[]).map(function(q){ return {x:q.x,z:q.z,s:q.s||1,ry:hash(q)*6.28,rz:(hash(q)-.5)*.1}; });
  var ROCK=[[],[],[]]; (NQ.rock||[]).forEach(function(q,i){ ROCK[i%3].push({x:q.x,z:q.z,y:RW.h(q.x,q.z)-.06*q.s,s:q.s*1.9,ry:hash(q)*6.28}); });
  var BUSH=[[],[]]; (NQ.bush||[]).forEach(function(q,i){ BUSH[i%2].push({x:q.x,z:q.z,s:.55+.5*q.s,ry:hash(q)*3}); });
  var FL=(NQ.flower||[]).map(function(q){ return {x:q.x,z:q.z,s:1+hash(q)*.5,ry:hash(q)*3}; });

  if(V) buildVillage();
  /*LANDS*/
  model('tree',function(p){ plant(LOW?MOD.treeFar||p:p,TREES,{leaf:0xf6f2d2,wind:.004,cast:2,glow:.16}); });
  if(PALMS.length) plant(palmParts,PALMS,{cast:2});
  ['rockA','rockB','rockC'].forEach(function(k,i){ model(k,function(p){ plant(p,ROCK[i],{cast:1,color:0xd9cbb0,rough:.95}); }); });
  cards(5,BUSH[0],150,1); cards(7,BUSH[1],150,1); cards(3,FL.filter(function(q,i){ return i%2; }),60); cards(4,FL.filter(function(q,i){ return !(i%2); }),60);

  function buildVillage(){
    var i,k;
    /* 옛 땅 그림 감추기 */
    scene.children.forEach(function(o){ if(o.isMesh&&/Circle|Plane/.test(o.geometry.type)&&o.position.y<0.2&&Math.hypot(o.position.x,o.position.z)<70) o.visible=false; if(o.isInstancedMesh&&/Cone|Sphere/.test(o.geometry.type)&&o.instanceMatrix.count>200) o.visible=false; });
    /* 땅 섞기 지도: 빨강 길, 초록 풀, 파랑 돌길 */
    var S=1024, W=300, c=document.createElement('canvas'); c.width=c.height=S; var g=c.getContext('2d'); g.fillStyle='rgb(0,40,0)'; g.fillRect(0,0,S,S);
    function px(v){ return (v/W+.5)*S; } function pw(v){ return v/W*S; }
    function blob(x,z,r,col){ var gr=g.createRadialGradient(px(x),px(z),0,px(x),px(z),pw(r)); gr.addColorStop(0,'rgba('+col+',1)'); gr.addColorStop(.6,'rgba('+col+',.85)'); gr.addColorStop(1,'rgba('+col+',0)'); g.fillStyle=gr; g.beginPath(); g.arc(px(x),px(z),pw(r),0,7); g.fill(); }
    [[8,52,36],[-24,44,24],[30,36,19],[-40,-30,17],[42,-36,18],[-46,8,12],[48,8,12]].forEach(function(f){ blob(f[0],f[1],f[2],'0,215,0'); });
    for(i=0;i<70;i++){ var a=rs()*6.28, r=66+rs()*78; blob(Math.cos(a)*r,Math.sin(a)*r,8+rs()*14,'0,'+(120+rs()*110|0)+',0'); }
    g.lineCap='round'; g.lineJoin='round';
    function path(P,w,col){ [[1.9,.35],[1.35,.5],[1,1]].forEach(function(q){ g.strokeStyle='rgba('+(col||'235,0,0')+','+q[1]+')'; g.lineWidth=pw(w*q[0]); g.beginPath(); P.forEach(function(p,j){ j?g.lineTo(px(p[0]),px(p[1])):g.moveTo(px(p[0]),px(p[1])); }); g.stroke(); }); }
    var N1=[],W1=[],E1=[]; for(i=0;i<=140;i+=4){ N1.push([-Math.sin(-i*.05)*3*ss(30,60,i),-i]); W1.push([-i,Math.sin(-i*.045)*4*ss(30,60,i)]); E1.push([i,-Math.sin(i*.05)*4*ss(30,60,i)]); }
    path(N1,3.6); path(W1,3.6); path(E1,3.6); path([[0,0],[0,33]],3.8); path([[-10,-11],[17,-11]],5);
    var HS=houses.concat([[JESSE.x,JESSE.z,JESSE.w,JESSE.d,JESSE.h,1]]);
    HS.forEach(function(h){ var fx=0,fz=0; if(Math.abs(h[0])>Math.abs(h[1])) fx=h[0]>0?-1:1; else fz=h[1]>0?-1:1; blob(h[0],h[1],Math.max(h[2],h[3])*.95,'190,0,0'); var dx=h[0]+fx*(h[2]/2+.6), dz=h[1]+fz*(h[3]/2+.6); path([[dx,dz],fx?[dx+fx*3,dz*.6]:[dx*.6,dz+fz*3],fx?[Math.sign(h[0])*Math.min(Math.abs(h[0])*.5,14),0]:[0,Math.sign(h[1])*Math.min(Math.abs(h[1])*.6,22)]],1.5); });
    blob(0,38,9,'170,0,0'); blob(0,0,12,'220,0,0'); blob(0,0,8.8,'60,0,255'); [[N1,7],[W1,6],[E1,6]].forEach(function(q){ path(q[0].slice(0,q[1]>6?4:4),2.6,'60,0,235'); }); path([[-9,-11.2],[14,-11.2]],2.4,'60,0,235');
    var sp=new THREE.CanvasTexture(c); sp.flipY=false; sp.anisotropy=4; sp.generateMipmaps=true; sp.minFilter=THREE.LinearMipmapLinearFilter;
    var img=g.getImageData(0,0,S,S).data; RW.splat=function(x,z){ var ix=Math.max(0,Math.min(S-1,px(x)|0)), iz=Math.max(0,Math.min(S-1,px(z)|0)), o=(iz*S+ix)*4; return [img[o]/255,img[o+1]/255,img[o+2]/255]; };
    /* 지형 그물 */
    var rad=[0,12,24,36,48,58]; for(var q=59.5;q<132;q+=LOW?2.2:1.5) rad.push(q); for(;q<430;q*=1.045) rad.push(q);
    var SG=LOW?140:240, P1=[],I=[]; rad.forEach(function(r,j){ for(i=0;i<=SG;i++){ var a=i/SG*6.2831853, x=Math.cos(a)*r, z=Math.sin(a)*r; P1.push(x,hAt(x,z),z); if(j&&i){ var b=j*(SG+1)+i; I.push(b,b-1,b-SG-1, b-1,b-SG-2,b-SG-1); } } });
    var tg=new THREE.BufferGeometry(); tg.setAttribute('position',new THREE.Float32BufferAttribute(P1,3)); tg.setIndex(I);
    var Nn=[], e=.8; for(i=0;i<P1.length;i+=3){ var x=P1[i],z=P1[i+2], nx=0,nz=0; if(Math.hypot(x,z)>57){ nx=(hAt(x-e,z)-hAt(x+e,z))/(2*e); nz=(hAt(x,z-e)-hAt(x,z+e))/(2*e); } var L=Math.hypot(nx,1,nz); Nn.push(nx/L,1/L,nz/L); } tg.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));
    var terrain=new THREE.Mesh(tg,groundMat(sp)); terrain.receiveShadow=true; terrain.frustumCulled=false; scene.add(terrain); RW.terrain=terrain;
    if(tg.boundingSphere===null) tg.computeBoundingSphere();

    /* --- 집 다시 짓기 --- */
    HOUSEG.forEach(function(o){ o.visible=false; });
    var props={}; function prop(k,x,y,z,s,ry,ex){ var q={x:x,y:y,z:z,s:s||1,ry:ry||0}; if(ex) for(var a in ex) q[a]=ex[a]; (props[k]=props[k]||[]).push(q); }
    function free(x0,x1,z0,z1,self,pad){ pad=pad||0; if(x0<3.4&&x1>-3.4&&z0<46&&z1>-46) return false; if(z0<3.2&&z1>-3.2&&x0<46&&x1>-46) return false; for(var i=0;i<boxes.length;i++){ var b=boxes[i]; if(b===self) continue; if(x0<b.x1+pad&&x1>b.x0-pad&&z0<b.z1+pad&&z1>b.z0-pad) return false; } var cx=(x0+x1)/2, cz=(z0+z1)/2, rr2=Math.hypot(x1-x0,z1-z0)/2;
      for(i=0;i<circles.length;i++){ var c2=circles[i]; if(c2.x>x0-c2.r-.3&&c2.x<x1+c2.r+.3&&c2.z>z0-c2.r-.3&&c2.z<z1+c2.r+.3) return false; } for(i=0;i<npcs.length;i++) if(npcs[i].x>x0-1.4&&npcs[i].x<x1+1.4&&npcs[i].z>z0-1.4&&npcs[i].z<z1+1.4) return false; if(typeof NODES!=='undefined') for(i=0;i<NODES.length;i++){ var n=NODES[i], nx=n.x!=null?n.x:n[0], nz=n.z!=null?n.z:n[1]; if(nx>x0-1.2&&nx<x1+1.2&&nz>z0-1.2&&nz<z1+1.2) return false; } return true; }
    RW.free=free; RW.roofs=[]; RW.doors=[]; RW.stairs=[];
    for(i=0;i<3600;i++) rs(); /* 무늬를 밖으로 옮긴 뒤에도 마을 배치가 그대로이게 */
    HS.forEach(function(h,hi){ var x=h[0],z=h[1],w=h[2],d=h[3],H=h[4],hr=seeded('rh'+hi), fx=0,fz=0; if(Math.abs(x)>Math.abs(z)) fx=x>0?-1:1; else fz=z>0?-1:1;
      var dry=fz?(fz>0?0:Math.PI):(fx>0?Math.PI/2:-Math.PI/2), mk=h[5]?'w0':'w'+Math.floor(hr()*5), self=null; boxes.forEach(function(b){ if(Math.abs((b.x0+b.x1)/2-x)<.01&&Math.abs((b.z0+b.z1)/2-z)<.01&&b.h>2) self=b; }); if(self) self.top=H;
      room(mk,x,z,w,d,H,0,dry,hr); if(!h[5]) RW.doors.push({x:x+fx*(w/2+.8),z:z+fz*(d/2+.8),i:hi}); RW.roofs.push({x:x,z:z,w:w,d:d,h:H});
      if(h[5]||hr()<.42){ var uw=w*.52, ud=d*.56, ux=x+(fx>0?-1:fx<0?1:-1)*(w/2-uw/2), uz=z+(fz>0?-1:fz<0?1:-1)*(d/2-ud/2); if(fx) uz=z-d/2+ud/2; room(hr()<.5?'w4':mk,ux,uz,uw,ud,2.3,H,dry,hr); boxes.push({x0:ux-uw/2,x1:ux+uw/2,z0:uz-ud/2,z1:uz+ud/2,h:H+2.7,top:H+2.3}); RW.roofs[RW.roofs.length-1].up=1; }
      else if(hr()<.6){ var px2=x+(hr()-.5)*(w-3.6), pz2=z+(hr()-.5)*(d-3.2), cc=CLO[hr()*7|0]; [[-1.1,-.95],[1.1,-.95],[-1.1,.95],[1.1,.95]].forEach(function(q){ add('wood',cyl(.045,1.9),px2+q[0],H+.95,pz2+q[1]); }); cloth(sagCloth(2.5,2.2,.22),clothM(cc,3),px2,H+1.9,pz2,.04,0,.03); prop('stool',px2-.3,H+.03,pz2,1.7,hr()*3); prop('vaseT',px2+.7,H+.03,pz2-.4,1.1,hr()*6); }
      if(!(RW.roofs[RW.roofs.length-1].up)) roofLife(x,z,w,d,H,'v'+hi,prop);
      for(k=0;k<3;k++) if(hr()<.7) prop(['basket2','vaseT','tub','bucket'][hr()*4|0],x+(hr()-.5)*(w-1.6),H+.03,z+(hr()<.5?-1:1)*(d/2-.62),1+hr()*.7,hr()*6);
      /* 문 옆 살림 */
      var tx=fz?1:0, tz=fx?1:0, jx=x+(fx?fx*(w/2+.55):w*.32), jz=z+(fz?fz*(d/2+.55):d*.32); prop('vaseT',jx,0,jz,2.5,hr()*6); prop('vaseT',jx+tx*.52+fx*.1,0,jz+tz*.52+fz*.1,1.5,hr()*6); if(hr()<.6) prop('basket',jx-tx*.6,0,jz-tz*.55,1.4,hr()*6);
      if(hr()<.5&&!h[5]){ var ex=x-tx*w*.33+fx*(w/2+.42), ez=z-tz*d*.33+fz*(d/2+.42); prop('stool',ex,0,ez,1.9,tz?1.57:0); }
      if(hr()<.55){ var ax=x+fx*(w/2+.72), az=z+fz*(d/2+.72), am=cloth(sagCloth(1.9,1.5,.1),clothM(CLO[hr()*7|0],2),ax,2.42,az,fz?fz*.22:0,0,fx?-fx*.22:0); if(fx) am.rotation.set(0,Math.PI/2*fx,0,'YXZ'),am.rotation.x=.22; [-.85,.85].forEach(function(o2){ var g2=cyl(.04,2.25); add('wood',g2,ax+(fx?fx*.66:o2),1.12,az+(fz?fz*.66:o2)); }); }
      /* 바깥 돌계단: 정말로 걸어 올라갈 수 있음 */
      var n=Math.ceil(H/.29), run=.33, len=n*run, sw=1.0, done=false; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(s){ if(done||(s[0]&&s[0]===fx)||(s[1]&&s[1]===fz)) return; [1,-1].forEach(function(dir){ if(done) return; var along=s[0]?d:w, st=-dir*along/2, a0=st, a1=st+dir*0, x0,x1,z0,z1, off=(s[0]?w:d)/2+sw/2+.02, lo=Math.min(st+dir*(along-len)-(0),st+dir*along), hi2=lo+len; if(len>along+1.6) return; lo=dir>0?along/2-len:-along/2; hi2=lo+len;
          if(s[0]){ x0=x+s[0]*off-sw/2; x1=x0+sw; z0=z+lo; z1=z+hi2; } else { z0=z+s[1]*off-sw/2; z1=z0+sw; x0=x+lo; x1=x+hi2; }
          var ent=dir>0?-1.3:0, ext=dir>0?0:1.3; if(!free(s[0]?x0:x0+ent,s[0]?x1:x1+ext,s[0]?z0+ent:z0,s[0]?z1+ext:z1,self,.15)) return; done=true;
          for(var q=0;q<n;q++){ var hh=(q+1)*H/n, c0=dir>0?lo+(q+.5)*run:hi2-(q+.5)*run, sx=s[0]?x+s[0]*off:x+c0, sz=s[0]?z+c0:z+s[1]*off; add(mk,bx(s[0]?sw:run,hh-.07,s[0]?run:sw),sx,(hh-.07)/2,sz); add('roof',bx(s[0]?sw+.08:run+.05,.09,s[0]?run+.05:sw+.08),sx,hh-.045,sz); boxes.push({x0:sx-(s[0]?sw:run)/2,x1:sx+(s[0]?sw:run)/2,z0:sz-(s[0]?run:sw)/2,z1:sz+(s[0]?run:sw)/2,h:hh,top:hh}); }
          (function(){ var pt=function(q2){ var c1=dir>0?lo+(q2+.5)*run:hi2-(q2+.5)*run; return s[0]?[x+s[0]*off,z+c1]:[x+c1,z+s[1]*off]; }, e=pt(n-1); RW.stairs.push({h:H,p:[pt(-2.6),e,s[0]?[e[0]-s[0]*1.5,e[1]]:[e[0],e[1]-s[1]*1.5]]}); })();
          RW.roofs[RW.roofs.length-1].st=1; }); }); });
    /* 우물 */
    [[0,1.32,.9]].forEach(function(){ var o=scene.children.filter(function(q){ return q.isGroup&&q.position.length()<.01&&q.children.some(function(e2){ return e2.geometry&&/Torus/.test(e2.geometry.type); }); })[0]; if(o) o.children.forEach(function(e2){ if(!/Circle/.test(e2.geometry.type)) e2.visible=false; else { e2.position.y=.42; e2.scale.setScalar(.99); e2.material.color.setHex(0x16292c); e2.material.emissiveIntensity=.03; e2.children.forEach(function(c9){ if(c9.material) c9.material.opacity=.05; }); } }); });
    var wg=new THREE.LatheGeometry([[1.38,0],[1.35,.82],[1.31,.86],[1.02,.86],[.98,.82],[.98,-.2]].map(function(p){ return new THREE.Vector2(p[0],p[1]); }),30); add('w0',wg,0,.02,0);
    [-1.2,1.2].forEach(function(o2){ add('wood',bx(.17,2.5,.17),o2,1.25,0); }); add('wood',bx(2.9,.18,.18),0,2.5,0); var wr=cyl(.1,2.1,10); wr.rotateZ(Math.PI/2); add('reed',wr,0,1.95,0); add('reed',cyl(.018,1.0,5),.1,1.5,0); prop('bucket',.1,.72,0,.85,.4); prop('bucket',1.7,0,.7,1,2); prop('vaseT',-1.75,0,.6,2.2,1); prop('vaseT',-1.95,0,-.2,1.6,3); prop('tub',1.8,0,-.7,1.5,0);
    /* 시장 */
    [-8,-3,3,8,13].forEach(function(sx,si){ var o=scene.children.filter(function(q){ return q.isGroup&&q.position.x===sx&&q.position.z===-12.5; })[0]; if(o) o.visible=false; var z0=-12.5, cc=CLO[si%5], T=.88;
      [[-1.6,-1.15,2.25],[1.6,-1.15,2.25],[-1.6,1.15,2.72],[1.6,1.15,2.72]].forEach(function(p){ add('wood',cyl(.06,p[2]),sx+p[0],p[2]/2,z0+p[1]); }); [[-1.15,2.25],[1.15,2.72]].forEach(function(p){ var g2=cyl(.045,3.5); g2.rotateZ(Math.PI/2); add('wood',g2,sx,p[1],z0+p[0]); });
      cloth(sagCloth(3.6,2.75,.26),clothM(cc,4),sx,2.5,z0,-.2,0,0); var vl=new THREE.PlaneGeometry(3.6,.34,18,1), vp=vl.attributes.position; for(i=0;i<vp.count;i++){ vp.setZ(i,Math.sin(vp.getX(i)*7)*.035); if(vp.getY(i)<0) vp.setY(i,-.17-.08*Math.abs(Math.sin(vp.getX(i)*2.6))); } vl.computeVertexNormals(); cloth(vl,clothM(cc,4),sx,2.6,z0+1.36);
      add('wood',bx(3.0,.07,1.15),sx,T,z0-.2); [-1.3,1.3].forEach(function(o2){ add('wood',bx(.1,T,1.0),sx+o2,T/2,z0-.2); }); add('woodD',bx(2.6,.62,.05),sx,.5,z0+.3); var dr=new THREE.PlaneGeometry(1.1,.5,8,1); cloth(dr,clothM(CLO[(si+3)%7],2),sx+(si%2?.7:-.7),T-.2,z0+.39);
      var y=T+.036, j2; function heap(k2,cx,cz,n,r,s,ex){ for(var i=0;i<n;i++){ var a=i*2.4, rr=r*Math.sqrt((i%Math.ceil(n*.65))/(n*.65)); prop(k2,sx+cx+Math.cos(a)*rr,y+(i>=n*.65?s*.075:0)+.05,z0+cz+Math.sin(a)*rr,s,i*1.7,ex); } }
      if(si===0){ [[-1.0,-.2],[0,-.2],[1.0,-.2]].forEach(function(p,j){ prop('basket',sx+p[0],y,z0+p[1],1.9,.05); heap(['pome','apple','onion'][j],p[0],p[1],14,.24,1.05); }); prop('basket2',sx+1.9,0,z0+.8,2.2,.4); }
      if(si===1){ [[-.95,-.15,0x4d5a22],[0,-.15,0x3b2438],[.95,-.15,0x7a8a3a]].forEach(function(p){ prop('basket',sx+p[0],y,z0+p[1],1.8,.05); heap('berry',p[0],p[1],46,.26,.32,{c:p[2]}); }); prop('vaseT',sx-1.9,0,z0+.7,2.8,1); prop('vaseT',sx-1.9,0,z0+.1,2.1,2); }
      if(si===2){ for(j2=0;j2<16;j2++) prop('bun',sx-1.15+(j2%6)*.42+(j2>11?.2:0),y+(j2>11?.10:0),z0-.45+Math.floor(j2%12/6)*.42+(j2>11?.2:0),2.6,j2*2,{c:[0xd9a765,0xc98f4e,0xe2b878][j2%3]}); prop('basket2',sx-1.95,0,z0+.6,2.4,.3); }
      if(si===3){ prop('pot',sx-1.0,y,z0-.2,.85,.3); prop('vaseT',sx-.3,y,z0-.3,1.3,.3); prop('vase2T',sx+.05,y,z0-.1,1.2,2); prop('bowl',sx+.5,y,z0-.2,1.3,0); for(j2=0;j2<5;j2++) prop('bun',sx+1.0+(j2%2)*.26,y+(j2>3?.11:0),z0-.5+(j2%4>1?.3:0),2.7,j2,{c:0xf4ead0,sy:.9}); prop('tub',sx+1.95,0,z0+.6,1.4,0); }
      if(si===4){ for(j2=0;j2<8;j2++){ var fb=bx(.42,.07,.34); var fm=mesh(fb,clothM(CLO[j2%7],2),sx-1.1+(j2%4)*.5,y+.035+(j2>3?.075:0),z0-.25); fm.rotation.y=(rs()-.5)*.3; } for(j2=0;j2<4;j2++){ var gm=new THREE.PlaneGeometry(.62,1.15,8,8), gp=gm.attributes.position; for(i=0;i<gp.count;i++) gp.setZ(i,Math.sin(gp.getX(i)*16+j2)*.045*(0.6-gp.getY(i))); gm.computeVertexNormals(); cloth(gm,clothM(CLO[(j2*2+1)%7],1.5),sx-1.1+j2*.72,1.62,z0-1.1); } } });
    boxes.forEach(function(b){ if(b.top==null) b.top=b.h; });
    /* 빨랫줄 */
    [[-14.2,-5.2,-14.2,3.4],[16.8,14.6,13.0,18.4],[-12.4,19.4,-8.2,20.4]].forEach(function(l,li){ var dx=l[2]-l[0], dz=l[3]-l[1], L=Math.hypot(dx,dz), ry=Math.atan2(-dz,dx), rp=cyl(.012,L,4); rp.rotateZ(Math.PI/2); add('reed',rp,(l[0]+l[2])/2,2.75,(l[1]+l[3])/2,ry); [0,1].forEach(function(e2){ add('wood',cyl(.05,2.8),l[0]+dx*e2,1.4,l[1]+dz*e2); }); for(var i2=1;i2<L-.6;i2+=1.15){ var gm=new THREE.PlaneGeometry(.85,1.05,8,6), gp=gm.attributes.position; for(i=0;i<gp.count;i++) gp.setZ(i,Math.sin(gp.getX(i)*11+i2)*.05); gm.computeVertexNormals(); cloth(gm,clothM(CLO[(li*3+Math.round(i2))%7],i2%2<1?0:2),l[0]+dx*i2/L,2.22,l[1]+dz*i2/L,0,ry); } });
    /* 돌담: 들판과 언덕 층계밭 */
    function dryWall(P){ for(var i=1;i<P.length;i++){ var a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]), ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]), n=Math.max(1,Math.round(L/1.1)); for(var j=0;j<n;j++){ var t=(j+.5)/n, x=a[0]+(b[0]-a[0])*t, z=a[1]+(b[1]-a[1])*t, hh=.72+rs()*.2, y=hAt(x,z), ge=new THREE.BoxGeometry(L/n+.12,hh+.6,.46+rs()*.1,2,2,1), p=ge.attributes.position; for(var q=0;q<p.count;q++){ var sd=Math.sin(p.getX(q)*7+p.getY(q)*5+x)*.05; p.setZ(q,p.getZ(q)*(1-.28*Math.max(0,p.getY(q)/hh))+sd*.6); if(p.getY(q)>0) p.setY(q,p.getY(q)+sd); } ge.computeVertexNormals(); add('w1',ge,x,y+hh/2-.3,z,ry); if(rs()<.5) ROCK[j%3].push({x:x+rs()*.6-.3,z:z+rs()*1.4-.7,y:y-.03,s:.22+rs()*.3,ry:rs()*6}); circles.push({x:x,z:z,r:.42,low:y+hh}); } } }
    [[[12.5,30],[17,31],[22,30.5],[27,29]],[[-12,31],[-17,32.5],[-22,33]],[[-36,-24],[-43,-22.5],[-49,-25]],[[36,-29],[42,-28],[49,-30]]].forEach(dryWall);
    for(i=0;i<20;i++){ var a0=i/20*6.283+.13, r0=68+(i%3)*14; if(Math.abs(Math.sin(a0))<.16||(Math.abs(Math.cos(a0))<.14&&Math.sin(a0)<0)) continue; var pts=[]; for(k=0;k<5;k++){ var aa=a0+k*3.4/r0; pts.push([Math.cos(aa)*r0,Math.sin(aa)*r0]); } dryWall(pts); }
    [N1,W1,E1].forEach(function(q){ ribbon(q.filter(function(p){ return Math.hypot(p[0],p[1])>23; }),2.3,hAt); });
    flush();
    /* 언덕의 올리브밭·덤불·바위 */
    var FAR=[], t2; for(i=0,t2=0;i<150&&t2<1500;t2++){ var a=rs()*6.283, r=64+Math.pow(rs(),.8)*150, x=Math.cos(a)*r, z=Math.sin(a)*r, y=hAt(x,z), sl=Math.abs(hAt(x+1,z)-y)+Math.abs(hAt(x,z+1)-y); if(sl>.7||RW.splat(x,z)[0]>.3||Math.hypot(x-VAL.x,z-VAL.z)<50||Math.hypot(x-HALL.x,z-HALL.z)<26||Math.hypot(x-INT.x,z-INT.z)<22) continue; FAR.push({x:x,z:z,y:y-.16,s:.7+rs()*.55,ry:rs()*6.28}); if(r<WR+4) circles.push({x:x,z:z,r:.42}); i++; }
    var CYP=[]; model('treeFar',function(p){ plant(p,FAR,{leaf:0xf6f2d2,wind:.004,cast:1,glow:.16,far:330}); });
    for(i=0;i<260;i++){ a=rs()*6.283; r=60+rs()*170; x=Math.cos(a)*r; z=Math.sin(a)*r; if(RW.splat(x,z)[0]>.3||Math.hypot(x-VAL.x,z-VAL.z)<44||Math.hypot(x-HALL.x,z-HALL.z)<24||Math.hypot(x-INT.x,z-INT.z)<20) continue; y=hAt(x,z); if(rs()<.55) BUSH[i%2].push({x:x,z:z,y:y-.05,s:.5+rs()*.7,ry:rs()*3}); else { var s=.5+rs()*rs()*3.2; ROCK[i%3].push({x:x,z:z,y:y-.12*s,s:s,ry:rs()*6}); if(s>1.1&&r<WR+4) circles.push({x:x,z:z,r:s*.42}); } }
    /* 풀과 꽃 */
    var GN=LOW?3200:9500, GL=[[],[],[]], F1=[], F2=[]; for(i=0,t2=0;i<GN&&t2<GN*9;t2++){ a=rs()*6.283; r=Math.sqrt(rs())*(LOW?95:128); x=Math.cos(a)*r; z=Math.sin(a)*r; sp=RW.splat(x,z); if(sp[0]>.34||sp[2]>.2) continue; if(rs()>.10+sp[1]*1.05) continue; if(r<63&&(function(){ for(var i=0;i<boxes.length;i++){ var b=boxes[i]; if(x>b.x0-.2&&x<b.x1+.2&&z>b.z0-.2&&z<b.z1+.2) return true; } return false; })()) continue;
      y=r>58?hAt(x,z):0; q={x:x,z:z,y:y-.02,s:.55+rs()*.75,ry:rs()*3.14}; var gk=sp[1]>.55?(rs()<.55?1:rs()<.6?0:2):(rs()<.5?0:2); if(gk===1) q.c=[0xdfe6b0,0xf4ecc0,0xcfe0a0][i%3]; else q.c=[0xffffff,0xfff0c8,0xf2dca8][i%3]; GL[gk].push(q); if(sp[1]>.5&&rs()<.055) (rs()<.45?F1:F2).push({x:x+.4,z:z,y:y,s:.8+rs()*.5,ry:rs()*3}); i++; }
    for(k=0;k<3;k++) cards(k,GL[k],LOW?42:72); cards(3,F1,60); cards(4,F2,60);
    /* 벽 밑 잡풀 */
    var WD=[]; HS.forEach(function(h){ for(var i=0;i<9;i++){ var s2=rs()*4|0, u=rs()-.5, x=h[0]+(s2<2?(s2?1:-1)*(h[2]/2+.16):u*h[2]), z=h[1]+(s2<2?u*h[3]:(s2>2?1:-1)*(h[3]/2+.16)); WD.push({x:x,z:z,y:-.03,s:.35+rs()*.4,ry:rs()*3,c:0xf2e2b4}); } }); cards(2,WD,60);
    model('rubble',function(p){ plant(p,[[-25,-4],[27,16],[-12,-30],[36,-14],[-34,22],[16,-34]].map(function(q){ return {x:q[0],z:q[1],y:-.10,s:.6,ry:q[0]}; }),{cast:0,color:0xe9dcc4}); });
    /* 소품 심기 */
    var berryG=new THREE.SphereGeometry(.05,7,6), berry=[{geo:berryG,mat:new THREE.MeshStandardMaterial({roughness:.45})}]; berry[0].wmat=berry[0].mat;
    prop('firepit',-6.2,0,29.6,.85,0); prop('table',11.2,0,5.8,1.15,.4); prop('stool',10.2,0,5.2,1.8,1); prop('stool',12.2,0,6.6,1.8,2); prop('bowl',11.2,.93,5.8,1,0); prop('vase2T',11.5,.93,5.6,.8,0);
    RW.props=props; RW.trees=TREES;
    for(k in props) (function(k){ var L=props[k]; if(k==='berry'){ L.forEach(function(q){ q.y+=.075; q.s*=1.3; }); plant(berry,L,{cast:0,far:40}); return; } var src=k==='vaseT'?'vase':k==='vase2T'?'vase2':k; model(src,function(p){ plant(p.map(function(e2){ return {geo:e2.geo,mat:e2.mat}; }),L,{cast:1,far:75,color:/T$/.test(k)?0x9a5630:null,rough:/T$/.test(k)?.88:.8}); }); })(k);
    MR0=MR;
  }
  var MR0=MR;
  /* 다른 인물들의 땅: 남은 옛 재질의 색을 새 빛에 맞추고, 원뿔 풀을 진짜 풀로 바꾼다 */
  { var OG=[[],[]], om=new THREE.Matrix4(), op=new THREE.Vector3(), oq=new THREE.Quaternion(), os=new THREE.Vector3(), seenM={}, figs=[]; (makeFigure.all||[]).forEach(function(f){ figs.push(f.g); });
    scene.traverse(function(o){ if(!V&&!RW.lands&&o.isInstancedMesh&&o.geometry.type==='ConeGeometry'&&o.visible&&!o.userData.rw){ for(var i=0;i<o.count;i++){ o.getMatrixAt(i,om); om.premultiply(o.matrixWorld); om.decompose(op,oq,os); if(Math.hypot(op.x,op.z)<60&&where!=='village') continue; OG[i%2].push({x:op.x,z:op.z,y:0,s:.5+rs()*.6,ry:rs()*3,c:i%3?0xe8e4b8:0xf4ecc0}); } o.visible=false; } });
    if(OG[0].length) cards(0,OG[0],LOW?40:70); if(OG[1].length) cards(2,OG[1],LOW?40:70);
    scene.traverse(function(o){ if(!o.isMesh||o.isSkinnedMesh||o.userData.rw) return; if(V){ o.getWorldPosition(op); if(Math.hypot(op.x,op.z)<128) return; } var m=o.material; if(!m||!m.color||seenM[m.uuid]||m.type==='MeshBasicMaterial'||m.onBeforeCompile.toString().length>60) return; for(var q=o;q;q=q.parent) if(figs.indexOf(q)>=0) return; seenM[m.uuid]=1; m.color.convertSRGBToLinear(); if(m.transparent&&m.map) m.opacity*=.55; }); }
  /* 매 프레임 */
  RW.update=function(dt){ TIME.value+=dt; if(RW.landUpdate) RW.landUpdate(dt); if(!RW._t||(RW._t-=dt)<=0){ RW._t=.25; if(!V&&!RW.near2){ RW.near2=function(x,z){ var b=null,bd=1e9; for(var id in AREAS){ var A=AREAS[id]; if(A.room) continue; var d=Math.hypot(x-A.x,z-A.z); if(d<bd){ bd=d; b=id; } } return b; }; CELLS.forEach(function(c){ c.own=RW.near2(c.x,c.z); }); } var me=V?null:RW.near2(camera.position.x,camera.position.z); for(var i=0;i<CELLS.length;i++){ var c=CELLS[i]; c.m.visible=(V||c.own===me)&&Math.hypot(c.x-camera.position.x,c.z-camera.position.z)<c.far*(RW.near||1)+20; } }
    if(V){ var far=Math.hypot(P.x,P.z)>64&&!inside; MR=far?126:62; } };
})();
