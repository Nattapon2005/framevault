import * as T from './three.mjs';
const renderer=new T.WebGLRenderer({canvas:document.querySelector('canvas'),alpha:true,antialias:true});
renderer.setPixelRatio(Math.min(1.75,devicePixelRatio));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,65);
scene.fog=new T.FogExp2(0xf8f3e5,.018);
scene.add(new T.HemisphereLight(0xfff8da,0xdcc1a3,1.7));
const sun=new T.DirectionalLight(0xffedd0,2.25);
scene.add(sun,sun.target);
sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.2,far:38});
sun.shadow.camera.updateProjectionMatrix();
sun.shadow.mapSize.set(2048,2048);
sun.shadow.normalBias=.012;
const sphere=new T.SphereGeometry(1,16,12), box=new T.BoxGeometry(), drum=new T.CylinderGeometry(1,1,1,48), cone=new T.ConeGeometry(1,1,32), pebble=new T.DodecahedronGeometry(1);
const wood=0x99572f, dark=0x51321e, moss=0x768835, cream=0xffebbe,green=0x365536,brick=0xc84822;
let seed=97;
const rand=()=> (seed=seed*16807%2147483647)/2147483647;
const pick=list=>list[Math.floor(rand()*list.length)];
const groups=[],batches=new Map(),dummy=new T.Object3D();
function piece(shape,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
  dummy.position.set(x,y,z);
  dummy.scale.set(w,h,d);
  dummy.rotation.set(rx,ry,rz);
  dummy.updateMatrix();
  if(!batches.has(shape))batches.set(shape,[]);
  batches.get(shape).push([dummy.matrix.clone(),new T.Color(c)]);
}
const ball=(...a)=>piece(sphere,...a);
const block=(...a)=>piece(box,...a);
const cyl=(c,x,y,z,r,h)=>piece(drum,c,x,y,z,r,h,r);
function bar(c,a,b,r){
  const start=new T.Vector3(...a),end=new T.Vector3(...b);
  const middle=start.clone().lerp(end,.5);
  const axis=end.sub(start);
  const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize()));
  piece(drum,c,...middle.toArray(),r,axis.length(),r,rot.x,rot.y,rot.z);
}
function tree(x,z,s,pink=false){
  cyl(dark,x,s,z,.13*s,2*s);
  for(let i=0;i<8;i++){
    const a=i*2.4,dx=x+Math.sin(a)*s*.72,dz=z+Math.cos(a)*s*.65,y=s*(1.5+rand());
    bar(wood,[x,s,z],[dx,y,dz],.065*s);
    for(let j=0;j<9;j++){
      const color=pick(pink?[0xffc2bc,0xf99490,0xfabcd0,0xf78678]:[0x364e26,0x536e29,0x829839]);
      piece(pebble,color,dx+(rand()-.5)*s,y+rand()*.48*s,dz+(rand()-.5)*s,.43*s,.33*s,.42*s);
    }
  }
}
function person(x,y,z,s,hat=true){
  const skin=0xf2b586;
  const dot=(c,u,v,w,a,b,d)=>ball(c,x+s*u,y+s*v,z+s*w,a*s,b*s,d*s);
  for(const sign of [-1,1]){
    dot(dark,sign*.14,.11,.03,.115,.16,.16);
    dot(0x263b50,sign*.29,.49,.11,.115,.17,.15);
    dot(skin,sign*.24,.45,.26,.1,.1,.11);
  }
  dot(0x334964,0,.45,0,.3,.38,.25);
  dot(0x2d211b,0,1,-.055,.385,.4,.36);
  dot(skin,0,.94,.08,.35,.335,.32);
  for(const sign of [-1,1])dot(dark,sign*.135,.952,.375,.026,.038,.018);
  dot(dark,0,.846,.392,.042,.012,.009);
  if(hat)piece(cone,0xe7b656,x,y+1.37*s,z,.59*s,.34*s,.59*s);
  else dot(dark,0,1.36,-.12,.16,.17,.17);
}
function house(x,z,s){
  const beam=(c,a,b,d,w,h,l,rx=0)=>block(c,x+a*s,b*s,z+d*s,w*s,h*s,l*s,rx);
  beam(wood,0,.17,0,4.7,.34,3.35);
  beam(cream,0,1.31,0,4,2.14,2.6);
  for(let j=0;j<3;j++)beam(wood,0,.05+j*.1,1.95-j*.17,1.52,.1,.46);
  for(let i=-2;i<=2;i++)for(const side of [-1,1]){
    beam(dark,i,1.36,1.36*side,.105,2.27,.13);
    beam(dark,side*2,1.36,i*.64,.105,2.27,.1);
  }
  for(let i=-10;i<=10;i++){
    beam(wood,i*.2,1.3,1.33,.035,2,.05);
    beam(wood,2.01,1.3,i*.13,.05,2,.03);
  }
  for(let i=0;i<5;i++){
    beam(wood,0,.36+i*.45,1.36,4,.045,.07);
    beam(wood,2, .36+i*.45,0,.06,.045,2.72);
  }
  beam(dark,0,1.32,1.415,1.45,2.05,.14);
  for(let i=-1;i<=1;i++)beam(green,i*.51,1.82,1.55,.498,1,.07);
  for(const side of [-1,1]){
    beam(0x34483d,0,2.67,side*.95,5,.17,2.15,side*.41);
    for(let i=-16;i<=16;i++)bar(0x4d6252,[x+i*.155*s,3.16*s,z],[x+i*.155*s,2.32*s,z+side*1.945*s],.068*s);
    ball(brick,x+side*1.66*s,1.87*s,z+1.67*s,.18*s,.3*s,.18*s);
  }
  beam(dark,0,3.17,0,5.25,.19,.22);
}
function field(){
  for(let j=-6;j<=6;j++)for(let i=-13;i<=12;i++){
    const x=j*.75+.25*Math.cos(i*.23),z=i*.33;
    if(x*x+z*z>19||Math.abs(x)<.58||(z<.56&&x>-.6&&x<4))continue;
    ball(0x466325,x,.22,z,.33,.37,.37);
    for(let k=0;k<14;k++){
      const a=rand()*Math.PI;
      piece(pebble,pick([0x83a627,0x608426,0x9dae38,0x456320]),x+Math.cos(a)*.27,.26+.29*Math.sin(a),z+rand()*.37-.2,.124,.13,.115);
    }
  }
}
function bowl(x,y,z,s){
  cyl(0x815533,x,y+.1*s,z,.68*s,.2*s);
  piece(new T.CylinderGeometry(1.4,.74,1.1,56),0xffe6bb,x,y+.7*s,z,1,s,1);
  cyl(0x75932e,x,y+1.25*s,z,1.34,.035);
  for(let i=0;i<115;i++){
    const a=rand()*6.28,r=rand()**.3*1.25;
    ball(0xbad05e,x+r*Math.sin(a),y+1.28*s,z+r*Math.cos(a),.046,.028,.046);
  }
}
function makeIsland(n){
  const group=new T.Group();
  groups.push(group);
  scene.add(group);
  group.position.x=n*21;
  cyl(0xb38651,0,-.43,0,4.55,.76);
  cyl(n<2?moss:0xcca56f,0,-.08,0,4.63,.22);
  for(let i=0;i<95;i++){
    const a=rand()*6.28,r=3.9+rand()*.5;
    piece(pebble,pick([0xb79770,0x997653,0xb39a78]),Math.sin(a)*r,-.52,Math.cos(a)*r,.52,.29+rand()*.54,.52);
  }
  for(let i=0;i<65;i++){
    const a=rand()*6.28;
    if(Math.cos(a)>.88)continue;
    ball(pick([green,moss,0x65802c]),4.36*Math.sin(a),.06,4.36*Math.cos(a),.35,.13+rand()*.26,.35);
  }
  if(n===0||n===1){
    field();
    house(1.06,-1.4,.91);
    tree(-2.35,-2.35,1.15);
    tree(3.25,-.85,1.05,true);
    for(let j=0;j<11;j++)ball(0xe2c69c,.15*Math.sin(j),.03,j*.45,.41,.09,.2);
    person(-1.41,.28,2.06,.72);
    person(-2.52,.24,.32,.74);
    person(.09,.04,1.65,n===1?1.44:.7);
    for(let i=0;i<6;i++)cyl(i%2?wood:0xd99d4c,.56,.1+i*.09,2.17,.29,.09);
  }else if(n===2){
    tree(-3,-2,1.1,true);
    for(let i=-3;i<=3;i++){
      cyl(wood,i,.81,-2,.43,1.62);
      for(let j=0;j<3;j++)cyl(dark,i,.22+j*.58,-2,.46,.09);
    }
    for(const x of [-1.56,1.56]){
      person(x,0,-.42,1.51,false);
      for(let i=0;i<3;i++)cyl([0x897b65,moss,0xbfaf95][i],x,[.43,.9,1.26][i],1,.99,[.86,.11,.61][i]);
      cyl(wood,x,1.84,1,.085,.6);
      block(wood,x,2.1,1,1.8,.115,.135);
    }
    piece(cone,moss,0,.33,2.7,.87,.65,.87);
  }else if(n===3){
    house(0,-1,1.21);
    tree(-3,.65,.99,true);
    tree(3.14,-1,.95);
    for(let j=0;j<6;j++)block(0xe3c598,0,.07,1.85+j*.48,1.54,.12,.43);
    person(-1.36,0,2.19,1,false);
    person(2,0,2.4,.93,false);
  }else if(n===4){
    tree(-3,-1,1,true);
    person(0,0,-1.27,2.58,false);
    block(wood,0,.54,1,6,1,2.45);
    block(0xd8985d,0,1.08,1,6.37,.14,2.6);
    bowl(0,1.16,1,.83);
    for(let j=0;j<35;j++){
      const a=j*.18;
      bar(0xdba859,[.42*Math.sin(a),2.18,1+.42*Math.cos(a)],[.43,2.9,1],.022);
    }
    bar(0xc7883e,[.43,2.9,1],[.84,3.59,1],.14);
    for(const x of [-2.3,2.35])cyl(green,x,1.74,1,.44,1.18);
  }else{
    cyl(wood,0,.15,0,3.75,.3);
    cyl(0xe5bc88,0,.34,0,3.58,.1);
    cyl(cream,0,1.56,0,1.35,2.37);
    for(let i=0;i<30;i++)cyl(new T.Color(cream).lerp(new T.Color(0x719627),i/29),0,2.3+i*.047,0,1.355,.052);
    cyl(moss,0,3.85,0,1.35,.4);
    for(let i=0;i<13;i++)block(0xdbebad,Math.sin(i*2.4)*.91,4.04,Math.cos(i*2.4)*.91,.45,.45,.46,rand(),rand(),rand());
    const glass=new T.Mesh(new T.CylinderGeometry(1.49,1.41,4,64,true),new T.MeshPhongMaterial({color:0xfafaff,transparent:true,opacity:.22,shininess:85}));
    glass.position.y=2.4;
    group.add(glass);
    for(const y of [.47,4.41])piece(new T.TorusGeometry(y<1?1.41:1.49,.05,12,72),0xfff8de,0,y,0,1,1,1,Math.PI/2);
    for(let j=0;j<120;j++){
      const a=j*.15,r=1.52+j*.013;
      ball(cream,r*Math.sin(a),1.1+j*.027,r*Math.cos(a),.14,.14,.14);
      if(j%10===0)ball(green,3.29*Math.sin(a),1+j*.035,3*Math.cos(a),.21,.085,.53,a,0,a);
    }
  }
  for(const [shape,list] of batches){
    const mesh=new T.InstancedMesh(shape,new T.MeshStandardMaterial({roughness:.8}),list.length);
    list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)});
    mesh.castShadow=mesh.receiveShadow=true;
    group.add(mesh);
  }
  batches.clear();
}
for(let i=0;i<6;i++)makeIsland(i);
const views=[[6,8,13,0,.9,0],[1,3.7,7,0,1.2,1.65],[4,5,10,0,1,.45],[3,3.6,10,0,1.42,0],[1.7,4.6,7,0,2.25,.86],[2,4.7,9,0,2.38,0]];
const blend=t=>t*t*(3-2*t);
let width,height;
export function draw(p){
  if(width!==innerWidth||height!==innerHeight){
    width=innerWidth;height=innerHeight;
    renderer.setSize(width,height,false);
  }
  const i=Math.min(4,Math.floor(p)),f=p-i,t=blend(f),rise=Math.sin(Math.PI*t);
  const [x,y,z,ax,ay,az]=views[i].map((v,k)=>T.MathUtils.lerp(v,views[i+1][k],t));
  const mobile=width<=height, center=21*(i+t);
  camera.aspect=width/height;
  camera.fov=mobile?2*Math.atan(.395/camera.aspect)*180/Math.PI:Math.max(37,2*Math.atan(.49/camera.aspect)*180/Math.PI);
  camera.setViewOffset(width,height,mobile?0:-width*.155,mobile?height*.165:0,width,height);
  camera.position.set(center+x+rise*2,y+rise*10,z+rise*10);
  camera.lookAt(center+ax,ay,az);
  sun.position.set(center+6,11,5);
  sun.target.position.x=center;
  groups.forEach((g,n)=>g.visible=Math.abs(n-i-t)<1.05);
  renderer.render(scene,camera);
}
