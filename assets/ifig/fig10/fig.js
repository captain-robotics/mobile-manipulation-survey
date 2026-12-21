import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildMorphi } from '../../js/hero/robot.js';
import { KIN, WORLD, createCoordinator, forwardKinematics } from '../../js/hero/coord.js';

const copy = {
  en: {
    group: 'Reference frame', task: 'Task characteristics', advantage: 'Frame advantages',
    play: 'Play', pause: 'Pause', goal: 'Goal', hinge: 'Hinge',
    rows: [
      ['World', 'Global motion', 'Global spatial consistency'],
      ['Base', 'Base–arm coupling', 'Base–arm motion decomposition'],
      ['TCP', 'End-effector contact', 'End-effector action alignment'],
      ['Object', 'Object motion constraints', 'Object-centric actions'],
      ['Camera', 'Visually guided reaching', 'Ego-view action alignment'],
    ],
  },
  zh: {
    group: '参考系', task: '任务特征', advantage: '参考系优势',
    play: '播放', pause: '暂停', goal: '目标', hinge: '铰链',
    rows: [
      ['世界系', '全局运动', '全局空间一致性'],
      ['底盘系', '底盘与机械臂耦合', '底盘与机械臂运动分解'],
      ['TCP 系', '末端执行器接触', '末端执行器动作对齐'],
      ['物体系', '物体运动约束', '以物体为中心的动作'],
      ['相机系', '视觉引导下的伸手动作', '第一视角动作对齐'],
    ],
  },
};

// scene.js normalizeKin for the site's actual KIN schema.
const kin = {
  baseLength: KIN.base.len, baseWidth: KIN.base.wid, baseHeight: KIN.base.h,
  deckY: KIN.base.deck, baseRadius: KIN.base.r, track: KIN.base.track,
  maxGap: KIN.maxGap, wheelRadius: KIN.base.wheelR, waistFwd: KIN.waist.fwd,
  torsoLen: KIN.torso, shoulderHalfWidth: KIN.shoulderW, neckLen: KIN.neck,
  headRadius: KIN.headR, handLen: KIN.L3, tray: KIN.tray,
};

const vec = (x,y,z) => new THREE.Vector3(x,y,z);
const up = vec(0,1,0), forward = vec(1,0,0), right = vec(0,0,1);
const { lerp, clamp } = THREE.MathUtils;
const smooth = t => (t = clamp(t,0,1), t*t*t*(10+t*(-15+6*t)));
const around = (v, angle) => v.clone().applyAxisAngle(up,angle);
const world = vec(-.91,0,.64);
const top = .71;
const cup = WORLD.kinds.cup;
const goal = vec(.24,top + cup.h * .6,-.01);
const hinge = vec(.94,.415,.125);
const handle = angle => around(vec(-.712,0,.094),angle).add(hinge);
const swing = .62;
const grip = 2 * cup.r / kin.maxGap;

// Sample a complete rolling / turning approach, with the actual differential
// wheel angles from coord.js. Change the world origin so it ends at the counter.
// Only this part of the motion uses the floor-pick plan. The work surface and
// hinge need their own Cartesian targets, passed through the same arm solver.
function approach() {
  const co = createCoordinator({ seed: 42 });
  co.drop({ x: .22, z: .66, kind: 'cup' });
  const samples = [];
  for (let i=0; i<600; i++) {
    const { phase, base } = co.update(1/60);
    if (phase === 'reach') break;
    if (phase === 'approach') samples.push(base);
  }
  const end = { ...samples.at(-1) };
  const keys = ['x','z','yaw','wheelAngleL','wheelAngleR','suspension'];
  for (const s of samples) {
    const p = around(vec(s.x-end.x,0,s.z-end.z),end.yaw);
    s.x = p.x - .36;
    // Mirror the path about the approach line so the working arm is visible.
    s.z = -p.z - .18;
    s.yaw = end.yaw - s.yaw;
    [s.wheelAngleL,s.wheelAngleR] = [s.wheelAngleR,s.wheelAngleL];
  }
  return t => {
    const at = clamp(t,0,1)*(samples.length-1);
    const a = samples[Math.floor(at)], b = samples[Math.ceil(at)];
    const base = {};
    for (const key of keys) base[key] = lerp(a[key],b[key],at%1);
    return base;
  };
}

