let G=null,men=[],cv;
const MAPS=[
{name:'Island',sky:'#b6d4d5',water:'#b6cdca',edge:'#e1ddcd',land:'#d6dac7',road:'#e3cf98',pine:['#277359','#5c9c7c']},
{name:'Desert',sky:'#f3d9b1',water:'#d9a866',edge:'#f1d39a',land:'#e8c27e',road:'#b98a55',pine:['#5d8a4a','#7fa35c']},
{name:'Snow',sky:'#cfe0ee',water:'#8fb6d4',edge:'#dbe8f2',land:'#f4f8fb',road:'#a9bccd',pine:['#2f5f68','#e8f2f5']}];
function world(){const TH=MAPS[MAP];
const T=THREE,R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color(TH.sky);S.fog=new T.Fog(TH.sky,180,420);
const cam=new T.PerspectiveCamera(42,1.2,.5,600);
S.add(new T.HemisphereLight('#ffffff','#9db8a0',.75));const sun=new T.DirectionalLight('#fff1d6',.55);sun.position.set(8,16,9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60});S.add(sun);
const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.85,flatShading:true});
const add=(g,c,x=0,y=0,z=0,to=S)=>{const m=new T.Mesh(g,c.isMaterial?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;to.add(m);return m};
const cyl=(a,b,h,n=24)=>new T.CylinderGeometry(a,b,h,n),ball=r=>new T.SphereGeometry(r,20,16),box=(x,y,z)=>new T.BoxGeometry(x,y,z),cone=(r,h,n=16)=>new T.ConeGeometry(r,h,n);
add(new T.PlaneGeometry(600,600),TH.water,0,-1).rotation.x=-Math.PI/2;
const isle=(r,x,z,sx)=>{[[r+.7,r+.9,.5,TH.edge,-.65],[r,r+.2,.5,TH.land,-.27]].forEach(([a,b,h,c,y])=>add(cyl(a,b,h,48),c,x,y,z).scale.x=sx)};
isle(41,0,0,1.3);
const at=i=>{const r=i/25|0,c=r%2?24-i%25:i%25;return new T.Vector3((c-12)*2.7,.25,(4.5-r)*5.4+Math.sin(c*(.45+r%3*.2)+r*1.9)*1.1)};
const rowZ=(r,c)=>(4.5-r)*5.4+Math.sin(c*(.45+r%3*.2)+r*1.9)*1.1;
const way=(i,k)=>u=>{const r=i/25|0,col=i+k*u-r*25,c=r%2?24-col:col,off=r<9?(rowZ(r+1,c)-rowZ(r,c))/2:-2.7,e=Math.min(1,Math.min(u,1-u)*Math.abs(k)/1.4),env=e*e*(3-2*e);
return new T.Vector3((c-12)*2.7,.25,rowZ(r,c)+off*env)};
const KIND={bomb:'#2b3330',heart:'#2ea35a'};
for(let i=0;i<250;i++){const p=at(i),k=SPECIAL[i]?.[0],col=i==249?'#c9a13f':KIND[k]||(k?(+k>0?'#2576d9':'#d9404a'):'#efe9d6');
add(cyl(1,1.1,.3),col,p.x,.08,p.z);
const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle=k||i==249?'#fff':'#18202b';x.textAlign='center';x.textBaseline='middle';x.font='bold '+(+k?30:46)+'px system-ui';
x.fillText(i==249?'★':k=='bomb'?'💣':k=='heart'?'+♥':+k?(k>0?'»':'«')+Math.abs(k):i+1,64,66);
const l=add(new T.PlaneGeometry(1.7,1.7),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}),p.x,.24,p.z);l.rotation.x=-Math.PI/2;l.castShadow=false;
if(k=='bomb'){const x_=p.x+.55,z_=p.z-.55;add(ball(.45),new T.MeshStandardMaterial({color:'#1b1f2a',roughness:.3}),x_,.68,z_);add(cyl(.16,.16,.18),'#59606e',x_,1.14,z_);add(cyl(.035,.035,.32,8),'#c9a46a',x_+.08,1.34,z_).rotation.z=-.5;add(ball(.11),new T.MeshBasicMaterial({color:'#ffb020'}),x_+.17,1.48,z_)}
if(k=='heart'){const h=new T.Shape();h.moveTo(0,-.5);h.bezierCurveTo(-.9,.05,-.55,.75,0,.3);h.bezierCurveTo(.55,.75,.9,.05,0,-.5);
add(new T.ExtrudeGeometry(h,{depth:.22,bevelEnabled:true,bevelSize:.07,bevelThickness:.08,bevelSegments:4}),'#ff4d6d',p.x+.55,.82,p.z-.6);add(cyl(.22,.28,.12),'#f8efdc',p.x+.55,.29,p.z-.5)}
if(+k){const f=way(i,+k),m=new T.MeshBasicMaterial({color:+k>0?'#2576d9':'#d9404a',side:T.DoubleSide}),all=[...Array(201).keys()].map(n=>f(n/200)),q=all[200];
const pts=all.filter(v=>v.distanceTo(q)>1.95&&v.distanceTo(all[0])>1.12),n=pts.length,pos=[],ix=[],side=j=>{const d=pts[Math.min(n-1,j+1)].clone().sub(pts[Math.max(0,j-1)]).normalize();return new T.Vector3(d.z,0,-d.x)};
const vert=(v,a,w)=>pos.push(v.x+a.x*w,.34,v.z+a.z*w);
pts.forEach((v,j)=>{const a=side(j);vert(v,a,.1);vert(v,a,-.1);if(j){const b=j*2;ix.push(b-2,b-1,b,b-1,b+1,b)}});
const end=pts[n-1],dir=q.clone().sub(end).normalize(),across=new T.Vector3(dir.z,0,-dir.x),b=pos.length/3;
vert(end,across,.4);vert(end,across,-.4);vert(end.clone().addScaledVector(dir,.8),across,0);ix.push(b,b+1,b+2);
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(ix);add(geo,m).castShadow=false;}}
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,pickOf=a=>a[rnd()*a.length|0];
const SPH=new T.SphereGeometry(1,9,7),CON=new T.ConeGeometry(1,1,7),CYL=new T.CylinderGeometry(1,1,1,7),BOX=new T.BoxGeometry(1,1,1),B=new Map(),UP=new T.Vector3(0,1,0);
let ox=0,oz=0,ry=0,sc=1,cur=null;const MOV=[];
// cur marks what moves: 1 walking animal, 2 swaying tree, 3 swimming duck
const anim=type=>({type,x:ox,z:oz,ry,ph:rnd()*6.3});
// part of the current object: geometry, colour, offset, size
const put=(g,c,x,y,z,sx,sy=sx,sz=sx)=>{const key=g.uuid+c;if(!B.has(key))B.set(key,{g,c,m:[]});
B.get(key).m.push({a:cur,b:new T.Matrix4().compose(new T.Vector3(ox+(x*Math.cos(ry)+z*Math.sin(ry))*sc,y*sc,oz+(z*Math.cos(ry)-x*Math.sin(ry))*sc),new T.Quaternion().setFromAxisAngle(UP,ry),new T.Vector3(sx*sc,sy*sc,sz*sc))})};
const legs=(c,w,d,h)=>[-w,w].forEach(x=>[-d,d].forEach(z=>{const o=cur;cur={...o,hip:h*sc,sw:x*z>0?1:-1};put(CYL,c,x,h/2,z,.07,h,.07);cur=o}));
const BIG=[
()=>{put(CYL,'#7b6648',0,.4,0,.2,.8,.2);put(CON,TH.pine[0],0,1.7,0,1.1,2,1.1);put(CON,TH.pine[1],0,2.6,0,.85,1.7,.85)},
()=>{put(CYL,'#8a6a45',0,.6,0,.22,1.2,.22);const c=pickOf(['#6fae5c','#8cbf5a','#e59ab5','#d9a441']);put(SPH,c,0,1.9,0,1);put(SPH,c,.6,1.5,.2,.6)},
()=>{put(CYL,'#8b5e34',0,1.2,0,.18,2.4,.18);for(let a=0;a<6;a++){ry+=1.05;put(SPH,'#1f8f46',.8,2.45,0,.9,.12,.35)}}];
if(MAP==1)BIG.splice(0,2,()=>{const c='#4f8a4c';put(CYL,c,0,1.2,0,.3,2.4,.3);put(SPH,c,0,2.4,0,.3);[-1,1].forEach(d=>{put(BOX,c,d*.45,1.2,0,.6,.22,.22);put(CYL,c,d*.7,1.65,0,.17,.95,.17)})},()=>{put(CON,'#d9a95c',0,1.1,0,1.5,2.2,1.5)});
if(MAP==2)BIG.splice(1,2,()=>{const c='#ffffff';put(SPH,c,0,.6,0,.7);put(SPH,c,0,1.5,0,.48);put(SPH,c,0,2.15,0,.32);put(CON,'#f29a2e',0,2.15,.42,.07,.35,.07);put(CYL,'#2b3340',0,2.6,0,.24,.35,.24)},BIG[0]);
const ANIMAL=[
()=>{put(SPH,'#f4f1e8',0,.75,0,.6,.5,.75);put(SPH,'#33302e',0,.95,.75,.28);legs('#33302e',.25,.35,.45)},
()=>{put(BOX,'#f4f1e8',0,.9,0,.8,.7,1.4);put(SPH,'#6b4a35',.3,1,.2,.3,.3,.45);put(BOX,'#6b4a35',0,1.25,.9,.5,.5,.5);put(BOX,'#e9a0a0',0,1.12,1.17,.4,.22,.08);legs('#6b4a35',.28,.5,.55)},
()=>{cur={...cur,hop:1};put(SPH,'#ffffff',0,.35,0,.32,.3,.42);put(SPH,'#ffffff',0,.68,.3,.22);[-.09,.09].forEach(x=>put(SPH,'#f0b4bd',x,1,.28,.06,.28,.04))},
()=>{put(SPH,'#c4825a',0,.55,0,.3,.32,.65);put(SPH,'#c4825a',0,.85,.65,.26);put(CON,'#c4825a',-.14,1.13,.65,.09,.25,.09);put(CON,'#c4825a',.14,1.13,.65,.09,.25,.09);put(SPH,'#f4f1e8',0,.8,-.75,.2,.2,.45);legs('#6b4a35',.18,.35,.35)}];
const duck=()=>{put(SPH,'#ffd23f',0,.25,0,.3,.22,.42);put(SPH,'#ffd23f',0,.55,.28,.19);put(CON,'#f29a2e',0,.52,.52,.08,.1,.08)};
const SMALL=[
()=>{const c=pickOf(['#e5484d','#ffffff','#ffd23f','#c86bd6','#ff8fb1']);for(let n=0;n<4;n++){const x=rnd()-.5,z=rnd()-.5;put(CYL,'#3f8f4a',x,.18,z,.03,.35,.03);put(SPH,c,x,.4,z,.12,.09,.12);put(SPH,'#ffd23f',x,.47,z,.04)}},
()=>{put(SPH,'#4f9a58',0,.25,0,.45,.35,.45);put(SPH,'#5fae66',.35,.2,.1,.3)},
()=>{cur=null;put(CYL,'#f4ead2',0,.18,0,.09,.35,.09);put(SPH,'#d9404a',0,.38,0,.24,.15,.24)},
()=>{cur=null;put(SPH,'#93a58f',0,.14,0,.38,.26,.3)},
()=>{for(let n=0;n<5;n++)put(CON,'#6fae5c',rnd()*.6-.3,.2,rnd()*.6-.3,.08,.4,.08)}];
const tiles=[...Array(250).keys()].map(at),trail=Object.entries(SPECIAL).filter(([,v])=>+v[0]).flatMap(([i,v])=>[...Array(41).keys()].map(n=>way(+i,+v[0])(n/40)));
const toLink=(x,z)=>Math.min(...trail.map(a=>Math.hypot(x-a.x,z-a.z)));
const used=[[at(249).x-2.4,at(249).z,2.5]];
const scatter=(n,list,r,tileGap,area=1)=>{for(let k=0,t=0;k<n&&t<n*30;t++){const x=(rnd()*2-1)*51*area,z=(rnd()*2-1)*39*area;
if((x/(51*area))**2+(z/(39*area))**2>1||tiles.some(q=>(q.x-x)**2+(q.z-z)**2<tileGap**2)||used.some(([a,b,c])=>Math.hypot(a-x,b-z)<c+r)||toLink(x,z)<r+.6||(Math.abs(x)>32.4&&Math.abs(x)<36&&Math.abs(z)<27))continue;
used.push([x,z,r]);ox=x;oz=z;ry=rnd()*6.3;sc=.8+rnd()*.4;cur=anim(list===ANIMAL?1:list===BIG?2:4);pickOf(list)();k++}};
// ponds with ducks
for(let n=0;n<5;n++){const x=[-44,43,-20,18,2][n],z=[10,-9,-33,33,-34][n];used.push([x,z,3.6]);ox=x;oz=z;ry=0;sc=1;cur=null;put(CYL,'#7fc4d8',0,.03,0,3.2,.06,3.2);[[-1,.5],[.8,-.7],[.6,1.2]].forEach(([a,b])=>{ox=x+a;oz=z+b;ry=rnd()*6.3;cur=anim(3);duck()})}
[[-45,-6,'#6f9da3'],[45,8,'#c4875f'],[-30,31,'#86a58d'],[30,-31,'#8592a5'],[-8,34,'#c4875f']].forEach(([x,z,c])=>{used.push([x,z,3]);add(box(3,2,2.6),'#d5d4c6',x,1,z);add(cone(2.7,1.7,4),c,x,2.85,z).rotation.y=Math.PI/4;add(box(.7,1.2,.1),'#3f6a66',x,.6,z+1.33)});
scatter(45,ANIMAL,1.5,2.6);scatter(230,BIG,1.1,2.8);scatter(700,SMALL,.4,1.6);
B.forEach(({g,c,m})=>{const im=new T.InstancedMesh(g,mat(c),m.length);m.forEach((x,i)=>{im.setMatrixAt(i,x.b);if(x.a)MOV.push([im,i,x])});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;S.add(im)});
const road=[];for(let i=0;i<250;i++){road.push(at(i));if(i%25==24&&i<249){const m=at(i).add(at(i+1)).multiplyScalar(.5);m.x+=(i/25|0)%2?-2.4:2.4;road.push(m)}}
const rd=add(new T.TubeGeometry(new T.CatmullRomCurve3(road),2400,.32,8),TH.road,0,.03,0);rd.scale.y=.08;rd.castShadow=false;
const end=at(249),chest=new T.Group();chest.position.set(end.x-2.4,.1,end.z);chest.scale.setScalar(1.4);S.add(chest);
add(box(1.4,.8,1),'#8a5a2b',0,.4,0,chest);[-.5,.5].forEach(x=>add(box(.14,.84,1.04),'#f5c518',x,.4,0,chest));
const lid=new T.Group();lid.position.set(0,.8,-.5);chest.add(lid);add(box(1.4,.35,1),'#a56d35',0,.17,.5,lid);add(box(.25,.3,.08),'#f5c518',0,.05,1.03,lid);
for(let n=0;n<9;n++)add(cyl(.16,.16,.06,12),'#ffd23f',(n%3-1)*.35,.82,(n/3|0)*.25-.25,chest);
const hat=[
h=>{add(cyl(.3,.26,.2,8),'#ffc928',0,.36,0,h);for(let a=0;a<5;a++)add(cone(.07,.2),'#ffc928',Math.cos(a*1.257)*.23,.53,Math.sin(a*1.257)*.23,h)},
h=>{add(cyl(.55,.55,.06),'#7a4a22',0,.28,0,h);add(cyl(.26,.3,.34),'#7a4a22',0,.46,0,h)},
h=>{add(new T.SphereGeometry(.41,20,12,0,7,0,1.4),'#c6ced8',0,.03,0,h);add(cone(.12,.4),'#e5484d',0,.58,0,h)},
h=>{[-.16,.16].forEach(x=>{add(cyl(.07,.09,.55),'#fff',x,.6,0,h).rotation.z=-x})},
h=>{add(new T.SphereGeometry(.42,20,12,0,7,0,1.2),'#ffb020',0,.05,0,h);add(ball(.1),'#fff',0,.32,.36,h)},
h=>{add(cyl(.5,.5,.05),'#4b2fa0',0,.27,0,h);add(cone(.3,.7),'#4b2fa0',0,.64,0,h)}];
const tl=new T.TextureLoader();
const mascot=(k,c)=>{if(AV){const g=hero(k);add(cyl(.55,.55,.08),c,0,.02,0,g);g.limbs=[];S.add(g);return g}const g=new T.Group(),sp=new T.Sprite(new T.SpriteMaterial({map:tl.load(SKINS[k][1]),alphaTest:.1}));sp.center.set(.5,0);sp.material.map.minFilter=T.LinearFilter;
const im=new Image();im.onload=()=>sp.scale.set(1.7*im.width/im.height,1.7,1);im.src=SKINS[k][1];g.add(sp);add(cyl(.55,.55,.08),c,0,.02,0,g);g.limbs=[];S.add(g);return g};
const make=(c,i,skin)=>{if(skin>=0)return mascot(skin,c);
const g=new T.Group(),b=new T.Group(),h=new T.Group();g.add(b);h.position.y=1.55;b.add(h);
add(ball(.38),c,0,0,0,h);[-1,1].forEach(d=>{const e=add(ball(.09),new T.MeshBasicMaterial({color:'#fff'}),d*.14,.02,.35,h);e.scale.set(1.3,.7,.5);e.rotation.z=d*.4});hat[i](h);
add(cyl(.11,.11,.6),c,0,.9,0,b);
const limb=(x,y,len,z)=>{const j=new T.Group();j.position.set(x,y,0);j.rotation.z=z;b.add(j);add(cyl(.08,.08,len),c,0,-len/2,0,j);add(ball(.1),c,0,-len,0,j);return j};
g.limbs=[limb(-.08,.65,.65,-.25),limb(.08,.65,.65,.25),limb(-.08,1.15,.55,-.9),limb(.08,1.15,.55,.9)];
g.scale.setScalar(.65);S.add(g);return g};
const look=new T.Vector3();let yaw=0,pitch=.85,dist=30,follow=true;let w=0;
const mA=new T.Matrix4(),mB=new T.Matrix4(),qm=new T.Quaternion(),ZA=new T.Vector3(0,0,1),ONE=new T.Vector3(1,1,1),v=new T.Vector3(),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ease=u=>u*u*(3-2*u),part=new T.Matrix4(),ax=new T.Vector3();
const wind=t=>{for(const [im,i,{a,b}] of MOV){let x=a.x,y=0,z=a.z,src=b;
if(a.type==2)qm.setFromAxisAngle(ZA,Math.sin(t*.0007+a.x*.15+a.z*.1)*.035+Math.sin(t*.0016+a.ph)*.008);
else if(a.type==4)qm.setFromAxisAngle(ZA,Math.sin(t*.0011+a.x*.3+a.z*.2)*.14+Math.sin(t*.0021+a.ph)*.04);
else if(a.type==3){const w=a.ph+t*.0005;x+=Math.cos(w)*.6;z+=Math.sin(w)*.6;qm.setFromAxisAngle(UP,-w-a.ry)}
else{const c=(t/1000+a.ph*2)%14,h=c%7,dirn=c<7?1:-1,walking=h<4,go=walking?ease(h/4):1,turn=h>6?ease(h-6):0,d=(go*1.6-.8)*dirn;
x+=Math.sin(a.ry)*d;z+=Math.cos(a.ry)*d;qm.setFromAxisAngle(UP,(c<7?0:Math.PI)+turn*Math.PI);
const step=walking?Math.sin(h*9)*Math.sin(Math.PI*h/4):0;if(a.hop)y=Math.abs(step)*.35;else y=Math.abs(step)*.03;
if(a.hip){const e=b.elements;ax.set(Math.cos(a.ry),0,-Math.sin(a.ry));part.makeTranslation(e[12],a.hip,e[14]).multiply(mB.makeRotationAxis(ax,step*a.sw*.55)).multiply(mB.makeTranslation(-e[12],-a.hip,-e[14])).multiply(b);src=part}}
mA.compose(v.set(x,y,z),qm,ONE).multiply(mB.makeTranslation(-a.x,0,-a.z)).multiply(src);im.setMatrixAt(i,mA);im.instanceMatrix.needsUpdate=true}};
const loop=t=>{requestAnimationFrame(loop);if(!cv.isConnected)return;
if(!still)wind(t);
const W=innerWidth,H=innerHeight;if(W&&H&&W+'x'+H!=w){w=W+'x'+H;R.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix()}
men.forEach((m,i)=>{const p=P[i];if(!p)return;m.visible=!p.out;const q=at(p.pos);q.x+=(i%3-1)*.45;q.z+=(i/3|0)*.45-.2;
const dx=q.x-m.position.x,dz=q.z-m.position.z,far=Math.hypot(dx,dz),mv=far>.06;m.position.x+=dx*.14;m.position.z+=dz*.14;
m.position.y=.25+(mv?Math.abs(Math.sin(t/90))*.5:i==turn?Math.abs(Math.sin(t/260))*.15:0);m.rotation.y=AV&&!mv?yaw:m.flat?yaw+Math.sin(t/(mv?110:900))*.3:mv?Math.atan2(dx,dz):yaw;
if(p.jump){const u=Math.max(0,(t-p.jump.t0)/1900);if(u<1){m.position.copy(way(p.jump.a,p.pos-p.jump.a)(u));}else{m.position.copy(at(p.pos));p.jump=null}}
const sw=mv?Math.sin(t/80)*.8:0;m.limbs.forEach((l,n)=>l.rotation.x=(n%2?sw:-sw)*(n<2?1:-1))});
lid.rotation.x+=((P.some(p=>p.pos>=249)?-1.9:0)-lid.rotation.x)*.08;
const f=men[turn]?.position||look,w_=Math.max(0,Math.min(1,1-(dist-30)/80));if(follow)look.lerp(new T.Vector3(f.x*w_,0,f.z*w_),.06);
const r=dist*Math.max(1,.9/cam.aspect);cam.position.set(look.x+r*Math.sin(yaw)*Math.cos(pitch),r*Math.sin(pitch),look.z+r*Math.cos(yaw)*Math.cos(pitch));cam.lookAt(look);R.render(S,cam)};
cv=R.domElement;cv.style.cssText='display:block;touch-action:none;cursor:grab';
const pts=new Map(),ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),0),
// zoom towards the point under the cursor or between the fingers
zoom=(k,x,y)=>{const old=dist;dist=Math.max(10,Math.min(150,dist*k));follow=false;ray.setFromCamera({x:x/innerWidth*2-1,y:1-y/innerHeight*2},cam);const p=ray.ray.intersectPlane(ground,new T.Vector3());if(p)look.sub(p).multiplyScalar(dist/old).add(p)},
pan=(dx,dy)=>{follow=false;const k=dist*.0016;look.x-=(dx*Math.cos(yaw)+dy*Math.sin(yaw))*k;look.z-=(dy*Math.cos(yaw)-dx*Math.sin(yaw))*k},
mid=()=>{const[a,b]=[...pts.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2}},gap=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY})};
cv.onpointermove=e=>{const o=pts.get(e.pointerId);if(!o)return;const before=pts.size>1&&gap(),m0=pts.size>1&&mid(),dx=e.clientX-o.x,dy=e.clientY-o.y;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(before){const m1=mid();zoom(before/(gap()||1),m1.x,m1.y);pan(m1.x-m0.x,m1.y-m0.y)}else if(e.buttons&2||e.shiftKey)pan(dx,dy);else{yaw-=dx*.006;pitch=Math.max(.25,Math.min(1.45,pitch+dy*.005))}};
cv.onpointerup=cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?1.1:.9,e.clientX,e.clientY)};cv.oncontextmenu=e=>e.preventDefault();cv.ondblclick=()=>{yaw=0;pitch=.85;dist=30;follow=true};cv.setAttribute('aria-label','3D island game board');
requestAnimationFrame(loop);
let mine=[];return{reset(){mine.forEach(m=>S.remove(m));men=mine=P.map((p,i)=>{const m=make(p.c,i,p.skin);m.position.copy(at(0));return m})}}}
