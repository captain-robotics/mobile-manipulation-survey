// Bento. STATE uses metres; the drawings below use millimetres.
// Soft ivory shells over mechanisms that stay visible: the prismatic lift, the
// waist-pitch drum in its yoke, shoulder/elbow/wrist hubs, the neck pan/tilt,
// the linear-slide gripper and the drive wheels. Only rigid frames move.
import * as THREE from 'three';

const sides = [-1, 1];
const mm = 1000;
const clamp = THREE.MathUtils.clamp;

function finishes(css) {
  const color = (token) => new THREE.Color(css(token));
  const material = (token, roughness, metalness = 0, extra = {}) => new THREE.MeshPhysicalMaterial({
    color: color(token), roughness, metalness, userData: { token }, ...extra,
  });

  // Fine vertical brushing on the alloy. One repeating strip.
  const grain = new Uint8Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    const cut = Math.sin(41.83 * i) * Math.cos(27.2 * i);
    grain.set([255, 226 + cut * 28, 255, 255], i * 4);
  }
  const brush = new THREE.DataTexture(grain, 1, 256);
  brush.wrapT = THREE.RepeatWrapping;
  brush.magFilter = THREE.LinearFilter;
  brush.minFilter = THREE.LinearMipmapLinearFilter;
  brush.generateMipmaps = true;
  brush.needsUpdate = true;

  return {
    // Velvety matte silicone: low clearcoat, a little white sheen on the rims.
    shell: material('--robot-shell', 0.64, 0, {
      clearcoat: 0.05, clearcoatRoughness: 0.6, sheen: 0.18, sheenRoughness: 0.85, sheenColor: new THREE.Color(1, 0.976, 0.933),
    }),
    alloy: material('--robot-alloy', 0.4, 0.5, { roughnessMap: brush }),
    joint: material('--robot-joint', 0.58, 0.14),
    bolt: material('--robot-bolt', 0.5, 0.2),
    rim: material('--robot-rim', 0.7),
    temple: material('--robot-sage-soft', 0.62),
    rubber: material('--robot-rubber', 0.86, 0.02),
    glass: material('--robot-eye', 0.22, 0.1, { clearcoat: 0.5, clearcoatRoughness: 0.2 }),
    eye: material('--robot-eye', 0.3, 0, { clearcoat: 0.6, clearcoatRoughness: 0.15 }),
    sage: material('--controlling', 0.6, 0, { clearcoat: 0.03 }),
    liner: material('--robot-liner', 0.82),
    pad: material('--accent', 0.7),
    blush: material('--robot-blush', 0.85, 0, { transparent: true, opacity: 0, depthWrite: false }),
    blushMax: 0.92,
  };
}

// Loft a housing along a principal axis. Each station gives the axial position,
// width, depth, corner radius and optional lateral offset. A single size means
// a circular station. Stations may turn back on themselves (a rim) and the
// normals follow the profile.
class Body extends THREE.Group {
  constructor(parent, name, x = 0, y = 0, z = 0) {
    super();
    this.name = name;
    this.position.set(x, y, z);
    this.parts = new Map();
    parent.add(this);
  }

