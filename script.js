'use strict';
const $ = s => document.querySelector(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const action=$('#action'), guide=$('#guide'), flower=$('#flower'), ribbon=$('#ribbon');
const globe=$('.globe'), present=$('.present'), letter=$('dialog'), again=$('#again');
const stops=[
  ['By the cottage','For your laugh','I’d tell a hundred bad jokes to hear it.', 'red rose'],
  ['On the bridge','For your hand','My favorite place to put mine.', 'white anemone'],
  ['Under the lights','For your heart','I feel so lucky you let me in.', 'pink ranunculus']
];
const blooms=stops.map((s,i)=>{const img=new Image();img.src='art/f'+i+'.webp';img.alt='';return img});
let step=-1, busy=false;
const wait=ms=>new Promise(done=>setTimeout(done,reduce.matches?25:ms));
function animate(el,frames,ms){
  if(!reduce.matches) el.animate(frames,{duration:ms,easing:'ease-in-out'});
}
function caption(place,title,line,label){
  $('#place').textContent=place;
  $('h1').textContent=title;
  $('#line').textContent=line;
  $('#action span').textContent=label;
  animate($('header'),[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],480);
}
function hop(){
  animate(guide,[{transform:'none'},{transform:'translateY(-11%) rotate(6deg)'},{transform:'none'},{transform:'translateY(-6%) rotate(-5deg)'},{transform:'none'}],720);
}
async function arrive(i){
  step=i;
  document.body.dataset.step='walk';
  $('#land').style.transform='translateX(-'+(i*100/3)+'%)';
  const [place,title,line,name]=stops[i];
  caption(place+'  ·  '+(i+1)+' / 3',title,line,['Pick the rose','Pick the anemone','Pick the ranunculus'][i]);
  hop();
  if(i) await wait(770);
  $('#bloom').src=blooms[i].src;
  flower.setAttribute('aria-label','Pick the '+name);
  flower.hidden=false;
  await wait(450);
  busy=false;
}
async function pick(){
  const slot=$('#collection').children[step];
  const rect=flower.getBoundingClientRect(), end=slot.getBoundingClientRect();
  flower.hidden=true;
  const petal=blooms[step].cloneNode();
  document.body.append(petal);
  Object.assign(petal.style,{position:'fixed',left:rect.x+'px',top:rect.y+'px',width:rect.width+'px',pointerEvents:'none',zIndex:4,transformOrigin:'50% 33%'});
  const dx=end.x+end.width/2-rect.x-rect.width/2,dy=end.y+end.height/2-rect.y-rect.height*.33;
  animate(petal,[{transform:'none'},{transform:'translate(-55%,-60%) scale(1.32) rotate(-14deg)',offset:.36},{transform:'translate('+dx+'px,'+dy+'px) scale(.37)'}],710);
  await wait(695);
  slot.replaceChildren(blooms[step]);
  petal.remove();
  animate(slot,[{transform:'scale(1.4)'},{transform:'none'}],350);
  if(step<2) return arrive(step+1);
  await wait(450);
  step=3;
  animate(globe,[{opacity:1},{opacity:0,transform:'scale(.8)'}],390);
  await wait(375);
  globe.hidden=true;
  present.hidden=false;
  document.body.dataset.step='gift';
  caption('Picked with love','All for you','There’s a note tucked under the bow.','Untie the ribbon');
  animate(present,[{opacity:0,transform:'translateY(12%) scale(.7) rotate(-7deg)'},{opacity:1,transform:'none'}],850);
  window.chime?.(4);
  await wait(450);
  busy=false;
  action.focus({preventScroll:true});
}
async function advance(){
  if(busy || letter.open)return;
  busy=true;
  window.chime?.(step+1);
  if(step<0)return arrive(0);
  if(step<3)return pick();
  if(!ribbon.hidden){
    animate(ribbon,[{transform:ribbon.style.transform||'none'},{transform:'scaleX(1.4) scaleY(.66)'},{transform:'translate(70%,60%) rotate(25deg) scale(.5)',opacity:0}],540);
    await wait(526);
    ribbon.hidden=true;
    caption('Picked with love','All for you','Yours to keep, even after the snow melts.','Read my note');
    again.hidden=false;
  }
  letter.showModal();
  busy=false;
}
action.onclick=flower.onclick=advance;
guide.onclick=()=>{
  if(busy)return;
  hop();
  window.chime?.(1);
  const heart=document.createElement('span');
  heart.textContent='♥';
  heart.style.cssText='position:absolute;top:0;left:84%;color:#b41e2f;font-size:clamp(26px,5vw,48px);text-shadow:0 0 10px #ffe6ad;pointer-events:none';
  guide.append(heart);
  animate(heart,[{transform:'scale(.3)'},{transform:'translateY(-55%)'},{transform:'translateY(-130%)',opacity:0}],900);
  setTimeout(()=>heart.remove(),880);
};
let drag;
ribbon.onpointerdown=e=>{
  if(busy)return;
  drag=[e.clientX,e.clientY];
  ribbon.setPointerCapture(e.pointerId);
};
ribbon.onpointermove=e=>{
  if(!drag || busy)return;
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];
  ribbon.style.transform='translate('+dx*.45+'px,'+dy*.45+'px) rotate('+dx/4+'deg)';
  if(Math.hypot(dx,dy)>52){drag=null;advance()}
};
ribbon.onpointercancel=ribbon.onpointerup=()=>{drag=null;if(!busy)ribbon.style.transform=''};
ribbon.onclick=advance;
$('#back').onclick=$('#close').onclick=()=>letter.close();
letter.onclose=()=>action.focus({preventScroll:true});
again.onclick=()=>{
  if(busy)return;
  step=-1;
  document.body.dataset.step='intro';
  again.hidden=present.hidden=true;
  ribbon.hidden=globe.hidden=false;
  ribbon.style.transform='';
  $('#land').style.transform='';
  $('#collection').querySelectorAll('span').forEach(s=>s.replaceChildren());
  caption('For my love','One Snowy Night','Come take a little walk with me.','Step inside');
  action.focus({preventScroll:true});
};

