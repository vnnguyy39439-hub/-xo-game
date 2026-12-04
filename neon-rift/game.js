import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const $=id=>document.getElementById(id);
const canvas=$('game-canvas');
const scene=new THREE.Scene();
scene.fog=new THREE.FogExp2(0x10051f,0.012);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,220);
camera.position.set(0,5.2,12.5);
camera.lookAt(0,1,-8);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.35;
scene.add(new THREE.HemisphereLight(0x9e8cff,0x16051f,1.5));
const keyLight=new THREE.PointLight(0xff35c9,35,70);keyLight.position.set(0,9,-18);scene.add(keyLight);
const cyanLight=new THREE.PointLight(0x1deeff,18,35);cyanLight.position.set(0,5,8);scene.add(cyanLight);

const mat=(color,emissive=color,intensity=0.4,metalness=.35,roughness=.28)=>new THREE.MeshStandardMaterial({color,emissive,emissiveIntensity:intensity,metalness,roughness});
const cyan=mat(0x28eaff,0x00cfff,1.8,.55,.22),pink=mat(0xff38b8,0xff149d,1.7,.4,.25),gold=mat(0xffd36a,0xff7b20,1.5,.35,.25),dark=mat(0x100d2b,0x210b42,.7,.8,.3),hullMat=mat(0x192b55,0x163d88,.8,.7,.24),white=mat(0xdafcff,0x8afaff,1.2,.2,.2);

const grid=new THREE.GridHelper(180,72,0xb82dff,0x5720a6);
grid.position.set(0,-.4,-55);grid.material= new THREE.LineBasicMaterial({color:0x8f25f4,transparent:true,opacity:.58});scene.add(grid);
const grid2=new THREE.GridHelper(180,36,0x26dfff,0x38116c);
grid2.position.set(0,-.42,-55);grid2.material=new THREE.LineBasicMaterial({color:0x4a22bc,transparent:true,opacity:.2});scene.add(grid2);

const sun=new THREE.Mesh(new THREE.SphereGeometry(8,48,32),new THREE.MeshBasicMaterial({color:0xffb85e}));
sun.position.set(0,13,-75);scene.add(sun);
const sunGlow=new THREE.Mesh(new THREE.SphereGeometry(8.8,32,24),new THREE.MeshBasicMaterial({color:0xff39c9,transparent:true,opacity:.12,side:THREE.BackSide}));
sunGlow.position.copy(sun.position);scene.add(sunGlow);
for(let i=0;i<9;i++){const line=new THREE.Mesh(new THREE.BoxGeometry(16,.08,.08),new THREE.MeshBasicMaterial({color:0x9b22ff}));line.position.set(0,5+i*.9,-66);scene.add(line);}

const starsGeo=new THREE.BufferGeometry(),starPos=[];
for(let i=0;i<700;i++)starPos.push((Math.random()-.5)*150,Math.random()*65-2,-Math.random()*170-5);
starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
const stars=new THREE.Points(starsGeo,new THREE.PointsMaterial({color:0xc5aaff,size:.18,transparent:true,opacity:.8}));
scene.add(stars);

function makeShip(){
 const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.ConeGeometry(.72,3.1,5),hullMat);body.rotation.x=-Math.PI/2;body.position.z=-.2;g.add(body);
 const cockpit=new THREE.Mesh(new THREE.SphereGeometry(.39,16,12),cyan);cockpit.scale.set(.72,.55,1.9);cockpit.position.set(0,.34,-.28);g.add(cockpit);
 for(const s of [-1,1]){
  const wing=new THREE.Mesh(new THREE.BoxGeometry(1.75,.12,1.55),dark);wing.position.set(s*1.05,-.02,.45);wing.rotation.z=s*.12;g.add(wing);
  const edge=new THREE.Mesh(new THREE.BoxGeometry(1.65,.07,.09),pink);edge.position.set(s*1.05,.08,.2);g.add(edge);
  const gun=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,.95,8),cyan);gun.rotation.x=Math.PI/2;gun.position.set(s*.72,.08,-1.05);g.add(gun);
  const engine=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,.65,12),gold);engine.rotation.x=Math.PI/2;engine.position.set(s*.45,0,1.12);g.add(engine);
 }
 const flame=new THREE.Mesh(new THREE.ConeGeometry(.24,1.3,12),new THREE.MeshBasicMaterial({color:0x21eaff,transparent:true,opacity:.85}));flame.rotation.x=-Math.PI/2;flame.position.set(0,0,1.8);g.add(flame);
 g.userData.flame=flame;return g;
}
const player=makeShip();player.position.set(0,.3,5);scene.add(player);