  loft(finish, axis, center, stations, steps = 6, caps = true) {
    if (!this.parts.has(finish)) this.parts.set(finish, { p: [], n: [], idx: [] });
    const { p, n, idx } = this.parts.get(finish);
    const [cx, cy, cz] = center;
    // Right-handed maps of local +Y onto the specified axis.
    const orient = (u, v, w) => {
      switch (axis) {
        case 'x': return [v, -u, w];
        case '-x': return [-v, u, w];
        case 'z': return [u, -w, v];
        case '-z': return [-u, -w, -v];
        default: return [u, v, w];
      }
    };
    const round = stations[0].length === 2;
    const stride = 4 * (steps + (round ? 0 : 1));
    const start = p.length / 3;
    const last = stations.length - 1;
    for (let j = 0; j < stride; j++) {
      const corner = Math.floor(j / (stride / 4));
      const theta = (corner + j % (stride / 4) / steps) * Math.PI / 2;
      const a = Math.cos(theta), b = Math.sin(theta);
      const sx = corner === 0 || corner === 3 ? 1 : -1;
      const sz = corner < 2 ? 1 : -1;
      let slope = 0;
      const contour = stations.map(([v, width, depth = width, r = width / 2, shift = 0]) =>
        [sx * (width / 2 - r) + a * r + shift, v, sz * (depth / 2 - r) + b * r]);
      for (let i = 0; i <= last; i++) {
        const [u, v, w] = contour[i];
        const [x, y, z] = orient(u, v, w);
        p.push(cx + x, cy + y, cz + z);
        let next = slope;
        if (i < last) {
          const [du, dv, dw] = contour[i + 1];
          next = Math.atan2((du - u) * a + (dw - w) * b, dv - v);
          const k = start + j * stations.length + i;
          const l = start + (j + 1) % stride * stations.length + i;
          idx.push(k, k + 1, l, l, k + 1, l + 1);
        }
        const angle = i ? (slope + next) / 2 : next;
        n.push(...orient(a * Math.cos(angle), -Math.sin(angle), b * Math.cos(angle)));
        slope = next;
      }
    }
    // Duplicate the perimeter only for the two flat end faces.
    for (const i of caps ? [0, last] : []) {
      const first = p.length / 3;
      const normal = orient(0, i ? 1 : -1, 0);
      for (let j = 0; j < stride; j++) {
        const k = 3 * (start + j * stations.length + i);
        p.push(p[k], p[k + 1], p[k + 2]);
        n.push(...normal);
        if (j >= 2) {
          if (i) idx.push(first, first + j, first + j - 1);
          else idx.push(first, first + j - 1, first + j);
        }
      }
    }
  }

  disc(finish, axis, center, diameter, length, bevel = 0, steps = 7) {
    const h = length / 2, d = diameter, b = Math.min(h * 0.95, bevel);
    this.loft(finish, axis, center, b ? [
      [-h, d - 2*b], [-h + 0.3*b, d - 0.6*b], [-h + b, d],
      [h - b, d], [h - 0.3*b, d - 0.6*b], [h, d - 2*b],
    ] : [[-h, d], [h, d]], steps);
  }

  block(finish, axis, center, width, length, depth, radius, bevel = 0, steps = 4) {
    const h = length / 2, b = Math.min(h * 0.95, radius * 0.95, bevel);
    const ring = (v, inset) => [v, width - 2*inset, depth - 2*inset, radius - inset];
    this.loft(finish, axis, center, b ? [
      ring(-h, b), ring(-h + 0.3*b, 0.3*b), ring(-h + b, 0),
      ring(h - b, 0), ring(h - 0.3*b, 0.3*b), ring(h, b),
    ] : [ring(-h, 0), ring(h, 0)], steps);
  }

  // Bake fixed hardware together, one draw per finish per rigid frame.
  bake() {
    for (const [material, { p, n, idx }] of this.parts) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      geo.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3));
      if (material.roughnessMap) {
        const uv = new Float32Array(p.length / 3 * 2);
        for (let i = 0; i < p.length; i += 3) uv[i / 3 * 2 + 1] = p[i + 1] / 127;
        geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      }
      geo.setIndex(idx);
      const mesh = new THREE.Mesh(geo, material);
      mesh.castShadow = mesh.receiveShadow = true;
      this.add(mesh);
    }
    this.parts.clear();
  }
}

const sideAxis = (sign) => sign > 0 ? 'z' : '-z';

// Stations for a soft pillow: a superellipse in elevation, a rounded rectangle
// in plan. p sets how square the profile is (2 = ellipse). The caps stay small.
function pillow(y0, y1, width, depth, radius, p = 3, count = 18, cap = 0.34) {
  const yc = (y0 + y1) / 2, hh = (y1 - y0) / 2, out = [];
  const s0 = Math.asin(Math.pow(1 - Math.pow(cap, p), 1 / p) ** (p / 2));
  for (let i = 0; i <= count; i++) {
    const phi = -s0 + 2 * s0 * i / count;
    const sn = Math.sin(phi), cs = Math.cos(phi);
    const y = yc + hh * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / p);
    const k = Math.pow(cs, 2 / p);
    const w = width * k, d = depth * k;
    out.push([y, d, w, Math.min(radius * Math.sqrt(k), d / 2, w / 2)]);
  }
  return out;
}

// Three bolt heads on a rotating cap, so a turning joint reads as turning.
function bolts(body, finish, axis, center, radius, size, count = 3, phase = 0) {
  const [x, y, z] = center;
  for (let k = 0; k < count; k++) {
    const t = phase + k * 2 * Math.PI / count;
    const a = radius * Math.cos(t), b = radius * Math.sin(t);
    const c = axis === 'x' || axis === '-x' ? [x, y + a, z + b] : axis === 'y' ? [x + a, y, z + b] : [x + a, y + b, z];
    body.disc(finish, axis, c, size, 1.6, 0.5, 3);
  }
}

