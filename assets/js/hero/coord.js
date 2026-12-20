// coord.js — whole-body coordination controller for the "drop it, the robot picks it up" hero.
// Pure ES module, no dependencies. World: metres, y up, floor y = 0. yaw θ: forward = (cos θ, 0, sin θ).
// See ProjectPage-design/pick_spec.md for the contract with the renderer.

export const WORLD = {
  floor: { x0: -2.6, x1: 2.6, z0: -1.6, z1: 1.6 },
  walls: [
    { a: { x: -2.6, z: -1.6 }, b: { x: 2.6, z: -1.6 } }, // back wall
    { a: { x: -2.6, z: -1.6 }, b: { x: -2.6, z: 1.6 } }, // left wall
  ],
  furniture: [
    { id: 'table', type: 'box', x: 1.55, z: -1.05, w: 1.0, d: 0.55, h: 0.42 },
    { id: 'plant', type: 'cyl', x: -2.15, z: -1.15, r: 0.24, h: 0.9 },
  ],
  kinds: {
    cube: { r: 0.05, h: 0.10, color: '#B3CBE2' },
    cup: { r: 0.045, h: 0.11, color: '#C8D78F' },
    ball: { r: 0.06, h: 0.12, color: '#ECA07A' },
    can: { r: 0.035, h: 0.12, color: '#E8C464' },
  },
  start: { x: -0.9, z: 0.35, yaw: 0 },
};

export const KIN = {
  base: { len: 0.56, wid: 0.46, h: 0.20, deck: 0.24, r: 0.36, wheelR: 0.07, track: 0.38 },
  maxGap: 0.132,
  waist: { yMin: 0.42, yMax: 0.88, fwd: 0.04 },
  pitchMax: 1.15,
  torso: 0.32, shoulderW: 0.17, neck: 0.06, headR: 0.12,
  L1: 0.34, L2: 0.32, L3: 0.10,
  tray: [{ f: 0.20, r: 0.12 }, { f: 0.20, r: -0.12 }, { f: 0.21, r: 0.0 }],
};

// ---------- tunables ----------
const P = {
  pickY: 0.46, pickPitch: 0.95, pickExt: 0.82, // floor-pick posture: waist height, bend, arm extension ratio
  carryY: 0.72, stowY: 0.60, stowPitch: 0.13, // idle/carry waist kept low: a shorter, rounder stance
  creep: 0.06, vmax: 0.75, amax: 0.90, jmax: 6.0,
  yawRate: 2.4, yawAccel: 5.5, yawJerk: 40,
  headRate: 2.15, headAccel: 9.5, dropHeight: 0.22,
  // Limits in m or rad per second, second squared and second cubed.
  liftLimits: [0.55, 1.40, 11], pitchLimits: [1.50, 3.6, 29],
  armLimits: [3.4, 12.0, 120], fingerLimits: [0.16, 1.2, 30],
  planTime: 0.45, descendTime: 0.86, graspTime: 0.32, contactTime: 0.075, liftTime: 1.60,
  cell: 0.08, maxQueue: 3, traceSecs: 6,
};

// ---------- small vector helpers ----------
const v3 = (x = 0, y = 0, z = 0) => ({ x, y, z });
const add = (a, b) => v3(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a, b) => v3(a.x - b.x, a.y - b.y, a.z - b.z);
const mul = (a, s) => v3(a.x * s, a.y * s, a.z * s);
const dot = (a, b) => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a) => Math.hypot(a.x, a.y, a.z);
const norm = (a) => { const l = len(a) || 1; return mul(a, 1 / l); };
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const UP = v3(0, 1, 0);
const fwdOf = (yaw) => v3(Math.cos(yaw), 0, Math.sin(yaw));
const rightOf = (yaw) => v3(-Math.sin(yaw), 0, Math.cos(yaw));
// ---------- kinematics ----------
// Posture → world segments. q = {x,z,yaw, waistY, pitch, toolR, handDirR, gripper}
function solveArm(S, W, L1, L2, hint) {
  const d0 = sub(W, S); let d = len(d0); const u = norm(d0);
  const maxd = L1 + L2 - 1e-4, mind = Math.abs(L1 - L2) + 1e-3;
  const deficit = Math.max(0, d - maxd);
  d = clamp(d, mind, maxd);
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  let n = sub(hint, mul(u, dot(hint, u)));
  if (len(n) < 1e-6) n = v3(0, 1, 0);
  n = norm(n);
  const E = add(add(S, mul(u, a)), mul(n, h));
  const Wc = add(S, mul(u, d));
  return { E, W: Wc, deficit, ext: d / (L1 + L2) };
}

