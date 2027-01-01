
/* Corps 3D du planner. D'après « Gym planner » de @jafari.ai.
   Anatomie : BodyParts3D, (c) The Database Center for Life Science, licence CC Attribution 4.0 International, modifiée.
   Changements : corps dans un fichier à part (corps.bin), jambes séparées en 5 groupes, finesse d'image qui s'adapte au téléphone. */
import * as T from './three.module.min.js';
import * as M from './mouvement.js';
import { geste, CONSIGNES } from './gestes.js';
window.Gestes = { geste, CONSIGNES };
// body.bin -> typed arrays
async function loadBody(buf){
 const raw=new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
 const hl=raw[0]|raw[1]<<8|raw[2]<<16,meta=JSON.parse(new TextDecoder().decode(raw.subarray(4,4+hl)));let p=4+hl;const out={};
 const u16=n=>{const a=new Uint16Array(n);for(let i=0;i<n;i++)a[i]=raw[p+i]|raw[p+n+i]<<8;p+=2*n;return a},uz=v=>v&1?-(v+1>>1):v>>1;
 for(const k in meta){const m=meta[k],n=m.v,pos=new Float32Array(n*3),nor=new Float32Array(n*3);
  for(let c=0;c<3;c++){const a=u16(n);let s=0;for(let i=0;i<n;i++){s+=uz(a[i]);pos[i*3+c]=m.lo[c]+s*m.q}}
  const o=[u16(n),u16(n)];let sx=0,sy=0;for(let i=0;i<n;i++){sx+=uz(o[0][i]);sy+=uz(o[1][i]);let x=sx/511,y=sy/511,z=1-Math.abs(x)-Math.abs(y);if(z<0){const t=x;x=(1-Math.abs(y))*(t>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1)}const l=Math.hypot(x,y,z)||1;nor[i*3]=x/l;nor[i*3+1]=y/l;nor[i*3+2]=z/l}
  const g={pos,nor};if(m.ao){const a=new Uint8Array(n);let s=0;for(let i=0;i<n;i++){s=s+raw[p+i]&255;a[i]=s}p+=n;g.ao=a}
  if(m.w){const w=[new Uint8Array(n*3),new Uint8Array(n*3)];for(let c=0;c<6;c++){let s=0;const t=w[c/3|0],d=c%3;for(let i=0;i<n;i++){s=s+raw[p+i]&255;t[i*3+d]=s}p+=n}g.w=w}
  if(m.fu){const a=u16(n),f=new Float32Array(n);let s=0;for(let i=0;i<n;i++){s+=uz(a[i]);f[i]=s*.5}g.fu=f}
  for(let i=0;i<n;i++)if(pos[i*3]>-1e-4)pos[i*3]=3e-4;
  const c=u16(m.t*3),idx=n>65535?new Uint32Array(m.t*3):new Uint16Array(m.t*3);let hw=0;for(let i=0;i<idx.length;i++){const v=hw-c[i];idx[i]=v;if(!c[i])hw++}g.idx=idx;out[k]=g}
 return out}
