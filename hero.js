// The walkers share a knit pattern and palette. Joint origins are at the pivots,
// so any rigid group of boxes can be merged without losing its animation.
const red=0xe62d3e, wine=0xa71937, rose=0xff5360, milk=0xfff6d8,
  teal=0x079595, deep=0x086269, mint=0x52cec0, gold=0xffbe47,
  cocoa=0x572d2c, hair=0xffd457, coal=0x241927;

function joint(T,parent,x=0,y=0,z=0){
  const part=new T.Group();
  part.position.set(x,y,z);
  parent.add(part);
  return part;
}

function cap(box,parent,y,scale){
  const knit=(x,h,z,w,t,d,c)=>box(parent,x*scale,y+h*scale,z*scale,w*scale,t*scale,d*scale,c);
  knit(0,0,0,.87,.115,.79,red);
  knit(0,.096,0,.77,.1,.7,wine);
  knit(-.03,.17,-.01,.65,.09,.58,red);
  knit(-.085,.233,-.025,.46,.065,.44,rose);
  knit(-.13,.315,-.025,.195,.17,.19,milk);
  knit(-.13,.315,-.025,.145,.205,.15,0xffffff);
  for(const i of [-1,1]){
    for(let k=-2;k<=2;k++){
      knit(k*.15,0,i*.397,.045,.054,.014,milk);
    }
    knit(i*.437,0,0,.014,.054,.062,milk);
  }
}

function eyes(box,head,width,y,z){
  for(const side of [-1,1]){
    const x=width*side;
    box(head,x,y,z,.081,.114,.032,coal);
    box(head,x-.015,y+.025,z+.019,.031,.033,.012,0xffffff);
    box(head,x*1.46,y-.077,z,.108,.054,.017,0xff8882);
  }
}

