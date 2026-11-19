import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';

const canvas=document.querySelector('#game');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x9fc4d5); scene.fog=new THREE.Fog(0x9fc4d5,95,360);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,650);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05;
const hemi=new THREE.HemisphereLight(0xd8edff,0x65715b,2.0);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffe2b4,3.0);sun.position.set(-90,130,65);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-150;sun.shadow.camera.right=150;sun.shadow.camera.top=150;sun.shadow.camera.bottom=-150;scene.add(sun);
const mat=(color,roughness=.8,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
const grass=mat(0x71866d),road=mat(0x30383d),sidewalk=mat(0xb8b8a9),line=mat(0xe8dfc4),glass=new THREE.MeshStandardMaterial({color:0x263e4b,roughness:.22,metalness:.55}),trunk=mat(0x72543a),leaf=mat(0x315b46);
function box(w,h,d,m,x,y,z,parent=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
// Ground and a compact, explorable 7 x 7 city grid.
box(520,1,520,grass,0,-.65,0);
const city= new THREE.Group();scene.add(city);
const roadWidth=18, block=48, step=roadWidth+block, extent=step*3+block;
// Streets and intersections.
for(let i=-3;i<=3;i++){
 const p=i*step;
 box(roadWidth,.12,520,road,p,-.02,0); box(520,.12,roadWidth,road,0,-.015,p);
 box(1.1,.025,520,line,p,-.0,0); box(520,.025,1.1,line,0,.0,p);
 for(let k=-9;k<=9;k++){const q=k*14;box(1.0,.03,5.5,line,p,-.0,q);box(5.5,.03,1.0,line,q,-.0,p)}
}
// Buildings with varied silhouettes, rooftop details, windows and ground-floor facades.
const buildingMats=[0x9caaa8,0xb8aa91,0x6f858a,0xd0c4ae,0x78858a,0x9b9a91,0x526b76].map(c=>mat(c,.86));
const windowMat=new THREE.MeshStandardMaterial({color:0x8eb6c3,roughness:.25,metalness:.35,emissive:0x10232a});
for(let gx=-3;gx<=3;gx++)for(let gz=-3;gz<=3;gz++){
 const cx=gx*step,cz=gz*step;
 // park/plaza at the centre, commercial blocks elsewhere
 if(gx===0&&gz===0){box(44,.25,44,mat(0x6e9270),cx,.08,cz);continue;}
 const count=1+((Math.abs(gx*7+gz*11)+2)%3);
 for(let n=0;n<count;n++){
  const ox=(n%2?12:-12)+(count===3&&n===2?0:0),oz=(n===2?12:(n===1?-11:0));
  const w= count===1?31: count===2?20:17, d=count===1?31: count===2?22:17;
  const h=12+((Math.abs(gx*13+gz*17+n*19))%7)*5+(Math.abs(gx)+Math.abs(gz)>3?12:0);
  const bm=buildingMats[Math.abs(gx*5+gz*3+n)%buildingMats.length];
  box(w,h,d,bm,cx+ox,h/2,cz+oz,city);
  box(w+.5,.5,d+.5,mat(0x394950),cx+ox,h+.25,cz+oz,city);
  // Repeated window bands on visible faces.
  for(let yy=3;yy<h-1;yy+=3.1){
   for(let xx=-w/2+2;xx<w/2-1;xx+=3.8){box(1.9,1.35,.08,windowMat,cx+ox+xx,yy,cz+oz+d/2+.045,city);box(.08,1.35,1.9,windowMat,cx+ox+w/2+.045,yy,cz+oz+xx,city)}
  }
  // Ground floor shopfronts are blank, with no alcohol branding.
  box(w*.72,2.6,.12,glass,cx+ox,h>20?1.65:1.4,cz+oz+d/2+.09,city);
  if(h>32){box(3,.4,3,mat(0x46535a),cx+ox+4,h+.7,cz+oz,city);}
 }
 // Sidewalks and palms near block corners.
 for(const [dx,dz] of [[-20,-20],[20,-20],[-20,20],[20,20]]){
  const px=cx+dx,pz=cz+dz;
  const t=new THREE.Group();t.position.set(px,0,pz);scene.add(t);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.25,.38,5,7),trunk);stem.position.y=2.5;stem.castShadow=true;t.add(stem);
  for(let a=0;a<7;a++){const ang=a*Math.PI*2/7;const fr=new THREE.Mesh(new THREE.ConeGeometry(.65,5,5),leaf);fr.position.set(Math.cos(ang)*1.5,5,Math.sin(ang)*1.5);fr.rotation.z=-Math.cos(ang)*.65;fr.rotation.x=Math.sin(ang)*.65;fr.castShadow=true;t.add(fr)}
 }
}
// Central plaza fountain and benches.
const fountain= new THREE.Mesh(new THREE.CylinderGeometry(5,5.5,.8,32),mat(0x8a999b));fountain.position.set(0,.55,0);fountain.castShadow=true;scene.add(fountain);
const water=new THREE.Mesh(new THREE.CylinderGeometry(4.5,4.5,.12,32),new THREE.MeshStandardMaterial({color:0x4f9eb1,metalness:.45,roughness:.18}));water.position.set(0,1.02,0);scene.add(water);
// Player avatar: stylized male pedestrian built from meshes (placeholder art for first milestone).
const player=new THREE.Group();scene.add(player);
const skin=mat(0xb98261),shirt=mat(0x263b4d),pants=mat(0x252b31),shoe=mat(0x111719),hair=mat(0x29221e);
const torso=box(1.0,1.35,.52,shirt,0,1.75,0,player);torso.castShadow=true;
const head=new THREE.Mesh(new THREE.SphereGeometry(.34,16,12),skin);head.position.set(0,2.68,0);head.castShadow=true;player.add(head);
const haircap=new THREE.Mesh(new THREE.SphereGeometry(.35,16,8,0,Math.PI*2,0,Math.PI/2),hair);haircap.position.set(0,2.77,0);player.add(haircap);
const legs=[];for(const x of [-.25,.25]){const leg=box(.34,.9,.38,pants,x,.62,0,player);legs.push(leg);box(.36,.18,.58,shoe,x,.12,.07,player)}
for(const x of [-.66,.66]){const arm=box(.28,1.0,.32,shirt,x,1.82,0,player);arm.rotation.z=x<0?-.08:.08}
player.position.set(2.5,0,12);
// A detailed-enough starter sports coupe.
function makeCar(){const g=new THREE.Group();const body=mat(0x9c3030,.35,.55),dark=mat(0x141a1e,.3,.25),rim=mat(0x9ba5a9,.22,.8),lamp= new THREE.MeshStandardMaterial({color:0xfff0c7,emissive:0xffd88a,emissiveIntensity:1.2});
 box(2.15,.62,4.3,body,0,.78,0,g);const cabin=box(1.72,.72,2.2,glass,0,1.42,-.25,g);cabin.scale.z=1;
 box(1.9,.12,1.5,body,0,1.82,-.25,g);box(.55,.16,.08,lamp,-.68,.82,2.17,g);box(.55,.16,.08,lamp,.68,.82,2.17,g);
 const wheels=[];for(const x of [-1.08,1.08])for(const z of [-1.35,1.35]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.25,20),dark);wh.rotation.z=Math.PI/2;wh.position.set(x,.43,z);wh.castShadow=true;g.add(wh);const hub=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.27,16),rim);hub.rotation.z=Math.PI/2;hub.position.copy(wh.position);g.add(hub);wheels.push(wh)}g.userData.wheels=wheels;return g}
