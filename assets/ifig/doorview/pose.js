import { KIN, forwardKinematics } from '../../js/hero/coord.js';

// §1 doorHandleCoords / doorStepBackPose, in the SVG's x,y convention.
// Place the hinge at the world origin. Vertical in the plan is +Z here.
const scale = (KIN.L1 + KIN.L2) / (68 + 63);
const radians = degrees => degrees * Math.PI / 180;
export const width = 150 * scale;
export const spindle = { x: 136 * scale, y: .84, z: 9 * scale };
export const limits = { poor: 19.75, planned: 42.25, wider: 84 };
const position = (x,y) => ({ x: (x-270)*scale, z: (y-44)*scale });
const clamp = u => Math.max(0, Math.min(1, u));
const smooth = u => u*u*(3 - 2*u);

export function baseAt(mode, angle) {
  const u = mode === 'wider' ? clamp(angle/84) : 0;
  const t = smooth(u), w = 1 - t;
  const base = mode === 'poor' ? position(479,134) : position(
    w*w*w*400 + 3*w*w*t*300 + 3*w*t*t*260 + t*t*t*160,
    w*w*w*182 + 3*w*w*t*200 + 3*w*t*t*220 + t*t*t*160);
  const handle = handleAt(radians(84*u));
  const yaw = Math.atan2(handle.z - base.z, handle.x - base.x);
  return { ...base, yaw };
}

function handleAt(a) {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: spindle.x*c - spindle.z*s, y: spindle.y, z: spindle.x*s + spindle.z*c };
}

// Integrate the rolling component and yaw once. Scrubbing backward retraces
// the exact same wheel positions, independent of drag speed and frame rate.
const rolls = [0];
for (let i = 1; i <= 168; i++) {
  const a = baseAt('wider', (i-1)/2), b = baseAt('wider', i/2);
  const heading = (a.yaw + b.yaw)/2;
  rolls.push(rolls[i-1] + ((b.x-a.x)*Math.cos(heading) + (b.z-a.z)*Math.sin(heading)) / KIN.base.wheelR);
}

export function pose(mode, degrees, lost) {
  const angle = Math.min(limits[mode], Math.max(0, degrees));
  const a = radians(angle);
  const base = baseAt(mode, angle);
  const t = mode === 'wider' ? angle*2 : 0;
  const turn = (base.yaw - baseAt(mode, 0).yaw)*KIN.base.track/(2*KIN.base.wheelR);
  const roll = rolls[Math.floor(t)] + (t % 1)*(rolls[Math.ceil(t)]-rolls[Math.floor(t)]);
  base.wheelAngleL = roll + turn;
  base.wheelAngleR = roll - turn;

  const handle = handleAt(a);
  const u = angle/limits[mode];
  const poor = mode === 'poor', planned = mode === 'planned';
  const pitch = poor ? .045 : planned ? .2*(1-u) : .2 - .12*Math.sin(Math.PI*u);
  const waistY = poor ? .76 + .108*u : planned ? .71 + .105*u : .66 - .05*Math.sin(Math.PI*u);
  // Approach the vertical pull along the leaf normal. Once contact fails,
  // release the jaws and retreat from the handle on the pull side.
  const s = Math.sin(a), c = Math.cos(a);
  const toolR = !lost ? handle : poor
    ? {x:handle.x + .061, y:handle.y - .041, z:handle.z + .095}
    : {x:handle.x - .07*s, y:handle.y - .036, z:handle.z + .07*c};
  // Use the outboard arm for the fixed planned stance. Reflect the pose
  // and model together so the gripper, not the torso, meets the near latch.
  if (planned) {
    base.z = -base.z;
    base.yaw = -base.yaw;
  }
  const mirror = planned ? -1 : 1;
  const fk = forwardKinematics({
    ...base, waistY, pitch, swivel: planned ? .74 : poor ? .32 : .25, toolR:{ ...toolR, z:toolR.z*mirror },
    handDirR: { x:s, y:0, z:-c*mirror },
  });
  const state = {
    base, seg:fk.seg, phase:'idle', t:0,
    torsoBasis:{ fwd:fk.tFwd, up:fk.tUp, right:fk.r },
    head:{ pos:fk.headC, look:{...handle,z:handle.z*mirror} },
    gripper:{ open:lost ? .85 : .036/KIN.maxGap, axis:{x:c,y:0,z:s*mirror} },
  };
  return { state, handle, angle, a, gap:fk.reachDeficit, extension:fk.extR };
}