// ---------- head: a soft pillow with a bare face ----------
// Head frame: x forward, y up, z right, origin at the controller's head centre.
// A compact, round head: 252 wide, 214 deep, 222 tall, with generous plan
// corners so the face curves away from the eyes. It sits 10 mm low on the
// controller's head centre so the neck reveal stays short.
const HEAD = { w: 252, d: 214, h: 222, r: 100, p: 2.5, dy: -10 };
const EYE = { y: -6, z: 42 };
// Point on the face at the equator for a lateral offset z, and its yaw.
function facePoint(z) {
  const flat = HEAD.w / 2 - HEAD.r, over = Math.max(0, Math.abs(z) - flat);
  const a = Math.asin(Math.min(1, over / HEAD.r));
  return { x: HEAD.d / 2 - HEAD.r + HEAD.r * Math.cos(a), a };
}
function buildHead(root, m) {
  const head = new Body(root, 'Head');
  const { w, d, h, r, p, dy } = HEAD;
  head.loft(m.shell, 'y', [0, dy, 0], pillow(-h / 2, h / 2, w, d, r, p, 24, 0.3), 14);
  // Slim sage temple rings.
  for (const s of sides) {
    const axis = sideAxis(s);
    head.disc(m.temple, axis, [-4, dy, s * (w / 2 - 2.5)], 60, 4, 1.2, 12);
    head.disc(m.shell, axis, [-4, dy, s * (w / 2 - 1)], 53, 4, 1.4, 12);
  }

  // Face parts stay separate meshes so the expressions can animate. Each one
  // sits on the curved face and turns with its normal.
  const eyeGeo = new THREE.SphereGeometry(1, 28, 18);
  const arcGeo = new THREE.TorusGeometry(16, 4.6, 10, 28, Math.PI);
  const face = { eyes: [], arcs: [], blush: [], eyeY: EYE.y + dy };
  for (const s of sides) {
    const e = facePoint(EYE.z);
    const eye = new THREE.Mesh(eyeGeo, m.eye);
    eye.position.set(e.x - 0.9, EYE.y + dy, s * EYE.z);
    eye.rotation.y = -s * e.a;
    eye.scale.set(2.8, 23, 17);
    head.add(eye);
    face.eyes.push(eye);
    const arc = new THREE.Mesh(arcGeo, m.eye);
    arc.rotation.y = Math.PI / 2 - s * e.a;
    arc.position.set(e.x - 0.9, EYE.y + dy - 6, s * EYE.z);
    arc.scale.set(1, 1, 0.55);
    arc.visible = false;
    head.add(arc);
    face.arcs.push(arc);
    const c = facePoint(64);
    const blush = new THREE.Mesh(eyeGeo, m.blush);
    blush.position.set(c.x - 0.6, EYE.y + dy - 22, s * 64);
    blush.rotation.y = -s * c.a;
    blush.scale.set(1.2, 6, 10);
    blush.visible = false;
    head.add(blush);
    face.blush.push(blush);
  }
  return { head, face };
}