export function forwardKinematics(q) {
  const { base, waist, torso, shoulderW, neck, headR, L1, L2, L3 } = KIN;
  const f = fwdOf(q.yaw), r = rightOf(q.yaw);
  const B = v3(q.x, 0, q.z);
  const colA = add(add(B, v3(0, base.deck, 0)), mul(f, waist.fwd));
  const Wp = v3(colA.x, q.waistY, colA.z);
  const tUp = norm(add(mul(UP, Math.cos(q.pitch)), mul(f, Math.sin(q.pitch))));
  const tFwd = norm(sub(mul(f, Math.cos(q.pitch)), mul(UP, Math.sin(q.pitch))));
  const S0 = add(Wp, mul(tUp, torso));
  const neckB = add(S0, mul(tUp, neck));
  const headC = add(neckB, mul(tUp, headR));
  const SR = add(S0, mul(r, shoulderW)), SL = add(S0, mul(r, -shoulderW));
  // right arm: tool point + hand direction → wrist
  const hdR = norm(q.handDirR);
  const WR = sub(q.toolR, mul(hdR, L3));
  // Progress from a tucked elbow to a lateral bend, then rotate the
  // elbow forward to clear the column when placing into a far tray slot.
  const swivel = q.swivel ?? clamp(q.pitch / P.pickPitch, 0, 1);
  // At rest the elbow hangs close to the flank; it swings outward as the arm works.
  const hintR = add(add(mul(UP, -0.55 * (1 - swivel) * (1 - swivel/2)),
    mul(f, (0.35 + 0.185 * swivel) * (swivel - 1))), mul(r, 0.55 - 0.33 * ((1 - swivel) * (1 - swivel/2)) ** 2));
  const armR = solveArm(SR, WR, L1, L2, q.elbowHint ?? hintR);
  const toolR = add(armR.W, mul(hdR, L3));
  // The relaxed wrist clears the chassis as the waist lowers. Keep the tool
  // coaxial with the forearm, including when counterbalancing a floor reach.
  const bend = clamp(q.pitch / P.pickPitch, 0, 1);
  // Fold behind the shoulder as the lift retracts. The wrist stays outside
  // the wheel wells and behind the pickup lane, with the hand still relaxed.
  const WL = add(add(add(SL, mul(UP, -0.581 + 0.220 * bend)),
    mul(f, 0.035 - 0.286 * bend)), mul(r, -0.05 - 0.084 * bend));
  const hintL = norm(add(add(mul(UP, -0.2), mul(f, -0.8)), mul(r, -0.3)));
  const armL = solveArm(SL, WL, L1, L2, hintL);
  const hdL = norm(sub(armL.W, armL.E));
  return {
    f, r, colA, Wp, S0, tUp, tFwd, headC,
    seg: {
      column: { a: colA, b: Wp }, torso: { a: Wp, b: S0 }, neck: { a: S0, b: neckB },
      upperR: { a: SR, b: armR.E }, foreR: { a: armR.E, b: armR.W }, handR: { a: armR.W, b: toolR },
      upperL: { a: SL, b: armL.E }, foreL: { a: armL.E, b: armL.W }, handL: { a: armL.W, b: add(armL.W, mul(hdL, L3)) },
    },
    toolR, reachDeficit: armR.deficit, extR: armR.ext,
  };
}

// Shoulder position in the base frame (forward f, up y, right r) for a given waist posture.
function shoulderInBase(waistY, pitch) {
  return { f: KIN.waist.fwd + KIN.torso * Math.sin(pitch), y: waistY + KIN.torso * Math.cos(pitch), r: KIN.shoulderW };
}

// Where an object must sit, in the base frame, for a comfortable floor pick.
function pickOffset(kind) {
  const k = WORLD.kinds[kind];
  const grasp = k.h * 0.6;
  const S = shoulderInBase(P.pickY, P.pickPitch);
  const wristY = grasp + KIN.L3;
  const reach = P.pickExt * (KIN.L1 + KIN.L2);
  const dh = Math.sqrt(Math.max(0.0025, reach * reach - (S.y - wristY) ** 2));
  return { f: S.f + dh, r: S.r, grasp };
}

// ---------- collision world ----------
function inFloor(x, z, m) {
  const F = WORLD.floor;
  return x >= F.x0 + m && x <= F.x1 - m && z >= F.z0 + m && z <= F.z1 - m;
}
function furnitureHit(x, z, m) {
  for (const o of WORLD.furniture) {
    if (o.type === 'box') {
      const dx = Math.max(Math.abs(x - o.x) - o.w / 2, 0), dz = Math.max(Math.abs(z - o.z) - o.d / 2, 0);
      if (Math.hypot(dx, dz) < m) return o.id;
    } else if (Math.hypot(x - o.x, z - o.z) < o.r + m) return o.id;
  }
  return null;
}

// ---------- grid planner ----------
function makeGrid(blockFn) {
  const F = WORLD.floor, c = P.cell;
  const nx = Math.round((F.x1 - F.x0) / c) + 1, nz = Math.round((F.z1 - F.z0) / c) + 1;
  const occ = new Uint8Array(nx * nz);
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) occ[j * nx + i] = blockFn(F.x0 + i * c, F.z0 + j * c) ? 1 : 0;
  return { nx, nz, occ, c, x0: F.x0, z0: F.z0 };
}
const toCell = (g, x, z) => [clamp(Math.round((x - g.x0) / g.c), 0, g.nx - 1), clamp(Math.round((z - g.z0) / g.c), 0, g.nz - 1)];
const cellPt = (g, i, j) => ({ x: g.x0 + i * g.c, z: g.z0 + j * g.c });