function motion(drive, frame, time) {
  const u = smooth(time);
  const base = drive(frame < 2 ? time : 1);
  let angle = 0, pitch = .1, waistY = .62, open = 1, swivel = .08;
  let tool, axis = forward, mug = goal;
  if (frame === 0) {
    // World-fixed endpoint with an elevated transport phase.
    tool = vec(lerp(-.557,goal.x,u),goal.y+.15*4*u*(1-u)+.045*(1-u),lerp(-.055,goal.z,u));
    mug = tool;
    open = grip;
  } else if (frame === 1) {
    // Keep translation, orientation and jaw gap fixed in the chassis frame.
    tool = around(vec(.46,.81,.19),-base.yaw).add(vec(base.x,0,base.z));
    axis = around(forward,-base.yaw);
    mug = tool;
    open = grip;
  } else if (frame === 3) {
    angle = swing * u;
    base.x = -.225;
    base.z = .225;
    waistY = .468;
    pitch = .34;
    swivel = .24;
    tool = handle(angle);
    axis = around(forward,angle);
    open = .032 / kin.maxGap;
  } else {
    tool = goal.clone().addScaledVector(axis,-.275*(1-smooth(time/.8)));
    open = lerp(1,grip,smooth((time-.8)/.2));
  }
  const focus = frame === 4 ? goal.clone().add(vec(-.082,-.028,.02))
    : tool.clone().add(vec(.09,.11,.1));
  const mugYaw = .86 - (frame===1 ? base.yaw : 0);
  return {base, waistY, pitch, swivel, tool, axis, open, mug, mugYaw, angle, focus, frame};
}

function blend(a,b,t) {
  if (t === 1 || !a) return b;
  const base = {};
  for (const k in b.base) base[k] = lerp(a.base[k], b.base[k], t);
  const q = {base,frame:b.frame};
  for (const k of ['waistY','pitch','swivel','open','angle','mugYaw']) q[k] = lerp(a[k],b[k],t);
  for (const k of ['tool','axis','mug','focus']) q[k] = a[k].clone().lerp(b[k],t);
  q.axis.normalize();
  if (a.frame===3 && b.frame===3) {
    // Replaying the pull closes the door along the very same arc.
    q.tool = handle(q.angle);
    q.axis = around(forward,q.angle);
  } else if (a.frame===3 || b.frame===3) {
    // Go around the lip of the counter when changing work surfaces.
    const clear = 4*t*(1-t);
    q.tool.x -= .30*clear;
    q.tool.z += .115*clear;
    q.open = lerp(q.open,1,clear);
  }
  return q;
}

function pose(q, time) {
  const fk = forwardKinematics({ ...q.base, waistY:q.waistY, pitch:q.pitch,
    swivel:q.swivel, toolR:q.tool, handDirR:q.axis });
  const center = vec().copy(fk.headC);
  const jaw = vec().crossVectors(up,q.axis).normalize();
  const optical = q.focus.clone().sub(center).normalize();
  const horizontal = vec().crossVectors(optical,fk.tUp).normalize();
  const vertical = vec().crossVectors(horizontal,optical).normalize();
  const lens = center.clone().addScaledVector(optical,.095).addScaledVector(vertical,.073);
  const state = {
    base: q.base, seg:fk.seg, phase:'idle', t:time,
    torsoBasis:{ fwd:fk.tFwd, up:fk.tUp, right:fk.r },
    head:{ pos:fk.headC, look:q.focus }, gripper:{ open:q.open, axis:jaw },
  };
  // Coordinates in three.js are Y-up. The floor and hinge frames use Z-up.
  // The actual Bento palm uses +z along the tool and +x across its jaws.
  const frames = [
    [world,forward,right.clone().negate(),up],
    [vec(q.base.x,kin.deckY,q.base.z),vec().copy(fk.f),vec().copy(fk.r).negate(),up],
    [vec().copy(fk.toolR),jaw,up,q.axis],
    [hinge,forward,right.clone().negate(),up],
    [lens,horizontal,vertical.clone().negate(),optical],
  ];
  return {state,frames};
}

