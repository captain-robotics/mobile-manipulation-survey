import * as THREE from 'three';
import { buildMorphi } from '../../js/hero/robot.js';
import { KIN } from '../../js/hero/coord.js';
import { cube, table, frame, hand, jaw } from './solve.js';

const kin = {
  deckY:KIN.base.deck, wheelRadius:KIN.base.wheelR, torsoLen:KIN.torso,
  shoulderHalfWidth:KIN.shoulderW, handLen:KIN.L3, maxGap:KIN.maxGap
};

function softShadow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const c = canvas.getContext('2d');
  const g = c.createRadialGradient(64,64,0,64,64,64);
  for (const [p,a] of [[0,1],[.42,.65],[.72,.18],[1,0]]) g.addColorStop(p,`rgba(255,255,255,${a})`);
  c.fillStyle = g;
  c.fillRect(0,0,128,128);
  return new THREE.CanvasTexture(canvas);
}

function rounded(w,h,d,r,b) {
  const s = new THREE.Shape();
  const x = w/2-b, z = d/2-b;
  s.moveTo(-x+r,-z);
  s.lineTo(x-r,-z).quadraticCurveTo(x,-z,x,-z+r);
  s.lineTo(x,z-r).quadraticCurveTo(x,z,x-r,z);
  s.lineTo(-x+r,z).quadraticCurveTo(-x,z,-x,z-r);
  s.lineTo(-x,-z+r).quadraticCurveTo(-x,-z,-x+r,-z);
  return new THREE.ExtrudeGeometry(s,{depth:h-2*b,bevelThickness:b,bevelSize:b,
    bevelSegments:3,curveSegments:6}).rotateX(-Math.PI/2).translate(0,b-h/2,0);
}

// One depth pass per silhouette prevents the layers of internal hardware
// from accumulating opacity through the shell.
function ghostMaterial() {
  return new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, uniforms:{tone:{value:new THREE.Color()},alpha:{value:.30}},
    vertexShader:`
      varying vec3 n;
      void main() {
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * (modelViewMatrix * vec4(position, 1.));
      }`,
    fragmentShader:`
      varying vec3 n;
      uniform vec3 tone;
      uniform float alpha;
      void main() {
        vec3 normal = normalize(n);
        float rim = pow(1.-abs(normal.z), 2.);
        float key = dot(normal,normalize(vec3(-.6,.7,.4)));
        gl_FragColor = vec4(tone * (.76 + .45*key + .38*rim), alpha*(1.+.7*rim));
        #include <colorspace_fragment>
      }`
  });
}