function astar(g, s, t) {
  const [si, sj] = toCell(g, s.x, s.z), [ti, tj] = toCell(g, t.x, t.z);
  const N = g.nx * g.nz, start = sj * g.nx + si, goal = tj * g.nx + ti;
  const gs = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  const open = [start]; gs[start] = 0;
  const hfun = (k) => Math.hypot((k % g.nx) - ti, Math.floor(k / g.nx) - tj);
  const fs = new Float32Array(N).fill(Infinity); fs[start] = hfun(start);
  const free = (k) => !g.occ[k] || k === start || k === goal;
  while (open.length) {
    let bi = 0; for (let q = 1; q < open.length; q++) if (fs[open[q]] < fs[open[bi]]) bi = q;
    const cur = open.splice(bi, 1)[0];
    if (cur === goal) break;
    closed[cur] = 1;
    const ci = cur % g.nx, cj = Math.floor(cur / g.nx);
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
      if (!di && !dj) continue;
      const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= g.nx || nj >= g.nz) continue;
      const nk = nj * g.nx + ni; if (closed[nk] || !free(nk)) continue;
      if (di && dj && (!free(cj * g.nx + ni) || !free(nj * g.nx + ci))) continue; // no corner cutting
      const cand = gs[cur] + (di && dj ? Math.SQRT2 : 1);
      if (cand < gs[nk]) { gs[nk] = cand; fs[nk] = cand + hfun(nk); came[nk] = cur; if (!open.includes(nk)) open.push(nk); }
    }
  }
  if (gs[goal] === Infinity) return null;
  const pts = []; for (let k = goal; k !== -1; k = came[k]) pts.push(cellPt(g, k % g.nx, Math.floor(k / g.nx)));
  pts.reverse(); pts[0] = { x: s.x, z: s.z }; pts[pts.length - 1] = { x: t.x, z: t.z };
  return pts;
}

function segFree(blockFn, a, b) {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.03);
  for (let i = 1; i < n; i++) { const t = i / n; if (blockFn(lerp(a.x, b.x, t), lerp(a.z, b.z, t))) return false; }
  return true;
}
function shortcut(blockFn, pts) {
  const out = [pts[0]]; let i = 0;
  while (i < pts.length - 1) {
    let j = pts.length - 1; while (j > i + 1 && !segFree(blockFn, pts[i], pts[j])) j--;
    out.push(pts[j]); i = j;
  }
  return out;
}
// Symmetric minimum-jerk position law. Velocity and acceleration are zero
// at both ends. The extrema of its first three derivatives bound each move.
const ramp = t => { t = clamp(t, 0, 1); return t*t*t*(10 + t*(-15 + 6*t)); };
const slope = t => 30*t*t*(1-t)*(1-t);
const curvature = t => 60*t*(1-t)*(1-2*t);
function duration(distance, [v, a, j]) {
  const d = Math.abs(distance);
  return Math.max(1.875*d/v, Math.sqrt(5.774*d/a), Math.cbrt(60*d/j));
}

// Constant-curvature differential-drive primitives. Signed travel and heading
// change determine both wheel distances exactly, including a pivot in place.
function arcAt(leg, u) {
  const turn = leg.turn * u;
  const mid = leg.yaw + turn / 2;
  const chord = leg.distance * u * (Math.abs(turn) < 1e-7 ? 1 : Math.sin(turn / 2) / (turn / 2));
  return { x: leg.x + chord * Math.cos(mid), z: leg.z + chord * Math.sin(mid), yaw: leg.yaw + turn };
}
function drivePath(points, from, heading, blocked) {
  const legs = [], pts = [{ x: from.x, z: from.z }];
  let origin = from, travel = 0;
  function append(distance, turn) {
    if (Math.abs(distance) + Math.abs(turn) < 1e-8) return;
    const leg = { x: origin.x, z: origin.z, yaw: origin.yaw, turn, distance, travel };
    leg.time = Math.max(duration(distance, [P.vmax, P.amax, P.jmax]),
      duration(turn, [P.yawRate, P.yawAccel, P.yawJerk]));
    legs.push(leg);
    travel += distance;
    origin = arcAt(leg, 1);
    const samples = Math.ceil(Math.abs(distance) / 0.02);
    for (let j = 1; j <= samples; j++) {
      const { x, z } = arcAt(leg, j / samples);
      pts.push({ x, z });
    }
  }
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - origin.x, dz = points[i].z - origin.z;
    const chord = Math.hypot(dx, dz);
    if (chord < 1e-8) continue;
    const bearing = Math.atan2(dz, dx);
    const last = i === points.length - 1;
    const reverse = last && Math.cos(heading - bearing) < 0;
    const axis = bearing + (reverse ? Math.PI : 0);
    let bend = last ? wrap(heading - axis) : 0;
    // Fit the last arc to the stance tangent. Use the checked straight
    // shortcut plus a stationary turn if an arc would cut a corner.
    if (Math.abs(bend) > 0.68) bend = 0;
    let d = (reverse ? -1 : 1) * chord;
    if (Math.abs(bend) > 1e-7) {
      const arc = { ...origin, yaw: axis - bend, turn: 2*bend, distance: d * bend / Math.sin(bend) };
      const n = Math.ceil(Math.abs(arc.distance) / 0.015);
      for (let j = 1; j < n; j++) {
        const p = arcAt(arc, j / n);
        if (blocked(p.x, p.z)) { bend = 0; break; }
      }
      if (bend) d = arc.distance;
    }
    append(0, wrap(axis - bend - origin.yaw));
    append(d, 2 * bend);
  }
  append(0, wrap(heading - origin.yaw));
  return { legs, pts, travel };
}