export function hero(T,box,batch=()=>{}){
  const root=new T.Group(), body=joint(T,root), head=joint(T,body,0,1.253,.018);
  const skis=joint(T,root), arms=[], poles=[];
  // Flared coat, wool collar, toggles, embroidered pockets.
  box(body,0,.724,0,.575,.5,.433,teal);
  box(body,0,.531,0,.65,.173,.49,deep);
  box(body,0,.555,.006,.656,.094,.499,teal);
  box(body,0,.709,.222,.043,.338,.024,deep);
  for(let i=0;i<2;i++) box(body,0,.68+.137*i,.247,.06,.055,.04,gold);
  for(const s of [-1,1]){
    box(body,s*.196,.636,.236,.133,.071,.046,mint);
    const leg=joint(T,skis,s*.194,.575,0);
    // Laminated sidewalls, bright topsheets, inset chevrons and raised tips.
    const ski=joint(T,skis,s*.194,0,0);
    box(ski,0,.029,.02,.228,.057,1.924,0x203364);
    box(ski,0,.068,.02,.224,.039,1.92,0xff214b);
    for(const z of [-.84,-.76,.618,.708]){
      box(ski,0,.089,z,.224,.01,.046,z===-.76||z===.618?gold:milk);
    }
    for(const z of [-.365,.465])box(ski,0,.09,z,.061,.011,.192,0xffaf27);
    box(ski,0,.121,-.135,.22,.095,.085,0x334067);
    box(ski,0,.119,.237,.22,.088,.091,0x334067);
    const tip=joint(T,ski,0,.043,.964);
    tip.rotation.x=-.53;
    box(tip,0,0,.107,.222,.071,.229,0xff214b);
    box(tip,0,0,.238,.159,.068,.062,0xff214b);
    box(tip,0,.039,.146,.175,.013,.058,milk);
    const pole=joint(T,root);
    poles.push(pole);
    box(pole,0,.011,0,.064,.268,.064,0x203364);
    box(pole,0,.153,0,.082,.045,.082,gold);
    box(pole,0,-.588,0,.042,.944,.042,0x22335a);
    box(pole,0,-.47,0,.046,.249,.046,0x27edfa);
    box(pole,0,-.945,0,.166,.042,.166,0xfa1847);
    box(pole,0,-1.051,0,.039,.098,.039,0x46648a);
    box(leg,0,-.155,0,.196,.31,.202,0x253052);
    box(leg,0,-.326,.019,.221,.183,.253,cocoa);
    box(leg,0,-.272,.02,.237,.067,.27,milk);
    box(leg,0,-.378,.069,.238,.119,.339,0x864130);
    box(leg,0,-.452,.065,.246,.056,.35,coal);
    const arm=joint(T,body,s*.343,.901,0);
    arms.push(arm);
    arm.rotation.z=s*.185;
    box(arm,0,-.115,0,.193,.303,.279,teal);
    box(arm,0,-.248,0,.2,.059,.281,deep);
    box(arm,0,-.29,0,.194,.065,.26,milk);
    box(arm,0,-.379,.022,.203,.15,.228,red);
    box(arm,-s*.043,-.354,.135,.108,.099,.078,rose);
  }
  // A tiny heart on the knapsack is visible while walking away.
  box(body,0,.709,-.267,.431,.36,.178,0x8b412a);
  box(body,0,.82,-.292,.451,.16,.18,0xb66936);
  box(body,0,.745,-.391,.14,.074,.023,red);
  for(const s of [-1,1])box(body,s*.053,.798,-.392,.079,.064,.023,rose);
  box(body,0,.699,-.39,.064,.045,.023,red);
  box(body,0,.986,0,.701,.15,.562,wine);
  box(body,0,1.023,.015,.749,.102,.61,red);
  box(body,.201,.863,.288,.142,.25,.084,red);
  box(body,.201,.779,.29,.144,.049,.086,milk);
  const tail=joint(T,body,-.191,.985,-.261);
  box(tail,0,0,-.24,.171,.078,.5,red);
  box(tail,0,0,-.415,.172,.08,.064,milk);
  box(tail,0,-.023,-.531,.163,.084,.089,wine);
  // Olivia's beanie frames side-swept bangs, two plaits and little red bows.
  const honey=0xd9922a, strand=0xffed91, frame=0x301c35;
  head.position.y=1.34;
  head.scale.setScalar(1.14);
  box(head,0,0,0,.774,.588,.644,0xffc99d);
  box(head,0,.02,-.204,.92,.62,.422,honey);
  for(let i=-3;i<=3;i++){
    box(head,i*.12,-.017,-.395,.122,.627-Math.abs(i)*.036,.072,i%2?hair:0xf8bf3e);
  }
  box(head,0,.256,.319,.84,.133,.066,hair);
  for(let i=0;i<5;i++){
    box(head,-.363+.096*i,.148+.026*i,.344,.101,.147,.073,i%2?strand:hair);
  }
  for(const s of [-1,1]){
    box(head,s*.404,.026,.09,.121,.566,.46,hair);
    box(head,s*.418,.148,.321,.102,.275,.107,strand);
    box(head,s*.438,-.116,.181,.091,.274,.232,honey);
    for(let i=0;i<4;i++){
      const x=s*(.424+(i%2)*.028-i*.018);
      box(head,x,-.248-i*.096,.227+i*.042,.157,.13,.162,i%2?0xfbbb33:hair);
      box(head,x-s*.04,-.23-i*.096,.306+i*.042,.068,.068,.035,strand);
    }
    box(head,s*.378,-.584,.382,.14,.069,.135,wine);
    for(const k of [-1,1])box(head,s*.38+k*.066,-.58,.451,.078,.092,.055,rose);
    box(head,s*.378,-.666,.394,.108,.1,.11,hair);
    // Blue irises with dark lashes, a tiny sky-blue edge and reflected light.
    const x=.174*s;
    box(head,x,-.012,.329,.184,.136,.035,0xfffaff);
    box(head,x,-.012,.351,.124,.144,.018,0x075cf1,true);
    box(head,x,-.048,.362,.118,.058,.008,0x33bdff,true);
    box(head,x,.009,.366,.066,.078,.007,0x10204c,true);
    box(head,x,.06,.372,.149,.021,.009,coal);
    box(head,x-.027,.028,.377,.041,.043,.009,0xffffff,true);
    box(head,s*.264,-.169,.336,.119,.049,.022,0xff8588);
    // Dark stepped frames with open lenses so the eye colors stay clear.
    for(const k of [-1,1]){
      box(head,x,-.011+.115*k,.409,.238,.031,.044,frame);
      box(head,x+.137*k,-.009,.409,.032,.181,.043,frame);
      for(const l of [-1,1])box(head,x+.119*k,-.011+.096*l,.409,.037,.039,.044,frame);
    }
    box(head,s*.363,.041,.403,.106,.044,.047,frame);
    box(head,s*.465,.04,.122,.026,.038,.564,frame);
    box(head,s*.423,.04,.403,.045,.038,.04,gold);
    box(head,s*.062,-.186,.337,.03,.03,.02,0xa03646);
  }
  box(head,0,.014,.411,.076,.032,.046,frame);
  box(head,0,-.208,.337,.106,.029,.026,0xaa3549);
  cap(box,head,.353,1.136);
  for(const part of [head,tail,...arms,...poles,body,skis])batch(part);
  function tick(t,speed=0){
    const v=Math.min(1,Math.max(0,speed)), sway=Math.sin(t*3.1);
    body.position.y=.095+.009*Math.sin(t*2.5)-v*(.041+.024*Math.sin(t*6.2));
    body.position.x=.033*v*sway;
    body.rotation.x=.085*v;
    body.rotation.z=.018*v*sway;
    head.rotation.x=-.182+.015*sway-.046*v;
    head.rotation.y=.07*Math.sin(t*1.57);
    tail.rotation.x=-.54+.66*v+.107*Math.sin(t*7);
    tail.rotation.y=.43+.22*Math.sin(t*4);
    for(let i=0;i<2;i++){
      const side=i?1:-1,arm=arms[i],pole=poles[i];
      arm.rotation.z=side*(.57+.14*v+.057*sway);
      arm.rotation.x=-.45+.27*v+.26*v*Math.sin(t*4.8+side*.88);
      // Track each mitten, trailing the basket just above the snow.
      pole.position.set(side*.04,-.376,.042).applyEuler(arm.rotation)
        .add(arm.position).applyEuler(body.rotation).add(body.position);
      pole.rotation.z=side*.245;
      pole.rotation.x=Math.acos(Math.min(1,(pole.position.y-.012)/(1.10*Math.cos(.245))));
    }
  }
  tick(0);
  return {root,tick};
}