function shadowTexture(css) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64,64,5,64,64,63);
  const color = new THREE.Color(css('--scene-shadow-ink')).getStyle();
  for (const [x,opacity] of [[0,.32],[.48,.14],[1,0]]) {
    grad.addColorStop(x,color.replace('rgb(','rgba(').replace(')',','+opacity+')'));
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,128,128);
  return new THREE.CanvasTexture(c);
}

// A small cutaway of the room. Radiused edges catch the key light at close
// range. The handle, its standoffs and the panel all share one hinge pivot.
function furniture(scene, css, texture) {
  const material = (key, roughness=.65, metalness=0) =>
    new THREE.MeshStandardMaterial({color:css('--'+key), roughness, metalness});
  const oak = material('scene-oak'), edge = material('scene-oak-dark');
  const light = material('scene-oak-light'), enamel = material('robot-liner');
  const trim = material('robot-sage-soft'), metal = material('robot-joint',.38,.32);
  const dark = material('robot-rubber'), ivory = material('scene-floor');
  const stone = material('scene-floor-side'), terra = material('trace-hand',.3);
  const plate = material('robot-shell',.28);
  function mesh(parent,geometry,mat,x,y,z,cast=true) {
    const m = new THREE.Mesh(geometry,mat);
    m.position.set(x,y,z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function block(parent,mat,x,y,z,w,h,d,r=.006) {
    // Bevelled box using a rounded footprint.
    const a = w/2-r, b = d/2-r;
    const shape = new THREE.Shape();
    shape.moveTo(-a+r,-b);
    shape.lineTo(a-r,-b); shape.quadraticCurveTo(a,-b,a,-b+r);
    shape.lineTo(a,b-r); shape.quadraticCurveTo(a,b,a-r,b);
    shape.lineTo(-a+r,b); shape.quadraticCurveTo(-a,b,-a,b-r);
    shape.lineTo(-a,-b+r); shape.quadraticCurveTo(-a,-b,-a+r,-b);
    const geometry = new THREE.ExtrudeGeometry(shape,{depth:h-2*r,bevelThickness:r,
      bevelSize:r,bevelSegments:3,curveSegments:4});
    geometry.translate(0,0,r-h/2);
    geometry.rotateX(-Math.PI/2);
    return mesh(parent,geometry,mat,x,y,z);
  }
  function rod(parent,mat,x,y,z,r,h) {
    return mesh(parent,new THREE.CylinderGeometry(r,r,h,24),mat,x,y,z);
  }
  function shade(parent,x,y,z,w,d,opacity) {
    const mat = new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,opacity});
    const m = mesh(parent,new THREE.PlaneGeometry(w,d),mat,x,y,z,false);
    m.rotation.x = -Math.PI/2;
  }
  block(scene,stone,0,-.058,0,2.64,.082,1.71,.019);
  block(scene,ivory,0,-.014,0,2.64,.028,1.71,.012);
  const joints = [];
  for (let i=-2; i<=2; i++) joints.push(i*.44,.001,-.84, i*.44,.001,.84);
  for (let i=-1; i<=1; i++) joints.push(-1.31,.001,i*.43, 1.31,.001,i*.43);
  const grid = new THREE.BufferGeometry();
  grid.setAttribute('position',new THREE.Float32BufferAttribute(joints,3));
  scene.add(new THREE.LineSegments(grid,new THREE.LineBasicMaterial({color:css('--grid'),transparent:true,opacity:.65})));

  shade(scene,.54,.003,-.14,1.51,1.01,.85);
  block(scene,edge,.54,.043,-.15,.74,.086,.415);
  block(scene,oak,.54,.096,-.15,.84,.043,.52);
  for (const x of [.139,.941]) block(scene,light,x,.39,-.15,.038,.56,.52);
  block(scene,edge,.54,.385,-.39,.77,.55,.026);
  block(scene,light,.54,.335,-.16,.77,.028,.45);
  block(scene,oak,.54,.667,-.15,.85,.034,.53);
  block(scene,light,.54,.691,-.15,.89,.038,.56,.01);

  const door = new THREE.Group();
  door.position.copy(hinge);
  scene.add(door);
  block(door,enamel,-.405,-.037,0,.803,.524,.035);
  block(door,trim,-.405,-.037,.018,.697,.415,.01,.003);
  block(door,enamel,-.405,-.037,.022,.678,.396,.012,.003);
  for (const dy of [-.223,.15]) {
    rod(door,metal,0,dy,0,.018,.094);
    rod(door,light,0,dy,0,.019,.012);
  }
  for (const dy of [-.073,.073]) {
    rod(door,metal,-.712,dy,.06,.011,.079).rotation.x = Math.PI/2;
  }
  rod(door,dark,-.712,0,.094,.016,.2);

  const mug = new THREE.Group();
  scene.add(mug);
  const profile = [[0,0],[.037,0],[.042,.003],[.044,.01],[cup.r,cup.h-.004],
    [.044,cup.h],[.041,cup.h],[.039,cup.h-.003],[.038,.013],[.034,.009],[0,.009]];
  const body = new THREE.LatheGeometry(profile.map(([x,y])=>new THREE.Vector2(x,y)),48);
  mesh(mug,body,terra,0,0,0);
  mesh(mug,new THREE.TorusGeometry(.0422,.0028,10,48),plate,0,cup.h-.001,0).rotation.x = Math.PI/2;
  const loop = mesh(mug,new THREE.TorusGeometry(.029,.0075,12,42,Math.PI),terra,.042,.058,0);
  loop.rotation.z = -Math.PI/2;
  loop.scale.x = 1.28;
  shade(mug,0,.001,0,.19,.19,.82);
  return {door,mug};
}

