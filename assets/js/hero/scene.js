// Three independent simulations share one WebGL drawing buffer and environment.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { WORLD as RAW_WORLD, KIN as RAW_KIN, createCoordinator } from './coord.js';
import { buildMorphi } from './robot.js';
import { addHeroHint } from './hero-hint.js?v=20261221-r11b';
import { addGame } from './games.js?v=20261221-r11b';
import { FRIDGE } from './game-motion.js';
import { gameCopy, gamePhase, localizeGames } from './games-i18n.js?v=20261221-r11b';
import { buildRoom } from './room.js';

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

const OBJECT_KINDS = ['cube', 'cup', 'ball', 'can'];
const BASE_TRACE_SECS = 5.8;
const HAND_TRACE_SECS = 3.8;

function getI18nDict() {
  if (typeof window.MM_I18N_GET === 'function') {
    const res = window.MM_I18N_GET();
    if (res && res.dict) return res.dict;
  }
  return null;
}

function localizePhaseLabel(label) {
  return getI18nDict()?.heroPhaseLabels?.[label] || label;
}

function localizeReason(reason) {
  const dict = getI18nDict();
  return dict?.heroReasons?.[reason] || dict?.heroReasonDefault || reason;
}

/* ---------- Normalizers Matching coord.js WORLD & KIN ---------- */
function normalizeWorld(w) {
  const f = w?.floor || {};
  const minX = Array.isArray(f.x) ? f.x[0] : (f.x0 ?? f.minX ?? -2.6);
  const maxX = Array.isArray(f.x) ? f.x[1] : (f.x1 ?? f.maxX ?? 2.6);
  const minZ = Array.isArray(f.z) ? f.z[0] : (f.z0 ?? f.minZ ?? -1.6);
  const maxZ = Array.isArray(f.z) ? f.z[1] : (f.z1 ?? f.maxZ ?? 1.6);

  let table = { x: 1.55, z: -1.05, w: 1.0, d: 0.55, h: 0.42 };
  let plant = { x: -2.15, z: -1.15, r: 0.24, h: 0.90 };
  const furn = w?.furniture || w?.obstacles;
  if (Array.isArray(furn)) {
    const t = furn.find(it => it.id === 'table' || it.type === 'box' || it.w);
    const p = furn.find(it => it.id === 'plant' || it.type === 'cyl' || it.r);
    if (t) table = { ...table, ...t };
    if (p) plant = { ...plant, ...p };
  } else if (furn) {
    if (furn.table) table = { ...table, ...furn.table };
    if (furn.plant) plant = { ...plant, ...furn.plant };
  }

  const rawObjs = w?.kinds || w?.objects || {};
  const objects = {
    cube: { r: 0.05,  h: 0.10, ...(rawObjs.cube || {}) },
    cup:  { r: 0.045, h: 0.11, ...(rawObjs.cup  || {}) },
    ball: { r: 0.06,  h: 0.12, ...(rawObjs.ball || {}) },
    can:  { r: 0.035, h: 0.12, ...(rawObjs.can  || {}) },
  };

  return {
    floor: { minX, maxX, minZ, maxZ, width: maxX - minX, depth: maxZ - minZ, cx: (minX + maxX) / 2, cz: (minZ + maxZ) / 2 },
    table,
    plant,
    objects,
    start: w?.start || { x: -0.9, z: 0.35, yaw: 0 },
    maxQueue: w?.maxQueue ?? 3,
  };
}

function normalizeKin(k) {
  return {
    baseLength: k?.base?.len ?? k?.baseLength ?? 0.56,
    baseWidth:  k?.base?.wid ?? k?.baseWidth  ?? 0.46,
    baseHeight: k?.base?.h   ?? k?.baseHeight ?? 0.20,
    deckY:      k?.base?.deck ?? k?.deckY     ?? 0.24,
    baseRadius: k?.base?.r   ?? k?.baseRadius ?? 0.36,
    track: k?.base?.track ?? 0.38,
    maxGap: k?.maxGap ?? 0.132,
    wheelRadius: k?.base?.wheelR ?? k?.wheelRadius ?? 0.07,
    waistFwd:   k?.waist?.fwd ?? 0.04,
    torsoLen:   k?.torso ?? k?.torsoLen ?? 0.32,
    shoulderHalfWidth: k?.shoulderW ?? k?.shoulderHalfWidth ?? 0.17,
    neckLen:    k?.neck ?? k?.neckLen ?? 0.06,
    headRadius: k?.headR ?? k?.headRadius ?? 0.12,
    handLen:    k?.L3 ?? k?.handLen ?? 0.10,
    tray:       Array.isArray(k?.tray) ? k.tray : [{ f: 0.20, r: 0.12 }, { f: 0.20, r: -0.12 }, { f: 0.21, r: 0.0 }],
  };
}

const WORLD = normalizeWorld(RAW_WORLD);
const KIN = normalizeKin(RAW_KIN);

/* ---------- Dynamic CSS Token Helpers (Zero Raw Hex in JS!) ---------- */
function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function parseColorRgb(str) {
  const c = new THREE.Color(str);
  return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)];
}

function rgbaFromVar(name, alpha) {
  const [r, g, b] = parseColorRgb(cssVar(name));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/* ---------- Procedural Studio Textures ---------- */
function createSoftShadowTexture(innerAlpha = 0.25) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, size * 0.06, size / 2, size / 2, size * 0.49);
  g.addColorStop(0, rgbaFromVar('--scene-shadow-ink', innerAlpha));
  g.addColorStop(0.48, rgbaFromVar('--scene-shadow-ink', innerAlpha * 0.44));
  g.addColorStop(1, rgbaFromVar('--scene-shadow-ink', 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function roundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const hw = w / 2, hh = h / 2;
  const rr = Math.min(r, hw, hh);
  s.moveTo(-hw + rr, -hh);
  s.lineTo(hw - rr, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + rr);
  s.lineTo(hw, hh - rr);
  s.quadraticCurveTo(hw, hh, hw - rr, hh);
  s.lineTo(-hw + rr, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - rr);
  s.lineTo(-hw, -hh + rr);
  s.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
  return s;
}

function makeRoundedBlock(w, h, d, r, bevel = 0.016) {
  const shape = roundedRectShape(
    Math.max(0.01, w - bevel * 2),
    Math.max(0.01, d - bevel * 2),
    Math.max(0.006, r - bevel)
  );
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.004, h - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  geo.computeBoundingBox();
  geo.translate(0, -geo.boundingBox.min.y, 0);
  geo.computeBoundingSphere();
  return geo;
}

function makeRoundedOutlinePoints(lengthX, widthZ, radius, segmentsPerCorner = 8) {
  const pts = [];
  const hx = lengthX / 2 - radius;
  const hz = widthZ / 2 - radius;
  const corners = [
    [hx, hz, 0, Math.PI / 2],
    [-hx, hz, Math.PI / 2, Math.PI],
    [-hx, -hz, Math.PI, Math.PI * 1.5],
    [hx, -hz, Math.PI * 1.5, Math.PI * 2],
  ];
  for (const [cx, cz, a0, a1] of corners) {
    for (let i = 0; i <= segmentsPerCorner; i++) {
      const a = lerp(a0, a1, i / segmentsPerCorner);
      pts.push(new THREE.Vector3(cx + Math.cos(a) * radius, 0, cz + Math.sin(a) * radius));
    }
  }
  pts.push(pts[0].clone());
  return pts;
}

function makeCirclePoints(radius, segments = 48) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
  }
  return pts;
}