function makeEnemy(scale=1){
 const g=new THREE.Group();
 const core=new THREE.Mesh(new THREE.BoxGeometry(2.8,1.05,3.2),dark);g.add(core);
 const bridge=new THREE.Mesh(new THREE.BoxGeometry(1.4,.55,1.15),hullMat);bridge.position.set(0,.72,-.25);g.add(bridge);
 for(const s of [-1,1]){
  const wing=new THREE.Mesh(new THREE.BoxGeometry(1.7,.22,2.2),hullMat);wing.position.set(s*2,.05,.15);g.add(wing);
  const rotor=new THREE.Mesh(new THREE.TorusGeometry(.53,.12,8,20),pink);rotor.position.set(s*2.2,.1,.1);g.add(rotor);
  const barrel=new THREE.Mesh(new THREE.CylinderGeometry(.16,.23,1.25,10),gold);barrel.rotation.x=Math.PI/2;barrel.position.set(s*1.1,-.12,1.45);g.add(barrel);
 }
 const reactor=new THREE.Mesh(new THREE.SphereGeometry(.47,18,14),gold);reactor.position.set(0,.05,1.67);g.add(reactor);
 const glow=new THREE.PointLight(0xff3c9e,7,12);glow.position.set(0,1,1);g.add(glow);
 g.scale.setScalar(scale);g.userData.rotors=[];g.traverse(o=>{if(o.geometry?.type==='TorusGeometry')g.userData.rotors.push(o)});return g;
}
const mothership=makeEnemy(1.35);mothership.position.set(0,3,-22);scene.add(mothership);