function buildScene(renderer,css) {
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.autoClear = false;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room,.04);
  scene.environment = env.texture;
  scene.environmentIntensity = .39;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(css('--scene-light-sky'),css('--scene-light-ground'),.74));
  function light(token,intensity,x,y,z) {
    const lamp = new THREE.DirectionalLight(css('--scene-light-'+token),intensity);
    lamp.position.set(x,y,z);
    scene.add(lamp);
    return lamp;
  }
  const key = light('key',1.58,-3.9,3.7,1.9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024,1024);
  Object.assign(key.shadow.camera,{near:1,far:10,left:-1.65,right:1.65,top:1.76,bottom:-1.35});
  key.shadow.camera.updateProjectionMatrix();
  Object.assign(key.shadow,{bias:-.0004,normalBias:.002,radius:3.8});
  light('fill',.87,4.4,3.2,2.8);
  light('rim',.42,-1.8,3.6,4);
  const texture = shadowTexture(css);
  const bento = buildMorphi(kin,css,texture);
  scene.add(bento.root);
  const {door,mug} = furniture(scene,css,texture);
  function dispose() {
    const resources = new Set([texture,env,key.shadow]);
    scene.traverse(node => {
      if (node.geometry) resources.add(node.geometry);
      if (node.material) {
        resources.add(node.material);
        for (const v of Object.values(node.material)) if (v?.isTexture) resources.add(v);
      }
    });
    for (const r of resources) r.dispose();
    renderer.dispose();
  }
  return {scene,bento,door,mug,dispose};
}

// Orthographic overview and detail views. The last includes a second viewport
// through the head, rendered with the same context, scene and shadow map.
const views = [
  [0,.44,0,.43,.31,2.06,3.28,0],
  [.21,.6,.02,.55,.33,1.67,2.05,0],
  [.105,.755,.025,.49,.46,.648,.923,0],
  [.28,.49,.21,-.34,.65,1.65,2.1,0],
  [-.08,.898,0,.49,.185,1.04,1.15,.5],
];
function viewpoint(selected,q) {
  const v = views[selected];
  if (selected !== 1) return v;
  // In the chassis view, even yaw changes cancel out. The TCP stays fixed
  // in the image while the floor, cabinet, wheels and world origin move.
  const center = around(vec(v[0],v[1],v[2]),-q.base.yaw);
  return [q.base.x+center.x,center.y,q.base.z+center.z,v[3]-q.base.yaw,...v.slice(4)];
}

