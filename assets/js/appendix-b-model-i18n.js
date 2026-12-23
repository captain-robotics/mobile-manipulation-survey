/* Localize the model UI without rebuilding WebGL scenes or changing the camera.
   Keep canonical Chinese text for dynamic labels and lossless language toggles. */
(() => {
  const root = document.getElementById('appendixBAtlas');
  if (!root) return;
  let lang = window.MM_I18N_GET?.().lang || document.documentElement.lang || 'en';
  const en = {
    '从控制量到机器人动作': 'From controls to robot motion',
    '运动学示意 · 双侧配置仅演示左侧': 'Kinematic illustrations · Left side shown for bilateral configurations',
    '轮式单臂': 'Wheeled single arm', '轮式双臂': 'Wheeled dual arm', '人形': 'Humanoid',
    '拖动旋转 · 滚轮缩放 · 点击标签演示': 'Drag to rotate · Scroll to zoom · Select a label to animate',
    '恢复初始姿态、视角和缩放': 'Restore initial pose, view and zoom',
    '也可使用键盘方向键旋转': 'You can also rotate using the arrow keys',
    '可拖动旋转的机器人三维模型': 'Interactive 3D robot model',
    '可旋转的 Unitree G1 三维模型': 'Interactive Unitree G1 3D model',
    '可旋转三维模型': 'interactive 3D model', '机器人本体': 'Robot embodiment',
    '复位': 'Reset', '查看方式': 'View mode',
    '实体关节 · 7': 'Physical joints · 7', '末端动作 · 6': 'End-effector motion · 6',
    '个策略控制量': 'policy controls', '个关节控制量': 'joint controls', '个控制量': 'controls',
    '双臂': 'Arms', '双夹爪': 'Grippers', '双手': 'Hands', '双腿': 'Legs', '差速底盘': 'Differential base', '控制模式': 'Mode',
    'Roll · 滚转': 'Roll', 'Pitch · 俯仰': 'Pitch', 'Yaw · 偏航': 'Yaw',
    '末端位姿 EEF': 'End effector', '夹爪 Gripper': 'Gripper', '底盘 Base': 'Base',
    '控制模式 Mode': 'Mode', '双臂 Arms': 'Arms', '双夹爪 Grippers': 'Grippers',
    '差速底盘 Base': 'Differential base', '双手 Hands': 'Hands', '腰部 Waist': 'Waist', '双腿 Legs': 'Legs',
    '末端位姿包含 3 个平移量和 3 个旋转量，由机械臂的 7 个实体关节协调实现。': 'Three translations and three rotations, realized by seven physical arm joints.',
    '7 个实体关节；表中计为 6 个末端控制量。': 'Seven physical joints; six end-effector controls in Table B.1.',
    '两根手指联动开合，对应一个夹爪控制量。': 'Two coupled fingers share one gripper control.',
    '展示底盘平面 x、y、yaw 命令。侧向位移仅表示策略坐标，不模拟轮胎接触与行驶规划。': 'Planar x, y and yaw commands. Lateral motion illustrates the policy coordinate, without wheel-contact simulation.',
    '1 个离散模式控制量，用于选择机械臂操作、底盘移动或结束执行。': 'One discrete control selects arm manipulation, base motion or termination.',
    '仅演示机器人自身左侧；×2 表示双侧。': 'Robot-relative left side shown; ×2 denotes both sides.',
    '两指联动开合，仅演示左侧。': 'Two coupled fingers; left gripper shown.',
    '差速底盘：前进速度 v 与转向速度 ω 两个控制量，不含横向平移。': 'Forward velocity v and turning rate ω; no lateral translation.',
    'ViperX 300S + Tracer；支架及装配为示意。': 'ViperX 300S + Tracer; support frame and assembly are illustrative.',
    '接近当前姿态可达边界，末端示意存在小幅误差。': 'Near the reachable limit; small end-effector error remains.',
    '动画仅示意速度命令的运动方向。': 'Animation illustrates the direction of velocity commands.',
    'Arm：策略选择机械臂操作。': 'Arm: select manipulation.', 'Base：策略选择底盘移动。': 'Base: select base motion.', 'Terminate：结束当前执行。': 'Terminate: end execution.',
    '当前关节': 'Selected joint', '随动部件': 'Moving links',
    '每侧：肩 3 + 肘 1 + 腕 3。': 'Per arm: shoulder 3 + elbow 1 + wrist 3.',
    '每只 Dex3-1 手：拇指 3 + 食指 2 + 中指 2。': 'Per Dex3-1 hand: thumb 3 + index 2 + middle 2.',
    '腰部三条独立转轴；运动会带动上半身。': 'Three waist axes move the upper body.',
    '每侧：髋 3 + 膝 1 + 踝 2。': 'Per leg: hip 3 + knee 1 + ankle 2.',
    '橙色标出当前关节。': 'Orange marks the selected joint.',
    '动作分组': 'Action group',
    '肩座偏航': 'Shoulder yaw', '肩座旋转': 'Shoulder base', '肩俯仰': 'Shoulder pitch',
    '肩侧摆': 'Shoulder roll', '肩旋转': 'Shoulder yaw', '上臂旋转': 'Upper-arm roll',
    '肘屈伸': 'Elbow flexion', '前臂旋转': 'Forearm roll',
    '腕俯仰': 'Wrist pitch', '腕旋转': 'Wrist roll', '腕滚转': 'Wrist roll', '腕偏航': 'Wrist yaw',
    '拇指根部': 'Thumb base', '拇指近端': 'Thumb proximal', '拇指远端': 'Thumb distal',
    '食指近端': 'Index proximal', '食指远端': 'Index distal', '中指近端': 'Middle proximal', '中指远端': 'Middle distal',
    '髋俯仰': 'Hip pitch', '髋侧摆': 'Hip roll', '髋旋转': 'Hip yaw', '膝屈伸': 'Knee flexion',
    '踝俯仰': 'Ankle pitch', '踝侧倾': 'Ankle roll', '腰偏航': 'Waist yaw', '腰侧倾': 'Waist roll', '腰俯仰': 'Waist pitch',
    '左夹爪开合': 'Left gripper', '前进 / 后退': 'Forward / reverse', '左转 / 右转': 'Turn left / right',
    '前后': 'Forward / back', '左右': 'Left / right', '上下': 'Up / down',
    '滚转': 'Roll', '俯仰': 'Pitch', '偏航': 'Yaw', '转向': 'Turn', '开合': 'Open / close',
    '操作': 'Manipulate', '移动': 'Move', '结束': 'Terminate',
    '末端位姿': 'End effector', '夹爪': 'Gripper', '底盘': 'Base', '模式': 'Mode',
    '手臂': 'Arms', '手部': 'Hands', '腰部': 'Waist', '腿部': 'Legs',
    '左侧': 'Left', '右侧': 'Right', '左': 'Left ', '右': 'Right ',
    'Unitree 官方模型': 'Unitree model', 'BSP 论文': 'BSP paper', 'SimplerEnv 模型': 'SimplerEnv model',
    'RT-1 动作定义': 'RT-1 action space', '机械臂结构来源': 'Arm model', '原版 Mobile ALOHA': 'Mobile ALOHA paper',
    '当前浏览器无法启动 WebGL，请使用支持 WebGL 的浏览器查看三维模型。': 'WebGL is unavailable. Open this model in a WebGL-compatible browser.',
    '此浏览器无法启动 WebGL，请使用支持 WebGL 的浏览器。': 'WebGL is unavailable. Please use a WebGL-compatible browser.',
    '三维模型加载失败，请刷新页面重试。': 'Could not load the 3D model. Please refresh to retry.'
  };
  Object.assign(en, {
  "下列三种本体对应表 B.1 中的 RT-1、Mobile ALOHA 和 BSP，分别展示末端位姿控制、关节与底盘混合控制，以及全身关节控制。选择部位可查看控制量如何作用于机器人；双侧配置仅演示机器人自身左侧，×2 仍计入两侧。": "The three embodiments correspond to RT-1, Mobile ALOHA and BSP in Table B.1: end-effector control, combined joint and base control, and whole-body joint control. Select a body part to see how its controls move the robot. Bilateral configurations show the robot-relative left side; ×2 still counts both sides.",
  "机械臂有 7 个实体关节，但 RT-1 的策略控制末端位姿，而非逐个关节。表 B.1 因此计为 6 个末端控制量；切换“末端动作”可查看两者的区别。": "The arm has seven physical joints, but RT-1 controls the end-effector pose rather than each joint individually. Table B.1 therefore counts six end-effector controls. Switch to “End-effector motion” to compare the two views.",
  "末端位姿由 3 个平移量和 3 个旋转量组成。选择其中一项时，7 个实体关节协调运动，使夹爪位置或朝向发生变化。": "End-effector pose has three translation and three rotation components. Selecting one coordinates the seven physical joints to change the gripper position or orientation.",
  "两根手指联动开合，共用 1 个夹爪控制量；手指数目不等于独立控制量数目。": "The two fingers open and close together under one gripper control. The number of fingers is not the number of independent controls.",
  "每条机械臂包含 6 个关节控制量，两侧合计 6×2。图中展示左臂各关节；夹爪开合单独计数。": "Each arm has six joint controls, giving 6×2 across both arms. The model shows the left-arm joints; gripper opening is counted separately.",
  "每侧夹爪的两指联动，共用 1 个开合控制量；两侧合计 1×2。图中仅演示左侧夹爪。": "Each gripper has two coupled fingers and one opening control, giving 1×2 across both sides. Only the left gripper is animated.",
  "每侧手臂包含肩部 3、肘部 1、腕部 3 个关节控制量，双臂合计 7×2；手指另计。": "Each arm has three shoulder, one elbow and three wrist controls, giving 7×2 across both arms. Finger joints are counted separately.",
  "每只 Dex3-1 手包含拇指 3、食指 2、中指 2 个关节控制量，双手合计 7×2。选择标签可分别查看各指节的运动。": "Each Dex3-1 hand has three thumb, two index-finger and two middle-finger controls, giving 7×2 across both hands. Select a label to inspect an individual finger joint.",
  "腰部的偏航、侧倾和俯仰对应 3 个独立控制量。转动任一轴都会带动其上的躯干和双臂。": "Waist yaw, roll and pitch form three independent controls. Rotating an axis moves the torso and arms above it.",
  "每侧腿部包含髋部 3、膝部 1、踝部 2 个关节控制量，双腿合计 6×2。这里演示单关节运动，不模拟行走或平衡。": "Each leg has three hip, one knee and two ankle controls, giving 6×2 across both legs. These are individual joint demonstrations, not walking or balance simulations.",
  "模型与计数说明：控制量按表 B.1 的论文配置计数，不一定等于本体的机械自由度。动画仅用于解释动作接口，不代表学习策略的执行轨迹；模型来源见各本体下方链接。": "Model and counting note: control counts follow the paper configurations in Table B.1 and need not equal the robot’s mechanical degrees of freedom. Animations illustrate action interfaces, not learned-policy trajectories. Model sources are linked under each embodiment."
});
  Object.assign(en, {
  "以下选取轮式单臂、轮式双臂和人形机器人三种代表性本体，结合表 B.1 展示控制量如何对应机器人动作。G1 可切换 BSP 与 Ψ₀，比较同一关节配置下的不同动作接口；双侧关节仅演示机器人自身左侧，×2 仍计入两侧。": "These representative wheeled single-arm, wheeled dual-arm and humanoid embodiments connect the controls in Table B.1 to robot motion. Switch between BSP and Ψ₀ on G1 to compare action interfaces on the same joint configuration. Bilateral joints show the robot-relative left side; ×2 still counts both sides.",
  "动作接口": "Action interface",
  "身体运动命令": "Body-motion command",
  "姿态与高度": "Posture & height",
  "移动与朝向": "Motion & heading",
  "躯干侧倾": "Torso roll",
  "躯干俯仰": "Torso pitch",
  "躯干偏航": "Torso yaw",
  "身体高度": "Body height",
  "前后速度": "Forward velocity",
  "侧向速度": "Lateral velocity",
  "偏航角速度": "Yaw rate",
  "目标朝向": "Target heading",
  "腿部由 AMO 控制器协调": "Leg motion generated by AMO",
  "方向与姿态示意，不复现 AMO 步态或平衡控制。": "Direction and pose illustrations; AMO gait and balance control are not reproduced.",
  "BSP：腰部 3 个关节分别接收目标角度；橙色圆环标出当前关节转轴。": "BSP: three waist joints receive individual angle targets. The orange ring marks the selected joint axis.",
  "BSP：每侧髋 3、膝 1、踝 2 个关节，共 6×2。这里只展示左侧；每个标签对应一个关节目标。": "BSP: each leg has three hip, one knee and two ankle controls, giving 6×2. The left side is shown; each label represents a joint target.",
  "Ψ₀：躯干 roll、pitch、yaw 与身体高度共 4 个目标。蓝色箭头／圆弧表示身体目标，而非单个关节角度。": "Ψ₀: torso roll, pitch, yaw and body height form four targets. Blue arrows and arcs represent body targets rather than individual joint angles.",
  "Ψ₀：前后速度、侧向速度、偏航角速度和目标朝向共 4 个命令。AMO 将身体与移动命令转为下肢和躯干关节动作。": "Ψ₀: forward velocity, lateral velocity, yaw rate and target heading form four commands. AMO converts body and motion commands into lower-body and torso joint motion.",
  "双臂与双手仍使用关节目标；腰腿改由 8 个身体运动命令驱动 AMO 控制器。": "Arms and hands retain joint targets; eight body-motion commands drive the AMO controller for the torso and legs.",
  "全身 43 个关节目标经 HoloMotion 执行，包括腰部和双腿。切换 Ψ₀ 可比较同一本体上的身体运动命令。": "HoloMotion executes 43 whole-body joint targets, including waist and legs. Switch to Ψ₀ to compare body-motion commands on the same embodiment.",
  "Ψ₀ 接口定义": "Ψ₀ action interface",
  "模型加载失败，请刷新页面。": "Could not load the model. Please refresh."
});
  Object.assign(en, {
    '灰色为参考朝向，蓝色为目标朝向；与指定转向速度的 ω 命令不同。': 'Gray marks the reference heading; blue marks the target. Unlike ω, this command specifies an orientation rather than a turning rate.',
    'ω 指定转向速度，ψ 指定目标朝向。动画仅示意方向，不复现 AMO 控制。': 'ω specifies a turning rate; ψ specifies a target heading. Animation illustrates direction, not the AMO controller.'
  });
  Object.assign(en, {"8 维命令 → AMO → 腰 3＋腿 12 个关节": "8 commands → AMO → 3 waist + 12 leg joints", "蓝色图形仅表示命令目标；模型关节保持静止，不将姿态指令等同于腰部关节角。实际腰腿响应由 AMO 生成。": "Blue graphics illustrate command targets only. Model joints remain still: torso orientation commands are not waist joint angles. AMO generates the actual waist and leg response.", "策略输出 36 维：手臂与手部关节目标 28＋身体命令 8。AMO 将后者映射为腰部 3＋双腿 12 个关节角；最终执行共 43 个关节目标。依据：原论文 §III–III-A。": "The policy outputs 36 values: 28 arm/hand joint targets + 8 body commands. AMO maps the latter to 3 waist + 12 leg joint angles, yielding 43 joint targets for execution. Source: paper §III–III-A.", "Ψ₀：躯干姿态指令 RPY（3）＋身体高度（1）。蓝色坐标架表示姿态目标，灰色坐标架仅作示意参考；它们不是腰部三个电机的目标角，也不规定论文未说明的参考坐标系。": "Ψ₀: torso orientation commands RPY (3) + body height (1). Blue axes represent an orientation target; gray axes are an illustrative reference only. These are not three waist motor angle targets, and the illustration does not assert a reference frame unspecified in the paper.", "躯干侧倾目标": "Torso roll target", "躯干俯仰目标": "Torso pitch target", "躯干偏航目标": "Torso yaw target"});
  Object.assign(en, {"蓝色图形表示命令目标；机器人联动展示一种可能的身体运动。动画为人工编排的运动学示意，不是 AMO 输出，不代表唯一的关节解或真实平衡步态。": "Blue graphics indicate command targets; coordinated robot motion illustrates one possible body response. This authored kinematic animation is not AMO output, a unique joint solution, or a physically balanced gait."});
  Object.assign(en, {"蓝色高亮：本示意中参与联动的部位。一次身体命令可带动多个关节，不增加策略控制量。": "Blue highlights mark the parts coordinated in this illustration. One body command can drive multiple joints without adding policy action dimensions."});
  Object.assign(en, {"机器人本体与动作接口": "Robot Embodiments and Action Interfaces", "以下选取轮式单臂、轮式双臂和人形机器人，将表 B.1 中的代表性配置对应到三维本体，展示各控制量对应的部位与运动，并对照 G1 上 BSP 与 Ψ₀ 的不同动作接口。": "These wheeled single-arm, wheeled dual-arm, and humanoid examples map representative configurations in Table B.1 onto 3D robot models, showing the body parts and motions associated with each control quantity and comparing BSP and Ψ₀ on G1.", "RT-1 使用 6 维末端位姿动作，而示例机械臂具有 7 个实体关节。切换查看方式，可对照末端运动与关节结构；实体关节模式用于查看本体，不代表论文的另一套策略接口。加上夹爪 1、底盘 3 和模式 1，策略共输出 11 个控制量。": "RT-1 uses six end-effector pose dimensions, while the illustrated arm has seven physical joints. Switch views to compare end-effector motion with joint structure; joint inspection explains the hardware, not an alternative policy interface reported by the paper. One gripper, three base, and one mode control bring the policy total to 11.", "Mobile ALOHA 的每侧机械臂包含 6 个关节控制量和 1 个夹爪控制量，加上底盘的前进与转向 2 个控制量，共计 16 维。图中仅展示机器人自身左侧的关节与夹爪操作；×2 仍计入两侧。": "Each Mobile ALOHA arm contributes six joint controls and one gripper control. Two base controls for forward motion and turning bring the total to 16 dimensions. Joint and gripper controls are shown only for the robot’s left side; ×2 still counts both sides.", "BSP 与 Ψ₀ 使用相同的 G1 关节配置：BSP 提供 43 个全身关节目标；Ψ₀ 输出 28 个手臂与手部关节目标，以及 8 个身体命令，由 AMO 转换为腰部 3＋双腿 12 个关节角。两者最终驱动相同的 43 个关节，区别在于策略直接指定哪些运动。双侧关节标签仅展示机器人自身左侧，×2 仍计入两侧。": "BSP and Ψ₀ use the same G1 joint configuration. BSP supplies 43 whole-body joint targets; Ψ₀ outputs 28 arm and hand joint targets plus eight body commands, which AMO converts into three waist and twelve leg joint angles. Both ultimately drive the same 43 joints; they differ in what motion the policy specifies directly. Bilateral joint labels show only the robot’s left side; ×2 still counts both sides.", "当前展示 BSP：橙色标记单个关节目标。切换 Ψ₀，可在保持模型姿态和视角的同时比较身体命令。": "BSP view: orange marks an individual joint target. Switch to Ψ₀ to compare body commands while preserving the model pose and viewing angle.", "当前展示 Ψ₀：蓝色标记身体目标及示意中参与联动的部位。8 维命令 → AMO → 腰腿 15 个关节角。依据：原论文 §III–III-A。": "Ψ₀ view: blue marks body targets and the parts coordinated in the illustration. 8 commands → AMO → 15 waist/leg joint angles. Source: paper §III–III-A."});
  const keys = Object.keys(en).sort((a, b) => b.length - a.length);
  const pattern = new RegExp(keys.map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
  const translate = text => lang.startsWith('zh') ? text : text.replace(pattern, key => en[key]);
  const originals = new WeakMap();
  const attributes = ['aria-label', 'title'];
  function update(node, key, read, write) {
    let record = originals.get(node);
    if (!record) { record = {}; originals.set(node, record); }
    const current = read();
    if (!record[key] || current !== record[key].shown) record[key] = { source: current, shown: current };
    const next = translate(record[key].source);
    record[key].shown = next;
    if (current !== next) write(next);
  }
  function apply() {
    observer.disconnect();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      update(node, 'text', () => node.nodeValue, value => { node.nodeValue = value; });
    }
    root.querySelectorAll('[aria-label], [title]').forEach(node => attributes.forEach(key => {
      if (node.hasAttribute(key)) update(node, key, () => node.getAttribute(key), value => node.setAttribute(key, value));
    }));
    root.dataset.modelLang = lang.startsWith('zh') ? 'zh' : 'en';
    observer.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: attributes });
  }
  const observer = new MutationObserver(apply);
  window.addEventListener('mm:langchange', event => { lang = event.detail.lang === 'zh' ? 'zh' : 'en'; apply(); window.dispatchEvent(new Event('resize')); });
  apply();
})();
