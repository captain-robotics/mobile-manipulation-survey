// Bento world coordinates are metres, Y up. The target frame has a vertical
// approach (-Y) and a fixed closing axis (+X), independent of chassis yaw.
import { KIN, WORLD, forwardKinematics, ramp } from '../../js/hero/coord.js';

export const table = { left: -.21, right: .42, depth: .96, height: .68, dx: .14, dz: .22 };
export const cube = WORLD.kinds.cube;
const height = table.height + .6 * cube.h;
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
export function targetAt(x,z) {
  return { x:clamp(x,-table.dx,table.dx), y:height, z:clamp(z,-table.dz,table.dz) };
}
export const hand = { x:0, y:-1, z:0 }, jaw = { x:1, y:0, z:0 };
const { torso, shoulderW, waist, base, L1, L2, L3 } = KIN;
const deg = Math.PI/180;

// Rest configurations and compliance for the redundant coordinates
// [base X, base Z, heading, lift, pitch]. A small compliance preserves that
// coordinate. Each family also retains a preferred shoulder-to-wrist span
// and an elbow pole, so the two-link IK stays on the same branch on a drag.
const families = [
  { seed:[-.525,-.17,  3*deg,.820,  3*deg], weight:[.07,.11,.17,.10,.06], span:.55, pole:[-.35,-.9,.55] },
  { seed:[-.930,-.09, -5*deg,.712, 47*deg], weight:[.14,.10,.12,.06,.18], span:.60, pole:[-.12,-.7,.9] },
  { seed:[-.562,-.60, 30*deg,.665, 18*deg], weight:[.09,.065,.24,.07,.12], span:.51, pole:[-.48,1.20,1] },
  { seed:[-.70, .23,-32*deg,.583, 12*deg], weight:[.11,.06,.17,.05,.10], span:.64, pole:[.03,.58,1] },
];

export function solve(target, index) {
  const {seed,weight,span,pole} = families[index];
  const reach = span + (index === 3 ? .05 : .18)*target.x + .018*target.z;
  const q = seed.slice();
  // Let the stance follow lateral motion more than depth. The preferred
  // heading changes continuously with the bearing from the rest stance.
  q[0] += .48*target.x;
  q[1] += .78*target.z;
  q[2] += Math.atan2(target.z-q[1],target.x-q[0]) - Math.atan2(-seed[1],-seed[0]);
  const [px,py,pz] = pole;
  const elbowHint = {x:px,y:py,z:pz};

  // Weighted projection onto the preferred reach sphere. The Jacobian
  // is the gradient of shoulder-to-wrist distance, not tool-to-base range.
  // Maintain table clearance and joint limits even at the drag boundaries.
  for (let iter=0;iter<16;iter++) {
    q[2] = clamp(q[2],seed[2]-.28,seed[2]+.28);
    q[3] = clamp(q[3],Math.max(waist.yMin,seed[3]-.12),Math.min(waist.yMax,seed[3]+.12));
    q[4] = clamp(q[4],Math.max(0,seed[4]-.17),Math.min(KIN.pitchMax,seed[4]+.17));
    const c = Math.cos(q[2]), s = Math.sin(q[2]);
    const clearance = .5*(base.len*Math.abs(c)+base.wid*Math.abs(s)) + .01;
    q[0] = Math.min(q[0],table.left-clearance,seed[0]+.23);
    const f = waist.fwd+torso*Math.sin(q[4]);
    const sx = c*f-s*shoulderW, sz = s*f+c*shoulderW;
    const x = q[0]+sx-target.x, z = q[1]+sz-target.z;
    const y = q[3]+torso*Math.cos(q[4])-target.y-L3;
    const d = Math.hypot(x,y,z);
    if (Math.abs(d-reach)<1e-6 || iter===15) break;
    const J = [x,z,z*sx-x*sz,y,torso*((c*x+s*z)*Math.cos(q[4])-y*Math.sin(q[4]))];
    const gradient = J.map((v,i) => v*weight[i]**2);
    const step = (reach-d)*d / (.0001 + gradient.reduce((sum,v,i) => sum+v*J[i],0));
    for (let i=0;i<q.length;i++) q[i] += step*gradient[i];
  }
  const [x,z,yaw,waistY,pitch] = q;
  const pose = {x,z,yaw,waistY,pitch,elbowHint,handDirR:hand,jawAxis:jaw,toolR:target};
  const fk = forwardKinematics(pose);
  const distance = fk.extR*(L1+L2);
  return {pose, shoulder:fk.seg.upperR.a, reachable:fk.reachDeficit===0 && distance>Math.abs(L1-L2)+.001};
}

// The base rolls in along its own heading. Grasp and release are shared
// events, even when scrubbing backwards or switching between views.
export const duration = 7.2;
export function timeline(t) {
  const retreat = t<2.8 ? 1-ramp(t/2.8) : ramp((t-6.6)/.6);
  const close = ramp((t-3.8)/.8)-ramp((t-6.4)/.2);
  const open = 1-(1-2*cube.r/KIN.maxGap)*close;
  const phase = t<2.8 || t>=6.6 ? 'approach' : t<3.8 ? 'align' : 'close';
  return {retreat,open,phase,close};
}

export function frame(solution, {retreat,open}) {
  const {pose,shoulder} = solution, t = pose.toolR;
  // Retract the hand vertically before folding inwards. Flat endpoints
  // ensure the fingers are clear of the block during the lateral move.
  const travel = -.084*retreat**3;
  const dx = travel*Math.cos(pose.yaw), dz = travel*Math.sin(pose.yaw);
  const toolR = { x:t.x+dx+(shoulder.x-t.x)*.32*retreat**3,
    y:t.y+.19*retreat, z:t.z+dz+(shoulder.z-t.z)*.32*retreat**3 };
  const q = {...pose,x:pose.x+dx,z:pose.z+dz,toolR,
    pitch:pose.pitch*(1-.52*retreat**3),waistY:pose.waistY+(.72-pose.waistY)*.35*retreat};
  const fk = forwardKinematics(q);
  const {upperR:a,foreR:b} = fk.seg;
  const dot = (a.b.x-a.a.x)*(b.b.x-b.a.x)+(a.b.y-a.a.y)*(b.b.y-b.a.y)+(a.b.z-a.a.z)*(b.b.z-b.a.z);
  const elbow = Math.acos(clamp(dot/(L1*L2),-1,1))/deg;
  const state = {
    phase:'reach', base:{x:q.x,z:q.z,yaw:q.yaw,wheelAngle:travel/base.wheelR}, seg:fk.seg,
    head:{pos:fk.headC,look:t}, torsoBasis:{fwd:fk.tFwd,up:fk.tUp,right:fk.r},
    gripper:{axis:jaw,open}
  };
  return {state,base:Math.hypot(t.x-q.x,t.z-q.z),lift:fk.Wp.y,
    waist:q.pitch/deg,elbow,reachable:solution.reachable && !fk.reachDeficit};
}