const car=makeCar();car.position.set(7,0,12);scene.add(car);
// Street parked vehicles for scale and atmosphere.
for(let i=0;i<9;i++){const parked=makeCar();parked.scale.setScalar(.78);parked.position.set((i%2?1:-1)*10,0,-60+i*17);parked.rotation.y=i%2?Math.PI:0;scene.add(parked)}
// Camera, movement, vehicle handling.
const keys={};let inCar=false,carSpeed=0,heading=0,camYaw=0,camPitch=.18,day=0,toastTimer;
const clockEl=document.querySelector('#clock'),modeEl=document.querySelector('#mode'),speedEl=document.querySelector('#speed');
function toast(s){const el=document.querySelector('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1900)}
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();if(e.key.toLowerCase()==='e')toggleCar()});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
function toggleCar(){if(!inCar){if(player.position.distanceTo(car.position)<4.5){inCar=true;player.visible=false;toast('Entered vehicle');}else toast('Move closer to the red car');}else{inCar=false;player.visible=true;player.position.copy(car.position).add(new THREE.Vector3(2.2,0,0));toast('Exited vehicle');}}
document.querySelector('#mobileEnter').addEventListener('click',toggleCar);
let dragging=false,lastX=0,lastY=0;canvas.addEventListener('click',()=>{if(innerWidth>700)canvas.requestPointerLock?.()});document.addEventListener('pointerlockchange',()=>{dragging=document.pointerLockElement===canvas});document.addEventListener('mousemove',e=>{if(dragging){camYaw-=e.movementX*.0025;camPitch=THREE.MathUtils.clamp(camPitch+e.movementY*.0018,-.1,.65)}});
canvas.addEventListener('touchstart',e=>{if(e.touches.length){lastX=e.touches[0].clientX;lastY=e.touches[0].clientY}},{passive:true});canvas.addEventListener('touchmove',e=>{if(e.touches.length){const t=e.touches[0];camYaw-=(t.clientX-lastX)*.006;camPitch=THREE.MathUtils.clamp(camPitch+(t.clientY-lastY)*.003,-.1,.65);lastX=t.clientX;lastY=t.clientY}},{passive:true});
document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys[k]=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>keys[k]=false))});
document.querySelector('#dayButton').addEventListener('click',()=>{day=(day+1)%3;const settings=[{bg:0x9fc4d5,fog:0x9fc4d5,intensity:3.0,time:'08:00'},{bg:0xf0a66f,fog:0xd99a79,intensity:1.8,time:'18:30'},{bg:0x101a2b,fog:0x17263c,intensity:.55,time:'23:00'}][day];scene.background.setHex(settings.bg);scene.fog.color.setHex(settings.fog);sun.intensity=settings.intensity;hemi.intensity=day===2?.45:2;clockEl.textContent=settings.time;toast(['Morning','Sunset','Night'][day]+' lighting')});
const forward=new THREE.Vector3(),right=new THREE.Vector3();const target=new THREE.Vector3();
function update(dt){
 const move=new THREE.Vector3((keys.d?1:0)-(keys.a?1:0),0,(keys.s?1:0)-(keys.w?1:0));
 if(inCar){const accel=(keys.w?1:0)-(keys.s?1:0);carSpeed+=accel*22*dt;carSpeed*=Math.pow(.985,dt*60);carSpeed=THREE.MathUtils.clamp(carSpeed,-12,42);if(keys[' '])carSpeed*=Math.pow(.88,dt*60);if(Math.abs(carSpeed)>.2){car.rotation.y+=((keys.a?1:0)-(keys.d?1:0))*dt*(carSpeed>=0?1:-1)*1.35;const dir=new THREE.Vector3(Math.sin(car.rotation.y),0,Math.cos(car.rotation.y));car.position.addScaledVector(dir,carSpeed*dt)}car.userData.wheels.forEach(w=>w.rotation.x+=carSpeed*dt*2.2);modeEl.textContent='IN VEHICLE';speedEl.textContent=Math.round(Math.abs(carSpeed)*3.6)+' KM/H';
 }else{move.applyAxisAngle(new THREE.Vector3(0,1,0),camYaw);if(move.lengthSq()>0){move.normalize();const velocity=keys.shift?8.5:5.2;player.position.addScaledVector(move,velocity*dt);player.rotation.y=Math.atan2(move.x,move.z);legs.forEach((l,i)=>l.rotation.x=Math.sin(performance.now()*.012+i*Math.PI)*.5)}modeEl.textContent='ON FOOT';speedEl.textContent='0 KM/H';}
 const focus=inCar?car.position:player.position;const distance=inCar?10:7.2;const height=inCar?4.4:3.2;const offset=new THREE.Vector3(Math.sin(camYaw)*distance, height+camPitch*4,Math.cos(camYaw)*distance);camera.position.lerp(target.copy(focus).add(offset),1-Math.pow(.001,dt));camera.lookAt(focus.x,focus.y+(inCar?1.0:1.7),focus.z);
 // Keep the player/car within the explorable city limits.
 const actor=inCar?car:player;actor.position.x=THREE.MathUtils.clamp(actor.position.x,-205,205);actor.position.z=THREE.MathUtils.clamp(actor.position.z,-205,205);
}
let last=performance.now();function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;update(dt);renderer.render(scene,camera)}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
requestAnimationFrame(animate);setTimeout(()=>{const l=document.querySelector('#loading');l.style.opacity=0;setTimeout(()=>l.remove(),650);toast('Welcome to the city — find the red car')},900);
