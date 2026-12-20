// Fig. 9 — Action Parameterization (Interactive Exhibit)
// Pure ES module, zero dependencies, EN/ZH, Ora palette tokens via CSS variables.

const DEFAULT_FIG_SRC = (() => {
  try {
    const href = import.meta.url;
    if (href.includes('/ProjectPage-design/interactive-figs/')) {
      return new URL('../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/action-spaces.webp', href).href;
    }
  } catch (_) {
    // Fallback to site-relative path
  }
  return 'assets/figs/action-spaces.webp';
})();

const STRINGS = {
  en: {
    ariaRoot: 'Interactive figure 9: Action parameterization across body-part action primitives and whole-body control interfaces.',
    panelATitle: 'Body-Part Action Primitives',
    panelBTitle: 'Whole-Body Control Interfaces',
    dofLegend: 'Degrees of freedom',
    dimLegend: 'Scalars per step',
    partCol: 'Body part',
    jointSpace: 'Joint Space',
    taskSpace: 'Task Space',
    readoutHint: 'Hover or tap a body part',
    modeBoth: 'Compare both',
    modeDirect: 'Direct body-part control',
    modeWbc: 'Motion Targets → Whole-Body Controller',
    modeWbcShort: 'Motion targets → WBC',
    directBanner: 'Direct body-part control',
    wbcBanner: 'Motion Targets → Whole-Body Controller',
    scaleNorm: '100% split',
    scaleProp: 'vs. 128D',
    singleEmb: 'Single-embodiment',
    crossEmb: 'Cross-embodiment',
    policyLabel: 'Policy output',
    directFlowMid: 'Per-part vector',
    directFlowEnd: 'Actuators',
    wbcFlowMid: 'Motion targets',
    wbcFlowCtrl: 'WBC',
    wbcFlowEnd: 'Whole body',
    targetsUnit: 'targets',
    jointsUnit: 'joints',
    parts: {
      head: {
        name: 'Head',
        summary: 'Joint 2 / 3 DoF  ↔  Task 2 / 3 / 6 DoF',
        joint: [
          { title: 'Head joints', sub: 'Yaw + pitch (+ roll)', val: '2 / 3 DoF', kind: 'dof', single: true }
        ],
        task: [
          { title: 'Head pose', sub: 'R / (p, R)', val: '3 / 6 DoF', kind: 'dof' },
          { title: 'Gaze direction', sub: '(yaw, pitch)', val: '2 DoF', kind: 'dof' }
        ]
      },
      arms: {
        name: 'Arms',
        summary: 'Joint 6 / 7 DoF  ↔  Task 6D / 7D / 9D',
        joint: [
          { title: 'Arm joints', sub: 'Position / velocity', val: '6 / 7 DoF', kind: 'dof', single: true }
        ],
        task: [
          {
            title: 'End effector (TCP / flange)',
            metrics: [
              { label: 'Pose', val: '6D / 7D / 9D', kind: 'dim' },
              { label: 'Velocity', val: '6D', kind: 'dim' }
            ],
            single: true
          }
        ]
      },
      hands: {
        name: 'Gripper / Hands',
        summary: 'Joint 1 / 6–22 DoF  ↔  Task 15D / 63D',
        joint: [
          { title: 'Gripper', sub: 'Width / state', val: '1 DoF', kind: 'dof' },
          { title: 'Finger joints', sub: '', val: '6–22 DoF', kind: 'dof' }
        ],
        task: [
          { title: 'Hand keypoints', sub: '5 fingertips / 21 points', val: '15D / 63D', kind: 'dim', single: true }
        ]
      },
      torso: {
        name: 'Torso',
        summary: 'Joint 1 / 3 / 4 DoF  ↔  Task 3 / 4 / 6 DoF',
        joint: [
          { title: 'Torso lift', sub: '', val: '1 DoF', kind: 'dof' },
          { title: 'Waist joints', sub: '', val: '1 / 3 DoF', kind: 'dof' },
          { title: '3-fold torso', sub: '', val: '3 / 4 DoF', kind: 'dof' }
        ],
        task: [
          { title: 'Torso pose', sub: 'R / (z, R) / (p, R)', val: '3 / 4 / 6 DoF', kind: 'dof', single: true }
        ]
      },
      base: {
        name: 'Base',
        summary: 'Joint legs / wheel  ↔  Task 2D / 3D / 4D',
        joint: [
          { title: 'Quadruped', sub: '4 legs × 3 DoF', val: '', kind: 'dof' },
          { title: 'Biped', sub: '2 legs × 6 DoF', val: '', kind: 'dof' },
          { title: 'Wheel', sub: 'wheel × 1 DoF', val: '', kind: 'dof' }
        ],
        task: [
          { title: 'Differential', val: '2D', math: '(v<sub>x</sub>, &omega;<sub>z</sub>)', kind: 'dim' },
          { title: 'Omnidirectional', val: '3D', math: '(v<sub>x</sub>, v<sub>y</sub>, &omega;<sub>z</sub>)', kind: 'dim' },
          { title: 'Legged', val: '3D / 4D', math: '(v<sub>x</sub>, v<sub>y</sub>, &omega;<sub>z</sub>) [+z]', kind: 'dim' }
        ]
      }
    },
    segLabels: {
      Arms: 'Arms',
      Arm: 'Arm',
      Grippers: 'Grippers',
      Gripper: 'Gripper',
      Hands: 'Hands',
      EEF: 'EEF',
      Waist: 'Waist',
      Height: 'Height',
      Base: 'Base',
      Navigation: 'Navigation',
      Mode: 'Mode',
      Reserved: 'Reserved'
    },
    wbcCards: {
      eef: { title: 'End effectors only', desc: '1 / 2 targets' },
      wheeled: { title: 'Whole body (wheeled)', desc: '2 / 3 / 6 targets' },
      bipedal: { title: 'Whole body (bipedal)', desc: '1 / 2 / 3 / 4 / 5 / 6 / 7 / 14 targets' },
      skeleton: { title: 'Human skeleton', desc: '22 / 24 / 52 / 55 joints' }
    }
  },
  zh: {
    ariaRoot: '交互式图 9：移动操作的动作参数化，包括各身体部位的关节空间与任务空间原语，以及直接控制与全身控制器接口对比。',
    panelATitle: '身体部位动作原语',
    panelBTitle: '全身控制接口',
    dofLegend: '自由度',
    dimLegend: '每步标量数',
    partCol: '身体部位',
    jointSpace: '关节空间',
    taskSpace: '任务空间',
    readoutHint: '悬停或点击部位查看映射',
    modeBoth: '并排对比',
    modeDirect: '直接身体部位控制',
    modeWbc: '运动目标 → 全身控制器',
    modeWbcShort: '运动目标 → 全身控制器',
    directBanner: '直接身体部位控制',
    wbcBanner: '运动目标 → 全身控制器',
    scaleNorm: '100% 占比',
    scaleProp: '按 128D 比例',
    singleEmb: '单一本体',
    crossEmb: '跨本体',
    policyLabel: '策略输出',
    directFlowMid: '分部位指令向量',
    directFlowEnd: '各执行器',
    wbcFlowMid: '任务空间运动目标',
    wbcFlowCtrl: '全身控制器',
    wbcFlowEnd: '全身协调运动',
    targetsUnit: '个目标',
    jointsUnit: '个关节',
    parts: {
      head: {
        name: '头部',
        summary: '关节 2 / 3 DoF  ↔  任务 2 / 3 / 6 DoF',
        joint: [
          { title: '头部关节', sub: '偏航 + 俯仰（+ 滚转）', val: '2 / 3 DoF', kind: 'dof', single: true }
        ],
        task: [
          { title: '头部姿态', sub: 'R / (p, R)', val: '3 / 6 DoF', kind: 'dof' },
          { title: '视线方向', sub: '(yaw, pitch)', val: '2 DoF', kind: 'dof' }
        ]
      },
      arms: {
        name: '手臂',
        summary: '关节 6 / 7 DoF  ↔  任务 6D / 7D / 9D',
        joint: [
          { title: '机械臂关节', sub: '位置 / 速度', val: '6 / 7 DoF', kind: 'dof', single: true }
        ],
        task: [
          {
            title: '末端执行器（TCP / 法兰）',
            metrics: [
              { label: '位姿', val: '6D / 7D / 9D', kind: 'dim' },
              { label: '速度', val: '6D', kind: 'dim' }
            ],
            single: true
          }
        ]
      },
      hands: {
        name: '夹爪 / 手部',
        summary: '关节 1 / 6–22 DoF  ↔  任务 15D / 63D',
        joint: [
          { title: '夹爪', sub: '开合宽度 / 状态', val: '1 DoF', kind: 'dof' },
          { title: '手指关节', sub: '', val: '6–22 DoF', kind: 'dof' }
        ],
        task: [
          { title: '手部关键点', sub: '5 指尖 / 21 关键点', val: '15D / 63D', kind: 'dim', single: true }
        ]
      },
      torso: {
        name: '躯干',
        summary: '关节 1 / 3 / 4 DoF  ↔  任务 3 / 4 / 6 DoF',
        joint: [
          { title: '升降躯干', sub: '', val: '1 DoF', kind: 'dof' },
          { title: '腰部关节', sub: '', val: '1 / 3 DoF', kind: 'dof' },
          { title: '三折躯干', sub: '', val: '3 / 4 DoF', kind: 'dof' }
        ],
        task: [
          { title: '躯干位姿', sub: 'R / (z, R) / (p, R)', val: '3 / 4 / 6 DoF', kind: 'dof', single: true }
        ]
      },
      base: {
        name: '底盘 / 下肢',
        summary: '关节腿 / 轮  ↔  任务 2D / 3D / 4D',
        joint: [
          { title: '四足', sub: '4 腿 × 3 DoF', val: '', kind: 'dof' },
          { title: '双足', sub: '2 腿 × 6 DoF', val: '', kind: 'dof' },
          { title: '轮式', sub: '每轮 × 1 DoF', val: '', kind: 'dof' }
        ],
        task: [
          { title: '差速底盘', val: '2D', math: '(v<sub>x</sub>, &omega;<sub>z</sub>)', kind: 'dim' },
          { title: '全向底盘', val: '3D', math: '(v<sub>x</sub>, v<sub>y</sub>, &omega;<sub>z</sub>)', kind: 'dim' },
          { title: '足式运动', val: '3D / 4D', math: '(v<sub>x</sub>, v<sub>y</sub>, &omega;<sub>z</sub>) [+z]', kind: 'dim' }
        ]
      }
    },
    segLabels: {
      Arms: '双臂',
      Arm: '手臂',
      Grippers: '双夹爪',
      Gripper: '夹爪',
      Hands: '双手',
      EEF: '末端 EEF',
      Waist: '腰部',
      Height: '高度',
      Base: '底盘',
      Navigation: '导航',
      Mode: '模式',
      Reserved: '预留'
    },
    wbcCards: {
      eef: { title: '仅末端执行器', desc: '1 / 2 个目标' },
      wheeled: { title: '全身（轮式）', desc: '2 / 3 / 6 个目标' },
      bipedal: { title: '全身（双足）', desc: '1 / 2 / 3 / 4 / 5 / 6 / 7 / 14 个目标' },
      skeleton: { title: '人体骨架', desc: '22 / 24 / 52 / 55 个关节' }
    }
  }
};