/* ---------- Object Factory (Bottom at y = 0) ---------- */
function createObjectMesh(kind, materials, shadowTex, isGhost = false) {
  const spec = WORLD.objects[kind] || WORLD.objects.cube;
  const group = new THREE.Group();
  const mat = isGhost ? materials.ghostObj : (materials.obj[kind] || materials.obj.cube);

  let mesh;
  if (kind === 'cube') {
    const s = spec.r * 2;
    mesh = new THREE.Mesh(makeRoundedBlock(s, spec.h, s, 0.014, 0.009), mat);
  } else if (kind === 'cup') {
    const cupGroup = new THREE.Group();
    // Straight grip band at contact height, taper confined to the foot.
    const body = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0, 0), new THREE.Vector2(0.82 * spec.r, 0),
      new THREE.Vector2(spec.r, spec.h * 0.45), new THREE.Vector2(spec.r, spec.h),
    ], 32), mat);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(spec.r - 0.0045, 0.0045, 10, 24), mat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = spec.h - 0.003;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(spec.h * 0.24, 0.006, 8, 18, Math.PI), mat);
    handle.position.set(spec.r * 0.92, spec.h * 0.52, 0);
    handle.rotation.z = -Math.PI / 2;
    cupGroup.add(body, rim, handle);
    if (!isGhost) {
      const inner = new THREE.Mesh(new THREE.CircleGeometry(spec.r * 0.84, 20), materials.joint);
      inner.rotation.x = -Math.PI / 2;
      inner.position.y = spec.h + 0.001;
      cupGroup.add(inner);
    }
    mesh = cupGroup;
  } else if (kind === 'ball') {
    const ballGroup = new THREE.Group();
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(spec.r, 28, 22), mat);
    sphere.position.y = spec.r;
    ballGroup.add(sphere);
    if (!isGhost) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(spec.r - 0.003, 0.003, 8, 32), materials.wall);
      band.rotation.x = Math.PI / 2;
      band.position.y = spec.r;
      ballGroup.add(band);
    }
    mesh = ballGroup;
  } else {
    const canGroup = new THREE.Group();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(spec.r, spec.r, spec.h, 24), mat);
    cyl.position.y = spec.h / 2;
    canGroup.add(cyl);
    if (!isGhost) {
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(spec.r * 0.92, spec.r * 0.92, 0.006, 20), materials.trim);
      lid.position.y = spec.h - 0.002;
      canGroup.add(lid);
    }
    mesh = canGroup;
  }

  mesh.traverse(o => {
    if (o.isMesh && !isGhost) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  group.add(mesh);

  if (isGhost && kind === 'cube') {
    const s = spec.r * 2;
    const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(s, spec.h, s));
    const edgeMat = new THREE.LineBasicMaterial({ color: cssVar('--ink'), transparent: true, opacity: 0.30 });
    const wire = new THREE.LineSegments(edgeGeo, edgeMat);
    wire.position.y = spec.h / 2;
    group.add(wire);
  }

  let shadow = null;
  if (!isGhost) {
    shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(spec.r * 4.4, spec.r * 4.4),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.66, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.003;
    shadow.userData.ignoreRaycast = true;
    group.add(shadow);
  }

  return { group, shadow, height: spec.h };
}

/* ---------- Stance Footprint & Age-Fading Trace Builders ---------- */
function buildStanceFootprint(colorMat) {
  const group = new THREE.Group();
  const pts = makeRoundedOutlinePoints(KIN.baseLength, KIN.baseWidth, 0.11, 8);
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const outline = new THREE.Line(geo, colorMat);
  outline.computeLineDistances();
  group.add(outline);

  const frontX = KIN.baseLength / 2;
  const chevPts = [
    new THREE.Vector3(frontX - 0.075, 0, -0.068),
    new THREE.Vector3(frontX - 0.010, 0, 0),
    new THREE.Vector3(frontX - 0.075, 0, 0.068),
  ];
  const chevGeo = new THREE.BufferGeometry().setFromPoints(chevPts);
  const chevron = new THREE.Line(chevGeo, colorMat);
  chevron.computeLineDistances();
  group.add(chevron);

  return { group, outline, chevron, totalOutlinePts: pts.length };
}

function slicePathPoints(pts, u) {
  if (!pts || pts.length < 2) return [];
  if (u >= 0.999) return pts.map(p => new THREE.Vector3(p.x, 0, p.z));
  if (u <= 0.001) return [];

  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  }
  const total = cum[cum.length - 1];
  if (total < 1e-5) return [];
  const targetLen = total * clamp(u, 0, 1);

  const out = [new THREE.Vector3(pts[0].x, 0, pts[0].z)];
  for (let i = 1; i < pts.length; i++) {
    if (cum[i] < targetLen) {
      out.push(new THREE.Vector3(pts[i].x, 0, pts[i].z));
    } else {
      const segLen = Math.max(1e-5, cum[i] - cum[i - 1]);
      const t = (targetLen - cum[i - 1]) / segLen;
      out.push(new THREE.Vector3(lerp(pts[i - 1].x, pts[i].x, t), 0, lerp(pts[i - 1].z, pts[i].z, t)));
      break;
    }
  }
  return out;
}