export function studio(root,canvas) {
  const renderer = new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  renderer.autoClear = false;
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1,1,1,-1,.1,12);
  const colors = getComputedStyle(root);
  const css = key => colors.getPropertyValue(key).trim();
  const bindings = [];
  function color(dest,token) { bindings.push(() => dest.set(css(token))); }
  const tones = ['a','b','c','d'].map(id => {
    const c = new THREE.Color();
    color(c,'--sp-'+id);
    return c;
  });
  const shadow = softShadow(), bento = buildMorphi(kin,css,shadow);
  const robot = bento.root;
  const palm = robot.getObjectByName('Gripper'); // buildMorphi builds the right arm first.
  const shadows = [];
  robot.traverse(node => {
    if (node.material?.map === shadow) {
      shadows.push(node);
      color(node.material.color,'--scene-shadow-ink');
    }
  });
  const hemi = new THREE.HemisphereLight(undefined,undefined,1.20);
  color(hemi.color,'--scene-light-sky');
  color(hemi.groundColor,'--scene-light-ground');
  scene.add(hemi,robot);
  for (const [id,power,x,y,z] of [['key',2.15,-2,4,2],['fill',.94,4,2,1],['rim',1.26,1,2,-4]]) {
    const light = new THREE.DirectionalLight(undefined,power);
    color(light.color,'--scene-light-'+id);
    light.position.set(x,y,z);
    scene.add(light);
  }
  const world = new THREE.Group(), block = new THREE.Group(), mark = new THREE.Group();
  scene.add(world,block,mark);
  function mesh(parent,geo,material,x,y,z) {
    const node = new THREE.Mesh(geo,material);
    node.position.set(x,y,z);
    parent.add(node);
    return node;
  }
  function finish(token,basic=false,props={}) {
    const material = basic ? new THREE.MeshBasicMaterial(props) : new THREE.MeshStandardMaterial(props);
    color(material.color,token);
    return material;
  }
  function contact(parent,x,y,z,w,d,opacity) {
    const mat = finish('--scene-shadow-ink',true,{map:shadow,transparent:true,opacity,depthWrite:false});
    mesh(parent,new THREE.PlaneGeometry(w,d),mat,x,y,z).rotation.x = -Math.PI/2;
  }

  // A close studio crop with quiet ground divisions, a rounded ash table
  // and one block. All four views share this geometry and lighting.
  mesh(world,new THREE.PlaneGeometry(14,14),finish('--scene-floor',true),0,0,0).rotation.x = -Math.PI/2;
  const lines = new THREE.GridHelper(12,48);
  lines.material.vertexColors = false;
  color(lines.material.color,'--grid');
  lines.material.transparent = true;
  lines.material.opacity = .41;
  lines.position.y = .0002;
  lines.material.depthWrite = false;
  world.add(lines);
  const {left,right,height:h,depth:d,dx,dz} = table;
  const cx = (left+right)/2, w = right-left;
  const wood = finish('--scene-oak'), top = finish('--scene-oak-light');
  mesh(world,rounded(w,.044,d,.045,.008),top,cx,h-.022,0);
  mesh(world,rounded(w-.08,.05,d-.08,.036,.004),wood,cx,h-.067,0);
  contact(world,cx,.002,0,1.36,1.62,.19);
  for (const x of [left+.071,right-.071]) for (const z of [d/2-.071,.071-d/2]) {
    mesh(world,new THREE.CylinderGeometry(.036,.024,h-.05,24),wood,x,(h-.05)/2,z);
    contact(world,x,.003,z,.23,.19,.34);
  }
  mesh(block,rounded(2*cube.r,cube.h,2*cube.r,.009,.005),finish('--trace-hand'),0,-.1*cube.h,0);
  contact(block,0,-.6*cube.h+.002,0,.28,.28,.52);
  const patch = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(
    [[-1,-1],[-1,1],[1,1],[1,-1]].map(([x,z]) => new THREE.Vector3(x*dx,h+.003,z*dz))
  ),new THREE.LineDashedMaterial({dashSize:.023,gapSize:.015}));
  color(patch.material.color,'--accent');
  patch.computeLineDistances();
  world.add(patch);

  function ring(parent,r,t,mat) {
    const node = mesh(parent,new THREE.TorusGeometry(r,t,8,72),mat,0,0,0);
    node.rotation.x = -Math.PI/2;
    return node;
  }
  const footprints = tones.map(() => ring(world,.356,.005,new THREE.MeshBasicMaterial()));
  const accent = new THREE.Color(), success = new THREE.Color();
  color(accent,'--accent');
  color(success,'--controlling');
  const lock = ring(mark,.052,.006,new THREE.MeshBasicMaterial({depthTest:false}));
  const pulse = ring(mark,.052,.005,new THREE.MeshBasicMaterial({transparent:true,depthTest:false}));
  // Mesh axes keep the 42 mm triad legible on high-DPI displays where
  // WebGL line primitives are limited to a single physical pixel.
  const axes = new THREE.Group();
  axes.rotation.x = Math.PI/2;
  mark.add(axes);
  for (const axis of ['x','y','z']) {
    const material = finish('--sp-axis-'+axis,true,{depthTest:false});
    const line = mesh(axes,new THREE.CylinderGeometry(.004,.004,.042,8),material,0,0,0);
    line.position[axis] = .021;
    line.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),line.position.clone().normalize());
    line.renderOrder = 2;
  }
  const ghost = ghostMaterial(), depth = ghost.clone();
  depth.colorWrite = false;
  depth.depthWrite = true;
  function recolor() {
    bento.recolor();
    bindings.forEach(bind => bind());
  }
  recolor();

  let viewports = [];
  function resize(views,overlay) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(2,window.devicePixelRatio || 1);
    renderer.setSize(Math.round(rect.width*ratio),Math.round(rect.height*ratio),false);
    viewports = views.map(el => {
      const box = el.getBoundingClientRect();
      const x = Math.round((box.left-rect.left)*ratio), y = Math.round((rect.bottom-box.bottom)*ratio);
      return {x,y,w:Math.round((box.right-rect.left)*ratio)-x,h:Math.round((rect.bottom-box.top)*ratio)-y};
    });
    const viewport = viewports.find(v => v.w);
    if (!viewport) return;
    const aspect = viewport.w/viewport.h;
    // Fixed framing includes the farthest starting wheels and footprint
    // rings even with the target dragged to a corner of the patch.
    const span = Math.max(overlay ? 2.10 : 2.04,2.64/aspect);
    camera.top = span/2;
    camera.right = camera.top*aspect;
    camera.bottom = -camera.top;
    camera.left = -camera.right;
    const center = new THREE.Vector3(-.445,.565,0);
    camera.position.setFromSphericalCoords(5,66*Math.PI/180,-24*Math.PI/180).add(center);
    camera.lookAt(center);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
  function viewport(v) {
    renderer.setScissor(v.x,v.y,v.w,v.h);
    renderer.setViewport(v.x,v.y,v.w,v.h);
  }
  const pos = new THREE.Vector3(), rot = new THREE.Quaternion();
  const x = new THREE.Vector3().copy(jaw), z = new THREE.Vector3().copy(hand);
  const expected = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(x,new THREE.Vector3().crossVectors(z,x),z)
  );
  function measure(sample,target) {
    // Read back the actual tool frame, including roll, from Bento's palm
    // after applyState. Local hardware coordinates are millimetres.
    palm.updateWorldMatrix(true,false);
    pos.set(0,0,kin.handLen*1000).applyMatrix4(palm.matrixWorld);
    palm.getWorldQuaternion(rot);
    sample.mm = 1000*pos.distanceTo(target);
    sample.deg = THREE.MathUtils.radToDeg(rot.angleTo(expected));
  }
  function draw({solutions,target,clock,overlay,visible,focus,hover}) {
    if (!viewports.length) return;
    const samples = solutions.map(solution => frame(solution,clock));
    block.position.copy(target);
    mark.position.copy(target);
    patch.visible = hover;
    const beat = clock.close===1 ? success : accent;
    lock.material.color.copy(beat);
    pulse.material.color.copy(beat);
    const wave = clock.pulse%1;
    pulse.visible = clock.aligned && !!clock.phase;
    pulse.scale.setScalar(1+1.3*wave);
    pulse.material.opacity = .88*(1-wave);
    for (const [i,fp] of footprints.entries()) {
      const {base} = samples[i].state;
      fp.visible = overlay && visible[i] && samples[i].reachable;
      fp.position.set(base.x,.005,base.z);
      fp.material.color.copy(tones[i]);
    }
    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);
    robot.visible = mark.visible = false;
    world.visible = block.visible = true;
    for (const node of shadows) node.visible = !overlay;
    if (overlay) {
      viewport(viewports[0]);
      renderer.render(scene,camera);
      world.visible = block.visible = false;
    }

    let solid = null;
    for (const [i,sample] of samples.entries()) {
      bento.applyState(sample.state);
      measure(sample,target);
      if (clock.aligned && (sample.mm>=5 || sample.deg>=1)) sample.reachable = false;
      robot.visible = sample.reachable;
      if (!overlay) {
        if (!viewports[i].w) continue;
        viewport(viewports[i]);
        mark.visible = true;
        renderer.render(scene,camera);
      } else if (visible[i] && sample.reachable) {
        // Each ghost gets a separate depth buffer, but only one color
        // layer. Leave the common palm out until the final opaque pass.
        palm.visible = !clock.aligned;
        solid = sample.state;
        renderer.clearDepth();
        scene.overrideMaterial = depth;
        renderer.render(scene,camera);
        ghost.uniforms.tone.value.copy(tones[i]);
        ghost.uniforms.alpha.value = focus<0 ? .30 : focus===i ? .62 : .14;
        scene.overrideMaterial = ghost;
        renderer.render(scene,camera);
        scene.overrideMaterial = null;
        palm.visible = true;
      }
    }
    if (overlay) {
      renderer.clearDepth();
      block.visible = mark.visible = true;
      robot.visible = !!solid && clock.aligned;
      if (robot.visible) bento.applyState(solid);
      const others = robot.children.filter(node => node!==palm && node.visible);
      for (const node of others) node.visible = false;
      renderer.render(scene,camera);
      for (const node of others) node.visible = true;
    }
    return samples;
  }
  function project(target) {
    pos.copy(target).project(camera);
    return [(1+pos.x)*50,(1-pos.y)*50];
  }
  function dragDelta(mx,my,rect) {
    const scale = 2*camera.top/rect.height;
    const ray = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld,2);
    pos.set(mx*scale,-my*scale,0).applyQuaternion(camera.quaternion);
    pos.addScaledVector(ray,-pos.y/ray.y);
    return {x:pos.x,z:pos.z};
  }
  function dispose() {
    const resources = new Set([ghost,depth,shadow]);
    scene.traverse(node => {
      if (node.geometry) resources.add(node.geometry);
      if (node.material) {
        resources.add(node.material);
        if (node.material.roughnessMap) resources.add(node.material.roughnessMap);
      }
    });
    resources.forEach(r => r.dispose());
    renderer.dispose();
  }
  return {draw,project,dragDelta,resize,recolor,dispose};
}
