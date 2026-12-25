# White-model embodiments

The two wheeled embodiments now use sourced visual meshes in `detail.json.gz`, with authored assembly framing and sensor details. `kinematics.js` supplies arm axes/limits. `mesh-sources.json` records the original URL and SHA-256 for each mesh. The models are educational visualizations, not verified full-system engineering assemblies. `scripts/build-appendix-white-models.py` reproduces the gzip JSON payload for offline use. Geometry buffers are shared between the two ALOHA arms.

## RT-1 / Everyday Robots

- Policy/body: https://arxiv.org/html/2212.06817#S4
- Kinematic metadata: https://github.com/simpler-env/ManiSkill2_real2sim/blob/main/mani_skill2_real2sim/assets/descriptions/googlerobot_description/google_robot_meta_sim_fix_fingertip.urdf
- The source is a research simulation description, not a verified Google manufacturer CAD release. License: `SIMPLER-LICENSE` (Apache-2.0).
- Seven revolute arm joints retain their source origins, axes and limits. The viewer commands six EEF pose coordinates using damped least-squares IK; it does not mislabel them as six motors. The source visual meshes, fixed transforms, TCP, articulated finger bases and finger tips are retained. The camera face is a neutral schematic overlay and all material textures are replaced with white/gray materials.
- 6 EEF + 1 gripper + 3 planar base + 1 discrete mode = 11 policy controls. Head/camera are context, not extra controls. The base lateral demo represents policy coordinates, not a wheel-contact or motion-planning simulation.
- EEF translations are at most 7 cm, rotations approximately 12.6 degrees, around an illustrative starting pose. These are viewer amplitudes, not limits or units claimed for the paper's action vector.

## Mobile ALOHA

- Original hardware and policy: https://arxiv.org/html/2401.02117#S2
- Assembly reference: https://docs.google.com/document/d/1_3yhWjodSNNYlpxkRCPIlvIAaQ76Nqk2wsqhnEVM6Dc/edit
- Six-axis ViperX family kinematics: https://github.com/Interbotix/interbotix_ros_manipulators/blob/main/interbotix_ros_xsarms/interbotix_xsarm_descriptions/urdf/vx300s.urdf.xacro
- The manufacturer's STL visuals and Xacro transforms are included for the base, six revolute joints, wrist, gripper bar and fingers. License: `INTERBOTIX-LICENSE`. The paper names ViperX 300 6DoF; the manufacturer description used here is `vx300s`. This is not a scan of the exact Stanford assembly. The Tracer housing and drive-wheel visuals come from https://github.com/agilexrobotics/tracer_ros/tree/master/tracer_description/meshes (accompanying notice: `TRACER-NOTICE`). The Tracer mesh is retained without decimation to preserve its separate CAD parts. Frame extrusions, slots, bolts, brackets, cables, casters, compute housing and cameras are illustrative additions based on the original assembly reference; their locations are not claimed to be mechanically exact.
- 6×2 arm + 1×2 gripper + 2 differential-base commands = 16. No teleoperation leader arms or actuated torso lift are added. Only the robot's left side is controllable in the demonstration; both sides remain visible for context.
- Per-joint motion is ±0.35 rad about an illustrative rest pose and clamped to source limits. Base controls demonstrate forward/reverse and yaw, not lateral travel.

## G1 / BSP

Uses the pre-existing Unitree G1 29-DoF + Dex3 model in `../g1`, now with matte white materials. The official license remains in `../g1/LICENSE`. Control count remains 7×2 arms + 7×2 hands + 3 waist + 6×2 legs = 43. Only left-side or central joint controls are displayed. No geometry or kinematic structure was regenerated for G1.

## Interaction scope

All animations are user-triggered kinematic illustrations, not learned-policy trajectories, dynamic simulation, contact-aware motion, or executable robot commands. Reduced-motion users get no autoplay on control selection; joint selection remains available without animation. Switching embodiments stops active playback. No continuous decorative rendering loop is used.

## Detailed interaction update

Selecting a single joint colors its link orange and downstream links pale gold; the fixed structure stays white. An axis shaft, rotation ring and directional arrow identify the selected axis. Joint and gripper selection preserves the viewing angle and zoom. Drag the model to rotate it; use the wheel to zoom. Controls are overlaid inside the model viewport; the selected joint name follows its projected axis. Preset view buttons and angle/play controls have been removed. A single reset button per visible model restores the initial pose, viewing angle and zoom.

