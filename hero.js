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

export function hero(T,box){
  const root=new T.Group(), body=joint(T,root), head=joint(T,body,0,1.253,.018);
  const legs=[], arms=[];
  // Flared coat, wool collar, toggles, embroidered pockets.
  box(body,0,.724,0,.575,.5,.433,teal);
  box(body,0,.531,0,.65,.173,.49,deep);
  box(body,0,.555,.006,.656,.094,.499,teal);
  box(body,0,.709,.222,.043,.338,.024,deep);
  for(let i=0;i<2;i++) box(body,0,.68+.137*i,.247,.06,.055,.04,gold);
  for(const s of [-1,1]){
    box(body,s*.196,.636,.236,.133,.071,.046,mint);
    const leg=joint(T,root,s*.157,.48,0);
    legs.push(leg);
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
  let phase=0,last;
  function tick(t,speed=0){
    const f=Math.max(0,Math.min(1,speed));
    const dt=last===undefined?0:Math.max(0,Math.min(.08,t-last));
    last=t;
    phase+=dt*(6.5+6.8*f);
    const swing=Math.sin(phase)*f, idle=Math.sin(t*2.6);
    body.position.y=.014*idle*(1-f)+.055*Math.abs(swing);
    body.rotation.z=.04*swing;
    head.rotation.x=-.164+.02*idle+.03*f;
    head.rotation.y=.075*Math.sin(t*1.44)*(1-f);
    tail.rotation.x=-.56+.69*f+.122*Math.sin(t*5+phase);
    tail.rotation.y=.34+.25*Math.sin(t*3+phase*.5);
    for(let i=0;i<2;i++){
      const side=i?1:-1;
      legs[i].rotation.x=side*.64*swing;
      legs[i].position.y=.48+.039*Math.max(0,side*swing);
      arms[i].rotation.x=-side*.68*swing-.072+.058*idle;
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
