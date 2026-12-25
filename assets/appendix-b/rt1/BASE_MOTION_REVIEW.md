# RT-1 base action: evidence and viewer behavior

## Public evidence

- RT-1 paper §4 and §5.1 define three base action components (x, y, yaw).
  The HTML version's Appendix C.2 says joystick x/y are mapped to a turning angle and driving
  distance. This does not specify the wheel-level response to an isolated
  policy Y command, a fixed 90-degree maneuver, or a final heading constraint.
  https://arxiv.org/html/2212.06817
- Original released repository lists the model, tokenizers, checkpoints and
  tests. Inspection of its public Python source tree did not locate the
  hardware base-controller implementation.
  https://github.com/google-research/robotics_transformer
- Google's later RT-1 / RT-1-X implementation explicitly lists
  base_displacement_vector (2,) and base_displacement_vertical_rotation (1,).
  It tokenizes/detokenizes these fields; it is not the wheel controller.
  https://github.com/google-deepmind/open_x_embodiment/blob/main/models/rt1.py
- The official project page and its YouTube link were opened. Embedded videos
  stayed at readyState 0; YouTube reported media could not be played. No video
  motion claim is made from this unsuccessful playback attempt.
  https://robotics-transformer1.github.io/
  https://www.youtube.com/watch?v=UuKAp9a6wMs

## Viewer correction

The former fixed turn-90 / translate / restore-heading sequence was authored
for illustration, not verified against the original controller. It is removed.
Y now animates a blue command-direction arrow with the robot stationary. The
label explicitly distinguishes command visualization from an execution path.
X and yaw remain explicitly identified as kinematic illustrations. The table's
three base dimensions are unchanged.

On interruption or control/part changes, the wheeled viewer blends its current
pose back to the demonstration reference over 400 ms before starting the next
motion. This is a UI pose transition, not inferred robot-controller behavior.
Reduced-motion preference skips this transition. Autoplay reserves the extra
400 ms, and user interaction can cancel the transition without snapping.

## Follow-up: additional primary sources and playable media

The follow-up did not establish the hardware response to an isolated RT-1
policy Y component. The viewer therefore remains unchanged pending that
evidence; neither a fixed turn/drive/return maneuver nor direct lateral sliding
is presented as the original controller's behavior.

- Google Research's Performer-MPC article explicitly describes the Everyday
  Robots navigation platform as differential wheeled. The accompanying paper
  likewise specifies differential-drive dynamics in Section 2.1. This supports
  a nonholonomic hardware constraint, but does not identify Performer-MPC as
  RT-1's displacement-command controller.
  https://research.google/blog/performer-mpc-navigation-via-real-time-on-robot-transformers/
  https://arxiv.org/pdf/2209.10780
- The official article's three-panel real-robot navigation GIF (Regular MPC,
  Explicit Policy, Performer-MPC; image11.gif) successfully displayed moving
  frames in the browser. Body heading and position change during navigation.
  There is no synchronized RT-1 action trace, so this is hardware-motion
  reference material, not an isolated Y-command experiment.
- The original RT-1 project's first SayCan demonstration eventually loaded
  successfully (61.23 seconds), superseding the previous playback failure.
  Visually inspected paused frames: 2.38 and 5.35 seconds show the step
  "go to the drawers" with a red indicator beside "RT-1 Controlling the robot";
  10.30 seconds shows "open the drawer" with a green indicator. The clip is
  marked 4x speed. It does not show x/y/yaw values or wheel commands. These
  navigation frames cannot establish RT-1's isolated Y response.
  https://robotics-transformer1.github.io/img/saycan_rt1_demo1_comp.mp4
- SimplerEnv's RT1Inference.step converts raw policy outputs into world_vector,
  rot_axangle, gripper and terminate_episode for the simulator. Its returned
  processed action has no base displacement fields. The small-action filter's
  mention of base fields is not an implementation of their execution.
  https://github.com/simpler-env/SimplerEnv/blob/main/simpler_env/policies/rt1/rt1_model.py
- The original paper describes joystick coordinates mapped to turning angle
  and driving distance, followed by computation/tracking of target-pose
  trajectories. Joystick y must not be equated with policy displacement y.
  The description does not specify reference-frame conversion, path selection,
  final-heading constraints or wheel-speed mapping for an isolated Y command.
  https://arxiv.org/html/2212.06817#A3.SS2

Evidence needed before replacing the arrow with a claimed execution animation:
the original base-controller mapping (including coordinate frame and heading
semantics), or a real-robot recording synchronized to isolated policy action
values. Generic differential-drive examples do not fill this gap.

### 中文结论

官方资料已支持 Everyday Robots 的差速驱动结构，官方导航动图及 RT-1
长程任务视频也已成功显示画面。但导航演示不等于单独 Y 命令的执行实验；
现有公开材料没有确认 RT-1 的 Y 分量如何转换为底盘轨迹与轮速。
因此此次只补充核查记录，不修改中英文网页动画，不提交 PR。


## Authorized illustrative animation (local revision 12)

The user subsequently requested a differential-drive kinematic illustration,
explicitly not a reconstruction of the RT-1 controller. This supersedes the
arrow-only viewer decision above; the evidence gap itself is unchanged.

The Y example turns in place, rolls 0.30 m along the new heading, restores its
initial heading, and retraces that path back to the reference pose. The full
finite replay takes 7.2 s. These angles, distance and timing are presentation
choices, not measured RT-1 parameters. Quintic easing makes each segment start
and stop smoothly. Wheel angles use signed travel minus heading times lateral
wheel offset, divided by wheel radius; translation occurs only along the wheel
plane. The blue arrow stays in the initial frame instead of turning with the
body. The shared autoplay tour reserves the longer duration.

The Chinese and English base descriptions explicitly label all base animations
as kinematic illustrations, not reproductions of the original RT-1 controller.
A 7,200-sample numerical check verified the no-side-slip constraint and endpoint
closure. Browser checks verified both languages, visible model motion, framing,
and no console warnings/errors. No public deployment or PR was made.