function makeView(canvas,css) {
  const context = canvas.getContext('webgl2',{alpha:true,antialias:true});
  if (!context) return null;
  const renderer = new THREE.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const { scene, bento, door, mug, dispose } = buildScene(renderer,css);
  const camera = new THREE.OrthographicCamera(-1,1,1,-1,.05,20);
  const ego = new THREE.PerspectiveCamera(54,1,.012,10);
  let w = 0, h = 0;
  function render(q, time, v, width, height) {
    const ratio = Math.min(devicePixelRatio||1,2);
    if (w!==width || h!==height || renderer.getPixelRatio()!==ratio) {
      w = width;
      h = height;
      renderer.setPixelRatio(ratio);
      renderer.setSize(w,h,false);
    }
    const [x,y,z,yaw,tilt,span,minWidth,split] = v;
    const left = w - Math.round(w*split);
    const half = Math.max(span,minWidth*h/left)/2;
    camera.top = half;
    camera.bottom = -half;
    camera.right = half * left/h;
    camera.left = -camera.right;
    camera.position.set(x+5*Math.sin(yaw)*Math.cos(tilt),y+5*Math.sin(tilt),z+5*Math.cos(yaw)*Math.cos(tilt));
    camera.lookAt(x,y,z);
    camera.updateProjectionMatrix();

    const {state,frames} = pose(q,time);
    bento.applyState(state,camera.position);
    door.rotation.y = q.angle;
    mug.position.copy(q.mug);
    mug.position.y -= cup.h*.6;
    mug.rotation.y = q.mugYaw;
    mug.children.at(-1).visible = mug.position.y <= top+.001;
    renderer.setViewport(0,0,left,h);
    renderer.clear();
    renderer.shadowMap.needsUpdate = true;
    renderer.render(scene,camera);
    if (w-left>2) {
      const [lens,,down,look] = frames[4];
      ego.position.copy(lens);
      ego.up.copy(down).negate();
      ego.lookAt(lens.clone().add(look));
      ego.aspect = w*.5/h;
      ego.fov = THREE.MathUtils.radToDeg(2*Math.atan(.42 / Math.min(1,ego.aspect)));
      ego.updateProjectionMatrix();
      renderer.setScissorTest(true);
      renderer.setScissor(left,0,w-left,h);
      renderer.setViewport(w*.5,0,w*.5,h);
      renderer.clear();
      renderer.render(scene,ego);
      renderer.setScissorTest(false);
    }
    return {camera,frames,left,half};
  }
  return {render,dispose};
}

function svg(parent,tag,attrs={}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg',tag);
  for (const [k,v] of Object.entries(attrs)) el.setAttribute(k,v);
  parent.append(el);
  return el;
}
function pos(node,x,y) {
  node.setAttribute('transform','translate('+x+','+y+')');
}
function path(el,d) { el.setAttribute('d',d); }