function buildFadingFloorRibbon(points, nowT, baseColor, maxHalfWidth, maxAlpha = 0.86) {
  if (!points || points.length < 2) return new THREE.BufferGeometry();
  const fresh = [];
  for (const p of points) {
    const age = p.t !== undefined ? Math.max(0, nowT - p.t) : 0;
    if (age >= BASE_TRACE_SECS) continue;
    if (!fresh.length || Math.hypot(p.x - fresh[fresh.length - 1].x, p.z - fresh[fresh.length - 1].z) > 0.012) {
      fresh.push({ x: p.x, z: p.z, age });
    }
  }
  if (fresh.length < 2) return new THREE.BufferGeometry();

  const positions = [];
  const colors = [];
  const indices = [];
  const r = baseColor.r, g = baseColor.g, b = baseColor.b;

  for (let i = 0; i < fresh.length; i++) {
    const tPos = i / (fresh.length - 1);
    const life = clamp(1 - fresh[i].age / BASE_TRACE_SECS, 0, 1);
    const alpha = Math.pow(life, 0.95) * (0.38 + 0.62 * Math.pow(tPos, 0.5)) * maxAlpha;
    const hw = maxHalfWidth * (0.28 + 0.72 * tPos) * (0.35 + 0.65 * life);

    const prev = fresh[Math.max(0, i - 1)];
    const next = fresh[Math.min(fresh.length - 1, i + 1)];
    let tx = next.x - prev.x, tz = next.z - prev.z;
    const len = Math.hypot(tx, tz) || 1;
    tx /= len; tz /= len;
    const px = -tz, pz = tx;

    positions.push(
      fresh[i].x + px * hw, 0, fresh[i].z + pz * hw,
      fresh[i].x - px * hw, 0, fresh[i].z - pz * hw
    );
    colors.push(r, g, b, alpha, r, g, b, alpha);
    if (i > 0) {
      const idx = (i - 1) * 2;
      indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
  geo.setIndex(indices);
  return geo;
}

function buildFadingHandTube(points, nowT, baseColor, radius = 0.0068, maxAlpha = 0.92) {
  if (!points || points.length < 2) return new THREE.BufferGeometry();
  const fresh = [];
  for (const p of points) {
    const age = p.t !== undefined ? Math.max(0, nowT - p.t) : 0;
    if (age >= HAND_TRACE_SECS) continue;
    const prev = fresh[fresh.length - 1];
    if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y, p.z - prev.z) > 0.014) {
      fresh.push({ x: p.x, y: p.y, z: p.z, age });
    }
  }
  if (fresh.length < 2) return new THREE.BufferGeometry();

  const vecs = fresh.map(p => new THREE.Vector3(p.x, p.y, p.z));
  const curve = new THREE.CatmullRomCurve3(vecs, false, 'centripetal', 0.4);
  const radialSegs = 8;
  const tubularSegs = Math.min(96, Math.max(12, fresh.length * 3));
  const geo = new THREE.TubeGeometry(curve, tubularSegs, radius, radialSegs, false);

  const count = geo.attributes.position.count;
  const colors = new Float32Array(count * 4);
  const r = baseColor.r, g = baseColor.g, b = baseColor.b;
  const ringVerts = radialSegs + 1;

  for (let i = 0; i <= tubularSegs; i++) {
    const frac = i / tubularSegs;
    const fIdx = frac * (fresh.length - 1);
    const i0 = Math.floor(fIdx);
    const i1 = Math.min(fresh.length - 1, i0 + 1);
    const age = lerp(fresh[i0].age, fresh[i1].age, fIdx - i0);
    const life = clamp(1 - age / HAND_TRACE_SECS, 0, 1);
    const alpha = Math.pow(life, 1.5) * (0.20 + 0.80 * Math.pow(frac, 0.35)) * maxAlpha;

    for (let j = 0; j < ringVerts; j++) {
      const k = (i * ringVerts + j) * 4;
      if (k + 3 < colors.length) {
        colors[k] = r;
        colors[k + 1] = g;
        colors[k + 2] = b;
        colors[k + 3] = alpha;
      }
    }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 4));
  return geo;
}

// Copy each finished frame immediately. A paused card keeps its own pixels,
// with no full-page canvas, extra GL contexts or alpha over the HTML controls.
function sharedRenderer() {
  const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room,.04).texture;
  room.dispose();
  pmrem.dispose();
  const buffer = renderer.domElement;
  function draw(scene,camera,ctx) {
    const {width,height} = ctx.canvas;
    // A tablet can show the wide third card below two narrower ones.
    // Grow once, then change only the viewport between unequal cards.
    if (buffer.width < width || buffer.height < height) {
      renderer.setSize(Math.max(buffer.width,width),Math.max(buffer.height,height),false);
    }
    renderer.setViewport(0,0,width,height);
    renderer.render(scene,camera);
    ctx.drawImage(buffer,0,buffer.height-height,width,height,0,0,width,height);
  }
  return { environment, draw };
}