// Exact coordinates of the 5 golden circles in action-spaces.webp (2600x1582)
const ROBOT_HOTSPOTS = [
  { id: 'head', cx: 234.5, cy: 252.5, rx: 69, ry: 64 },
  { id: 'arms', cx: 334.0, cy: 381.5, rx: 32, ry: 30 },
  { id: 'hands', cx: 265.5, cy: 502.0, rx: 32, ry: 30 },
  { id: 'torso', cx: 233.0, cy: 641.0, rx: 74, ry: 69 },
  { id: 'base', cx: 229.0, cy: 814.0, rx: 75, ry: 69 }
];

const PART_ORDER = ['head', 'arms', 'hands', 'torso', 'base'];

// Exact action vector partitions copied verbatim from action-spaces.webp
const DIRECT_MODELS = {
  single: [
    {
      id: 'mobile-aloha',
      name: 'Mobile ALOHA',
      total: 16,
      segments: [
        { key: 'Arms', dim: 12, kind: 'arms', part: 'arms' },
        { key: 'Grippers', dim: 2, kind: 'hands', part: 'hands' },
        { key: 'Base', dim: 2, kind: 'base', part: 'base' }
      ]
    },
    {
      id: 'rt1',
      name: 'RT-1',
      total: 11,
      segments: [
        { key: 'Arm', dim: 6, kind: 'arms', part: 'arms' },
        { key: 'Gripper', dim: 1, kind: 'hands', part: 'hands' },
        { key: 'Base', dim: 3, kind: 'base', part: 'base' },
        { key: 'Mode', dim: 1, kind: 'meta', part: null }
      ]
    }
  ],
  cross: [
    {
      id: 'rdt1b',
      name: 'RDT-1B',
      total: 128,
      segments: [
        { key: 'Arms', dim: 40, kind: 'arms', part: 'arms' },
        { key: 'Grippers', dim: 20, kind: 'hands', part: 'hands' },
        { key: 'EEF', dim: 30, kind: 'eef', part: 'arms' },
        { key: 'Base', dim: 3, kind: 'base', part: 'base' },
        { key: 'Reserved', dim: 35, kind: 'meta', part: null }
      ]
    },
    {
      id: 'groot-g1',
      name: 'GR00T N1.7 (G1)',
      total: 35,
      segments: [
        { key: 'Arms', dim: 14, kind: 'arms', part: 'arms' },
        { key: 'Hands', dim: 14, kind: 'hands', part: 'hands' },
        { key: 'Waist', dim: 3, kind: 'torso', part: 'torso' },
        { key: 'Height', dim: 1, kind: 'torso', part: 'torso' },
        { key: 'Navigation', dim: 3, kind: 'base', part: 'base' }
      ]
    }
  ]
};

