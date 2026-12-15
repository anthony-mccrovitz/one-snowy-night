// Outer, inner, rim, pollen, pollen highlight, number of petals.
const palettes = [
  [0xb81839,0xe72b46,0xff6670,0xff9328,0xffde79,6],
  [0xef477e,0xff7aa6,0xffc1d0,0xec7d4c,0xffe594,8],
  [0xffebd6,0xfffefd,0xfffffc,0xffac13,0xffdf58,11],
  [0xfa8515,0xffbc0f,0xffe348,0x702b0a,0xc87120,13],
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
    const w = [ .39,.31,.166,.172,.45 ][index];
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
  const width=rose?.182:index===3?.358:.255;
  box(h,0,0,depth,width,width,.147,rose?mid:heart);
  for(let i=0;i<(rose?3:7);i++) {
    const a=i*2*Math.PI/(rose?3:7);
    box(h,Math.sin(a)*width*.51,Math.cos(a)*width*.51,depth+.072,.065,.064,.071,rose?light:pollen);
  }
  box(h,0,0,depth+.09,.115,.11,.053,rose?base:heart);
  if(index===3) {
    for(let i=0;i<9;i++) {
      const a=i*2.4,r=.044*Math.sqrt(i);
      box(h,r*Math.cos(a),r*Math.sin(a),.266,.046,.046,.038,i%2?0x51230f:0x97461c);
    }
  }
  return h;
}