RT-1 retains six policy EEF controls. A separately labeled seven-joint inspection panel permits physical-joint motion without adding dimensions to the policy table. An in-viewport switch separates physical-joint inspection from policy EEF controls; physical-joint buttons identify joints without displaying relative angles. Selecting an arm mesh also enters physical-joint inspection; selecting a finger enters the gripper demo.

## Language and presentation

The model interface follows the article appendix typography, surface colors and tab styling. `appendix-b-model-i18n.js` uses `MM_I18N_GET` and `mm:langchange` for the shared English/Chinese setting. It localizes static and dynamic labels, accessible names and tooltips without recreating WebGL scenes or resetting the view. Canonical source text is retained for repeated language switches.

## G1 interface comparison: BSP / Ψ₀

Both published real-robot configurations use a 29-DoF G1 with two 7-DoF Dex3-1 hands. BSP §4.1 specifies 43 joint targets executed through HoloMotion v1.4: https://arxiv.org/html/2611.22713v1#S4 . Ψ₀ §III defines 36 channels (14 arm + 14 hand + torso roll/pitch/yaw, base height, vx, vy, yaw rate, target yaw); §IV-A specifies hardware: https://arxiv.org/html/2603.12263v1 .

The interface toggle preserves all model transforms and camera parameters and stops any active animation at its current pose. The shared arm/hand joint buttons remain orange. Ψ₀ replaces individual waist/leg controls with two groups of four blue body commands. These are target/direction illustrations, not an implementation of the AMO controller. Body-command selection animates command graphics and an authored kinematic body illustration: RPY coordinates waist and leg joints; height bends both legs; Translation and target heading use two phased steps; yaw rate uses six alternating steps. Navigation uses with quintic swing-foot interpolation, 5.5 cm clearance, fixed world-space support-foot position/orientation targets, and damped numerical leg IK. Body translation/turning and waist motion accompany the steps; the final landing pose is retained. These are kinematic foot constraints, not dynamic contact, balance or friction simulation. Saturated blue highlights the joints participating in the selected illustration; this is not a claim about AMO activation patterns. This is not AMO output, a unique joint solution, or physically balanced motion. Torso RPY uses blue target axes against gray illustrative reference axes, not isolated waist rotations. Height and velocity use arrow graphics. No claim is made about a reference frame not specified in the paper. The UI explicitly shows 8 commands → AMO → 3 waist + 12 leg joint angles (§III–III-A). Yaw rate uses a moving arc and keeps accumulating turns during a finite command window. Target heading uses fixed reference/target arrows, reaches its target early and holds. Do not describe these animations as learned policy outputs or physically simulated locomotion.

G1 hip-roll inspection uses an outward-only 20-degree illustration to avoid crossing the opposite leg from the neutral stance. This is a demonstration range, not a claim about the hardware joint limits.

G1 shoulder-roll inspection (L2) uses an outward-only 0–25 degree demonstration. The former inward −25 degree excursion caused actual upper-arm/elbow mesh intersections with the torso. Collision review must include proximal links against torso geometry; adjacency alone is not grounds for excluding a pair.

Source audit and remaining interpretation limits: [MOTION_AUDIT.md](MOTION_AUDIT.md). ViperX finger coordinates now respect the manufacturer range: left 0.021–0.057 m, right −0.057–−0.021 m. These are joint coordinates, not fingertip aperture measurements.

RT-1 Y now uses a turn–drive–restore route with matching wheel rotation; no direct lateral base translation while facing forward. Official task-video observations and their limits are recorded in MOTION_AUDIT.md.

## Review performance and table update

Models now load from binary gzip JSON only when Appendix B approaches the viewport or its tabs/row links are selected. Both viewers import the shared Three.js module. The shell binds tab events before loading geometry; failures expose a retry button. Dynamic animation labels use cached language-aware writes; the static translator only visits inserted/changed nodes. Obsolete atlas scripts/styles and base64 model wrappers are no longer part of the page.

The table was compared with the locally available `B-review/final/appendix-action-spaces.tex`: π₀.₅ has separate 18- and 19-dimensional lift configurations; RLDX-1.1 stays 12/64 with 52 padding dimensions. Website bars deliberately use total dimensions including bilateral multipliers, normalized within each body part/representation, instead of the source figure’s per-side bars. They are not d/D ratios; this is explicit in both table notes.
