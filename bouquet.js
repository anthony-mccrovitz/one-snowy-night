// Outer, inner, rim, pollen, pollen highlight, number of petals.
const palettes = [
  [0xb81839,0xe72b46,0xff6670,0xff9328,0xffde79,6],
  [0xe05681,0xff8faa,0xffc3cf,0xec7d4c,0xffe594,8],
  [0xcdd4f2,0xfffaf1,0xfffeed,0x392944,0xffbb45,7],
  [0xe87815,0xffb223,0xffe372,0x8a3619,0xeb7629,10],
  [0x7940bb,0xaf76ed,0xe1b4ff,0xff962a,0xffef85,5]
];

function group(T, parent, x=0,y=0,z=0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x,y,z);
  return g;
}

function head(T,box,parent,index,x,y,z,size,pitch,yaw,roll) {
  const h = group(T,parent,x,y,z);
  h.rotation.set(pitch,yaw,roll,'YXZ');
  h.scale.setScalar(size);
  const [base,mid,light,heart,pollen,n] = palettes[index];
  box(h,0,0,-.12,.42,.42,.18,0x397755);
  const rose = index===0 || index===1;
  for (let i=0;i<n;i++) {
    const p = group(T,h);
    p.rotation.z=i*Math.PI*2/n;
    const w = [ .39,.31,.34,.205,.45 ][index];
    const rim = (i%2)*.026;
    // A squared, cupped outer petal with a bright stepped lip.
    box(p,0,.293,-.025+rim,w,.33,.18,base);
    box(p,0,.444,.05+rim,w,.17,.15,mid);
    box(p,0,.531,.111+rim,w*.65,.108,.108,index===3 || i%3!==1 ? light : mid);
    const q = group(T,h);
    q.rotation.z=p.rotation.z+Math.PI/n;
    if (rose) {
      box(q,0,.24,.126+rim,w*.81,.24,.174,mid);
      box(q,.03,.329,.202+rim,w*.64,.085,.095,light);
      box(q,-.02,.16,.237+rim,w*.42,.102,.13,base);
    } else {
      box(q,0,.227,.055+rim,w*.56,.19,.131,mid);
    }
  }
  const depth=rose?.247:.159;
  const width=rose?.182:.284;
  box(h,0,0,depth,width,width,.147,rose?mid:heart);
  for(let i=0;i<(rose?3:7);i++) {
    const a=i*2*Math.PI/(rose?3:7);
    box(h,Math.sin(a)*width*.51,Math.cos(a)*width*.51,depth+.072,.065,.064,.071,rose?light:pollen);
  }
  box(h,0,0,depth+.09,.115,.11,.053,rose?base:heart);
  return h;
}

function leaf(T,box,parent,x,y,z,angle,size,shade=0) {
  const l=group(T,parent,x,y,z);
  l.rotation.z=angle;
  l.scale.setScalar(size);
  const greens=[[0x14664d,0x31904f,0x8dc965],[0x195644,0x297b5b,0x73ba87],[0x1c6041,0x5b9d42,0xacd964]][shade%3];
  box(l,0,.18,0,.14,.36,.11,greens[0]);
  box(l,0,.32,.02,.26,.29,.12,greens[1]);
  box(l,0,.485,.04,.16,.16,.11,greens[1]);
  box(l,0,.589,.05,.083,.098,.081,greens[2]);
  box(l,0,.275,.09,.047,.36,.036,greens[2]);
}

export function flower(T,box,index) {
  const plant=new T.Group();
  box(plant,0,.58,0,.116,1.16,.126,0x216340);
  box(plant,.025,.57,.061,.045,1.14,.025,0x6eaf40);
  leaf(T,box,plant,0,.19,0,1.056,1.04,index);
  leaf(T,box,plant,0,.36,-.025,-.98,.83,index+1);
  head(T,box,plant,index,0,1.2,.025,1,-.52,0,index*.39);
  return plant;
}