function initCard(stageCard, renderer) {
  const mode = stageCard.dataset.game;
  const pick = mode === 'pick';
  const viewport = stageCard.querySelector('.game-viewport');
  const canvas = viewport.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const poster = viewport.querySelector('.pick-poster');
  const queueLayer = viewport.querySelector('.queue-layer');
  const statusDot = viewport.querySelector('.pick-status-dot');
  const status = viewport.querySelector('.game-status');
  const statusLabel = status.querySelector('span');
  const stageHint = viewport.querySelector('.game-cue');
  const cursorReason = viewport.querySelector('.cursor-reason');
  const railCounts = stageCard.querySelector('.game-metric');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const disableAttract = new URLSearchParams(location.search).get('attract') === '0';
  const scene = new THREE.Scene();
  scene.environment = renderer.environment;
  scene.environmentIntensity = .39;
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 40);

  // Window dimensions in metres, including the shadow cast by the transom.
  const daylight = { left: -1.43, width: 0.955, rows: [[0.44, 1.02], [1.105, 1.98]], dx: 1.94, dz: 0.95 };
  const hemi = new THREE.HemisphereLight(cssVar('--scene-light-sky'), cssVar('--scene-light-ground'), 0.74);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(cssVar('--scene-light-key'), 1.58);
  keyLight.position.set(-daylight.dx, 1, -daylight.dz).multiplyScalar(3.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 1.0;
  keyLight.shadow.camera.far = 16;
  keyLight.shadow.camera.left = -3.8;
  keyLight.shadow.camera.right = 3.8;
  keyLight.shadow.camera.top = 3.2;
  keyLight.shadow.camera.bottom = -3.0;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.normalBias = 0.003;
  keyLight.shadow.radius = 3.8;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(cssVar('--scene-light-fill'), 0.87);
  fillLight.position.set(4.4, 3.2, 2.8);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(cssVar('--scene-light-rim'), 0.42);
  rimLight.position.set(-1.8, 3.6, 4.0);
  scene.add(rimLight);

  const shadowTex = createSoftShadowTexture(0.32);
  const materials = {
    wall: new THREE.MeshStandardMaterial({ color: cssVar('--scene-wall'), roughness: 0.88, metalness: 0.0 }),
    trim: new THREE.MeshStandardMaterial({ color: cssVar('--scene-trim'), roughness: 0.46, metalness: 0.10 }),
    joint: new THREE.MeshStandardMaterial({ color: cssVar('--scene-joint'), roughness: 0.36, metalness: 0.42 }),
    obj: {
      cube: new THREE.MeshPhysicalMaterial({ color: cssVar('--obj-obs'), roughness: 0.36, clearcoat: 0.25 }),
      cup:  new THREE.MeshPhysicalMaterial({ color: cssVar('--obj-reason'), roughness: 0.36, clearcoat: 0.26 }),
      ball: new THREE.MeshPhysicalMaterial({ color: cssVar('--obj-act'), roughness: 0.34, clearcoat: 0.30 }),
      can:  new THREE.MeshPhysicalMaterial({ color: cssVar('--obj-model'), roughness: 0.36, clearcoat: 0.25 }),
    },
    ghostObj: new THREE.MeshPhysicalMaterial({
      color: cssVar('--obj-obs'), roughness: 0.42, clearcoat: 0.2, transparent: true, opacity: 0.72, depthWrite: false,
    }),
  };

  const studio = buildRoom(WORLD, cssVar, makeRoundedBlock, shadowTex, daylight);
  scene.add(studio.root);

  const morphi = buildMorphi(KIN, cssVar, shadowTex);
  scene.add(morphi.root);

  const objectsGroup = new THREE.Group();
  scene.add(objectsGroup);
  const objectPool = new Map();

  const overlays = new THREE.Group();
  scene.add(overlays);

  // Hover Valid
  const validRingMat = new THREE.MeshBasicMaterial({ color: cssVar('--ink'), transparent: true, opacity: 0.86, depthWrite: false });
  const validRing = new THREE.Mesh(new THREE.RingGeometry(0.072, 0.085, 40), validRingMat);
  validRing.rotation.x = -Math.PI / 2;
  validRing.position.y = 0.005;
  validRing.visible = false;
  overlays.add(validRing);

  const hoverGhostGroup = new THREE.Group();
  hoverGhostGroup.visible = false;
  overlays.add(hoverGhostGroup);
  const ghostMeshes = {};
  if (pick) for (const kind of OBJECT_KINDS) {
    const g = createObjectMesh(kind, materials, shadowTex, true);
    g.group.visible = false;
    hoverGhostGroup.add(g.group);
    ghostMeshes[kind] = g;
  }

  const hoverPlanLineMat = new THREE.LineDashedMaterial({
    color: cssVar('--planning'), dashSize: 0.055, gapSize: 0.042, transparent: true, opacity: 0.66,
  });
  const hoverStance = buildStanceFootprint(hoverPlanLineMat);
  hoverStance.group.position.y = 0.005;
  hoverStance.group.visible = false;
  overlays.add(hoverStance.group);

  const hoverPathLine = new THREE.Line(new THREE.BufferGeometry(), hoverPlanLineMat);
  hoverPathLine.position.y = 0.005;
  hoverPathLine.visible = false;
  overlays.add(hoverPathLine);

  // Hover Invalid
  const invalidRingGroup = new THREE.Group();
  invalidRingGroup.position.y = 0.005;
  invalidRingGroup.visible = false;
  overlays.add(invalidRingGroup);

  const invalidRingMat = new THREE.LineDashedMaterial({
    color: cssVar('--faint'), dashSize: 0.032, gapSize: 0.024, transparent: true, opacity: 0.85,
  });
  const invalidCircle = new THREE.Line(new THREE.BufferGeometry().setFromPoints(makeCirclePoints(0.092, 40)), invalidRingMat);
  invalidCircle.computeLineDistances();
  const invalidSlashMat = new THREE.LineBasicMaterial({ color: cssVar('--faint'), transparent: true, opacity: 0.72 });
  const invalidSlash = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.062, 0, -0.062), new THREE.Vector3(0.062, 0, 0.062)]),
    invalidSlashMat
  );
  invalidRingGroup.add(invalidCircle, invalidSlash);

  // Active Target Plan (draws on during plan phase)
  const activePlanMat = new THREE.LineDashedMaterial({
    color: cssVar('--planning'), dashSize: 0.058, gapSize: 0.038, transparent: true, opacity: 0.84,
  });
  const activeStance = buildStanceFootprint(activePlanMat);
  activeStance.group.position.y = 0.006;
  activeStance.group.visible = false;
  overlays.add(activeStance.group);

  const activePathLine = new THREE.Line(new THREE.BufferGeometry(), activePlanMat);
  activePathLine.position.y = 0.006;
  activePathLine.visible = false;
  overlays.add(activePathLine);

  const targetRingMat = new THREE.MeshBasicMaterial({ color: cssVar('--accent'), transparent: true, opacity: 0.86, depthWrite: false });
  const targetRing = new THREE.Mesh(new THREE.RingGeometry(0.088, 0.103, 40), targetRingMat);
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.position.y = 0.005;
  targetRing.visible = false;
  overlays.add(targetRing);
  const successRing = new THREE.Mesh(new THREE.RingGeometry(.13,.146,48),
    new THREE.MeshBasicMaterial({color:cssVar('--controlling'),transparent:true,depthWrite:false}));
  successRing.visible = false;
  overlays.add(successRing);
  let successT = -Infinity, successPoint = null, lastPhase = null;

  // Age-fading traces
  const baseTraceColor = new THREE.Color(cssVar('--trace-base') || cssVar('--controlling'));
  const baseTraceMat = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false,
  });
  const baseTraceMesh = new THREE.Mesh(new THREE.BufferGeometry(), baseTraceMat);
  baseTraceMesh.position.y = 0.007;
  overlays.add(baseTraceMesh);

  const handTraceColor = new THREE.Color(cssVar('--trace-hand') || cssVar('--accent'));
  const handTraceMat = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false,
  });
  const handTraceMesh = new THREE.Mesh(new THREE.BufferGeometry(), handTraceMat);
  overlays.add(handTraceMesh);

  // 1px ink drop ripple pool (0.6 s fade)
  const rippleGeo = new THREE.BufferGeometry().setFromPoints(makeCirclePoints(0.065, 48));
  const ripples = Array.from({ length: 4 }, () => {
    const mat = new THREE.LineBasicMaterial({ color: cssVar('--ink'), transparent: true, opacity: 0, depthWrite: false });
    const line = new THREE.Line(rippleGeo, mat);
    line.position.y = 0.0055;
    line.visible = false;
    overlays.add(line);
    return { line, mat, age: 99 };
  });
  let nextRippleIdx = 0;

  function spawnInkRipple(x, z) {
    const rp = ripples[nextRippleIdx++ % ripples.length];
    rp.line.position.set(x, 0.0055, z);
    rp.line.scale.setScalar(1);
    rp.mat.opacity = 0.65;
    rp.line.visible = true;
    rp.age = 0;
  }

  const co = pick ? createCoordinator({seed:42}) : null;

  const ui = {
    nextKindIdx: 0,
    hasUserInteracted: false,
    inView: false,
    inFocus: false,
    flashInvalidUntil: 0,
    planTargetId: null,
    planStartT: 0,
    hover: { active: false, clientX: 0, clientY: 0, worldX: 0, worldZ: 0, result: null },
  };

  const camRig = { aspect: 1, action: 0, speed: 0 };

  function currentNextKind() {
    return OBJECT_KINDS[ui.nextKindIdx % OBJECT_KINDS.length];
  }

  function nextKindColorVar(kind) {
    if (kind === 'cup') return '--obj-reason';
    if (kind === 'ball') return '--obj-act';
    if (kind === 'can') return '--obj-model';
    return '--obj-obs';
  }

  let lastTs = performance.now();
  let rafId = null;
  let frames = 0, dirty = true;
  let lastState = null;

  /* ---------- Floor-vs-Architecture Raycasting (Walls & Furniture Block Clicks) ---------- */
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const envRayTargets = [studio.floorHit, ...studio.blocking];

  function raycastFloorStrict(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return null;

    scene.updateMatrixWorld(true);
    pointerNdc.x = ((clientX - r.left) / r.width) * 2 - 1;
    pointerNdc.y = -((clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);

    const hit = raycaster.intersectObjects(envRayTargets, false)[0];
    if (hit?.object === studio.floorHit) return { x: hit.point.x, z: hit.point.z };

    // With the shallower idle lens, a ray through the torso can now end
    // above the floor on the back wall. Preserve through-robot drops only
    // when the robot actually covers that part of the wall or furniture.
    const body = raycaster.intersectObject(morphi.root, true).find(h => !h.object.userData.ignoreRaycast);
    if (!body || !lastState || (hit && body.distance >= hit.distance)) return null;
    const { x, z } = lastState.base, dir = raycaster.ray.direction;
    const horizontal = Math.hypot(dir.x, dir.z);
    for (const distance of [0.94, 0.68, 0.50]) {
      const behind = { x: x + distance * dir.x / horizontal, z: z + distance * dir.z / horizontal };
      const { reason } = co.preview(behind);
      if (reason !== 'outside' && reason !== 'furniture') return behind;
    }
    return null;
  }

  function clearHoverVisuals() {
    ui.hover.active = false;
    ui.hover.result = null;
    co?.lookAt(null);
    viewport.classList.remove('floor-valid','floor-blocked');
    validRing.visible = false;
    hoverGhostGroup.visible = false;
    hoverStance.group.visible = false;
    hoverPathLine.visible = false;
    invalidRingGroup.visible = false;
    cursorReason?.classList.remove('visible');
  }

  function positionCursorReason(clientX, clientY, text) {
    const r = viewport.getBoundingClientRect();
    cursorReason.textContent = text;
    cursorReason.classList.add('visible');
    const localX = clientX - r.left;
    const localY = clientY - r.top;
    const tipW = cursorReason.offsetWidth || 130;
    const tipH = cursorReason.offsetHeight || 22;
    let tx = localX + 14;
    let ty = localY - tipH - 10;
    if (tx + tipW > r.width - 10) tx = localX - tipW - 14;
    if (tx < 10) tx = 10;
    if (ty < 36) ty = localY + 18;
    if (ty + tipH > r.height - 10) ty = r.height - tipH - 10;
    cursorReason.style.transform = `translate(${Math.round(tx)}px, ${Math.round(ty)}px)`;
  }

  function applyHoverAt(worldX, worldZ, clientX, clientY) {
    const res = co.preview({ x: worldX, z: worldZ });
    ui.hover.active = true;
    ui.hover.worldX = worldX;
    ui.hover.worldZ = worldZ;
    ui.hover.clientX = clientX;
    ui.hover.clientY = clientY;
    ui.hover.result = res;
    viewport.classList.toggle('floor-blocked',!res.ok);

    if (res.ok) {
      if (co.lookAt) co.lookAt({ x: worldX, y: 0.06, z: worldZ });
      viewport.classList.add('floor-valid');
      invalidRingGroup.visible = false;
      cursorReason?.classList.remove('visible');

      validRing.position.set(worldX, 0.005, worldZ);
      validRing.visible = true;

      const kind = currentNextKind();
      materials.ghostObj.color.set(cssVar(nextKindColorVar(kind)));
      for (const k of OBJECT_KINDS) ghostMeshes[k].group.visible = (k === kind);
      hoverGhostGroup.position.set(worldX, 0.004, worldZ);
      hoverGhostGroup.visible = true;

      if (res.stance) {
        hoverStance.group.position.set(res.stance.x, 0.005, res.stance.z);
        hoverStance.group.rotation.y = -res.stance.yaw;
        hoverStance.group.visible = true;
      } else {
        hoverStance.group.visible = false;
      }

      if (res.path && res.path.length >= 2) {
        const pts = res.path.map(p => new THREE.Vector3(p.x, 0, p.z));
        hoverPathLine.geometry.dispose();
        hoverPathLine.geometry = new THREE.BufferGeometry().setFromPoints(pts);
        hoverPathLine.computeLineDistances();
        hoverPathLine.visible = true;
      } else {
        hoverPathLine.visible = false;
      }
    } else {
      viewport.classList.remove('floor-valid');
      validRing.visible = false;
      hoverGhostGroup.visible = false;
      hoverStance.group.visible = false;
      hoverPathLine.visible = false;

      invalidRingGroup.position.set(worldX, 0.005, worldZ);
      invalidRingGroup.visible = true;
      positionCursorReason(clientX, clientY, localizeReason(res.reason));
    }
  }

  function triggerDropAt(worldX, worldZ, isUser = true, clientX = null, clientY = null) {
    const kind = currentNextKind();
    const res = co.drop({ x: worldX, z: worldZ, kind });
    if (res.ok) {
      ui.nextKindIdx = (ui.nextKindIdx + 1) % OBJECT_KINDS.length;
      if (isUser) {
        spawnInkRipple(worldX, worldZ);
        render();
      }
      if (ui.hover.active) {
        applyHoverAt(ui.hover.worldX, ui.hover.worldZ, ui.hover.clientX, ui.hover.clientY);
      }
      return true;
    } else if (isUser && clientX !== null && clientY !== null) {
      invalidRingGroup.position.set(worldX, 0.005, worldZ);
      invalidRingGroup.visible = true;
      positionCursorReason(clientX, clientY, localizeReason(res.reason));
      ui.flashInvalidUntil = performance.now() + 1500;
    }
    return false;
  }

  const hint = pick ? addHeroHint({viewport,capacity:KIN.tray.length,camera,preview:co.preview}) : null;
  const games = pick ? null : addGame({
    card:stageCard,viewport,scene,studio,css:cssVar,camera,render,takeOver,
  });
  let downInfo = null;

  if (pick) {
    viewport.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      dirty = true;
      const hit = raycastFloorStrict(e.clientX, e.clientY);
      if (!hit) {
        clearHoverVisuals();
        return;
      }
      applyHoverAt(hit.x, hit.z, e.clientX, e.clientY);
    });

    viewport.addEventListener('pointerleave', () => { clearHoverVisuals(); dirty = true; });

    viewport.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (!e.isPrimary) return;
      downInfo = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
    });

    viewport.addEventListener('pointerup', e => {
      if (!downInfo || e.pointerId !== downInfo.id) return;
      const isTap = Math.hypot(e.clientX - downInfo.x, e.clientY - downInfo.y) <= 8 && (performance.now() - downInfo.t) <= 300;
      downInfo = null;
      if (!isTap) return;

      const hit = raycastFloorStrict(e.clientX, e.clientY);
      if (!hit) return;
      triggerDropAt(hit.x, hit.z, true, e.clientX, e.clientY);
    });

    viewport.addEventListener('pointercancel', () => { downInfo = null; });
  }

  const RANDOM_SPOTS = [
    [0.55, 0.45], [0.95, 0.78], [-0.15, -0.52], [1.38, 0.42],
    [-1.42, -0.22], [0.25, 0.92], [1.78, 0.68], [-0.42, -0.88],
    [0.48, -0.36], [-1.32, 0.90],
  ];

  function dropAtRandomValidSpot(isUser) {
    const startIdx = Math.floor(Math.random() * RANDOM_SPOTS.length);
    for (let i = 0; i < RANDOM_SPOTS.length; i++) {
      const [bx, bz] = RANDOM_SPOTS[(startIdx + i) % RANDOM_SPOTS.length];
      const x = clamp(bx + (Math.random() - 0.5) * 0.34, WORLD.floor.minX + 0.35, WORLD.floor.maxX - 0.35);
      const z = clamp(bz + (Math.random() - 0.5) * 0.30, WORLD.floor.minZ + 0.35, WORLD.floor.maxZ - 0.35);
      if (co.preview({ x, z }).ok) return triggerDropAt(x, z, isUser);
    }
    return false;
  }

  let demoTime = -({pick:.5,fridge:1.8,wipe:3.2})[mode];
  let demonstrating = false;
  let rest = 0;

  function reset() {
    downInfo = null;
    co?.reset();
    games?.reset();
    clearHoverVisuals();
    ui.planTargetId = null;
    ui.nextKindIdx = 0;
    ui.flashInvalidUntil = 0;
    for (const rp of ripples) { rp.age = 99; rp.line.visible = false; }
    successT = -Infinity;
    lastPhase = null;
    camRig.action = camRig.speed = 0;
    dirty = true;
  }

  function takeOver() {
    if (ui.hasUserInteracted) return;
    ui.hasUserInteracted = true;
    // Keep the door exactly under the pointer. Clear demo jobs on the other
    // cards so a first click always starts the visitor's own pick or wipe.
    if (demonstrating && mode !== 'fridge') reset();
    demonstrating = false;
    status.setAttribute('aria-live','polite');
    render();
  }
  stageCard.addEventListener('pointerdown', takeOver, {capture:true});
  stageCard.addEventListener('keydown', takeOver, {capture:true});
  stageCard.addEventListener('focusin',takeOver);
  stageCard.querySelector('.game-reset-btn').addEventListener('click',() => {
    takeOver();
    reset();
    render();
  });
  if (pick) stageCard.querySelector('.game-cta-btn').addEventListener('click',() => {
    takeOver();
    dropAtRandomValidSpot(true);
  });

  function runDemo(dt) {
    if (ui.hasUserInteracted || disableAttract || motion.matches || !ui.inFocus) return dt;
    demoTime += dt;
    if (demoTime < 0) return dt;
    if (!demonstrating) {
      demonstrating = true;
      status.setAttribute('aria-live','off');
      if (pick) triggerDropAt(1.08,-.32,false);
      else if (mode === 'wipe') games.sweep();
    } else {
      if (mode === 'fridge') {
        const u = clamp(Math.min(demoTime/3,(6.5-demoTime)/2.5),0,1);
        games.setAngle(FRIDGE.max * u*u*(3-2*u));
      }
      const ended = pick ? lastState?.phase === 'idle' :
        mode === 'fridge' ? demoTime >= 6.5 : lastState?.phase === 'complete';
      if (ended) rest += dt;
      if (rest >= (mode === 'fridge' ? .01 : 1.2)) {
        reset();
        demonstrating = false;
        demoTime = -3.5;
        rest = 0;
      }
    }
    return mode === 'fridge' ? dt : dt*1.8;
  }

  function render() {
    dirty = true;
    if (motion.matches && ui.inView && !document.hidden) settle();
  }

  function refreshTheme() {
    hemi.color.set(cssVar('--scene-light-sky'));
    hemi.groundColor.set(cssVar('--scene-light-ground'));
    keyLight.color.set(cssVar('--scene-light-key'));
    fillLight.color.set(cssVar('--scene-light-fill'));
    rimLight.color.set(cssVar('--scene-light-rim'));
    studio.recolor();
    games?.recolor();
    morphi.recolor();

    traceAngle = null;
    baseTraceColor.set(cssVar('--trace-base') || cssVar('--controlling'));
    handTraceColor.set(cssVar('--trace-hand') || cssVar('--accent'));
    targetRingMat.color.set(cssVar('--accent'));
    successRing.material.color.copy(baseTraceColor);
    hoverPlanLineMat.color.set(cssVar('--planning'));
    activePlanMat.color.copy(hoverPlanLineMat.color);
    validRingMat.color.set(cssVar('--ink'));
    render();
  }
  let themeFrame = 0;
  function scheduleTheme() {
    if (themeFrame) return;
    themeFrame = requestAnimationFrame(() => {
      themeFrame = 0;
      refreshTheme();
    });
  }
  window.addEventListener('mm:themechange',scheduleTheme);
  new MutationObserver(scheduleTheme).observe(document.documentElement,{attributeFilter:['data-theme']});

  // Listen to live language changes dispatched by app.js
  window.addEventListener('mm:langchange', () => {
    if (lastState) {
      syncHud(lastState);
      if (!lastState.mode) syncObjectsAndQueue(lastState);
      else games.positionTarget(lastState,demonstrating);
    }
    if (ui.hover.active && ui.hover.result && !ui.hover.result.ok) {
      positionCursorReason(ui.hover.clientX, ui.hover.clientY, localizeReason(ui.hover.result.reason));
    }
  });

  // Long axis into the room. An orthographic lens preserves the apparent
  // size of the robot and keeps the entire floor open for taps, even on a
  // narrow screen. During a pick, ease up to see over the wrist and tray.
  function updateCameraFollow(state, dt, snap = false) {
    const goal = state.target && (!state.mode || state.phase !== 'plan') ? 1 : 0;
    const rig = camRig;
    if (snap) {
      rig.action = goal;
      rig.speed = 0;
    } else {
      const w = 3.7, error = rig.action - goal, decay = Math.exp(-w * dt);
      const d = rig.speed + w * error;
      rig.action = goal + (error + d * dt) * decay;
      rig.speed = (rig.speed - w * d * dt) * decay;
    }
    const door = state.mode === 'fridge', wipe = state.mode === 'wipe';
    const azimuth = THREE.MathUtils.degToRad(door ? 72 : wipe ? -52 : lerp(12,23,rig.action));
    const elevation = THREE.MathUtils.degToRad(door ? 18 : wipe ? lerp(23,27,rig.action) :
      lerp(rig.narrow ? 15 : 16.2,24,rig.action));
    const ca = Math.cos(azimuth), sa = Math.sin(azimuth);
    const ce = Math.cos(elevation), se = Math.sin(elevation);
    const fl = WORLD.floor;
    const width = fl.width * sa + fl.depth * ca + 0.18;
    const nearEdge = (fl.width * ca + fl.depth * sa) * se * 0.5;
    const depth = (state.base.x - fl.cx) * ca + (state.base.z - fl.cz) * sa;
    // Reserve headroom near the far wall without sending the near corners
    // below the frame. Estimate against a standing robot to avoid zoom bob.
    const headTop = 1.36 * ce - depth * se;
    const headSpace = rig.narrow ? 0.34 : 0.39;
    const footSpace = rig.narrow ? 0.38 : 0.41;
    const height = door ? Math.max(2.86,3.75/rig.aspect) : wipe ? Math.max(2.85,4.43/rig.aspect) :
      Math.max(width / rig.aspect, (nearEdge + headTop) / (headSpace + footSpace));
    const shift = clamp(lerp(0.50, 0.34, rig.action) * ce, headTop - headSpace * height, footSpace * height - nearEdge);
    const y = door ? .85 : wipe ? .54 : shift / ce;
    const x = door ? .02 : wipe ? -.30 : fl.cx;
    const z = door ? -.36 : fl.cz;
    camera.left = -height * rig.aspect / 2;
    camera.right = -camera.left;
    camera.top = height / 2;
    camera.bottom = -camera.top;
    camera.position.set(x + 10 * ca * ce, y + 10 * se, z + 10 * sa * ce);
    camera.lookAt(x, y, z);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }

  function resize() {
    const r = viewport.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    const scale = Math.min(devicePixelRatio || 1,1.75);
    canvas.width = Math.round(w*scale);
    canvas.height = Math.round(h*scale);
    ctx.globalCompositeOperation = 'copy';
    dirty = true;
    camRig.aspect = w / h;
    camRig.narrow = w < 460;
    if (lastState && ui.inView && !document.hidden) renderOneFrame(0,performance.now());
  }
  new ResizeObserver(resize).observe(viewport);
  resize();

  /* ---------- Render STATE Snapshot ---------- */
  const _projVec = new THREE.Vector3();
  const queueBadges = new Map();

  function syncObjectsAndQueue(state) {
    const activeIds = new Set();
    const waitingFloor = [];
    let stowedCount = 0;

    for (const obj of state.objects || []) {
      if (obj.gone) continue;
      activeIds.add(obj.id);
      if (obj.stowed) stowedCount++;
      if (!obj.held && !obj.stowed) waitingFloor.push(obj);

      let rec = objectPool.get(obj.id);
      if (!rec) {
        const entry = createObjectMesh(obj.kind, materials, shadowTex, false);
        objectsGroup.add(entry.group);
        rec = { entry, kind: obj.kind };
        objectPool.set(obj.id, rec);
      }

      rec.entry.group.position.copy(obj.pos);
      rec.entry.group.rotation.set(0, -(obj.yaw || 0), 0);
      if (obj.stowed) morphi.seatOnTray(rec.entry.group);
      if (rec.entry.shadow) {
        const lift = Math.max(0, obj.pos.y);
        const shadowScale = clamp(1 - lift * 1.9, 0.55, 1);
        rec.entry.shadow.visible = !obj.held && !obj.stowed;
        rec.entry.shadow.scale.setScalar(shadowScale);
        rec.entry.shadow.position.y = 0.003 - lift;
      }
    }

    for (const [id, rec] of objectPool.entries()) {
      if (!activeIds.has(id)) {
        objectsGroup.remove(rec.entry.group);
        rec.entry.group.traverse(node => node.geometry?.dispose());
        rec.entry.shadow?.material.dispose();
        objectPool.delete(id);
      }
    }

    const activeTargetObj = state.target
      ? (state.objects || []).find(o => o.id === state.target.id && !o.held && !o.stowed && !o.gone)
      : null;
    if (activeTargetObj) {
      targetRing.position.set(activeTargetObj.pos.x, 0.005, activeTargetObj.pos.z);
      targetRingMat.opacity = lerp(0.86, 0.10, state.gripper.closure);
      targetRing.visible = true;
    } else {
      targetRing.visible = false;
    }

    const vw = viewport.clientWidth || 1;
    const vh = viewport.clientHeight || 1;
    const liveQueueIds = new Set();
    let queuedCount = 0;

    for (const obj of waitingFloor) {
      const qNum = obj.queued || 0;
      if (qNum > 0) {
        queuedCount++;
        liveQueueIds.add(obj.id);
        let el = queueBadges.get(obj.id);
        if (!el) {
          el = document.createElement('span');
          el.className = 'queue-badge';
          queueLayer.appendChild(el);
          queueBadges.set(obj.id, el);
        }
        el.textContent = String(qNum);

        const spec = WORLD.objects[obj.kind] || WORLD.objects.cube;
        _projVec.set(obj.pos.x, obj.pos.y + spec.h + 0.075, obj.pos.z);
        _projVec.project(camera);
        const sx = (_projVec.x * 0.5 + 0.5) * vw;
        const sy = (-_projVec.y * 0.5 + 0.5) * vh;
        el.style.transform = `translate(${Math.round(sx)}px, ${Math.round(sy)}px) translate(-50%, -100%)`;
      }
    }

    for (const [id, el] of queueBadges.entries()) {
      if (!liveQueueIds.has(id)) {
        el.remove();
        queueBadges.delete(id);
      }
    }

    hint?.count(stowedCount);
    if (railCounts) {
      const text = gameCopy().queue + ' ' + queuedCount + '/' + WORLD.maxQueue;
      if (railCounts.textContent !== text) railCounts.textContent = text;
    }
  }

  let traceAngle;
  function syncPlanAndTraces(state) {
    if (mode === 'fridge') {
      // Keep the diagnostic paths visible even when the arm passes in
      // front of its own trail, and only rebuild them while the door moves.
      if (traceAngle === state.angle) return;
      traceAngle = state.angle;
      baseTraceMat.depthTest = handTraceMat.depthTest = false;
      baseTraceMesh.renderOrder = handTraceMesh.renderOrder = 8;
    }
    const showPlan = Boolean(state.target && (state.phase === 'plan' || state.phase === 'approach' || state.phase === 'reach'));

    const tid = state.target ? state.target.id : null;
    if (tid !== ui.planTargetId) {
      ui.planTargetId = tid;
      ui.planStartT = state.t ?? 0;
    }

    const planElapsed = state.phase === 'plan' ? Math.max(0, (state.t ?? 0) - ui.planStartT) : 1.0;
    const pathDrawU = state.phase === 'plan' ? easeOutCubic(planElapsed / 0.28) : 1.0;
    const stanceDrawU = state.phase === 'plan' ? easeOutCubic((planElapsed - 0.14) / 0.26) : 1.0;

    if (showPlan && state.target.stance && stanceDrawU > 0.01) {
      activeStance.group.position.set(state.target.stance.x, 0.006, state.target.stance.z);
      activeStance.group.rotation.y = -state.target.stance.yaw;
      activeStance.group.visible = true;

      const drawCount = Math.max(2, Math.round(activeStance.totalOutlinePts * stanceDrawU));
      activeStance.outline.geometry.setDrawRange(0, drawCount);
      activeStance.chevron.visible = stanceDrawU > 0.72;

      const dStance = Math.hypot(state.base.x - state.target.stance.x, state.base.z - state.target.stance.z);
      activePlanMat.opacity = state.phase === 'plan'
        ? lerp(0.35, 0.88, stanceDrawU)
        : clamp(0.32 + dStance * 0.55, 0.32, 0.78);
    } else {
      activeStance.group.visible = false;
    }

    if (showPlan && state.target.path && state.target.path.length >= 2 && pathDrawU > 0.02) {
      const sliced = slicePathPoints(state.target.path, pathDrawU);
      if (sliced.length >= 2) {
        activePathLine.geometry.dispose();
        activePathLine.geometry = new THREE.BufferGeometry().setFromPoints(sliced);
        activePathLine.computeLineDistances();
        activePathLine.visible = true;
      } else {
        activePathLine.visible = false;
      }
    } else {
      activePathLine.visible = false;
    }

    const nowT = state.t ?? 0;
    baseTraceMesh.geometry.dispose();
    baseTraceMesh.geometry = buildFadingFloorRibbon(state.trace?.base, nowT, baseTraceColor, mode === 'fridge' ? .044 : state.mode ? .038 : .026, .91);

    // Do not leave a bright detached arc after the hand moves to the tray.
    const tail = state.trace?.hand?.at(-1);
    const stowAge = state.phase === 'stow' && tail ? nowT - tail.t : 0;
    handTraceMat.opacity = 1 - THREE.MathUtils.smoothstep(stowAge, 0, 1.25);
    handTraceMesh.geometry.dispose();
    handTraceMesh.geometry = buildFadingHandTube(state.trace?.hand, nowT, handTraceColor, mode === 'fridge' ? .014 : state.mode ? .0095 : .0066, .90);
  }

  function syncHud(state) {
    const p = clamp(state.pac?.planning ?? 0, 0, 1);
    const a = clamp(state.pac?.acting ?? 0, 0, 1);
    const c = clamp(state.pac?.controlling ?? 0, 0, 1);

    const idle = state.phase === 'idle';
    if (pick) stageHint.classList.toggle('hidden', !idle && !demonstrating);
    if (stageCard.dataset.gamePhase !== state.phase) stageCard.dataset.gamePhase = state.phase;
    const age = state.t - successT;
    const success = age >= 0 && age < 2.2 && (state.phase === 'complete' || (pick && state.phase === 'idle'));
    status.classList.toggle('is-idle',idle && !success);
    status.classList.toggle('is-success',success);
    const t = gameCopy();
    let phaseLabel = state.mode ? gamePhase(state) : idle ? t.tryIt : localizePhaseLabel(state.label);
    if (demonstrating && !success) phaseLabel = t.demo;
    else if (success) {
      const value = state.mode === 'fridge' ? Math.round(state.angle*180/Math.PI) : state.length?.toFixed(1);
      phaseLabel = t[(state.mode || 'pick')+'Success'].replace('{n}',value);
    }
    successRing.visible = success && age < .6 && !motion.matches;
    if (successRing.visible) {
      successRing.position.copy(successPoint);
      successRing.quaternion.copy(camera.quaternion);
      successRing.scale.setScalar(.5 + 1.4*easeOutCubic(age/.6));
      successRing.material.opacity = .9*(1-age/.6);
    }
    if (statusLabel && statusLabel.textContent !== phaseLabel) statusLabel.textContent = phaseLabel;
    if (statusDot) {
      let layer = '';
      if (state.phase === 'grasp') layer = 'accent';
      else if (Math.max(p, a, c) >= 0.25) {
        if (p >= a && p >= c) layer = 'planning';
        else if (a >= p && a >= c) layer = 'acting';
        else layer = 'controlling';
      }
      if (layer) statusDot.setAttribute('data-layer', layer);
      else statusDot.removeAttribute('data-layer');
    }
  }

  /* ---------- Main Animation Loop (Paused Off-Screen & Hidden) ---------- */
  function renderOneFrame(dt, nowMs, snapCam = false) {
    dirty = false;
    const elapsed = runDemo(dt);
    const state = pick ? co.update(elapsed) : games.update(elapsed);
    if (mode === 'fridge' && state.phase !== 'complete') successT = -Infinity;
    if ((state.phase === 'complete' && lastPhase !== 'complete') || (state.phase === 'idle' && lastPhase === 'stow')) {
      successT = state.t;
      successPoint = state.mode ? state.tool : state.objects.filter(o => o.stowed).at(-1)?.pos || state.tool;
    }
    lastPhase = state.phase;
    lastState = state;

    for (const rp of ripples) {
      if (rp.age < 0.60) {
        rp.age += dt;
        const u = clamp(rp.age / 0.60, 0, 1);
        rp.line.scale.setScalar(1 + easeOutCubic(u) * 3.2);
        rp.mat.opacity = (1 - u) * (1 - u) * 0.65;
        rp.line.visible = u < 1;
      }
    }

    if (ui.flashInvalidUntil > 0 && nowMs > ui.flashInvalidUntil && !ui.hover.active) {
      ui.flashInvalidUntil = 0;
      invalidRingGroup.visible = false;
      cursorReason?.classList.remove('visible');
    }

    // Freeze the facial clock in reduced motion, including the first blink.
    morphi.applyState(motion.matches ? { ...state, t: 1 } : state, camera.position);
    updateCameraFollow(state, dt, snapCam);
    if (pick) syncObjectsAndQueue(state);
    syncPlanAndTraces(state);
    syncHud(state);
    if (pick) hint.frame(state);
    else games.positionTarget(state,demonstrating);
    renderer.draw(scene,camera,ctx);
    if (!frames && poster) poster.classList.add('hidden');
    frames++;
  }

  // Pause the unvisited demo on one representative pose. The first real
  // interaction takes over exactly as in a moving demo.
  function previewStill() {
    if (!demonstrating) {
      demonstrating = true;
      status.setAttribute('aria-live','off');
      if (mode === 'fridge') games.setAngle(FRIDGE.max*.8);
      else if (pick) {
        triggerDropAt(1.08,-.32,false);
        for (let i=0;i<340;i++) if (co.update(.04).phase === 'grasp') break;
      } else {
        games.sweep();
        for (let i=0;i<340;i++) if (games.update(.04).progress >= .5) break;
      }
    }
    renderOneFrame(0,performance.now(),true);
  }

  // Under reduced motion, only paint settled poses. Direct manipulation
  // still follows the pointer and arrow keys one input event at a time.
  function settle() {
    if (!ui.hasUserInteracted && !disableAttract) return previewStill();
    const before = co?.state;
    if (games?.active()) {
      for (let i=0;i<600 && games.active();i++) games.update(.04);
      for (let i=0;i<16;i++) games.update(.04);
    } else if (pick && (before.phase !== 'idle' || before.objects.some(o => !o.stowed))) {
      for (let i=0;i<2400;i++) if (co.update(.05).phase === 'idle') break;
      for (let i=0;i<120;i++) co.update(.05);
      lastPhase = 'stow';
    }
    renderOneFrame(0,performance.now(),true);
  }

  function frameLoop(now) {
    if (!ui.inView || document.hidden) {
      rafId = null;
      return;
    }
    // A preference change and a previously scheduled frame can land together.
    if (motion.matches) {
      rafId = null;
      return settle();
    }
    const elapsed = now-lastTs;
    const resting = lastState && (lastState.phase === 'idle' || lastState.phase === 'complete') &&
      lastState.t-successT > 2.3 && !demonstrating && !ui.hover.active && (!pick || camRig.action < .001);
    if (dirty || !resting || elapsed >= 48) {
      lastTs = now;
      renderOneFrame(clamp(elapsed/1000,0,.08),now);
    }
    rafId = requestAnimationFrame(frameLoop);
  }

  function ensureRunning() {
    if (rafId === null && ui.inView && !document.hidden) {
      if (motion.matches) return settle();
      lastTs = performance.now();
      rafId = requestAnimationFrame(frameLoop);
    }
  }

  const io = new IntersectionObserver(([entry]) => {
    ui.inView = entry.isIntersecting && entry.intersectionRatio > 0;
    ui.inFocus = entry.intersectionRatio >= .28;
    if (ui.inView) {
      ensureRunning();
    } else {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  }, { threshold: [0, .01, .28] });
  io.observe(viewport);
  motion.addEventListener('change', () => {
    if (demonstrating) {
      demonstrating = false;
      demoTime = -1;
      rest = 0;
      reset();
    }
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
    ensureRunning();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      ensureRunning();
    }
  });

  window['__'+mode+'Scene'] = {
    getMetrics() {
      return {
        ready: frames > 0, frames, game:mode, demo:demonstrating,
        reachDeficit:lastState?.reachDeficit, angle:lastState?.angle,
        progress:lastState?.progress, phase:lastState?.phase, label:statusLabel.textContent,
        base:lastState?.base, tool:lastState?.tool, pac:lastState?.pac,
        inView:ui.inView, running:rafId !== null,
      };
    },
  };
  ensureRunning();
}

// Localize the title immediately. Initialize the scenes after first paint.
localizeGames();
window.addEventListener('mm:langchange',localizeGames);
function mountGallery() {
  const cards = document.querySelectorAll('.game-card');
  if (!cards.length) return;
  let renderer;
  try {
    renderer = sharedRenderer();
  } catch (error) {
    console.warn(error);
    for (const card of cards) {
      card.classList.add('is-static-fallback');
      card.querySelector('.game-status span').dataset.gameText = 'fallback';
    }
    localizeGames();
    return;
  }
  for (const card of cards) initCard(card,renderer);
}
if (window.requestIdleCallback) requestIdleCallback(mountGallery,{timeout:600});
else requestAnimationFrame(mountGallery);
