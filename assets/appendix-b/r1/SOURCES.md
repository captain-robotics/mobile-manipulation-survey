# R1 Pro v2 / MobileRUA

This example adds the 27-dimensional MobileRUA row in Table B.1. It does not
replace the 16-dimensional Mobile ALOHA example.

## Action interface and kinematics

- [MobileRUA, Appendix A](https://arxiv.org/html/2612.14377v2#A1): B1K simulation,
  R1 Pro v2; base velocity 3 + torso absolute joint targets 4 + arm absolute
  joint targets 8×2 + independent finger forces 2×2 = 27.
- [Official code](https://github.com/kaname-madoka18/MobileRUA/tree/51f9829fd2f0aecaf625bd6d7e07fbb5ac2b9fb8/mobilerua/robots/r1_pro):
  `assets/robot_config/model.urdf`, `joints.json`, `assets/profile/robot_contract.json`,
  and `assets/profile/evaluator_robot.yaml`.
- `model.urdf` defines all joint origins, axes, limits and parent-child relations.
  Torso axes are +Y, +Y, −Y, +Z, with successive heights .4, .3, .09962 m.
- The standard end-effector tools hold arm J8 and torso yaw at zero. The viewer
  exposes these action channels for inspection; it does not claim these sweeps
  are trajectories produced by the published agent.
- Finger commands are independent efforts in [−20,20] N. Their short inward
  movement is a direction illustration, not position control or simulated contact.

## Exterior geometry

The original MobileRUA simulation meshes are referenced by an external local
asset manifest, not included in that code checkout. This viewer therefore uses
an explicitly labeled **adapted exterior**, not those exact simulation meshes:

- [Manufacturer R1 Pro 2026 CAD](https://github.com/userguide-galaxea/robot_descriptions/tree/a19269bcff8c7924dbdf205184f2934f835d60b8/r1pro_description/r1pro_g1z_2026_description/meshes)
  for base, steering modules, torso and arms. The package declares BSD licensing.
- [GalaxeaManipSim R1 CAD](https://github.com/OpenGalaxea/GalaxeaManipSim/tree/abe7f5161eeaa150e6eaffdf443af5df7f23f356/galaxea_sim/assets/r1/meshes)
  for G1-style grippers / wrist camera housings.
- Torso exterior Z lengths rescaled .35→.4, .35→.3, .075322→.09962 m.
  Source joint transforms are never replaced with 2026 hardware transforms.
  Gripper visuals rotate +90° about Y to map their source +X direction to the simulation −Z tool direction; the right fingers reuse the identical left-side geometry to match the simulation finger numbering. The stereo camera bar is schematic. CAD materials become neutral white.
- Meshes reduced to at most 9,000 triangles each. Exact inputs and SHA-256
  identities are recorded in `mesh-sources.json`; full joint metadata is in
  `kinematics.json`. The viewer loads `model.json.gz` only when selected.

## Motion presentation

Finite, reduced-excursion demonstrations stay within source joint limits.
Left-side labels stand for bilateral ×2 counts. Selected axes are orange and
kinematic descendants cyan. The omnidirectional base aligns its three steerable
wheels before translation or rotation; wheel spins are derived from travel and
0.07 m wheel radius. Wheel actuators are not counted as additional policy actions.
No force/contact dynamics, physical stability, or policy reproduction is claimed.

## Motion review — 2026-12-24

- Joint/finger demonstrations: 3.0 → 1.7 seconds; base demonstrations:
  4.2 → 2.4 seconds. Joint sweeps use a squared-sine envelope with zero endpoint
  velocity; base travel uses smoothstep after steering alignment. Interrupted
  demonstrations return to the reference pose over 180 ms before starting again.
- Finger force arrows reverse between the inward and outward illustrative phases.
  Prismatic fingers no longer display a rotational-axis ring. Both language
  versions explicitly distinguish force commands from illustrative displacement.
- Camera matrices now update before projecting labels, avoiding stale leader-line
  positions when rotating or zooming the camera.
- Table B.1 MobileRUA row cross-check: arms 8×2, torso 4, base 3, finger forces
  2×2 = 27. There are 17 visible left-side/central controls, with bilateral counts
  shown as ×2. T4 and J8 tool-lock caveats remain unchanged.
- Checked all 17 controls from front, side and rear; inspected both fingers at
  enlarged open/closed/reopening poses. For 14 joint/finger sweeps, sampled 21
  positions per excursion with FCL triangle-mesh intersection queries against the
  actual displayed mesh transforms: no nonadjacent body/arm/gripper surface
  intersections were detected. Adjacent joint housings and guide interfaces have
  existing assembly intersections and were inspected visually, not classified
  as proof of collision-free hardware. Wheel assemblies were not included in
  this articulated-body mesh test. This checks these illustrative excursions,
  not arbitrary joint configurations or dynamic feasibility.
- Browser checks: all controls load; English/Chinese copy and 390px enlarged-text
  layout pass; interrupted motion preserves its current pose before the smooth
  return; a joint demonstration has returned to rest by 1.9 seconds. No browser
  errors or duplicated Three.js requests observed.

## Part close-ups

Selecting a part now fits a dedicated oblique camera view to its geometry in
480 ms: the four torso pivots and neighboring link housings, the complete left
arm chain, both left fingers with their wrist connection, or the steerable base.
The fit reserves space for overlaid buttons and adapts to viewport width. Manual
pointer/keyboard/wheel input immediately cancels camera interpolation; reset
returns to the original whole-robot view. Reduced-motion preferences use an
instant view change. Individual control clicks keep the selected close-up.
