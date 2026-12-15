// Hand-built little timber houses. Local +Z is the facade.
export function village(T, scene, box) {
  const hits = [], smoke = [];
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
    // Small cubes of steam share one material and geometry across rooftops.
    const point = new T.Vector3(x,y+.12,z);
    g.localToWorld(point);
    for(let i=0;i<4;i++){
      const p = new T.Mesh(smokeCube, fog[i]);
      scene.add(p);
      smoke.push({p,point,phase:i/4+smoke.length*.013});
    }
  }
  const smokeCube = new T.BoxGeometry(1,1,1);
  const fog=Array.from({length:4},()=>new T.MeshBasicMaterial({color:0xffe9db,transparent:true,opacity:.25,depthWrite:false}));
  function cottage(side,z,index,paint,roof) {
    const x=side*(9.25+(index%2)*.23);
    const g=group(scene,x,0,z,-side*(.32+(index%3)*.1));
    hits.push({x,z,r:3.52});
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
    const rail=group(g,0,0,4.28);
    for(const k of [-1,1]){
      for(let j=0;j<5;j++){
        const px=k*(1.16+j*.54);
        box(rail,px,.49,0,.19,.99,.21,beam);
        box(rail,px,1.04,0,.24,.14,.26,powder);
      }
      for(const y of [.35,.76])box(rail,k*2.24,y,0,2.46,.13,.16,beam);
      box(rail,k*2.24,.851,0,2.46,.065,.19,powder);
      const p=rail.localToWorld(new T.Vector3(k*2.24,0,0));
      hits.push({x:p.x,z:p.z,r:1.22});
    }
  }
  const paints=[0xaa403a,0x29636b,0x974c32,0xa93245,0x387065,0xcf7843,0x852d34,0x265269];
  paints.forEach((paint,i)=>cottage(i%2?1:-1,2.4-Math.floor(i/2)*10.45-(i%2)*2.2,i,paint,i%3?0x52273c:0x21445a));
  // The village hall stands just beyond the final plaza.
  const tower=group(scene,0,0,-40);
  hits.push({x:0,z:-40,r:3.36});
  for(const k of [-1,1]){
    box(tower,k*4.38,2,0,4.36,4,4.18,0x923e36);
    for(let i=0;i<5;i++){
      box(tower,k*4.38,4+i*.32,0,4.79,.39,5-i*.82,0x20475b);
      box(tower,k*4.38,4.19+i*.32,0,4.84,.11,5.04-i*.82,powder);
    }
    for(let i=0;i<3;i++)window(tower,k*(3.01+i*1.37),2.04,2.1,1.02,false);
    for(let i=0;i<11;i++)box(tower,k*(2.38+i*.4),3.74,2.49,.17,.21,.15,honey,true);
  }
  box(tower,0,4.6,0,4.47,9.2,4.6,0x883337);
  for(const k of [-1,1])for(const l of [-1,1])box(tower,k*2.16,4.6,l*2.24,.31,9.2,.32,0xe6b87c);
  for(const y of [.39,5.4,9.25]){
    box(tower,0,y,0,4.94,.34,4.99,dark);
    box(tower,0,y+.2,0,5,.14,5.06,powder);
  }
  box(tower,0,1.96,2.34,2.9,3.92,.3,dark);
  box(tower,0,1.85,2.52,2.54,3.7,.15,fir);
  box(tower,0,1.84,2.61,.09,3.72,.05,gold);
  for(const k of [-1,1])window(tower,k*.65,2.65,2.68,.82,false);
  wreath(tower,0,4.32,2.65,.51);
  for(let i=0;i<9;i++){
    const size=5.59-i*.58;
    box(tower,0,9.58+i*.46,0,size,.5,size,0x194054);
    box(tower,0,9.87+i*.46,0,size+.03,.13,size+.03,powder);
  }
  box(tower,0,13.78,0,.23,1.2,.23,gold);
  for(let i=-2;i<=2;i++)box(tower,i*.31,14.53,0,.31,[.31,.72,2.18,.72,.31][i+2],.36,0xffdc72,true);
  // Illuminated stepped clock face. Hands point to a few minutes before midnight.
  for(let i=-8;i<=8;i++){
    const w=2*Math.sqrt(72-i*i)*.19;
    box(tower,0,7.43+i*.19,2.4,w,.197,.26,gold);
    box(tower,0,7.43+i*.19,2.56,w-.31,.197,.12,0xffdc89,true);
  }
  for(let i=0;i<12;i++){
    const a=Math.PI*i/6;
    box(tower,Math.sin(a)*1.22,7.43+Math.cos(a)*1.22,2.66,.14,.18,.09,dark);
  }
  box(tower,0,7.89,2.7,.12,.93,.09,dark);
  for(let i=0;i<8;i++)box(tower,-i*.094,7.43+i*.123,2.7,.17,.17,.09,dark);
  box(tower,0,7.43,2.78,.3,.3,.11,red);
  scene.userData.villageTick = time => {
    for(const {p,point,phase} of smoke){
      const t=(time*.24+phase)%1;
      p.position.set(point.x+t*t*2.1,point.y+t*3,point.z+t*.47);
      p.rotation.y=t*2;
      p.scale.setScalar(.67*Math.sin(Math.PI*t)**.6);
    }
  };
  scene.userData.villageTick(0);
  return hits;
}