function leaf(T,box,parent,x,y,z,angle,size,shade=0) {
  const l=group(T,parent,x,y,z);
  l.rotation.z=angle;
  l.scale.setScalar(size);
  const greens=[[0x177342,0x44a84f,0xb8e957],[0x196c41,0x35996a,0x95d98c],[0x327f43,0x74bd32,0xc0e566]][shade%3];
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

function giltStar(T,box,parent,x,y,z,size) {
  const star=group(T,parent,x,y,z);
  star.scale.setScalar(size);
  box(star,0,0,0,.22,1,.14,0xffc12e);
  box(star,0,0,.003,.88,.22,.14,0xffca39);
  box(star,0,0,.02,.45,.45,.15,0xffdf62);
  box(star,0,0,.11,.2,.2,.04,0xfff6ae);
}

function ribbon(T,box,b) {
  const bow=group(T,b,0,-.99,.597);
  bow.scale.setScalar(1.18);
  bow.name='bow';
  for (const side of [-1,1]) {
    const loop=group(T,bow);
    loop.rotation.z=side*.23;
    for(const [x,y,w,h,col,d] of [
      [.37,.113,.51,.105,0xf34a85,.16],[.683,.21,.285,.12,0xff96bf,.17],
      [.841,.147,.14,.21,0xff7fa9,.17],[.85,-.035,.13,.219,0xf34a85,.17],
      [.69,-.18,.31,.132,0xe22f71,.16],[.367,-.118,.41,.114,0xff679c,.17],
      [.24,0,.305,.18,0xed4682,.15],[.58,.016,.42,.267,0xb62963,.045],
      [.69,.246,.19,.047,0xffcfda,.19]
    ]) box(loop,side*x,y,0,w,h,d,col);
    const tail=group(T,bow,0,-.04,-.07);
    tail.rotation.z=side*(side===1?.62:.47);
    const len=side===1?.93:1.09;
    box(tail,0,-len*.5,0,.265,len,.098,0xf6548e);
    box(tail,side*.097,-len*.5,.049,.039,len,.025,0xffb6c9);
    box(tail,side*.071,-len-.045,0,.127,.108,.098,0xde3677);
  }
  box(bow,0,0,.086,.327,.305,.251,0xff82ae);
  box(bow,0,.105,.21,.2,.056,.035,0xffc3d6);
  box(bow,0,-.142,.134,.271,.071,.12,0xee4b88);
  giltStar(T,box,bow,0,0,.225,.265);
}

export function bouquet(T,box,batch=()=>{}) {
  const root=new T.Group();
  const bundle=group(T,root);
  const b=group(T,bundle,0,-.16,0);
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
    const paper=[0xffdbc1,0xffafa7,0xffe2d2,0xffb992][i%4];
    for(let j=0;j<6;j++) {
      const s=(j+.5)/6;
      box(fold,0,len*s,0,.57*(.46+(radius-.41)*s),len/6+.012,.072,paper);
    }
    box(fold,0,len,.002,.56*radius,.059,.082,0xfff5d0);
    const base=group(T,panel,0,-1,.4);
    base.rotation.x=-.198;
    const height=1.235+.085*(i%3);
    box(base,0,-height/2,0,.326,height,.077,paper);
    box(base,0,-height+.024,0,.345,.05,.093,0xffedba);
    box(panel,0,-1,.443,.25,.18,.056,0xe14b86);
    box(panel,0,-.938,.462,.249,.031,.035,0xff91ae);
    box(panel,0,-.15,.252,.138,1.78,.124,i%2?0x296348:0x559446);
  }
  batch(b);
  const foliage=group(T,bundle,0,-.16,0);
  for(let i=0;i<23;i++) {
    const a=2*Math.PI*i/23;
    const x=Math.cos(a), y=Math.sin(a);
    const z=-.65*y-.21;
    leaf(T,box,foliage,x*1.465,1.064+y*.865,z,a-Math.PI/2,1.12+(i%3)*.08,i);
  }
  // Eucalyptus fans; cool round silver leaves against the brighter greens.
  for(const side of [-1,1]) {
    for(const j of [0,1,2]){
      const twig=group(T,foliage,side*[1.375,.54,1.19][j],[.52,1.72,1.17][j],[.36,-.46,-.21][j]);
      twig.rotation.z=-side*[1.88,.48,.86][j];
      box(twig,0,.418,0,.038,.92,.04,0x498568);
      for(let k=0;k<5;k++){
        const dir=k%2?1:-1;
        const coin=group(T,twig,k===4?0:dir*.107,k*.156+.209,0);
        coin.rotation.z=k===4?0:-dir*.82;
        const color=[0x378d6d,0x55af86,0x86cf9c][k%3];
        box(coin,0,.061,0,.234,.148,.057,color);
        box(coin,0,.061,0,.149,.227,.059,color);
        box(coin,0,0,.035,.022,.144,.024,0xade7ac);
      }
    }
  }
  // Small blue spruce tips and glossy berries tucked into the outer foliage.
  for(const [x,y,z,angle] of [
    [-1.39,1.38,.04,.97],[.764,1.935,-.217,-.459],
    [1.39,1.33,.013,-1.07],[-1.348,.48,.695,1.96],[1.33,.35,.72,-2.04]
  ]){
    const fir=group(T,foliage,x,y,z);
    fir.rotation.z=angle;
    box(fir,0,.405,0,.047,.85,.041,0x145942);
    for(let j=0;j<5;j++){
      for(const side of [-1,1]){
        const twig=group(T,fir,0,.136+j*.118,.012);
        twig.rotation.z=-side*.86;
        const l=.296-j*.036;
        box(twig,0,l/2,0,.074,l,.061,j%2?0x17684f:0x19825a);
        box(twig,0,l,.001,.053,.06,.062,0x65b58a);
      }
    }
    for(const [dx,dy,dz] of [[-.085,.306,.148],[.083,.331,.174],[-.008,.464,.114]]){
      box(fir,dx,dy,dz,.139,.146,.135,0xd71138);
      box(fir,dx-.02,dy+.029,dz+.066,.052,.039,.026,0xff8983);
    }
  }
  batch(foliage);
  const spikes=[];
  for(const [x,y,z,a,h] of [
    [-1.3,1.21,-.27,.69,1.22],[-1.09,1.43,-.37,.32,1.07],
    [-.49,1.72,-.71,.36,1.08],[.08,1.75,-.7,-.11,1.03],
    [1.15,1.46,-.41,-.48,1.23],[1.42,1.11,-.21,-.87,1.07]
  ]){
    const stem=group(T,bundle,x,y-.16,z);
    box(stem,0,h*.48,0,.035,h,.035,0x589843);
    for(let i=0;i<9;i++){
      const w=.141-i*.007;
      box(stem,(i%2?-.039:.039),h*(.48+.066*i),.018*(i%3),w,.109,w,[0x8443d0,0xb27bff,0xa063ee,0xd7a6ff][i%4]);
    }
    batch(stem);
    spikes.push({stem,a});
  }
  // Tiny star flowers on airy sprays at the edges and between the roses.
  const stars=group(T,bundle,0,-.16,0);
  for(const [x,y,z,a] of [
    [-1.74,1.05,.31,.66],[-1.34,.11,.79,2.23],[1.49,.35,.79,-1.91],
    [.65,2.06,-.29,-.79],[-.353,1.505,.551,.075],[.68,.923,.819,-1.45],
    [-.74,.729,.94,1.73],[1.77,1.147,.24,-1.09],[-.19,.15,1.18,3.38]
  ]){
    const spray=group(T,stars,x,y,z);
    spray.rotation.z=a;
    for(const i of [-1,0,1]){
      const branch=group(T,spray);
      branch.rotation.z=i*.55;
      const height=.34-Math.abs(i)*.085;
      box(branch,0,height/2,0,.026,height,.03,0x77a436);
      const c=i===0?0xfff1c7:0xffffff;
      box(branch,0,height,.02,.079,.194,.067,c);
      box(branch,0,height,.022,.189,.081,.068,c);
      box(branch,0,height,.066,.072,.072,.052,0xffb712);
    }
  }
  giltStar(T,box,stars,-1.125,2.172,.04,.26);
  giltStar(T,box,stars,1.432,-.145,.85,.235);
  giltStar(T,box,stars,-.661,-.11,1.016,.209);
  batch(stars);
  const blooms=[
    [2,-1.28,1.632,-.36,.8], [1,-.548,1.898,-.45,1.02],
    [3,.46,1.842,-.515,1.088],[0,1.34,1.58,-.353,.845],
    [3,-1.566,.927,.092,.907],[1,-.788,1.137,.364,.964],
    [2,.048,1.301,.593,.77],[4,.821,1.13,.421,.845],
    [2,1.66,.884,.161,.89], [2,-1.146,.374,.683,.826],
    [4,-.557,.589,1.046,.823],[1,.207,.652,1.16,1.157],
    [3,1.154,.394,.959,.941]
  ].map(([i,x,y,z,s],j)=>{
    const h=head(T,box,bundle,i,x,y-.16,z,1,-.19-y*.186,x*.291,j*1.73);
    batch(h);
    return {h,s,y,pitch:h.rotation.x,roll:h.rotation.z,delay:.26+.059*((j*5+4)%13)};
  });
  ribbon(T,box,bundle);
  const bow=bundle.getObjectByName('bow');
  batch(bow);

  function grow(time,span=.6) {
    const p=Math.min(1,Math.max(0,time/span));
    return Math.max(.001,1-Math.pow(1-p,3)*Math.cos(p*7.5));
  }
  root.userData.tick=(t,burst=0)=>{
    const wave=Math.sin(15*(1-burst))*burst;
    bundle.rotation.z=.022*Math.sin(t*1.53)+.033*wave;
    bundle.position.y=.033*Math.sin(2.14*t)+.065*wave;
    bundle.scale.setScalar(Math.min(1.018,grow(t,.86))*(1+.029*wave));
    foliage.scale.setScalar(Math.min(1.024,grow(t-.137,.77)));
    stars.scale.setScalar(Math.min(1.025,grow(t-.94,.68)));
    bow.scale.setScalar(1.18*grow(t-.43,.76)*(1+.059*wave));
    bow.rotation.z=.047*Math.sin(t*2.53)-.09*wave;
    spikes.forEach(({stem,a},i)=>{
      stem.rotation.z=a+.034*Math.sin(2.4*t+i)+.08*wave;
      stem.scale.setScalar(Math.min(1.058,grow(t-.25-i*.053)));
    });
    blooms.forEach(({h,s,y,pitch,roll,delay},j)=>{
      const open=grow(t-delay,.755);
      const ripple=burst*Math.sin(16*(1-burst)-delay*3);
      const phase=t*2.18+j*2.42;
      h.position.y=y-.16-.23*(1-open)+.023*Math.sin(phase)+.099*ripple;
      h.rotation.z=roll+.44*(open-1)+.041*Math.sin(phase)+.164*ripple;
      h.rotation.x=pitch+.41*(1-open)+.039*Math.cos(phase);
      const radius=s*open*(1+.094*ripple);
      h.scale.set(radius,radius,s*Math.sqrt(open));
    });
  };
  root.userData.tick(2);
  return root;
}