// ---------- torso: waist drum, pillow chest, shoulder hubs ----------
// Torso frame: x forward, y along the torso, z right, origin at the waist pivot.
function buildTorso(root, m, kin) {
  const torso = new Body(root, 'Torso');
  // Waist-pitch actuator, coaxial with the pivot. Its caps ride outside the yoke.
  torso.disc(m.joint, 'z', [0, 0, 0], 112, 132, 6, 10);
  for (const s of sides) {
    const axis = sideAxis(s);
    torso.disc(m.joint, axis, [0, 0, s * 87], 96, 6, 1.5, 10);
    torso.disc(m.alloy, axis, [0, 0, s * 91], 76, 6, 2, 10);
    torso.disc(m.joint, axis, [0, 0, s * 94.5], 26, 2, 0.6, 8);
    bolts(torso, m.bolt, axis, [0, 0, s * 94.5], 26, 4.5, 3, Math.PI / 2);
  }
  // Pillow chest, 295 wide, 228 deep, sitting just clear of the drum.
  torso.loft(m.shell, 'y', [0, 0, 0], pillow(54, 358, 295, 228, 96, 3.6, 22, 0.42), 12);
  const h = kin.torsoLen * mm, joint = kin.shoulderHalfWidth * mm;
  for (const s of sides) {
    const axis = sideAxis(s);
    // Exposed shoulder drive at the chest corner, alloy face outboard.
    torso.disc(m.joint, axis, [0, h, s * (joint - 2)], 98, 56, 7, 12);
    torso.disc(m.alloy, axis, [0, h, s * (joint + 28)], 84, 6, 2, 12);
    torso.disc(m.joint, axis, [0, h, s * (joint + 31.5)], 24, 2, 0.6, 8);
    bolts(torso, m.bolt, axis, [0, h, s * (joint + 31.5)], 26, 4.5, 3, Math.PI / 6);
  }
  // Neck pan ring on the chest, tilt clevis under the head.
  const neck = new Body(root, 'Neck');
  neck.disc(m.joint, 'y', [0, 38, 0], 112, 16, 3, 10);
  neck.disc(m.alloy, 'y', [0, 47.5, 0], 100, 3, 1, 10);
  neck.disc(m.joint, 'z', [0, 66, 0], 64, 70, 5, 10);
  return { torso, neck };
}

// ---------- gripper: two soft fingers on an exposed slide ----------
// Palm frame: x along the closing axis, z along the tool, origin at the wrist.
function buildGripper(root, m, maxGap) {
  const palm = new Body(root, 'Gripper');
  palm.disc(m.joint, 'z', [0, 0, 10], 54, 20, 3);
  palm.block(m.alloy, 'z', [0, 0, 33], 150, 26, 42, 13, 5);
  palm.block(m.joint, 'z', [0, 0, 46.5], 160, 3, 12, 3, 1);
  const jaws = sides.map(s => {
    // Each finger rides its own carriage. The pad face is the jaw origin.
    const jaw = new Body(palm, 'Finger');
    jaw.block(m.alloy, 'z', [s * 16, 0, 54], 32, 9, 34, 6, 2);
    jaw.block(m.shell, 'z', [s * 17, 0, 79], 24, 62, 32, 10, 7, 5);
    jaw.block(m.pad, 'z', [s * 2.6, 0, 88], 5.2, 40, 26, 2.4, 1);
    return jaw;
  });
  function setOpen(amount) {
    const halfGap = maxGap * mm / 2 * clamp(amount, 0, 1);
    for (let i = 0; i < jaws.length; i++) jaws[i].position.x = sides[i] * halfGap;
  }
  return { palm, setOpen };
}