// Exact target counts copied verbatim from action-spaces.webp
const WBC_TARGETS = [
  {
    id: 'eef',
    unitKey: 'targetsUnit',
    counts: [1, 2],
    defaultCount: 2,
    nodes: [
      { x: 48, y: 20 }, // Primary EEF
      { x: 35, y: 27 }  // Second EEF / alternate
    ],
    activeMap: { 1: [0], 2: [0, 1] }
  },
  {
    id: 'wheeled',
    unitKey: 'targetsUnit',
    counts: [2, 3, 6],
    defaultCount: 6,
    nodes: [
      { x: 16, y: 36 }, // L hand
      { x: 50, y: 36 }, // R hand
      { x: 33, y: 14 }, // Head
      { x: 33, y: 28 }, // Chest/Torso
      { x: 33, y: 48 }, // Waist/Lift
      { x: 33, y: 63 }  // Base
    ],
    activeMap: {
      2: [0, 1],
      3: [0, 1, 5],
      6: [0, 1, 2, 3, 4, 5]
    }
  },
  {
    id: 'bipedal',
    unitKey: 'targetsUnit',
    counts: [1, 2, 3, 4, 5, 6, 7, 14],
    defaultCount: 6,
    nodes: [
      { x: 33, y: 12 }, // 0 Head
      { x: 13, y: 36 }, // 1 L hand
      { x: 53, y: 36 }, // 2 R hand
      { x: 33, y: 36 }, // 3 Pelvis
      { x: 24, y: 66 }, // 4 L foot
      { x: 42, y: 66 }, // 5 R foot
      { x: 33, y: 24 }, // 6 Chest
      { x: 21, y: 22 }, // 7 L shoulder
      { x: 45, y: 22 }, // 8 R shoulder
      { x: 17, y: 29 }, // 9 L elbow
      { x: 49, y: 29 }, // 10 R elbow
      { x: 26, y: 52 }, // 11 L knee
      { x: 40, y: 52 }, // 12 R knee
      { x: 33, y: 42 }  // 13 Root/CoM
    ],
    activeMap: {
      1: [3],
      2: [1, 2],
      3: [1, 2, 3],
      4: [1, 2, 4, 5],
      5: [0, 1, 2, 4, 5],
      6: [0, 1, 2, 3, 4, 5],
      7: [0, 1, 2, 3, 4, 5, 6],
      14: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
    }
  },
  {
    id: 'skeleton',
    unitKey: 'jointsUnit',
    counts: [22, 24, 52, 55],
    defaultCount: 24,
    // Schematic representative joints across body + hands
    nodes: [
      { x: 33, y: 10 }, { x: 33, y: 16 }, { x: 33, y: 23 }, { x: 33, y: 31 }, { x: 33, y: 38 },
      { x: 24, y: 20 }, { x: 18, y: 28 }, { x: 13, y: 36 },
      { x: 42, y: 20 }, { x: 48, y: 28 }, { x: 53, y: 36 },
      { x: 28, y: 40 }, { x: 26, y: 53 }, { x: 24, y: 65 },
      { x: 38, y: 40 }, { x: 40, y: 53 }, { x: 42, y: 65 },
      // Extra dense hand/spine/head nodes for 52 / 55
      { x: 10, y: 39 }, { x: 15, y: 40 }, { x: 56, y: 39 }, { x: 51, y: 40 },
      { x: 30, y: 12 }, { x: 36, y: 12 }
    ],
    activeMap: {
      22: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16],
      24: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19],
      52: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
      55: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]
    }
  }
];

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function buildWbcSilhouette(cardDef, activeIndices) {
  const svg = svgEl('svg', {
    class: 'f9-wbc-svg',
    viewBox: '0 0 66 74',
    'aria-hidden': 'true'
  });

  if (cardDef.id === 'eef') {
    // Wheeled mobile manipulator arm
    svg.appendChild(svgEl('rect', { class: 'f9-skel-body', x: 12, y: 52, width: 32, height: 11, rx: 4 }));
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 19, cy: 65, r: 4 }));
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 37, cy: 65, r: 4 }));
    svg.appendChild(svgEl('path', { class: 'f9-skel-line', d: 'M24 52 L22 35 L35 27 L48 20' }));
    svg.appendChild(svgEl('path', { class: 'f9-skel-line', d: 'M48 20 L54 17 M48 20 L53 24' }));
  } else if (cardDef.id === 'wheeled') {
    // Wheeled dual-arm robot
    svg.appendChild(svgEl('rect', { class: 'f9-skel-body', x: 17, y: 56, width: 32, height: 10, rx: 4 }));
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 23, cy: 68, r: 3.5 }));
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 43, cy: 68, r: 3.5 }));
    svg.appendChild(svgEl('rect', { class: 'f9-skel-body', x: 27, y: 23, width: 12, height: 22, rx: 4 }));
    svg.appendChild(svgEl('line', { class: 'f9-skel-line', x1: 33, y1: 45, x2: 33, y2: 56 }));
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 33, cy: 14, r: 5.5 }));
    svg.appendChild(svgEl('path', { class: 'f9-skel-line', d: 'M27 25 L19 30 L16 36 M39 25 L47 30 L50 36' }));
  } else if (cardDef.id === 'bipedal') {
    // Bipedal humanoid
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 33, cy: 12, r: 5 }));
    svg.appendChild(svgEl('rect', { class: 'f9-skel-body', x: 27, y: 19, width: 12, height: 18, rx: 4 }));
    svg.appendChild(svgEl('path', { class: 'f9-skel-line', d: 'M27 22 L19 29 L13 36 M39 22 L47 29 L53 36' }));
    svg.appendChild(svgEl('path', { class: 'f9-skel-line', d: 'M29 37 L26 52 L24 66 M37 37 L40 52 L42 66' }));
  } else {
    // Articulated human skeleton
    svg.appendChild(svgEl('circle', { class: 'f9-skel-body', cx: 33, cy: 10, r: 4.2 }));
    svg.appendChild(svgEl('path', {
      class: 'f9-skel-line',
      d: 'M33 14 L33 38 M24 20 L42 20 M24 20 L18 28 L13 36 M42 20 L48 28 L53 36 M28 40 L38 40 M28 40 L26 53 L24 65 M38 40 L40 53 L42 65'
    }));
  }

  const activeSet = new Set(activeIndices);
  cardDef.nodes.forEach((pt, idx) => {
    const isOn = activeSet.has(idx);
    const r = cardDef.id === 'skeleton' ? (isOn ? 2.4 : 1.7) : (isOn ? 3.2 : 2.1);
    if (isOn && cardDef.id !== 'skeleton') {
      svg.appendChild(svgEl('circle', {
        class: 'f9-target-ring is-on',
        cx: pt.x,
        cy: pt.y,
        r: r + 2
      }));
    }
    svg.appendChild(svgEl('circle', {
      class: `f9-target-node${isOn ? ' is-on' : ''}`,
      cx: pt.x,
      cy: pt.y,
      r
    }));
  });

  return svg;
}

