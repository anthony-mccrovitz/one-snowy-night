import * as T from './three.js';
import {hero,snowman} from './hero.js?v=4';
import {flower,bouquet} from './bouquet.js';
import {village} from './village.js';
const $=s=>document.querySelector(s), canvas=$('#world'), hud=$('#hud');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
const world=new T.Scene(),cam=new T.PerspectiveCamera(51,1,.15,105);
world.background=new T.Color(0x5468ab);
world.fog=new T.FogExp2(0x4f64ae,.024);
const cube=new T.BoxGeometry(), materials=new Map();
const dark=0x30203a,cream=0xffedc3,ice=0xe2f1ff;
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
  scene.add(new T.HemisphereLight(0xe6efff,0xb7a0cd,1.67));
  const moon=new T.DirectionalLight(0xffe0bf,2.05);moon.position.set(-7,12,6);scene.add(moon);
  const rim=new T.DirectionalLight(0xbadfff,1.25);rim.position.set(4,5,-8);scene.add(rim);
}
lights(world);
const solid=new T.Group();world.add(solid);
const obstacles=village(T,solid,box);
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
function glow(parent,x,y,z,s,color=0xffac38){
 const mesh=new T.Sprite(new T.SpriteMaterial({map:disc,color,opacity:.51,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
 mesh.position.set(x,y,z);mesh.scale.set(s,s,1);parent.add(mesh);return mesh;
}
function center(z){
 const t=clamp((5-z)/9,0,4),i=Math.min(3,Math.floor(t)),a=[0,-3,3,-3.5,0];
 return a[i]+(a[i+1]-a[i])*(1-Math.cos((t-i)*Math.PI))/2;
}
box(solid,0,-.45,-18,116,.86,118,0xb6ceee);
const prints=[];
for(let j=0;j<90;j++){
 const z=9-j*.5,x=center(z);
 const left=Math.round((x-2.25)*2)*.5,right=Math.round((x+2.25)*2)*.5;
 box(solid,(left+right)/2,-.055,z,right-left,.14,.5,0x8aa8d6);
 for(const k of [-1,1]){
   const edge=k===-1?left:right;
   box(solid,edge+k*.25,-.04,z,.5,.115,.5,random()>.35?0xb9d1ea:0xacc6e2);
   if(random()<.37)box(solid,edge+k*(.75+random()*.4),.02,z,.48,.14,.45,ice);
 }
 if(z<5&&z>-32&&j%2){
    const p=box(world,x+(j%4===1?.19:-.19),.027,z,.26,.016,.43,0x637da7);
    p.rotation.y=Math.atan(center(z+.5)-center(z-.5))+(j%4===1?.2:-.2);prints.push(p);
 }
}
function pine(x,z,size,decor=false){
 const group=new T.Group();group.position.set(x,0,z);group.scale.setScalar(size);solid.add(group);
 box(group,0,.6,0,.53,1.2,.53,0x633331);
 for(let i=0;i<5;i++){
   const w=3.3-i*.59,y=1.06+i*.78;
   box(group,0,y,0,w,.7,w,i%2?0x0b6354:0x185a54);
   box(group,0,y+.41,0,w+.06,.2,w+.06,ice);
   box(group,0,y+.6,0,w-.34,.2,w-.34,0xf3f9ff);
   for(let k=0;k<4;k++){
      const a=k*Math.PI/2;
      if(decor)for(let m=-1;m<=1;m++){
        const dx=m*w*.32,dz=w/2+.04;
        box(group,dx*Math.cos(a)+dz*Math.sin(a),y+.06+m*m*.1,dz*Math.cos(a)-dx*Math.sin(a),.18,.18,.18,[0xff3257,0xffdc52,0x6fffea,0xff9654][(i+k+m+1)%4],true);
      }
   }
 }
 if(decor){
   for(let i=-2;i<=2;i++)box(group,.18*i,5.03,0,.185,[.17,.43,1.06,.43,.17][i+2],.2,0xffdf71,true);
   glow(world,x,5.04*size,z+.14,2.8*size);
 }
 if(Math.abs(x)<14){
   obstacles.push({x,z,r:.98*size});
   pool(x,z,5*size,4*size);
 }
}
for(let i=0;i<100;i++)pine((random()>.5?1:-1)*(14+random()*18),13-random()*73,.83+random()*1.85);
for(let i=0;i<25;i++)pine(random()*34-17,-45-random()*6,1+random()*1.5);
for(const [x,z,s] of [[-4.9,1,.82],[5,1.5,1],[-6,-9,.93],[5.8,-7,.82],[-5,-16,1.08],[6,-17,.82],[-6,-25,.84],[4.7,-24,1.15],[-4.1,-33,1.25],[4.5,-34,1.35],[-6,9,.95],[6.6,8,1]])pine(x,z,s,true);
function lantern(x,z){
 box(solid,x,1.41,z,.15,2.82,.15,dark);
 box(solid,x,.22,z,.4,.44,.4,0x283458);
 for(let j=0;j<6;j++)box(solid,x,.47+j*.238,z,.18,.13,.18,j%2?0xfff5dc:0xc71f33);
 box(solid,x,2.93,z,.46,.66,.46,0xffdf78,true);
 for(const y of [2.54,3.31])box(solid,x,y,z,.68,.13,.68,dark);
 box(solid,x,3.45,z,.58,.18,.58,ice);
 box(solid,x,3.59,z,.29,.12,.28,ice);
 glow(world,x,2.91,z+.25,2.45);
 pool(x,z,5,5,0xffbd62,.53);
 obstacles.push({x,z,r:.26});
}
for(const [x,z] of [[-3.4,4],[3.1,1],[-5.5,-5],[3.3,-6.6],[5.5,-12.6],[-1,-13],[4.7,-19.6],[-5.9,-20],[1.5,-24],[-5,-29],[3,-30]])lantern(x,z);
for(let i=0;i<7;i++){
 const z=-46-random()*10;
 for(let j=0;j<9;j++)box(solid,-34+i*11,j*2,z,21-2.1*j,3,16-j,j>=6?ice:0x667ab4);
}
batch(solid);
const player=hero(T,box),walker=player.root;
world.add(walker);
const shade=pool(0,5,2.12,1.38,0x202754,.76,.057);
const friend=snowman(T,box);batch(friend);world.add(friend);friend.position.set(1.34,0,1.85);friend.rotation.y=-.5;
pool(1.34,1.85,2.6,1.75);
obstacles.push({x:1.34,z:1.85,r:.5});
const palette=['#ff4263','#ff95c4','#fff8ed','#ffbf2f','#c189fa'];
const items=[-1,-9,-15.5,-22.6,-30].map((z,i)=>{
 const x=center(z)+(i===3?1.18:i===0?.43:0),g=flower(T,box,i);batch(g);world.add(g);g.position.set(x,0,z);
 const aura=glow(g,0,1.2,-.3,3.1,0xffde78);
 const shine=new T.Group();g.add(shine);
 for(let k=0;k<4;k++){
   const a=k*1.57;
   const star=box(shine,Math.cos(a)*.87,1.25+Math.sin(a)*.65,Math.sin(a)*.78,.13,.13,.13,0xffe17c,true);
   star.rotation.z=.78;
 }
 const badge=document.createElementNS('http://www.w3.org/2000/svg','svg');
 badge.setAttribute('viewBox','0 0 16 16');
 badge.innerHTML='<path d="M5 1h6v3h4v7h-4v4H5v-4H1V4h4z" stroke="#fff9" fill="#101c3e"/><path d="M6 6h4v4H6z" fill="#fff7"/>';
 $('#buds').append(badge);
 return {x,z,i,g,shine,aura,badge,patch:pool(x,z,3.2,2.7,0xffef8d,.7)};
});
const flakes=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xffffff}),780);
const powder=Array.from({length:flakes.count},()=>[random()*35-17.5,random()*15,random()*26-24,.028+random()*.065]);
flakes.frustumCulled=false;world.add(flakes);
const transform=new T.Object3D();
function snowfall(time){
 powder.forEach(([x,y,z,w],i)=>{
  transform.position.set(x+Math.sin(time*.8+i)+walker.position.x,(y+15-time*(.5+w*11)%15)%15,z+walker.position.z);
  transform.scale.setScalar(w);transform.rotation.set(time+i,i,i);transform.updateMatrix();flakes.setMatrixAt(i,transform.matrix);
 });flakes.instanceMatrix.needsUpdate=true;
}
const sparks=[];
function burst(x,y,z,n,color){
 for(let j=0;j<n;j++){
  const m=box(world,x,y,z,.12,.12,.12,j%3?color:0xfff7ce,true);
  sparks.push({m,vel:point(random()*5-2.5,random()*4+1,random()*4-2),age:0});
 }
}
const end=new T.Scene(),closeup=new T.PerspectiveCamera(38,1,.1,65);
lights(end);end.background=new T.Color(0x1b224c);
const bunch=bouquet(T,box),bow=bunch.getObjectByName('bow');
bow.removeFromParent();batch(bow);batch(bunch);bunch.add(bow);
end.add(bunch);glow(end,0,.2,-3,12,0x975a6e);
const confetti=[];
for(let j=0;j<115;j++){
 const x=random()*22-11,y=random()*14-7;
 const m=box(end,x,y,-2-random()*5,.06,.06,.06,j%4===0?0xffbf56:0xfbefff,true);
 confetti.push(m);
 if(j%8===0)glow(end,x,y,-4,.56);
}
const keys=new Set(),stick=$('#stick'),knob=$('#stick i'),dialog=$('dialog');
const coarse=matchMedia('(pointer:coarse)').matches;
const vec=point(0,0,0),dest=point(0,0,0),vel=point(0,0,0),pointer=new T.Vector2();
let portrait=1,drag,destination=false,jumpSpeed=0,count=0,state,started,touchTime,winTime,untying,twist=0,yaw=0,lastToast,travel=0;
const say=$('#say'),hint=$('#hint'),toast=$('#toast');
hint.textContent=coarse?'Drag to walk or tap a flower':'WASD or arrows to walk   •   Space to jump';
const cameraShift=new T.Vector3(),look=point(0,0,0);
function resize(){
 const a=innerWidth/innerHeight;
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.7,Math.sqrt(2200000/(innerWidth*innerHeight))));
 renderer.setSize(innerWidth,innerHeight,false);
 cam.aspect=closeup.aspect=a;
 const length=a<.8?Math.min(22,8.5/a):12;
 cameraShift.set(0,length*.565,length*.825);
 cam.fov=a<.8?54:49;
 cam.updateProjectionMatrix();closeup.updateProjectionMatrix();
 closeup.position.set(0,1.2,Math.max(11.8,7.6/a));closeup.lookAt(0,0,0);
}
resize();addEventListener('resize',resize);
const ray=new T.Raycaster(),ground=new T.Plane(point(0,1,0),0);
const screen=v=>{const p=v.project(cam);return {screenX:(p.x+1)*innerWidth/2,screenY:(1-p.y)*innerHeight/2}};
window.gameState=()=>({x:walker.position.x,z:walker.position.z,flowers:items.filter(f=>f.g.visible).map(f=>({x:f.x,z:f.z,...screen(point(f.x,1.2,f.z))}))});
function aim(x,y){
 const option=window.gameState().flowers.find(o=>Math.hypot(o.screenX-x,o.screenY-y)<Math.max(40,innerHeight*.058));
 if(option)dest.set(option.x,0,option.z);
 else{
    ray.setFromCamera(new T.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),cam);
    if(!ray.ray.intersectPlane(ground,dest))return;
 }
 destination=true;started=true;
}
function jump(){
 if(state==='play'&&walker.position.y===0){
   started=true;jumpSpeed=6.5;burst(walker.position.x,.05,walker.position.z,7,0xffffff);window.chime?.(0);
 }
}
$('#jump').onclick=jump;
$('#music').addEventListener('click',e=>{if(e.detail)e.currentTarget.blur()});
function release(){
 drag=null;pointer.set(0,0);knob.style.transform='';stick.classList.remove('moving');stick.style.left=stick.style.top='';
}
canvas.onpointerdown=e=>{
 if(drag||e.button!==0)return;
 canvas.setPointerCapture(e.pointerId);
 const r=stick.getBoundingClientRect(),onPad=r.width&&Math.hypot(e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)<r.width*.58;
 drag={x:onPad?r.x+r.width/2:e.clientX,y:onPad?r.y+r.height/2:e.clientY,id:e.pointerId,onPad,active:false,old:twist};
 destination=false;
 if(onPad)canvas.onpointermove(e);
};
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y,dist=Math.hypot(dx,dy);
 if(dist<6&&!drag.active)return;
 drag.active=true;
 if(state==='gift'){twist=drag.old+dx/108;return}
 if(!drag.onPad){
  stick.classList.add('moving');stick.style.left=drag.x-58+'px';stick.style.top=drag.y-58+'px';
 }
 pointer.set(dx,dy).multiplyScalar(1/Math.max(39,dist));
 knob.style.transform='translate('+pointer.x*34+'px,'+pointer.y*34+'px)';
 started=true;
};
canvas.onpointerup=e=>{
 if(drag?.id!==e.pointerId)return;
 if(!drag.active&&!drag.onPad){
  if(state==='play')aim(e.clientX,e.clientY);
  if(state==='gift'&&Math.abs(e.clientX-innerWidth/2)<innerWidth*.32&&e.clientY>innerHeight*.48&&e.clientY<innerHeight*.76)untie();
 }
 release();
};
canvas.onpointercancel=release;
addEventListener('blur',()=>{keys.clear();release()});
addEventListener('keydown',e=>{
 if(state!=='play'||e.altKey||e.metaKey||e.ctrlKey)return;
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyA','KeyS','KeyD'].includes(e.code)){
  e.preventDefault();document.activeElement.blur();keys.add(e.code);destination=false;started=true;
 }
 if(e.code==='Space'&&!e.repeat&&e.target===document.body){e.preventDefault();jump()}
});
addEventListener('keyup',e=>keys.delete(e.code));
function reset(){
 release();keys.clear();state='play';portrait=1;started=false;destination=false;count=0;jumpSpeed=0;twist=0;untying=false;
 vel.set(0,0,0);walker.position.set(0,0,5);yaw=.03;
 look.set(0,0,1.7);hud.hidden=false;$('#won').hidden=$('#again').hidden=toast.hidden=true;
 $('#untie').textContent='Untie the bow';$('#untie').disabled=false;
 bow.visible=true;bow.position.y=-1.124;bow.rotation.z=0;
 $('#count').textContent='0 / 5';
 items.forEach(({g,badge,patch})=>{
   g.visible=patch.visible=true;badge.classList.remove('got');badge.children[0].setAttribute('fill','#101c3e');badge.children[1].setAttribute('fill','#ffffff77');
 });
}
function collect(f,t){
 f.g.visible=f.patch.visible=false;count++;
 f.badge.children[0].setAttribute('fill',palette[f.i]);f.badge.children[1].setAttribute('fill','#ffdd76');f.badge.classList.add('got');
 $('#count').textContent=count+' / 5';window.chime?.(count-1);
 burst(f.x,1.25,f.z,25,parseInt(palette[f.i].slice(1),16));
 toast.textContent=['For your laugh ♥','For your hugs ♥','For your kindness ♥','For your sunshine ♥','For your heart ♥'][f.i];
 toast.hidden=false;lastToast=t;
 if(count===5){state='finish';winTime=t;release();keys.clear()}
}
function move(dt,time){
 const down=(a,b)=>Number(keys.has(a)||keys.has(b));
 vec.set(down('KeyD','ArrowRight')-down('KeyA','ArrowLeft'),0,down('KeyS','ArrowDown')-down('KeyW','ArrowUp'));
 if(pointer.lengthSq())vec.set(pointer.x,0,pointer.y);
 else if(destination){
   vec.copy(dest).sub(walker.position);vec.y=0;
   if(vec.length()<.19){destination=false;vec.setScalar(0)}
 }
 if(state!=='play')vec.setScalar(0);
 vec.clampLength(0,1).multiplyScalar(5.6);
 vel.lerp(vec,1-Math.exp(-dt*17));
 const p=walker.position;
 p.addScaledVector(vel,dt);
 jumpSpeed-=16*dt;p.y=Math.max(0,p.y+jumpSpeed*dt);
 if(p.y===0)jumpSpeed=0;
 p.x=clamp(p.x,-11.8,11.8);p.z=clamp(p.z,-35,8);
 for(const {x,z,r} of obstacles){
   const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz)||.01;
   if(d<r+.34){p.x+=dx/d*(r+.34-d);p.z+=dz/d*(r+.34-d)}
 }
 if(vel.length()>.2){
   const a=Math.atan2(vel.x,vel.z)-yaw;
   yaw+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-dt*14));
   travel+=vel.length()*dt;
   if(travel>.54&&p.y<.1){travel=0;burst(p.x,.04,p.z,2,0xe8f6ff)}
 }
 walker.rotation.y=yaw;player.tick(time,vel.length()/5.6);
 shade.position.set(p.x,.057,p.z);
 for(const f of items){
  if(!f.g.visible)continue;
  f.g.position.y=.1+.11*Math.sin(time*2.4+f.i);
  f.g.rotation.y=.32*Math.sin(time*1.7+f.i);
  f.shine.rotation.y=time*2;
  f.aura.material.opacity=.44+.18*Math.sin(time*4);
  if(Math.hypot(f.x-p.x,f.z-p.z)<1.55)collect(f,time);
 }
 for(let j=sparks.length-1;j>=0;j--){
   const s=sparks[j];s.age+=dt;s.vel.y-=9*dt;s.m.position.addScaledVector(s.vel,dt);
   s.m.rotation.x+=dt*6;s.m.rotation.z+=dt*4;s.m.scale.setScalar(Math.max(0,.14-s.age*.18));
   if(s.age>.76||s.m.position.y<0){world.remove(s.m);sparks.splice(j,1)}
 }
 look.lerp(point(p.x*.86,0,Math.max(-36.2,p.z-3.3)),1-Math.exp(-dt*7));
 // The first movement pulls the camera smoothly back into the overhead chase view.
 portrait=started?Math.max(0,portrait-dt*1.07):1;
 const mix=portrait*portrait*(3-2*portrait);
 const portraitDistance=Math.max(5.25,2.48/cam.aspect);
 cam.position.copy(look).add(cameraShift).lerp(point(0,3.01,5+portraitDistance),mix);
 cam.lookAt(look.clone().lerp(point(0,innerHeight<690?1.08:1.3,5),mix));cam.updateMatrixWorld();
 const arrow=$('#arrow');
 const nearest=items.filter(f=>f.g.visible).sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))[0];
 if(nearest){
   const q=screen(point(nearest.x,1.2,nearest.z));
   const behind=nearest.z>cam.position.z;
   const qx=behind?innerWidth*.5:q.screenX,qy=behind?innerHeight*2:q.screenY;
   arrow.hidden=qx>22&&qx<innerWidth-22&&qy>65&&qy<innerHeight-75;
   if(!arrow.hidden){
     arrow.style.left=clamp(qx,32,innerWidth-32)+'px';
     arrow.style.top=clamp(qy,92,innerHeight-154)+'px';
     arrow.style.transform='translate(-50%,-50%) rotate('+Math.atan2(qy-innerHeight*.5,qx-innerWidth*.5)+'rad)';
     arrow.onclick=()=>{dest.set(nearest.x,0,nearest.z);destination=true;started=true};
   }
 }else arrow.hidden=true;
 const {screenX,screenY}=screen(point(1.34,2.7,1.85));
 say.style.left=clamp(screenX,85,innerWidth-85)+'px';say.style.top=screenY+'px';
 say.style.opacity=hint.style.opacity=started?0:1;
 if(time-lastToast>1.65)toast.hidden=true;
 if(state==='finish'&&time-winTime>1.2){
    state='gift';winTime=time;hud.hidden=toast.hidden=true;$('#won').hidden=false;window.chime?.(4);release();
 }
}
function untie(){
 if(untying||dialog.open)return;
 if(!bow.visible){dialog.showModal();return}
 untying=true;touchTime=performance.now()/1000;window.chime?.(3);
}
$('#untie').onclick=untie;
$('#keep').onclick=()=>dialog.close();
$('#again').onclick=reset;
function reveal(t,dt){
 const k=Math.min(1,(t-winTime)/.87);
 bunch.scale.setScalar(1-(1-k)**3);
 if(!drag)twist*=Math.exp(-dt*3);
 bunch.rotation.y=twist+Math.sin(t*1.38)*.19+(1-k)**3*4;
 bunch.position.y=.07*Math.sin(t*2);
 if(untying){
   const a=(t-touchTime)*1.5;
   bow.position.y=-1.124-a*a*7;bow.rotation.z=a*3;
   if(a>=1){bow.visible=false;untying=false;dialog.showModal();$('#untie').textContent='Read my note';$('#again').hidden=false}
 }
 for(const c of confetti){c.position.y-=dt*.7;if(c.position.y<-7)c.position.y=7;c.rotation.z+=dt}
 renderer.render(end,closeup);
}
let last=performance.now()/1000;
reset();
function frame(ms){
 const time=ms/1000,dt=Math.min(.068,time-last);last=time;
 if(state!=='gift'){
   move(dt,time);snowfall(time);solid.userData.villageTick(time);renderer.render(world,cam);
 }else reveal(time,dt);
 $('#load').hidden=true;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