function idleBase() {
  return { ...WORLD.start, v: 0, omega: 0, wheelAngle: 0, wheelAngleL: 0, wheelAngleR: 0, suspension: 0 };
}
function drive(B, leg, time, startWheel) {
  const u = clamp(time / leg.time, 0, 1);
  const progress = ramp(u);
  Object.assign(B, arcAt(leg, progress));
  B.wheelAngle = startWheel + (leg.travel + leg.distance * progress) / KIN.base.wheelR;
  B.v = leg.distance * slope(u) / leg.time;
  B.omega = leg.turn * slope(u) / leg.time;
  // Positive acceleration raises the nose. During braking it dips slightly.
  const accel = leg.distance * curvature(u) / (leg.time * leg.time);
  B.suspension = 0.009 * accel / P.amax;
}

function advanceDrive(job, B, elapsed) {
  for (const leg of job.plan.path.legs) {
    if (elapsed <= leg.time) {
      drive(B, leg, elapsed, job.startWheel);
      return;
    }
    elapsed -= leg.time;
  }
  // If already at the approach point, only the arm has work left.
  const last = job.plan.path.legs.at(-1);
  if (last) drive(B, last, last.time, job.startWheel);
}

// Drop from 22 cm. Integrate complete ballistic arcs between impacts, so a
// long frame cannot miss the floor or change the number of small rebounds.
function dropHeight(age, kind) {
  const g = 9.81;
  const impact = Math.sqrt(2 * P.dropHeight / g);
  if (age < impact) return P.dropHeight - 0.5 * g * age * age;
  let time = age - impact;
  const e = kind === 'ball' ? 0.38 : 0.21;
  for (let v = impact * g * e; v > 0.09; v *= e) {
    const flight = 2 * v / g;
    if (time < flight) return Math.max(0, time * (v - 0.5 * g * time));
    time -= flight;
  }
  return 0;
}

function headState() {
  return { pan: 0, tilt: -Math.atan2(0.35, 1.5), panRate: 0, tiltRate: 0 };
}
function trackHead(head, fk, target, dt) {
  const ray = sub(target, fk.headC);
  const x = dot(ray, fk.tFwd), z = dot(ray, fk.r);
  const pan = clamp(Math.atan2(z, x), -1.22, 1.22);
  const tilt = clamp(Math.atan2(dot(ray, fk.tUp), Math.hypot(x, z)), -1.02, 0.55);
  // Servo in neck space. Limit the combined rate and acceleration, including
  // when a new target appears behind the robot or a hover target changes.
  const dp = pan - head.pan, dtlt = tilt - head.tilt;
  const gain = Math.min(5, P.headRate / (Math.hypot(dp, dtlt) || 1e-9));
  const vp = dp * gain - head.panRate, vt = dtlt * gain - head.tiltRate;
  const step = Math.min(1, 18 * dt, P.headAccel * dt / (Math.hypot(vp, vt) || 1e-9));
  head.panRate += vp * step;
  head.tiltRate += vt * step;
  head.pan += head.panRate * dt;
  head.tilt += head.tiltRate * dt;
  const forward = add(mul(fk.tFwd, Math.cos(head.pan)), mul(fk.r, Math.sin(head.pan)));
  return add(fk.headC, add(mul(forward, Math.cos(head.tilt)), mul(fk.tUp, Math.sin(head.tilt))));
}

// Express the pose in the base frame so a turn carries both arms with it.
// Angle is the downward inclination of the tool. Roll is the closing axis
// about that tool, continuous even when the tool points straight down.
const down = Math.PI / 2;
// Idle/carry: the working arm hangs relaxed beside the body, hand just above
// the basket edge, elbow softly bent.
const carry = {
  y: P.carryY, pitch: 0, f: KIN.waist.fwd + 0.06, h: P.carryY - 0.35,
  r: 0.21, angle: 1.45, roll: -down, swivel: 0,
};
function posture(B, p) {
  const f = fwdOf(B.yaw), r = rightOf(B.yaw);
  const local = add(mul(f, p.f), mul(r, p.r));
  const tangent = add(mul(f, Math.sin(p.angle)), mul(UP, Math.cos(p.angle)));
  return {
    x: B.x, z: B.z, yaw: B.yaw, waistY: p.y, pitch: p.pitch, swivel: p.swivel,
    toolR: add(v3(B.x, p.h, B.z), local),
    handDirR: sub(mul(f, Math.cos(p.angle)), mul(UP, Math.sin(p.angle))),
    jawAxis: add(mul(tangent, Math.cos(p.roll)), mul(r, Math.sin(p.roll))),
  };
}
function blendPose(a, b, t, bow = 0, delay = 0) {
  const body = ramp(t);
  const arm = ramp((t - delay) / (1 - delay));
  return {
    y: lerp(a.y, b.y, body), pitch: lerp(a.pitch, b.pitch, body),
    f: lerp(a.f, b.f, arm) + 4 * bow * arm * (1 - arm),
    h: lerp(a.h, b.h, arm), r: lerp(a.r, b.r, arm),
    angle: lerp(a.angle, b.angle, arm), roll: lerp(a.roll, b.roll, arm),
    swivel: lerp(a.swivel, b.swivel, arm),
  };
}