export function mount(container, { lang = 'en', src = DEFAULT_FIG_SRC } = {}) {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    activePart: 'arms', // Highlighted body part in (a)
    userLockedPart: false,
    spaceFilter: 'all', // 'all' | 'joint' | 'task'
    bMode: 'both',      // 'both' | 'direct' | 'wbc'
    barScale: 'norm',   // 'norm' | 'prop'
    selectedSeg: null,  // { modelId, segKey }
    wbcCounts: {
      eef: 2,
      wheeled: 6,
      bipedal: 6,
      skeleton: 24
    },
    barsEntered: reducedMotion,
    visible: false
  };

  const root = document.createElement('div');
  root.className = `ifig-fig9${reducedMotion ? ' is-reduced' : ''}`;
  root.setAttribute('role', 'group');
  container.innerHTML = '';
  container.appendChild(root);

  let tourTimer = null;
  let io = null;
  const listeners = [];

  function stopTour() {
    if (tourTimer) {
      clearInterval(tourTimer);
      tourTimer = null;
    }
  }

  function startTourIfAllowed() {
    stopTour();
    if (reducedMotion || state.userLockedPart || !state.visible) return;
    tourTimer = setInterval(() => {
      if (!state.visible || state.userLockedPart) {
        stopTour();
        return;
      }
      const idx = PART_ORDER.indexOf(state.activePart);
      state.activePart = PART_ORDER[(idx + 1) % PART_ORDER.length];
      syncPartHighlight();
    }, 3600);
  }

  function setActivePart(partId, fromUser = true) {
    if (fromUser) {
      state.userLockedPart = true;
      stopTour();
    }
    if (!partId || state.activePart === partId) {
      syncPartHighlight();
      return;
    }
    state.activePart = partId;
    syncPartHighlight();
  }

  function render() {
    const t = STRINGS[state.lang];
    root.setAttribute('aria-label', t.ariaRoot);
    root.innerHTML = '';

    // ==================== PANEL (a) ====================
    const panelA = document.createElement('section');
    panelA.className = 'f9-panel f9-panel-a';

    const headA = document.createElement('div');
    headA.className = 'f9-panel-head';
    headA.innerHTML = `
      <h3 class="f9-panel-title"><span class="f9-panel-tag">(a)</span><span>${t.panelATitle}</span></h3>
      <div class="f9-legend" aria-label="Units legend">
        <span class="f9-legend-item"><span class="f9-key-dof">DoF</span><span>${t.dofLegend}</span></span>
        <span class="f9-legend-sep" aria-hidden="true"></span>
        <span class="f9-legend-item"><span class="f9-key-dim">D</span><span>${t.dimLegend}</span></span>
      </div>
    `;
    panelA.appendChild(headA);

    const layoutA = document.createElement('div');
    layoutA.className = 'f9-a-layout';

    // Robot Stage (cropped original illustration + SVG highlight overlay)
    const robotStage = document.createElement('div');
    robotStage.className = 'f9-robot-stage';

    const svgWrap = document.createElement('div');
    svgWrap.className = 'f9-robot-svg-wrap';

    const robotSvg = svgEl('svg', {
      class: 'f9-robot-svg',
      viewBox: '24 176 488 718',
      role: 'img',
      'aria-label': t.panelATitle
    });

    const defs = svgEl('defs');
    const clip = svgEl('clipPath', { id: 'f9-robot-clip' });
    clip.appendChild(svgEl('rect', { x: 24, y: 176, width: 472, height: 718, rx: 14 }));
    defs.appendChild(clip);
    robotSvg.appendChild(defs);

    const img = svgEl('image', {
      class: 'f9-robot-img',
      href: src,
      x: 0,
      y: 0,
      width: 2600,
      height: 1582,
      'clip-path': 'url(#f9-robot-clip)',
      preserveAspectRatio: 'none'
    });
    robotSvg.appendChild(img);

    ROBOT_HOTSPOTS.forEach((hs) => {
      const partInfo = t.parts[hs.id];
      const g = svgEl('g', {
        class: `f9-hotspot${state.activePart === hs.id ? ' is-active' : ''}`,
        'data-part': hs.id,
        tabindex: '0',
        role: 'button',
        'aria-label': `${partInfo.name}: ${partInfo.summary}`
      });
      g.appendChild(svgEl('ellipse', { class: 'f9-hs-glow', cx: hs.cx, cy: hs.cy, rx: hs.rx + 10, ry: hs.ry + 10 }));
      g.appendChild(svgEl('ellipse', { class: 'f9-hs-pulse', cx: hs.cx, cy: hs.cy, rx: hs.rx + 4, ry: hs.ry + 4 }));
      g.appendChild(svgEl('ellipse', { class: 'f9-hs-ring', cx: hs.cx, cy: hs.cy, rx: hs.rx + 3, ry: hs.ry + 3 }));
      g.appendChild(svgEl('line', {
        class: 'f9-hs-leader',
        x1: hs.cx + hs.rx + 6,
        y1: hs.cy,
        x2: 506,
        y2: hs.cy
      }));
      g.appendChild(svgEl('circle', { class: 'f9-hs-dot', cx: 506, cy: hs.cy, r: 5.5 }));
      g.appendChild(svgEl('ellipse', { class: 'f9-hs-hit', cx: hs.cx, cy: hs.cy, rx: Math.max(hs.rx + 18, 60), ry: Math.max(hs.ry + 14, 48) }));

      g.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') setActivePart(hs.id, true);
      });
      g.addEventListener('click', () => setActivePart(hs.id, true));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setActivePart(hs.id, true);
        }
      });
      robotSvg.appendChild(g);
    });

    svgWrap.appendChild(robotSvg);
    robotStage.appendChild(svgWrap);

    const readout = document.createElement('div');
    readout.className = 'f9-robot-readout';
    readout.innerHTML = `
      <div class="f9-readout-part">
        <span class="f9-readout-name"></span>
        <span class="f9-readout-dot" aria-hidden="true"></span>
      </div>
      <div class="f9-readout-meta"></div>
    `;
    robotStage.appendChild(readout);
    layoutA.appendChild(robotStage);

    // Primitives Matrix
    const matrix = document.createElement('div');
    matrix.className = 'f9-matrix';

    const mHead = document.createElement('div');
    mHead.className = 'f9-matrix-head';

    const spacer = document.createElement('div');
    spacer.className = 'f9-head-spacer';
    spacer.textContent = t.partCol;
    mHead.appendChild(spacer);

    const jointBtn = document.createElement('button');
    jointBtn.type = 'button';
    jointBtn.className = `f9-space-btn f9-space-btn--joint${state.spaceFilter === 'task' ? ' is-dim' : ''}${state.spaceFilter === 'joint' ? ' is-focused' : ''}`;
    jointBtn.setAttribute('aria-pressed', String(state.spaceFilter === 'joint'));
    jointBtn.innerHTML = `
      <svg class="f9-space-icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
        <circle cx="4" cy="13" r="2.2"/><circle cx="9.5" cy="5.5" r="2.2"/><circle cx="14.5" cy="11.5" r="2.2"/>
        <path d="M5.4 11.2 L8.1 7.3 M11.2 7.2 L13.1 9.8"/>
      </svg>
      <span>${t.jointSpace}</span>
    `;
    jointBtn.addEventListener('click', () => {
      state.spaceFilter = state.spaceFilter === 'joint' ? 'all' : 'joint';
      syncSpaceFilter();
    });
    mHead.appendChild(jointBtn);

    const taskBtn = document.createElement('button');
    taskBtn.type = 'button';
    taskBtn.className = `f9-space-btn f9-space-btn--task${state.spaceFilter === 'joint' ? ' is-dim' : ''}${state.spaceFilter === 'task' ? ' is-focused' : ''}`;
    taskBtn.setAttribute('aria-pressed', String(state.spaceFilter === 'task'));
    taskBtn.innerHTML = `
      <svg class="f9-space-icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">
        <path d="M6 12 L6 3.5 M6 12 L15 12 M6 12 L2.8 15.2"/>
        <path d="M4.2 5.4 L6 3.5 L7.8 5.4 M13.2 10.2 L15 12 L13.2 13.8"/>
      </svg>
      <span>${t.taskSpace}</span>
    `;
    taskBtn.addEventListener('click', () => {
      state.spaceFilter = state.spaceFilter === 'task' ? 'all' : 'task';
      syncSpaceFilter();
    });
    mHead.appendChild(taskBtn);

    matrix.appendChild(mHead);

    PART_ORDER.forEach((partId) => {
      const pData = t.parts[partId];
      const row = document.createElement('div');
      row.className = `f9-row${state.activePart === partId ? ' is-active' : ' is-muted'}`;
      row.dataset.part = partId;

      row.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') setActivePart(partId, true);
      });

      const pBtn = document.createElement('button');
      pBtn.type = 'button';
      pBtn.className = 'f9-part-btn';
      pBtn.textContent = pData.name;
      pBtn.setAttribute('aria-pressed', String(state.activePart === partId));
      pBtn.addEventListener('click', () => setActivePart(partId, true));
      row.appendChild(pBtn);

      // Joint cell
      const jCell = buildSpaceCell(pData.joint, 'joint');
      jCell.addEventListener('click', () => setActivePart(partId, true));
      row.appendChild(jCell);

      // Task cell
      const tCell = buildSpaceCell(pData.task, 'task');
      tCell.addEventListener('click', () => setActivePart(partId, true));
      row.appendChild(tCell);

      matrix.appendChild(row);
    });

    layoutA.appendChild(matrix);
    panelA.appendChild(layoutA);
    root.appendChild(panelA);

    // ==================== PANEL (b) ====================
    const panelB = document.createElement('section');
    panelB.className = 'f9-panel f9-panel-b';

    const headB = document.createElement('div');
    headB.className = 'f9-panel-head';

    const titleB = document.createElement('h3');
    titleB.className = 'f9-panel-title';
    titleB.innerHTML = `<span class="f9-panel-tag">(b)</span><span>${t.panelBTitle}</span>`;
    headB.appendChild(titleB);

    // Segmented mode toggle: Compare both | Direct body-part control | Motion targets -> WBC
    const segCtrl = document.createElement('div');
    segCtrl.className = 'f9-seg-ctrl';
    segCtrl.setAttribute('role', 'tablist');
    segCtrl.setAttribute('aria-label', t.panelBTitle);

    const modes = [
      { id: 'both', label: t.modeBoth },
      { id: 'direct', label: t.modeDirect },
      { id: 'wbc', label: t.modeWbcShort }
    ];
    modes.forEach((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = `f9-seg-btn${state.bMode === m.id ? ' is-active' : ''}`;
      btn.setAttribute('aria-selected', String(state.bMode === m.id));
      btn.textContent = m.label;
      btn.addEventListener('click', () => {
        state.bMode = m.id;
        renderPanelBState();
      });
      segCtrl.appendChild(btn);
    });
    headB.appendChild(segCtrl);
    panelB.appendChild(headB);

    // Policy-output flow contrast strip
    const flowStrip = document.createElement('div');
    flowStrip.className = 'f9-flow-strip';
    flowStrip.dataset.mode = state.bMode;
    flowStrip.innerHTML = `
      <div class="f9-flow-card f9-flow-card--direct${state.bMode === 'direct' ? ' is-focused' : ''}">
        <span class="f9-flow-pill">${t.policyLabel}</span>
        <span class="f9-flow-arrow">→</span>
        <span class="f9-flow-pill f9-flow-pill--accent">${t.directFlowMid}</span>
        <span class="f9-flow-arrow">→</span>
        <span class="f9-flow-pill">${t.directFlowEnd}</span>
      </div>
      <div class="f9-flow-card f9-flow-card--wbc${state.bMode === 'wbc' ? ' is-focused' : ''}">
        <span class="f9-flow-pill">${t.policyLabel}</span>
        <span class="f9-flow-arrow">→</span>
        <span class="f9-flow-pill f9-flow-pill--accent">${t.wbcFlowMid}</span>
        <span class="f9-flow-arrow">→</span>
        <span class="f9-flow-pill">${t.wbcFlowCtrl}</span>
        <span class="f9-flow-arrow">→</span>
        <span class="f9-flow-pill">${t.wbcFlowEnd}</span>
      </div>
    `;
    panelB.appendChild(flowStrip);

    // Body grid
    const bGrid = document.createElement('div');
    bGrid.className = 'f9-b-grid';
    bGrid.dataset.mode = state.bMode;

    // Left column: Direct body-part control
    const colDirect = document.createElement('div');
    colDirect.className = 'f9-b-col f9-b-col--direct';

    const directBanner = document.createElement('div');
    directBanner.className = 'f9-col-banner f9-col-banner--direct';
    const dLabel = document.createElement('span');
    dLabel.textContent = t.directBanner;
    directBanner.appendChild(dLabel);

    const scaleToggle = document.createElement('div');
    scaleToggle.className = 'f9-scale-toggle';
    [
      { id: 'norm', label: t.scaleNorm },
      { id: 'prop', label: t.scaleProp }
    ].forEach((sc) => {
      const sb = document.createElement('button');
      sb.type = 'button';
      sb.className = `f9-scale-btn${state.barScale === sc.id ? ' is-active' : ''}`;
      sb.setAttribute('aria-pressed', String(state.barScale === sc.id));
      sb.textContent = sc.label;
      sb.dataset.scale = sc.id;
      sb.addEventListener('click', () => {
        state.barScale = sc.id;
        syncBarScale();
      });
      scaleToggle.appendChild(sb);
    });
    directBanner.appendChild(scaleToggle);
    colDirect.appendChild(directBanner);

    colDirect.appendChild(buildDirectGroup(t.singleEmb, DIRECT_MODELS.single, t));
    colDirect.appendChild(buildDirectGroup(t.crossEmb, DIRECT_MODELS.cross, t));
    bGrid.appendChild(colDirect);

    // Right column: Motion Targets -> Whole-Body Controller
    const colWbc = document.createElement('div');
    colWbc.className = 'f9-b-col f9-b-col--wbc';

    const wbcBanner = document.createElement('div');
    wbcBanner.className = 'f9-col-banner f9-col-banner--wbc';
    wbcBanner.textContent = t.wbcBanner;
    colWbc.appendChild(wbcBanner);

    const wbcGrid = document.createElement('div');
    wbcGrid.className = 'f9-wbc-grid';

    WBC_TARGETS.forEach((cardDef) => {
      const cText = t.wbcCards[cardDef.id];
      const activeCount = state.wbcCounts[cardDef.id];
      const card = document.createElement('div');
      card.className = 'f9-wbc-card';
      card.dataset.wbc = cardDef.id;

      const top = document.createElement('div');
      top.className = 'f9-wbc-top';

      const svgHolder = document.createElement('div');
      svgHolder.className = 'f9-wbc-svg-holder';
      svgHolder.appendChild(buildWbcSilhouette(cardDef, cardDef.activeMap[activeCount]));
      top.appendChild(svgHolder);

      const info = document.createElement('div');
      info.className = 'f9-wbc-info';
      info.innerHTML = `
        <div class="f9-wbc-title">${cText.title}</div>
        <div class="f9-wbc-summary">${cText.desc}</div>
      `;
      top.appendChild(info);
      card.appendChild(top);

      // Interactive count pills matching exact figure counts
      const pills = document.createElement('div');
      pills.className = 'f9-count-pills';
      cardDef.counts.forEach((cnt) => {
        const pb = document.createElement('button');
        pb.type = 'button';
        pb.className = `f9-count-pill${activeCount === cnt ? ' is-active' : ''}`;
        pb.textContent = String(cnt);
        pb.setAttribute('aria-pressed', String(activeCount === cnt));
        pb.setAttribute('aria-label', `${cText.title}: ${cnt} ${t[cardDef.unitKey]}`);
        pb.addEventListener('click', () => {
          state.wbcCounts[cardDef.id] = cnt;
          svgHolder.innerHTML = '';
          svgHolder.appendChild(buildWbcSilhouette(cardDef, cardDef.activeMap[cnt]));
          pills.querySelectorAll('.f9-count-pill').forEach((el) => {
            const on = el.textContent === String(cnt);
            el.classList.toggle('is-active', on);
            el.setAttribute('aria-pressed', String(on));
          });
          if (cardDef.id === 'eef') setActivePart('arms', true);
          else if (cardDef.id === 'wheeled') setActivePart('base', true);
          else if (cardDef.id === 'bipedal') setActivePart('torso', true);
        });
        pills.appendChild(pb);
      });
      const unitSpan = document.createElement('span');
      unitSpan.className = 'f9-count-unit';
      unitSpan.textContent = t[cardDef.unitKey];
      pills.appendChild(unitSpan);
      card.appendChild(pills);

      wbcGrid.appendChild(card);
    });

    colWbc.appendChild(wbcGrid);
    bGrid.appendChild(colWbc);
    panelB.appendChild(bGrid);
    root.appendChild(panelB);

    syncPartHighlight();
    syncSpaceFilter();
    syncBarScale();
  }

  function buildSpaceCell(items, spaceKind) {
    const cell = document.createElement('div');
    cell.className = `f9-cell f9-cell--${spaceKind}`;
    if ((spaceKind === 'joint' && state.spaceFilter === 'task') ||
        (spaceKind === 'task' && state.spaceFilter === 'joint')) {
      cell.classList.add('is-space-dim');
    }

    items.forEach((it) => {
      const box = document.createElement('div');
      box.className = `f9-item${it.single ? ' f9-item--single' : ''}`;

      if (it.metrics) {
        const left = document.createElement('div');
        const nameEl = document.createElement('div');
        nameEl.className = 'f9-item-name';
        nameEl.textContent = it.title;
        left.appendChild(nameEl);
        const mRow = document.createElement('div');
        mRow.className = 'f9-eef-metrics';
        it.metrics.forEach((m) => {
          const sp = document.createElement('span');
          sp.className = 'f9-eef-metric';
          sp.innerHTML = `<span>${m.label}</span><span class="f9-val-${m.kind}">${m.val}</span>`;
          mRow.appendChild(sp);
        });
        left.appendChild(mRow);
        box.appendChild(left);
      } else if (it.single) {
        const left = document.createElement('div');
        left.innerHTML = `
          <div class="f9-item-name">${it.title}</div>
          ${it.sub ? `<div class="f9-item-sub">${it.sub}</div>` : ''}
        `;
        box.appendChild(left);
        if (it.val) {
          const v = document.createElement('span');
          v.className = `f9-val-${it.kind}`;
          v.textContent = it.val;
          box.appendChild(v);
        }
      } else {
        const head = document.createElement('div');
        head.className = 'f9-item-head';
        head.innerHTML = `<span class="f9-item-name">${it.title}</span>${it.val ? `<span class="f9-val-${it.kind}">${it.val}</span>` : ''}`;
        box.appendChild(head);
        if (it.sub || it.math) {
          const sub = document.createElement('div');
          sub.className = 'f9-item-sub';
          if (it.math) {
            sub.innerHTML = `<span class="f9-math">${it.math}</span>`;
          } else {
            sub.textContent = it.sub;
          }
          box.appendChild(sub);
        }
      }
      cell.appendChild(box);
    });

    return cell;
  }

  function buildDirectGroup(groupLabel, models, t) {
    const group = document.createElement('div');
    group.className = 'f9-direct-group';

    const gl = document.createElement('div');
    gl.className = 'f9-group-label';
    gl.textContent = groupLabel;
    group.appendChild(gl);

    models.forEach((m) => {
      const card = document.createElement('div');
      card.className = 'f9-model-card';

      const mHead = document.createElement('div');
      mHead.className = 'f9-model-head';
      mHead.innerHTML = `<span class="f9-model-name">${m.name}</span><span class="f9-model-total">${m.total}D</span>`;
      card.appendChild(mHead);

      // Stacked proportional bar
      const track = document.createElement('div');
      track.className = 'f9-bar-track';

      const inner = document.createElement('div');
      inner.className = 'f9-bar-inner';
      inner.dataset.total = String(m.total);
      const barPct = state.barScale === 'prop' ? Math.max(14, (m.total / 128) * 100) : 100;
      inner.style.setProperty('--bar-width', `${barPct.toFixed(1)}%`);

      const chips = document.createElement('div');
      chips.className = 'f9-chip-row';

      m.segments.forEach((seg) => {
        const segName = t.segLabels[seg.key] || seg.key;
        const pct = (seg.dim / m.total) * 100;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `f9-bar-seg${state.barsEntered ? '' : ' is-zero'}`;
        btn.dataset.kind = seg.kind;
        btn.dataset.model = m.id;
        btn.dataset.seg = seg.key;
        btn.style.setProperty('--seg-grow', String(seg.dim));
        btn.setAttribute('aria-label', `${m.name}: ${segName} ${seg.dim}D (${Math.round(pct)}%)`);

        // Show label inside wide segments; dynamically adjusted by syncBarScale
        const labelSpan = document.createElement('span');
        labelSpan.className = 'f9-seg-text';
        labelSpan.dataset.fullLabel = `${segName} ${seg.dim}D`;
        labelSpan.dataset.shortLabel = `${seg.dim}D`;
        labelSpan.dataset.dim = String(seg.dim);
        labelSpan.dataset.total = String(m.total);
        btn.appendChild(labelSpan);

        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'f9-dim-chip';
        chip.dataset.model = m.id;
        chip.dataset.seg = seg.key;
        chip.innerHTML = `<span class="f9-swatch" data-kind="${seg.kind}" aria-hidden="true"></span><span>${segName}</span><strong>${seg.dim}D</strong>`;

        const activateSeg = () => {
          state.selectedSeg = { modelId: m.id, segKey: seg.key };
          if (seg.part) setActivePart(seg.part, true);
          syncSelectedSegment();
        };

        btn.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'mouse') activateSeg();
        });
        btn.addEventListener('click', activateSeg);

        chip.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'mouse') activateSeg();
        });
        chip.addEventListener('click', activateSeg);

        inner.appendChild(btn);
        chips.appendChild(chip);
      });

      track.appendChild(inner);
      card.appendChild(track);
      card.appendChild(chips);
      group.appendChild(card);
    });

    return group;
  }

  function syncPartHighlight() {
    const t = STRINGS[state.lang];
    const partInfo = t.parts[state.activePart];

    root.querySelectorAll('.f9-hotspot').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.part === state.activePart);
    });
    root.querySelectorAll('.f9-row').forEach((row) => {
      const active = row.dataset.part === state.activePart;
      row.classList.toggle('is-active', active);
      row.classList.toggle('is-muted', !active);
      const btn = row.querySelector('.f9-part-btn');
      if (btn) btn.setAttribute('aria-pressed', String(active));
    });
    const rName = root.querySelector('.f9-readout-name');
    const rMeta = root.querySelector('.f9-readout-meta');
    if (rName && partInfo) rName.textContent = partInfo.name;
    if (rMeta && partInfo) rMeta.textContent = partInfo.summary;
  }

  function syncSpaceFilter() {
    const jBtn = root.querySelector('.f9-space-btn--joint');
    const tBtn = root.querySelector('.f9-space-btn--task');
    if (jBtn) {
      jBtn.classList.toggle('is-focused', state.spaceFilter === 'joint');
      jBtn.classList.toggle('is-dim', state.spaceFilter === 'task');
      jBtn.setAttribute('aria-pressed', String(state.spaceFilter === 'joint'));
    }
    if (tBtn) {
      tBtn.classList.toggle('is-focused', state.spaceFilter === 'task');
      tBtn.classList.toggle('is-dim', state.spaceFilter === 'joint');
      tBtn.setAttribute('aria-pressed', String(state.spaceFilter === 'task'));
    }
    root.querySelectorAll('.f9-cell--joint').forEach((c) => {
      c.classList.toggle('is-space-dim', state.spaceFilter === 'task');
    });
    root.querySelectorAll('.f9-cell--task').forEach((c) => {
      c.classList.toggle('is-space-dim', state.spaceFilter === 'joint');
    });
  }

  function renderPanelBState() {
    const segBtns = root.querySelectorAll('.f9-seg-btn');
    const order = ['both', 'direct', 'wbc'];
    segBtns.forEach((btn, i) => {
      const on = order[i] === state.bMode;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    const flowStrip = root.querySelector('.f9-flow-strip');
    if (flowStrip) {
      flowStrip.dataset.mode = state.bMode;
      const fcDirect = flowStrip.querySelector('.f9-flow-card--direct');
      const fcWbc = flowStrip.querySelector('.f9-flow-card--wbc');
      if (fcDirect) fcDirect.classList.toggle('is-focused', state.bMode === 'direct');
      if (fcWbc) fcWbc.classList.toggle('is-focused', state.bMode === 'wbc');
    }
    const bGrid = root.querySelector('.f9-b-grid');
    if (bGrid) bGrid.dataset.mode = state.bMode;
  }

  function syncBarScale() {
    root.querySelectorAll('.f9-scale-btn').forEach((btn) => {
      const on = btn.dataset.scale === state.barScale;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll('.f9-bar-inner').forEach((inner) => {
      const total = Number(inner.dataset.total || 100);
      const pct = state.barScale === 'prop' ? Math.max(14, (total / 128) * 100) : 100;
      inner.style.setProperty('--bar-width', `${pct.toFixed(1)}%`);
      inner.querySelectorAll('.f9-seg-text').forEach((span) => {
        const dim = Number(span.dataset.dim || 0);
        const effShare = state.barScale === 'prop' ? (dim / 128) * 100 : (dim / total) * 100;
        if (effShare >= 18) {
          span.textContent = span.dataset.fullLabel || '';
        } else if (effShare >= 10.5) {
          span.textContent = span.dataset.shortLabel || '';
        } else {
          span.textContent = '';
        }
      });
    });
  }

  function syncSelectedSegment() {
    const sel = state.selectedSeg;
    root.querySelectorAll('.f9-bar-seg').forEach((el) => {
      const sameModel = sel && el.dataset.model === sel.modelId;
      const match = sameModel && el.dataset.seg === sel.segKey;
      el.classList.toggle('is-selected', Boolean(match));
      el.classList.toggle('is-dim', Boolean(sameModel && !match));
    });
    root.querySelectorAll('.f9-dim-chip').forEach((el) => {
      const match = sel && el.dataset.model === sel.modelId && el.dataset.seg === sel.segKey;
      el.classList.toggle('is-selected', Boolean(match));
    });
  }

  function triggerBarsEntrance() {
    if (state.barsEntered) return;
    state.barsEntered = true;
    requestAnimationFrame(() => {
      root.querySelectorAll('.f9-bar-seg.is-zero').forEach((el) => {
        el.classList.remove('is-zero');
      });
    });
  }

  render();

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        state.visible = Boolean(entry && entry.isIntersecting);
        if (state.visible) {
          triggerBarsEntrance();
          startTourIfAllowed();
        } else {
          stopTour();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(root);
  } else {
    state.visible = true;
    triggerBarsEntrance();
    startTourIfAllowed();
  }

  return {
    setLang(nextLang) {
      const normalized = nextLang === 'zh' ? 'zh' : 'en';
      if (state.lang === normalized) return;
      state.lang = normalized;
      render();
    },
    destroy() {
      stopTour();
      if (io) io.disconnect();
      listeners.forEach(([el, ev, fn]) => el.removeEventListener(ev, fn));
      container.innerHTML = '';
    }
  };
}