export function snowman(T,box){
  const root=new T.Group(), head=joint(T,root,0,1.49,.046);
  const ice=0xd9edf8, snow=0xfffdf6;
  // Stepped, overlapping square sections soften the silhouette.
  box(root,0,.146,0,.932,.292,.91,ice);
  box(root,0,.531,0,1.06,.796,1.058,snow);
  box(root,0,.53,0,1.257,.621,.831,snow);
  box(root,0,.53,0,.849,.62,1.217,snow);
  box(root,0,.936,0,.91,.165,.879,ice);
  for(let j=0;j<3;j++)box(root,0,.325+.219*j,.62,.102,.1,.071,coal);
  for(const s of [-1,1]){
    const limb=joint(T,root,s*.473,.802,0);
    limb.rotation.z=s*(s>0?-1.02:-1.89);
    box(limb,0,.278,0,.085,.562,.101,cocoa);
    box(limb,0,.537,0,.206,.115,.208,wine);
    box(limb,0,.595,0,.21,.053,.216,milk);
    box(limb,0,.748,0,.248,.258,.215,red);
    box(limb,0,.884,0,.176,.057,.165,rose);
    box(limb,s*.145,.695,.023,.107,.135,.136,red);
    box(limb,0,.732,.117,.073,.147,.02,milk);
    box(limb,0,.732,.117,.149,.059,.02,milk);
  }
  box(root,0,1.05,0,1.013,.197,.992,wine);
  box(root,0,1.115,0,1.055,.122,1.015,red);
  const scarf=joint(T,root,-.33,1.072,.586);
  scarf.rotation.z=-.29;
  box(scarf,0,-.236,0,.226,.533,.101,red);
  for(let k=0;k<2;k++)box(scarf,0,-.35-k*.09,0,.228,.045,.106,milk);
  for(let k=-1;k<=1;k++)box(scarf,k*.08,-.529,0,.048,.09,.084,wine);
  head.rotation.x=-.22;
  head.rotation.z=.097;
  box(head,0,0,0,.924,.723,.859,snow);
  box(head,0,.013,0,1.041,.552,.661,snow);
  box(head,0,0,0,.722,.644,.985,snow);
  eyes(box,head,.209,.02,.499);
  box(head,0,-.047,.588,.134,.123,.191,0xff771b);
  box(head,.018,-.048,.725,.092,.081,.115,0xff9422);
  box(head,.034,-.048,.816,.057,.055,.089,0xffb22d);
  for(let k=-2;k<=2;k++)box(head,.077*k,-.208+.014*k*k,.502,.047,.044,.03,coal);
  cap(box,head,.336,1.233);
  return root;
}