const L=(()=>{
// shared light: a dark studio with one big soft box, two rim strips and a low fill
const STUDIO=`
uniform float uT,uLv,uK,uAmp,uSleep,uRefl,uY;
#define WY (vW.y-uY)
uniform vec3 uEmber,uEmber2,uHot;uniform float uM[10];
float box(vec3 d,vec3 c,vec3 u,vec3 v,vec2 s,float e){float t=dot(d,c);if(t<=.02)return 0.;vec2 p=abs(vec2(dot(d,u),dot(d,v))/t);vec2 q=1.-smoothstep(s-e,s+e,p);return q.x*q.y*smoothstep(.02,.35,t);}
vec3 studio(vec3 d,float r){float e=.05+r*1.05;vec3 c=vec3(0.);
 c+=vec3(1.,.975,.94)*1.5*box(d,normalize(vec3(-.5,.86,.42)),normalize(vec3(.64,0.,.77)),normalize(vec3(-.66,-.60,.55)),vec2(.60,.50),e);
 c+=vec3(.78,.88,1.)*2.3*box(d,normalize(vec3(-.90,.16,-.44)),normalize(vec3(.44,0.,-.90)),vec3(0,1,0),vec2(.15,1.7),e*.7);
 c+=vec3(.88,.94,1.)*2.6*box(d,normalize(vec3(.93,.20,-.38)),normalize(vec3(-.38,0.,-.93)),vec3(0,1,0),vec2(.15,1.7),e*.7);
 c+=vec3(.45,.54,.70)*.35*box(d,normalize(vec3(.86,.2,.55)),normalize(vec3(.54,0.,-.84)),vec3(0,1,0),vec2(.25,1.1),e*1.3);
 c+=mix(vec3(.012,.014,.019),vec3(.050,.058,.075),smoothstep(-.3,1.,d.y));return c;}
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
vec2 n1(float x){float i=floor(x),f=x-i,a=h1(i),b=h1(i+1.);return vec2(mix(a,b,f*f*(3.-2.*f)),(b-a)*6.*f*(1.-f));}
float caus(vec2 p,float t){float a=0.;for(int i=0;i<3;i++){float f=float(i);vec2 q=p*(1.+f*.6)+vec2(sin(t*.5+p.y*1.7+f*2.),cos(t*.43+p.x*1.9-f));a+=abs(sin(q.x+sin(q.y+t*.3))*cos(q.y*1.1-t*.25));}return pow(clamp(1.-a/2.1,0.,1.),3.);}
float level(vec3 p){return uLv+(.0012+uAmp)*sin(p.x*30.+uT*2.1)+(.0010+uAmp*.8)*sin(p.z*38.-uT*1.6)+uAmp*2.2*sin(uT*5.+p.x*7.);}
vec3 absorb(float d){return exp(-vec3(2.6,.75,.30)*(.22+d*.95));}
`;
const BODY_VS=`uniform float uT;vec3 br(vec3 p,vec3 n){float k=exp(-pow((p.y-1.21)/.13,2.))*smoothstep(.24,.12,abs(p.x));return p+n*k*(.0016+.0016*sin(uT*1.35));}attribute float ao,fu,mu;uniform float uS[80];varying float vS;varying vec3 vR;attribute vec3 w0,w1;varying vec3 vN,vW;varying float vA,vF;varying vec3 a0,a1;varying vec4 a2;
// jambes : ischios, fessiers, adducteurs, mollets ; le reste est le quadriceps
vec4 jambe(vec3 p){float mo=1.-smoothstep(.45,.47,p.y),re=1.-mo,
 fe=re*smoothstep(.722,.748,p.y)*(1.-smoothstep(-.030,-.004,p.z));re-=fe;
 float is=re*(1.-smoothstep(-.022,-.004,p.z));re-=is;
 float bx=-.034-.22*(p.y-.55),ad=re*smoothstep(bx-.012,bx+.008,p.x)*smoothstep(.53,.60,p.y)*(1.-smoothstep(.036,.054,p.z));
 return vec4(is,fe,ad,mo);}
void main(){vR=position;vS=uS[int(mu+.5)];vec4 w=modelMatrix*vec4(br(position,normal),1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vA=ao;vF=fu;a0=w0;a2=jambe(position)*w1.z;a1=vec3(w1.xy,w1.z-dot(a2,vec4(1.)));gl_Position=projectionMatrix*viewMatrix*w;}`;
/* relief des muscles de l'avant-bras, lu dans une image enroulée autour du bras : hauteur, fibres, creux */
const BODY_FS=STUDIO+`varying vec3 vR;uniform sampler2D tAv;uniform vec2 uAvY;uniform vec4 uAvX,uAvZ;uniform float uAv;
varying vec3 vN,vW;varying float vA,vF;varying vec3 a0,a1;varying vec4 a2;uniform vec3 uSkin;uniform float uFade,uFib,uVoile;varying float vS;
void main(){vec3 n0=normalize(vN),v=normalize(cameraPosition-vW);
 // fibres: fine ridges that run along each muscle
float cov=clamp(a0.x+a0.y+a0.z+a1.x+a1.y+a1.z+dot(a2,vec4(1.)),0.,1.);vec2 df=vec2(dFdx(vF),dFdy(vF));float fw=length(df),ok=cov*(1.-smoothstep(5.,9.,fw));
 vec2 A=n1(vF*.42),B=n1(vF*.17+9.),C=n1(vF*1.1+31.);
 float av=0.,creux=0.;vec2 dha=vec2(0.);
 if(uAv>.5&&vR.x<-.18&&vR.y<uAvY.y&&vR.y>uAvY.x){float y=vR.y-.9;vec4 q=vec4(1.,y,y*y,y*y*y);float th=atan(vR.z-dot(q,uAvZ),vR.x-dot(q,uAvX));
  av=smoothstep(.822,.845,vR.y)*(1.-smoothstep(.952,.985,vR.y));vec2 uv=vec2(th/6.28318531,(vR.y-uAvY.x)/(uAvY.y-uAvY.x)),ux=dFdx(uv),uy=dFdy(uv);ux.x-=floor(ux.x+.5);uy.x-=floor(uy.x+.5);
  vec3 t=textureGrad(tAv,uv,ux,uy).xyz,tx=textureGrad(tAv,uv+ux,ux,uy).xyz,ty=textureGrad(tAv,uv+uy,ux,uy).xyz;dha=vec2(tx.x-t.x,ty.x-t.x)*1.5*av;creux=t.z*av;
  vec2 dg=vec2(tx.y-t.y,ty.y-t.y);float fl=length(dg);if(av>.01){float m=step(.5,av);if(m>.5){df=dg;fw=fl;ok=av*(1.-smoothstep(2.,4.,fl));A=n1(t.y*.42);B=n1(t.y*.17+9.);C=n1(t.y*1.1+31.);}cov=max(cov,av);}}
 float wa=.62*(1.-smoothstep(.45,1.2,fw*.42)),wb=1.-smoothstep(.45,1.2,fw*.17),wc=.22*(1.-smoothstep(.4,1.,fw*1.1));
 float hf=(A.x*wa+B.x*wb+C.x*wc)*ok,hd=clamp((A.y*wa*.42+B.y*wb*.17+C.y*wc*1.1),-.6,.6)*ok;
 vec3 px=dFdx(vW),py=dFdy(vW),r1=cross(py,n0),r2=cross(n0,px);float det=dot(px,r1);vec2 dh=(hd*df*.00095+dha)*uFib;vec3 n=normalize(abs(det)*n0-sign(det)*(dh.x*r1+dh.y*r2));if(!(dot(n,n)>.5))n=n0;
 float nv=clamp(dot(n,v),0.,1.);float ao=pow(vA,1.55)*mix(1.,.16,creux);
 vec3 k=normalize(vec3(-.46,.80,.50));float wrap=clamp((dot(n,k)+.18)/1.18,0.,1.);wrap=wrap*wrap;float side=clamp(dot(n,normalize(vec3(.9,.15,.35))),0.,1.);
 vec3 dif=uSkin*(vec3(1.,.97,.93)*wrap*1.25+vec3(.36,.48,.72)*side*side*.28+mix(vec3(.018,.02,.028),vec3(.085,.098,.125),n.y*.5+.5));
 vec3 r=reflect(-v,n);float f=.04+.96*pow(1.-nv,5.);vec3 sp=studio(r,.52)*.8+studio(r,.20)*.20*cov;
 vec3 c=dif*mix(.04,1.,ao)+sp*(f*.85+mix(.055,.085,cov))*mix(.05,1.,ao);
 // trained muscle: heat from the inside, bright in the belly, deep red in the grooves
 float g=a0.x*uM[0]+a0.y*uM[1]+a0.z*uM[2]+a1.x*uM[3]+a1.y*uM[4]+a1.z*uM[5]+a2.x*uM[6]+a2.y*uM[7]+a2.z*uM[8]+a2.w*uM[9];g=clamp(max(g,vS),0.,1.);
 float b=smoothstep(.30,1.,vA)*(.42+.58*pow(nv,1.2));float fl=.80+.34*(hf-.6);float lit=.16+.98*wrap+.22*side*side;
 vec3 em=mix(uEmber2*.55,uEmber,smoothstep(.05,.75,b))*(.20+.92*b);em=mix(em,uHot,smoothstep(.62,1.15,b*lit)*.55);em*=fl*lit;
 float heat=smoothstep(.25,1.,g);vec3 hot=em*mix(.62,1.32,heat)*mix(vec3(1.05,.72,.62),vec3(1.),heat)+sp*(f*.8+.05)*ao;c=mix(c,hot,smoothstep(0.,.32,g)*.97);
 float hdz=smoothstep(1.40,1.50,abs(WY));c+=mix(vec3(.17,.12,.42),vec3(.62,.50,1.),pow(nv,1.6))*hdz*uSleep*(.10+.42*nv)*mix(.4,1.,ao);
 // under water: colour is absorbed with depth, light dances on top
float d=level(vW)-abs(WY);if(d>0.){vec3 ab=absorb(d);float up=clamp(n.y*.6+.5,0.,1.);vec3 u=c*mix(ab*mix(.86,1.08,vA),vec3(1.02,.86,.80),g*.80);
  u+=vec3(.002,.020,.044)*(.35+.9*exp(-d*3.))*(1.-g*.7)*mix(.25,1.,ao);u+=vec3(.42,.80,1.)*caus(vW.xz*22.+WY*7.,uT)*up*(.12+.42*exp(-d*2.6))*ao*(1.-g*.55);
  c=u+vec3(.45,.80,1.)*exp(-d*150.)*.10;}
 float o=1.;if(uRefl>0.){o=uRefl*exp(-abs(WY)*3.4);}
 gl_FragColor=vec4(c*uK,o*uFade*mix(.13+.3*pow(1.-nv,2.),1.,uVoile));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const GLASS_VS=`uniform float uT;vec3 br(vec3 p,vec3 n){float k=exp(-pow((p.y-1.21)/.13,2.))*smoothstep(.24,.12,abs(p.x));return p+n*k*(.0016+.0016*sin(uT*1.35));}varying vec3 vN,vW;void main(){vec4 w=modelMatrix*vec4(br(position,normal),1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
const GLASS_FS=STUDIO+`varying vec3 vN,vW;uniform float uFade,uRim;
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vW);float nv=clamp(abs(dot(n,v)),0.,1.);float f=.02+.98*pow(1.-nv,4.6);vec3 r=reflect(-v,n);
 vec3 c=studio(r,.10)*f*.80+studio(r,.16)*.012;float a=f*.30;float edge=pow(1.-nv,3.2);c+=vec3(.42,.54,.74)*edge*.13;a+=edge*.12;
 float d=level(vW)-WY;if(d>0.){float e2=pow(1.-nv,2.4);vec3 wc=mix(vec3(.10,.50,.80),vec3(.012,.10,.34),1.-exp(-d*1.7));c+=wc*(.004+e2*.60);a+=.02+e2*.55;}
 float m=exp(-pow(d*620.,2.));c+=vec3(.66,.92,1.)*m*.42*(.45+.55*pow(1.-nv,.6));a+=m*.25;
 c+=vec3(1.,.74,.36)*uRim*edge*.34;c+=vec3(.62,.50,1.)*uSleep*edge*smoothstep(1.40,1.52,WY)*.5;
 gl_FragColor=vec4(c*uK*uFade,clamp(a,0.,1.)*uFade);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
// top of the water: seen through the glass where the view ray enters above the water line
const SURF_FS=STUDIO+`varying vec3 vN,vW;uniform float uFade;uniform mat4 uPV;
void main(){float h=uLv+uY;vec3 v=vW-cameraPosition;if(WY>uLv||cameraPosition.y<h+.01)discard;vec3 q=cameraPosition+v*((h-cameraPosition.y)/v.y);vec4 cp=uPV*vec4(q,1.);gl_FragDepth=cp.z/cp.w*.5+.5;
 vec3 d=normalize(v);vec3 n=normalize(vec3(.06*cos(q.x*60.+uT*1.7)+.03*sin(q.z*90.+uT),1.,.05*sin(q.z*70.-uT*1.4)));vec3 r=reflect(d,n);float f=.05+.95*pow(1.-clamp(-dot(d,n),0.,1.),4.);
 vec3 c=vec3(.10,.40,.62)*.5+studio(r,.12)*f*.6;gl_FragColor=vec4(c*uK*uFade,.62*uFade);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const BACK_FS=`varying vec2 vU;uniform vec3 uC;uniform float uAsp;void main(){vec2 p=(vU-vec2(.5,.56))*vec2(uAsp,1.);float r=length(p*vec2(1.05,.86));vec3 c=mix(vec3(.0225,.0260,.0340),vec3(.0030,.0034,.0046),smoothstep(.0,.62,r));c+=uC*exp(-r*r*9.);
 float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.0016;gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
}`;
return{STUDIO,BODY_VS,BODY_FS,GLASS_VS,GLASS_FS,SURF_FS,BACK_FS}})();
const $c=document.getElementById('scene');let R;
try{R=new T.WebGLRenderer({canvas:$c,antialias:true,stencil:true,powerPreference:'high-performance'})}catch(e){document.body.classList.add('flat');dispatchEvent(new Event('gym'))}
if(R)start().catch(e=>{console.error(e);document.body.classList.add('flat')});
async function start(){
const{abs,sqrt,min,max,exp,sin,cos,hypot,PI}=Math,mix=(a,b,k)=>a+(b-a)*k,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,col=h=>new T.Color(h);
const small=min(innerWidth,innerHeight)<600,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.setPixelRatio(min(devicePixelRatio||1,2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.setClearColor(0x07080a);R.autoClear=true;
const S=new T.Scene,cam=new T.PerspectiveCamera(22,1,.1,60);
/* ---------- backdrop ---------- */
const bk={uC:{value:col('#000')},uAsp:{value:1}},glowTo=col('#000');
{const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthWrite:false,depthTest:false,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:L.BACK_FS,uniforms:bk}));m.renderOrder=-10;m.frustumCulled=false;S.add(m)}
/* ---------- the body: real muscles in a clear glass skin ---------- */
const D=await loadBody(await (await fetch('corps.bin')).arrayBuffer());
const geo=g=>{const b=new T.BufferGeometry(),n=g.pos.length/3;b.setAttribute('position',new T.BufferAttribute(g.pos,3));b.setAttribute('normal',new T.BufferAttribute(g.nor,3));if(g.ao){b.setAttribute('ao',new T.BufferAttribute(g.ao,1,true));b.setAttribute('w0',new T.BufferAttribute(g.w[0],3,true));b.setAttribute('w1',new T.BufferAttribute(g.w[1],3,true));b.setAttribute('fu',new T.BufferAttribute(g.fu||new Float32Array(n),1))}b.setIndex(new T.BufferAttribute(g.idx,1));b.boundingSphere=new T.Sphere(new T.Vector3(0,.85,0),1.3);return b};
/* les muscles un par un : un numéro par point du corps, et la forme entière des muscles profonds (muscles.bin) */
const MM={n:null,f:{},c:{}};
try{const q=new Uint8Array(await new Response((await fetch('muscles.bin')).body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),dv=new DataView(q.buffer),hl=dv.getUint32(0,true),h=JSON.parse(new TextDecoder().decode(q.subarray(4,4+hl)));let p=4+hl;
 if(h.n===D.body.pos.length/3){MM.n=q.slice(p,p+h.n);p+=h.n+(h.n&1);for(const[id,v,t]of h.m){MM.f[id]={p,v,t,h,q};p+=v*6+t*6}
  /* centre, taille et côté visible de chaque muscle, pour le zoom */
  const P=D.body.pos,N=D.body.nor,A={};for(let i=0;i<h.n;i++){const k=MM.n[i];if(!k)continue;const a=A[k]??={n:0,lo:[9,9,9],hi:[-9,-9,-9],u:[0,0,0]};a.n++;for(let c=0;c<3;c++){a.lo[c]=min(a.lo[c],P[i*3+c]);a.hi[c]=max(a.hi[c],P[i*3+c]);a.u[c]+=N[i*3+c]}}MM.c=A}
}catch(e){console.warn('muscles',e)}
const forme=id=>{const f=MM.f[id];if(!f)return null;if(f.g)return f.g;const dv=new DataView(f.q.buffer),pos=new Float32Array(f.v*3),ix=new Uint16Array(f.t*3);for(let c=0;c<3;c++)for(let i=0;i<f.v;i++)pos[i*3+c]=f.h.lo[c]+dv.getUint16(f.p+(c*f.v+i)*2,true)*f.h.q;const o=f.p+f.v*6;for(let c=0;c<3;c++)for(let i=0;i<f.t;i++)ix[i*3+c]=dv.getUint16(o+(c*f.t+i)*2,true);
 const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(pos,3));b.setIndex(new T.BufferAttribute(ix,1));b.computeVertexNormals();b.computeBoundingBox();return f.g=b};
/* relief de l'avant-bras (avantbras.bin, fait par outils/avantbras.py) */
const AV={tAv:{value:null},uAv:{value:0},uAvY:{value:new T.Vector2(0,1)},uAvX:{value:new T.Vector4},uAvZ:{value:new T.Vector4}};
try{const q=new Uint8Array(await new Response((await fetch('avantbras.bin')).body.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()),hl=new DataView(q.buffer).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(q.subarray(4,4+hl))),n=h.u*h.v,o=4+hl,m=n*3,px=new Uint16Array(n*4),k=[1e-5,1/16,1/60],b=[-.005,0,0],li=new Int32Array(h.u),F=T.DataUtils.toHalfFloat;
 for(let c=0;c<3;c++){li.fill(0);for(let y=0;y<h.v;y++){let a=0;for(let x=0;x<h.u;x++){const i=c*n+y*h.u+x;a=a+(q[o+i]|q[o+m+i]<<8)&65535;const v=li[x]=li[x]+a&65535;px[(y*h.u+x)*4+c]=F(v*k[c]+b[c])}}}
 const t=new T.DataTexture(px,h.u,h.v,T.RGBAFormat,T.HalfFloatType);t.wrapS=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;AV.tAv.value=t;AV.uAv.value=1;AV.uAvY.value.fromArray(h.y);AV.uAvX.value.fromArray(h.x[0]);AV.uAvZ.value.fromArray(h.x[1])}catch(e){console.warn('avant-bras',e)}
const Gb=geo(D.body),Gg=geo(D.glass),Lb=geo(D.lbody),Lg=geo(D.lglass),PV={value:new T.Matrix4};
const uni=()=>({uT:{value:0},uK:{value:1},uAmp:{value:0},uSleep:{value:0},uRefl:{value:0},uY:{value:0},uLv:{value:-.1},uEmber:{value:col('#ff6a1f')},uEmber2:{value:col('#8f1206')},uHot:{value:col('#ffc27a')},uM:{value:Array(10).fill(0)},uSkin:{value:col('#7f8590')},uS:{value:new Float32Array(80)},uVoile:{value:1},uFade:{value:0},uFib:{value:1},...AV,uRim:{value:0},uPV:PV});
const over={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor};
function person(lite){const U=uni(),g=new T.Group,sh=(v,f,o)=>new T.ShaderMaterial({uniforms:U,vertexShader:v,fragmentShader:f,...o});if(lite)U.uFib.value=0;
 const bm=sh(L.BODY_VS,L.BODY_FS,{side:T.DoubleSide,transparent:true}),gm=sh(L.GLASS_VS,L.GLASS_FS,{side:T.FrontSide,...over}),
 st=sh(L.GLASS_VS,'varying vec3 vN,vW;uniform float uLv,uY;void main(){if(vW.y-uY>uLv)discard;gl_FragColor=vec4(0.);}',{colorWrite:false,depthWrite:false,transparent:true,stencilWrite:true,stencilRef:1,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp}),
 sm=sh(L.GLASS_VS,L.SURF_FS,{side:T.BackSide,transparent:true,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc});
 for(const s of[1,-1]){const add=(q,m,o)=>{const b=new T.Mesh(q,m);b.scale.x=s;b.renderOrder=o;b.frustumCulled=false;g.add(b)};add(lite?Lb:Gb,bm,0);if(!lite){add(Gg,st,2);add(Gg,sm,3)}add(lite?Lg:Gg,gm,4)}
 g.U=U;return g}
const hero=person(0);S.add(hero);if(MM.n)Gb.setAttribute('mu',new T.BufferAttribute(MM.n,1));
/* muscle profond, dessiné devant le corps devenu transparent */
const PU={uO:{value:0},uL:hero.U.uT},PM=new T.ShaderMaterial({uniforms:PU,transparent:true,side:T.DoubleSide,vertexShader:'varying vec3 n,w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying vec3 n,w;uniform float uO;void main(){vec3 v=normalize(cameraPosition-w),m=normalize(n);if(dot(m,v)<0.)m=-m;float l=clamp(dot(m,normalize(vec3(-.46,.8,.5)))*.5+.5,0.,1.),f=pow(1.-max(dot(m,v),0.),2.5);vec3 c=mix(vec3(.16,.014,.004),vec3(.95,.17,.025),l*l)+vec3(1.,.5,.25)*f*.22;gl_FragColor=vec4(c,uO);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}),PG=new T.Group;let profId=0;PG.visible=false;hero.add(PG);
function profond(id){if(id===profId)return;profId=id;PG.clear();const g=forme(id);if(!g)return;[1,-1].forEach((s,i)=>{const b=new T.Mesh(g,PM);b.scale.x=s;b.renderOrder=8+i;b.frustumCulled=false;if(!i)b.onBeforeRender=()=>R.clearDepth();PG.add(b)})}
const vise=id=>{const b=forme(id)?.boundingBox,a=MM.c[id];if(!b&&!a)return null;const lo=b?b.min.toArray():a.lo,hi=b?b.max.toArray():a.hi;return{c:lo.map((v,i)=>(v+hi[i])/2),t:max(...lo.map((v,i)=>hi[i]-v)),u:a?.u,n:a?.n}},devant=[51,52,62,63,64,65,66]/* adducteurs, psoas : mieux vus de face */;let cote=1;
/* soft reflection in the floor */
const RU={...hero.U,uRefl:{value:.30},uFib:{value:0}},refl=new T.Group;for(const s of[1,-1]){const b=new T.Mesh(Lb,new T.ShaderMaterial({uniforms:RU,vertexShader:L.BODY_VS,fragmentShader:L.BODY_FS,side:T.DoubleSide,transparent:true}));b.scale.set(s,-1,1);b.renderOrder=-4;b.frustumCulled=false;refl.add(b)}S.add(refl);
/* the ring at the feet: four arcs that fill as the sets are done */
const RC=['#ff6a2b','#ff6a2b','#ff6a2b','#ff6a2b'].map(col),ringU={uT:hero.U.uT,uFade:hero.U.uFade,v:{value:new T.Vector4},c:{value:RC},all:{value:0}};
const ring=new T.Mesh(new T.PlaneGeometry(2.4,2.4),new T.ShaderMaterial({...over,uniforms:ringU,vertexShader:'varying vec2 u;void main(){u=uv*2.4-1.2;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 u;uniform vec4 v;uniform vec3 c[4];uniform float uT,uFade,all;void main(){float r=length(u),a=atan(u.x,u.y)/6.28318+.5,q=a*4.;int i=int(min(q,3.999));float k=fract(q),val=i==0?v.x:i==1?v.y:i==2?v.z:v.w;vec3 col=i==0?c[0]:i==1?c[1]:i==2?c[2]:c[3];
 float w=fwidth(r)*1.1,e=fwidth(a)*4.,g=smoothstep(.035-e,.035+e,k)*smoothstep(.965+e,.965-e,k),R0=.43,h=.0045,band=smoothstep(R0-h-w,R0-h,r)*smoothstep(R0+h+w,R0+h,r),on=val<=.001?0.:smoothstep(val+.01,val-.01,(k-.035)/.93);
 float glow=exp(-abs(r-R0)*24.)*on*smoothstep(.0,.20,k)*smoothstep(1.,.80,k);vec3 o=mix(vec3(.17,.19,.23),col*1.5,on)*band*g+col*glow*(.20+.10*all);
 float pool=exp(-r*r*5.5);o+=mix(vec3(.050,.058,.072),vec3(.13,.09,.05),all)*pool;float sh=exp(-dot(u*vec2(1.15,1.9),u*vec2(1.15,1.9))*22.)*.62;
 gl_FragColor=vec4(o*uFade,clamp(band*g*.9+glow*.3+sh,0.,1.)*uFade);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}));ring.rotation.x=-PI/2;ring.position.y=-.001;ring.renderOrder=-3;S.add(ring);
/* bubbles that slip up between the glass and the muscles */
const NB=small?70:120,bp=[],bn=[];{const p=D.glass.pos,n=D.glass.nor,N=p.length/3;for(let i=0;i<NB;i++){const k=Math.random()*N|0,s=Math.random()<.5?1:-1;bp.push((p[k*3]-n[k*3]*.004)*s,p[k*3+1]-n[k*3+1]*.004,p[k*3+2]-n[k*3+2]*.004);bn.push(Math.random())}}
const bg=new T.BufferGeometry;bg.setAttribute('position',new T.Float32BufferAttribute(bp,3));bg.setAttribute('j',new T.Float32BufferAttribute(bn,1));
const bub=new T.Points(bg,new T.ShaderMaterial({...over,uniforms:{uT:hero.U.uT,uLv:hero.U.uLv,uFade:hero.U.uFade,px:{value:1},go:{value:.2}},vertexShader:'attribute float j;uniform float uT,uLv,px,go;varying float a;void main(){vec3 p=position;float k=fract(uT*(.10+j*.14)+j*7.);p.y+=k*.055;a=smoothstep(uLv-.004,uLv-.03,p.y)*sin(k*3.14)*go;vec4 m=modelViewMatrix*vec4(p,1.);gl_PointSize=px*(.0045+.0065*j)/-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'uniform float uFade;varying float a;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float b=(smoothstep(.5,.92,r)*.75+smoothstep(.4,.0,length(q+vec2(.3,.35))))*a*uFade;gl_FragColor=vec4(vec3(.75,.94,1.)*b,b*.5);}'}));bub.renderOrder=5;bub.frustumCulled=false;hero.add(bub);
/* ---------- the barbell ---------- */
const E=new T.Scene;[[-1.5,7,2,8,.2,4,7],[-8,2,-1,.2,8,2,9],[8,2,-1,.2,8,2,9],[1,2,9,5,5,.2,.7],[0,-4,0,20,.2,20,.05]].forEach(([x,y,z,a,b,c,i])=>{const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshBasicMaterial({color:new T.Color(i,i,i*1.03),side:T.DoubleSide}));m.position.set(x,y,z);E.add(m)});
const env=new T.PMREMGenerator(R).fromScene(E,.02).texture;
const BX=10,bar=new T.Group;bar.position.set(BX,.9,0);S.add(bar);
const std=o=>new T.MeshPhysicalMaterial({envMap:env,...o}),steel=std({color:'#c4cad3',metalness:1,roughness:.22,envMapIntensity:.9}),knurl=std({color:'#8b929c',metalness:1,roughness:.46,envMapIntensity:.8}),rubber=std({color:'#17191d',metalness:0,roughness:.52,envMapIntensity:.55,clearcoat:.35,clearcoatRoughness:.35});
const cyl=(r,l,m,x)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,l,64),m);o.rotation.z=PI/2;o.position.x=x;bar.add(o);return o};cyl(.0140,1.31,steel,0);for(const s of[-1,1]){cyl(.0146,.40,knurl,s*.38);cyl(.0252,.435,steel,s*.875);cyl(.040,.030,steel,s*.652);cyl(.0265,.012,knurl,s*1.088)}cyl(.0146,.16,knurl,0);
const PL={45:[.225,.056,'#2f7bff'],35:[.198,.050,'#ffc53d'],25:[.172,.044,'#2fbf6b'],10:[.132,.032,'#eef1f5'],5:[.100,.026,'#7f8792'],2.5:[.078,.021,'#59606a']},PK={20:PL[45],15:PL[35],10:PL[25],5:PL[10],2.5:PL[5],1.25:PL[2.5]};
const cache={},plate=(w,u)=>cache[w+u]??=(()=>{const[r,th,c]=(u==='kg'?PK:PL)[w],h=th/2,V=(x,y)=>new T.Vector2(x,y),q=min(.007,th*.2),pts=[V(.026,-h*.96),V(.052,-h*.96),V(.055,-h*.55),V(r*.72,-h*.55),V(r*.78,-h),V(r-q,-h),V(r-q*.3,-h+q*.3),V(r,-h+q),V(r,h-q),V(r-q*.3,h-q*.3),V(r-q,h),V(r*.78,h),V(r*.72,h*.55),V(.055,h*.55),V(.052,h*.96),V(.026,h*.96)];
 const body=new T.LatheGeometry(pts,96),hub=new T.CylinderGeometry(.050,.050,th*.985,64),k=document.createElement('canvas');k.width=k.height=1024;const g=k.getContext('2d'),m=512,sc=m/(r*.97);
 g.strokeStyle=c;g.lineWidth=.012*sc*(r/.225*.7+.3);g.beginPath();g.arc(m,m,r*.885*sc,0,7);g.stroke();g.fillStyle='#e9ecf1';g.textAlign='center';g.textBaseline='middle';const fs=r*sc*(r>.12?.225:.25);for(const t of[0,PI]){g.save();g.translate(m,m);g.rotate(t);g.font=`700 ${fs}px Inter,system-ui,sans-serif`;const y=-(r*.72+.055)/2*sc;g.fillText(w,0,y);g.restore();g.save();g.translate(m,m);g.rotate(t+PI/2);if(r>.12){g.font=`600 ${fs*.42}px Inter,system-ui,sans-serif`;g.fillText(u.toUpperCase(),0,y)}g.restore()}
 const x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;const face=new T.CircleGeometry(r*.97,96);return{body,hub,face,fm:std({map:x,transparent:true,roughness:.45,envMapIntensity:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),th,r}})();
const mkPlate=(w,u,s)=>{const p=plate(w,u),o=new T.Group,b=new T.Mesh(p.body,rubber),h=new T.Mesh(p.hub,steel),f=new T.Mesh(p.face,p.fm);b.rotation.z=h.rotation.z=PI/2;f.rotation.y=s*PI/2;f.position.x=s*(p.th/2+.0006);f.scale.setScalar(1);o.add(b,h,f);o.visible=false;bar.add(o);return o};
let plates=[],gone=[];function load(list,u){const key=list.map(w=>w+u),keep=[];let i=0;while(i<plates.length&&i<key.length&&plates[i].k===key[i])keep.push(plates[i++]);for(const p of plates.slice(i)){p.out=now;gone.push(p)}plates=keep;let x=.670;for(const p of plates)x+=p.w+.0025;for(;i<list.length;i++){const w=list[i],th=plate(w,u).th;plates.push({k:key[i],w:th,x:x+th/2,m:[mkPlate(w,u,-1),mkPlate(w,u,1)],in:now+(i-keep.length)*90});x+=th+.0025}hot=now+1700}
const lamp=new T.DirectionalLight('#fff',2.2);lamp.position.set(BX-2.5,4,4);lamp.target.position.set(BX,.8,0);S.add(lamp,lamp.target);
const pool=new T.Mesh(new T.PlaneGeometry(6,3),new T.ShaderMaterial({...over,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){float d=length(u*vec2(1.05,1.6));gl_FragColor=vec4(vec3(.055,.063,.08)*exp(-d*d*4.),0.);}'}));pool.rotation.x=-PI/2;pool.position.set(BX,.66,0);S.add(pool);
/* ---------- les gestes : un corps articulé et son matériel (mouvement.js, gestes.js) ---------- */
const GX=-10,GG=new T.Group;GG.position.x=GX;GG.visible=false;S.add(GG);
let GE=null,gest=null,gt=0,gk=1,gm=[],gy=0,gyT=0,gc=null;
const GE_G=[{value:1},{value:1}];
const prepare=()=>{if(GE)return;const a=M.attache(D.body.pos,D.body.idx);Gb.setAttribute('os',new T.BufferAttribute(a.os,2));Gb.setAttribute('po',new T.BufferAttribute(a.po,1));
 const U=uni(),os=[M.vide(),M.vide()],vs=M.OS_VS+L.BODY_VS.replace('vec4 w=modelMatrix*vec4(br(position,normal),1.);','vec3 P0=position,N0=normal;bouge(P0,N0);vec4 w=modelMatrix*vec4(P0,1.);').replace('mat3(modelMatrix)*normal','mat3(modelMatrix)*N0'),
 fs=L.BODY_FS.replace('vec3 n0=normalize(vN)','bool dos=!gl_FrontFacing;vec3 n0=normalize(vN)').replace(/}\s*$/,'if(dos)gl_FragColor.rgb*=.12;/* peau étirée sous l’aisselle */float et=length(fwidth(vW))/max(length(fwidth(vR)),1e-6);if(et>3.6)discard;gl_FragColor.rgb*=mix(1.,.15,smoothstep(1.7,2.6,et));float ai=smoothstep(.08,.12,abs(vR.x))*(1.-smoothstep(1.30,1.35,vR.y))*smoothstep(.95,1.05,vR.y),lu=min(gl_FragColor.r,min(gl_FragColor.g,gl_FragColor.b));gl_FragColor.rgb*=mix(1.,min(1.,.07/max(lu,.01)),ai);}');U.uFade.value=1;
 for(const c of[0,1]){const b=new T.Mesh(Gb,new T.ShaderMaterial({uniforms:{...U,uQ:{value:os[c].q},uO:{value:os[c].o},uP:{value:M.PIV},uG:GE_G[c]},vertexShader:vs,fragmentShader:fs,side:T.DoubleSide}));b.scale.x=c?-1:1;b.frustumCulled=false;GG.add(b)}
 const sol=new T.Mesh(new T.PlaneGeometry(7,7),new T.ShaderMaterial({...over,vertexShader:'varying vec2 u;void main(){u=uv*7.-3.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;void main(){vec2 q=abs(fract(u*2.)-.5)/fwidth(u*2.);float l=1.-min(min(.5/fwidth(u.x*2.)-q.x,.5/fwidth(u.y*2.)-q.y),1.);float r=length(u),f=exp(-r*r*.55);gl_FragColor=vec4((vec3(.030,.035,.045)+vec3(.030,.034,.042)*max(l,0.))*f,f*.35);}'}));sol.rotation.x=-PI/2;sol.position.y=-.004;sol.renderOrder=-5;GG.add(sol);GE={U,os,at:M.atelier(std)}};
function charge(n){prepare();gest=geste(n);gm.forEach(([o])=>{GG.remove(o)});gm=[];gt=0;gk=1;if(!gest)return;gm=GE.at(gest.mat??[]);gm.forEach(([o])=>GG.add(o));gc=M.cadre(gest);gy=gyT=gest.v??.8;
 /* ballon lancé : il quitte les mains au passage gest.vol[0] */
 if(gest.vol){let t=0;for(let i=0;i<gest.vol[0];i++)t+=gest.p[i]+gest.t[i];gest.lache=t}}
function anime(){const[p]=M.instant(gest,gt),P=M.construit(p);for(const c of[0,1]){M.pose(P,c,GE.os[c]);GE_G[c].value=GE.os[c].poing}const f=M.points(GE.os);gm.forEach(([o,m])=>{o.visible=true;m?.(f,gt)});
 if(gest.vol){const dtv=gt%M.total(gest)-gest.lache;if(dtv>0){const b=gm[gest.mat.findIndex(x=>x[0]==='ballon')][0],g=gest,av=g.pris??=(()=>{const q=M.construit(M.instant(g,g.lache)[0]),o=[M.vide(),M.vide()];for(const c of[0,1])M.pose(q,c,o[c]);return M.points(o).mm.clone()})(),d=g.vol[1];b.position.set(av.x+d[0]*dtv,av.y+d[1]*dtv-2.4*dtv*dtv,av.z+d[2]*dtv);b.visible=dtv<.7&&b.position.y>.05}}}
/* ---------- camera: each page has a stage in the layout in the layout, and the camera fills it ---------- */
const TR=v=>v==='train'||v==='exos'||v==='code'||v==='etat';
const SH={today:{c:[0,.835,0],h:1.86,w:.86,yaw:0,p:.085},train:{c:[0,.835,0],h:1.84,w:.86,yaw:0,p:.05},exos:{c:[0,.835,0],h:1.84,w:.86,yaw:0,p:.05},food:{c:[0,1.0,0],h:1.7,w:.9,yaw:.1,p:.05},lift:{c:[BX,.885,0],h:.62,w:2.34,yaw:-.66,p:.17},code:{c:[0,.835,0],h:1.84,w:.86,yaw:0,p:.05},etat:{c:[0,.835,0],h:1.84,w:.86,yaw:0,p:.05}};
/* gros plan par groupe : pectoraux, dos, épaules, bras, tronc, quadriceps, ischios, fessiers, adducteurs, mollets */
const FO=[{y:1.19,h:.86,w:.74},{y:1.13,h:1.0,w:.76},{y:1.24,h:.84,w:.74},{y:1.08,h:.98,w:.80},{y:1.01,h:.86,w:.66},{y:.62,h:.98,w:.62},{y:.60,h:.98,w:.62},{y:.82,h:.90,w:.66},{y:.68,h:.90,w:.62},{y:.34,h:.86,w:.58}],TURN=[-.30,PI-.28,-.55,-.42,-.18,-.32,PI-.34,PI-.34,-.10,PI-.34];
const lit=m=>m>0?.34+m*.66:0,tn=Math.tan(11*PI/180);
let W=1,H=1,now=0,last=0,hot=0,cur=null,from=null,t0=0,view='today',turn=-.34,turnTo=-.34,st=null,born=0,drag=0,dv=0;
const stage=()=>{const e=document.querySelector(`#v-${view} .stage`);if(!e)return[W/2,H/2,W,H];const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,max(r.width,40),max(r.height,40)]};
const ZMAX=6,ZO=v=>v==='etat'||v==='exos'||v==='geste'||v==='train';let ZT={k:1,x:0,y:0},ZV={k:1,x:0,y:0},zetat='';
let loupe=null;/* gros plan sur une main, pour les contrôles : [côté, angle, taille] */
const goal=()=>{let s=SH[view];if(view==='geste'){const h=(gc?.r??1)*1.85;s={c:[GX+(gc?.x??0),gc?.y??.8,gc?.z??0],h,w:h,yaw:gy,p:.12};if(loupe&&GE){const m=M.points(GE.os)['m'+loupe[0]];s={c:[GX+m.x,m.y,m.z],h:loupe[2],w:loupe[2],yaw:loupe[1],p:loupe[3]??.12}}}if(view==='exos'&&st?.zoom){const q=vise(st.vise);if(q){const a=hero.rotation.y,X=q.c[0]*cote,Z=q.c[2],t=cl(q.t*1.9,.34,1.3);s={...s,c:[X*cos(a)+Z*sin(a),q.c[1],Z*cos(a)-X*sin(a)],h:t,w:t}}}const f=TR(view)&&st?.focus!=null?FO[st.focus]:null;const[x,y,w,h]=stage();if(f){const q=w/h<1.05?1.24:1.12;s={...s,c:[0,f.y+(q-1)*.10,0],h:f.h*q,w:f.w}}if(view==='lift'&&w<700)s={...s,c:[BX-.46,.89,0],h:.60,w:1.22,yaw:-.92,p:.15};const d=max(s.h/(2*tn*h/H),s.w/(2*tn*w/H));return{c:s.c,yaw:s.yaw,p:s.p,d,x,y}};
function shot(k){const g=goal();if(!from)return g;const e=k<.5?4*k**3:1-(-2*k+2)**3/2,o={};for(const n of['yaw','p','x','y'])o[n]=mix(from[n],g[n],e);o.c=g.c.map((v,i)=>mix(from.c[i],v,e));o.d=mix(from.d,g.d,e)+(abs(from.c[0]-g.c[0])>3?sin(e*PI)*3.2:0);return o}
let pr=min(devicePixelRatio||1,2),lents=0,vus=0;
const allege=ms=>{if(ms>200)return;vus++;if(ms>26)lents++;if(vus<90)return;if(lents>55&&pr>1){pr=max(1,pr-.5);R.setPixelRatio(pr);R.setSize(W,H,false)}lents=vus=0};
const LB=document.getElementById('labels'),v3=new T.Vector3;
function frame(ts){requestAnimationFrame(frame);if(document.hidden)return;now=ts;const dt=min(.05,(ts-last)/1000||.016),busy=ts<hot||abs(dv)>.0005||view==='geste'&&!!st?.geste?.play;if(calm&&!busy&&born)return;if(!busy&&ts-last<30)return;if(busy)allege(ts-last);last=ts;if(!st)return;born||=ts;
 const U=hero.U,time=window.__still??ts/1000,ez=(a,b,s)=>a+(b-a)*(1-exp(-dt*s));U.uT.value=time;
 const dl=st.lv-U.uLv.value;U.uLv.value=ez(U.uLv.value,st.lv,2.4);U.uAmp.value=ez(U.uAmp.value,min(.0055,abs(dl)*.05),3);bub.material.uniforms.go.value=ez(bub.material.uniforms.go.value,abs(dl)>.01?1:.16,2.4);
 for(let i=0;i<10;i++)U.uM.value[i]=ez(U.uM.value[i],lit(st.m[i]),3.4);
 {const id=view==='exos'&&MM.f[st.vise]?st.vise:0;if(id&&id!==profId&&PU.uO.value<.05||!profId)profond(id);const on=id&&id===profId;PU.uO.value=ez(PU.uO.value,on?1:0,on?5:12);if(!id&&PU.uO.value<.02)profId=0;PG.visible=PU.uO.value>.01;U.uVoile.value=ez(U.uVoile.value,id?0:1,5);
  const X=view==='geste'&&GE?GE.U:U,but=st.mus??[];for(let i=1;i<80;i++)X.uS.value[i]=ez(X.uS.value[i],view==='geste'||!id?but[i]??0:0,5)}U.uRim.value=ez(U.uRim.value,st.rim,3);U.uSleep.value=ez(U.uSleep.value,st.slp,3);ringU.all.value=ez(ringU.all.value,st.all,2);U.uFade.value=ez(U.uFade.value,view==='food'?0:1,view==='food'?9:3.2);
 glowTo.set(st.warm?'#241006':'#000000');bk.uC.value.lerp(glowTo,1-exp(-dt*2));
 ['x','y','z','w'].forEach((a,i)=>ringU.v.value[a]=ez(ringU.v.value[a],st.ring[i],3.4));
 if(!drag){dv*=exp(-dt*4);turnTo+=dv}turn=ez(turn,turnTo,drag?18:3.2);hero.rotation.y=turn+sin(time*.38)*.07/ZV.k**3;refl.rotation.y=hero.rotation.y;
 for(const p of plates){const k=cl((ts-p.in)/520),e=1-(1-k)**4;p.m.forEach((o,i)=>{o.visible=k>0;o.position.x=(i?1:-1)*mix(1.55,p.x,e);o.rotation.x=(1-e)*1.2})}
 gone=gone.filter(p=>{const k=cl((ts-p.out)/300);p.m.forEach((o,i)=>{o.position.x=(i?1:-1)*mix(p.x,1.7,k*k);if(k>=1)bar.remove(o)});return k<1});bar.rotation.y=sin(time*.3)*.05;
 const eg=view==='geste'&&gest;GG.visible=!!eg||gest&&abs((cur?.c[0]??0)-GX)<4;if(eg){if(st.geste.play)gt+=dt*(st.geste.lent?.35:1);gy=ez(gy,gyT,drag?18:6);anime();for(let q=0;q<10;q++)GE.U.uM.value[q]=lit(st.m[q]);GE.U.uT.value=time}
 const k=cl((ts-t0)/1050);cur=shot(k);if(k>=1)from=null;
 const near=abs(cur.c[0])<5&&U.uFade.value>.01;hero.visible=ring.visible=refl.visible=near;bar.visible=pool.visible=abs(cur.c[0]-BX)<6;lamp.visible=bar.visible||GG.visible;
 const cp=cos(cur.p);cam.position.set(cur.c[0]+sin(cur.yaw)*cp*cur.d,cur.c[1]+sin(cur.p)*cur.d,cur.c[2]+cos(cur.yaw)*cp*cur.d);cam.lookAt(...cur.c);loupeVers(dt);cam.zoom=ZV.k;cam.setViewOffset(W,H,W/2-cur.x-ZV.x,H/2-cur.y-ZV.y,W,H);cam.updateMatrixWorld();PV.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);bub.material.uniforms.px.value=H*R.getPixelRatio()/tn;
 masque();R.render(S,cam);tags()}
/* zoom : le corps agrandi s'efface sous les textes */
let mk='';function masque(){let m='';if(view==='exos'&&st.zoom||ZV.k>1.04&&ZO(view)){const e=document.querySelector(`#v-${view} .stage`),t=document.querySelector(`#v-${view} .l`),r=e.getBoundingClientRect(),q=t.getBoundingClientRect();if(q.left>=r.right-40)m=`linear-gradient(to right,#000 ${Math.round(r.right-34)}px,transparent ${Math.round(r.right-2)}px)`;else if(q.right<=r.left+40)m=`linear-gradient(to right,transparent ${Math.round(r.left)}px,#000 ${Math.round(r.left+34)}px)`;else m=`linear-gradient(to bottom,rgba(0,0,0,.22) ${Math.round(r.top+14)}px,#000 ${Math.round(r.top+54)}px${ZV.k>1.04?`,#000 ${Math.round(r.bottom-34)}px,transparent ${Math.round(r.bottom+4)}px`:''})`}
 if(m===mk)return;mk=m;const c=R.domElement.style;c.webkitMaskImage=c.maskImage=m||'none'}
const AN=[[.075,1.255,.09],[.07,1.20,-.09],[.185,1.30,.0],[.225,1.13,.02],[.04,1.03,.08],[.11,.64,.05],[.085,.60,-.07],[.085,.86,-.10],[.04,.70,.02],[.09,.33,-.09]];
function tags(){const key=view==='train'?view:'';if(LB.dataset.k!==key+st.tk){LB.dataset.k=key+st.tk;LB.innerHTML=key==='train'?st.tags.map((t,i)=>`<span class="tag${t.on?' on':''}" data-i="${i}"><b></b><em></em></span><i data-l="${i}"></i>`).join(''):'';if(key==='train')LB.querySelectorAll('.tag').forEach((e,i)=>{e.children[0].textContent=st.tags[i].n;e.children[1].textContent=st.tags[i].t})}
 LB.style.opacity=from||ZV.k>1.04?0:1;if(key==='train'){const[sx,sy,sw,sh]=stage(),back=cos(hero.rotation.y)<0,pos=st.tags.map((t,i)=>{const a=AN[t.i],s=i%2?1:-1;v3.set(a[0]*s*(back?-1:1),a[1],a[2]).applyMatrix4(hero.matrixWorld).project(cam);return{x:(v3.x+1)*W/2,y:cl((1-v3.y)*H/2,sy-sh/2+24,sy+sh/2-24),s,out:(1-v3.y)*H/2>sy+sh/2-6}});for(const s of[-1,1]){let y=-1e5;pos.filter(p=>p.s===s).sort((a,b)=>a.y-b.y).forEach(p=>{p.ly=max(p.y,y+50);y=p.ly})}
  LB.querySelectorAll('.tag').forEach((e,i)=>{const p=pos[i],w=e.offsetWidth,x=p.s<0?max(16,sx-sw/2):min(W-w-16,sx+sw/2-w);e.style.transform=`translate(${x.toFixed(1)}px,${(p.ly-20).toFixed(1)}px)`;e.style.textAlign=p.s<0?'left':'right';const l=LB.querySelector(`[data-l="${i}"]`),x1=p.s<0?x+w+8:x-8,dx=p.x-x1,dy=p.y-p.ly;l.hidden=p.out||(back?[0,4,5,8]:[1,6,7,9]).includes(st.tags[i].i);l.style.width=hypot(dx,dy)+'px';l.style.transform=`translate(${x1.toFixed(1)}px,${p.ly.toFixed(1)}px) rotate(${Math.atan2(dy,dx)}rad)`})}}
function size(){W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();bk.uAsp.value=W/H;hot=now+500}
addEventListener('resize',size);addEventListener('scroll',()=>hot=now+200,{passive:true});size();
/* drag the body to turn it */
/* zoom libre : ZT est la cible, ZV ce qui est affiché. x et y décalent l'image, en pixels, depuis le centre du cadre */
function borne(){const[,,w,h]=stage(),k=ZT.k=cl(ZT.k,1,ZMAX),X=w*.5*(k-1),Y=h*.5*(k-1);ZT.x=cl(ZT.x,-X,X);ZT.y=cl(ZT.y,-Y,Y)}
function loupeVers(dt){if(!ZO(view))ZT={k:1,x:0,y:0};const q=ptr.size>1?1:1-exp(-dt*(drag?22:9));for(const n of['k','x','y'])ZV[n]=mix(ZV[n],ZT[n],q);if(abs(ZV.k-ZT.k)+abs(ZV.x-ZT.x)+abs(ZV.y-ZT.y)>.01)hot=max(hot,now+200);if(ZT.k===1&&ZV.k<1.002)ZV={k:1,x:0,y:0};
 const e=`${view}|${ZT.k>1.02?1:0}|${ZT.k>=ZMAX-.01?1:0}`;if(e!==zetat){zetat=e;document.querySelectorAll('.stage').forEach(o=>{const b=o.closest('.view')?.id==='v-'+view&&ZT.k>1.02;o.classList.toggle('grossi',b);const[z,m,p]=['tout','moins','plus'].map(n=>o.querySelector(`[data-z="${n}"]`));if(z){z.hidden=!b;m.disabled=!b;p.disabled=b&&ZT.k>=ZMAX-.01}})}}
/* grossit de f en gardant fixe le point X,Y de l'écran */
function grossir(f,X,Y){const[sx,sy]=stage(),k=cl(ZT.k*f,1,ZMAX),q=k/ZT.k,a=X-sx,b=Y-sy;ZT={k,x:a-(a-ZT.x)*q,y:b-(b-ZT.y)*q};borne();hot=now+1200}
/* boutons + et - : vers le muscle choisi s'il y en a un, sinon vers le centre de ce qu'on regarde */
function cran(n){if(n==='tout'){ZT={k:1,x:0,y:0};hot=now+1600;return}const[sx,sy]=stage(),q=view==='exos'&&!st.zoom&&st.vise?vise(st.vise):null;if(n==='plus'&&q&&ZT.k<1.02){hero.updateMatrixWorld();v3.set(q.c[0]*cote,q.c[1],q.c[2]).applyMatrix4(hero.matrixWorld).project(cam);const k=2.2;ZT={k,x:-((v3.x+1)*W/2-sx)*k/ZV.k,y:-((1-v3.y)*H/2-sy)*k/ZV.k};borne();hot=now+1600;return}grossir(n==='plus'?1.5:1/1.5,sx,sy)}
let px=0,py=0,x0=0,y0=0,t00=0,pince=0;const ptr=new Map,mil=()=>{const[a,b]=[...ptr.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:max(20,hypot(a.x-b.x,a.y-b.y))}};
const grab=e=>e.target.closest?.('.stage')&&!e.target.closest('button')&&(TR(view)||view==='geste');
addEventListener('pointerdown',e=>{if(!grab(e))return;if(e.isPrimary){ptr.clear();pince=0}ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptr.size===2&&ZO(view)){pince=mil();dv=0;return}if(ptr.size>1)return;drag=1;px=x0=e.clientX;py=y0=e.clientY;t00=e.timeStamp;dv=0});
addEventListener('pointermove',e=>{const o=ptr.get(e.pointerId);if(!o)return;o.x=e.clientX;o.y=e.clientY;if(ptr.size>1){if(!pince)return;const m=mil();ZT.x+=m.x-pince.x;ZT.y+=m.y-pince.y;grossir(m.d/pince.d,m.x,m.y);pince=m;return}
 if(!drag)return;const X=e.clientX-px,Y=e.clientY-py;px=e.clientX;py=e.clientY;hot=now+800;if(ZT.k>1.02&&!(pince&&e.timeStamp<t00+80)){ZT.y+=Y;borne()}const d=X*.0095/max(1,ZT.k*.6);if(view==='geste'){gyT-=d;return}turnTo+=d;dv=mix(dv,d,.4)});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(!ptr.delete(e.pointerId))return;hot=now+1600;if(ptr.size){const[r]=ptr.values();px=r.x;py=r.y;t00=e.timeStamp;dv=0;if(ZT.k<1.05)ZT={k:1,x:0,y:0};return}if(!drag)return;drag=0;if(n==='pointerup'&&!pince&&hypot(e.clientX-x0,e.clientY-y0)<9&&e.timeStamp-t00<500&&(view==='exos'||view==='train'||view==='etat'))touche(e.clientX,e.clientY)});
/* iPhone : la page ne doit ni défiler ni grossir pendant le geste */
const tient=e=>{if(e.cancelable&&ZO(view)&&e.target.closest?.('.stage')&&(e.touches.length>1||ZT.k>1.02))e.preventDefault()};addEventListener('touchstart',e=>{if(e.touches.length>1)tient(e)},{passive:false});addEventListener('touchmove',tient,{passive:false});for(const n of['gesturestart','gesturechange'])addEventListener(n,e=>{if(e.target.closest?.('.stage'))e.preventDefault()},{passive:false});
addEventListener('wheel',e=>{if(!e.ctrlKey||!grab(e)||!ZO(view))return;e.preventDefault();grossir(exp(-e.deltaY*.01),e.clientX,e.clientY)},{passive:false});
for(const v of['exos','geste','train','etat']){const o=document.querySelector(`#v-${v} .stage`);o?.insertAdjacentHTML('beforeend','<div class="zoom" role="group" aria-label="Zoom"><button data-z="plus" aria-label="Agrandir">+</button><button data-z="moins" aria-label="Réduire" disabled>−</button><button data-z="tout" aria-label="Revenir au corps entier" hidden>1×</button></div>')}
addEventListener('click',e=>{const b=e.target.closest?.('[data-z]');if(b)cran(b.dataset.z)});
/* quel muscle est sous le doigt ? on vise aussi un peu autour. Groupes : voir MU dans donnees.js */
const ray=new T.Raycaster,pt=new T.Vector2,pas=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
function muscleEn(x,y){pt.set(x/W*2-1,1-y/H*2);cam.updateMatrixWorld();hero.updateMatrixWorld();ray.setFromCamera(pt,cam);const h=ray.intersectObjects(hero.children.filter(o=>o.geometry===Gb),false)[0];if(!h)return null;const b=D.body,t=Array(10).fill(0);for(const i of[h.face.a,h.face.b,h.face.c]){const X=b.pos[i*3],Y=b.pos[i*3+1],Z=b.pos[i*3+2],l=b.w[1][i*3+2]/255;for(let c=0;c<3;c++)t[c]+=b.w[0][i*3+c]/255;t[3]+=b.w[1][i*3]/255;t[4]+=b.w[1][i*3+1]/255;
  const mo=1-pas(.45,.47,Y);let re=1-mo;const fe=re*pas(.722,.748,Y)*(1-pas(-.03,-.004,Z));re-=fe;const is=re*(1-pas(-.022,-.004,Z));re-=is;const bx=-.034-.22*(Y-.55),ad=re*pas(bx-.012,bx+.008,X)*pas(.53,.6,Y)*(1-pas(.036,.054,Z));t[5]+=l*(1-mo-fe-is-ad);t[6]+=l*is;t[7]+=l*fe;t[8]+=l*ad;t[9]+=l*mo}
 const m=max(...t);const V=MM.n?[h.face.a,h.face.b,h.face.c].map(i=>MM.n[i]):[],id=V.find((v,i)=>v&&V.indexOf(v)!==i)||V.find(v=>v)||0;return{g:m>.6?t.indexOf(m):-1,m:id,s:h.object.scale.x}}
function touche(x,y){const v={};let corps=false;for(const[dx,dy]of[[0,0],[9,0],[-9,0],[0,9],[0,-9],[17,0],[-17,0],[0,17],[0,-17]]){const m=muscleEn(x+dx,y+dy);if(!m)continue;corps=true;const k=MM.n?m.m:m.g+1;if(k){if(!dx&&!dy){cote=m.s;return dispatchEvent(new CustomEvent('muscle',{detail:{g:m.g,m:m.m}}))}(v[k]??={n:0,m}).n++}}
 const b=Object.values(v).sort((a,b)=>b.n-a.n)[0];if(b)cote=b.m.s;dispatchEvent(new CustomEvent('muscle',{detail:b?{g:b.m.g,m:b.m.m}:{g:corps?-2:-1,m:0}}))}
const face=(a)=>{const k=Math.round((turnTo-a)/(2*PI));turnTo=a+k*2*PI;dv=0};
window.Gym={set(s){const p=st;st=s;if(p&&(s.view!==p.view||!!s.zoom!==!!p.zoom||s.back!==p.back||s.geste?.n!==p.geste?.n))ZT={k:1,x:0,y:0};if(s.geste&&s.geste.n!==p?.geste?.n){charge(s.geste.n);if(p?.view==='geste')from=null}if(s.geste&&p?.geste&&s.geste.vue!==p.geste.vue&&s.geste.vue!=null)gyT=gy+Math.atan2(sin(s.geste.vue[0]-gy),cos(s.geste.vue[0]-gy));hot=now+2600;const fk=x=>x&&TR(x.view)?`${x.focus}|${x.back}|${x.fk}`:'';const zk=x=>x?.zoom?x.vise:0;if(p&&cur&&s.view===view&&zk(s)!==zk(p)){from={...cur,c:[...cur.c]};t0=now}if(!p||s.view!==view||fk(s)!==fk(p)){if(cur&&(s.view!==view||fk(s)!==fk(p))){from={...cur,c:[...cur.c]};t0=now}view=s.view;if(TR(view)&&(!p||fk(s)!==fk(p)))face(s.back?(s.focus>=6?TURN[s.focus]:s.focus===1||s.focus==null?PI-.28:PI-.40):s.focus!=null&&TURN[s.focus]<1?TURN[s.focus]:-.34);else if(!TR(view)&&(!p||p.view!==s.view))face(-.34)}if(s.lift&&s.lift.key!==p?.lift?.key)load(s.lift.list,s.lift.unit)},get loupeLibre(){return{...ZT}},get busy(){return!!from},get turn(){return turn},muscleEn,get muscles(){return!!MM.n},/* tourne le corps pour montrer un muscle */vers(id){const q=vise(id);if(!q)return;ZT={k:1,x:0,y:0};cote=1;const u=devant.includes(id)?[-.35,0,1]:q.n>150&&hypot(q.u[0],q.u[2])>1e-3?q.u:[q.c[0]*.6,0,q.c[2]];let a=-Math.atan2(u[0],u[2]);face(a);hot=now+2600},set loupe(v){loupe=v},get geste(){return gest&&{t:gt%M.total(gest),T:M.total(gest)}},aller(t){gt=t}};
document.body.classList.add('ready');requestAnimationFrame(frame);dispatchEvent(new Event('gym'))}