// Project the rigid frames in CSS pixels so the shafts, arrowheads and labels
// stay crisp even on a small screen. Axis directions come from the live pose.
function annotations(layer,drive) {
  const guide = svg(layer,'path',{class:'guide'});
  const trail = svg(layer,'path',{class:'path'});
  const ring = svg(layer,'path',{class:'path'});
  const origin = svg(layer,'circle',{class:'origin',r:4});
  const goalLabel = svg(layer,'text',{'text-anchor':'middle'});
  const divider = svg(layer,'path',{stroke:'var(--stroke)','stroke-width':3});
  const gizmos = views.map(() => {
    const group = svg(layer,'g');
    const leader = svg(group,'path',{class:'leader'});
    const axes = ['x','y','z'].map(c => {
      const g = svg(group,'g',{class:c});
      const outline = svg(g,'path',{class:'outline'});
      const arrow = svg(g,'path',{class:'axis'});
      const letter = svg(g,'text',{class:'letter','text-anchor':'middle','dominant-baseline':'central'});
      letter.textContent = c;
      return {outline,arrow,letter};
    });
    const dot = svg(group,'circle',{class:'origin'});
    const label = svg(group,'text',{'dominant-baseline':'central'});
    return {group,leader,axes,dot,label};
  });
  const trace = [
    Array.from({length:41},(_,i)=>motion(drive,0,i/40).tool),
    null,null,
    Array.from({length:41},(_,i)=>handle(swing*i/40)),
  ];

  function draw({frames,camera,left,half},selected,language,w,h,progress,viewProgress) {
    layer.style.opacity = smooth((viewProgress-.55)/.45);
    const mobile = w < 590;
    const factor = clamp(w/990,.54,1);
    const px = h/(half*2);
    const screen = p => {
      const pt = p.clone().project(camera);
      return [(pt.x+1)*left/2,(1-pt.y)*h/2];
    };
    const line = pts => 'M'+pts.map(screen).join('L');
    const labels = copy[language];
    const points = frames.map(([p])=>screen(p));
    path(divider,left<w ? 'M'+left+' 0V'+h : '');
    const shape = trace[selected];
    path(guide,selected===1 ? line([frames[1][0],frames[2][0]]) : shape ? line(shape) : '');
    path(trail,shape && progress>0 ? line(shape.slice(0,Math.ceil(progress*40)+1)) : '');
    origin.style.display = shape ? '' : 'none';
    if (shape) pos(origin,...screen(shape[0]));
    const target = goal.clone().setY(top+.003);
    const [gx,gy] = screen(target);
    // Soften the goal ring as the mug comes to rest inside it.
    ring.style.opacity = 1 - .5*smooth((progress-.78)/.16);
    path(ring,selected===0 ? line(Array.from({length:33},(_,i)=>
      target.clone().add(around(vec(.098,0,0),i*Math.PI/16)))) : '');
    const goalText = selected===0 && progress<(mobile ? .4 : .61) ? labels.goal : '';
    if (goalLabel.textContent!==goalText) goalLabel.textContent = goalText;
    pos(goalLabel,gx+20*factor,gy-29*factor);

    for (let i=0; i<gizmos.length; i++) {
      const {group,leader,axes,dot,label} = gizmos[i];
      const active = i === selected;
      const [x,y] = points[i];
      // Detail views crop out remote origins. Keep the physical locations
      // intact instead of pinning those axes to an edge.
      const visible = active || (x>25 && x<left-25 && y>28 && y<h-34 &&
        (selected!==1 || i===2 || i===4) &&
        (selected!==4 || i===2) && (selected!==2 || i===4));
      group.style.display = visible ? '' : 'none';
      if (!visible) continue;

      const size = (active?58:26)*factor;
      group.setAttribute('class',active?'selected':'');
      pos(group,x,y);
      const [p,...dirs] = frames[i];
      for (let j=0; j<3; j++) {
        const {outline,arrow,letter} = axes[j];
        const [ax,ay] = screen(p.clone().addScaledVector(dirs[j],size/px));
        const dx = ax-x, dy = ay-y;
        const dist = Math.hypot(dx,dy);
        const len = Math.max(dist,size*.53);
        const head = active ? 7*factor : 4.8*factor;
        const d = 'M0 0H'+(len-head)+'v'+(-head*.48)+'L'+len+' 0l'+(-head)+' '+(head*.48)+'Z';
        for (const stroke of [outline,arrow]) {
          path(stroke,d);
          stroke.setAttribute('transform','rotate('+Math.atan2(dy,dx)*180/Math.PI+')');
        }
        letter.style.display = active ? '' : 'none';
        if (active) pos(letter,(len+10)*dx/(dist||1),(len+10)*dy/(dist||1));
      }
      dot.setAttribute('r',active ? 5.5 : 3.7);
      const offsets = [[-87,34],[-118,-34],[96,-78],[91,-45],[-93,-54]];
      if (selected===1) offsets[1] = [-136,24];
      if (selected===2) offsets[2] = [-93,-96];
      if (selected===3) {
        offsets[2] = [65,86];
        offsets[3] = [122,32];
      }
      if (selected===4) {
        offsets[4] = [-126,-87];
        offsets[2] = [46,-98];
      }
      const [dx,dy] = offsets[i];
      const pad = (mobile?29:35);
      const lx = clamp(x+dx*factor,pad,left-pad)-x;
      const ly = clamp(y+dy*factor,14,h-16)-y;
      const tip = lx - (mobile?14:18)*Math.sign(lx);
      label.setAttribute('text-anchor','middle');
      const name = i===3 ? labels.hinge : labels.rows[i][0];
      if (label.textContent!==name) label.textContent = name;
      pos(label,lx,ly);
      path(leader,'M0 0L'+tip*.69+' '+ly+'H'+tip);
    }
  }
  return draw;
}

