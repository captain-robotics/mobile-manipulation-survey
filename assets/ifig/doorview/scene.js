import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { KIN } from '../../js/hero/coord.js';
import { buildMorphi } from '../../js/hero/robot.js';
import { baseAt, spindle, width } from './pose.js';

const vec = (x,y,z) => new THREE.Vector3(x,y,z);

function softShadow() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'rgba(0,0,0,.45)');
  g.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0,0,128,128);
  return new THREE.CanvasTexture(c);
}

function buildRoom(scene, css) {
  const material = (token,roughness=.8,metalness=0) =>
    new THREE.MeshStandardMaterial({color:css('--'+token),roughness,metalness});
  const wall = material('scene-wall'), trim = material('scene-trim'), paint = material('scene-shell');
  const oak = material('sim-door-fill'), bevel = material('scene-oak'), edge = material('sim-door-stroke');
  const bronze = material('robot-joint',.4,.42), collar = material('robot-alloy',.3,.6);
  const pull = material('accent',.4,.17);
  const block = new THREE.BoxGeometry();
  const cylinder = new THREE.CylinderGeometry(1,1,1,24);
  function piece(parent,mat,x,y,z,w,h,d,geo=block) {
    const mesh = new THREE.Mesh(geo,mat);
    mesh.position.set(x,y,z);
    mesh.scale.set(w,h,d);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  // Shallow cutaway, with a quiet threshold behind the hinge.
  piece(scene,material('scene-floor'),.24,-.044,.49,8,.088,7);
  for (let i=-6;i<=7;i++) {
    piece(scene,trim,i*.35,.0003,.55,.002,.001,3.8).castShadow = false;
  }
  piece(scene,wall,.38,.9,-.82,8,4,.09);
  const height = 1.68;
  const door = new THREE.Group();
  scene.add(door);
  for (const side of [-1,1]) {
    const x = side < 0 ? -.01 : width+.01;
    piece(scene,wall,x + side*2,.88,-.062,4,3.2,.1);
    piece(scene,trim,x + side*2,.04,-.002,4,.08,.026);
    piece(scene,paint,x + side*.028,height/2,0,.056,height+.11,.07);
  }
  piece(scene,paint,width/2,height+.035,0,width+.132,.072,.07);
  piece(scene,wall,width/2,height+.46,-.062,width+.06,.78,.10);
  piece(scene,trim,width/2,.003,-.048,width,.006,.10);
  // The door's pivot and the handle axis coincide with the SVG coordinates.
  piece(door,bevel,width/2,height/2+.006,0,width-.008,height-.024,.038);
  piece(door,edge,width-.006,height/2+.006,0,.006,height-.024,.04);
  for (const y of [.44,1.24]) {
    piece(door,edge,width/2,y,.019,width-.158,.694,.003);
    piece(door,oak,width/2,y,.021,width-.171,.676,.006);
    piece(door,bevel,width/2,y,.024,width-.213,.633,.003);
    piece(door,oak,width/2,y,.026,width-.224,.622,.003);
  }
  for (const y of [.19,.84,1.48]) {
    piece(door,bronze,.017,y,.023,.052,.105,.007);
    piece(door,bronze,0,y,.028,.014,.126,.014,cylinder);
    piece(door,collar,0,y,.028,.015,.018,.015,cylinder);
  }
  const {x,y,z} = spindle;
  for (const offset of [-.113,.113]) {
    piece(door,bronze,x,y+offset,.021,.027,.012,.027,cylinder).rotation.x = Math.PI/2;
    piece(door,collar,x,y+offset,.033,.011,.026,.011,cylinder).rotation.x = Math.PI/2;
  }
  piece(door,pull,x,y,z,.018,.27,.018,cylinder);

  // Lay dashes along the actual cubic, revealing them as the base passes.
  const trail = new THREE.Group();
  const green = new THREE.MeshBasicMaterial({color:css('--controlling')});
  // Use the samples themselves as the path so its curvature also agrees at mid-pull.
  const trace = [];
  for (let i = 0; i <= 84; i++) {
    const {x,z} = baseAt('wider',i);
    trace.push(vec(x,.005,z));
  }
  const path = new THREE.CatmullRomCurve3(trace);
  for (let i = 0; i < 18; i++) {
    const a = path.getPointAt(i/18), b = path.getPointAt((i+.56)/18);
    const m = piece(trail,green,a.x,.005,a.z,.017,.003,a.distanceTo(b));
    m.lookAt(b);
    m.position.lerp(b,.5);
    m.castShadow = false;
    m.userData.along = path.getUtoTmapping((i+.56)/18)*84;
  }
  scene.add(trail);
  const ghost = new THREE.Group();
  const chalk = new THREE.MeshBasicMaterial({color:css('--faint')});
  for (const sign of [-1,1]) {
    for (let i=-2; i<=2; i++) {
      piece(ghost,chalk,i*.054,.004,sign*.122,.028,.004,.009).castShadow = false;
      piece(ghost,chalk,sign*.154,.004,i*.044,.009,.004,.024).castShadow = false;
    }
  }
  scene.add(ghost);
  return {door,trail,ghost};
}

export function createScene(canvas, css) {
  const context = canvas.getContext('webgl2',{antialias:true,alpha:true});
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({canvas,context,antialias:true,alpha:true});
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room,.04);
  scene.environment = env.texture;
  scene.environmentIntensity = .39;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(css('--scene-light-sky'),css('--scene-light-ground'),.78));
  function light(token, intensity, x, y, z) {
    const lamp = new THREE.DirectionalLight(css('--scene-light-'+token),intensity);
    lamp.position.set(x,y,z);
    scene.add(lamp);
    return lamp;
  }
  const key = light('key',1.6,-2.8,4,2.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{near:1,far:10,left:-1.8,right:1.95,top:2.1,bottom:-1.6});
  key.shadow.camera.updateProjectionMatrix();
  Object.assign(key.shadow,{bias:-.0004,normalBias:.003,radius:3.5});
  light('fill',.85,4,3,2.8);
  light('rim',.42,-1.8,3.6,4);

  const texture = softShadow();
  const robot = buildMorphi({
    deckY:KIN.base.deck, wheelRadius:KIN.base.wheelR, maxGap:KIN.maxGap,
    torsoLen:KIN.torso, shoulderHalfWidth:KIN.shoulderW, handLen:KIN.L3,
  },css,texture);
  // The plan's 28 px base radius is smaller than the floor-pick robot's
  // footprint. Keep the real shoulder, link and tool lengths for IK.
  robot.root.getObjectByName('Running gear').scale.set(.57,1,.57);
  scene.add(robot.root);
  const {door,trail,ghost} = buildRoom(scene,css);
  const camera = new THREE.PerspectiveCamera(34,1,.05,12);
  const FOCUS = vec(.125,.695,.475), VIEW_DIR = vec(-1.85,1.42,2.7).normalize();
  function resize(w,h) {
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(w,h,false);
    camera.aspect = w/h;
    // One fixed viewpoint for all three stances, framed to hold the whole
    // step-back. It depends on the panel size only, never on mode or angle.
    camera.position.copy(FOCUS).addScaledVector(VIEW_DIR,Math.max(4.35,4.75/camera.aspect));
    camera.lookAt(FOCUS);
    camera.updateProjectionMatrix();
  }
  function draw(p, mode) {
    const {a, handle, angle, state} = p;
    door.rotation.y = -a;
    robot.root.scale.z = mode === 'planned' ? -robot.root.scale.x : robot.root.scale.x;
    robot.applyState(state,camera.position);
    trail.visible = mode === 'wider';
    if (trail.visible) {
      for (const dash of trail.children) dash.visible = dash.userData.along <= angle;
    }
    ghost.visible = mode === 'planned' || (trail.visible && angle > 5);
    if (ghost.visible) {
      const old = baseAt(mode === 'planned' ? 'poor' : 'planned',0);
      ghost.position.set(old.x,0,old.z);
      ghost.rotation.y = -old.yaw;
    }
    renderer.render(scene,camera);
    return vec(handle.x,handle.y,handle.z).project(camera);
  }
  function destroy() {
    const resources = new Set([texture,env,key.shadow]);
    scene.traverse(node => {
      if (node.geometry) resources.add(node.geometry);
      if (node.material) resources.add(node.material);
    });
    for (const item of resources) item.dispose();
    renderer.dispose();
  }
  return {resize,draw,destroy};
}