// ---------- arm: chunky sleeves that stop short of every hub ----------
function buildArm(root, m, kin) {
  const upper = new Body(root, 'Upper arm');
  upper.disc(m.joint, 'z', [0, 0, 36], 80, 28, 5);
  upper.loft(m.shell, 'z', [0, 0, 0], [
    [44, 80], [47, 94], [54, 102], [70, 106], [240, 102], [266, 97], [280, 88], [286, 76],
  ], 10);
  upper.disc(m.joint, 'z', [0, 0, 296], 70, 20, 4);

  // The hinge axis is normal to the plane through shoulder, elbow and wrist.
  const elbow = new Body(root, 'Elbow');
  elbow.disc(m.joint, 'z', [0, 0, 0], 78, 72, 7, 10);
  for (const s of sides) {
    elbow.disc(m.alloy, 'z', [0, 0, s * 37.5], 62, 4, 1.5, 10);
    elbow.disc(m.joint, 'z', [0, 0, s * 40], 18, 2, 0.6, 6);
  }

  const fore = new Body(root, 'Forearm');
  fore.disc(m.joint, 'z', [0, 0, 40], 70, 20, 4);
  fore.loft(m.shell, 'z', [0, 0, 0], [
    [48, 72], [51, 86], [58, 93], [72, 96], [226, 91], [254, 85], [268, 76], [274, 64],
  ], 10);
  fore.disc(m.alloy, 'z', [0, 0, 282], 64, 6, 1.8);
  fore.disc(m.joint, 'z', [0, 0, 299], 56, 28, 3);

  const wrist = new Body(root, 'Wrist');
  wrist.disc(m.joint, 'z', [0, 0, 0], 54, 48, 5);
  for (const s of sides) wrist.disc(m.alloy, 'z', [0, 0, s * 25], 38, 4, 1.4);

  const { palm, setOpen } = buildGripper(root, m, kin.maxGap);
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  const u = new THREE.Vector3(), v = new THREE.Vector3(), normal = new THREE.Vector3();
  const x = new THREE.Vector3(), y = new THREE.Vector3(), z = new THREE.Vector3();
  const basis = new THREE.Matrix4();
  function link(body, seg, length, vector) {
    a.copy(seg.a);
    b.copy(seg.b);
    vector.subVectors(b, a);
    body.scale.z = vector.length() * mm / length;
    body.position.copy(a).multiplyScalar(mm);
    body.quaternion.setFromUnitVectors(z.set(0, 0, 1), vector.normalize());
  }
  function update(arm, forearm, hand, torso, jawAxis, open) {
    link(upper, arm, 340, u);
    link(fore, forearm, 320, v);
    normal.crossVectors(u, v);
    if (normal.lengthSq() < 1e-10) normal.set(0, 0, 1).applyQuaternion(torso.quaternion);
    elbow.position.copy(arm.b).multiplyScalar(mm);
    elbow.quaternion.setFromUnitVectors(z.set(0, 0, 1), normal.normalize());

    // Retain the controller's wrist-to-tool frame and roll convention.
    z.subVectors(hand.b, hand.a);
    const h = Math.max(0.02, z.length());
    z.divideScalar(h);
    normal.crossVectors(v, z);
    if (normal.lengthSq() < 1e-10) normal.set(0, 0, 1).applyQuaternion(torso.quaternion);
    wrist.position.copy(hand.a).multiplyScalar(mm);
    wrist.quaternion.setFromUnitVectors(x.set(0, 0, 1), normal.normalize());
    if (jawAxis) {
      // Explicit roll from the controller stays well-defined for a plumb grasp.
      x.copy(jawAxis).addScaledVector(z, -z.dot(jawAxis)).normalize();
    } else {
      // The relaxed left jaw plane faces the body midline.
      y.set(0, 0, 1).applyQuaternion(torso.quaternion);
      x.crossVectors(y, z).normalize();
    }
    y.crossVectors(z, x).normalize();
    palm.position.copy(hand.a).multiplyScalar(mm);
    palm.quaternion.setFromRotationMatrix(basis.makeBasis(x, y, z));
    palm.scale.z = h / kin.handLen;
    setOpen(open);
  }
  return update;
}

// ---------- base: pebble hull, sage bumper, wheels in dark arches ----------
const HULL = { length: 550, width: 450, radius: 95 };
// Shallow front basket. The rim stays below the fingertips at every tray slot,
// so the open jaws clear it when they release.
const BASKET = { f: 199, depth: 174, width: 400, rim: 40, floor: 3 };

function buildWheel(gear, m, x, z, r) {
  const wheel = new Body(gear, 'Drive wheel', x, r, z);
  const d = r * 2;
  const side = Math.sign(z), axis = sideAxis(side);
  wheel.loft(m.rubber, axis, [0, 0, 0], [
    [-19, d - 26], [-18, d - 12], [-15, d - 3], [-10, d], [10, d], [15, d - 3], [18, d - 12], [19, d - 26],
  ], 12);
  wheel.disc(m.alloy, axis, [0, 0, side * 19.5], 102, 5, 2, 12);
  wheel.disc(m.joint, axis, [0, 0, side * 22], 34, 3, 1, 8);
  bolts(wheel, m.bolt, axis, [0, 0, side * 22.5], 33, 4.5, 5);
  return wheel;
}