const axes = (v, x, y, z) => v3(dot(v, x), dot(v, y), dot(v, z));
const cross = (a, b) => v3(a.y*b.z-a.z*b.y, a.z*b.x-a.x*b.z, a.x*b.y-a.y*b.x);
// Measure the joint frames, not just Cartesian tool speed. Upper link and
// hinge axis in the torso frame, elbow flexion, then tool axes in the forearm.
function jointFrames(q, fk) {
  const out = [];
  for (const side of ['R', 'L']) {
    const u = fk.seg['upper' + side], v = fk.seg['fore' + side];
    const a = norm(sub(u.b, u.a)), b = norm(sub(v.b, v.a)), n = norm(cross(a, b));
    out.push(axes(a, fk.tFwd, fk.tUp, fk.r), axes(n, fk.tFwd, fk.tUp, fk.r),
      v3(Math.acos(clamp(dot(a, b), -1, 1)), 0, 0));
    if (side === 'R') {
      const x = cross(n, b);
      out.push(axes(q.handDirR, x, n, b), axes(q.jawAxis, x, n, b));
    }
  }
  return out;
}

// Time-scale a whole move together. Lift and pitch have closed-form bounds.
// For the nonlinear two-link IK, sample normalized-time joint derivatives
// once at planning time. A small margin covers the intervals between samples.
function poseMove(a, b, minimum, bow = 0, delay = 0) {
  const sample = t => blendPose(a, b, t, bow, delay);
  let seconds = Math.max(minimum, duration(b.y - a.y, P.liftLimits), duration(b.pitch - a.pitch, P.pitchLimits));
  const count = 80, peaks = [0, 0, 0], prev = [[], [], []];
  for (let i = 0; i <= count; i++) {
    const q = posture(WORLD.start, sample(i / count));
    let frame = jointFrames(q, forwardKinematics(q));
    for (let k = 0; k < 3; k++) {
      const old = prev[k];
      prev[k] = frame;
      if (!old.length) break;
      frame = frame.map((v, j) => mul(sub(v, old[j]), count));
      for (const v of frame) peaks[k] = Math.max(peaks[k], len(v));
    }
  }
  for (let k = 0; k < 3; k++) seconds = Math.max(seconds, 1.025 * Math.pow(peaks[k] / P.armLimits[k], 1 / (k + 1)));
  return { sample, seconds };
}

function pickMoves(plan, obj, slot) {
  const spec = WORLD.kinds[obj.kind];
  // Square faces are equivalent every quarter turn. Keep the mug handle
  // perpendicular to the jaws. Round objects need no wrist alignment.
  const relative = obj.yaw - plan.yaw;
  const period = obj.kind === 'cube' ? down : Math.PI;
  const align = obj.kind === 'cup' ? relative - down : relative;
  const roll = obj.kind === 'cube' || obj.kind === 'cup' ? align - Math.round(align / period) * period : 0;
  const { f, r, grasp } = plan.off;
  const contact = { y: P.pickY, pitch: P.pickPitch, f, h: grasp, r, angle: down, roll, swivel: 1 };
  const above = { ...contact, f: f + P.creep, h: grasp + 0.135, y: P.pickY + 0.02, pitch: P.pickPitch * 0.92 };
  // Park cup handles diagonally, clear of adjacent cargo and the deck lip.
  const trayRoll = obj.kind === 'cup' ? 0.69 : 0;
  const raised = { ...contact, f: 0.43, r: 0.18, h: 0.82, y: P.carryY, pitch: 0, roll: trayRoll, swivel: 1.24 };
  const place = { ...raised, f: slot.f, r: slot.r, y: P.stowY, pitch: P.stowPitch,
    h: KIN.base.deck + grasp, swivel: 2 };
  const over = { ...place, h: place.h + 0.14 };
  const gap = 2 * spec.r;
  const closeTime = Math.max(P.graspTime, duration((KIN.maxGap - gap) / 2, P.fingerLimits));
  const pre = poseMove(carry, above, 1.68, 0.048, 0.11);
  const reach = poseMove(above, contact, P.descendTime);
  // Start folding the elbow on the way up. Keep the load vertical while
  // drawing it in, with the same time scaling checks as for the descent.
  const lift = poseMove(contact, raised, P.liftTime, -0.012);
  const transfer = poseMove(raised, over, 1.02, 0.048);
  const lower = poseMove(over, place, 0.58);
  const retract = poseMove(over, carry, 1.08, 0.084);
  // One timeline for all joints and the two jaws. Reverse the vertical
  // placement path before folding back up so the fingers clear the object.
  const stow = [
    { ...transfer, mode: 'transfer' }, { ...lower, mode: 'lower' },
    { sample: () => place, seconds: closeTime, mode: 'release' },
    { sample: t => lower.sample(1 - t), seconds: lower.seconds, mode: 'withdraw' },
    { ...retract, mode: 'return' },
  ];
  return { pre, reach, lift, stow, gap, closeTime, roll, trayRoll };
}

