// Morphi. STATE uses metres, the mechanical drawings below use millimetres.
// The only moving nodes are the rigid frames driven by applyState.
import * as THREE from 'three';

const sides = [-1, 1];
const mm = 1000;
const clamp = THREE.MathUtils.clamp;

function finishes(css) {
  const tint = (token, mix, t) => new THREE.Color(css(token)).lerp(new THREE.Color(css(mix)), t);
  const material = (color, roughness, metalness, coat = 0, extra = {}) => new THREE.MeshPhysicalMaterial({
    color, roughness, metalness, clearcoat: coat, clearcoatRoughness: roughness * 0.8, ...extra,
  });

  // Fine horizontal tool marks on the extrusions. One repeating strip, local to the metal.
  const grain = new Uint8Array(256 * 4);
  for (let i = 0; i < 256; i++) {
    const cut = Math.sin(41.83 * i) * Math.cos(27.2 * i);
    grain.set([255, 222 + cut * 32, 255, 255], i * 4);
  }
  const brush = new THREE.DataTexture(grain, 1, 256);
  brush.wrapT = THREE.RepeatWrapping;
  brush.magFilter = THREE.LinearFilter;
  brush.minFilter = THREE.LinearMipmapLinearFilter;
  brush.generateMipmaps = true;
  brush.needsUpdate = true;

  return {
    shell: material(tint('--scene-shell', '--scene-trim', 0.035), 0.39, 0, 0.12),
    alloy: material(tint('--scene-trim', '--muted', 0.52), 0.42, 0.41),
    inset: material(tint('--scene-trim', '--scene-skirt', 0.15), 0.42, 0.22),
    satin: material(tint('--scene-trim', '--scene-shell', 0.28), 0.40, 0.55),
    rail: material(tint('--scene-trim', '--scene-shell', 0.46), 0.52, 0.46, 0, { roughnessMap: brush }),
    motor: material(tint('--scene-joint', '--muted', 0.22), 0.45, 0.38),
    pad: material(tint('--scene-skirt', '--scene-trim', 0.22), 0.86, 0.055),
    rubber: material(tint('--scene-rubber', '--muted', 0.16), 0.86, 0.015),
    seal: material(tint('--scene-rubber', '--muted', 0.14), 0.61, 0.13),
    glass: material(tint('--scene-visor', '--scene-joint', 0.28), 0.32, 0.15, 0.28),
    lens: material(tint('--scene-visor', '--planning', 0.23), 0.11, 0.44, 0.55),
    optic: material(tint('--scene-eye', '--scene-shell', 0.42), 0.35, 0.02, 0.14),
    blue: material(css('--planning'), 0.32, 0.24, 0.18),
  };
}

// Loft a housing along a principal axis. Each station gives the axial position,
// width, depth, corner radius and optional lateral offset. A single size means
// a circular station. Keep tangent normals on the fillets even for long flats.
class Body extends THREE.Group {
  constructor(parent, name, x = 0, y = 0, z = 0) {
    super();
    this.name = name;
    this.position.set(x, y, z);
    this.parts = new Map();
    parent.add(this);
  }