function buildBase(root, m, kin, shadowTex) {
  const gear = new Body(root, 'Running gear');
  const base = new Body(gear, 'Suspended deck');
  const { length: L, width: W, radius: R } = HULL;
  const deck = kin.deckY * mm, r = kin.wheelRadius * mm;
  const c = [0, 0, 0];
  // Underbody and two low casters, mostly in shadow.
  base.block(m.joint, 'y', [0, 34, 0], L - 190, 36, 280, 60, 10, 6);
  for (const s of sides) {
    base.block(m.joint, 'y', [s * 205, 34, 0], 44, 20, 34, 10, 3);
    base.disc(m.rubber, 'z', [s * 205, 20, 0], 40, 22, 4, 8);
  }
  // Sage bumper band, then the ivory hull rounding over onto the deck.
  base.loft(m.sage, 'y', c, [
    [28, L - 16, W - 16, R - 8], [32, L - 4, W - 4, R - 2], [36, L, W, R], [72, L, W, R], [78, L - 4, W - 4, R - 2],
  ], 12);
  base.loft(m.shell, 'y', c, [
    [76, L - 2, W - 2, R - 1], [80, L, W, R], [190, L, W, R], [208, L - 5, W - 5, R - 2.5],
    [222, L - 18, W - 18, R - 9], [232, L - 40, W - 40, R - 20], [238, L - 68, W - 68, R - 30], [240, L - 100, W - 100, R - 40],
  ], 12);
  // Dark wheel arches; each tyre sits proud of the hull side.
  const wheels = [];
  for (const s of sides) {
    base.disc(m.joint, sideAxis(s), [0, r, s * (W / 2 - 1)], 2 * r + 34, 6, 2, 14);
    wheels.push(buildWheel(gear, m, 0, s * (W / 2 - 11), r));
  }
  // Basket on the front deck: rim up, over and down to a cushioned floor.
  const { f, depth: D, width: Wb, rim, floor } = BASKET;
  base.loft(m.shell, 'y', [f, 0, 0], [
    [deck - 6, D - 10, Wb - 10, 36], [deck, D, Wb, 42], [deck + rim - 6, D, Wb, 42],
    [deck + rim - 1.5, D - 2.5, Wb - 2.5, 41], [deck + rim, D - 8, Wb - 8, 38], [deck + rim - 1.5, D - 13.5, Wb - 13.5, 35.5],
    [deck + rim - 6, D - 16, Wb - 16, 34], [deck + floor + 4, D - 17, Wb - 17, 33.5], [deck + floor, D - 22, Wb - 22, 31],
  ], 10);
  base.block(m.liner, 'y', [f, deck + floor + 1, 0], D - 24, 2.4, Wb - 24, 30, 1, 8);
  // Warm stone lip over the rim so the basket separates from the deck.
  base.loft(m.rim, 'y', [f, 0, 0], [
    [deck + rim - 4, D + 0.6, Wb + 0.6, 42.3], [deck + rim - 1.2, D - 2, Wb - 2, 41.2],
    [deck + rim + 0.4, D - 8, Wb - 8, 38], [deck + rim - 1.2, D - 14, Wb - 14, 35],
    [deck + rim - 4, D - 16.6, Wb - 16.6, 33.7],
  ], 10, false);
  // Sage brows arch over each wheel well.
  const brow = new THREE.TorusGeometry(r + 13, 5, 8, 32, Math.PI);
  for (const s of sides) {
    const arch = new THREE.Mesh(brow, m.sage);
    arch.position.set(0, r, s * (W / 2 + 1.5));
    arch.scale.z = 0.5;
    arch.castShadow = arch.receiveShadow = true;
    base.add(arch);
  }

  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(L + 380, W + 340),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: 0.52, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(30, 3, 20);
  shadow.userData.ignoreRaycast = true;
  gear.add(shadow);
  const contact = new THREE.PlaneGeometry(r * 2.45, r * 1.95);
  for (const wheel of wheels) {
    const patch = new THREE.Mesh(contact, shadow.material);
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(wheel.position.x, 2.9, wheel.position.z);
    patch.userData.ignoreRaycast = true;
    gear.add(patch);
  }
  return { gear, base, wheels };
}

// ---------- lift: deck collar, two slotted alloy stages, yoke ----------
const YOKE_DROP = 76; // pivot to the underside of the yoke plate
function buildLift(root, m) {
  const column = new Body(root, 'Lift');
  column.block(m.joint, 'y', [0, 13, 0], 122, 26, 174, 24, 4);
  column.block(m.alloy, 'y', [0, 27, 0], 110, 3, 162, 20, 1);
  // Stages have fixed lengths; surplus travel retracts into a well under the deck.
  const stages = [[104, 156], [88, 130]].map(([d, w], index) => {
    const stage = new Body(column, 'Lift stage ' + (index + 1));
    stage.block(m.alloy, 'y', [0, -170, 0], d, 340, w, 14, 3);
    // Recessed guide slots on the front and both sides.
    stage.block(m.joint, 'x', [d / 2, -176, 0], 320, 2.4, 18, 3);
    for (const s of sides) stage.block(m.joint, 'z', [-6, -176, s * w / 2], 16, 2.4, 320, 3);
    if (index === 0) {
      // A bold carriage collar marks where the upper stage slides out.
      stage.block(m.joint, 'y', [0, -13, 0], d + 16, 26, w + 16, 22, 4);
      stage.block(m.alloy, 'y', [0, 0.5, 0], d + 4, 3, w + 4, 16, 1);
    } else {
      stage.block(m.alloy, 'y', [0, -4, 0], d + 6, 8, w + 6, 16, 2);
      stage.block(m.joint, 'y', [0, -10, 0], d + 2, 4, w + 2, 15, 1);
    }
    return stage;
  });
  // The yoke rides the top stage and cradles the waist drum.
  const yoke = new Body(column, 'Waist yoke');
  yoke.block(m.alloy, 'y', [0, -YOKE_DROP + 8, 0], 114, 16, 172, 20, 4);
  for (const s of sides) {
    yoke.block(m.alloy, 'z', [0, -38, s * 76], 100, 16, 76, 20, 3);
    yoke.disc(m.alloy, sideAxis(s), [0, 0, s * 76], 104, 16, 3, 12);
  }
  return { column, stages, yoke };
}

