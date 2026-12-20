// Metres, y up. The props, hit testing and controller share these contact frames.
import { KIN, drive, forwardKinematics, headState, ramp, trackHead } from './coord.js';

export const FRIDGE = { x: .48, z: -.90, radius: .75, proud: .15, height: .96, width: .86, max: 85 };
export const TABLE = { z: .1, height: .67, half: 1.71, depth: .55, limit: 1.51, grip: .076 };
const lerp = (a, b, u) => a + (b - a) * u;
const mix = (a, b, u) => ({ x: lerp(a.x,b.x,u), y: lerp(a.y,b.y,u), z: lerp(a.z,b.z,u) });
const pointAt = (base, f, r, y) => ({
  x: base.x + f * Math.cos(base.yaw) - r * Math.sin(base.yaw), y,
  z: base.z + f * Math.sin(base.yaw) + r * Math.cos(base.yaw),
});

export function handleAt(angle) {
  const { x,z,radius,proud,height } = FRIDGE;
  const c = Math.cos(angle), s = Math.sin(angle);
  return { x: x - radius*c + proud*s, y: height, z: z + radius*s + proud*c };
}

const gripBase = { x: FRIDGE.x - .86, z: FRIDGE.z + 1, yaw: -2.95 };
const tableBase = x => ({ x: x - .25, z: TABLE.z - .645, yaw: 0 });
const rad = Math.PI/180;

function doorPose(base, angle) {
  // Swivel about the lift column while keeping both wheels planted. The
  // vertical bar lets the jaws rotate around it as the door swings out.
  const s = Math.sin(angle);
  const yaw = -1.65 + 1.05*s;
  const pivot = pointAt(base,KIN.waist.fwd,0,0);
  return {
    x:pivot.x - KIN.waist.fwd*Math.cos(yaw), z:pivot.z - KIN.waist.fwd*Math.sin(yaw), yaw,
    waistY:.70, pitch:.44-.17*s, toolR:handleAt(angle),
    handDirR:{x:.45*s,y:0,z:-1}, jawAxis:{x:1,y:0,z:.45*s}, elbowHint:{x:-.5,y:-.8,z:.8},
  };
}

// Last reachable whole degree, using the same IK as the moving solution.
export const fixedLimit = (() => {
  for (let i = 1; i <= FRIDGE.max; i++) {
    if (forwardKinematics(doorPose(gripBase, i * rad)).reachDeficit > 0) return i-1;
  }
  return FRIDGE.max;
})();

function pulledBase(degrees) {
  const distance = -.39 * Math.max(0,degrees-fixedLimit)/(FRIDGE.max-fixedLimit);
  const wheelAngle = distance/KIN.base.wheelR;
  const turn = -.55*distance, mid = turn/2;
  const delta = mid*KIN.base.track/KIN.base.wheelR;
  const chord = mid ? distance*Math.sin(mid)/mid : 0;
  const {x,z} = pointAt({...gripBase,yaw:gripBase.yaw+mid},chord,0,0);
  return {x,z,yaw:gripBase.yaw+turn,wheelAngle,wheelAngleL:wheelAngle+delta,wheelAngleR:wheelAngle-delta};
}

function robotState(mode, phase, t, base, pose, head, dt, open) {
  const fk = forwardKinematics(pose);
  const focus = mode === 'wipe' && phase === 'idle' ? pointAt(base,.63,-.84,1.22) : fk.toolR;
  const look = trackHead(head, fk, focus, dt);
  return {
    mode, phase, t, base, waist:{y:pose.waistY,pitch:pose.pitch},
    head:{pos:fk.headC,look,...head}, seg:fk.seg,
    torsoBasis:{fwd:fk.tFwd,up:fk.tUp,right:fk.r}, tool:fk.toolR,
    reachDeficit:fk.reachDeficit, armExtension:fk.extR,
    gripper:{axis:pose.jawAxis,open,contact:true},
    pac:{planning:+(phase === 'plan'),acting:+(phase === 'reach'),
      controlling:+['approach','step','wipe','pull'].includes(phase)},
  };
}