  loft(finish, axis, center, stations, steps = 6) {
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
    for (const i of [0, last]) {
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

function sideAxis(sign) {
  return sign > 0 ? 'z' : '-z';
}

// A continuous dark window turns the corner of the sensor pod. The nested
// lens barrels have a 107 mm baseline. All highlights come from the studio.
function buildHead(root, m) {
  const head = new Body(root, 'Sensor pod');
  head.scale.setScalar(0.86); // 284 mm including the side caps, inside the 290 mm chest
  const c = [0, 0, 0];
  head.loft(m.shell, 'x', c, [
    [-128, 47, 130, 23], [-125, 84, 182, 41], [-115, 118, 227, 58],
    [-99, 148, 265, 72], [-78, 168, 289, 80], [-49, 179, 303, 85],
    [-17, 182, 308, 86], [14, 181, 308, 82], [23, 179, 307, 80],
    [27, 177, 305, 79], [29, 172, 300, 76],
  ], 11);
  head.block(m.motor, 'x', [29, 0, 0], 172, 5, 299, 76, 1, 10);
  head.loft(m.shell, 'x', c, [
    [30.5, 171, 299, 76], [32, 177, 305, 79], [37, 178, 306, 79],
    [54, 175, 302, 77], [66, 168, 297, 74], [72, 160, 290, 70], [74, 151, 284, 66],
  ], 10);
  head.block(m.seal, 'x', [73, 0, 0], 153, 6, 286, 67, 2, 10);
  head.loft(m.glass, 'x', c, [
    [75, 148, 283, 66], [78, 149, 284, 66], [86, 148, 282, 66],
    [96, 144, 277, 64], [107, 136, 268, 61], [116, 124, 255, 57],
    [122, 107, 237, 51], [126, 84, 213, 41], [128, 57, 185, 28],
    [129.2, 31, 150, 15], [129.6, 12, 112, 5],
  ], 12);
  for (const s of sides) {
    const z = s * 62;
    head.disc(m.seal, 'x', [127, 0, z], 65, 7, 2.5, 12);
    head.disc(m.motor, 'x', [130, 0, z], 60, 2.6, 1.2, 12);
    head.disc(m.optic, 'x', [131, 0, z], 55, 3, 1.4, 12);
    head.disc(m.motor, 'x', [132.5, 0, z], 32, 2.2, 1, 10);
    head.disc(m.seal, 'x', [133.4, 0, z], 28, 1.5, 0.7, 10);
    head.loft(m.lens, 'x', [134, 0, z], [[0, 24], [1.8, 22], [3.4, 16], [4.2, 10]], 10);
    head.disc(m.glass, 'x', [138.2, 0, z], 11, 1, 0.4);
    head.disc(m.motor, 'x', [130, 0, s * 12], 6, 2, 0.4, 4);

    // Flush service cap with a short rear microphone array.
    const side = sideAxis(s);
    head.disc(m.inset, side, [-29, -6, s * 148], 99, 15, 6, 11);
    head.disc(m.motor, side, [-29, -6, s * 155], 88, 4, 1.5, 11);
    head.disc(m.shell, side, [-29, -6, s * 158], 83, 8, 3, 11);
    head.disc(m.satin, side, [-29, -6, s * 162], 60, 3, 1, 10);
    head.disc(m.inset, side, [-29, -6, s * 163.5], 54, 1.5, 0.6, 10);
    for (let i = -2; i <= 2; i++) {
      head.disc(m.motor, side, [-29 + 7*i, -6, s * 164.4], 3, 1, 0, 3);
    }
  }
  head.disc(m.satin, 'x', [130, 0, 0], 11, 1.5, 0.5);
  head.disc(m.lens, 'x', [131, 0, 0], 9, 1.5, 0.5);
  for (let i = -2; i <= 2; i++) {
    head.block(m.motor, 'x', [-128, 8*i, 0], 3.5, 2, 78, 1.7);
  }
  return head;
}

function buildTorso(root, m, kin) {
  const torso = new Body(root, 'Waist and chest');
  const waist = [0, 0, 0];
  torso.disc(m.motor, 'z', waist, 117, 157, 6, 10);
  torso.disc(m.alloy, 'z', waist, 121, 135, 7, 10);
  for (const s of sides) {
    torso.disc(m.seal, 'z', [0, 0, s * 78], 104, 6, 1, 9);
    torso.disc(m.satin, 'z', [0, 0, s * 82], 94, 5, 2, 9);
    torso.disc(m.motor, 'z', [0, 0, s * 85], 66, 4, 1);
    torso.disc(m.inset, 'z', [0, 0, s * 87], 49, 3, 1);
  }
  torso.loft(m.shell, 'y', waist, [
    [34, 105, 117, 32], [52, 132, 149, 47], [61, 143, 162, 51], [66, 143, 164, 52],
  ]);
  torso.block(m.motor, 'y', [0, 73, 0], 135, 18, 153, 53, 3);
  torso.block(m.satin, 'y', [0, 76, 0], 138, 4, 155, 53, 1);
  // One continuous taper, from the waist up to the shoulder bearings.
  torso.loft(m.shell, 'y', waist, [
    [83, 134, 158, 55], [85, 151, 174, 62], [92, 169, 192, 68, 2],
    [107, 184, 222, 75, 4], [145, 203, 250, 84, 7], [194, 221, 274, 91, 7],
    [232, 229, 286, 95, 5], [265, 231, 290, 94, 2], [287, 228, 288, 90],
    [290, 225, 285, 89],
  ], 10);
  torso.block(m.alloy, 'y', [0, 290, 0], 224, 7, 284, 88, 1, 10);
  torso.loft(m.shell, 'y', waist, [
    [291.5, 225, 285, 89], [294, 227, 287, 89], [314, 219, 283, 85, -2],
    [331, 202, 272, 83, -4], [347, 176, 249, 79, -5],
    [357, 144, 217, 65, -5], [361, 118, 181, 54, -5],
  ], 10);
  torso.block(m.inset, 'x', [118, 235, 0], 38, 9, 129, 19, 3, 6);
  torso.block(m.glass, 'x', [122, 235, 0], 30, 6, 120, 15, 2, 6);
  for (const s of sides) {
    torso.disc(m.alloy, 'x', [125, 235, s * 39], 17, 1.4, 0.6);
    torso.disc(m.lens, 'x', [126, 235, s * 39], 12, 2, 0.9);
  }
  torso.block(m.optic, 'x', [125, 235, 0], 3, 1, 21, 1.5);
  for (let i = 0; i < 6; i++) {
    torso.block(m.motor, 'x', [-100 - i*2.3, 180 + i*12, 0], 5, 6, 88, 2.5, 1);
  }
  const neck = new Body(root, 'Neck');
  neck.disc(m.inset, 'y', [0, 39, 0], 130, 9, 3);
  neck.disc(m.seal, 'y', [0, 51, 0], 112, 16, 3);
  neck.disc(m.satin, 'y', [0, 58, 0], 114, 5, 2);
  neck.loft(m.motor, 'y', waist, [[59, 109], [69, 109], [80, 99], [100, 95], [124, 102]], 9);
  for (const s of sides) {
    const joint = kin.shoulderHalfWidth * mm;
    const h = kin.torsoLen * mm;
    // Bearing, shoulder drive and rotating end plate, coaxial with the shoulder line.
    torso.loft(m.shell, sideAxis(s), [0, h, 0], [
      [joint-112, 83], [joint-80, 106], [joint-57, 128],
      [joint-47, 135], [joint-39, 136], [joint-35, 130],
    ], 10);
    torso.disc(m.inset, 'z', [0, h, s * (joint - 36)], 132, 9, 3, 10);
    torso.disc(m.seal, 'z', [0, h, s * (joint - 30)], 128, 16, 4, 10);
    torso.disc(m.satin, 'z', [0, h, s * (joint - 25)], 129, 5, 1.4, 10);
  }
  return { torso, neck };
}

function buildGripper(root, m, maxGap) {
  const palm = new Body(root, 'Parallel gripper');
  palm.disc(m.motor, 'z', [0, 0, 13], 49, 24, 4);
  palm.disc(m.satin, 'z', [0, 0, 23], 52, 5, 1.5);
  palm.block(m.shell, 'z', [0, 0, 32], 120, 16, 53, 14, 5);
  palm.block(m.seal, 'z', [0, 0, 40], 131, 5, 47, 9, 1.5);
  palm.block(m.satin, 'z', [0, 0, 43], 157, 5, 36, 6, 1);
  palm.block(m.motor, 'z', [0, 0, 46], 158, 4, 25, 3, 1);
  const jaws = sides.map(s => {
    // The slider stays engaged in the guide at both ends of its travel.
    const jaw = new Body(palm, 'Jaw');
    jaw.block(m.alloy, 'z', [s * 12, 0, 50], 24, 8, 29, 4, 2);
    jaw.block(m.satin, 'z', [s * 12, 0, 54], 23, 4, 26, 4, 1);
    jaw.loft(m.alloy, 'z', [0, 0, 0], [
      [55, 20, 27, 4, s * 14], [57, 22, 27, 4, s * 14], [67, 22, 27, 4, s * 14],
      [79, 15, 23, 3, s * 11], [112, 14, 23, 3, s * 10], [121, 10, 19, 2, s * 8],
    ], 3);
    // Soft inside faces straddle the existing tool point, 100 mm from the wrist.
    jaw.block(m.rubber, 'x', [s * 2.5, 0, 102], 22, 4, 39, 3, 1);
    for (let i = -3; i <= 3; i++) {
      jaw.block(m.seal, 'x', [s * 0.5, 0, 102 + 5*i], 20, 1, 2.8, 1, 0.4, 2);
    }
    for (const side of sides) {
      jaw.disc(m.seal, 'y', [s * 14, side * 13.5, 63], 10, 1.2, 0.5, 4);
      jaw.disc(m.satin, 'y', [s * 14, side * 14, 63], 6, 1.4, 0.5, 4);
      palm.disc(m.motor, 'y', [s * 38, side * 26.5, 32], 5, 1, 0, 3);
    }
    return jaw;
  });

  function setOpen(amount) {
    const halfGap = maxGap * mm / 2 * clamp(amount, 0, 1);
    // Split the travel between opposed rack carriages. The pads always stay parallel.
    for (let i = 0; i < jaws.length; i++) jaws[i].position.x = sides[i] * halfGap;
  }
  return { palm, setOpen };
}

function buildArm(root, m, kin, side) {
  const shoulder = new Body(root, 'Shoulder');
  const axle = sideAxis(side);
  shoulder.loft(m.shell, axle, [0, 0, 0], [
    [-22, 120], [-20, 130], [-13, 135], [13, 137], [30, 132],
    [46, 118], [58, 98], [64, 76], [65, 68],
  ], 10);
  shoulder.disc(m.inset, axle, [0, 0, side * 65], 73, 4, 1.4, 9);
  shoulder.disc(m.motor, axle, [0, 0, side * 67], 63, 3, 1, 9);
  shoulder.disc(m.satin, axle, [0, 0, side * 69], 56, 4, 1.5, 9);
  shoulder.disc(m.shell, axle, [0, 0, side * 71], 45, 3, 1.3);
  shoulder.block(m.blue, 'z', [0, 0, side * 72.5], 19, 1.2, 4, 2);

  const upper = new Body(root, 'Upper arm');
  upper.disc(m.seal, 'z', [0, 0, 54], 95, 38, 5);
  upper.disc(m.satin, 'z', [0, 0, 71], 99, 7, 1.5);
  upper.loft(m.shell, 'z', [0, 0, 0], [
    [74, 96], [77, 105], [85, 111], [104, 114], [130, 114], [133, 110],
  ], 8);
  upper.disc(m.motor, 'z', [0, 0, 133], 108, 6, 1);
  upper.loft(m.shell, 'z', [0, 0, 0], [
    [135, 110], [138, 114], [171, 113], [224, 106], [260, 99], [272, 94], [276, 86],
  ], 8);
  upper.disc(m.satin, 'z', [0, 0, 277], 86, 7, 1.5);
  upper.disc(m.motor, 'z', [0, 0, 302], 80, 48, 5);

  // The hinge axis is normal to the plane through shoulder, elbow and wrist.
  const elbow = new Body(root, 'Elbow');
  elbow.disc(m.motor, 'z', [0, 0, 0], 99, 85, 7, 9);
  for (const s of sides) {
    elbow.disc(m.seal, 'z', [0, 0, s * 41], 93, 8, 2, 9);
    elbow.disc(m.shell, 'z', [0, 0, s * 48], 96, 15, 6, 9);
    elbow.disc(m.inset, 'z', [0, 0, s * 55], 67, 4, 1.2, 8);
    elbow.disc(m.satin, 'z', [0, 0, s * 57], 55, 4, 1.5);
    for (let k = 0; k < 3; k++) {
      const t = k * 2 * Math.PI / 3;
      elbow.disc(m.motor, 'z', [20 * Math.sin(t), 20 * Math.cos(t), s * 59], 4.8, 1, 0, 3);
    }
  }
  const fore = new Body(root, 'Forearm');
  fore.disc(m.motor, 'z', [0, 0, 54], 74, 45, 4);
  fore.disc(m.satin, 'z', [0, 0, 75], 79, 6, 1.8);
  fore.loft(m.shell, 'z', [0, 0, 0], [
    [78, 82], [81, 91], [89, 99], [110, 104], [135, 104],
    [182, 98], [218, 90], [222, 85],
  ], 8);
  fore.disc(m.motor, 'z', [0, 0, 222], 83, 7, 1);
  fore.loft(m.shell, 'z', [0, 0, 0], [
    [224, 85], [227, 89], [253, 82], [264, 77], [269, 68],
  ], 8);
  fore.disc(m.satin, 'z', [0, 0, 270], 69, 6, 1.5);
  fore.disc(m.seal, 'z', [0, 0, 278], 64, 13, 2);
  fore.disc(m.blue, 'z', [0, 0, 278], 65, 4, 0.9);
  fore.disc(m.satin, 'z', [0, 0, 284], 63, 4, 1);
  fore.loft(m.motor, 'z', [0, 0, 0], [
    [286, 60], [291, 59], [300, 48], [311, 44],
  ]);
  const wrist = new Body(root, 'Wrist');
  wrist.disc(m.motor, 'z', [0, 0, 0], 54, 52, 6);
  for (const s of sides) {
    wrist.disc(m.seal, 'z', [0, 0, s * 26], 45, 4, 1.5);
    wrist.disc(m.satin, 'z', [0, 0, s * 29], 41, 5, 2);
    wrist.disc(m.motor, 'z', [0, 0, s * 31], 25, 3, 1);
    wrist.disc(m.alloy, 'z', [0, 0, s * 33], 18, 2, 0.8);
  }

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
    shoulder.position.copy(arm.a).multiplyScalar(mm);
    shoulder.quaternion.copy(torso.quaternion);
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

function buildWheel(base, m, x, z, r) {
  const wheel = new Body(base, 'Drive wheel', x, r, z);
  const d = r * 2;
  const side = Math.sign(z), axis = sideAxis(side);
  const center = [0, 0, 0];
  wheel.disc(m.motor, axis, [0, 0, -side * 28], d * 0.64, 48, 5);
  // Two circumferential grooves and a radiused shoulder on the tyre.
  wheel.loft(m.rubber, axis, center, [
    [-30, d-22], [-28, d-10], [-24, d-3], [-18, d],
    [-10, d], [-9, d-4], [-7, d-4], [-6, d], [6, d], [7, d-4], [9, d-4], [10, d],
    [18, d], [24, d-3], [28, d-10], [30, d-22], [30.5, d-34],
  ], 12);
  wheel.disc(m.seal, axis, [0, 0, side * 30], 99, 4, 1.5, 10);
  wheel.disc(m.satin, axis, [0, 0, side * 32], 90, 5, 2, 10);
  wheel.disc(m.motor, axis, [0, 0, side * 34], 78, 4, 1.6, 10);
  wheel.disc(m.satin, axis, [0, 0, side * 36], 47, 6, 2);
  wheel.disc(m.inset, axis, [0, 0, side * 39], 32, 3, 1);
  wheel.block(m.blue, 'z', [0, 0, side * 40.5], 14, 1.3, 3.8, 1.8);
  for (let i = 0; i < 5; i++) {
    const t = i * Math.PI * 2 / 5;
    const x = 31 * Math.sin(t), y = 31 * Math.cos(t);
    wheel.disc(m.seal, axis, [x, y, side * 36], 10, 2, 0.5, 3);
    wheel.disc(m.satin, axis, [x, y, side * 37], 6, 2, 0.4, 3);
  }
  return wheel;
}

function buildBase(root, m, kin, shadowTex) {
  const gear = new Body(root, 'Running gear');
  const base = new Body(gear, 'Suspended deck');
  const length = kin.baseLength * mm, width = kin.baseWidth * mm;
  const deck = kin.deckY * mm, r = kin.wheelRadius * mm;
  const wheels = [];
  // Inboard chassis and exposed wheel wells. The bumper clears the tread.
  base.block(m.motor, 'y', [0, 101, 0], length - 52, 102, width - 145, 79, 16, 7);
  base.block(m.alloy, 'y', [0, 117, 0], length - 31, 56, width - 152, 72, 14, 7);
  base.block(m.seal, 'x', [265, 117, 0], 34, 6, 121, 15, 3);
  for (const s of sides) {
    base.block(m.satin, 'x', [268, 117, 36*s], 13, 3, 28, 5, 1.4);
  }
  base.block(m.rubber, 'y', [0, 105, 0], 168, 82, width - 30, 28, 12);
  for (const s of sides) {
    for (const t of sides) {
      wheels.push(buildWheel(gear, m, s * length * 0.295, t * kin.track * mm / 2, r));
    }
    base.block(m.seal, 'z', [0, 99, s * (width / 2 - 15)], 127, 5, 43, 18, 2);
    for (let k = -3; k <= 3; k++) {
      base.block(m.motor, 'z', [k * 14, 99, s * (width / 2 - 12)], 6, 3, 26, 3, 1);
    }
  }
  const c = [0, 0, 0];
  base.block(m.rubber, 'y', [0, 156, 0], length, 24, width, 99, 7, 9);
  base.block(m.satin, 'y', [0, 169, 0], length - 10, 5, width - 10, 94, 1.5, 9);
  base.loft(m.shell, 'y', c, [
    [171, 546, 446, 93], [175, 555, 454, 98], [182, 556, 455, 99],
    [201, 548, 447, 95], [216, 534, 433, 88], [225, 515, 414, 79],
    [230, 491, 390, 67], [231, 473, 372, 59],
  ], 10);
  base.block(m.inset, 'y', [0, 231, 0], 464, 4, 362, 56, 1.4, 9);
  base.block(m.shell, 'y', [0, 234, 0], 456, 8, 354, 52, 3, 9);
  // Front ranging window, with two small adjacent proximity sensors.
  base.block(m.seal, 'x', [273, 184, 0], 27, 13, 156, 13, 4, 6);
  base.block(m.glass, 'x', [279, 184, 0], 21, 5, 146, 10, 2, 6);
  for (const s of sides) {
    base.disc(m.satin, 'x', [281, 184, s * 51], 12, 2, 0.6, 5);
    base.disc(m.lens, 'x', [282, 184, s * 51], 9, 2, 0.8, 5);
    base.disc(m.inset, 'x', [277, 184, s * 106], 21, 4, 1.6);
    base.disc(m.motor, 'x', [279, 184, s * 106], 15, 2, 0.8);
  }
  // Low rear lidar and twin recessed blue switches.
  const lidar = [-148, deck, 0];
  base.loft(m.inset, 'y', lidar, [[-3, 138], [1, 138], [6, 128], [7, 113]], 10);
  base.loft(m.motor, 'y', lidar, [[6, 112], [10, 116], [16, 116], [18, 110]], 10);
  base.disc(m.glass, 'y', [-148, deck + 26, 0], 105, 21, 2, 12);
  base.disc(m.shell, 'y', [-148, deck + 41, 0], 116, 13, 5, 12);
  base.disc(m.inset, 'y', [-148, deck + 47, 0], 86, 2, 0.7, 10);
  for (const s of sides) {
    const z = s * 118;
    base.disc(m.inset, 'y', [-160, deck - 1, z], 47, 6, 2);
    base.disc(m.seal, 'y', [-160, deck + 2, z], 38, 4, 1);
    base.disc(m.blue, 'y', [-160, deck + 6, z], 31, 8, 3);
  }
  // Keep the support surface at the controller's deck height. The rim wraps
  // the three front slots, with clearance for the largest object.
  const tray = [kin.tray[0].f * mm, deck, 0];
  base.loft(m.shell, 'y', tray, [
    [-21, 138, 352, 49], [-16, 151, 371, 52], [-8, 159, 381, 54],
    [11, 159, 381, 54], [15, 156, 378, 52], [16, 152, 374, 50],
    [15, 148, 370, 48], [11, 145, 367, 47], [0, 143, 365, 46], [-5, 135, 357, 43],
  ], 8);
  base.block(m.pad, 'y', [tray[0], deck - 2, 0], 144, 4, 366, 46, 1, 8);
  for (let i = -3; i <= 3; i++) {
    base.block(m.pad, 'y', [tray[0] + 16*i, deck, 0], 6, 1.6, 319, 3, 0.7, 2);
  }
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(length + 380, width + 340),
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

function buildLift(root, m) {
  const column = new Body(root, 'Lift');
  // The wider housing grows rearward to keep the front tray clear.
  column.block(m.inset, 'y', [-18, 2, 0], 196, 14, 246, 47, 5);
  column.block(m.alloy, 'y', [-18, 11, 0], 186, 9, 230, 42, 3);
  column.loft(m.shell, 'y', [-18, 0, 0], [
    [15, 183, 228, 39], [19, 190, 234, 42], [34, 190, 234, 42],
    [99, 185, 229, 40], [110, 180, 225, 38], [114, 177, 220, 36],
  ]);
  // A nested white cuff also clears the waist at the 420 mm hard stop.
  const cuff = new Body(column, 'Pedestal cuff', -18);
  cuff.block(m.shell, 'y', [0, -21, 0], 176, 44, 218, 35, 4);
  cuff.block(m.alloy, 'y', [0, 1, 0], 170, 5, 210, 32, 1.5);
  // Sections have fixed lengths. Surplus travel retracts inside the lower
  // section and into a well under the deck instead of stretching the metal.
  const stages = [[160, 198], [134, 168], [106, 140]].map(([w, d], index) => {
    const stage = new Body(column, 'Lift stage ' + (index + 1), -18);
    stage.block(m.rail, 'y', [0, -106, 0], w, 212, d, 24, 2);
    stage.block(m.alloy, 'x', [w/2, -107, 0], 197, 1.5, 25, 4);
    stage.block(m.satin, 'x', [w/2 + 1, -107, 0], 193, 1.3, 17, 3);
    for (const s of sides) {
      stage.block(m.motor, 'z', [-w * 0.17, -107, s * d / 2], 9, 1.4, 201, 4);
      stage.block(m.satin, 'z', [-w * 0.17, -107, s * (d / 2 + 0.7)], 4, 1.2, 198, 2);
    }
    stage.block(m.satin, 'y', [0, -6, 0], w + 4, 5, d + 4, 24, 1.5);
    stage.block(m.alloy, 'y', [0, -2, 0], w + 4, 4, d + 4, 24, 1.4);
    return stage;
  });
  stages[2].block(m.motor, 'y', [9, 15, 0], 102, 34, 130, 21, 5);
  return { column, stages, cuff };
}

export function buildMorphi(kin, css, shadowTex) {
  const root = new THREE.Group();
  root.name = 'Morphi';
  root.scale.setScalar(1 / mm);
  const m = finishes(css);
  const { gear, base, wheels } = buildBase(root, m, kin, shadowTex);
  const { column, stages, cuff } = buildLift(root, m);
  const { torso, neck } = buildTorso(root, m, kin);
  const head = buildHead(root, m);
  const rightArm = buildArm(root, m, kin, 1);
  const leftArm = buildArm(root, m, kin, -1);
  root.traverse(node => { if (node instanceof Body) node.bake(); });

  const fwd = new THREE.Vector3(), up = new THREE.Vector3(), right = new THREE.Vector3();
  const headFwd = new THREE.Vector3(), headUp = new THREE.Vector3(), headRight = new THREE.Vector3();
  const basis = new THREE.Matrix4();

  function applyState(state) {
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
    const top = height - 54;
    cuff.position.y = Math.min(149, top - 10);
    for (let i = 0; i < stages.length; i++) {
      stages[i].position.y = THREE.MathUtils.lerp(cuff.position.y, top, (i + 1) / stages.length);
    }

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
    headRight.crossVectors(headFwd, up);
    if (headRight.lengthSq() < 0.008) headRight.copy(right);
    else headRight.normalize();
    headUp.crossVectors(headRight, headFwd).normalize();
    head.quaternion.setFromRotationMatrix(basis.makeBasis(headFwd, headUp, headRight));

    rightArm(seg.upperR, seg.foreR, seg.handR, torso, state.gripper?.axis, state.gripper?.open ?? 0.45);
    leftArm(seg.upperL, seg.foreL, seg.handL, torso, null, state.gripper?.leftOpen ?? 0.40);
  }

  // The tray is rigidly mounted to the sprung deck. Reuse its local transform
  // for loads on the tray, keeping STATE in the nominal base frame.
  function seatOnTray(group) {
    gear.worldToLocal(group.position);
    base.localToWorld(group.position);
    const yaw = group.rotation.y;
    group.quaternion.copy(gear.quaternion).multiply(base.quaternion);
    group.rotateY(yaw - gear.rotation.y);
  }
  return { root, applyState, seatOnTray };
}