// ---------- expressions ----------
// Neutral between tasks, focused while it works, happy for a moment after it
// finishes a stow. Blinks are deterministic in controller time.
const FOCUS = new Set(['plan', 'approach', 'reach', 'grasp', 'lift', 'pull', 'step', 'wipe']);
function createFace(face) {
  const now = { open: 1, squint: 0, happy: 0, look: 0 };
  let lastT = null, lastPhase = 'idle', happyUntil = -1;
  const approach = (cur, goal, rate, dt) => cur + (goal - cur) * (1 - Math.exp(-rate * dt));
  return function update(state) {
    const t = state.t ?? 0;
    const dt = lastT === null ? 1 : clamp(t - lastT, 0, 0.1);
    if (lastT !== null && t < lastT) happyUntil = -1;
    lastT = t;
    // Smile once the stow move has finished and the arm is back.
    if ((lastPhase === 'stow' && state.phase !== 'stow' && !state.mode) ||
        (lastPhase !== 'complete' && state.phase === 'complete')) happyUntil = t + 2.2;
    lastPhase = state.phase;
    const happy = t < happyUntil ? 1 : 0;
    const squint = !happy && FOCUS.has(state.phase) ? 1 : 0;
    // A blink every 3.1 to 5.4 s, 0.15 s long.
    const period = 3.1 + 2.3 * (0.5 + 0.5 * Math.sin(Math.floor(t / 4.2) * 12.9898));
    const blink = (t % period) < 0.15 ? Math.sin((t % period) / 0.15 * Math.PI) : 0;
    now.happy = approach(now.happy, happy, 14, dt);
    // Only look up at the viewer when nothing else is queued.
    now.look = approach(now.look, happy && (state.phase === 'idle' || state.phase === 'complete') ? 1 : 0, 4.5, dt);
    now.squint = approach(now.squint, squint, 10, dt);
    const open = (1 - 0.34 * now.squint) * (1 - 0.92 * blink) * (1 - now.happy);
    for (let i = 0; i < 2; i++) {
      const eye = face.eyes[i];
      eye.visible = open > 0.03;
      eye.scale.y = 23 * Math.max(open, 0.03);
      eye.position.y = face.eyeY - 4 * now.squint;
      const arc = face.arcs[i];
      arc.visible = now.happy > 0.03;
      arc.scale.set(now.happy, now.happy, 0.55);
      face.blush[i].visible = now.happy > 0.03;
    }
    face.blush[0].material.opacity = 0.92 * now.happy;
    return now.look;
  };
}

