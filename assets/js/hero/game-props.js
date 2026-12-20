import * as THREE from 'three';
import { FRIDGE, TABLE, fixedLimit, handleAt } from './game-motion.js';

// Both sets use the studio's lighting, paint and timber. Keep the extra
// finishes here so the appliance, groceries and sponge can be tuned together.
const palette = {
  enamel: '--scene-wall', gasket: '--scene-skirt', metal: '--robot-alloy',
  milk: '--scene-shell', juice: '--obj-model', citrus: '--obj-act', jar: '--obj-obs',
  grip: '--accent', scrub: '--acting', sponge: '--obj-model', stain: '--scene-soil',
  guide: '--planning', limit: '--signal-fail', clean: '--scene-light-sky',
};

export function buildGameProps(mode, parts, css) {
  const { mesh, box, block, taper, contact, finish, color, mix, bone, paper, timber, edge, trim, woodTop } = parts;
  const paint = (name, roughness = .62, extra) => finish(color(palette[name]), roughness, extra);
  const ink = name => css(palette[name]);
  const scrub = paint('scrub');
  if (mode === 'fridge') return buildFridge();

  function buildFridge() {
    const fridge = new THREE.Group();
    const enamelColor = () => mix(palette.enamel,palette.metal,.075);
    const enamel = finish(enamelColor(),.34), gasket = paint('gasket'), metal = paint('metal',.31,{metalness:.55});
    const grip = paint('grip',.35);
    const appliance = new THREE.Group();
    appliance.position.set(FRIDGE.x,0,FRIDGE.z);
    appliance.scale.x = -1;
    fridge.add(appliance);
    const w = FRIDGE.width;
    contact(appliance,w/2,.003,-.31,1.58,1);
    block(appliance,gasket,w/2,.01,-.33,w-.08,.1,.58,.05,.009);
    block(appliance,enamel,w/2,.075,-.33,w,.42,.63,.057,.02);
    block(appliance,enamel,w/2,.08,.012,w-.01,.4,.104,.043,.02);
    box(appliance,gasket,w/2,.43,.065,.43,.04,.015);
    box(appliance,metal,w/2,.445,.074,.46,.017,.013);
    // A hollow cabinet with a recessed illuminated liner and two shelves.
    const liner = finish(mix('--scene-light-sky','--obj-obs',.18),.55,
      {emissive:color('--scene-light-sky'),emissiveIntensity:.3});
    block(appliance,liner,w/2,.50,-.592,w-.04,1.15,.104,.025,.01);
    for (const x of [.031,w-.031]) block(appliance,enamel,x,.49,-.334,.062,1.18,.628,.02,.01);
    for (const y of [.48,1.62]) block(appliance,enamel,w/2,y,-.334,w,.07,.63,.033,.016);
    for (const y of [.55,.89,1.25]) {
      box(appliance,bone,w/2,y,-.29,w-.12,.024,.46);
      box(appliance,trim,w/2,y,-.058,w-.12,.033,.025);
    }
    const milk = paint('milk'), juice = paint('juice'), citrus = paint('citrus'), jar = paint('jar');
    for (const [x,y,h,m] of [[.22,.904,.22,milk],[.41,.904,.18,juice],[.68,.904,.14,jar],
      [.68,1.264,.23,milk],[.55,1.264,.19,milk],[.23,1.264,.13,citrus]]) {
      block(appliance,m,x,y,-.195,.133,h,.13,.038,.012);
      block(appliance,m === milk ? scrub : paper,x,y+h,-.195,.094,.024,.094,.037,.006);
      box(appliance,m === milk ? jar : milk,x,y+h*.52,-.126,.10,.066,.005,false);
    }
    for (let i=0;i<5;i++) mesh(appliance,new THREE.SphereGeometry(.078,14,10),i%2 ? juice : citrus,
      .15 + i*.14,.642,-.19);
    box(appliance,trim,w/2,.6,-.099,w-.15,.072,.019);
    const door = new THREE.Group();
    appliance.add(door);
    block(door,gasket,w/2,.522,-.011,w-.048,1.136,.024,.01,.005);
    block(door,enamel,w/2,.502,.04,w-.006,1.19,.098,.041,.019);
    block(door,bone,w/2,.57,-.028,w-.14,1.04,.021,.01,.005);
    const {radius,proud,height} = FRIDGE;
    for (const y of [height-.188,height+.188]) {
      block(door,metal,radius,y-.019,.11,.051,.038,.098,.019,.006);
    }
    block(door,metal,radius,height-.209,proud,.05,.418,.05,.025,.008);
    for (const dy of [-.166,.15]) block(door,grip,radius,height+dy,proud,.052,.016,.052,.024,.005);
    // A magnet and a note, deliberately free of brand marks.
    const note = new THREE.Group();
    door.add(note);
    note.position.set(.29,1.31,.094);
    note.rotation.z = -.115;
    box(note,milk,0,0,0,.212,.23,.006);
    for (let i=0;i<3;i++) box(note,metal,0,.036-i*.046,.005,.133,.01,.003,false);
    mesh(note,new THREE.SphereGeometry(.034,12,8),citrus,.014,.098,.008);
    const arc = new THREE.Group();
    fridge.add(arc);
    for (const [lo,hi,key] of [[0,fixedLimit,'guide'],[fixedLimit,FRIDGE.max,'limit']]) {
      const points = [];
      for (let i=lo;i<=hi;i++) {
        const p = handleAt(i*Math.PI/180);
        points.push(new THREE.Vector3(p.x,.015,p.z));
      }
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineDashedMaterial({color:ink(key),dashSize:.04,gapSize:.022}));
      line.computeLineDistances();
      arc.add(line);
    }
    const endpoint = mesh(arc,new THREE.RingGeometry(.041,.057,28),
      new THREE.MeshBasicMaterial({color:ink('limit')}),0,.015,0,false);
    endpoint.rotation.x = -Math.PI/2;

    const end = handleAt(FRIDGE.max*Math.PI/180);
    endpoint.position.set(end.x,.015,end.z);
    return {
      root:fridge, door,
      sync(state) { door.rotation.y = -state.angle; },
      recolor() {
        enamel.color.copy(enamelColor());
        metal.color.set(ink('metal'));
        grip.color.set(ink('grip'));
        scrub.color.set(ink('scrub'));
        liner.color.copy(mix('--scene-light-sky','--obj-obs',.18));
        liner.emissive.set(ink('clean'));
        arc.children[0].material.color.set(ink('guide'));
        arc.children[1].material.color.set(ink('limit'));
        endpoint.material.color.set(ink('limit'));
      },
    };
  }

  const wipe = new THREE.Group();
  const { half, height:top, depth, z, limit } = TABLE;
  const length = 2*half;
  const slab = block(wipe,woodTop,0,top-.064,z,length,.064,depth,.065,.014);
  const {position,uv} = slab.geometry.attributes;
  for (let i=0;i<position.count;i++) uv.setXY(i,.5+position.getX(i)/length,.5+position.getZ(i)/depth);
  block(wipe,edge,0,top-.111,z,length-.095,.052,depth-.089,.043,.008);
  for (const s of [-1,1]) for (const o of [-1,1]) {
    const foot = new THREE.Vector3(s*(half-.109),.002,z+o*.206);
    taper(wipe,timber,foot,new THREE.Vector3(s*(half-.18),top-.084,z+o*.165),.042,.053);
    contact(wipe,foot.x,.003,foot.z,.27,.27);
  }
  const pad = new THREE.Group();
  wipe.add(pad);
  block(pad,scrub,0,-TABLE.grip,0,.235,.018,.20,.028,.006);
  block(pad,paint('sponge'),0,.018-TABLE.grip,0,.232,.046,.197,.025,.009);
  block(pad,scrub,0,-.02,0,.084,.047,.095,.014,.006);

  // A single small transparent map on the wooden top. Erase the marks with
  // the actual swept path of the pad, including the oscillation across grain.
  const sheet = document.createElement('canvas');
  sheet.width = 1024; sheet.height = 160;
  const ctx = sheet.getContext('2d');
  const texture = new THREE.CanvasTexture(sheet);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  const skin = mesh(wipe, new THREE.PlaneGeometry(length,depth),new THREE.MeshBasicMaterial({
    map:texture,transparent:true,depthWrite:false,toneMapped:false,
  }),0,top+.001,z,false);
  skin.rotation.x = -Math.PI/2;
  const mark = mesh(wipe,new THREE.PlaneGeometry(1,.41),new THREE.MeshBasicMaterial({
    color:ink('guide'),transparent:true,opacity:.25,depthWrite:false,
  }),0,top+.006,z,false);
  mark.rotation.x = -Math.PI/2;
  const stains = document.createElement('canvas');
  stains.width = sheet.width;
  stains.height = sheet.height;
  let previous = null, path;
  function soil() {
    previous = null;
    path = new Path2D();
    ctx.clearRect(0,0,sheet.width,sheet.height);
    ctx.strokeStyle = ctx.fillStyle = ink('stain');
    for (let i=0;i<8;i++) {
      const u = 105+116*i, v = 80+7*Math.cos(i*4);
      ctx.fillStyle = ink('guide');
      ctx.globalAlpha = .27;
      ctx.beginPath();
      ctx.ellipse(u,v,31,23,i*.28,0,2*Math.PI);
      ctx.fill();
      ctx.fillStyle = ink('stain');
      ctx.globalAlpha = .49;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(u,v,21,i,i+5.58);
      ctx.stroke();
      for (let j=0;j<9;j++) {
        ctx.globalAlpha = .32 + (j%4)*.124;
        ctx.beginPath();
        ctx.arc(u+41*Math.cos(i+31*j),v+19*Math.sin(i*5+j),3+(i*j)%5,0,Math.PI*2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    const store = stains.getContext('2d');
    store.clearRect(0,0,sheet.width,sheet.height);
    store.drawImage(sheet,0,0);
    texture.needsUpdate = true;
  }
  function clean(p) {
    const x = (.5 + p.x/length)*sheet.width;
    const y = (.5 + (p.z-z)/depth)*sheet.height;
    if (previous && Math.hypot(x-previous.x,y-previous.y)<.6) return;
    if (!previous) path.moveTo(x,y);
    path.lineTo(x,y);
    ctx.clearRect(0,0,sheet.width,sheet.height);
    ctx.drawImage(stains,0,0);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 73;
    ctx.stroke(path);
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = ink('clean');
    ctx.globalAlpha = .27;
    ctx.lineWidth = 59;
    ctx.stroke(path);
    ctx.globalAlpha = 1;
    previous = {x,y};
    texture.needsUpdate = true;
  }
  function highlight(range) {
    mark.visible = !!range;
    if (!range) return;
    mark.scale.x = Math.min(2*limit+.2,Math.abs(range[0]-range[1])+.2);
    mark.position.x = (range[0]+range[1])/2;
  }
  function sync(state) {
    pad.position.copy(state.tool);
    if (state.phase === 'wipe' || (state.phase === 'complete' && state.tool.y <= top+TABLE.grip+.001)) clean(state.tool);
    else previous = null;
  }
  function recolor() {
    scrub.color.set(ink('scrub'));
    mark.material.color.set(ink('guide'));
  }
  return { root:wipe, soil, sync, highlight, recolor };
}