// Two snowfalls. The flakes under glass respond to a finger brushing the globe.
const sky=$('#snow'), flakes=$('#flurry');
let gust=0, previous=0, frame;
function field(canvas,count,scale){
  const c=canvas.getContext('2d');
  const points=Array.from({length:count},()=>({x:Math.random(),y:Math.random(),r:.38+Math.random()**2*1.8,phase:Math.random()*6.28}));
  let w,h;
  function measure(){
    const ratio=Math.min(2,devicePixelRatio||1);
    w=canvas.clientWidth;h=canvas.clientHeight;
    canvas.width=w*ratio;canvas.height=h*ratio;c.scale(ratio,ratio);
  }
  new ResizeObserver(measure).observe(canvas);
  measure();
  return function draw(t,dt,wind){
    if(!w||!h)return;
    c.clearRect(0,0,w,h);
    c.fillStyle='#fffefa';
    for(const p of points){
      const drift=Math.sin(t*.001+p.phase);
      p.x=(1+p.x+dt*(drift*9+wind*(p.y-.5)*4)/w)%1;
      p.y=(1+p.y+dt*(8+p.r*12+wind*(.5-p.x)*3)/h)%1;
      c.globalAlpha=.45+.26*drift;
      c.beginPath();
      c.arc(p.x*w,p.y*h,p.r*scale,0,Math.PI*2);
      c.fill();
    }
  };
}
const outside=field(sky,innerWidth<600?76:190,1);
const inside=field(flakes,90,.93);
function snow(t){
  const dt=Math.min(.05,(t-previous)/1000);
  previous=t;
  outside(t,dt,0);
  if(!globe.hidden) inside(t,dt,gust);
  gust*=Math.exp(-dt*2.3);
  if(!reduce.matches)frame=requestAnimationFrame(snow);
}
reduce.onchange=()=>{cancelAnimationFrame(frame);snow(performance.now())};
snow(performance.now());
$('.orb').addEventListener('pointerdown',e=>{gust=e.clientX<innerWidth/2?-200:200});
$('.orb').addEventListener('pointermove',e=>{if(e.buttons)gust=Math.min(300,Math.max(-300,gust+e.movementX*8))});
