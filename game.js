import * as T from './three.js';
import {hero,animal,snowman} from './hero.js?v=5';
import {flower,bouquet} from './bouquet.js?v=5';
import {slope} from './slope.js?v=5';
const $=s=>document.querySelector(s), canvas=$('#world'), hud=$('#hud');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
const world=new T.Scene(),cam=new T.PerspectiveCamera(51,1,.15,105);

world.fog=new T.FogExp2(0x92ccf7,.023);
const cube=new T.BoxGeometry(), materials=new Map();

const point=(x,y,z)=>new T.Vector3(x,y,z);
const clamp=(a,l,h)=>Math.min(h,Math.max(l,a));
let seed=309;
function random(){seed=seed*16807%2147483647;return seed/2147483647}
function box(g,x,y,z,w,h,d,c,lit=false){
  const id=c+(lit?2**24:0);
  if(!materials.has(id))materials.set(id,lit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}));
  const m=new T.Mesh(cube,materials.get(id));
  m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m;
}
// Collapse rigid voxel assemblies into a pair of instanced draw calls.
function batch(root){
  root.updateWorldMatrix(true,true);
  const inverse=root.matrixWorld.clone().invert(),sets=[[],[]];
  root.traverse(o=>{if(o.geometry===cube&&!o.isInstancedMesh)sets[o.material.isMeshBasicMaterial?1:0].push(o)});
  sets.forEach((meshes,i)=>{
    if(!meshes.length)return;
    const batch=new T.InstancedMesh(cube,i?new T.MeshBasicMaterial():new T.MeshLambertMaterial(),meshes.length);
    meshes.forEach((m,k)=>{
      batch.setMatrixAt(k,m.matrixWorld.clone().premultiply(inverse));batch.setColorAt(k,m.material.color);m.removeFromParent();
    });
    root.add(batch);
  });
}
function lights(scene){
  scene.add(new T.HemisphereLight(0xeff8ff,0xd8dbff,1.65));
  const sun=new T.DirectionalLight(0xfff3d9,1.9);sun.position.set(-7,12,6);scene.add(sun);
  const rim=new T.DirectionalLight(0xd8f2ff,1.17);rim.position.set(4,5,-8);scene.add(rim);
}
lights(world);
const solid=new T.Group();world.add(solid);
slope(T,solid,box);
function gradient(){
 const c=document.createElement('canvas');c.width=c.height=96;
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);
 g.addColorStop(0,'#fff');g.addColorStop(.42,'#fff6');g.addColorStop(1,'#fff0');
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96);return new T.CanvasTexture(c);
}
const disc=gradient(),plane=new T.PlaneGeometry();
function pool(x,z,w,d,color=0x3e427e,opacity=.45,level=.038){
 const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({map:disc,color,transparent:true,opacity,depthWrite:false}));
 mesh.position.set(x,level,z);mesh.rotation.x=-Math.PI/2;mesh.scale.set(w,d,1);world.add(mesh);return mesh;
}
// A few high clouds and low, soft shadows give the slope depth.
for(let j=0;j<18;j++){
 const x=random()*52-26,y=4+random()*8,z=-27-random()*10;
 for(let i=-2;i<=2;i++)box(solid,x+i*1.45,y,z,1.55,1.1+random()*(3-Math.abs(i)),2.3,0xffffff,true);
}
batch(solid);
const player=hero(T,box,batch),walker=player.root,shade=pool(0,4,2.05,1.29,0x233664,.62);
world.add(walker);
function heart(){
 const h=new T.Group();
 for(let i=-2;i<=2;i++){
  const height=[3,5,4,5,3][i+2]*.082;
  box(h,i*.082,(Math.abs(i)-2)*.082+height/2,0,.083,height,.099,0xff3867,true);
 }
 box(h,-.09,.243,.054,.067,.062,.015,0xffe7ee,true);
 batch(h);return h;
}
function badge(color){
 const b=document.createElementNS('http://www.w3.org/2000/svg','svg');
 b.setAttribute('viewBox','-12 -12 24 24');b.style.setProperty('--petal',color);
 b.innerHTML='<g fill="currentColor">'+[0,60,120].map(a=>'<rect x="-4" y="-11" width="8" height="22" rx="4" transform="rotate('+a+')"/>').join('')+'</g><circle r="4.15" fill="#fff9ed"/>';
 $('#buds').append(b);return b;
}
const pals=[[-1.75,.24,1,'#ff508e',2],[1.32,-6,4,'#ae76ee',1],[-1.47,-12.6,3,'#ff9526',0]].map(([x,z,type,color,kind],i)=>{
 const {root,tick}=animal(T,box,kind,batch);
 const bloom=flower(T,box,type);batch(bloom);
 const marker=heart();
 world.add(root,marker,bloom);
 return {root,tick,bloom,marker,x,z,i,color,icon:badge(color),shade:pool(x,z,1.68,1.08,0x364c89,.61)};
});
// Animated petals in one draw call per scene.
const colors=[0xf95182,0xff8693,0xffb3d4,0xffde4c,0xfffaf2,0xed8eee];
function petals(scene,count){
 const group=new T.InstancedMesh(cube,new T.MeshBasicMaterial(),count),m=new T.Object3D();
 const particles=Array.from({length:count},(_,i)=>{
  group.setColorAt(i,new T.Color(colors[i%colors.length]));return {age:10,p:point(0,0,0),v:point(0,0,0)};
 });
 let next=0;group.frustumCulled=false;scene.add(group);
 return {
  spray(x,y,z,n,energy=1){
   for(let k=0;k<n;k++){
    const it=particles[(next++)%count],a=random()*Math.PI*2,r=1.35+random()*2.3;
    it.age=0;it.life=1.1+random()*.83;it.p.set(x,y,z);it.size=(.065+random()*.085)*energy;
    it.v.set(r*Math.cos(a)*energy,random()*4.6*energy+1,r*Math.sin(a)*.63);
   }
  },
  tick(dt){
   particles.forEach(({p,v,life,age,size},i)=>{
    if(age>=(life||0)){m.scale.setScalar(0)}
    else{
     m.position.copy(p);v.y-=dt*7.9;p.addScaledVector(v,dt);
     const s=size*Math.min(1,(life-age)*3);
     m.scale.set(s,s*.58,s*.21);m.rotation.set(i+age*4,age*5,i*3+age*7);
     particles[i].age+=dt;
    }
    m.updateMatrix();group.setMatrixAt(i,m.matrix);
   });group.instanceMatrix.needsUpdate=true;
  }
 };
}
const petalsOnSnow=petals(world,110);
const end=new T.Scene(),closeup=new T.OrthographicCamera(-4,4,4,-4,.1,50);
lights(end);closeup.position.set(0,.7,14);closeup.lookAt(0,0,0);
const bunch=bouquet(T,box,batch);end.add(bunch);
const party=petals(end,225),stars=[];
for(let i=0;i<60;i++){
 const g=new T.Group(),c=i%2?0xfffcdf:0xffffff;
 box(g,0,0,0,.07,.31,.05,c,true);box(g,0,0,0,.26,.07,.05,c,true);
 g.position.set(17*random()-8.5,random()*12-6,-4);batch(g);end.add(g);stars.push(g);
}
const keys=new Set(),vel=point(0,0,0),dir=point(0,0,0);
const stick=$('#stick'),hint=$('#hint'),won=$('#won'),coarse=matchMedia('(pointer:coarse)').matches;
if(!coarse)hint.textContent='Click to ski!';