const enemies=[],shots=[],enemyShots=[],particles=[];
function projectile(x,y,z,owner='player'){
 const color=owner==='player'?0x54ffff:0xff398f;
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(owner==='player'?.105:.16,10,8),new THREE.MeshBasicMaterial({color}));
 mesh.scale.set(1,1,owner==='player'?3.8:2.5);mesh.position.set(x,y,z);scene.add(mesh);
 (owner==='player'?shots:enemyShots).push({mesh,velocity:owner==='player'?-1.35:.42,life:owner==='player'?50:70});
}
function fighter(){
 const g=new THREE.Group();
 const core=new THREE.Mesh(new THREE.OctahedronGeometry(.62,0),pink);g.add(core);
 const wing=new THREE.Mesh(new THREE.BoxGeometry(2.1,.1,.48),dark);g.add(wing);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.8,.08,.08),cyan);stripe.position.y=.12;g.add(stripe);
 const light=new THREE.PointLight(0xff2c9e,3,6);g.add(light);
 return g;
}
function burst(pos,color=0x4efaff,count=18){
 for(let i=0;i<count;i++){
  const m=new THREE.Mesh(new THREE.SphereGeometry(.055+Math.random()*.08,6,6),new THREE.MeshBasicMaterial({color,transparent:true}));
  m.position.copy(pos);scene.add(m);particles.push({mesh:m,v:new THREE.Vector3((Math.random()-.5)*.42,Math.random()*.35,(Math.random()-.5)*.42),life:25+Math.random()*25});
 }
}
let state='ready',score=0,hull=100,bombs=3,wave=1,combo=1,elapsed=0,spawnTimer=0,fireTimer=0,damageFlash=0,dragging=false,lastPointer=0,targetX=0;
let audioCtx=null,best=Number(localStorage.getItem('neon-rift-best')||0);
$('best').textContent=String(best).padStart(6,'0');
function sound(freq=420,duration=.08,type='sawtooth',volume=.035){
 try{audioCtx??=new (window.AudioContext||window.webkitAudioContext)();const o=audioCtx.createOscillator(),gain=audioCtx.createGain();o.type=type;o.frequency.setValueAtTime(freq,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(60,freq*.55),audioCtx.currentTime+duration);gain.gain.setValueAtTime(volume,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+duration);o.connect(gain);gain.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+duration)}catch(e){}
}
function updateHud(){
 $('score').textContent=String(score).padStart(6,'0');$('hull-value').textContent=Math.max(0,Math.ceil(hull))+'%';$('hull-bar').style.width=Math.max(0,hull)+'%';$('bomb-count').textContent=String(bombs).padStart(2,'0');$('wave').textContent='الموجة '+String(wave).padStart(2,'0');$('combo').textContent='COMBO ×'+combo;
}
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),850)}
function reset(){
 for(const list of [enemies,shots,enemyShots,particles])for(const o of list)scene.remove(o.mesh);
 enemies.length=shots.length=enemyShots.length=particles.length=0;
 score=0;hull=100;bombs=3;wave=1;combo=1;elapsed=0;spawnTimer=1;fireTimer=0;targetX=0;player.position.set(0,.3,5);mothership.position.set(0,3,-22);updateHud();
}
function start(){reset();state='playing';$('start-screen').classList.add('hidden');$('over-screen').classList.add('hidden');$('pause-screen').classList.add('hidden');sound(520,.16,'triangle',.06)}
function pause(){if(state!=='playing')return;state='paused';$('pause-screen').classList.remove('hidden')}
function resume(){if(state!=='paused')return;state='playing';$('pause-screen').classList.add('hidden');lastPointer=performance.now()}
function gameOver(){state='over';$('final-score').textContent=String(score).padStart(6,'0');$('over-screen').classList.remove('hidden');burst(player.position,0xff3cba,45);sound(110,.5,'sawtooth',.08);if(score>best){best=score;localStorage.setItem('neon-rift-best',best);$('best').textContent=String(best).padStart(6,'0')}}
function damage(amount){hull-=amount;damageFlash=.35;combo=1;updateHud();if(hull<=0)gameOver();else sound(130,.12,'square',.045)}
function bomb(){
 if(state!=='playing'||bombs<=0)return;bombs--;sound(95,.45,'sawtooth',.08);burst(new THREE.Vector3(player.position.x,1,-7),0x9b43ff,85);
 for(const e of [...enemies]){scene.remove(e.mesh);burst(e.mesh.position,0xff4cbf,18);score+=100;e.dead=true}
 for(let i=enemies.length-1;i>=0;i--)enemies.splice(i,1);
 mothership.position.y-=.6;score+=250;updateHud();toast('PULSE DETONATED');
}
function spawnEnemy(){
 const mesh=fighter();mesh.position.set((Math.random()-.5)*10,1.4+Math.random()*2,-34-Math.random()*12);mesh.rotation.z=(Math.random()-.5)*.25;scene.add(mesh);enemies.push({mesh,hp:2,speed:.17+Math.random()*.1,phase:Math.random()*6,fire:1.5+Math.random()*2});
}
function moveX(x){targetX=THREE.MathUtils.clamp(x,-5.1,5.1)}
function pointerDown(e){if(state!=='playing')return;dragging=true;lastPointer=e.clientX;canvas.setPointerCapture?.(e.pointerId)}
function pointerMove(e){if(!dragging||state!=='playing')return;const dx=(e.clientX-lastPointer)/innerWidth*12;moveX(targetX+dx);lastPointer=e.clientX}
function pointerUp(){dragging=false}
canvas.addEventListener('pointerdown',pointerDown);canvas.addEventListener('pointermove',pointerMove);canvas.addEventListener('pointerup',pointerUp);canvas.addEventListener('pointercancel',pointerUp);
function holdButton(id,dir){const el=$(id);let active=false;el.addEventListener('pointerdown',e=>{e.preventDefault();active=true;el.setPointerCapture(e.pointerId)});el.addEventListener('pointerup',()=>active=false);el.addEventListener('pointercancel',()=>active=false);el.addEventListener('lostpointercapture',()=>active=false);return ()=>active?dir:0}
const leftHeld=holdButton('left-btn',-1),rightHeld=holdButton('right-btn',1);
$('start-btn').onclick=start;$('again-btn').onclick=start;$('pause-btn').onclick=pause;$('resume-btn').onclick=resume;$('pause-restart').onclick=start;$('bomb-btn').onclick=bomb;
let clock=new THREE.Clock();
function tick(){
 requestAnimationFrame(tick);const dt=Math.min(clock.getDelta(),.04),t=clock.elapsedTime;
 if(state==='playing'){
  elapsed+=dt;spawnTimer-=dt;fireTimer-=dt;targetX=THREE.MathUtils.clamp(targetX+(leftHeld()+rightHeld())*dt*9,-5.1,5.1);
  player.position.x=THREE.MathUtils.damp(player.position.x,targetX,8,dt);player.rotation.z=THREE.MathUtils.damp(player.rotation.z,-(targetX-player.position.x)*.08,6,dt);player.rotation.x=Math.sin(t*8)*.025;
  player.userData.flame.scale.y=.75+Math.random()*.65;
  grid.position.z+=dt*12;if(grid.position.z>0)grid.position.z=-55;
  grid2.position.z=grid.position.z;
  stars.position.z+=dt*3;if(stars.position.z>15)stars.position.z=0;
  mothership.position.x=Math.sin(t*.45)*2.4;mothership.position.y=3+Math.sin(t*1.3)*.4;mothership.rotation.z=Math.sin(t*.55)*.08;mothership.userData.rotors.forEach(r=>r.rotation.z+=dt*2);
  if(fireTimer<=0){projectile(player.position.x-.55,.3,3.5);projectile(player.position.x+.55,.3,3.5);fireTimer=.19;sound(680,.045,'square',.012)}
  if(spawnTimer<=0){spawnEnemy();spawnTimer=Math.max(.55,1.65-wave*.07);if(elapsed>25&&Math.floor(elapsed)%25===0){wave++;updateHud();toast('WAVE '+wave)}}
  for(let i=shots.length-1;i>=0;i--){const s=shots[i];s.mesh.position.z+=s.velocity*dt*22;s.life--;if(s.life<=0||s.mesh.position.z< -45){scene.remove(s.mesh);shots.splice(i,1)}}
  for(let i=enemies.length-1;i>=0;i--){
   const e=enemies[i];e.phase+=dt;e.mesh.position.z+=e.speed*dt*15;e.mesh.position.x+=Math.sin(e.phase*1.6)*dt*1.5;e.mesh.rotation.z=Math.sin(e.phase)*.16;
   if(Math.random()<dt*.28)projectile(e.mesh.position.x,1.3,e.mesh.position.z+1.1,'enemy');
   let removed=false;
   for(let j=shots.length-1;j>=0;j--){const s=shots[j];if(Math.abs(s.mesh.position.x-e.mesh.position.x)<1&&Math.abs(s.mesh.position.z-e.mesh.position.z)<1.5){scene.remove(s.mesh);shots.splice(j,1);e.hp--;burst(s.mesh.position,0x4efaff,5);if(e.hp<=0){scene.remove(e.mesh);burst(e.mesh.position,0xff38ba,22);enemies.splice(i,1);score+=100*combo;combo=Math.min(8,combo+1);updateHud();removed=true;sound(240,.1,'triangle',.035)}break}}
   if(removed)continue;
   if(e.mesh.position.z>4){scene.remove(e.mesh);enemies.splice(i,1);damage(9);continue}
  }
  for(let i=enemyShots.length-1;i>=0;i--){const s=enemyShots[i];s.mesh.position.z+=s.velocity*dt*24;s.life--;if(Math.abs(s.mesh.position.x-player.position.x)<.75&&Math.abs(s.mesh.position.z-player.position.z)<.9){scene.remove(s.mesh);enemyShots.splice(i,1);damage(6);burst(player.position,0xff489c,8);continue}if(s.life<=0||s.mesh.position.z>10){scene.remove(s.mesh);enemyShots.splice(i,1)}}
  for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.mesh.position.addScaledVector(p.v,dt*20);p.mesh.scale.multiplyScalar(.97);p.life--;if(p.life<=0){scene.remove(p.mesh);particles.splice(i,1)}}
  $('speed').textContent=String(Math.round(240+Math.sin(t*3)*22));
  if(damageFlash>0){damageFlash-=dt;canvas.style.filter='brightness(1.7) saturate(1.5)';}else canvas.style.filter='';
 }
 renderer.render(scene,camera);
}
tick();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
updateHud();