export function makeDoor() {
  let time = 0, degrees = 0;
  const head = headState();
  // Parametric traces survive a pause mid-drag and retrace exactly on reversal.
  // Trace the front corner to expose the short retreat behind the bumper.
  const trace = { base:[], hand:[] };
  function setAngle(value) {
    degrees = Math.max(0,Math.min(FRIDGE.max,value));
    trace.base.length = trace.hand.length = 0;
    for (let i=0;i<degrees+1;i++) {
      const d = Math.min(i,degrees);
      trace.hand.push(handleAt(d*rad));
      if (d >= fixedLimit) trace.base.push(pointAt(pulledBase(d),KIN.base.len/2,-KIN.base.wid/2,0));
    }
  }
  function update(dt) {
    time += dt;
    const angle = degrees*rad, base = pulledBase(degrees);
    const phase = degrees === FRIDGE.max ? 'complete' : degrees > fixedLimit ? 'step' : degrees ? 'pull' : 'idle';
    const state = robotState('fridge',phase,time,base,doorPose(base,angle),head,dt,.05/KIN.maxGap);
    return { ...state, angle, degrees, trace };
  }
  return { setAngle, update, get degrees() { return degrees; } };
}

function straight(base, distance, time, travel = 0) {
  return { ...base, distance, turn:0, time, travel };
}

export function makeWipe() {
  const planTime = .6, reachTime = .65, graspTime = .48;
  const base = { ...tableBase(-1.82), wheelAngle:0 };
  const head = headState();
  head.pan = -.92;
  head.tilt = 0;
  const trace = { base:[], hand:[] };
  let time = 0, sampled = -1, job = null;
  function start(range) {
    const stance = tableBase(range[0]);
    const distance = stance.x - base.x;
    const length = range[1]-range[0];
    job = {
      approach:straight(base,distance,Math.max(1.4,Math.abs(distance)*1.95)),
      stroke:straight(stance,length,Math.max(2.4,Math.abs(length)*2.15),distance),
      startWheel:base.wheelAngle, startTime:time, continued:!!job,
      target:{id:time,stance,path:[{x:base.x,z:base.z},stance]},
    };
    trace.base.length = trace.hand.length = 0;
    sampled = -1;
  }
  function update(dt) {
    time += dt;
    let phase = 'idle', progress = 0, reach = 0, prepare = 0, lift = 0;
    if (job) {
      const { approach, stroke, startWheel } = job;
      const driveT = time - job.startTime - planTime;
      const reachT = driveT - approach.time;
      const moveT = reachT - reachTime - graspTime;
      progress = ramp(moveT / stroke.time);
      prepare = ramp(1 + reachT / 1.35);
      reach = ramp(reachT/reachTime);
      lift = ramp((moveT - stroke.time)/.55);
      if (driveT < 0) phase = 'plan';
      else if (reachT < 0) phase = 'approach';
      else if (reachT < reachTime) phase = 'reach';
      else if (moveT < 0) phase = 'grasp';
      else if (moveT >= stroke.time) phase = 'complete';
      else phase = 'wipe';
      if (moveT <= 0) drive(base, approach, driveT, startWheel);
      else drive(base, stroke, moveT, startWheel);
    }
    base.wheelAngleL = base.wheelAngleR = base.wheelAngle;
    // Raise the pad clear of the edge, lower it, then scrub crosswise.
    const length = Math.abs(job?.stroke.distance ?? 0);
    const wave = Math.sin(progress * Math.ceil(length / .34) * 2*Math.PI);
    const toolR = pointAt(base,.25,.645 + .103*wave,TABLE.height + TABLE.grip);
    const raised = pointAt(base,.25,job?.continued ? .645 : .36 + .285*prepare,TABLE.height + TABLE.grip + .16);
    const pose = { ...base, waistY:.71 - .085*reach + .025*wave + .065*lift, pitch:.09 + .23*reach + .052*wave - .2*lift,
      toolR:mix(raised,toolR,reach-lift), handDirR:{x:0,y:-1,z:0}, jawAxis:{x:1,y:0,z:0},
      elbowHint:{x:-.92,y:.08,z:.34} };
    const state = robotState('wipe',phase,time,base,pose,head,dt,.084/KIN.maxGap);
    if (time - sampled >= 1/30) {
      sampled = time;
      const record = (points, p) => {
        const prev = points.at(-1);
        if (!prev || Math.hypot(p.x-prev.x,p.z-prev.z,(p.y||0)-(prev.y||0)) > .009) {
          points.push({ x:p.x,y:p.y,z:p.z,t:time });
        }
        while (points[0]?.t < time - 6) points.shift();
      };
      record(trace.base,base);
      record(trace.hand,state.tool);
    }
    return { ...state, progress, trace, length, target:job?.target };
  }
  return { start, update };
}