const look=point(0,0,0);
const screen=v=>{const p=v.applyMatrix4(grade.matrixWorld).project(cam);return {screenX:(p.x+1)*innerWidth/2,screenY:(1-p.y)*innerHeight/2}};
let state,count,started,drag,jumpSpeed,time=0,finishTime,portrait,yaw,twist,lastBurst,endHeight;
let steer=null,runTime=0;
function resize(){
 const a=innerWidth/innerHeight;
 renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(2250000/(innerWidth*innerHeight))));
 renderer.setSize(innerWidth,innerHeight,false);
 cam.aspect=a;cam.fov=a<.76?54:48;cam.updateProjectionMatrix();
 endHeight=Math.max(9.35,5.62/a);
 closeup.top=endHeight/2;closeup.bottom=-endHeight/2;closeup.left=-endHeight*a/2;closeup.right=endHeight*a/2;
 closeup.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
function reset(){
 world.add(walker);walker.rotation.set(0,.04,0);
 state='play';started=false;count=0;portrait=1;twist=0;jumpSpeed=0;yaw=.04;steer=null;runTime=0;
 document.body.classList.remove('party');
 hint.classList.remove("tip");hint.textContent=coarse?"Tap to ski!":"Click to ski!";hint.style.opacity=1;hud.hidden=false;won.hidden=true;
 walker.position.set(0,0,4);vel.set(0,0,0);look.set(0,0,0);
 $('#buds').setAttribute('aria-label','0 of 3 flowers');
 for(const f of pals){
  f.claimed=false;f.when=-10;f.slot=-1;
  world.add(f.root,f.marker);f.root.position.set(f.x,0,f.z);f.root.scale.setScalar(1);
  f.root.rotation.set(0,0,0);f.marker.visible=f.bloom.visible=true;f.icon.classList.remove('got');
 }
}
function info(f){return {x:f.x,z:f.z,...screen(point(f.x,.78,f.z))}}
window.gameState=()=>({x:walker.position.x,z:walker.position.z,state,flowers:pals.filter(f=>!f.claimed).map(info)});
const guide=snowman(T,box);batch(guide);world.add(guide);
guide.position.set(1.52,0,1.25);guide.rotation.y=-.43;
pool(1.52,1.25,2.4,1.6,0x324886,.57);
const grade=new T.Group();
// Pitch the entire piste and its tracking camera down the mountainside.
grade.rotation.x=-.135;grade.add(world,cam);grade.updateMatrixWorld(true);
const dust=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xffffff}),580);
const flakes=Array.from({length:dust.count},()=>[random()*25-12.5,random()*14,random()*25-20,.019+random()*.047]);
const dummy=new T.Object3D();
world.add(dust);dust.frustumCulled=false;
function snow(t){
 flakes.forEach(([x,y,z,r],i)=>{
   dummy.position.set(x+.48*Math.sin(t+i),((y+14-(t*(.49+r*13))%14)%14),z+walker.position.z);
   dummy.rotation.set(i,t+i,i);dummy.scale.setScalar(z>3?.022:r);dummy.updateMatrix();dust.setMatrixAt(i,dummy.matrix);
 });dust.instanceMatrix.needsUpdate=true;
}
// Twin ski grooves and a plume of loose powder.
const trails=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0x92b3d5,transparent:true,opacity:.55}),460);
const powder=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xffffff}),130);
world.add(trails,powder);powder.frustumCulled=trails.frustumCulled=false;
const sprays=Array.from({length:powder.count},()=>({p:point(0,0,0),v:point(0,0,0),age:2}));
let cursor=0,mark=point(0,0,0);
function tracks(dt,p){
 if(!started){mark.copy(p);trails.count=0;powder.visible=false;return}
 powder.visible=true;
 const dx=p.x-mark.x,dz=p.z-mark.z,len=Math.hypot(dx,dz);
 if(len>.106){
  if(p.y<.09&&trails.count<trails.instanceMatrix.count-1){
    for(const s of [-1,1]){
     dummy.position.set(mark.x+.5*dx+s*.18,.024,mark.z+.5*dz);
     dummy.rotation.set(0,Math.atan2(dx,dz),0);dummy.scale.set(.086,.01,len+.046);
     dummy.updateMatrix();trails.setMatrixAt(trails.count++,dummy.matrix);
    }
    trails.instanceMatrix.needsUpdate=true;
    for(let k=0;k<10;k++){
     const f=sprays[cursor++%sprays.length],side=k%2?1:-1;
     f.p.copy(p);f.p.x+=side*.2;f.p.z+=.44;f.age=0;
     f.v.set(side*(.4+random()*2)-vel.x*.34,1+random()*2,random()*1.8);
    }
  }
  mark.copy(p);
 }
 sprays.forEach((s,i)=>{
  s.age+=dt;
  if(s.age>.65)dummy.scale.setScalar(0);
  else{
   s.v.y-=10*dt;s.p.addScaledVector(s.v,dt);dummy.position.copy(s.p);
   dummy.scale.setScalar(Math.max(0,.107-s.age*.16));dummy.rotation.set(s.age*4,i,s.age*13);
  }
  dummy.updateMatrix();powder.setMatrixAt(i,dummy.matrix);
 });powder.instanceMatrix.needsUpdate=true;
}
function start(){
 if(state!=='play')return;
 if(!started){started=true;window.chime?.(0);hint.style.opacity=0}
}
function jump(){
 if(state==='play'&&walker.position.y===0){start();jumpSpeed=5.7;window.chime?.(1)}
}
function release(){drag=null;stick.hidden=true;}
function direct(x,y){
 const target=pals.find(f=>{
   if(f.claimed)return false;
   const a=info(f);
   return Math.hypot(a.screenX-x,a.screenY-y)<Math.max(52,innerHeight*.083);
 });
 if(target)steer=target.x;
 else if(y<innerHeight*.81)steer=clamp((x/innerWidth-.5)*6.6,-2.83,2.83);
 else steer=null;
}
canvas.onpointerdown=e=>{
 if(e.button!==0||drag)return;
 canvas.setPointerCapture(e.pointerId);
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,old:twist,start:walker.position.x};
 if(state==='play'){
  const was=started;start();direct(e.clientX,e.clientY);
  if(was&&Math.abs(e.clientX/innerWidth-.5)<.13&&e.clientY>innerHeight*.55)jump();
 }
};
canvas.onpointermove=e=>{
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(Math.hypot(dx,dy)<9&&!drag.moved)return;
 drag.moved=true;
 if(state==='party'){twist=drag.old+dx*.011;return}
 if(state==='play'){
  if(dy<-70&&!drag.jumped){jump();drag.jumped=true}
  steer=clamp(drag.start+dx*7/Math.min(innerWidth,700),-2.93,2.93);
 }
};
canvas.onpointerup=e=>{
 if(e.pointerId!==drag?.id)return;
 if(!drag.moved&&state==='party')celebrate();release();
};
canvas.onpointercancel=release;
addEventListener('blur',()=>{release();keys.clear()});
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==='Space'&&e.target===document.body&&!e.repeat){
  e.preventDefault();if(state==='party')celebrate();else jump();
 }
 if(state!=='play')return;
 if(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight'].includes(e.code)){
  e.preventDefault();document.activeElement.blur();keys.add(e.code);start();steer=null;
 }
});
addEventListener('keyup',e=>keys.delete(e.code));
$('#music').addEventListener('click',e=>{if(e.detail)e.currentTarget.blur()});
$('#again').onclick=()=>{release();keys.clear();reset();document.activeElement.blur()};
function receive(f){
 f.claimed=true;f.slot=count++;f.when=time;f.origin=f.bloom.position.clone();f.marker.visible=false;
 f.icon.classList.add('got');$('#buds').setAttribute('aria-label',count+' of 3 flowers');
 window.chime?.(count);steer=null;
 petalsOnSnow.spray(f.root.position.x,1,f.root.position.z,28,1);
 if(count===3){
  state='finish';finishTime=time;keys.clear();release();
 }
}
function run(dt){
 const p=walker.position,down=(a,b)=>Number(keys.has(a)||keys.has(b));
 const side=down('KeyD','ArrowRight')-down('KeyA','ArrowLeft');
 const fast=down('KeyW','ArrowUp'),slow=down('KeyS','ArrowDown');
 if(started)runTime+=dt;
 const target=pals[count];
 if(started&&state==='play'){
  const toward=steer??(target.x*.68);
  const vx=side?side*3.65:clamp((toward-p.x)*2.4,-3.5,3.5);
  dir.set(vx,0,-(2.12+.81*fast-.6*slow+.24*Math.sin(runTime*2.8)));
 }else dir.setScalar(0);
 vel.lerp(dir,1-Math.exp(-dt*6));
 p.addScaledVector(vel,dt);p.x=clamp(p.x,-2.94,2.94);
 jumpSpeed-=14.5*dt;p.y=Math.max(0,p.y+jumpSpeed*dt);if(p.y===0)jumpSpeed=0;
 const speed=clamp(-vel.z/2.2,0,1);
 const desired=state==='finish'||!started?.04:Math.PI-Math.atan(vel.x*.31);
 yaw+=(desired-yaw)*(1-Math.exp(-dt*8));
 walker.rotation.y=yaw;walker.rotation.z=-vel.x*.086;
 player.tick(time,speed);shade.position.set(p.x,.033,p.z);
 tracks(dt,p);
 guide.rotation.z=Math.sin(time*2.5)*.057;
 for(const f of pals){
  const {root,marker,bloom,i}=f,age=time-f.when;
  let pace=0;
  if(!f.claimed){
   const dist=p.z-f.z,approach=started?clamp(1-dist/3.5,0,1):0;
   const targetX=f.x+(p.x-f.x)*approach*.67;
   root.position.x+=(targetX-root.position.x)*(1-Math.exp(-dt*6));
   root.position.z=f.z+approach*.38;
   root.rotation.y=.16*Math.sin(time*1.7+i)-f.x*.12;
   marker.position.set(root.position.x,(i===2?2.02:1.73)+.07*Math.sin(time*4+i),root.position.z);
   marker.rotation.y=.25*Math.sin(time*3);marker.scale.setScalar(.86+.091*Math.cos(time*4.7));
   const side=i===1?-1:1;
   bloom.position.copy(root.position).add(point(side*.43,(i===0?.019:.21)+.04*Math.sin(time*4),.38));
   bloom.rotation.z=side*(-.42+.075*Math.sin(time*4));bloom.scale.setScalar(i===0?.45:.53);
   if(started&&(dist<.65||Math.hypot(root.position.x-p.x,root.position.z-p.z)<1.42))receive(f);
   pace=approach;
  }else{
   const follow=point(clamp(p.x+[1.15,-1.15,0][i],-3.3,3.3),0,p.z+(i===2?1.59:.52));
   root.position.lerp(follow,1-Math.exp(-dt*6.1));
   root.position.y=Math.max(0,1-age*1.25)*Math.abs(Math.sin(age*7))*.73;
   root.rotation.y=.17*Math.sin(time*2.08+i);
   const fly=Math.min(1,age/.65);
   bloom.position.copy(f.origin).lerp(point(p.x+.2*(i-1),1.09+p.y,p.z+.53),fly);
   bloom.position.y+=Math.sin(Math.PI*fly)*1.12;
   bloom.rotation.z=.44*(i-1)+Math.sin(Math.PI*fly)*.67;
   bloom.scale.setScalar(.54-.26*fly);pace=.94;
  }
  f.shade.position.set(root.position.x,.023,root.position.z);
  f.tick(time,pace);
 }
 petalsOnSnow.tick(dt);solid.userData.tick?.(time);snow(time);
 if(started&&runTime>1.15&&runTime<3.45){
   hint.classList.add('tip');hint.textContent=coarse?'Drag to steer':'←  Steer  →';hint.style.opacity=1;
 }else if(started)hint.style.opacity=0;
 if(started)portrait=Math.max(0,portrait-dt*.95);
 const mix=portrait**2*(3-2*portrait),a=cam.aspect;
 const length=Math.max(9.4,5.69/a);
 look.lerp(point(p.x*.48,.49,p.z-2.42),1-Math.exp(-dt*9));
 cam.position.copy(look).add(point(0,.53*length,.848*length)).lerp(point(0,3.5,4+Math.max(6.52,2.97/a)),mix);
 cam.lookAt(look.clone().lerp(point(0,1.42,3.74),mix).applyMatrix4(grade.matrixWorld));
 grade.updateMatrixWorld(true);
 if(state==='finish'&&time-finishTime>1.2)showFlowers();
}
const partyFloor=new T.Group();end.add(partyFloor);
for(let i=-24;i<=24;i++){
 box(partyFloor,i*.54,-2.32-.009*i*i,0,.545,5,4,0xfffaff);
}
batch(partyFloor);
function showFlowers(){
 state='party';finishTime=time;lastBurst=-20;release();
 hud.hidden=true;won.hidden=false;document.body.classList.add('party');
 end.add(walker);walker.rotation.set(0,.03,0);
 for(const f of pals)end.add(f.root);
 window.chime?.(4);
 party.spray(0,0,0,148,1.38);
}
function celebrate(){
 if(time-lastBurst<.24)return;
 lastBurst=time;window.chime?.(3);
 party.spray(0,.7,1,85,1.25);
}
function reveal(dt){
 const t=time-finishTime;
 const beat=Math.max(0,1-(time-lastBurst));
 const entry=clamp(t/.53,0,1);
 const base=-.35*endHeight;
 partyFloor.position.y=base-.22;
 bunch.position.y=.069*endHeight;
 bunch.scale.setScalar(Math.min(1.04,endHeight*.106));
 if(!drag)twist*=Math.exp(-dt*3.3);
 bunch.rotation.y=twist+.14*Math.sin(t*1.52)+1.88*(1-entry)**3;
 bunch.userData.tick(t,beat);
 const scale=clamp(endHeight/11.4,.78,1.04);
 const pulse=j=>Math.max(0,Math.sin(t*4.6+j))**3*(.18+beat*.64);
 walker.position.set(-.57*scale,base+pulse(1),1.4);
 walker.scale.setScalar(scale);
 walker.rotation.z=.069*Math.sin(t*4);
 player.tick(time,.26);
 for(const f of pals){
   const i=f.i;
   f.root.position.set([-1.89,.67,1.83][i]*scale,base+pulse(i+2.6),1);
   f.root.rotation.y=.2*Math.cos(t*3+i);
   f.root.scale.setScalar(scale*1.08);f.tick(time,.8);
 }
 stars.forEach((s,i)=>{
   s.rotation.z=.28*Math.sin(t+i);s.scale.setScalar(.63+.42*Math.cos(t*2+i));
 });
 if(Math.floor(t*3)!==Math.floor((t-dt)*3))party.spray((random()-.5)*8,6,-2,2,.56);
 party.tick(dt);renderer.render(end,closeup);
}
let last=performance.now();
reset();
function frame(ms){
 const dt=clamp((ms-last)/1000,0,.086);last=ms;time+=dt;
 if(state==='party')reveal(dt);
 else{
  walker.scale.setScalar(1);
  run(dt);
  if(state!=='party')renderer.render(world,cam);else reveal(dt);
 }
 $('#load').hidden=true;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