export function buildMorphi(kin, css, shadowTex) {
  const root = new THREE.Group();
  root.name = 'Bento';
  root.scale.setScalar(1 / mm);
  const m = finishes(css);
  const { gear, base, wheels } = buildBase(root, m, kin, shadowTex);
  const { column, stages, yoke } = buildLift(root, m);
  const { torso, neck } = buildTorso(root, m, kin);
  const { head, face } = buildHead(root, m);
  const rightArm = buildArm(root, m, kin);
  const leftArm = buildArm(root, m, kin);
  const expressions = createFace(face);
  root.traverse(node => { if (node instanceof Body) node.bake(); });
  for (const mesh of [...face.eyes, ...face.arcs, ...face.blush]) mesh.castShadow = false;

  const fwd = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3();
  const headFwd = new THREE.Vector3(), headUp = new THREE.Vector3(), headRight = new THREE.Vector3();
  const basis = new THREE.Matrix4();

  const toViewer = new THREE.Vector3(), flat = new THREE.Vector3(), level = new THREE.Vector3();
  // viewer: optional world position of the camera. While Bento smiles after a
  // stow it lifts its head toward the viewer, within a comfortable neck range.
  function applyState(state, viewer) {
    const { seg, torsoBasis } = state;
    gear.position.set(state.base.x * mm, 0, state.base.z * mm);
    gear.rotation.y = -state.base.yaw;
    for (const wheel of wheels) {
      const angle = wheel.position.z > 0 ? state.base.wheelAngleR : state.base.wheelAngleL;
      wheel.rotation.z = -(angle ?? state.base.wheelAngle);
    }
    // Pitch only the sprung deck about its bumper rail. Axles, contact patches
    // and the independently stabilised lift remain level.
    const pitch = state.base.suspension || 0;
    base.rotation.z = pitch;
    base.position.set(145 * Math.sin(pitch), 145 * (1 - Math.cos(pitch)), 0);

    column.position.copy(seg.column.a).multiplyScalar(mm);
    column.rotation.y = -state.base.yaw;
    const height = (seg.column.b.y - seg.column.a.y) * mm;
    yoke.position.y = height;
    const top = height - YOKE_DROP;
    const span = Math.max(0, top - 27);
    stages[0].position.y = 27 + Math.max(28, span * 0.48);
    stages[1].position.y = Math.max(stages[0].position.y, top);

    fwd.copy(torsoBasis.fwd).normalize();
    up.copy(torsoBasis.up).normalize();
    right.copy(torsoBasis.right).normalize();
    torso.position.copy(seg.torso.a).multiplyScalar(mm);
    torso.quaternion.setFromRotationMatrix(basis.makeBasis(fwd, up, right));
    neck.position.copy(seg.neck.a).multiplyScalar(mm);
    neck.quaternion.copy(torso.quaternion);

    head.position.copy(state.head.pos).multiplyScalar(mm);
    headFwd.subVectors(state.head.look, state.head.pos);
    if (headFwd.lengthSq() < 1e-6) headFwd.copy(fwd);
    else headFwd.normalize();
    const glance = expressions(state);
    if (glance > 1e-3) {
      level.set(fwd.x, 0, fwd.z).normalize();
      if (viewer) {
        toViewer.subVectors(viewer, state.head.pos).normalize();
        flat.set(toViewer.x, 0, toViewer.z).normalize();
        // Keep the pan within about 70 degrees of the body's heading.
        const cos = clamp(flat.dot(level), -1, 1), limit = Math.cos(1.22);
        if (cos < limit) {
          const side = Math.sign(level.x * flat.z - level.z * flat.x) || 1;
          flat.copy(level).applyAxisAngle(up.set(0, 1, 0), -side * 1.22);
        }
        level.copy(flat);
      }
      // Look out level, a touch upward, then blend in smoothly.
      level.multiplyScalar(Math.cos(0.12)).y = Math.sin(0.12);
      const w = glance * glance * (3 - 2 * glance);
      headFwd.lerp(level.normalize(), w).normalize();
      up.copy(torsoBasis.up).normalize();
    }
    headRight.crossVectors(headFwd, up);
    if (headRight.lengthSq() < 0.008) headRight.copy(right);
    else headRight.normalize();
    headUp.crossVectors(headRight, headFwd).normalize();
    head.quaternion.setFromRotationMatrix(basis.makeBasis(headFwd, headUp, headRight));

    rightArm(seg.upperR, seg.foreR, seg.handR, torso, state.gripper?.axis, state.gripper?.open ?? 0.45);
    leftArm(seg.upperL, seg.foreL, seg.handL, torso, null, state.gripper?.leftOpen ?? 0.40);
  }

  // The basket is rigidly mounted to the sprung deck. Reuse its local transform
  // for loads on the tray, keeping STATE in the nominal base frame.
  function seatOnTray(group) {
    gear.worldToLocal(group.position);
    base.localToWorld(group.position);
    const yaw = group.rotation.y;
    group.quaternion.copy(gear.quaternion).multiply(base.quaternion);
    group.rotateY(yaw - gear.rotation.y);
  }
  function recolor() {
    for (const finish of Object.values(m)) {
      if (finish.userData?.token) finish.color.set(css(finish.userData.token));
    }
  }
  return { root, applyState, seatOnTray, recolor };
}
