// عالم المكعبات ثلاثي الأبعاد: منصات، قفز، سقوط، وشخصية قابلة للتلبيس
window.World=(()=>{
const T=window.THREE;if(!T)return null;
let R;const cv=document.createElement('canvas');
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'low-power'})}catch(e){return null}
R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const TH=[ // سماء، سائل، ألوان المنصات، مبانٍ
{sky:0x67c7ff,sea:0x2f7de0,b:[0xffc21a,0xff5a4d,0x3fc65a,0x2f8cff],f:0xf4f7ff,f2:0xb9c9e8},
{sky:0x9be7ff,sea:0x18b7c9,b:[0xff8f2e,0xffd23a,0x5ad05a,0xffffff],f:0xf1c987,f2:0x4fbf58},
{sky:0xff9a56,sea:0xff3b14,b:[0x5b4a63,0x83677f,0x3f3548,0xffc21a],f:0x6b3b3b,f2:0x4a2a34},
{sky:0xb7f0d0,sea:0x37c46b,b:[0xa257ff,0xff5fa8,0x34b7ff,0xffc21a],f:0xffffff,f2:0xa257ff},
{sky:0x141a4a,sea:0x3a1f8f,b:[0x2fe0d0,0xff5fa8,0xffd23a,0x8c7bff],f:0xd9def5,f2:0x6d78c9},
{sky:0x7a1024,sea:0xff5a00,b:[0xffc21a,0x2b1220,0xff5a4d,0xffffff],f:0x2b1220,f2:0x511427}];
const S=new T.Scene(),cam=new T.PerspectiveCamera(42,2,.1,120);
S.add(new T.HemisphereLight(0xffffff,0x7f8ab5,.72));const sun=new T.DirectionalLight(0xffffff,.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-9,right:9,top:9,bottom:-9,far:40});S.add(sun,sun.target);
const box=new T.BoxGeometry(1,1,1),mat=c=>new T.MeshLambertMaterial({color:c});
const mesh=(c,w,h,d,x,y,z,p)=>{const m=new T.Mesh(box,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
/* الشخصية */
const A=new T.Group();S.add(A);let P={};
const face=()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#f0b586';x.fillRect(0,0,128,128);x.fillStyle='#1c1430';x.fillRect(28,46,16,24);x.fillRect(84,46,16,24);x.fillStyle='#fff';x.fillRect(32,49,6,8);x.fillRect(88,49,6,8);x.strokeStyle='#1c1430';x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(42,88);x.quadraticCurveTo(66,108,90,86);x.stroke();const t=new T.CanvasTexture(c);return t};
const FT=face();let hat=new T.Group();
function build(k){A.clear();const g=new T.Group();A.add(g);P={g};
 const limb=(c,x,y,w,h,tip)=>{const j=new T.Group();j.position.set(x,y,0);mesh(c,w,h,.44,0,-h/2,0,j);if(tip)mesh(tip,w+.02,.2,.5,0,-h+.08,.03,j);g.add(j);return j};
 P.lL=limb(k.pants,-.23,.78,.42,.78,0x1c1430);P.lR=limb(k.pants,.23,.78,.42,.78,0x1c1430);
 mesh(k.shirt,.94,.88,.5,0,1.22,0,g);mesh(0xffffff,.94,.14,.52,0,1.18,0,g);mesh(k.pack,.6,.62,.24,0,1.26,-.36,g);
 P.aL=limb(k.shirt,-.68,1.62,.36,.84,0xf0b586);P.aR=limb(k.shirt,.68,1.62,.36,.84,0xf0b586);
 const h=new T.Group();h.position.y=1.68;g.add(h);P.h=h;
 const sk=mat(0xf0b586),hd=new T.Mesh(box,[sk,sk,sk,sk,new T.MeshLambertMaterial({map:FT}),sk]);hd.scale.set(.82,.78,.76);hd.position.y=.4;hd.castShadow=true;h.add(hd);
 const H=0x2b1a14;mesh(H,.88,.2,.82,0,.82,0,h);mesh(H,.88,.5,.16,0,.6,-.35,h);mesh(H,.3,.16,.12,-.2,.7,.38,h);
 if(k.hat=='cap'){mesh(k.hc,.92,.26,.88,0,.92,0,h);mesh(k.hc,.8,.08,.42,0,.83,.56,h)}
 if(k.hat=='crown'){mesh(0xffc21a,.92,.18,.88,0,.98,0,h);for(const x of[-.36,0,.36])for(const z of[-.36,.36])mesh(0xffc21a,.18,.26,.16,x,1.16,z,h);mesh(0xff3b4d,.16,.12,.04,0,.99,.45,h)}
 if(k.hat=='helmet'){mesh(k.hc,.98,.5,.94,0,.84,-.02,h);mesh(0x7fe3ff,.76,.2,.06,0,.74,.46,h)}
 if(k.hat=='phones'){mesh(k.hc,.98,.12,.2,0,.98,0,h);mesh(k.hc,.14,.36,.36,-.47,.42,0,h);mesh(k.hc,.14,.36,.36,.47,.42,0,h);mesh(k.hc,.1,.4,.16,-.47,.76,0,h);mesh(k.hc,.1,.4,.16,.47,.76,0,h)}
 A.traverse(o=>{if(o.isMesh)o.castShadow=true})}
/* المسار */
const W=new T.Group();S.add(W);const DX=-3.4,O=new T.Object3D();let st={n:0,at:0,mode:'idle',w:-1},coins=[],sea,run=null,spin=0;
const spot=i=>[i*DX,Math.sin(i*1.3)*.35,Math.sin(i*2.1)*.5];
const dump=()=>{W.traverse(o=>{if(o.isInstancedMesh)o.dispose?.();if(o.material&&!o.isGroup)[].concat(o.material).forEach(m=>m.dispose())});W.clear();coins=[]};
function course(w,n){dump();const t=TH[w];S.background=new T.Color(t.sky);S.fog=new T.Fog(t.sky,16,44);
 sea=new T.Mesh(new T.PlaneGeometry(240,120),new T.MeshLambertMaterial({color:t.sea,emissive:t.sea,emissiveIntensity:.25}));sea.rotation.x=-Math.PI/2;sea.position.set(n*DX/2,-2.4,0);W.add(sea);
 const B=new T.InstancedMesh(box,mat(0xffffff),n*2),D=new T.InstancedMesh(new T.CylinderGeometry(.24,.24,.14,14),mat(0xffffff),n*4);B.castShadow=B.receiveShadow=D.receiveShadow=true;const c=new T.Color();
 for(let i=0;i<n;i++){const[x,y,z]=spot(i);c.setHex(t.b[i%t.b.length]);O.position.set(x,y-.3,z);O.scale.set(2,.6,2);O.updateMatrix();B.setMatrixAt(i*2,O.matrix);B.setColorAt(i*2,c);O.position.set(x,y-1.7,z);O.scale.set(1.1,2.2,1.1);O.updateMatrix();B.setMatrixAt(i*2+1,O.matrix);B.setColorAt(i*2+1,c.clone().multiplyScalar(.72));
  c.setHex(t.b[i%t.b.length]).multiplyScalar(1.08);[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([a,b],k)=>{O.position.set(x+a,y+.06,z+b);O.scale.set(1,1,1);O.updateMatrix();D.setMatrixAt(i*4+k,O.matrix);D.setColorAt(i*4+k,c)});
  if(i&&n>1&&i<n-1){const m=new T.Mesh(new T.CylinderGeometry(.34,.34,.1,18),new T.MeshLambertMaterial({color:0xffb400,emissive:0x3a1c00}));m.rotation.x=Math.PI/2;const g=new T.Group();g.add(m);g.position.set(x,y+1.3,z);W.add(g);coins[i]=g}}
 W.add(B,D);
 if(n>1){const[x,y,z]=spot(n-1);mesh(0xffffff,.12,2.8,.12,x-.7,y+1.4,z-.6,W);for(let a=0;a<4;a++)for(let b=0;b<3;b++)mesh((a+b)%2?0x1c1430:0xffffff,.3,.3,.06,x-.49+a*.3,y+2.6-b*.3,z-.6,W)}
 // خلفية من مبانٍ مكعبة وغيوم
 const M=Math.min(90,24+n*3),F=new T.InstancedMesh(box,mat(0xffffff),M);let s=7+w;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<M;i++){const h=2+r()*7;O.position.set(8+(i/M)*(n*DX-24)+r()*2,-2.4+h/2,-9-r()*12);O.scale.set(1.4+r()*2,h,1.4+r()*2);O.updateMatrix();F.setMatrixAt(i,O.matrix);F.setColorAt(i,c.setHex(r()<.5?t.f:t.f2))}W.add(F);
 const K=new T.InstancedMesh(box,new T.MeshLambertMaterial({color:w==4?0xffe98a:0xffffff,transparent:true,opacity:w==5?.18:.92}),30);for(let i=0;i<30;i++){const q=w==4?.14:1;O.position.set(6+(i/30)*(n*DX-14)+r()*3,6+r()*5,-12-r()*8);O.scale.set((1.5+r()*3)*q,.8*q,1.4*q);O.updateMatrix();K.setMatrixAt(i,O.matrix)}W.add(K)}
const stand=i=>{const[x,y,z]=spot(i);A.position.set(x,y+.02,z)};
let look=new T.Vector3(),want=new T.Vector3(),snap=true;
function camera(dt){const p=A.position,idle=st.mode!='run';want.set(p.x+(idle?0:-1.5),idle?1.35+(st.lift||0):.9,0);if(st.fall)want.y=.7;const k=snap?1:Math.min(1,dt*5);look.lerp(want,k);snap=false;const a=cam.aspect,d=idle?(st.mode=='shop'?6:7.4):a>1.9?8.6:10.2;cam.position.set(look.x+(idle?0:1.9),look.y+(idle?.75:2.7),d);cam.lookAt(look);sun.position.set(look.x+4,9,7);sun.target.position.copy(look)}
let last=0,slot=null,raf=0;
function tick(t){raf=0;if(!slot||!slot.isConnected||!cv.isConnected)return;raf=requestAnimationFrame(tick);if(document.hidden)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;const w=slot.clientWidth,h=slot.clientHeight;if(!w)return;if(cv.dataset.z!=w+'x'+h){cv.dataset.z=w+'x'+h;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()}
 const s=t/1000;if(!calm){coins.forEach(c=>c&&(c.rotation.y=s*2.4));if(sea)sea.position.y=-2.4+Math.sin(s*1.4)*.08}
 if(run)run(dt);else if(P.g){const b=calm?0:Math.sin(s*3);P.g.position.y=0;P.g.scale.y=1+b*.012;P.aL.rotation.set(0,0,-.06-b*.03);P.lL.rotation.x=P.lR.rotation.x=0;
  if(st.mode=='run'){A.rotation.y=-Math.PI/4;P.aR.rotation.set(0,0,.06+b*.03)}else{A.rotation.y=st.mode=='shop'?(calm?.4:s*.9):.25+b*.1;P.aR.rotation.set(0,0,st.mode=='shop'?.08:2.6+(calm?0:Math.sin(s*9)*.25))}}
 camera(dt);R.render(S,cam)}
return{
 mount(el,o){slot=el;el.prepend(cv);cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';cv.setAttribute('aria-hidden','true');
  const same=st.w==o.w&&st.n==o.n&&st.mode==o.mode&&st.key==o.key;if(!same){st={...o};run=null;course(o.w,o.n);snap=true}st.at=o.at||0;if(!run)stand(st.at);coins.forEach((c,i)=>c&&(c.visible=i>st.at));if(!raf)raf=requestAnimationFrame(tick)},
 dress:build,
 jump(to,ok,done){const f=spot(st.at),g=spot(to),dir=to>=st.at?1:-1;let t=0;const D=ok?.62:.95;if(calm){if(ok){st.at=to;stand(to)}done?.();return}
  st.fall=!ok;run=dt=>{t+=dt/D;const k=Math.min(t,1);A.rotation.y=-Math.PI/2*dir;
   if(ok){A.position.set(f[0]+(g[0]-f[0])*k,f[1]+(g[1]-f[1])*k+Math.sin(Math.PI*k)*1.7,f[2]+(g[2]-f[2])*k)}
   else{const e=k*.62;A.position.set(f[0]+(g[0]-f[0])*e,f[1]+Math.sin(Math.PI*Math.min(k*1.5,1))*1-(k>.5?(k-.5)**2*17:0),f[2]);P.g.rotation.z=k>.45?(k-.45)*1.6:0}
   const a=Math.sin(Math.PI*Math.min(k*1.4,1));P.aL.rotation.x=P.aR.rotation.x=-2.7*a;P.lL.rotation.x=.9*a;P.lR.rotation.x=-.9*a;
   if(k>=1){run=null;st.fall=false;P.g.rotation.z=0;P.aL.rotation.x=P.aR.rotation.x=0;if(ok){st.at=to;if(coins[to])coins[to].visible=false}stand(st.at);done?.()}}}
}})();