// ---------- coordinator ----------
export function createCoordinator(opts = {}) {
  let seed = (opts.seed ?? 7) >>> 0;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const KINDS = Object.keys(WORLD.kinds);
  let kindIx = 0;

  const initial = forwardKinematics(posture(WORLD.start, carry));
  const st = {
    t: 0,
    base: idleBase(), pose: carry, gripper: 1,
    phase: 'idle', objects: [], queue: [], nextId: 1, job: null,
    head: headState(), look: add(add(initial.headC, mul(initial.f, 1.5)), v3(0,-0.35,0)), hoverLook: null,
    trace: { base: [], hand: [] }, traceAcc: 0,
    pac: { planning: 0, acting: 0, controlling: 0 },
  };

  // ----- world queries -----
  const floorObjs = (exceptId) => st.objects.filter((o) => !o.held && !o.stowed && !o.gone && o.id !== exceptId);
  function baseBlocked(x, z, exceptId) {
    const R = KIN.base.r;
    if (!inFloor(x, z, R)) return true;
    if (furnitureHit(x, z, R)) return true;
    for (const o of floorObjs(exceptId)) if (Math.hypot(x - o.pos.x, z - o.pos.z) < R + WORLD.kinds[o.kind].r + 0.03) return true;
    return false;
  }

  function planFor(obj, from) {
    const off = pickOffset(obj.kind);
    const toObj = Math.atan2(obj.pos.z - from.z, obj.pos.x - from.x);
    const block = (x, z) => baseBlocked(x, z, obj.id);
    const grid = makeGrid(block);
    const cands = [];
    for (let k = 0; k <= 9; k++) for (const s of k ? [1, -1] : [1]) cands.push(toObj + s * k * (Math.PI / 9));
    for (const yaw of cands) {
      const f = fwdOf(yaw), r = rightOf(yaw);
      const stance = { x: obj.pos.x - f.x * off.f - r.x * off.r, z: obj.pos.z - f.z * off.f - r.z * off.r, yaw };
      const approach = { x: stance.x - f.x * P.creep, z: stance.z - f.z * P.creep };
      const lead = { x: approach.x - f.x * 0.35, z: approach.z - f.z * 0.35 };
      if (block(stance.x, stance.z) || block(approach.x, approach.z) || !segFree(block, approach, stance)) continue;
      let pts;
      if (!block(lead.x, lead.z) && segFree(block, lead, approach)) {
        const head = Math.hypot(lead.x - from.x, lead.z - from.z) < 0.05 ? [{ x: from.x, z: from.z }] : astar(grid, from, lead);
        if (!head) continue;
        pts = [...head, approach];
      } else {
        pts = astar(grid, from, approach); if (!pts) continue;
      }
      pts = shortcut(block, pts);
      if (pts.length === 1) pts.unshift({ x: from.x, z: from.z });
      if (pts.some((p, i) => i && !segFree(block, pts[i-1], p))) continue;
      const path = drivePath(pts, from, yaw, block);
      return { ok: true, stance, approach, path, off, yaw };
    }
    return { ok: false, reason: 'no-stance' };
  }

  function validate(x, z) {
    const kr = 0.06;
    if (!inFloor(x, z, kr + 0.02)) return { ok: false, reason: 'outside' };
    if (furnitureHit(x, z, kr + 0.03)) return { ok: false, reason: 'furniture' };
    if (Math.hypot(x - st.base.x, z - st.base.z) < KIN.base.r + kr + 0.06) return { ok: false, reason: 'robot' };
    for (const o of floorObjs()) if (Math.hypot(x - o.pos.x, z - o.pos.z) < WORLD.kinds[o.kind].r + kr + 0.07) return { ok: false, reason: 'crowded' };
    if (st.queue.length >= P.maxQueue) return { ok: false, reason: 'queue-full' };
    return { ok: true };
  }

  function preview({ x, z }) {
    const v = validate(x, z);
    if (!v.ok) return v;
    const tmp = { id: -1, kind: 'cube', pos: v3(x, 0, z) };
    const plan = planFor(tmp, st.base);
    if (!plan.ok) {
      // distinguish "nowhere to stand" from "cannot drive there"
      return { ok: false, reason: plan.reason };
    }
    return { ok: true, stance: plan.stance, path: plan.path.pts.filter((_, i, pts) => i % 3 === 0 || i === pts.length - 1) };
  }

  function drop({ x, z, kind }) {
    const v = preview({ x, z });
    if (!v.ok) return v;
    const k = kind && WORLD.kinds[kind] ? kind : KINDS[kindIx++ % KINDS.length];
    const o = { id: st.nextId++, kind: k, pos: v3(x, P.dropHeight, z), yaw: rand() * Math.PI * 2, held: false, stowed: false, gone: false, age: 0 };
    st.objects.push(o); st.queue.push(o.id);
    return { ok: true, id: o.id };
  }

  function startNextJob() {
    while (st.queue.length) {
      const id = st.queue.shift();
      const obj = st.objects.find(o => o.id === id);
      if (!obj || obj.gone) continue;
      const plan = planFor(obj, st.base);
      if (!plan.ok) { obj.gone = true; continue; }
      const stored = st.objects.filter(o => o.stowed && !o.gone);
      const oldest = stored.length >= KIN.tray.length ? stored.sort((a,b) => a.stowedAt - b.stowedAt)[0] : null;
      const slot = oldest ? oldest.slot : KIN.tray.findIndex((_, i) => !stored.some(o => o.slot === i));
      const moves = pickMoves(plan, obj, KIN.tray[slot]);
      const legs = plan.path.legs;
      const lastDrive = legs.findLast(leg => leg.distance !== 0);
      if (lastDrive) lastDrive.time = Math.max(lastDrive.time, moves.pre.seconds);
      // Start lowering during the last translation, even when a tight
      // approach needs a final turn. Stretch the pose to finish on heading.
      const finalTurn = legs.at(-1)?.distance === 0 ? legs.at(-1).time : 0;
      if (lastDrive) moves.pre.seconds += finalTurn;
      const travelTime = Math.max(moves.pre.seconds, legs.reduce((t, leg) => t + leg.time, 0));
      const endYaw = legs.reduce((a, leg) => a + leg.turn, st.base.yaw);
      const creep = { ...plan.approach, yaw: endYaw, distance: P.creep, turn: 0, time: moves.reach.seconds, travel: plan.path.travel };
      st.job = { obj, plan, moves, slot, oldest, travelTime, endYaw, creep,
        startWheel: st.base.wheelAngle, startTime: st.t, mode: 'plan' };
      st.trace.hand = [];
      st.phase = 'plan';
      return;
    }
    st.job = null;
    st.phase = 'idle';
  }

  // Evaluate by elapsed time rather than counting frames. A frame straddling
  // a boundary samples the next move with its residual time, even at 20 Hz.
  function motion(job) {
    const B = st.base, { obj, moves, travelTime } = job;
    const ratio = moves.gap / KIN.maxGap;
    let t = st.t - job.startTime;
    if (t < P.planTime) return [1, 0, 0];
    t -= P.planTime;
    if (t < travelTime) {
      st.phase = 'approach';
      advanceDrive(job, B, t);
      const u = 1 - (travelTime - t) / moves.pre.seconds;
      job.mode = u > 0 ? 'overlap' : 'approach';
      st.pose = moves.pre.sample(u);
      const active = Math.max(Math.abs(B.v) / P.vmax, Math.abs(B.omega) / P.yawRate);
      return [0, 0.82 * ramp((u - 0.11) / 0.89), 0.1 + 0.9 * active];
    }

    t -= travelTime;
    // Last 60 mm of base travel cancel the relative change in tool reach.
    drive(B, job.creep, t, job.startWheel);
    if (t < moves.reach.seconds) {
      job.mode = st.phase = 'reach';
      st.pose = moves.reach.sample(t / moves.reach.seconds);
      return [0, 0.9, 0.45];
    }

    t -= moves.reach.seconds;
    if (t < moves.closeTime + P.contactTime) {
      job.mode = st.phase = 'grasp';
      job.contact = t >= moves.closeTime;
      st.pose = moves.reach.sample(1);
      st.gripper = lerp(1, ratio, ramp(t / moves.closeTime));
      return [0, 0.4, 1];
    }

    t -= moves.closeTime + P.contactTime;
    if (!obj.held && !obj.stowed) {
      obj.held = true;
      obj.relativeYaw = obj.yaw - job.endYaw - moves.roll;
    }
    st.gripper = ratio;
    if (t < moves.lift.seconds) {
      job.mode = st.phase = 'lift';
      st.pose = moves.lift.sample(t / moves.lift.seconds);
      return [0, 0.8, 0.5];
    }
    t -= moves.lift.seconds;
    if (job.oldest) job.oldest.gone = true;
    st.phase = 'stow';
    for (const move of moves.stow) {
      if (move.mode === 'release' && !obj.stowed) {
        obj.held = false;
        obj.stowed = true;
        obj.slot = job.slot;
        obj.stowedAt = st.t;
        obj.trayYaw = obj.relativeYaw + moves.trayRoll;
      }
      if (t < move.seconds) {
        job.mode = move.mode;
        const u = t / move.seconds;
        st.pose = move.sample(u);
        if (obj.stowed) st.gripper = move.mode === 'release' ? lerp(ratio, 1, ramp(u)) : 1;
        return [0, 0.7, move.mode === 'release' ? 0.88 : 0.32];
      }
      t -= move.seconds;
    }
    st.gripper = 1;
    st.pose = carry;
    startNextJob();
    return [0, 0, 0];
  }

  function update(dt) {
    dt = clamp(dt, 0, 0.05);
    if (st.phase === 'idle' && st.queue.length) startNextJob();
    st.t += dt;
    for (const o of st.objects) o.age += dt;
    const [pacP, pacA, pacC] = st.job ? motion(st.job) : [0, 0, 0];
    const B = st.base;
    // Yaw is unwrapped. A positive yaw turns towards +right, so the
    // outside (left) drive travels farther. Old clients keep the mean.
    const turn = (B.yaw - WORLD.start.yaw) * KIN.base.track / (2 * KIN.base.wheelR);
    B.wheelAngleL = B.wheelAngle + turn;
    B.wheelAngleR = B.wheelAngle - turn;

    const q = posture(B, st.pose);
    const fk = forwardKinematics(q);
    for (const o of st.objects) {
      if (o.gone) continue;
      if (o.held) {
        o.pos = sub(fk.toolR, mul(UP, WORLD.kinds[o.kind].h * 0.6));
        o.yaw = B.yaw + st.pose.roll + o.relativeYaw;
      } else if (o.stowed) {
        const slot = KIN.tray[o.slot];
        o.pos = add(add(v3(B.x, KIN.base.deck, B.z), mul(fk.f, slot.f)), mul(fk.r, slot.r));
        o.yaw = B.yaw + o.trayYaw;
      } else {
        o.pos.y = dropHeight(o.age, o.kind);
      }
    }
    st.objects = st.objects.filter(o => !o.gone || (o.goneAt ??= st.t) >= st.t - 1);
    const job = st.job;
    const focus = job ? (job.obj.held || st.phase === 'stow' ? fk.toolR : add(job.obj.pos, v3(0, 0.05, 0)))
      : st.hoverLook || add(add(fk.headC, mul(fk.f, 1.5)), v3(0, -0.35, 0));
    st.look = trackHead(st.head, fk, focus, dt);

    // traces (≈ 30 Hz)
    st.traceAcc += dt;
    if (st.traceAcc > 1 / 30) {
      st.traceAcc = 0;
      const bt = st.trace.base, ht = st.trace.hand;
      if (!bt.length || Math.hypot(bt[bt.length - 1].x - B.x, bt[bt.length - 1].z - B.z) > 0.02) bt.push({ x: B.x, z: B.z, t: st.t });
      // hand trace only covers the coordinated part of a pick (approach → reach → grasp → lift), not stowing
      const handPhase = st.phase === 'approach' || st.phase === 'reach' || st.phase === 'grasp' || st.phase === 'lift';
      if (handPhase && (!ht.length || len(sub(ht[ht.length - 1], fk.toolR)) > 0.01)) ht.push({ x: fk.toolR.x, y: fk.toolR.y, z: fk.toolR.z, t: st.t });
      while (bt.length && bt[0].t < st.t - P.traceSecs) bt.shift();
      while (ht.length && ht[0].t < st.t - P.traceSecs) ht.shift();
    }

    // P/A/C smoothing
    const k = 1 - Math.exp(-dt / 0.22);
    st.pac.planning = lerp(st.pac.planning, pacP, k);
    st.pac.acting = lerp(st.pac.acting, pacA, k);
    st.pac.controlling = lerp(st.pac.controlling, pacC, k);

    return snapshot(fk);
  }

  const LABELS = { idle: 'Waiting for a drop', plan: 'Choosing where to stand', approach: 'Driving over', reach: 'Reaching down', grasp: 'Grasping', lift: 'Lifting', stow: 'Stowing' };
  function snapshot(fk) {
    const job = st.job;
    let label = LABELS[st.phase];
    if (st.phase === 'approach' && job?.mode === 'overlap') label = 'Bending while driving';
    return {
      phase: st.phase, motion: job?.mode ?? 'idle', label, t: st.t,
      base: { ...st.base },
      waist: { y: st.pose.y, pitch: st.pose.pitch },
      seg: fk.seg,
      torsoBasis: { fwd: fk.tFwd, up: fk.tUp, right: fk.r },
      head: { pos: fk.headC, look: st.look, ...st.head },
      gripper: {
        leftOpen: 0.4 - 0.3 * clamp(st.pose.pitch / P.pickPitch, 0, 1),
        open: st.gripper, gap: KIN.maxGap * st.gripper, axis: posture(st.base, st.pose).jawAxis,
        closure: st.phase === 'grasp' ? clamp((1 - st.gripper) /
          (1 - job.moves.gap / KIN.maxGap), 0, 1) : 0,
        contact: !!(job?.obj.held || (st.phase === 'grasp' && job?.contact)),
      },
      tool: fk.toolR, reachDeficit: fk.reachDeficit, armExtension: fk.extR,
      objects: st.objects.map((o) => ({ id: o.id, kind: o.kind, pos: { ...o.pos }, yaw: o.yaw, held: o.held, stowed: o.stowed, gone: o.gone, age: o.age, queued: st.queue.indexOf(o.id) + 1 || 0 })),
      target: job ? { id: job.obj.id, stance: job.plan.stance, path: job.plan.path.pts } : null,
      trace: st.trace,
      pac: { ...st.pac },
    };
  }

  function reset() {
    st.base = idleBase();
    st.pose = carry;
    st.gripper = 1;
    st.objects = []; st.queue = []; st.job = null; st.phase = 'idle';
    st.trace = { base: [], hand: [] }; st.traceAcc = 0;
    st.pac = { planning: 0, acting: 0, controlling: 0 };
    st.head = headState(); st.hoverLook = null;
    const fk = forwardKinematics(posture(st.base, st.pose));
    st.look = add(add(fk.headC, mul(fk.f, 1.5)), v3(0, -0.35, 0));
  }

  function lookAt(p) { st.hoverLook = p ? v3(p.x, p.y ?? 0, p.z) : null; }

  return { preview, drop, update, reset, lookAt, get state() { return snapshot(forwardKinematics(posture(st.base, st.pose))); } };
}

export const PARAMS = P;
// Shared motion primitives for the two constrained-contact tasks.
export { drive, ramp, carry, posture, headState, trackHead };
