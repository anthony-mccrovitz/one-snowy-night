// Hand-built little timber houses. Local +Z is the facade.
export function slope(T, solid, box) {
  const scene=solid;
  const put=(...a)=>box(solid,...a);
  const powder = 0xf3f7ff, ice = 0xb2d2eb, dark = 0x472835, beam = 0x874539;
  const honey = 0xffc363, gold = 0xe69a3d, red = 0xb81e39, fir = 0x135045;
  function group(parent, x, y, z, angle = 0) {
    const g = new T.Group();
    g.position.set(x, y, z); g.rotation.y = angle; parent.add(g);
    return g;
  }
  function wreath(g, x, y, z, s) {
    for (let i=0; i<12; i++) {
      const a = Math.PI*i/6;
      box(g,x+s*Math.cos(a),y+s*Math.sin(a),z,s*.73,s*.73,.14,i%2?0x257052:fir);
    }
    for (const side of [-1,1]) box(g,x+side*s*.4,y+s,z+.11,s*.7,s*.56,.13,red);
    box(g,x,y+s,z+.18,s*.43,s*.43,.1,honey,true);
  }
  function window(g,x,y,z,size=1,shutters=true) {
    const f=group(g,x,y,z); f.scale.set(size,size,size);
    box(f,0,0,0,1.09,1.32,.17,dark);
    box(f,0,0,.092,.89,1.13,.065,honey,true);
    box(f,0,0,.14,.075,1.15,.06,beam);
    box(f,0,.13,.14,.92,.075,.06,beam);
    box(f,0,-.68,.06,1.28,.14,.35,beam);
    box(f,0,-.59,.14,1.23,.08,.29,powder);
    if(shutters) for(const k of [-1,1]) {
      box(f,k*.68,0,.035,.24,1.24,.1,fir);
      for (const v of [-.41,.41]) box(f,k*.68,v,.095,.22,.07,.05,0x429376);
    }
  }
  function parcel(g,x,y,z,w,h,c,ribbon) {
    box(g,x,y+h/2,z,w,h,w,c);
    box(g,x,y+h*.92,z,w+.06,h*.2,w+.06,c);
    box(g,x,y+h*.53,z,w*.19,h*1.08,w+.08,ribbon);
    box(g,x,y+h*.53,z,w+.08,h*1.08,w*.19,ribbon);
    for(const k of [-1,1])box(g,x+k*w*.13,y+h*1.14,z,.23*w,.16*w,.22*w,ribbon);
  }
  function chimney(g,x,z,y) {
    box(g,x,y-1,z,.75,2,.8,0x8c443e);
    box(g,x,y-.21,z,.88,.26,.92,dark);
    box(g,x,y-.05,z,.95,.15,.99,powder);
    box(g,x,y+.036,z,.55,.04,.59,dark);
  }
  function cottage(x,z,s,index,paint,roof) {
    const side=Math.sign(x);
    const g=group(scene,x,0,z,-side*(.32+(index%3)*.1));
    g.scale.setScalar(s);
    box(g,0,.23,0,5.55,.46,4.58,0x615368);
    box(g,0,1.9,0,5.3,3.04,4.4,paint);
    // Timber corners, rafter tails and stacked planking.
    for(const k of [-1,1]){
      for(const j of [-1,1]) box(g,k*2.57,1.91,j*2.16,.29,3.11,.29,dark);
      box(g,k*2.66,3.18,0,.29,.28,5.12,dark);
      const wall=group(g,k*2.66,1.82,0,k*Math.PI/2);
      for(const p of [-1.03,1.03]) window(wall,p,0,0,.91,false);
      for(let j=-2;j<=2;j++)box(g,k*2.85,3.27,j,.61,.24,.18,beam);
    }
    for(let j=0;j<7;j++) {
      box(g,0,.54+j*.4,0,5.34,.054,4.44,beam);
    }
    box(g,0,3.25,0,5.72,.32,4.7,dark);
    box(g,0,3.38,2.37,5.78,.075,.08,gold);
    for(const k of [-1,1]) window(g,k*1.66,1.8,2.25,1.03);
    box(g,0,1.55,2.29,1.44,2.48,.22,dark);
    box(g,0,1.52,2.42,1.14,2.26,.08,index%2?fir:red);
    box(g,.4,1.33,2.54,.13,.13,.13,honey,true);
    box(g,0,1.01,2.49,.75,.61,.045,beam);
    wreath(g,0,2.01,2.54,.31);
    for(let i=0;i<3;i++){
      box(g,0,.09+i*.13,3-i*.31,1.86-i*.11,.22,.4,dark);
      box(g,0,.204+i*.13,3-i*.31,1.88-i*.11,.059,.41,powder);
    }
    // Stepped gables with thick blankets of snow.
    for(let i=0;i<9;i++){
      const w=3.03-i*.342, y=3.44+i*.29;
      if(i<8)box(g,0,y,0,Math.min(5.26,w*2-.32),.31,4.39,paint);
      for(const k of [-1,1]){
        box(g,k*w,y,0,.46,.37,5.44,roof);
        box(g,k*w,y+.265,0,.48,.23,5.52,powder);
        box(g,k*w,y-.06,2.74,.17,.16,.1,(i+index)%4===0?0xff6455:0xffda79,true);
        if((i+index)%3===0)box(g,k*(w-.14),y-.27,2.65,.09,.4,.09,ice);
      }
    }
    box(g,0,6.0,0,.55,.37,5.59,powder);
    window(g,0,4.24,2.23,.82,false);
    chimney(g,side*1.59,-.85,6.02);
    const stack=group(g,side*1.96,0,2.79);
    for(let j=0;j<3;j++)for(let i=0;i<4-j;i++){
      const cx=(i-(3-j)/2)*.33,cy=.17+.3*j;
      box(stack,cx,cy,0,.31,.29,.85,dark);
      box(stack,cx,cy,.43,.23,.23,.04,0xc68451);
    }
    box(stack,0,.96,0,.77,.15,.88,powder);
    parcel(g,-side*1.58,0,2.76,.69,.64,index%2?red:fir,gold);
    parcel(g,-side*2.25,0,2.88,.48,.44,index%2?gold:red,powder);
  }
  let seed=926;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const select=colors=>colors[Math.floor(random()*colors.length)];
  put(0,-.69,-29,140,1.34,105,0xd6e9ff);
  // A packed lane with feathery powder banks and soft blue striations.
  for(let i=0;i<61;i++){
    const z=9-i*.54;
    for(const k of [-1,1]){
      const edge=3.68+random()*.64;
      put(k*(edge+1.04),-.035,z,2.08,.083,.54,0xd2e7fc);
      put(k*(edge+1.69),.023,z,.56+random(),.16,.54,0xf5faff);
      put(k*(edge+1.88),.12,z,.55+random()*.4,.18,.54,0xf5faff);
      if(random()>.34)put(k*(edge-random()*.4),-.02,z,.18+random()*.65,.035,.23,0xcee2fa);
    }
  }
  for(let j=0;j<180;j++){
    const x=random()*8-4,z=random()*29-20;
    put(x,-.012+random()*.005,z,.04+random()*.17,.013,.19+random()*.64,select([0xdfefff,0xd8e8fc,0xf9fdff]));
  }
  for(const k of [-1,1]){
    for(let i=0;i<29;i++){
      const z=7-i*.94;
      const x=k*(2.74+Math.sin(z*.49)*.64);
      for(const a of [-1,1])put(x+a*.14,-.01,z,.056,.015,.97,0xc9def8);
    }
  }
  // Overlapping ridgelines with irregular tree lines and snowy crowns.
  for(let j=0;j<2;j++)for(let i=-5;i<=5;i++){
    const x=i*10+(j?5:0),z=j?-40-random()*5:-54-random()*5;
    const height=j?8+random()*8:17+random()*9, width=height*(1.22+random()*.38);
    const face=select(j?[0x7188b7,0x7e95c3,0x687fab]:[0x879dd0,0x96acd4]);
    const steps=12;
    for(let n=0;n<steps;n++){
      const u=(n+.6)/steps,w=width*(1-u*.95);
      const y=(n+.5)*height/steps-.3;
      const xp=x+n*(i%2?.12:-.12);
      put(xp,y,z,w,height/steps+.01,w*.61,u>.58?powder:face);
      if(n>=4&&n<9)put(xp+w*.13,y,z+w*.28,w*.34,height/steps+.04,w*.21,u>.47?0xe1ecff:face);
    }
  }
  // Festive village below the piste, beyond the runout.
  cottage(-7.88,-7,.92,1,0xb93c38,0x4c3351);
  cottage(8.47,-12,1.1,2,0x278189,0x833945);
  cottage(-8.12,-19,1.06,3,0x258486,0x4a436a);
  cottage(4.77,-25,1.19,4,0xbd4833,0x57344e);
  cottage(-2.43,-28,1,5,0x9c542b,0x264367);
  cottage(11.73,-28,1.05,6,0xb5313b,0x414360);
  // Little church spire with a gilded weather star.
  put(-.24,3.54,-33,2.74,7.08,2.74,0xffddb6);
  for(let i=0;i<8;i++){
    const w=3.34-i*.411;
    put(-.24,7.1+i*.58,-33,w,.6,w,0x466587);
    put(-.24,7.43+i*.58,-33,w,.12,w,powder);
  }
  put(-.24,11.92,-33,.22,1.65,.22,honey,true);
  put(-.24,12,-33,1.24,.22,.22,honey,true);
  for(const k of [-1,1])put(-.24+k*.43,5.62,-31.59,.48,1.28,.17,honey,true);
  const bulbs=[0xff2847,0xffc947,0x37baff,0xff7fed,0x69ffcf,0xff633c];
  const blink=[];
  function tree(x,z,s,adorned=false){
    const g=group(solid,x,0,z);g.scale.setScalar(s);
    const b=(...a)=>box(g,...a);
    b(0,.66,0,.49,1.38,.49,beam);
    for(let i=0;i<5;i++){
      const w=2.88-i*.506,y=1.05+i*.635;
      b(0,y,0,w,.63,w,i%2?0x0d6e55:0x12604f);
      b(0,y+.352,0,w+.07,.19,w+.07,0xdbebff);
      b(0,y+.51,0,w-.28,.19,w-.28,powder);
      if(!adorned||i===4)continue;
      for(const k of [-1,0,1]){
        const h=y+.01+k*k*.12;
        const color=bulbs[(i*2+k+2)%6];
        b(k*w*.32,h,w*.5+.071,.181,.195,.159,color,true);
        b(-Math.sign(x)*(w*.5+.068),h,k*w*.32,.163,.194,.181,bulbs[(i*2+k+1)%6],true);
        if(k!==0)b(k*w*.17,h+.033,w*.5+.015,w*.33,.039,.048,gold);
      }
    }
    if(!adorned)return;
    // A bright five-point stepped star.
    b(0,4.71,0,.27,1.24,.25,0xffd143,true);
    b(0,4.74,0,1.12,.23,.24,0xffd143,true);
    b(0,4.71,0,.71,.55,.24,0xffd143,true);
    for(const k of [-1,1])b(k*.28,4.41,0,.29,.36,.24,0xffd143,true);
    b(0,4.75,.166,.29,.26,.14,0xfff8c9,true);
    // Selected bulbs are animated independently of the batched tree.
    const sparkle=group(solid.parent,x,0,z);sparkle.scale.setScalar(s);
    for(let j=0;j<3;j++){
      const w=2.88-j*.506,v=(j%3)-1;
      const gem=box(sparkle,v*w*.32,1.06+j*.635+v*v*.12,w*.5+.166,.13,.13,.06,0xfffed2,true);
      blink.push([gem,j*1.5+z]);
    }
  }
  for(const [x,z,s] of [[4.98,1.06,1.03],[-5.42,-1.67,.87],[5.8,-5.67,1.2],
      [-5.74,-10.43,1.08],[5.22,-14.6,.93],[-5.14,-17,1.12],[4.56,-20,1.26],
      [-8.8,-24,1.06],[.74,-22.85,1.06]])tree(x,z,s,true);
  for(let i=0;i<54;i++){
    const side=i%2?1:-1;
    tree(side*(10+random()*15),5-random()*40,.77+random()*1.08);
  }
  for(let i=0;i<13;i++)tree(i*2.2-14,-34+random()*3,.69+random()*.71);
  // Timber rails and pairs of slalom gates.
  for(const k of [-1,1]){
    for(let i=0;i<=13;i++){
      const z=3-i*1.78;
      put(k*4.44,.53,z,.19,1.09,.23,0x5a3032);
      put(k*4.44,1.12,z,.24,.16,.27,powder);
      if(i===13)break;
      for(const y of [.38,.83])put(k*4.44,y,z-.89,.13,.165,1.77,beam);
      put(k*4.44,.948,z-.89,.16,.082,1.78,powder);
    }
    for(let i=0;i<5;i++){
      const z=1.59-i*4.69,x=k*(3.71+.165*Math.sin(z));
      const color=i%2?0x146eef:0xef2142;
      put(x,.83,z,.069,1.66,.074,color);
      put(x,1.7,z,.102,.12,.105,gold);
      put(x+k*.29,1.34,z,.58,.48,.062,color);
      put(x+k*.62,1.36,z+.08,.15,.47,.13,color);
      put(x+k*.61,1.36,z+.14,.19,.45,.084,color);
      put(x+k*.29,1.36,z+.038,.107,.48,.025,0xfffaff);
    }
  }
  // A looping chairlift, with the near line rising towards the viewer.
  const liftX=-5.68;
  for(const z of [1,-11,-23,-35]){
    put(liftX-.94,3.04,z,.31,6.08,.31,0x445069);
    put(liftX-.94,.64,z,.58,1.28,.59,0xe64b49);
    put(liftX-.94,6.01,z,2.65,.25,.37,0x425371);
    for(const x of [liftX,liftX-1.88])put(x,6.2,z,.24,.37,.43,dark);
  }
  const chairs=[];
  for(const k of [0,1]){
    const x=liftX-1.88*k;
    put(x,6.34,-17,.054,.06,36,0x333952);
    for(let j=0;j<4;j++){
      const g=group(solid.parent,x,6.34,-9*j,k*Math.PI);
      chairs.push([g,j*9,k]);
      const b=(...a)=>box(g,...a),c=j%2?0xe42945:0x2479ba;
      b(0,-.7,0,.083,1.4,.088,0x313955);
      b(0,-1.41,0,1.45,.088,.09,0x313955);
      for(const m of [-1,1])b(m*.68,-1.87,0,.085,.94,.087,0x313955);
      b(0,-2.3,0,1.5,.15,.65,c);
      b(0,-2.11,-.29,1.46,.46,.115,c);
      b(0,-1.84,-.29,1.47,.1,.14,powder);
    }
  }
  solid.userData.tick=t=>{
    for(const [g,phase,k] of chairs){
      const u=(phase+t*1.13)%36;
      g.position.z=k?1-u:u-35;
      g.rotation.x=.043*Math.sin(t*1.6+phase);
    }
    for(const [s,phase] of blink)s.scale.setScalar(.133+.082*Math.sin(t*4.7+phase));
  };
  solid.userData.tick(0);
}
