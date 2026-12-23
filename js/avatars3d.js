// 3D characters built from primitives. hero(index) returns a THREE.Group.
function hero(k){const T=THREE,g=new T.Group(),BL='#2468d8',NV='#173a78',CR='#f8efdc',GD='#f5c518',OR='#f29a2e',DK='#101828';
const M=c=>new T.MeshStandardMaterial({color:c,roughness:.45});
const add=(geo,c,x,y,z,sx=1,sy=sx,sz=sx,to=g)=>{const m=new T.Mesh(geo,c.isMaterial?c:M(c));m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;to.add(m);return m};
const S_=new T.SphereGeometry(1,32,24),C=r=>new T.ConeGeometry(r[0],r[1],24),Y=(a,b,h)=>new T.CylinderGeometry(a,b,h,32);
const limb=(x,y,len,tilt,end,flat)=>{const j=new T.Group();j.position.set(x,y,0);j.rotation.z=tilt;g.add(j);add(Y(.1,.09,len),BL,0,-len/2,0,1,1,1,j);add(S_,end,0,-len,flat?.08:0,.15,flat?.09:.13,flat?.21:.13,j);return j};
const foot=k==1||k==4?OR:NV;g.limbs=[limb(-.18,.45,.34,0,foot,1),limb(.18,.45,.34,0,foot,1),limb(-.36,.88,.4,-.55,k==1?NV:CR),limb(.36,.88,.4,.55,k==1?NV:CR)];
add(S_,BL,0,.72,0,.4,.46,.34);add(S_,CR,0,.67,.14,.29,.34,.24);
const eyes=(x,y,z,r)=>[-x,x].forEach(a=>{add(S_,DK,a,y,z,r,r*1.25,r*.6);add(S_,'#ffffff',a+r*.3,y+r*.45,z+r*.6,r*.3)});
if(k==0){add(S_,BL,0,1.52,0,.54,.43,.42);add(S_,CR,0,1.5,.19,.42,.3,.27);eyes(.16,1.53,.45,.075);add(Y(.025,.025,.24),NV,0,2.02,0);add(S_,GD,0,2.17,0,.09);[-.55,.55].forEach(x=>add(Y(.14,.14,.12),NV,x,1.52,0).rotation.z=1.57)}
else{add(S_,BL,0,1.5,0,.52,.48,.45);
if(k==1){[-.19,.19].forEach(x=>add(S_,CR,x,1.54,.29,.24,.25,.18));eyes(.18,1.54,.46,.11);add(C([.09,.2]),OR,0,1.37,.5).rotation.x=2.6;[-1,1].forEach(d=>{add(C([.16,.46]),NV,d*.34,1.98,0).rotation.z=-d*.55;add(S_,NV,d*.43,.78,-.02,.13,.36,.24).rotation.z=d*.35})}
else if(k==2){add(S_,CR,0,1.36,.24,.38,.22,.27);add(S_,CR,0,1.35,.44,.17,.12,.17);add(S_,DK,0,1.4,.61,.065,.05,.05);eyes(.19,1.6,.4,.085);[-1,1].forEach(d=>{add(C([.23,.56]),BL,d*.34,2.0,0,1,1,.55).rotation.z=-d*.38;add(C([.13,.38]),CR,d*.33,1.97,.09,1,1,.4).rotation.z=-d*.38});add(S_,BL,.42,.66,-.42,.22,.48,.22).rotation.z=-.7;add(S_,CR,.7,.95,-.42,.15,.2,.15).rotation.z=-.7}
else{const both=fn=>[-1,1].forEach(fn),tail=(c,tip)=>{add(S_,c,.42,.62,-.42,.19,.44,.19).rotation.z=-.8;add(S_,tip,.7,.88,-.42,.13,.17,.13)},muzzle=()=>{add(S_,CR,0,1.35,.33,.27,.18,.2);add(S_,DK,0,1.41,.54,.055,.045,.045)};
eyes(.19,1.6,.41,.09);
if(k==3){add(S_,CR,0,1.33,.33,.3,.17,.24);both(d=>{add(S_,DK,d*.08,1.38,.57,.028);add(C([.09,.38]),CR,d*.27,2.02,-.03).rotation.z=-d*.45;add(C([.34,.85]),NV,d*.64,1.02,-.34,1,1,.12).rotation.z=-d*1.15});tail(BL,NV)}
if(k==4){both(d=>add(S_,CR,d*.18,1.52,.29,.25,.29,.18));eyes(.17,1.57,.47,.08);add(C([.11,.24]),OR,0,1.38,.57).rotation.x=1.57;add(new T.TorusGeometry(.32,.09,12,32),NV,0,1.08,0).rotation.x=1.57;add(S_,NV,.22,.86,.33,.09,.24,.06)}
if(k==5){add(S_,CR,0,1.34,.3,.34,.2,.22);add(S_,NV,0,.76,-.3,.52,.56,.34);add(new T.TorusGeometry(.5,.07,12,32),CR,0,.76,-.24);both(d=>add(S_,DK,d*.06,1.42,.51,.022))}
if(k==6){muzzle();add(S_,'#ffffff',0,1.24,.49,.07,.07,.03);both(d=>{add(S_,BL,d*.2,2.22,0,.13,.46,.09).rotation.z=-d*.16;add(S_,'#f0b4bd',d*.2,2.22,.07,.07,.36,.05).rotation.z=-d*.16});add(S_,CR,0,.6,-.36,.17)}
if(k==7){muzzle();both(d=>{add(C([.2,.42]),BL,d*.32,1.96,0,1,1,.55).rotation.z=-d*.4;add(C([.11,.28]),'#e9a0b0',d*.31,1.93,.08,1,1,.4).rotation.z=-d*.4;add(S_,NV,d*.27,.74,.12,.17,.42,.28)});tail(BL,CR)}
if(k==8){add(S_,CR,0,1.35,.34,.2,.11,.16);both(d=>[-1,1].forEach(u=>add(new T.BoxGeometry(.09,.26,.09),CR,d*.68,1.5+u*.09,0).rotation.z=d*u*.65))}
if(k==9){add(S_,CR,0,1.45,.22,.4,.34,.28);eyes(.17,1.52,.47,.085);add(C([.3,.75]),BL,.1,2.08,0,1,1,.8).rotation.z=-.3;add(C([.14,.4]),BL,-.24,1.95,0).rotation.z=.45;tail(BL,BL)}}}
const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#7a5200';x.font='bold 46px system-ui';x.fillText('K',16,48);
const r=k==8?.56:.17,mz=k==8?.46:.39;add(Y(r,r,.09),GD,0,.76,mz).rotation.x=1.57;add(new T.PlaneGeometry(r*1.6,r*1.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}),0,.76,mz+.05).castShadow=false;
return g}