const icons = {
  pause:'M9 5v14M15 5v14',
  play:'M7 5l12 7-12 7z',
};
const reducedPoses = [.54,.74,.46,.95,.47];
// Each eased motion reverses at rest. The chosen frame stays selected.
const halfCycle = 4;
function loopPhase(seconds) {
  const leg = Math.max(0,seconds) / halfCycle;
  return 1 - Math.abs(leg % 2 - 1);
}
const tween = .81;

export function mount(container, {lang = 'en'} = {}) {
  const root = document.createElement('div');
  root.className = 'ifig-fig10';
  root.setAttribute('role','group');
  root.innerHTML = `
    <div class="ifig-bar">
      <div class="ifig-seg" role="group"></div>
      <button type="button" class="ifig-btn icon-only" hidden>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path/></svg>
      </button>
    </div>
    <div class="frames-view">
      <canvas aria-hidden="true"></canvas>
      <svg class="frames-annotations" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round"></svg>
    </div>
    <div class="ifig-readout" aria-atomic="true" aria-live="polite">
      <div><span></span><strong></strong></div>
      <svg viewBox="0 0 28 24" aria-hidden="true"><path d="m5 4 8 8-8 8"/><path d="m15 4 8 8-8 8"/></svg>
      <div><span></span><strong></strong></div>
    </div>`;
  container.append(root);
  const nav = root.querySelector('.ifig-seg');
  const view = root.querySelector('.frames-view');
  const canvas = view.querySelector('canvas');
  const play = root.querySelector('.ifig-btn');
  const headings = root.querySelectorAll('.ifig-readout span');
  const text = root.querySelectorAll('strong');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let forceReduced = false;
  const prefersReduced = () => reduced.matches || forceReduced;
  const drive = approach();
  const layer = view.querySelector('.frames-annotations');
  const draw = annotations(layer,drive);
  // near: close enough to draw frame 0 at rest; inView/entered: R9 §C playback gate.
  let width=0, height=0, near=false, inView=false, entered=false, disposed=false, raf=0, last=null;
  let selected=0, langKey, paused=false, elapsed=0, transition=0, start, scene, fallback;
  let q = motion(drive,0,0), position = views[0], initialView;
  const buttons = views.map((_,i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ifig-seg-btn';
    nav.append(btn);
    btn.onclick = () => { entered = true; select(i); };
    return btn;
  });
  function playback() {
    const action = paused ? 'play' : 'pause';
    const label = copy[langKey][action];
    play.hidden = prefersReduced() || !!fallback;
    play.title = label;
    play.setAttribute('aria-label',label);
    path(play.querySelector('path'),icons[action]);
  }
  function update() {
    const strings = copy[langKey];
    headings[0].textContent = strings.task;
    headings[1].textContent = strings.advantage;
    buttons.forEach((b,i)=>{
      b.textContent = '('+'abcde'[i]+') '+strings.rows[i][0];
      b.setAttribute('aria-pressed',selected===i);
    });
    const row = strings.rows[selected];
    text[0].textContent = row[1];
    text[1].textContent = row[2];
    if (fallback) fallback.alt = strings.group;
    playback();
  }
  function select(i) {
    start = q;
    initialView = position;
    transition = prefersReduced() || paused ? 0 : tween;
    selected = i;
    elapsed = paused ? reducedPoses[i]*halfCycle : 0;
    last = null;
    update();
    queue();
  }
  function setLang(language) {
    langKey = language?.startsWith('zh') ? 'zh' : 'en';
    root.lang = langKey==='zh' ? 'zh-CN' : 'en';
    root.setAttribute('aria-label',copy[langKey].group);
    nav.setAttribute('aria-label',copy[langKey].group);
    update();
    queue();
  }
  function queue() {
    if (!disposed && !raf && near && !document.hidden && width && height) raf = requestAnimationFrame(tick);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    last = null;
  }
  function resume() { stop(); queue(); }
  function tick(now) {
    raf = 0;
    if (fallback) return;
    if (!scene) {
      const tokens = getComputedStyle(document.documentElement);
      scene = makeView(canvas,key=>tokens.getPropertyValue(key).trim());
      if (!scene) {
        fallback = document.createElement('img');
        fallback.src = new URL('../../figs/reference-frames-latest.webp',import.meta.url);
        fallback.className = 'frames-static';
        canvas.replaceWith(fallback);
        layer.remove();
        view.style.aspectRatio = '2600/2007';
        update();
        return;
      }
    }
    // Before entry (or off-screen) the clock holds, so the loop starts from frame 0.
    const running = entered && inView && !paused && !prefersReduced();
    if (running && last!==null) elapsed += Math.min(.066,(now-last)/1000);
    last = running ? now : null;
    const phase = prefersReduced() ? reducedPoses[selected] : loopPhase(elapsed-transition);
    const t = !transition || prefersReduced() ? 1 : smooth(elapsed/transition);
    q = blend(start,motion(drive,selected,phase),t);
    const targetView = viewpoint(selected,q);
    position = t===1 ? targetView : targetView.map((v,i)=>lerp(initialView[i],v,t));
    // A hidden tab panel reports a 0×0 box; projecting into it yields NaN geometry.
    if (width < 2 || height < 2) return;
    const frame = scene.render(q,prefersReduced() ? .25 : elapsed+.3,position,width,height);
    draw(frame,selected,langKey,width,height,phase,t);
    if (running) queue();
  }
  play.onclick = () => {
    entered = true;
    paused = !paused;
    playback();
    resume();
  };
  const resizer = new ResizeObserver(([entry])=>{
    width = Math.round(entry.contentRect.width);
    height = Math.round(entry.contentRect.height);
    queue();
  });
  // Draw the resting frame 0 a little before the figure scrolls in, so it is never blank.
  const observer = new IntersectionObserver(([entry])=>{
    near = entry.isIntersecting;
    resume();
  }, { rootMargin: '200px 0px' });
  // R9 §C: advance once >= 35 % (tall: 45 % of the viewport) has stayed visible for
  // 120 ms below the 56 px masthead; pause below 5 %; resume from the paused frame.
  let arm = 0;
  const gate = new IntersectionObserver(entries => {
    const entry = entries[entries.length-1];
    const ratio = entry.intersectionRatio, h = entry.boundingClientRect.height;
    const need = h > .85*innerHeight ? Math.min(.35,.45*innerHeight/h) : .35;
    inView = ratio >= .05;
    if (entered || ratio < need) { clearTimeout(arm); arm = 0; }
    else if (!arm) arm = setTimeout(() => { arm = 0; entered = true; resume(); }, 120);
    resume();
  }, { rootMargin: '-56px 0px -8% 0px', threshold: Array.from({length:11},(_,i)=>i/20) });
  function preference() { select(selected); }
  // Materials and lights read the site tokens once; rebuild on a theme flip.
  function retheme() {
    if (fallback || !scene) return;
    scene.dispose();
    scene = null;
    resume();
  }
  resizer.observe(view);
  observer.observe(view);
  gate.observe(root);
  document.addEventListener('visibilitychange',resume);
  reduced.addEventListener('change',preference);
  window.addEventListener('mm:themechange',retheme);
  setLang(lang);
  return {
    setLang,
    setReducedMotion(value) { forceReduced = !!value; preference(); },
    destroy() {
      disposed = true;
      stop();
      clearTimeout(arm);
      observer.disconnect();
      gate.disconnect();
      resizer.disconnect();
      document.removeEventListener('visibilitychange',resume);
      reduced.removeEventListener('change',preference);
      window.removeEventListener('mm:themechange',retheme);
      scene?.dispose();
      root.remove();
    },
  };
}