// All coordinates are local to a joint. Batch rigid geometry individually so
// the ears, feet, tail, wings and eyelids can move without rebuilding meshes.
export function animal(T,box,index,batch=()=>{}){
  const rabbit=index===0, penguin=index===1, bear=index===2;
  const coat=[0xfffefa,0x172343,0xe7f5ff][index],
        belly=0xfffdf9, pink=0xff91a3, orange=0xff8019;
  const root=new T.Group(), hop=joint(T,root), torso=joint(T,hop,0,.344,0);
  box(torso,0,0,0,.631,.468,.664,coat);
  box(torso,0,.019,0,.727,.333,.553,coat);
  box(torso,0,-.046,.291,.49,.306,.121,belly);
  // The three friends each wear a different striped scarf.
  const scarf=[0xf03964,0xef3542,0x049eae][index];
  box(torso,0,.089,.073,.794,.14,.713,scarf);
  box(torso,0,.062,.073,.796,.024,.716,penguin?gold:milk);
  const fringe=joint(T,torso,-.14,.086,.443);
  fringe.rotation.z=-.29;
  box(fringe,0,-.124,0,.137,.264,.069,scarf);
  for(const y of [-.218,-.165])box(fringe,0,y,0,.139,.024,.073,penguin?gold:milk);
  batch(torso);
  const head=joint(T,torso,0,.431,.127);
  box(head,0,0,0,.822,.627,.703,coat);
  box(head,0,.007,0,.699,.719,.604,coat);
  box(head,0,-.033,0,.908,.432,.571,coat);
  box(head,0,-.105,.326,.851,.226,.095,coat);
  for(const s of [-1,1]){
    box(head,s*.311,-.095,.399,.115,.056,.019,pink);
    if(penguin){
      box(head,s*.18,.009,.363,.338,.338,.049,belly);
      box(head,s*.18,.178,.363,.231,.082,.044,belly);
    }
  }
  if(penguin){
    box(head,0,-.155,.37,.71,.191,.046,belly);
    box(head,0,-.11,.452,.191,.087,.184,orange);
    box(head,0,-.158,.445,.128,.053,.138,0xf65f14);
    box(head,0,-.084,.492,.107,.052,.133,0xffb328);
    cap(box,head,.327,.969);
  }else{
    for(const s of [-1,1]){
      box(head,s*.067,-.147,.398,.146,.125,.09,rabbit?0xffffff:belly);
      box(head,s*.038,-.176,.449,.074,.021,.024,coal);
      box(head,s*.076,-.156,.449,.023,.037,.024,coal);
    }
    box(head,0,-.119,.454,bear?.131:.09,bear?.072:.053,.049,bear?coal:0xff7289);
    box(head,0,-.144,.454,.046,.036,.037,bear?coal:0xff7289);
    if(bear)box(head,-.025,-.109,.48,.036,.024,.008,0x938999);
  }
  batch(head);
  const eyes=joint(T,head,0,.013,.396);
  for(const s of [-1,1]){
    const x=s*.211;
    box(eyes,x,0,0,.129,.16,.042,coal);
    box(eyes,x,0,0,.095,.191,.041,coal);
    box(eyes,x,-.058,.024,.091,.04,.011,bear?0x279f86:0x934b44);
    box(eyes,x-.021,.036,.027,.053,.053,.014,0xffffff,true);
    box(eyes,x+.03,-.02,.027,.021,.021,.014,0xffffff,true);
  }
  batch(eyes);
  const ears=[],arms=[],feet=[];
  for(const s of [-1,1]){
    if(!penguin){
      const ear=joint(T,head,s*(rabbit?.201:.348),rabbit?.268:.309,rabbit?-.034:.096);
      ears.push(ear);
      if(rabbit){
        box(ear,0,.265,0,.216,.533,.18,coat);
        box(ear,0,.519,0,.142,.114,.155,coat);
        box(ear,0,.292,.091,.11,.362,.035,pink);
        box(ear,0,.486,.091,.074,.054,.029,pink);
      }else{
        box(ear,0,.063,.01,.263,.19,.18,coat);
        box(ear,0,.063,.01,.19,.263,.18,coat);
        box(ear,0,.063,.105,.151,.108,.023,0xb0c6e2);
        box(ear,0,.063,.105,.108,.151,.023,0xb0c6e2);
      }
      batch(ear);
    }
    const arm=joint(T,torso,s*(penguin?.314:.283),.095,penguin?-.014:.212);
    arms.push(arm);
    if(penguin){
      box(arm,s*.071,-.095,0,.151,.275,.42,coat);
      box(arm,s*.073,-.039,-.218,.129,.167,.143,coat);
      box(arm,s*.142,-.135,-.037,.032,.109,.288,0x36497a);
    }else{
      box(arm,0,-.099,.045,.147,.209,.177,coat);
      box(arm,0,-.19,.109,.164,.148,.158,bear?belly:coat);
    }
    batch(arm);
    const foot=joint(T,hop,s*.186,.09,.069);
    feet.push(foot);
    if(penguin){
      box(foot,0,.04,0,.117,.129,.113,orange);
      box(foot,0,-.042,.086,.226,.094,.324,orange);
      box(foot,0,-.043,.239,.258,.08,.099,orange);
    }else{
      box(foot,0,.004,.035,.233,.18,.316,bear?belly:coat);
      box(foot,0,-.003,.169,.214,.143,.126,bear?belly:coat);
      if(rabbit)box(foot,0,-.013,.232,.103,.071,.016,0xffc2ca);
    }
    batch(foot);
  }
  const tail=joint(T,torso,0,.02,-.293);
  box(tail,0,.045,-.091,.242,.229,.237,coat);
  box(tail,0,.113,-.167,.179,.152,.18,penguin?coat:0xffffff);
  batch(tail);
  const sin=Math.sin;
  function tick(t,speed=0){
    const v=Math.min(1,Math.max(0,speed)), time=t+index*1.67;
    const cycle=time*(penguin?12:bear?9:8), step=sin(cycle), sway=sin(time*3.86);
    const leap=Math.max(0,sin(time*4.37))**2;
    const rise=rabbit?leap*(.078+.21*v):Math.abs(step)*.058*v;
    hop.position.y=rise;
    torso.position.y=.344+.016*sway;
    torso.rotation.z=penguin?.08*sway+.156*step*v:.04*sway+.055*step*v;
    head.rotation.x=-.25+.046*sin(time*3.24)-rise*.28;
    head.rotation.y=.13*sin(time*2.45);
    head.rotation.z=(bear?.147:.077)*sin(time*2.79);
    eyes.scale.y=1-.95*Math.max(0,Math.cos(time*2.22))**128;
    tail.rotation.z=(bear?.88:.3)*sin(time*(bear?4.8:8));
    tail.rotation.x=.16*sin(time*5.3);
    for(let i=0;i<2;i++){
      const s=i?1:-1;
      if(!penguin){
        ears[i].rotation.z=-s*(rabbit?.234+.112*sin(time*4+s)+rise:.134+.066*sin(time*5+s));
        ears[i].rotation.x=rabbit?-.09+.19*sin(time*4+s*.54):.09*sin(time*6+s);
      }
      arms[i].rotation.z=s*(penguin?.38+.29*sin(time*7.6)+.63*v:-.24+.135*sway);
      arms[i].rotation.x=penguin?-.17:-.22-.19*sway+.37*s*step*v;
      feet[i].position.y=.09+(rabbit?0:Math.max(0,s*step)*v*.094);
      feet[i].position.z=.069+(rabbit?rise*.43:s*step*v*.111);
      feet[i].rotation.x=rabbit?-rise*.93:0;
    }
  }
  tick(0);
  return {root,tick};
}