function ribbon(T,box,b) {
  const bow=group(T,b,0,-.99,.597);
  bow.name='bow';
  for (const side of [-1,1]) {
    const loop=group(T,bow);
    loop.rotation.z=side*.23;
    for(const [x,y,w,h,col,d] of [
      [.37,.113,.51,.105,0xce1528,.16],[.683,.21,.285,.12,0xf03c3a,.17],
      [.841,.147,.14,.21,0xee3637,.17],[.85,-.035,.13,.219,0xce1528,.17],
      [.69,-.18,.31,.132,0xa8072a,.16],[.367,-.118,.41,.114,0xea293a,.17],
      [.24,0,.305,.18,0xb90928,.15],[.58,.016,.42,.267,0x800f27,.045],
      [.69,.246,.19,.047,0xff8c68,.19]
    ]) box(loop,side*x,y,0,w,h,d,col);
    const tail=group(T,bow,0,-.04,-.07);
    tail.rotation.z=side*(side===1?.62:.47);
    const len=side===1?.93:1.09;
    box(tail,0,-len*.5,0,.265,len,.098,0xd91c31);
    box(tail,side*.097,-len*.5,.049,.039,len,.025,0xff6654);
    box(tail,side*.071,-len-.045,0,.127,.108,.098,0xb4122f);
  }
  box(bow,0,0,.086,.327,.305,.251,0xff363e);
  box(bow,0,.105,.21,.2,.056,.035,0xff9182);
  box(bow,0,-.142,.134,.271,.071,.12,0xc61339);
}

export function bouquet(T,box) {
  const b=new T.Group();
  // Stems and folded paper. Each panel flares out from the binding.
  for(let i=0;i<12;i++) {
    const angle=i*Math.PI/6;
    const panel=group(T,b);
    panel.rotation.y=angle;
    const front=Math.cos(angle);
    const top=.65-.81*front+(i%2)*.205;
    const radius=1.48-.42*front;
    const len=Math.hypot(top+1,radius-.41);
    const fold=group(T,panel,0,-1,.41);
    fold.rotation.x=Math.atan2(radius-.41,top+1);
    const paper=[0xffe4b5,0xffca8f,0xfff0c9,0xeeb676][i%4];
    for(let j=0;j<6;j++) {
      const s=(j+.5)/6;
      box(fold,0,len*s,0,.57*(.46+(radius-.41)*s),len/6+.012,.072,paper);
    }
    box(fold,0,len,.002,.56*radius,.059,.082,0xf1a443);
    const base=group(T,panel,0,-1,.4);
    base.rotation.x=-.198;
    const height=1.235+.085*(i%3);
    box(base,0,-height/2,0,.326,height,.077,paper);
    box(base,0,-height+.024,0,.345,.05,.093,0xec9b42);
    box(panel,0,-1,.443,.25,.18,.056,0xb41129);
    box(panel,0,-.938,.462,.249,.031,.035,0xf75247);
    box(panel,0,-.15,.252,.138,1.78,.124,i%2?0x296348:0x559446);
  }
  for(let i=0;i<19;i++) {
    const a=2*Math.PI*i/19;
    const x=Math.cos(a), y=Math.sin(a);
    const z=-.66*y-.14;
    leaf(T,box,b,x*1.315,1.064+y*.865,z,.5*Math.PI*-1+a,1.09+(i%3)*.073,i);
    if(i%2) {
      const sprig=group(T,b,x*1.29,1.07+y*.834,z+.24);
      sprig.rotation.z=a-Math.PI*.5+.14;
      box(sprig,0,.288,0,.054,.574,.054,0x669355);
      for(const k of [-1,0,1]) {
        box(sprig,.122*k,k===0?.624:.48,.036,.135,.135,.136,i%4===1?0xfe4254:0xfff4c8);
      }
    }
  }
  // Stagger bloom depths to keep all five varieties visible from the front.
  const blooms=[
    [4,-1.235,1.61,-.346,.77], [1,-.534,1.908,-.514,.94],
    [0,.353,1.863,-.517,.965],[2,1.22,1.54,-.332,.818],
    [0,-1.531,.942,.023,.792],[2,-.793,1.178,.324,.876],
    [3,.07,1.35,.557,.76],[4,.83,1.113,.42,.851],
    [1,1.505,.871,.14,.825], [3,-1.109,.417,.697,.763],
    [1,-.503,.624,1.043,.785],[0,.263,.635,1.166,1.035],
    [2,1.022,.373,.934,.823]
  ];
  blooms.forEach(([i,x,y,z,s],j)=>{
    head(T,box,b,i,x,y,z,s,-.2-y*.213,x*.295,j*1.73);
  });
  ribbon(T,box,b);
  for (const child of b.children) child.position.y -= .134;
  return b;
}
