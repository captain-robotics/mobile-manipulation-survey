/* ============================================================================
   SECTION 6 — BENCHMARKS & EVALUATION INTERACTIVE STUDIO
   Adapted for redesign-1220 (decluttered typography & Grid Light/Dark themes)
   1. 5-Case Real-3DGS Diagnostic Theater (Binary SR vs. 5-Dim Telemetry)
   2. 39-Benchmark Constellation / 39×11 Heatmap + 11-Metric Spectrum + Full Table
   3. Animated 7-Axis Capability Radar + 35-Entry Leaderboard & Counterfactual Bars
   ============================================================================ */
(function () {
  'use strict';

  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isZh = () => document.documentElement.lang === 'zh-CN';
  const isDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

  function escHtml(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clamp01(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function lerp(a, b, t) { return a + (b - a) * t; }

  const METRIC_DEFS = [
    { key: 'success',        group: 'comp',  en: 'Success',        zh: '成功率',     shortEn: 'SR',   shortZh: '成功', color: '#2563eb' },
    { key: 'progress',       group: 'comp',  en: 'Progress',       zh: '阶段进度',   shortEn: 'Prog', shortZh: '进度', color: '#3b82f6' },
    { key: 'time',           group: 'eff',   en: 'Time',           zh: '时间效率',   shortEn: 'Time', shortZh: '耗时', color: '#0d9488' },
    { key: 'distance',       group: 'eff',   en: 'Distance',       zh: '移动距离',   shortEn: 'Dist', shortZh: '距离', color: '#14b8a6', alert: true },
    { key: 'cost',           group: 'eff',   en: 'Compute Cost',   zh: '计算成本',   shortEn: 'Cost', shortZh: '成本', color: '#06b6d4', alert: true },
    { key: 'collision',      group: 'safe',  en: 'Collision',      zh: '碰撞安全',   shortEn: 'Coll', shortZh: '碰撞', color: '#dc2626', alert: true },
    { key: 'stability',      group: 'safe',  en: 'Stability',      zh: '全身稳定',   shortEn: 'Stab', shortZh: '稳定', color: '#ea580c', alert: true },
    { key: 'position',       group: 'acc',   en: 'Spatial Acc.',   zh: '空间精度',   shortEn: 'Pos',  shortZh: '空间', color: '#7c3aed' },
    { key: 'decision',       group: 'acc',   en: 'Decision Acc.',  zh: '决策准确',   shortEn: 'Dec',  shortZh: '决策', color: '#9333ea' },
    { key: 'generalization', group: 'adapt', en: 'Generalization', zh: '跨场景泛化', shortEn: 'Gen',  shortZh: '泛化', color: '#059669' },
    { key: 'robustness',     group: 'adapt', en: 'Robustness',     zh: '抗扰恢复',   shortEn: 'Rob',  shortZh: '鲁棒', color: '#10b981' },
  ];

  const GROUP_LABELS = {
    comp:  ['Completion',   '完成度'],
    eff:   ['Efficiency',   '效率'],
    safe:  ['Safety',       '安全性'],
    acc:   ['Accuracy',     '准确性'],
    adapt: ['Adaptability', '适应性'],
  };

  const EMB_META = {
    Wheeled:     { color: '#3b5bdb', rgb: '59,91,219',  en: 'Wheeled',     zh: '轮式',       shortEn: 'W', shortZh: '轮' },
    Bipedal:     { color: '#795bd4', rgb: '121,91,212', en: 'Bipedal',     zh: '双足人形',   shortEn: 'B', shortZh: '双' },
    Quadrupedal: { color: '#0f766e', rgb: '15,118,110', en: 'Quadrupedal', zh: '四足',       shortEn: 'Q', shortZh: '四' },
    Mixed:       { color: '#d97706', rgb: '217,119,6',  en: 'Mixed',       zh: '多本体混合', shortEn: 'M', shortZh: '混' },
  };

  // Exact calendar publication dates (YYYY-MM-DD): arXiv entries verified via arXiv API; conferences use release/proceedings dates
  const BENCH_DATE = {
    'TDW Transport':       '2021-03-25',
    'ManipulaTHOR':        '2021-06-19',
    'Habitat 2.0':         '2021-06-28',
    'BEHAVIOR-1K':         '2023-03-14',
    'OVMM':                '2023-06-15',
    'Habitat 3.0':         '2023-10-20',
    'HumanoidBench':       '2024-03-15',
    'M³Bench':             '2024-05-15',
    'GRBench':             '2024-07-15',
    'PARTNR':              '2024-11-01',
    'LAMBDA':              '2024-11-28',
    'ManiSkill-HAB':       '2024-12-10',
    'MoMa-Kitchen':        '2025-03-15',
    'ODYSSEY':             '2025-07-15',
    'MoDeSuite':           '2025-10-15',
    'Kitchen-R':           '2025-11-15',
    'Genie Sim Benchmark': '2026-01-05',
    'MobileManiBench':     '2026-02-05',
    'RoboCasa365':         '2026-03-12',
    'ManipArena':          '2026-03-30',
    'REAL-Bench':          '2026-05-15',
    'SIMPLE':              '2026-06-06',
    'HumanoidArena':       '2026-06-16',
    'EBench':              '2026-06-16',
    'CurrentDojo':         '2026-08-15',
    'HumanoidToolBench':   '2026-10-01',
    'RMMBench':            '2026-10-04',
    'BiGym 2.0':           '2026-10-06',
    'LocoManiLab':         '2026-10-22',
    'HuMeGo':              '2026-10-22',
    'RobotAgentBench':     '2026-10-26',
    'Zero-HLM-Bench':      '2026-10-26',
    'RoboCasa-Mem':        '2026-11-04',
    'QLM-Bench':           '2026-11-18',
    'HELM':                '2026-11-20',
    'RoboColiseum':        '2026-11-20',
    'HUMANO':              '2026-11-30',
    'MIKASA-Robo-MMM':     '2026-11-30',
    'LocoMan':             '2026-12-01',
    'PAMM':                '2026-12-01',
    'Humanoid World':      '2026-12-07',
    'HumanoidDojo':        '2026-12-07',
  };

  function benchDateStr(b) {
    return BENCH_DATE[b.name] || `${b.year}-06-15`;
  }

  function benchYearMonth(b) {
    return benchDateStr(b);
  }

  function parseTaskCount(t) {
    if (t == null) return null;
    const s = String(t).replace(/,/g, '').trim();
    if (!s || s === '—' || s === '-' || s === '–') return null;
    const m = s.match(/(\d+)/);
    return m ? Number(m[1]) : null;
  }

  // R17 #17: sort key for Table 1 "Tasks ↓". Leading number of the tasks field
  // ('1,000' → 1000, '2ᶠ' → 2); '>100' ranks just above an exact 100; '—' → null (sorted last).
  function taskSortKey(t) {
    const n = parseTaskCount(t);
    if (n == null) return null;
    return /^\s*>/.test(String(t)) ? n + 0.5 : n;
  }

  function radiusForTasks(n) {
    if (n == null) return 4.0;
    return 4.6 + Math.pow(Math.log10(Math.max(1, n)), 1.10) * 4.0;
  }

  function benchBubbleRadius(b) {
    return radiusForTasks(parseTaskCount(b.tasks));
  }

  function dateToUtcDays(dateStr) {
    const [y, m, d] = String(dateStr).split('-').map(Number);
    return Date.UTC(y || 2026, (m || 6) - 1, d || 15) / 86400000;
  }

  // Exact-day progressive timeline: Years (left) -> Months (2026 Jan–Sep) -> Exact Days (2026 Oct–Dec)
  const TIME_KNOTS = [
    ['2021-01-01', 0.00],
    ['2023-01-01', 0.07],
    ['2024-01-01', 0.14],
    ['2025-01-01', 0.22],
    ['2026-01-01', 0.31],
    ['2026-07-01', 0.47],
    ['2026-10-01', 0.55],
    ['2026-11-01', 0.73],
    ['2026-12-01', 0.90],
    ['2026-12-14', 1.00],
  ].map(([ds, x]) => [dateToUtcDays(ds), x]);

  function timeToXFrac(dateStr) {
    const t = dateToUtcDays(dateStr);
    if (t <= TIME_KNOTS[0][0]) return 0;
    for (let i = 0; i < TIME_KNOTS.length - 1; i++) {
      const [t0, x0] = TIME_KNOTS[i];
      const [t1, x1] = TIME_KNOTS[i + 1];
      if (t <= t1) return x0 + ((t - t0) / (t1 - t0)) * (x1 - x0);
    }
    return 1.0;
  }

  const GUIDE_DIMS = [
    { num: '01', key: 'comp',  en: 'Completion',   zh: '完成度', subsEn: 'Success · Progress',          subsZh: '成功 · 进度',           qEn: 'Did it finish, and where did it stop?',            qZh: '任务是否完成，失败发生在哪一步？' },
    { num: '02', key: 'eff',   en: 'Efficiency',   zh: '效率',   subsEn: 'Time · Distance · Cost',      subsZh: '时间 · 距离 · 计算开销', qEn: 'How fast, direct, and economical?',                 qZh: '耗时、路径与算力代价如何？' },
    { num: '03', key: 'safe',  en: 'Safety',       zh: '安全',   subsEn: 'Collision · Stability',       subsZh: '碰撞 · 稳定性',          qEn: 'Did it avoid collisions and stay balanced?',       qZh: '是否避开碰撞并保持全身稳定？' },
    { num: '04', key: 'acc',   en: 'Accuracy',     zh: '准确性', subsEn: 'Decision · Spatial',          subsZh: '决策 · 空间位置',        qEn: 'Right target, and precise pose?',                  qZh: '目标判断与落点控制是否精准？' },
    { num: '05', key: 'adapt', en: 'Adaptability', zh: '适应性', subsEn: 'Generalization · Robustness', subsZh: '泛化 · 鲁棒性',          qEn: 'Does it hold up in new scenes or under shifts?',   qZh: '换场景或遇扰动时能否稳定完成？' },
  ];

  const GUIDE_CAPS = [
    { num: '01', axisIdx: 6, en: 'Long-Horizon Planning',      zh: '长程规划', bench: 'BEHAVIOR-1K 2026', qEn: 'Sequence interdependent subgoals across rooms.',         qZh: '跨区域安排子目标并追踪长程执行。' },
    { num: '02', axisIdx: 0, en: 'Active Perception',          zh: '主动感知', bench: 'RMMBench',         qEn: 'Move camera or base to resolve occlusion.',              qZh: '主动调整视角与站位以消除遮挡。' },
    { num: '03', axisIdx: 1, en: 'Memory',                     zh: '记忆',     bench: 'RoboCasa-Mem',     qEn: 'Retain object states and workflow progress.',            qZh: '保留历史物体状态与跨步过程进度。' },
    { num: '04', axisIdx: 2, en: 'Fine Manipulation',          zh: '精细操作', bench: 'HumanoidDojo-Dex', qEn: 'Control tight finger contacts and placement.',           qZh: '控制指尖接触，把物体放准。' },
    { num: '05', axisIdx: 3, en: 'Whole-Body Coordination',    zh: '全身协同', bench: 'LocoMan',          qEn: 'Sync legs, torso, and arms under dynamic balance.',      qZh: '在姿态变化与载荷下协同维持全身平衡。' },
    { num: '06', axisIdx: 4, en: 'Human–Robot Interaction',    zh: '人机交互', bench: 'Habitat 3.0',      qEn: 'Adapt division of labor to diverse partners.',           qZh: '响应伙伴意图动态调整协作分工。' },
    { num: '07', axisIdx: 5, en: 'Generalization',             zh: '综合泛化', bench: 'EBench Mix',       qEn: 'Handle unseen objects, backgrounds, and instructions jointly.', qZh: '同时换物体、背景和指令说法。' },
  ];

  const FAMILY_META = {
    'Agent':                { color: '#4f46e5', en: 'Agent',      zh: '智能体',       tipEn: 'LLM / VLM Agent (Agent-based)',                 tipZh: '大模型智能体（智能体类）' },
    'Hybrid system':        { color: '#10b981', en: 'Hybrid',     zh: '混合系统',     tipEn: 'Hybrid Agent + Policy system (Agent-based)',    tipZh: '智能体与策略混合系统（智能体类）' },
    'WAM':                  { color: '#ea580c', en: 'WAM',        zh: 'WAM',          tipEn: 'World-Action Model (Non-agent)',                tipZh: '世界动作模型（非智能体）' },
    'VLA':                  { color: '#3b82f6', en: 'VLA',        zh: 'VLA',          tipEn: 'Vision-Language-Action model (Non-agent)',      tipZh: '视觉-语言-动作模型（非智能体）' },
    'Other learned policy': { color: '#eab308', en: 'Visuomotor', zh: '视觉运动策略', tipEn: 'Visuomotor imitation policy: DP, ACT (Non-agent)', tipZh: '视觉运动模仿策略：DP / ACT（非智能体）' },
    'RL policy':            { color: '#ec4899', en: 'Others',     zh: '其他策略',     tipEn: 'Other learned skill policies: Plan-Pop, Learn-Single (Non-agent)', tipZh: '其他学习策略：Plan-Pop / Learn-Single（非智能体）' },
  };

  const RADAR_AXES = [
    {
      key: 'ap',
      code: '(b)',
      dp: 2,
      en: 'Active Perception',
      zh: '主动感知',
      shortEn: 'Active Perception',
      shortZh: '主动感知',
      bench: 'RMMBench',
      citeId: 'sec5li2026rmmbench',
      ifaceEn: 'Discrete skills',
      ifaceZh: '离散技能原语',
      headToHead: false,
      bestAgent: 40.00,
      bestNonAgent: null,
      entries: [
        { rank: 1, name: 'GPT-6-Astra',         family: 'Agent', group: 'agent', sr: 40.00 },
        { rank: 2, name: 'Gemini-3-Flash',      family: 'Agent', group: 'agent', sr: 21.11 },
        { rank: 3, name: 'Gemini-3-Pro',        family: 'Agent', group: 'agent', sr: 17.78 },
        { rank: 4, name: 'Doubao-SEED-2.0-Pro', family: 'Agent', group: 'agent', sr: 11.11 },
        { rank: 5, name: 'Gemini-2.5-Pro',      family: 'Agent', group: 'agent', sr: 10.00 },
      ],
      insightTitle: ['Map Removal Ablation (−8.9 pp)', '去掉 BEV 地图后的跌幅（−8.9 个百分点）'],
      insightBars: [
        { lbl: ['GPT-6-Astra (+BEV)', 'GPT-6-Astra（有图）'], val: 48.9, tone: 'agent' },
        { lbl: ['GPT-6-Astra (No BEV)', 'GPT-6-Astra（无图）'], val: 40.0, tone: 'warn' },
        { lbl: ['Gemini-3-Flash (+BEV)', 'Gemini-3-Flash（有图）'], val: 30.0, tone: 'muted' },
        { lbl: ['Gemini-3-Flash (No BEV)', 'Gemini-3-Flash（无图）'], val: 21.1, tone: 'warn' },
      ],
    },
    {
      key: 'mem',
      code: '(c)',
      dp: 1,
      en: 'Memory',
      zh: '记忆',
      shortEn: 'Memory',
      shortZh: '记忆',
      bench: 'RoboCasa-Mem',
      citeId: 'sec5chen2026robocasamem',
      ifaceEn: '13-D actions at 20 Hz',
      ifaceZh: '20 Hz 13 维连续动作',
      headToHead: true,
      bestAgent: 24.2,
      bestNonAgent: 16.2,
      entries: [
        { rank: 1, name: 'HMAP',        family: 'Hybrid system',        group: 'agent',    sr: 24.2 },
        { rank: 2, name: 'π0.5',        family: 'VLA',                  group: 'nonagent', sr: 16.2 },
        { rank: 3, name: 'DP',          family: 'Other learned policy', group: 'nonagent', sr: 2.0 },
        { rank: 3, name: 'MemER-style', family: 'Hybrid system',        group: 'agent',    sr: 2.0 },
        { rank: 5, name: 'ACT',         family: 'Other learned policy', group: 'nonagent', sr: 0.0 },
      ],
      insightTitle: ['Single-Task Skew: TempReport Effect', '单任务拉动：去掉 TempReport 后差距缩至 1 个百分点'],
      insightBars: [
        { lbl: ['TempReport · HMAP', 'TempReport · HMAP'], val: 86.0, tone: 'agent' },
        { lbl: ['TempReport · π0.5', 'TempReport · π0.5'], val: 22.0, tone: 'policy' },
        { lbl: ['Other 8 Tasks · HMAP', '其余 8 任务 · HMAP'], val: 16.5, tone: 'agent' },
        { lbl: ['Other 8 Tasks · π0.5', '其余 8 任务 · π0.5'], val: 15.5, tone: 'policy' },
      ],
    },
    {
      key: 'dex',
      code: '(d)',
      dp: 1,
      en: 'Fine Manipulation',
      zh: '精细操作',
      shortEn: 'Fine\nManipulation',
      shortZh: '精细操作',
      bench: 'HumanoidDojo-Dex',
      citeId: 'sec5guo2026humanoiddojo',
      ifaceEn: 'SONIC and Wuji hand actions',
      ifaceZh: 'SONIC 全身 + Wuji 灵巧手',
      headToHead: false,
      bestAgent: null,
      bestNonAgent: 31.3,
      entries: [
        { rank: 1, name: 'XR-1',              family: 'VLA', group: 'nonagent', sr: 31.3 },
        { rank: 2, name: 'π0.5',              family: 'VLA', group: 'nonagent', sr: 27.5 },
        { rank: 3, name: 'Fast-WAM',          family: 'WAM', group: 'nonagent', sr: 22.5 },
        { rank: 4, name: 'Ψ0',                family: 'VLA', group: 'nonagent', sr: 16.3 },
        { rank: 5, name: 'Xiaomi-Robotics-1', family: 'VLA', group: 'nonagent', sr: 10.0 },
      ],
      insightTitle: ['Per-Task Cliff (6 Policies Pooled)', '不同任务的成功率差异（六种策略汇总）'],
      insightBars: [
        { lbl: ['Fast-WAM · Sausage Skewer', 'Fast-WAM · 香肠串转移'], val: 90.0, tone: 'policy' },
        { lbl: ['All 6 · Sausage Skewer', '全部 6 策略 · 香肠串'], val: 52.5, tone: 'muted' },
        { lbl: ['All 6 · Meatball to Cup', '全部 6 策略 · 肉丸入杯'], val: 11.7, tone: 'warn' },
        { lbl: ['All 6 · Sugar Pinch (1/120)', '全部 6 策略 · 方糖捏取 (1/120)'], val: 0.8, tone: 'fail' },
      ],
    },
    {
      key: 'wbc',
      code: '(e)',
      dp: 2,
      en: 'Whole-Body Coordination',
      zh: '全身协同',
      shortEn: 'Whole-Body\nCoordination',
      shortZh: '全身协同',
      bench: 'LocoMan',
      citeId: 'sec5zhu2026locoman',
      ifaceEn: 'SONIC tokens & hand-closure',
      ifaceZh: 'SONIC 词元 + 夹爪闭合指令',
      headToHead: false,
      bestAgent: null,
      bestNonAgent: 55.67,
      entries: [
        { rank: 1, name: 'WB-WAM',     family: 'WAM', group: 'nonagent', sr: 55.67 },
        { rank: 2, name: 'π0.5',       family: 'VLA', group: 'nonagent', sr: 40.00 },
        { rank: 3, name: 'MotionWAM',  family: 'WAM', group: 'nonagent', sr: 34.67 },
        { rank: 4, name: 'GR00T N1.7', family: 'VLA', group: 'nonagent', sr: 31.00 },
        { rank: 5, name: 'OpenWAM',    family: 'WAM', group: 'nonagent', sr: 24.67 },
      ],
      insightTitle: ['Posture Cliff: Cart Push vs. Kneeling Rise', '从推车到跪地拾物，成功率怎样变化？'],
      insightBars: [
        { lbl: ['All 6 · Cart Pushing', '全部 6 策略 · 推车入库'], val: 90.0, tone: 'policy' },
        { lbl: ['WB-WAM · Overall 15 Tasks', 'WB-WAM · 15 任务均值'], val: 55.7, tone: 'policy' },
        { lbl: ['π0.5 · 4 Kneeling Tasks', 'π0.5 · 4 项跪地拾物'], val: 10.0, tone: 'fail' },
        { lbl: ['WB-WAM · 4 Kneeling Tasks', 'WB-WAM · 4 项跪地拾物'], val: 8.8, tone: 'fail' },
      ],
    },
    {
      key: 'hri',
      code: '(f)',
      dp: 2,
      en: 'Human–Robot Interaction',
      zh: '人机交互',
      shortEn: 'Human–Robot\nInteraction',
      shortZh: '人机交互',
      bench: 'Habitat 3.0',
      citeId: 'sec6puig2024habitat3',
      ifaceEn: 'Oracle skills',
      ifaceZh: '理想技能原语',
      headToHead: false,
      bestAgent: null,
      bestNonAgent: 71.79,
      entries: [
        { rank: 1, name: 'Plan-Pop3',    family: 'RL policy', group: 'nonagent', sr: 71.79 },
        { rank: 2, name: 'Plan-Pop4',    family: 'RL policy', group: 'nonagent', sr: 71.32 },
        { rank: 3, name: 'Plan-Pop2',    family: 'RL policy', group: 'nonagent', sr: 70.23 },
        { rank: 4, name: 'Learn-Single', family: 'RL policy', group: 'nonagent', sr: 50.94 },
        { rank: 5, name: 'Plan-Pop1',    family: 'RL policy', group: 'nonagent', sr: 50.44 },
      ],
      insightTitle: ['Oracle-to-Learned Drop (−50.4 pp)', '理想技能换为学习技能后骤降（−50.4 个百分点）'],
      insightBars: [
        { lbl: ['Learn-Single (Train Partner)', 'Learn-Single（训练伙伴）'], val: 98.5, tone: 'muted' },
        { lbl: ['Plan-Pop3 (Mixed + Oracle)', 'Plan-Pop3（混合 + 理想技能）'], val: 71.8, tone: 'policy' },
        { lbl: ['Learn-Single (Mixed + Oracle)', 'Learn-Single（混合 + 理想技能）'], val: 50.9, tone: 'warn' },
        { lbl: ['Plan-Pop3 (Mixed + Learned)', 'Plan-Pop3（学习底层技能）'], val: 21.4, tone: 'fail' },
      ],
    },
    {
      key: 'inst',
      code: '(g)',
      dp: 1,
      en: 'Generalization',
      zh: '综合泛化',
      shortEn: 'Generalization',
      shortZh: '综合泛化',
      bench: 'EBench Mix',
      citeId: 'sec5gao2026ebench',
      ifaceEn: 'Waypoints / Policy actions',
      ifaceZh: '路点控制 / 策略动作',
      headToHead: true,
      bestAgent: 46.2,
      bestNonAgent: 44.6,
      entries: [
        { rank: 1, name: 'GPT-6-Astra (direct)', family: 'Agent', group: 'agent',    sr: 46.2 },
        { rank: 2, name: 'OpenWAM-α',            family: 'WAM',   group: 'nonagent', sr: 44.6 },
        { rank: 2, name: 'InternW0-∆',           family: 'WAM',   group: 'nonagent', sr: 44.6 },
        { rank: 4, name: 'π0.5',                 family: 'VLA',   group: 'nonagent', sr: 34.6 },
        { rank: 5, name: 'Qwen-RobotManip',      family: 'VLA',   group: 'nonagent', sr: 33.8 },
      ],
      insightTitle: ['Background-Only vs. Joint Mix Drop', '单条件（换背景）vs. 联合变化（Mix）跌幅'],
      insightBars: [
        { lbl: ['OpenWAM-α · Background Only', 'OpenWAM-α · 仅换背景'], val: 61.5, tone: 'policy' },
        { lbl: ['OpenWAM-α · Mix (−16.9 pp)', 'OpenWAM-α · 联合 Mix (−16.9 pp)'], val: 44.6, tone: 'warn' },
        { lbl: ['GPT-6-Astra · Background Only', 'GPT-6-Astra · 仅换背景'], val: 50.8, tone: 'agent' },
        { lbl: ['GPT-6-Astra · Mix (−4.6 pp)', 'GPT-6-Astra · 联合 Mix (−4.6 pp)'], val: 46.2, tone: 'agent' },
      ],
    },
    {
      key: 'lhp',
      code: '(a)',
      dp: 1,
      en: 'Long-Horizon Planning',
      zh: '长程规划',
      shortEn: 'Long-Horizon\nPlanning',
      shortZh: '长程规划',
      bench: 'BEHAVIOR-1K 2026*',
      citeId: 'sec4li2023behavior1k',
      ifaceEn: 'Robot action vectors / chunks',
      ifaceZh: '动作向量 / 动作块',
      headToHead: true,
      bestAgent: 60.8,
      bestNonAgent: 41.2,
      sourceNote: [
        '* BEHAVIOR-1K 2026 includes GPT-Ada (60.8%) & GPT-6.3 Astra (40.4%) from OpenAI Voyager',
        '* BEHAVIOR-1K 2026 包含来自 OpenAI Voyager 的 GPT-Ada（60.8%）与 GPT-6.3 Astra（40.4%）',
        'https://openai.com/index/voyager/#robotics',
      ],
      entries: [
        { rank: 1, name: 'GPT-Ada',        family: 'Agent',         group: 'agent',    sr: 60.8 },
        { rank: 2, name: 'The North Star', family: 'Hybrid system', group: 'agent',    sr: 48.2 },
        { rank: 3, name: 'IF1001',         family: 'WAM',           group: 'nonagent', sr: 41.2 },
        { rank: 4, name: 'GPT-6.3 Astra',  family: 'Agent',         group: 'agent',    sr: 40.4 },
        { rank: 5, name: 'Cyber',          family: 'WAM',           group: 'nonagent', sr: 39.6 },
      ],
      insightTitle: ['Execution Bottleneck vs. Planning Errors', '失败归因：抓取与超时约为规划错误的 3 倍'],
      insightBars: [
        { lbl: ['HiPhys-RSI · Mean Q-score', 'HiPhys-RSI · 平均 Q-score'], val: 68.3, tone: 'agent' },
        { lbl: ['HiPhys-RSI · Full-Task SR', 'HiPhys-RSI · 完整 SR'], val: 48.2, tone: 'agent' },
        { lbl: ['Grasp Failures / Timeouts', '抓取失败 (32.7%) / 超时 (32.4%)'], val: 32.7, tone: 'fail' },
        { lbl: ['Planning Errors Only', '纯规划错误占比'], val: 11.0, tone: 'muted' },
      ],
    },
  ];

  const SCENARIO_ORDER = ['tray', 'cart', 'dishwasher', 'grasp', 'adapt'];

  const SCENARIOS = {
    tray: {
      id: '01',
      video: 'assets/videos/mm-01-tray.mp4?v=fig9hd',
      duration: 9.40,
      en: '1 · Completion',
      leftEn: 'Locked-Wrist Hold',
      rightEn: 'Coordinated Carry & Place',
      headlineDiag: 'Task Completion & Progress — Locked wrists drop the mug mid-turn (3.5s) before final placement; coordinated carry completes delivery intact.',
      headlineBin: 'Binary task success only flags pass/fail without tracking stage progress or where mid-transit delivery breaks down.',
      events: [
        { t: 0.00, en: 'Approach dining table' },
        { t: 2.20, en: 'Enter corner turn' },
        { t: 3.55, en: 'Baseline mug slides off', alert: true },
        { t: 5.80, en: 'Reach table & lower' },
        { t: 7.40, en: 'Placed · retract arms' },
      ],
      aTitle: 'Left · Locked-Wrist Baseline',
      bTitle: 'Right · Coordinated Carry & Place',
      aBinaryOk: false,
      metricsA: [
        { k: 'comp', en: 'Endpoint Reach', v: 70, text: 'Tray arrives',  tone: 'warn' },
        { k: 'safe', en: 'Load Stability', v: 12, text: 'Slips @ 3.5s',  tone: 'fail' },
        { k: 'eff',  en: 'Turn Coupling',  v: 20, text: 'Locked wrist',  tone: 'fail' },
        { k: 'acc',  en: 'Table Release',  v: 25, text: 'Load dropped',  tone: 'fail' },
      ],
      metricsB: [
        { k: 'comp', en: 'Endpoint Reach', v: 100, text: 'Complete @ 9.0s',  tone: 'good' },
        { k: 'safe', en: 'Load Stability', v: 96,  text: 'Level on turn',    tone: 'good' },
        { k: 'eff',  en: 'Turn Coupling',  v: 94,  text: 'Active roll comp', tone: 'good' },
        { k: 'acc',  en: 'Table Release',  v: 97,  text: 'Intact retract',   tone: 'good' },
      ],
    },
    cart: {
      id: '02',
      video: 'assets/videos/mm-02-cart.mp4?v=fig9hd',
      duration: 12.60,
      en: '2 · Efficiency',
      leftEn: 'Segmented Push & Turn',
      rightEn: 'Synchronized Push-Turn',
      headlineDiag: 'Efficiency Overhead — Both dock cleanly, yet coupled cornering arrives in 7.8s vs. 11.8s (−34%).',
      headlineBin: 'Both score SR 100% — binary success treats 11.8s stop-pivot and 7.8s fluid delivery as identical.',
      events: [
        { t: 0.00,  en: 'Exit corridor' },
        { t: 4.10,  en: 'Segmented stops & pivots', alert: true },
        { t: 7.80,  en: 'Coordinated docks (7.8s)' },
        { t: 11.80, en: 'Segmented arrives (11.8s)', alert: true },
        { t: 12.40, en: 'Both parked (SR 100%)' },
      ],
      aTitle: 'Left · Segmented Push-Then-Turn',
      bTitle: 'Right · Coupled Push-While-Turning',
      aBinaryOk: true,
      metricsA: [
        { k: 'comp', en: 'Task SR',       v: 100, text: '100% ✓',          tone: 'good' },
        { k: 'eff',  en: 'Arrival Time',  v: 56,  text: '11.8s (+51%)',    tone: 'warn' },
        { k: 'dist', en: 'Motion Flow',   v: 40,  text: 'Stop-pivot-push', tone: 'warn' },
        { k: 'safe', en: 'Corner Turn',   v: 62,  text: '2 full halts',    tone: 'warn' },
      ],
      metricsB: [
        { k: 'comp', en: 'Task SR',       v: 100, text: '100% ✓',          tone: 'good' },
        { k: 'eff',  en: 'Arrival Time',  v: 95,  text: '7.8s (−34%)',     tone: 'good' },
        { k: 'dist', en: 'Motion Flow',   v: 96,  text: 'Continuous arc',  tone: 'good' },
        { k: 'safe', en: 'Corner Turn',   v: 95,  text: 'Zero stop-start', tone: 'good' },
      ],
    },
    dishwasher: {
      id: '03',
      video: 'assets/videos/mm-03-dishwasher.mp4?v=fig9hd',
      duration: 5.60,
      en: '3 · Safety',
      leftEn: 'Fixed Initial Stance',
      rightEn: 'Safe Side-Step & Pitch Ctrl',
      headlineDiag: 'Safety Violation — Fixed stance collides with the swinging door at 1.72s; coordinated side-step clears the arc cleanly (7/42 assess collisions).',
      headlineBin: 'Without collision telemetry, forcing an articulated door open masks physical safety breaches.',
      events: [
        { t: 0.00, en: 'Grip handle' },
        { t: 0.90, en: 'Begin opening' },
        { t: 1.72, en: 'Chassis hits door arc', alert: true },
        { t: 4.65, en: 'Side-step · full open' },
        { t: 5.45, en: 'Release & retract' },
      ],
      aTitle: 'Left · Fixed-Stance Baseline',
      bTitle: 'Right · Coordinated Safe Side-Step',
      aBinaryOk: false,
      metricsA: [
        { k: 'comp', en: 'Door Opening',  v: 36, text: 'Halted @ 1.72s', tone: 'warn' },
        { k: 'safe', en: 'Safety Margin', v: 10, text: 'Line breached!', tone: 'fail' },
        { k: 'acc',  en: 'Whole-Body IK', v: 24, text: 'Workspace jam',  tone: 'fail' },
        { k: 'eff',  en: 'Retract Phase', v: 18, text: 'Unsafe pose',    tone: 'fail' },
      ],
      metricsB: [
        { k: 'comp', en: 'Door Opening',  v: 100, text: 'Full open @ 4.67s', tone: 'good' },
        { k: 'safe', en: 'Safety Margin', v: 97,  text: 'Clearance kept',    tone: 'good' },
        { k: 'acc',  en: 'Whole-Body IK', v: 96,  text: 'Pitch re-solved',   tone: 'good' },
        { k: 'eff',  en: 'Retract Phase', v: 96,  text: 'Clean @ 5.44s',     tone: 'good' },
      ],
    },
    grasp: {
      id: '04',
      video: 'assets/videos/mm-04-peg.mp4?v=fig9hd',
      duration: 8.40,
      en: '4 · Accuracy',
      leftEn: 'Coarse Stop · Rim Jam',
      rightEn: 'Whole-Body Coaxial Align',
      headlineDiag: 'Spatial Accuracy — 46 mm base drift jams the pin on the housing; whole-body trim seats it within 1.5 mm (8/42 assess spatial acc.).',
      headlineBin: 'Coarse proximity flags hide sub-centimeter coaxial alignment errors in tight insertion.',
      events: [
        { t: 0.00, en: 'Approach fixture' },
        { t: 2.20, en: 'Base settles' },
        { t: 4.30, en: 'Pin jams on housing rim', alert: true },
        { t: 6.20, en: 'Coordinated pin seated' },
        { t: 7.60, en: 'Release & retract' },
      ],
      aTitle: 'Left · Coarse Base Stop (Rim Jam)',
      bTitle: 'Right · Whole-Body Fine Alignment',
      aBinaryOk: false,
      metricsA: [
        { k: 'comp', en: 'Pin Insertion', v: 18, text: 'Jammed outside', tone: 'fail' },
        { k: 'acc',  en: 'Radial Error',  v: 14, text: '46 mm offset!',  tone: 'fail' },
        { k: 'dec',  en: 'Axis Skew Δθ',  v: 24, text: '8.0° cocked',    tone: 'fail' },
        { k: 'safe', en: 'Contact Force', v: 20, text: 'Rim collision',  tone: 'fail' },
      ],
      metricsB: [
        { k: 'comp', en: 'Pin Insertion', v: 100, text: 'Seated flush ✓', tone: 'good' },
        { k: 'acc',  en: 'Radial Error',  v: 98,  text: '< 1.5 mm err',   tone: 'good' },
        { k: 'dec',  en: 'Axis Skew Δθ',  v: 98,  text: '0.2° coaxial',   tone: 'good' },
        { k: 'safe', en: 'Contact Force', v: 97,  text: 'Smooth glide',   tone: 'good' },
      ],
    },
    adapt: {
      id: '05',
      video: 'assets/videos/mm-05-adapt.mp4?v=fig9hd',
      duration: 8.60,
      en: '5 · Adaptability',
      leftEn: 'Source · Kitchen Island',
      rightEn: 'Unseen Dining · +42 cm Shift',
      headlineDiag: 'Cross-Scene Adaptability — Zero-shot transfer from 0.90 m kitchen island to 0.78 m dining table with +42 cm mug shift.',
      headlineBin: 'In-distribution kitchen testing alone cannot verify transfer across rooms, heights, and object shifts.',
      events: [
        { t: 0.00, en: 'Kitchen vs. Dining Room' },
        { t: 2.60, en: 'Adapt height & +42 cm shift' },
        { t: 5.20, en: 'Coaxial jaw lock' },
        { t: 6.00, en: 'Symmetric grasp closure' },
        { t: 7.60, en: 'Upright lift in both rooms' },
      ],
      aTitle: 'Left · Source Environment (Kitchen)',
      bTitle: 'Right · Unseen Dining (+42 cm Shift)',
      leftGood: true,
      aBinaryOk: true,
      metricsA: [
        { k: 'comp',  en: 'Task SR',       v: 100, text: '100% Kitchen',   tone: 'good' },
        { k: 'acc',   en: 'Grasp Center',  v: 97,  text: '< 2 mm centered', tone: 'good' },
        { k: 'adapt', en: 'Table Height',  v: 96,  text: '0.90 m nominal', tone: 'good' },
        { k: 'safe',  en: 'Lift Quality',  v: 98,  text: 'Upright +25 cm', tone: 'good' },
      ],
      metricsB: [
        { k: 'comp',  en: 'Task SR',        v: 100, text: '100% Unseen ✓',   tone: 'good' },
        { k: 'acc',   en: 'Grasp Center',   v: 97,  text: '< 2 mm relocked', tone: 'good' },
        { k: 'adapt', en: 'Env + Obj Shift', v: 97, text: '−12 cm / +42 cm', tone: 'good' },
        { k: 'safe',  en: 'Lift Quality',   v: 98,  text: 'Upright +25 cm',  tone: 'good' },
      ],
    },
  };

  // R16 #2: Chinese strings for the §6.1 diagnostic theater (order mirrors SCENARIOS; numbers unchanged)
  const SCENARIO_ZH = {
    tray: {
      tab: '1 · 完成度',
      left: '锁定手腕端托',
      right: '协同搬运与放置',
      diag: '完成度。两台机器人都端起了托盘。转弯时，一台的手腕固定不动，杯子在第 3.5 秒滑落，任务停在放置之前。另一台让手腕配合身体转动，把杯子送到了目的地。',
      bin: '只记成败，看不出送到了哪一步，也不知道杯子是在什么时候滑落的。',
      events: ['接近餐桌', '进入转弯', '基线杯子滑落', '抵达餐桌并下放', '放置完成 · 收回双臂'],
      aTitle: '左 · 腕部锁定基线',
      bTitle: '右 · 协同搬运与放置',
      metricsA: [['终点到达', '托盘到达'], ['负载稳定', '3.5s 滑落'], ['转弯协同', '腕部锁定'], ['桌面释放', '负载掉落']],
      metricsB: [['终点到达', '9.0s 完成'], ['负载稳定', '转弯保持水平'], ['转弯协同', '主动横滚补偿'], ['桌面释放', '完好收回']],
    },
    cart: {
      tab: '2 · 效率',
      left: '分段推行与转向',
      right: '推行转向同步',
      diag: '效率开销——两者均顺利停靠，但协同转弯用时 7.8s，分段执行需 11.8s（−34%）。',
      bin: '两种做法的成功率都是 100%。把时间也记下来，才看得出先停再转用了 11.8 秒，边推边转用了 7.8 秒。',
      events: ['驶出走廊', '分段：停车再转向', '协同停靠（7.8s）', '分段到达（11.8s）', '双方停妥（成功率 100%）'],
      aTitle: '左 · 先推行后转向',
      bTitle: '右 · 边推行边转向',
      metricsA: [['任务成功率', '100% ✓'], ['到达时间', '11.8s (+51%)'], ['运动连贯性', '停-转-推'], ['转角通过', '2 次完全停顿']],
      metricsB: [['任务成功率', '100% ✓'], ['到达时间', '7.8s (−34%)'], ['运动连贯性', '连续弧线'], ['转角通过', '无启停']],
    },
    dishwasher: {
      tab: '3 · 安全性',
      left: '固定初始站位',
      right: '安全侧移与俯仰调节',
      diag: '碰撞风险——固定站位在 1.72s 撞上旋开的门板；协同侧移则完整避开门板扫掠范围（42 个基准中仅 7 个评测碰撞）。',
      bin: '如果只看门有没有打开，就看不出门板是否撞到了底盘。',
      events: ['握住把手', '开始开门', '底盘撞上门板', '侧移 · 完全打开', '松开并收回'],
      aTitle: '左 · 固定站位基线',
      bTitle: '右 · 协同安全侧移',
      metricsA: [['开门程度', '1.72s 中止'], ['安全裕度', '越过安全线！'], ['全身逆运动学', '工作空间受阻'], ['收回阶段', '姿态不安全']],
      metricsB: [['开门程度', '4.67s 完全打开'], ['安全裕度', '保持安全间距'], ['全身逆运动学', '俯仰重新求解'], ['收回阶段', '5.44s 平稳收回']],
    },
    grasp: {
      tab: '4 · 准确性',
      left: '粗略停位 · 卡边',
      right: '全身同轴对准',
      diag: '空间精度——底盘 46 mm 的偏移使销钉卡在孔座边缘；全身微调将误差控制在 1.5 mm 内并顺利插入（42 个基准中仅 8 个评测空间精度）。',
      bin: '粗粒度的接近判定会掩盖紧配合插入中亚厘米级的同轴对准误差。',
      events: ['接近工装', '底盘停稳', '销钉卡在孔座边缘', '协同插入到位', '松开并收回'],
      aTitle: '左 · 底盘粗略停位（卡边）',
      bTitle: '右 · 全身精细对准',
      metricsA: [['销钉插入', '卡在孔外'], ['径向误差', '偏移 46 mm！'], ['轴线偏斜 Δθ', '倾斜 8.0°'], ['接触力', '边缘碰撞']],
      metricsB: [['销钉插入', '完全插入 ✓'], ['径向误差', '误差 < 1.5 mm'], ['轴线偏斜 Δθ', '同轴 0.2°'], ['接触力', '平顺滑入']],
    },
    adapt: {
      tab: '5 · 适应性',
      left: '源场景 · 厨房岛台',
      right: '未见餐厅 · 偏移 +42 cm',
      diag: '跨场景适应性——从 0.90 m 高的厨房岛台零样本迁移到 0.78 m 高的餐桌，且杯子位置偏移 +42 cm。',
      bin: '仅在分布内的厨房场景中测试，无法验证跨房间、跨桌高与物体位移的迁移能力。',
      events: ['厨房 vs. 餐厅', '适应桌高与 +42 cm 偏移', '夹爪同轴锁定', '对称闭合抓取', '两处均竖直提起'],
      aTitle: '左 · 源环境（厨房）',
      bTitle: '右 · 未见餐厅（偏移 +42 cm）',
      metricsA: [['任务成功率', '厨房 100%'], ['抓取居中', '居中误差 < 2 mm'], ['桌面高度', '标称 0.90 m'], ['提起质量', '竖直 +25 cm']],
      metricsB: [['任务成功率', '未见场景 100% ✓'], ['抓取居中', '重新锁定 < 2 mm'], ['环境与物体变化', '−12 cm / +42 cm'], ['提起质量', '竖直 +25 cm']],
    },
  };

  function scenarioEventLabel(key, idx) {
    const sc = SCENARIOS[key];
    const z = isZh() ? SCENARIO_ZH[key] : null;
    return (z && z.events[idx]) || sc.events[idx].en;
  }

  // R16 #1: coloured TEXT reads ink tokens (assets/css/sec6-benchmarks.css), never the graphic hexes
  const FAMILY_INK = { 'Agent': 'agent', 'Hybrid system': 'hybrid', 'WAM': 'wam', 'VLA': 'vla', 'Other learned policy': 'visuomotor', 'RL policy': 'others' };
  const mInk = key => `var(--s6-ink-m-${key})`;
  const eInk = emb => (EMB_META[emb] ? `var(--s6-ink-e-${emb.toLowerCase()})` : 'var(--muted)');
  const fInk = fam => (FAMILY_INK[fam] ? `var(--s6-ink-f-${FAMILY_INK[fam]})` : 'var(--ink)');
  const inkCache = { theme: '', vals: {} };
  function inkHex(varExpr, fallback) {
    const theme = isDark() ? 'dark' : 'light';
    if (inkCache.theme !== theme) { inkCache.theme = theme; inkCache.vals = {}; }
    if (!(varExpr in inkCache.vals)) {
      const name = varExpr.slice(4, -1);
      inkCache.vals[varExpr] = getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
    }
    return inkCache.vals[varExpr];
  }

  const s6 = {
    benchmarks: [],
    papersById: {},
    scenario: 'tray',
    lens: 'diagnostic',
    playing: true,
    autoCycle: true,
    scrubbing: false,
    loadedVideoKey: '',
    lastActiveEventIdx: -1,
    scanPhase: 0,
    atlasMode: 'scatter',
    embFilter: 'ALL',
    settingFilter: 'ALL',
    selectedMetrics: new Set(),
    metricMode: 'covered',
    metricLogic: 'all',
    pickedBenchNames: new Set(),
    pickedOnly: false,
    searchQuery: '',
    sortBy: 'year_desc',
    expandedGroups: new Set(['comp', 'eff', 'safe', 'acc', 'adapt']),
    guideTab: 'dims',
    hoveredBenchIdx: -1,
    spotlightIdx: -1,
    matrixHoverMetricIdx: -1,
    atlasNodes: [],
    activeAxis: 6,
    radarFilter: 'all',
    autoTour: true,
    autoTourTimer: 0,
    radarHoverHold: false,
    radarFocusHold: false,
    radarHoverTimer: 0,
    radarHoverPending: -1,
    rafId: 0,
    lastFrameMs: 0,
    visible: false,
  };

  /* ==========================================================================
     MODULE 1: 5-CASE REAL-3DGS DIAGNOSTIC THEATER
     ========================================================================== */

  function renderArenaTelemetry() {
    const sc = SCENARIOS[s6.scenario];
    if (!sc) return;
    const binary = s6.lens === 'binary';
    const zh = isZh();
    const z = zh ? SCENARIO_ZH[s6.scenario] : null;

    const leftHud = document.getElementById('sec6VhudLeft');
    const rightHud = document.getElementById('sec6VhudRight');
    const leftIsGood = Boolean(sc.leftGood);
    if (leftHud) {
      leftHud.textContent = z ? `左 · ${z.left}` : `LEFT · ${sc.leftEn}`;
      leftHud.title = leftHud.textContent;
      leftHud.classList.toggle('is-warn', !binary && !leftIsGood);
      leftHud.classList.toggle('is-right', !binary && leftIsGood);
    }
    if (rightHud) {
      rightHud.textContent = z ? `右 · ${z.right}` : `RIGHT · ${sc.rightEn}`;
      rightHud.title = rightHud.textContent;
    }

    const strip = document.getElementById('sec6BinaryBanner');
    if (strip) {
      strip.classList.toggle('is-binary', binary);
      strip.innerHTML = binary
        ? `<span class="s6-diag-badge is-warn">${zh ? '二元成功率' : 'BINARY SR'}</span><span>${escHtml(z ? z.bin : sc.headlineBin)}</span>`
        : `<span class="s6-diag-badge is-good">${zh ? '五维诊断' : '5-DIM'}</span><span>${escHtml(z ? z.diag : sc.headlineDiag)}</span>`;
    }

    const renderList = (elId, title, items, isRunA, itemsZh) => {
      const box = document.getElementById(elId);
      if (!box) return;
      const badge = binary
        ? (isRunA && !sc.aBinaryOk
          ? `<span class="s6-verdict fail">${zh ? '失败' : 'FAIL'}</span>`
          : `<span class="s6-verdict good">✓ SR 100%</span>`)
        : (isRunA && !leftIsGood
          ? `<span class="s6-verdict fail">${zh ? '✕ 存在问题' : '✕ ISSUE'}</span>`
          : (isRunA && leftIsGood
            ? `<span class="s6-verdict good">${zh ? '✓ 源场景' : '✓ SOURCE'}</span>`
            : `<span class="s6-verdict good">${zh ? '✓ 协同完成' : '✓ COORDINATED'}</span>`));
      box.innerHTML = `
        <div class="s6-tm-head">
          <span class="s6-tm-title">${escHtml(title)}</span>
          ${badge}
        </div>
        <div class="s6-tm-bars">
          ${items.map((m, idx) => {
            const masked = binary && idx > 0;
            const mz = itemsZh ? itemsZh[idx] : null;
            const valText = masked ? '—' : (mz ? mz[1] : m.text);
            const barW = masked ? 0 : m.v;
            const tone = masked ? 'masked' : m.tone;
            return `
              <div class="s6-tm-row ${masked ? 'is-masked' : ''}">
                <span class="s6-tm-lbl">${escHtml(mz ? mz[0] : m.en)}</span>
                <span class="s6-tm-track"><span class="s6-tm-fill tone-${tone}" style="width:${barW}%"></span></span>
                <span class="s6-tm-val tone-${tone}">${escHtml(valText)}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    };
    renderList('sec6TelemetryA', z ? z.aTitle : sc.aTitle, sc.metricsA, true, z ? z.metricsA : null);
    renderList('sec6TelemetryB', z ? z.bTitle : sc.bTitle, sc.metricsB, false, z ? z.metricsB : null);

    const rail = document.getElementById('sec6EventRail');
    if (rail) {
      rail.innerHTML = sc.events.map((ev, idx) => `
        <button type="button" class="s6-ev-btn${ev.alert ? ' is-alert' : ''}" data-ev-idx="${idx}" data-ev-t="${ev.t}">
          <small>${ev.t.toFixed(1)}s</small>
          <span>${escHtml(scenarioEventLabel(s6.scenario, idx))}</span>
        </button>
      `).join('');
      rail.querySelectorAll('.s6-ev-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const t = Number(btn.dataset.evT);
          const video = document.getElementById('sec6DiagVideo');
          if (!Number.isFinite(t) || !video) return;
          video.currentTime = t;
          s6.autoCycle = false;
          syncStaticLabels();
          syncVideoUI();
        });
      });
    }
  }

  function loadScenarioMedia(forcePlay = false) {
    const video = document.getElementById('sec6DiagVideo');
    const sc = SCENARIOS[s6.scenario];
    if (!video || !sc) return;
    s6.lastActiveEventIdx = -1;

    if (s6.loadedVideoKey !== s6.scenario) {
      s6.loadedVideoKey = s6.scenario;
      video.src = sc.video;
      video.load();
    }
    if ((forcePlay || (s6.playing && s6.visible)) && !reducedMotion()) {
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    syncVideoUI();
  }

  function syncVideoUI() {
    const sc = SCENARIOS[s6.scenario];
    const video = document.getElementById('sec6DiagVideo');
    if (!sc || !video) return;
    const dur = (Number.isFinite(video.duration) && video.duration > 0) ? video.duration : sc.duration;
    const cur = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    const frac = clamp01(dur > 0 ? cur / dur : 0);

    const scrub = document.getElementById('sec6DiagScrub');
    const phEl = document.getElementById('sec6DiagPhaseLbl');
    const pctEl = document.getElementById('sec6DiagPctLbl');
    if (scrub && !s6.scrubbing) scrub.value = String(Math.round(frac * 1000));
    if (phEl) phEl.textContent = `${cur.toFixed(1)}s / ${dur.toFixed(1)}s`;
    if (pctEl) pctEl.textContent = `${Math.round(frac * 100)}%`;

    let activeIdx = 0;
    for (let i = 0; i < sc.events.length; i++) {
      if (cur >= sc.events[i].t - 0.12) activeIdx = i;
    }
    if (activeIdx !== s6.lastActiveEventIdx) {
      s6.lastActiveEventIdx = activeIdx;
      const ev = sc.events[activeIdx];
      const evHud = document.getElementById('sec6VhudEvent');
      if (evHud && ev) {
        evHud.textContent = `${ev.t.toFixed(1)}s · ${scenarioEventLabel(s6.scenario, activeIdx)}`;
        evHud.classList.toggle('is-alert', Boolean(ev.alert) && s6.lens !== 'binary');
      }
      document.querySelectorAll('#sec6EventRail .s6-ev-btn').forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === activeIdx);
      });
    }
  }

  /* ==========================================================================
     MODULE 2: 39-BENCHMARK CONSTELLATION / HEATMAP + 11-METRIC SPECTRUM + TABLE
     ========================================================================== */

  function benchMetricCount(b) {
    let c = 0;
    for (const m of METRIC_DEFS) if (b.metrics?.[m.key] === 'full') c++;
    return c;
  }

  function matchesBenchFilters(b, includeMetric = true, includePickedOnly = true) {
    if (s6.embFilter !== 'ALL' && b.embodiment !== s6.embFilter) return false;
    if (s6.settingFilter !== 'ALL' && b.setting !== s6.settingFilter) return false;
    if (includePickedOnly && s6.pickedOnly && s6.pickedBenchNames.size > 0 && !s6.pickedBenchNames.has(b.name)) return false;
    if (includeMetric && s6.selectedMetrics.size > 0) {
      const wantCovered = s6.metricMode === 'covered';
      const keys = Array.from(s6.selectedMetrics);
      const check = k => wantCovered ? (b.metrics?.[k] === 'full') : (b.metrics?.[k] !== 'full');
      const pass = s6.metricLogic === 'all' ? keys.every(check) : keys.some(check);
      if (!pass) return false;
    }
    if (s6.searchQuery) {
      const q = s6.searchQuery.toLowerCase();
      const p = s6.papersById[b.citeId] || {};
      const hay = `${b.name} ${b.embodiment} ${b.year} ${b.setting} ${p.title || ''} ${p.summaryEn || ''} ${p.summaryZh || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderMetricSpectrum() {
    const el = document.getElementById('sec6MetricSpectrum');
    if (!el || !s6.benchmarks.length) return;
    const zh = isZh();
    const pool = s6.benchmarks.filter(b => matchesBenchFilters(b, false, true));
    const denom = Math.max(pool.length, 1);

    const infoEl = document.getElementById('sec6MetricBarInfo');
    const clearBtn = document.getElementById('sec6ClearMetricsBtn');
    const mCov = document.getElementById('sec6ModeCovered');
    const mMis = document.getElementById('sec6ModeMissing');
    const lAll = document.getElementById('sec6LogicAll');
    const lAny = document.getElementById('sec6LogicAny');
    if (mCov) { mCov.textContent = zh ? '已覆盖 ✓' : 'Covered ✓'; mCov.classList.toggle('active', s6.metricMode === 'covered'); mCov.setAttribute('aria-pressed', String(s6.metricMode === 'covered')); }
    if (mMis) { mMis.textContent = zh ? '缺失 ✗' : 'Missing ✗'; mMis.classList.toggle('active', s6.metricMode === 'missing'); mMis.setAttribute('aria-pressed', String(s6.metricMode === 'missing')); }
    if (lAll) { lAll.textContent = 'AND'; lAll.classList.toggle('active', s6.metricLogic === 'all'); lAll.setAttribute('aria-pressed', String(s6.metricLogic === 'all')); }
    if (lAny) { lAny.textContent = 'OR'; lAny.classList.toggle('active', s6.metricLogic === 'any'); lAny.setAttribute('aria-pressed', String(s6.metricLogic === 'any')); }
    if (clearBtn) {
      clearBtn.style.display = s6.selectedMetrics.size > 0 ? 'inline-flex' : 'none';
      clearBtn.textContent = zh ? `重置 (${s6.selectedMetrics.size})` : `Reset (${s6.selectedMetrics.size})`;
    }
    if (infoEl) {
      const matched = s6.benchmarks.filter(b => matchesBenchFilters(b, true, true)).length;
      infoEl.innerHTML = s6.selectedMetrics.size > 0
        ? (zh
          ? `<strong>${s6.selectedMetrics.size}</strong> 项指标 → <strong>${matched}/${s6.benchmarks.length}</strong> 个基准`
          : `<strong>${s6.selectedMetrics.size}</strong> metric(s) → <strong>${matched}/${s6.benchmarks.length}</strong> suites`)
        : (zh ? `11 项细分指标 · <strong>${matched}/${s6.benchmarks.length}</strong>` : `11 Metrics · <strong>${matched}/${s6.benchmarks.length}</strong>`);
    }

    const groups = ['comp', 'eff', 'safe', 'acc', 'adapt'];
    const R = 24, C = 2 * Math.PI * R;
    const anyMetricSel = s6.selectedMetrics.size > 0;
    el.innerHTML = groups.map(g => {
      const defs = METRIC_DEFS.filter(m => m.group === g);
      const glbl = GROUP_LABELS[g][zh ? 1 : 0];
      const gCnt = pool.filter(b => defs.some(m => b.metrics?.[m.key] === 'full')).length;
      const gAllSel = defs.every(m => s6.selectedMetrics.has(m.key));
      return `
        <div class="s6-ms-group" data-group="${g}">
          <button type="button" class="s6-ms-ghead-btn${gAllSel ? ' is-active' : ''}" data-gkey="${g}" aria-pressed="${gAllSel}">
            <span>${escHtml(glbl)}</span>
            <span>${gCnt}/${pool.length}</span>
          </button>
          <div class="s6-ms-rings">
            ${defs.map(m => {
              const cnt = pool.filter(b => b.metrics?.[m.key] === 'full').length;
              const miss = pool.length - cnt;
              const showCnt = s6.metricMode === 'covered' ? cnt : miss;
              const pct = Math.round((showCnt / denom) * 100);
              const dashOff = (C * (1 - pct / 100)).toFixed(2);
              const active = s6.selectedMetrics.has(m.key);
              const dim = anyMetricSel && !active;
              return `
                <button type="button" class="s6-ms-ring-btn${active ? ' is-active' : ''}${dim ? ' is-dim' : ''}"
                  data-mkey="${m.key}" aria-pressed="${active}" style="--mc:${m.color};--mc-ink:${mInk(m.key)}"
                  title="${escHtml(`${zh ? m.zh : m.en}: ${showCnt}/${pool.length} (${pct}%)`)}">
                  <span class="s6-ring-svg-wrap" aria-hidden="true">
                    <svg class="s6-ring-svg" viewBox="0 0 60 60">
                      <circle class="s6-ring-bg" cx="30" cy="30" r="${R}"/>
                      <circle class="s6-ring-track" cx="30" cy="30" r="${R}"/>
                      <circle class="s6-ring-arc" cx="30" cy="30" r="${R}" stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${dashOff}"/>
                    </svg>
                    <span class="s6-ring-center">
                      <span class="s6-ring-pct">${pct}%</span>
                      <span class="s6-ring-frac">${showCnt}/${pool.length}</span>
                    </span>
                  </span>
                  <span class="s6-ring-name">${escHtml(zh ? m.zh : m.en)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    el.querySelectorAll('.s6-ms-ghead-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const g = btn.dataset.gkey;
        const defs = METRIC_DEFS.filter(m => m.group === g);
        const allOn = defs.every(m => s6.selectedMetrics.has(m.key));
        if (allOn) defs.forEach(m => s6.selectedMetrics.delete(m.key));
        else {
          defs.forEach(m => s6.selectedMetrics.add(m.key));
          s6.expandedGroups.add(g);
        }
        syncStaticLabels();
        refreshAtlasAndTable();
      });
    });

    el.querySelectorAll('.s6-ms-ring-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.mkey;
        if (s6.selectedMetrics.has(key)) s6.selectedMetrics.delete(key);
        else {
          s6.selectedMetrics.add(key);
          const md = METRIC_DEFS.find(m => m.key === key);
          if (md) s6.expandedGroups.add(md.group);
        }
        syncStaticLabels();
        refreshAtlasAndTable();
      });
    });
  }

  function renderBenchPicker() {
    const grid = document.getElementById('sec6BenchPicker');
    if (!grid || !s6.benchmarks.length) return;
    const zh = isZh();
    const titleEl = document.getElementById('sec6PickerTitle');
    const pickMatchedBtn = document.getElementById('sec6PickAllMatched');
    const pickedOnlyBtn = document.getElementById('sec6TogglePickedOnly');
    const clearPickedBtn = document.getElementById('sec6ClearPicked');
    const nPicked = s6.pickedBenchNames.size;

    if (titleEl) {
      const nTot = s6.benchmarks.length;
      titleEl.innerHTML = `${zh ? `全部 ${nTot} 个基准` : `All ${nTot} Benchmarks`}${nPicked > 0 ? `<span class="s6-picker-badge">${nPicked}/${nTot}</span>` : ''}`;
    }
    if (pickMatchedBtn) pickMatchedBtn.textContent = zh ? '全选当前筛选' : 'Select Matched';
    if (pickedOnlyBtn) {
      pickedOnlyBtn.style.display = nPicked > 0 ? 'inline-flex' : 'none';
      pickedOnlyBtn.classList.toggle('active', s6.pickedOnly);
      pickedOnlyBtn.setAttribute('aria-pressed', String(s6.pickedOnly));
      pickedOnlyBtn.textContent = s6.pickedOnly
        ? (zh ? `✓ 仅看已选 (${nPicked})` : `✓ Selected (${nPicked})`)
        : (zh ? `仅看已选 (${nPicked})` : `Selected Only (${nPicked})`);
    }
    if (clearPickedBtn) {
      clearPickedBtn.style.display = nPicked > 0 ? 'inline-flex' : 'none';
      clearPickedBtn.textContent = zh ? `清空 (${nPicked})` : `Clear (${nPicked})`;
    }

    const embs = ['Wheeled', 'Bipedal', 'Quadrupedal', 'Mixed'];
    grid.innerHTML = embs.map(emb => {
      const meta = EMB_META[emb];
      const items = s6.benchmarks.map((b, i) => ({ b, i })).filter(x => x.b.embodiment === emb);
      return `
        <div class="s6-picker-group">
          <div class="s6-picker-glabel" style="--gc:${meta.color};--gc-ink:${eInk(emb)}">${escHtml(zh ? meta.zh : meta.en)} (${items.length})</div>
          <div class="s6-picker-chips">
            ${items.map(({ b, i }) => {
              const sel = s6.pickedBenchNames.has(b.name);
              const match = matchesBenchFilters(b, true, false);
              const cov = benchMetricCount(b);
              return `
                <button type="button" class="s6-pick-chip${sel ? ' is-selected' : ''}${!match && !sel ? ' is-dim' : ''}"
                  data-bname="${escHtml(b.name)}" data-bidx="${i}" aria-pressed="${sel}" style="--gc:${meta.color};--gc-ink:${eInk(emb)}"
                  title="${escHtml(`${b.name} (${b.year}, ${b.setting}) · ${cov}/11`)}">
                  <span class="s6-emb-dot" style="background:${meta.color};margin-right:0;"></span>
                  <span>${escHtml(b.name)}</span>
                  <small>${cov}/11</small>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.s6-pick-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const nm = btn.dataset.bname;
        const idx = Number(btn.dataset.bidx);
        if (s6.pickedBenchNames.has(nm)) s6.pickedBenchNames.delete(nm);
        else s6.pickedBenchNames.add(nm);
        if (s6.pickedBenchNames.size === 0) s6.pickedOnly = false;
        s6.spotlightIdx = idx;
        refreshAtlasAndTable();
      });
      btn.addEventListener('mouseenter', () => {
        const idx = Number(btn.dataset.bidx);
        if (idx >= 0 && idx !== s6.spotlightIdx) {
          s6.spotlightIdx = idx;
          renderAtlasSpotlight();
          paintAtlasCanvas();
        }
      });
    });
  }

  function computeAtlasTargets(W, H) {
    const padL = 74, padR = 28, padT = 26, padB = 42;
    const plotW = Math.max(140, W - padL - padR);
    const plotH = Math.max(140, H - padT - padB);

    const buckets = new Map();
    const list = s6.benchmarks.map((b, i) => {
      const ds = benchDateStr(b);
      const cov = benchMetricCount(b);
      // Only separate points that share the EXACT same calendar day & same metric count
      const bk = `${ds}:${cov}`;
      if (!buckets.has(bk)) buckets.set(bk, []);
      buckets.get(bk).push(i);
      return { i, ds, cov, bk };
    });

    const targets = new Array(s6.benchmarks.length);
    for (const item of list) {
      const b = s6.benchmarks[item.i];
      const grp = buckets.get(item.bk);
      const pos = grp.indexOf(item.i);
      const n = grp.length;
      const baseX = padL + timeToXFrac(item.ds) * plotW;
      const yNorm = clamp01(item.cov / 8.0);
      const baseY = padT + (1.0 - yNorm) * plotH;

      let dx = 0;
      if (n > 1) {
        // Keep exact Y = exact cov/11 gridline; tiny horizontal separation only for same-day & same-cov pairs
        dx = (pos - (n - 1) / 2) * 7.0;
      }
      const r = benchBubbleRadius(b);
      targets[item.i] = { x: baseX + dx, y: baseY, r };
    }
    return targets;
  }

  function getMatrixGeometry(W, H) {
    const padL = Math.min(138, Math.max(96, W * 0.17));
    const padR = 44;
    const padT = 32;
    const padB = 28;
    const nRows = Math.max(1, s6.benchmarks.length);
    const nCols = METRIC_DEFS.length;
    const cellW = Math.max(14, (W - padL - padR) / nCols);
    const cellH = Math.max(10, (H - padT - padB) / nRows);
    return { padL, padR, padT, padB, nRows, nCols, cellW, cellH };
  }

  function paintMatrixCanvas(ctx, W, H) {
    const dark = isDark();
    const zh = isZh();
    const bg = dark ? '#172131' : '#FAFBFD';
    const muted = dark ? '#90A0B8' : '#59677B';
    const ink = dark ? '#E8EEF8' : '#17233C';
    const emptyFill = dark ? 'rgba(148,163,184,0.10)' : 'rgba(23,35,60,0.055)';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const g = getMatrixGeometry(W, H);

    METRIC_DEFS.forEach((m, ci) => {
      const cx = g.padL + ci * g.cellW + g.cellW / 2;
      const isColHot = ci === s6.matrixHoverMetricIdx || s6.selectedMetrics.has(m.key);
      if (isColHot) {
        ctx.fillStyle = dark ? 'rgba(157,178,255,0.09)' : 'rgba(66,99,235,0.06)';
        ctx.fillRect(g.padL + ci * g.cellW, g.padT - 18, g.cellW, H - g.padT + 10);
      }
      ctx.font = isColHot ? '700 10px "Mona Sans", "PingFang SC", sans-serif' : '600 9.4px "Mona Sans", "PingFang SC", sans-serif';
      ctx.fillStyle = isColHot ? inkHex(mInk(m.key), m.color) : muted;
      ctx.textAlign = 'center';
      const lbl = zh ? m.zh : m.en.replace('Compute ', '').replace(' Acc.', '').replace('Generalization', 'Gen.').replace('Robustness', 'Robust.');
      ctx.fillText(lbl, cx, g.padT - 8);
    });

    s6.benchmarks.forEach((b, ri) => {
      const y = g.padT + ri * g.cellH;
      const active = matchesBenchFilters(b, true);
      const isRowHot = ri === s6.hoveredBenchIdx || ri === s6.spotlightIdx || s6.pickedBenchNames.has(b.name);
      const meta = EMB_META[b.embodiment] || { color: '#64748b' };

      if (isRowHot) {
        ctx.fillStyle = dark ? 'rgba(157,178,255,0.12)' : 'rgba(66,99,235,0.07)';
        ctx.fillRect(4, y, W - 8, g.cellH);
      }

      ctx.save();
      ctx.globalAlpha = active ? 1 : 0.25;
      ctx.fillStyle = meta.color;
      ctx.beginPath();
      ctx.arc(10, y + g.cellH / 2, 2.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = isRowHot ? '700 10px "Mona Sans", sans-serif' : '500 9.6px "Mona Sans", sans-serif';
      ctx.fillStyle = isRowHot ? ink : muted;
      ctx.textAlign = 'left';
      const maxChars = W < 620 ? 13 : 18;
      const label = b.name.length > maxChars ? `${b.name.slice(0, maxChars - 1)}…` : b.name;
      ctx.fillText(label, 17, y + g.cellH * 0.74);

      let rowScore = 0;
      METRIC_DEFS.forEach((m, ci) => {
        const on = b.metrics?.[m.key] === 'full';
        if (on) rowScore++;
        const x = g.padL + ci * g.cellW + 2;
        const w = Math.max(6, g.cellW - 4);
        const h = Math.max(6, g.cellH - 2.6);
        const isHotCell = isRowHot && ci === s6.matrixHoverMetricIdx;
        ctx.fillStyle = on ? m.color : emptyFill;
        ctx.globalAlpha = active ? (on ? (isHotCell ? 1 : 0.88) : 0.85) : (on ? 0.22 : 0.15);
        ctx.beginPath();
        ctx.roundRect(x, y + 1.3, w, h, 2.5);
        ctx.fill();
        if (isHotCell) {
          ctx.strokeStyle = ink;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      });

      ctx.globalAlpha = active ? 0.9 : 0.25;
      ctx.font = '600 9.6px "Geist Mono", monospace';
      ctx.fillStyle = rowScore >= 6 ? (dark ? '#74DBB5' : '#136B4F') : muted;
      ctx.textAlign = 'right';
      ctx.fillText(`${rowScore}/11`, W - 8, y + g.cellH * 0.74);
      ctx.restore();
    });

    const footY = g.padT + g.nRows * g.cellH + 4;
    ctx.strokeStyle = dark ? 'rgba(148,163,184,0.28)' : 'rgba(23,35,60,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(8, footY);
    ctx.lineTo(W - 8, footY);
    ctx.stroke();

    ctx.font = '700 9.8px "Geist Mono", monospace';
    ctx.fillStyle = ink;
    ctx.textAlign = 'left';
    ctx.fillText(zh ? `合计 (/${s6.benchmarks.length})` : `Total (/${s6.benchmarks.length})`, 10, footY + 15);

    METRIC_DEFS.forEach((m, ci) => {
      const cnt = s6.benchmarks.filter(b => b.metrics?.[m.key] === 'full').length;
      const cx = g.padL + ci * g.cellW + g.cellW / 2;
      ctx.fillStyle = m.alert ? inkHex(mInk(m.key), m.color) : ink;
      ctx.textAlign = 'center';
      ctx.fillText(String(cnt), cx, footY + 15);
    });
  }

  function paintAtlasCanvas() {
    const canvas = document.getElementById('sec6AtlasCanvas');
    if (!canvas || !s6.benchmarks.length) return;
    const wrap = document.getElementById('sec6AtlasWrap');
    if (wrap) wrap.classList.toggle('is-matrix', s6.atlasMode === 'matrix');
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = Math.round(rect.width);
    const H = Math.round(rect.height);
    if (canvas.width !== W * dpr || canvas.height !== H * dpr) {
      canvas.width = W * dpr;
      canvas.height = H * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (s6.atlasMode === 'matrix') {
      paintMatrixCanvas(ctx, W, H);
      return;
    }

    const targets = computeAtlasTargets(W, H);
    if (s6.atlasNodes.length !== targets.length) {
      s6.atlasNodes = targets.map(t => ({ ...t }));
    } else {
      const k = reducedMotion() ? 1 : 0.16;
      for (let i = 0; i < targets.length; i++) {
        s6.atlasNodes[i].x = lerp(s6.atlasNodes[i].x, targets[i].x, k);
        s6.atlasNodes[i].y = lerp(s6.atlasNodes[i].y, targets[i].y, k);
        s6.atlasNodes[i].r = lerp(s6.atlasNodes[i].r, targets[i].r, k);
      }
    }

    const dark = isDark();
    const zh = isZh();
    const bg = dark ? '#172131' : '#FAFBFD';
    const lineCol = dark ? 'rgba(148,163,184,0.14)' : 'rgba(23,35,60,0.08)';
    const axisCol = dark ? 'rgba(148,163,184,0.30)' : 'rgba(23,35,60,0.18)';
    const muted = dark ? '#90A0B8' : '#59677B';
    const ink = dark ? '#E8EEF8' : '#17233C';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const padL = 74, padR = 28, padT = 26, padB = 42;
    const plotW = Math.max(140, W - padL - padR);
    const plotH = Math.max(140, H - padT - padB);

    // Subtle highlight bands for 2026 surge (months) & Q4 2026 weekly zoom
    const x2026 = padL + timeToXFrac('2026-01-01') * plotW;
    const x26Q4 = padL + timeToXFrac('2026-10-01') * plotW;
    ctx.fillStyle = dark ? 'rgba(157,178,255,0.032)' : 'rgba(66,99,235,0.022)';
    ctx.fillRect(x2026, padT, x26Q4 - x2026, plotH);
    ctx.fillStyle = dark ? 'rgba(157,178,255,0.062)' : 'rgba(66,99,235,0.044)';
    ctx.fillRect(x26Q4, padT, W - padR - x26Q4 + 4, plotH);

    // Fine weekly hairline gridlines + mid-month day markers inside 2026.10 – 2026.12
    const daySubTicks = [
      { d: '2026-10-08', lbl: '' },
      { d: '2026-10-15', lbl: '10.15' },
      { d: '2026-10-22', lbl: '' },
      { d: '2026-11-08', lbl: '' },
      { d: '2026-11-15', lbl: '11.15' },
      { d: '2026-11-22', lbl: '' },
      { d: '2026-12-08', lbl: '12.08' },
    ];
    daySubTicks.forEach(dt => {
      const x = padL + timeToXFrac(dt.d) * plotW;
      ctx.strokeStyle = dark ? 'rgba(157,178,255,0.10)' : 'rgba(66,99,235,0.08)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      if (W >= 620 && dt.lbl) {
        ctx.font = '500 8.8px "Geist Mono", monospace';
        ctx.fillStyle = dark ? 'rgba(157,178,255,0.68)' : 'rgba(41,76,200,0.62)';
        ctx.textAlign = 'center';
        ctx.fillText(dt.lbl, x, padT + plotH + 15);
      }
    });

    // Progressive major X-axis ticks: Years -> Months -> Exact Calendar Dates (26.10.01, 26.11.01, 26.12.01)
    const xTicks = [
      { d: '2021-01-01', lbl: '2021' },
      { d: '2023-01-01', lbl: '2023' },
      { d: '2024-01-01', lbl: '2024' },
      { d: '2025-01-01', lbl: '2025' },
      { d: '2026-01-01', lbl: '26.01', hi: true },
      { d: '2026-04-01', lbl: '26.04', hi: true },
      { d: '2026-07-01', lbl: '26.07', hi: true },
      { d: '2026-10-01', lbl: '26.10.01', hi: true, fine: true },
      { d: '2026-11-01', lbl: '26.11.01', hi: true, fine: true },
      { d: '2026-12-01', lbl: '26.12.01', hi: true, fine: true },
    ];
    // R16 #3: narrow canvases (< 520 px) keep five evenly spread ticks so labels never collide
    const narrowTicks = W < 520;
    const tickSet = narrowTicks
      ? xTicks.filter(tk => ['2021', '2024', '26.01', '26.07', '26.12.01'].includes(tk.lbl))
        .map(tk => (tk.lbl === '26.12.01' ? { ...tk, lbl: '26.12' } : tk))
      : xTicks;
    tickSet.forEach(tk => {
      const x = padL + timeToXFrac(tk.d) * plotW;
      ctx.strokeStyle = tk.fine ? (dark ? 'rgba(157,178,255,0.24)' : 'rgba(66,99,235,0.20)') : lineCol;
      ctx.lineWidth = tk.fine ? 1.1 : 1;
      ctx.setLineDash(tk.fine ? [4, 3] : [3, 4]);
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = tk.fine ? '700 10.4px "Geist Mono", monospace' : (tk.hi ? '600 10px "Geist Mono", monospace' : '500 10px "Geist Mono", monospace');
      ctx.fillStyle = tk.hi ? (dark ? '#9DB2FF' : '#294CC8') : muted;
      ctx.textAlign = narrowTicks && x + 18 > W ? 'right' : 'center';
      ctx.fillText(tk.lbl, x, padT + plotH + 16);
    });

    // Y-axis horizontal grid lines: Metric Coverage (0..8 out of 11)
    [1, 2, 3, 4, 5, 6, 7].forEach(v => {
      const y = padT + (1.0 - v / 8.0) * plotH;
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(W - padR, y);
      ctx.stroke();

      ctx.font = '500 10.4px "Geist Mono", monospace';
      ctx.fillStyle = muted;
      ctx.textAlign = 'right';
      ctx.fillText(`${v}/11`, padL - 10, y + 3.5);
    });

    // Crisp L-shaped plot frame axes with directional arrowheads (Y ↑, X →)
    const yTop = padT - 10;
    const xEnd = W - padR + 10;
    const yBot = padT + plotH;
    const arrowAxisCol = dark ? 'rgba(186,200,224,0.62)' : 'rgba(23,35,60,0.44)';
    ctx.strokeStyle = arrowAxisCol;
    ctx.fillStyle = arrowAxisCol;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, yTop + 4);
    ctx.lineTo(padL, yBot);
    ctx.lineTo(xEnd - 4, yBot);
    ctx.stroke();

    // Upward arrowhead on Y-axis
    ctx.beginPath();
    ctx.moveTo(padL, yTop - 3);
    ctx.lineTo(padL - 4.5, yTop + 6);
    ctx.lineTo(padL + 4.5, yTop + 6);
    ctx.closePath();
    ctx.fill();

    // Rightward arrowhead on X-axis
    ctx.beginPath();
    ctx.moveTo(xEnd + 3, yBot);
    ctx.lineTo(xEnd - 6, yBot - 4.5);
    ctx.lineTo(xEnd - 6, yBot + 4.5);
    ctx.closePath();
    ctx.fill();

    // Axis titles (Y: Metric Coverage, X: Release Date YYYY.MM)
    ctx.save();
    ctx.translate(16, padT + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = '600 10.6px "Mona Sans", "PingFang SC", sans-serif';
    ctx.fillStyle = muted;
    ctx.textAlign = 'center';
    ctx.fillText(zh ? '指标覆盖数（/11 项）' : 'Metrics Covered (/11)', 0, 0);
    ctx.restore();

    ctx.font = '600 10.4px "Mona Sans", "PingFang SC", sans-serif';
    ctx.fillStyle = muted;
    ctx.textAlign = 'center';
    ctx.fillText(zh ? '发布日期（按年 → 月 → 具体日渐进展开）' : 'Release Date (Exact Calendar Day · Progressive Scale)', padL + plotW / 2, H - 6);

    const matchedIdx = [];
    s6.benchmarks.forEach((b, i) => { if (matchesBenchFilters(b, true)) matchedIdx.push(i); });

    const pulse = reducedMotion() ? 0 : (Math.sin(s6.scanPhase * 3.2) * 0.5 + 0.5);
    const hasPicked = s6.pickedBenchNames.size > 0;
    const hasFilter = s6.selectedMetrics.size > 0 || s6.embFilter !== 'ALL' || s6.settingFilter !== 'ALL' || Boolean(s6.searchQuery);
    const hasHover = s6.hoveredBenchIdx >= 0;

    // Draw largest bubbles FIRST and smallest bubbles LAST (plus hovered/picked on very top)
    const drawOrder = s6.benchmarks.map((_, i) => i).sort((ia, ib) => {
      const pa = (ia === s6.hoveredBenchIdx ? 2 : 0) + (s6.pickedBenchNames.has(s6.benchmarks[ia].name) ? 1 : 0);
      const pb = (ib === s6.hoveredBenchIdx ? 2 : 0) + (s6.pickedBenchNames.has(s6.benchmarks[ib].name) ? 1 : 0);
      if (pa !== pb) return pa - pb;
      return (s6.atlasNodes[ib]?.r || 0) - (s6.atlasNodes[ia]?.r || 0);
    });

    const placedLabels = []; // R16 #3: drop ambient standout labels that would overlap another label
    drawOrder.forEach(i => {
      const b = s6.benchmarks[i];
      const node = s6.atlasNodes[i];
      const active = matchesBenchFilters(b, true);
      const picked = s6.pickedBenchNames.has(b.name);
      const hovered = i === s6.hoveredBenchIdx;
      const meta = EMB_META[b.embodiment] || { color: '#64748b', rgb: '100,116,139' };
      const noTaskCount = parseTaskCount(b.tasks) == null;

      // Publication-grade translucent bubble alpha:
      // Default: fill 0.50 + crisp 0.90 stroke (overlapping bubbles stay clearly visible!)
      // Selected / Filtered: foreground fill 0.84, background dimmed to 0.09!
      let fillAlpha = 0.50;
      let strokeAlpha = 0.90;
      let layerAlpha = 1.0;
      if (hasPicked) {
        if (picked || hovered) { fillAlpha = 0.86; strokeAlpha = 1.0; }
        else { layerAlpha = 0.10; fillAlpha = 0.45; strokeAlpha = 0.55; }
      } else if (hasFilter) {
        if (active || hovered) { fillAlpha = 0.82; strokeAlpha = 1.0; }
        else { layerAlpha = 0.10; fillAlpha = 0.45; strokeAlpha = 0.55; }
      } else if (hasHover) {
        if (hovered) { fillAlpha = 0.90; strokeAlpha = 1.0; }
        else { layerAlpha = 0.25; }
      }

      const rad = hovered ? node.r + 1.8 : node.r;
      ctx.save();
      ctx.globalAlpha = layerAlpha;

      // Animated emphasis halo for picked / hovered / metric-matched bubbles
      if ((hovered || picked || (active && s6.selectedMetrics.size > 0)) && !reducedMotion()) {
        ctx.strokeStyle = picked ? '#d97706' : meta.color;
        ctx.globalAlpha = layerAlpha * (hovered || picked ? 0.72 : 0.22 + pulse * 0.18);
        ctx.lineWidth = hovered || picked ? 2.1 : 1.2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, rad + (hovered || picked ? 5.0 : 2.5 + pulse * 2.8), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = layerAlpha;
      }

      // Crisp white separation rim (matches academic overlapping bubble plots)
      ctx.strokeStyle = dark ? 'rgba(23,33,49,0.92)' : 'rgba(255,255,255,0.92)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(node.x, node.y, rad + 0.5, 0, Math.PI * 2);
      ctx.stroke();

      // Translucent colored bubble fill
      ctx.fillStyle = `rgba(${meta.rgb}, ${fillAlpha})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, rad, 0, Math.PI * 2);
      ctx.fill();

      // Crisp high-opacity colored border for the bubble itself (dashed when task count is unreported "—")
      ctx.strokeStyle = `rgba(${meta.rgb}, ${strokeAlpha})`;
      ctx.lineWidth = 1.4;
      if (noTaskCount) ctx.setLineDash([2.5, 2]);
      ctx.beginPath();
      ctx.arc(node.x, node.y, rad, 0, Math.PI * 2);
      ctx.stroke();
      if (noTaskCount) ctx.setLineDash([]);

      // Distinct outer ring encoding evaluation setting:
      //   S   (Sim only)   -> no outer ring
      //   S+R (Sim + Real) -> outer ring in embodiment color
      //   R   (Real only)  -> bold coral-red outer ring
      if (b.setting === 'S+R' || b.setting === 'R') {
        ctx.strokeStyle = b.setting === 'R' ? '#e11d48' : `rgba(${meta.rgb}, ${strokeAlpha})`;
        ctx.lineWidth = b.setting === 'R' ? 2.0 : 1.3;
        ctx.beginPath();
        ctx.arc(node.x, node.y, rad + 3.2, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Label standout / hovered / picked / narrow-filter nodes
      const standout = !hasFilter && !hasPicked && !hasHover && (b.name === 'BEHAVIOR-1K' || b.name === 'Habitat 2.0' || b.name === 'PAMM' || b.name === 'RoboCasa365' || b.name === 'LocoManiLab');
      if (hovered || picked || standout || (active && hasFilter && matchedIdx.length <= 8)) {
        ctx.globalAlpha = 1.0;
        ctx.font = hovered ? '700 11px "Mona Sans", sans-serif' : '600 9.6px "Mona Sans", sans-serif';
        const tw = ctx.measureText(b.name).width;
        let lx = node.x;
        let ly = node.y - rad - 5;
        const box = (cx, cy) => ({ l: cx - tw / 2 - 2, r: cx + tw / 2 + 2, t: cy - 10, b: cy + 2 });
        const hits = bx => placedLabels.some(p => bx.l < p.r && bx.r > p.l && bx.t < p.b && bx.b > p.t);
        let bx = box(lx, ly);
        let draw = true;
        if (standout && !hovered && !picked && hits(bx)) {
          ly = node.y + rad + 13; // try below the bubble
          bx = box(lx, ly);
          if (hits(bx) || ly > padT + plotH - 2) draw = false;
        }
        if (draw) {
          // keep labels inside the canvas on narrow screens
          if (bx.l < 2) lx += 2 - bx.l;
          if (bx.r > W - 2) lx -= bx.r - (W - 2);
          placedLabels.push(box(lx, ly));
          ctx.fillStyle = ink;
          ctx.textAlign = 'center';
          ctx.fillText(b.name, lx, ly);
        }
      }

      ctx.restore();
    });
  }

  function updateAtlasTooltip(clientX, clientY) {
    const tip = document.getElementById('sec6AtlasTip');
    const wrap = document.getElementById('sec6AtlasWrap');
    if (!tip || !wrap) return;
    if (s6.hoveredBenchIdx < 0) {
      tip.classList.remove('is-show');
      return;
    }
    const b = s6.benchmarks[s6.hoveredBenchIdx];
    const zh = isZh();
    const cov = benchMetricCount(b);
    const meta = EMB_META[b.embodiment] || { color: '#64748b', en: b.embodiment, zh: b.embodiment };
    const badges = METRIC_DEFS.filter(m => b.metrics?.[m.key] === 'full')
      .map(m => `<span class="s6-tip-chip" style="--mc:${m.color};--mc-ink:${mInk(m.key)}">${escHtml(zh ? m.zh : m.en)}</span>`).join('');
    tip.innerHTML = `
      <div class="s6-tip-head">
        <strong>${escHtml(b.name)}</strong>
        <span class="s6-tip-yr">${escHtml(benchYearMonth(b))} · ${escHtml(b.setting)}</span>
      </div>
      <div class="s6-tip-meta">
        <span style="color:${eInk(b.embodiment)};font-weight:600">${escHtml(zh ? meta.zh : meta.en)}</span>
        <span>${zh ? '任务' : 'Tasks'}: ${escHtml(b.tasks)}</span>
        <span>${cov}/11</span>
      </div>
      <div class="s6-tip-chips">${badges}</div>
    `;
    const wr = wrap.getBoundingClientRect();
    let x = clientX - wr.left + 14;
    let y = clientY - wr.top - 12;
    if (x + 255 > wr.width) x = Math.max(8, clientX - wr.left - 262);
    if (y + 130 > wr.height) y = Math.max(8, wr.height - 138);
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
    tip.classList.add('is-show');
  }

  function renderEnhancedBenchmarksTable() {
    const tbody = document.getElementById('benchmarksTbody');
    if (!tbody || !s6.benchmarks.length) return;
    const zh = isZh();

    document.querySelectorAll('#sec6SettingPills .sel-btn').forEach(btn => {
      const a = btn.dataset.setting === s6.settingFilter;
      btn.classList.toggle('active', a);
      btn.setAttribute('aria-pressed', String(a));
    });

    const activeChip = document.getElementById('sec6ActiveMetricChip');
    if (activeChip) {
      if (s6.selectedMetrics.size > 0) {
        const names = Array.from(s6.selectedMetrics).map(k => {
          const md = METRIC_DEFS.find(m => m.key === k);
          return md ? (zh ? md.shortZh : md.shortEn) : k;
        });
        activeChip.style.display = 'inline-flex';
        activeChip.innerHTML = `${s6.metricMode === 'covered' ? '✓' : '✗'} <strong>${escHtml(names.join(s6.metricLogic === 'all' ? ' + ' : ' | '))}</strong> <button type="button" id="sec6ClearMetricBtn" aria-label="Clear">×</button>`;
        document.getElementById('sec6ClearMetricBtn')?.addEventListener('click', () => {
          s6.selectedMetrics.clear();
          refreshAtlasAndTable();
        });
      } else {
        activeChip.style.display = 'none';
      }
    }

    const embs = ['ALL', ...Array.from(new Set(s6.benchmarks.map(b => b.embodiment)))];
    const embWrap = document.getElementById('benchEmbPills');
    if (embWrap) {
      const nTot = s6.benchmarks.length;
      embWrap.innerHTML = embs.map(e => {
        const lbl = e === 'ALL' ? (zh ? `全部本体 (${nTot})` : `All (${nTot})`) : (zh ? (EMB_META[e]?.zh || e) : (EMB_META[e]?.en || e));
        return `<button type="button" class="sel-btn ${s6.embFilter === e ? 'active' : ''}" aria-pressed="${s6.embFilter === e}" data-be="${escHtml(e)}">${escHtml(lbl)}</button>`;
      }).join('');
      embWrap.querySelectorAll('.sel-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          s6.embFilter = btn.dataset.be;
          refreshAtlasAndTable();
        });
      });
    }

    let rows = s6.benchmarks.filter(b => matchesBenchFilters(b, true, true));
    if (s6.sortBy === 'year_desc') {
      rows = [...rows].sort((a, b) => benchDateStr(b).localeCompare(benchDateStr(a)) || benchMetricCount(b) - benchMetricCount(a));
    } else if (s6.sortBy === 'year_asc') {
      rows = [...rows].sort((a, b) => benchDateStr(a).localeCompare(benchDateStr(b)) || benchMetricCount(b) - benchMetricCount(a));
    } else if (s6.sortBy === 'coverage') {
      rows = [...rows].sort((a, b) => benchMetricCount(b) - benchMetricCount(a) || benchDateStr(b).localeCompare(benchDateStr(a)));
    } else if (s6.sortBy === 'tasks_desc') {
      // R17 #17: tasks ↓, ties → newest first, then most metrics; unreported ('—') last.
      rows = [...rows].sort((a, b) => {
        const ta = taskSortKey(a.tasks), tb = taskSortKey(b.tasks);
        if (ta == null || tb == null) {
          if (ta != null) return -1;
          if (tb != null) return 1;
        } else if (tb !== ta) return tb - ta;
        return benchDateStr(b).localeCompare(benchDateStr(a)) || benchMetricCount(b) - benchMetricCount(a);
      });
    }

    const dims = [
      { key: 'comp',  en: 'Comp.',  zh: '完成', keys: ['success', 'progress'] },
      { key: 'eff',   en: 'Eff.',   zh: '效率', keys: ['time', 'distance', 'cost'] },
      { key: 'safe',  en: 'Safe.',  zh: '安全', keys: ['collision', 'stability'] },
      { key: 'acc',   en: 'Acc.',   zh: '准确', keys: ['position', 'decision'] },
      { key: 'adapt', en: 'Adapt.', zh: '适应', keys: ['generalization', 'robustness'] },
    ];
    const hasExpanded = s6.expandedGroups.size > 0;
    const tableEl = document.querySelector('#panel-bench .clean-table');
    if (tableEl) tableEl.classList.toggle('is-all11', hasExpanded);

    const activeCols = [];
    dims.forEach(d => {
      if (s6.expandedGroups.has(d.key)) {
        d.keys.forEach((mk, idx) => {
          const m = METRIC_DEFS.find(x => x.key === mk);
          if (m) {
            activeCols.push({
              key: m.key,
              group: d.key,
              isSub: true,
              isGroupStart: idx === 0,
              en: m.shortEn,
              zh: m.shortZh,
              fullEn: m.en,
              fullZh: m.zh,
              keys: [m.key],
              color: m.color,
            });
          }
        });
      } else {
        activeCols.push({
          key: d.key,
          group: d.key,
          isSub: false,
          isGroupStart: true,
          en: d.en,
          zh: d.zh,
          fullEn: d.en,
          fullZh: d.zh,
          keys: d.keys,
          color: null,
        });
      }
    });

    const yearIcon = s6.sortBy === 'year_desc' ? '↓' : (s6.sortBy === 'year_asc' ? '↑' : '↕');
    const yearActive = s6.sortBy === 'year_desc' || s6.sortBy === 'year_asc';
    const yearThBtn = `<button type="button" class="s6-th-btn s6-th-sort${yearActive ? ' is-active' : ''}" id="sec6YearSortBtn" title="${zh ? '点击切换年份正序/倒序' : 'Toggle year ascending / descending'}">${zh ? '年份' : 'Year'} <i class="s6-th-caret">${yearIcon}</i></button>`;
    const tasksActive = s6.sortBy === 'tasks_desc';
    const tasksThBtn = `<button type="button" class="s6-th-btn s6-th-sort${tasksActive ? ' is-active' : ''}" id="sec6TasksSortBtn" aria-pressed="${tasksActive}" title="${zh ? '按任务数从多到少排序（同数按年份从新到旧；未报告者置后）' : 'Sort by number of tasks, most first (ties: newest first; unreported last)'}">${zh ? '任务' : 'Tasks'} <i class="s6-th-caret">${tasksActive ? '↓' : '↕'}</i></button>`;
    const sortAttr = { year: yearActive ? ` aria-sort="${s6.sortBy === 'year_desc' ? 'descending' : 'ascending'}"` : '', tasks: tasksActive ? ' aria-sort="descending"' : '' };

    const thead = document.getElementById('sec6BenchThead');
    if (thead) {
      const allRowsPicked = rows.length > 0 && rows.every(r => s6.pickedBenchNames.has(r.name));
      if (hasExpanded) {
        const gCells = dims.map(d => {
          const exp = s6.expandedGroups.has(d.key);
          const anySel = d.keys.some(k => s6.selectedMetrics.has(k));
          if (exp) {
            return `<th colspan="${d.keys.length}" class="td-c s6-grp-sep"><button type="button" class="s6-th-btn s6-th-expand is-expanded${anySel ? ' is-active' : ''}" data-th-toggle="${d.key}" aria-expanded="true" title="${escHtml(zh ? `收起「${d.zh}」` : `Collapse ${d.en}`)}">${escHtml(zh ? d.zh : d.en)} <i class="s6-th-caret">▾</i></button></th>`;
          }
          return `<th rowspan="2" class="td-c s6-grp-sep"><button type="button" class="s6-th-btn s6-th-expand${anySel ? ' is-active' : ''}" data-th-toggle="${d.key}" aria-expanded="false" title="${escHtml(zh ? `展开「${d.zh}」(${d.keys.length}项)` : `Expand ${d.en} (${d.keys.length})`)}">${escHtml(zh ? d.zh : d.en)} <i class="s6-th-caret">▸</i></button></th>`;
        }).join('');
        const subCells = activeCols.filter(c => c.isSub).map(c => {
          const sep = c.isGroupStart ? ' s6-grp-sep' : '';
          const act = s6.selectedMetrics.has(c.key);
          return `<th class="td-c${sep}"><button type="button" class="s6-th-btn${act ? ' is-active' : ''}" data-th-mkey="${c.key}" style="${act ? '' : `color:${mInk(c.key)}`}" title="${escHtml(zh ? c.fullZh : c.fullEn)}">${escHtml(zh ? c.zh : c.en)}</button></th>`;
        }).join('');
        thead.innerHTML = `
          <tr class="s6-th-groups">
            <th rowspan="2" class="td-c" style="width:28px;"><input type="checkbox" class="s6-row-chk" id="sec6ChkAll" ${allRowsPicked ? 'checked' : ''} aria-label="${zh ? '全选' : 'Select visible rows'}" /></th>
            <th rowspan="2">${zh ? `评测基准 (${s6.benchmarks.length})` : `Benchmark (${s6.benchmarks.length})`}</th>
            <th rowspan="2" class="td-c"${sortAttr.year}>${yearThBtn}</th>
            <th rowspan="2" class="td-c">${zh ? '本体' : 'Emb.'}</th>
            <th rowspan="2" class="td-c">${zh ? '环境' : 'Set'}</th>
            <th rowspan="2" class="td-c"${sortAttr.tasks}>${tasksThBtn}</th>
            ${gCells}
          </tr>
          <tr class="s6-th-sub">${subCells}</tr>
        `;
      } else {
        const gCells = dims.map(d => {
          const anySel = d.keys.some(k => s6.selectedMetrics.has(k));
          return `<th class="td-c s6-grp-sep"><button type="button" class="s6-th-btn s6-th-expand${anySel ? ' is-active' : ''}" data-th-toggle="${d.key}" aria-expanded="false" title="${escHtml(zh ? `展开「${d.zh}」(${d.keys.length}项)` : `Expand ${d.en} (${d.keys.length})`)}">${escHtml(zh ? d.zh : d.en)} <i class="s6-th-caret">▸</i></button></th>`;
        }).join('');
        thead.innerHTML = `
          <tr>
            <th class="td-c" style="width:28px;"><input type="checkbox" class="s6-row-chk" id="sec6ChkAll" ${allRowsPicked ? 'checked' : ''} aria-label="${zh ? '全选' : 'Select visible rows'}" /></th>
            <th>${zh ? `评测基准 (${s6.benchmarks.length})` : `Benchmark (${s6.benchmarks.length})`}</th>
            <th class="td-c"${sortAttr.year}>${yearThBtn}</th>
            <th class="td-c">${zh ? '本体' : 'Emb.'}</th>
            <th class="td-c">${zh ? '环境' : 'Set'}</th>
            <th class="td-c"${sortAttr.tasks}>${tasksThBtn}</th>
            ${gCells}
          </tr>
        `;
      }

      thead.querySelector('#sec6ChkAll')?.addEventListener('change', e => {
        if (e.target.checked) rows.forEach(r => s6.pickedBenchNames.add(r.name));
        else rows.forEach(r => s6.pickedBenchNames.delete(r.name));
        if (s6.pickedBenchNames.size === 0) s6.pickedOnly = false;
        refreshAtlasAndTable();
      });
      thead.querySelector('#sec6YearSortBtn')?.addEventListener('click', () => {
        s6.sortBy = s6.sortBy === 'year_desc' ? 'year_asc' : (s6.sortBy === 'year_asc' ? 'default' : 'year_desc');
        const sortSel = document.getElementById('sec6BenchSort');
        if (sortSel) sortSel.value = s6.sortBy;
        renderEnhancedBenchmarksTable();
      });
      thead.querySelector('#sec6TasksSortBtn')?.addEventListener('click', () => {
        // R17 #17: toggle tasks ↓ on/off; off returns to the default (year ↓, newest first).
        s6.sortBy = s6.sortBy === 'tasks_desc' ? 'year_desc' : 'tasks_desc';
        const sortSel = document.getElementById('sec6BenchSort');
        if (sortSel) sortSel.value = s6.sortBy;
        renderEnhancedBenchmarksTable();
      });
      thead.querySelectorAll('[data-th-toggle]').forEach(btn => {
        btn.addEventListener('click', () => {
          const g = btn.dataset.thToggle;
          if (s6.expandedGroups.has(g)) s6.expandedGroups.delete(g);
          else s6.expandedGroups.add(g);
          syncStaticLabels();
          renderEnhancedBenchmarksTable();
        });
      });
      thead.querySelectorAll('[data-th-mkey]').forEach(btn => {
        btn.addEventListener('click', () => {
          const k = btn.dataset.thMkey;
          if (s6.selectedMetrics.has(k)) s6.selectedMetrics.delete(k);
          else s6.selectedMetrics.add(k);
          refreshAtlasAndTable();
        });
      });
    }

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="${6 + activeCols.length}" style="text-align:center;padding:24px;color:var(--muted);">${zh ? '无匹配评测基准' : 'No matching benchmarks.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map(b => {
      const origIdx = s6.benchmarks.indexOf(b);
      const picked = s6.pickedBenchNames.has(b.name);
      const embMeta = EMB_META[b.embodiment] || { color: 'var(--muted)', en: b.embodiment, zh: b.embodiment, shortEn: '?', shortZh: '?' };
      const dimCells = activeCols.map(d => {
        const hit = d.keys.some(k => b.metrics?.[k] === 'full');
        const breakdown = d.keys.map(k => {
          const md = METRIC_DEFS.find(m => m.key === k);
          const nm = md ? (zh ? md.zh : md.en) : k;
          return `${nm}: ${b.metrics?.[k] === 'full' ? '✓' : '✗'}`;
        }).join(' · ');
        const sep = d.isGroupStart ? ' s6-grp-sep' : '';
        const cellStyle = hit ? ` style="--cell-c:${d.color || 'var(--accent)'}"` : '';
        const dotStyle = hit && d.color ? ` style="background:${d.color};border-color:${d.color}"` : '';
        return `<td class="td-c s6-mcell${hit ? ' is-hit' : ''}${sep}"${cellStyle} data-label="${escHtml(zh ? d.zh : d.en)}"><span class="cov-dot cov-${hit ? 'full' : 'none'}"${dotStyle} role="img" aria-label="${escHtml(breakdown)}" title="${escHtml(breakdown)}"></span></td>`;
      }).join('');
      const hasPaper = b.citeId && s6.papersById[b.citeId];
      const cls = [origIdx === s6.spotlightIdx ? 'is-spotlit' : '', picked ? 'is-picked' : ''].filter(Boolean).join(' ');
      return `
        <tr data-bidx="${origIdx}" data-bname="${escHtml(b.name)}"${cls ? ` class="${cls}"` : ''}>
          <td class="td-c"><input type="checkbox" class="s6-row-chk" data-pick-row="${escHtml(b.name)}" ${picked ? 'checked' : ''} aria-label="${escHtml(b.name)}" /></td>
          <td style="white-space:nowrap;">${hasPaper
            ? `<button type="button" class="ref-link" onclick="openPaperModal('${b.citeId}')">${escHtml(b.name)}</button>`
            : `<strong>${escHtml(b.name)}</strong>`}</td>
          <td class="td-c table-number">${escHtml(b.year)}</td>
          <td class="td-c" style="white-space:nowrap;" title="${escHtml(zh ? embMeta.zh : embMeta.en)}"><span class="s6-emb-abbr"><i class="s6-emb-dot" style="background:${embMeta.color};margin-right:4px;"></i>${escHtml(zh ? embMeta.shortZh : embMeta.shortEn)}</span></td>
          <td class="td-c table-number"><span class="s6-set-pill set-${b.setting === 'R' ? 'r' : (b.setting === 'S+R' ? 'sr' : 's')}">${escHtml(b.setting)}</span></td>
          <td class="td-c table-number">${escHtml(b.tasks)}</td>
          ${dimCells}
        </tr>
      `;
    }).join('');

    tbody.querySelectorAll('[data-pick-row]').forEach(chk => {
      chk.addEventListener('change', () => {
        const nm = chk.dataset.pickRow;
        if (chk.checked) s6.pickedBenchNames.add(nm);
        else s6.pickedBenchNames.delete(nm);
        if (s6.pickedBenchNames.size === 0) s6.pickedOnly = false;
        refreshAtlasAndTable();
      });
    });

    tbody.querySelectorAll('tr[data-bidx]').forEach(tr => {
      tr.addEventListener('mouseenter', () => {
        const idx = Number(tr.dataset.bidx);
        if (idx >= 0 && idx !== s6.spotlightIdx) {
          s6.spotlightIdx = idx;
          renderAtlasSpotlight();
          paintAtlasCanvas();
        }
      });
    });

    const tfoot = document.getElementById('sec6BenchTfoot');
    if (tfoot) {
      const sumCells = activeCols.map(d => {
        const cnt = rows.filter(r => d.keys.some(k => r.metrics?.[k] === 'full')).length;
        const sep = d.isGroupStart ? ' s6-grp-sep' : '';
        return `<td class="td-c table-number${sep}" style="font-weight:700;color:var(--ink);">${cnt}</td>`;
      }).join('');
      tfoot.innerHTML = `<tr style="background:var(--panel);border-top:1.5px solid var(--stroke);">
        <td colspan="6" style="font-weight:700;color:var(--ink);font-size:12px;">${zh ? `覆盖基准数（共 ${rows.length} 项）` : `Total covered (of ${rows.length})`}</td>
        ${sumCells}
      </tr>`;
    }
    syncTableScrollFade();
  }

  // R16 #3: right-edge fade on Table 1 while more metric columns sit off-screen
  function syncTableScrollFade() {
    const wrap = document.querySelector('#panel-bench .s6-full-table-wrap');
    if (!wrap) return;
    const more = wrap.scrollWidth - wrap.clientWidth - wrap.scrollLeft > 4;
    wrap.classList.toggle('is-scroll-more', more);
  }

  function renderAtlasSpotlight() {
    const box = document.getElementById('sec6AtlasSpotlight');
    if (!box || !s6.benchmarks.length) return;
    const zh = isZh();
    let idx = s6.hoveredBenchIdx >= 0 ? s6.hoveredBenchIdx : s6.spotlightIdx;
    if (idx < 0 || idx >= s6.benchmarks.length) {
      const matched = s6.benchmarks.map((b, i) => ({ b, i })).filter(x => matchesBenchFilters(x.b, true));
      const pool = matched.length ? matched : s6.benchmarks.map((b, i) => ({ b, i }));
      pool.sort((a, b) => benchMetricCount(b.b) - benchMetricCount(a.b) || Number(b.b.year) - Number(a.b.year));
      idx = pool[0]?.i ?? 0;
      s6.spotlightIdx = idx;
    }
    const b = s6.benchmarks[idx];
    const meta = EMB_META[b.embodiment] || { color: '#3b5bdb', en: b.embodiment, zh: b.embodiment };
    const cov = benchMetricCount(b);
    const barcode = METRIC_DEFS.map(m => {
      const on = b.metrics?.[m.key] === 'full';
      const tip = `${zh ? m.zh : m.en}: ${on ? '✓' : '✗'}`;
      return `<span class="s6-spot-bar-seg${on ? ' is-on' : ''}" style="--mc:${m.color}" title="${escHtml(tip)}"></span>`;
    }).join('');
    box.style.setProperty('--spot-c', meta.color);
    box.innerHTML = `
      <div class="s6-spot-row">
        <div class="s6-spot-title-row">
          <span class="s6-emb-dot" style="background:${meta.color}"></span>
          <span class="s6-spot-name">${escHtml(b.name)}</span>
          <span class="s6-spot-meta-pill">${escHtml(zh ? meta.zh : meta.en)} · ${escHtml(b.year)} · ${escHtml(b.setting)}</span>
          <span class="s6-spot-meta-pill">${zh ? '任务' : 'Tasks'} ${escHtml(b.tasks)} · ${zh ? '场景' : 'Scenes'} ${escHtml(b.scenes)}</span>
          <span class="s6-spot-meta-pill" style="color:${eInk(b.embodiment)};font-weight:700">${cov}/11</span>
        </div>
        <div class="s6-spot-right">
          <div class="s6-spot-barcode" aria-label="11-metric coverage barcode">${barcode}</div>
          ${b.citeId && s6.papersById[b.citeId]
            ? `<button type="button" class="s6-spot-cta" onclick="openPaperModal('${b.citeId}')">${zh ? '论文 ↗' : 'Paper ↗'}</button>`
            : ''}
        </div>
      </div>
    `;
  }

  function renderGuideTable() {
    const list = document.getElementById('sec6GuideList');
    if (!list) return;
    const zh = isZh();
    const t5 = document.getElementById('sec6GuideTab5');
    const t7 = document.getElementById('sec6GuideTab7');
    const whyEl = document.getElementById('sec6GuideWhy');
    if (t5) {
      t5.textContent = zh ? '五个评测维度' : '5 Evaluation Dimensions';
      t5.classList.toggle('active', s6.guideTab === 'dims');
      t5.setAttribute('aria-selected', String(s6.guideTab === 'dims'));
    }
    if (t7) {
      t7.textContent = zh ? '七项代表能力' : '7 Capabilities';
      t7.classList.toggle('active', s6.guideTab === 'caps');
      t7.setAttribute('aria-selected', String(s6.guideTab === 'caps'));
    }
    if (whyEl) {
      whyEl.textContent = s6.guideTab === 'dims'
        ? (zh ? '为什么需要评测这五个维度？' : 'Why evaluate across these five dimensions?')
        : (zh ? '为什么需要考察这七项能力？' : 'Why test across these seven capabilities?');
    }

    if (s6.guideTab === 'dims') {
      const total = s6.benchmarks.length || 42;
      list.innerHTML = GUIDE_DIMS.map(d => {
        const keys = METRIC_DEFS.filter(m => m.group === d.key).map(m => m.key);
        const cnt = s6.benchmarks.length
          ? s6.benchmarks.filter(b => keys.some(k => b.metrics?.[k] === 'full')).length
          : 0;
        const active = keys.every(k => s6.selectedMetrics.has(k));
        return `
          <button type="button" class="s6-guide-row${active ? ' is-active' : ''}" data-guide-dim="${d.key}">
            <span class="s6-guide-num">${d.num}</span>
            <span class="s6-guide-main">
              <strong>${escHtml(zh ? d.zh : d.en)}</strong>
              <span class="s6-guide-sub">${escHtml(zh ? d.subsZh : d.subsEn)} ↘</span>
            </span>
            <span class="s6-guide-q">${escHtml(zh ? d.qZh : d.qEn)}</span>
            <span class="s6-guide-stat">${cnt}/${total}</span>
          </button>
        `;
      }).join('');
      list.querySelectorAll('[data-guide-dim]').forEach(btn => {
        btn.addEventListener('click', () => {
          const g = btn.dataset.guideDim;
          const keys = METRIC_DEFS.filter(m => m.group === g).map(m => m.key);
          const already = keys.every(k => s6.selectedMetrics.has(k)) && s6.selectedMetrics.size === keys.length;
          s6.selectedMetrics.clear();
          if (!already) {
            keys.forEach(k => s6.selectedMetrics.add(k));
            s6.expandedGroups.add(g);
          }
          syncStaticLabels();
          refreshAtlasAndTable();
          document.querySelector('#panel-bench .s6-atlas-shell')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    } else {
      list.innerHTML = GUIDE_CAPS.map(c => {
        const ax = RADAR_AXES[c.axisIdx];
        const peak = Math.max(ax?.bestAgent || 0, ax?.bestNonAgent || 0);
        const active = s6.activeAxis === c.axisIdx;
        return `
          <button type="button" class="s6-guide-row${active ? ' is-active' : ''}" data-guide-cap="${c.axisIdx}">
            <span class="s6-guide-num">${c.num}</span>
            <span class="s6-guide-main">
              <strong>${escHtml(zh ? c.zh : c.en)}</strong>
              <span class="s6-guide-sub">${escHtml(c.bench)} ↘</span>
            </span>
            <span class="s6-guide-q">${escHtml(zh ? c.qZh : c.qEn)}</span>
            <span class="s6-guide-stat">${peak.toFixed(1)}%</span>
          </button>
        `;
      }).join('');
      list.querySelectorAll('[data-guide-cap]').forEach(btn => {
        btn.addEventListener('click', () => {
          s6.activeAxis = Number(btn.dataset.guideCap);
          s6.autoTour = false;
          syncRadarTourBtn();
          renderRadarStudio();
          renderGuideTable();
          document.getElementById('benchmark-results')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    }
  }

  function refreshAtlasAndTable() {
    renderGuideTable();
    renderMetricSpectrum();
    renderBenchPicker();
    renderEnhancedBenchmarksTable();
    renderAtlasSpotlight();
    paintAtlasCanvas();
  }

  /* ==========================================================================
     MODULE 3: ANIMATED 7-AXIS CAPABILITY RADAR + 35-ENTRY LEADERBOARD
     ========================================================================== */

  function radarRadius(pct, maxR, r0 = 26) {
    return r0 + clamp01(pct / 100) * (maxR - r0);
  }

  function radarCoord(axisIdx, pct, cx, cy, maxR, r0 = 26) {
    const angle = -Math.PI / 2 + (axisIdx * Math.PI * 2) / RADAR_AXES.length;
    const r = radarRadius(pct, maxR, r0);
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), angle, r };
  }

  function radarContourCoord(axisIdx, pct, shift, cx, cy, maxR, r0 = 26) {
    const N = RADAR_AXES.length;
    const p = radarCoord(axisIdx, pct, cx, cy, maxR, r0);
    if (!shift) return p;
    const nbIdx = shift > 0 ? (axisIdx + 1) % N : (axisIdx - 1 + N) % N;
    const nb = radarCoord(nbIdx, pct, cx, cy, maxR, r0);
    const dx = nb.x - p.x, dy = nb.y - p.y;
    const dist = Math.hypot(dx, dy) || 1;
    const d = Math.abs(shift);
    return { x: p.x + (dx / dist) * d, y: p.y + (dy / dist) * d, angle: p.angle, r: p.r };
  }

  function formatAxisSr(sr, ax) {
    const dp = ax?.dp ?? 1;
    if (ax?.key === 'mem' && (sr === 2 || sr === 0)) return `${sr.toFixed(0)}%`;
    return `${sr.toFixed(dp)}%`;
  }

  function entryMatchesRadarFilter(entry, axis) {
    const f = s6.radarFilter;
    if (f === 'all') return true;
    if (f === 'h2h') return axis.headToHead;
    if (f === 'agent') return entry.group === 'agent';
    if (f === 'nonagent') return entry.group === 'nonagent';
    return entry.family === f;
  }

  // Per-axis contour shifts along true heptagon equal-SR edges (synced with Fig. 13 PDF):
  // Keeps every single group lead dead-center on its envelope vertex, cleanly separates tied pairs,
  // and ensures both tied #1 Non-agent entries on (g) Generalization are distinctly linked on the teal line.
  const AXIS_CONTOUR_OFFSETS = {
    '(b)': [0, 0, 9.5, -8.5, 8.5],
    '(c)': [0, 0, -11.0, 11.0, 0],
    '(d)': [0, -10.5, 9.5, -4.5, 4.5],
    '(e)': [0, 0, -8.5, 8.5, 0],
    '(f)': [0, -12.0, 12.0, -8.5, 8.5],
    '(g)': [0, -15.0, 15.0, -8.5, 8.5],
    '(a)': [0, 0, 0, 12.0, -12.0],
  };

  function computeContourOffsets(entries, ax) {
    if (ax && AXIS_CONTOUR_OFFSETS[ax.code] && AXIS_CONTOUR_OFFSETS[ax.code].length === entries.length) {
      return AXIS_CONTOUR_OFFSETS[ax.code].slice();
    }
    return new Array(entries.length).fill(0);
  }

  function renderRadarSvg() {
    const svg = document.getElementById('sec6RadarSvg');
    if (!svg) return;
    const zh = isZh();
    const dark = isDark();
    const cx = 268, cy = 207, r0 = 26, maxR = 144;
    const levels = [0, 20, 40, 60, 80, 100];

    const ringStroke = dark ? 'rgba(148,163,184,0.20)' : 'rgba(23,35,60,0.12)';
    const bandEven = dark ? 'rgba(30,41,59,0.40)' : 'rgba(241,245,252,0.72)';
    const bandOdd = dark ? 'rgba(22,31,46,0.24)' : 'rgba(255,255,255,0.82)';
    const innerBg = dark ? '#172131' : '#ffffff';
    const labelColor = dark ? '#D6E0F0' : '#17233C';
    const muted = dark ? '#90A0B8' : '#59677B';
    const agentStroke = dark ? '#9DB2FF' : '#4f46e5';
    const nonStroke = dark ? '#5ED0A5' : '#0f766e';

    let html = `<defs>
      <radialGradient id="s6RadarGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#4263EB" stop-opacity="${dark ? '0.14' : '0.07'}"/>
        <stop offset="100%" stop-color="#4263EB" stop-opacity="0"/>
      </radialGradient>
    </defs>`;

    html += `<circle cx="${cx}" cy="${cy}" r="${maxR + 4}" fill="url(#s6RadarGlow)"/>`;

    // Concentric heptagons: 100% down to 0% (matching Paper Fig. 13 exact 0–100% scale)
    for (let li = levels.length - 1; li >= 0; li--) {
      const lv = levels[li];
      const pts = RADAR_AXES.map((_, i) => {
        const p = radarCoord(i, lv, cx, cy, maxR, r0);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      const fill = lv === 0 ? innerBg : (li % 2 === 1 ? bandEven : bandOdd);
      html += `<polygon points="${pts}" fill="${fill}" stroke="${ringStroke}" stroke-width="${lv === 0 || lv === 100 ? 1.25 : 0.95}"/>`;
    }

    // Active axis highlight sector (between 0% inner ring and 100% outer ring)
    const activeAngle = -Math.PI / 2 + (s6.activeAxis * Math.PI * 2) / RADAR_AXES.length;
    const halfStep = Math.PI / RADAR_AXES.length;
    const a1 = activeAngle - halfStep, a2 = activeAngle + halfStep;
    const pIn1 = `${(cx + r0 * Math.cos(a1)).toFixed(1)} ${(cy + r0 * Math.sin(a1)).toFixed(1)}`;
    const pOut1 = `${(cx + maxR * Math.cos(a1)).toFixed(1)} ${(cy + maxR * Math.sin(a1)).toFixed(1)}`;
    const pOut2 = `${(cx + maxR * Math.cos(a2)).toFixed(1)} ${(cy + maxR * Math.sin(a2)).toFixed(1)}`;
    const pIn2 = `${(cx + r0 * Math.cos(a2)).toFixed(1)} ${(cy + r0 * Math.sin(a2)).toFixed(1)}`;
    html += `<path d="M ${pIn1} L ${pOut1} A ${maxR} ${maxR} 0 0 1 ${pOut2} L ${pIn2} A ${r0} ${r0} 0 0 0 ${pIn1} Z" fill="${dark ? 'rgba(157,178,255,0.12)' : 'rgba(66,99,235,0.075)'}" class="s6-radar-wedge"/>`;

    // 7 radial spokes from 0% inner heptagon to 100% outer heptagon
    RADAR_AXES.forEach((ax, i) => {
      const p0 = radarCoord(i, 0, cx, cy, maxR, r0);
      const p1 = radarCoord(i, 100, cx, cy, maxR, r0);
      const isAct = i === s6.activeAxis;
      const dimH2H = s6.radarFilter === 'h2h' && !ax.headToHead;
      html += `<line x1="${p0.x.toFixed(1)}" y1="${p0.y.toFixed(1)}" x2="${p1.x.toFixed(1)}" y2="${p1.y.toFixed(1)}"
        stroke="${isAct ? (dark ? '#9DB2FF' : '#4263EB') : ringStroke}"
        stroke-width="${isAct ? 1.8 : 1}" stroke-dasharray="${isAct ? '' : '3 3'}" opacity="${dimH2H ? 0.3 : 1}"/>`;
      html += `<circle cx="${p1.x.toFixed(1)}" cy="${p1.y.toFixed(1)}" r="${isAct ? 3.0 : 2.1}" fill="${isAct ? (dark ? '#9DB2FF' : '#4263EB') : muted}" opacity="${dimH2H ? 0.3 : 0.72}"/>`;
    });

    // Percentage scale ticks placed strictly in the empty bottom vertical gap (between WBC and HRI) — ZERO overlap!
    const apothemFactor = Math.cos(Math.PI / RADAR_AXES.length);
    levels.forEach(lv => {
      const r = radarRadius(lv, maxR, r0);
      const ty = cy + r * apothemFactor;
      html += `<line x1="${cx}" y1="${(ty - 2.5).toFixed(1)}" x2="${cx}" y2="${(ty + 2.5).toFixed(1)}" stroke="${muted}" stroke-width="1" opacity="0.55"/>`;
      html += `<text x="${cx}" y="${(ty - 4).toFixed(1)}" text-anchor="middle" fill="${muted}" font-size="9.2" font-weight="600" font-family="Geist Mono, monospace">${lv}%</text>`;
    });

    const showAgentEnv = s6.radarFilter === 'all' || s6.radarFilter === 'agent' || s6.radarFilter === 'Agent' || s6.radarFilter === 'Hybrid system';
    const showNonAgentEnv = s6.radarFilter === 'all' || s6.radarFilter === 'nonagent' || s6.radarFilter === 'WAM' || s6.radarFilter === 'VLA' || s6.radarFilter === 'Other learned policy' || s6.radarFilter === 'RL policy';

    // Collect all best-performing dot coordinates for a group on axis i, ordered from (i-1) side to (i+1) side
    const bestDotPts = (i, group) => {
      const ax = RADAR_AXES[i];
      const bestSr = group === 'agent' ? ax.bestAgent : ax.bestNonAgent;
      if (bestSr == null) return [];
      const offsets = computeContourOffsets(ax.entries, ax);
      const hits = [];
      ax.entries.forEach((entry, ei) => {
        if (entry.group === group && Math.abs(entry.sr - bestSr) < 1e-6) {
          const sh = offsets[ei] || 0;
          const pt = radarContourCoord(i, entry.sr, sh, cx, cy, maxR, r0);
          hits.push({ sh, x: pt.x, y: pt.y });
        }
      });
      hits.sort((a, b) => a.sh - b.sh);
      return hits;
    };

    // Interrupted envelope polylines: connect adjacent reported axes AND bridge across tied best entries (e.g. (g) 44.6%)
    const drawInterrupted = (group, stroke, dash) => {
      const N = RADAR_AXES.length;
      const axisPts = RADAR_AXES.map((_, i) => bestDotPts(i, group));
      const reported = axisPts.map(pts => pts.length > 0);
      const emitPath = (pts, closed) => {
        if (pts.length < 2) return;
        const d = pts.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') + (closed ? ' Z' : '');
        html += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''} class="s6-env-poly"/>`;
      };
      if (reported.every(Boolean)) {
        emitPath(axisPts.flat(), true);
        return;
      }
      const visited = new Array(N).fill(false);
      for (let start = 0; start < N; start++) {
        if (!reported[start] || reported[(start - 1 + N) % N]) continue;
        const runPts = [];
        let cur = start;
        while (reported[cur] && !visited[cur]) {
          visited[cur] = true;
          runPts.push(...axisPts[cur]);
          cur = (cur + 1) % N;
        }
        emitPath(runPts, false);
      }
    };

    if (showNonAgentEnv) drawInterrupted('nonagent', nonStroke, '');
    if (showAgentEnv) drawInterrupted('agent', agentStroke, '6 4');

    // R17 #18: one invisible hover/tap sector per capability (drawn under dots and labels), so resting the
    // pointer anywhere on an axis's slice of the radar switches the inspector to that capability.
    const hitR = maxR + 10;
    RADAR_AXES.forEach((_, i) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / RADAR_AXES.length;
      const b1 = ang - halfStep, b2 = ang + halfStep;
      const q = (rr, a) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
      html += `<path class="s6-radar-hit" data-ax-hit="${i}" aria-hidden="true" fill="transparent" d="M ${q(r0, b1)} L ${q(hitR, b1)} A ${hitR} ${hitR} 0 0 1 ${q(hitR, b2)} L ${q(r0, b2)} A ${r0} ${r0} 0 0 0 ${q(r0, b1)} Z"/>`;
    });

    // Plot all 35 Table C.1 entries strictly along TRUE heptagon equal-SR contours (zero radial distortion!)
    RADAR_AXES.forEach((ax, i) => {
      const offsets = computeContourOffsets(ax.entries, ax);
      const isActAxis = i === s6.activeAxis;

      // Draw lower-ranked dots first so #1 lead dots sit cleanly on top
      for (let ei = ax.entries.length - 1; ei >= 0; ei--) {
        const entry = ax.entries[ei];
        const match = entryMatchesRadarFilter(entry, ax);
        const fam = FAMILY_META[entry.family] || { color: '#64748b' };
        const pt = radarContourCoord(i, entry.sr, offsets[ei] || 0, cx, cy, maxR, r0);
        const x = pt.x, y = pt.y;
        const isGroupLead = (entry.group === 'agent' && entry.sr === ax.bestAgent)
          || (entry.group === 'nonagent' && entry.sr === ax.bestNonAgent);
        const rad = entry.rank === 1 ? (isActAxis ? 6.0 : 5.2) : (isGroupLead ? 4.9 : (isActAxis ? 4.5 : 4.0));
        const ringCol = isGroupLead
          ? (entry.group === 'agent' ? agentStroke : nonStroke)
          : (dark ? '#172131' : '#ffffff');

        if (isActAxis && entry.rank === 1 && match) {
          html += `<circle class="s6-radar-pulse" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="none" stroke="${fam.color}" stroke-width="1.8"/>`;
        }
        html += `<circle class="s6-radar-dot" data-ax="${i}" data-ei="${ei}"
          cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad}"
          fill="${fam.color}" stroke="${ringCol}" stroke-width="${isGroupLead ? 1.9 : 1.25}"
          opacity="${match ? (isActAxis ? 1 : 0.90) : 0.14}"/>`;
      }
    });

    // Dedicated non-overlapping outer label positions (guaranteed clear of the 100% heptagon on all 7 axes)
    const labelLayout = [
      { x: 268, y: 22,  anchor: 'middle', lx1: 268, ly1: 59,  lx2: 268, ly2: 44 },  // 0: Active Perception (top)
      { x: 400, y: 102, anchor: 'start',  lx1: 384, ly1: 114, lx2: 395, ly2: 107 }, // 1: Memory (upper-right)
      { x: 423, y: 231, anchor: 'start',  lx1: 412, ly1: 240, lx2: 419, ly2: 240 }, // 2: Fine Manipulation (lower-right)
      { x: 344, y: 362, anchor: 'start',  lx1: 333, ly1: 340, lx2: 340, ly2: 353 }, // 3: Whole-Body Coordination (bottom-right)
      { x: 192, y: 362, anchor: 'end',    lx1: 203, ly1: 340, lx2: 196, ly2: 353 }, // 4: Human-Robot Interaction (bottom-left)
      { x: 113, y: 231, anchor: 'end',    lx1: 124, ly1: 240, lx2: 117, ly2: 240 }, // 5: Generalization (lower-left)
      { x: 136, y: 102, anchor: 'end',    lx1: 152, ly1: 114, lx2: 141, ly2: 107 }, // 6: Long-Horizon Planning (upper-left)
    ];

    RADAR_AXES.forEach((ax, i) => {
      const pos = labelLayout[i];
      const isAct = i === s6.activeAxis;
      const lines = (zh ? ax.shortZh : ax.shortEn).split('\n');
      const dimH2H = s6.radarFilter === 'h2h' && !ax.headToHead;

      html += `<g class="s6-radar-lbl${isAct ? ' is-active' : ''}" data-ax-select="${i}" role="button" tabindex="0" opacity="${dimH2H ? 0.35 : 1}">`;
      html += `<line x1="${pos.lx1}" y1="${pos.ly1}" x2="${pos.lx2}" y2="${pos.ly2}" stroke="${isAct ? (dark ? '#9DB2FF' : '#4263EB') : ringStroke}" stroke-width="${isAct ? 1.4 : 1}"/>`;
      lines.forEach((ln, li) => {
        const y = pos.y + li * 13.5;
        html += `<text x="${pos.x}" y="${y.toFixed(1)}" text-anchor="${pos.anchor}"
          fill="${isAct ? (dark ? '#9DB2FF' : '#294CC8') : labelColor}"
          font-size="${isAct ? 11.6 : 11.0}" font-weight="${isAct ? 700 : 600}" font-family="Mona Sans, PingFang SC, sans-serif">${escHtml(ln)}</text>`;
      });
      const badgeY = pos.y + lines.length * 13.5 + 1;
      html += `<text x="${pos.x}" y="${badgeY.toFixed(1)}" text-anchor="${pos.anchor}"
        fill="${muted}" font-size="9.0" font-weight="600" font-family="Geist Mono, monospace">${escHtml(ax.bench)}</text>`;
      html += `</g>`;
    });

    svg.innerHTML = html;

    svg.querySelectorAll('[data-ax-select]').forEach(g => {
      const pick = () => selectRadarAxis(Number(g.dataset.axSelect), { pin: true });
      g.addEventListener('click', pick);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });

    const tip = document.getElementById('sec6RadarTip');
    const stage = document.getElementById('sec6RadarStage');
    svg.querySelectorAll('.s6-radar-dot').forEach(dot => {
      dot.addEventListener('mouseenter', e => {
        const ai = Number(dot.dataset.ax);
        const ei = Number(dot.dataset.ei);
        const ax = RADAR_AXES[ai];
        const entry = ax.entries[ei];
        if (!tip || !stage) return;
        const fam = FAMILY_META[entry.family] || { color: '#64748b', en: entry.family, zh: entry.family };
        tip.innerHTML = `
          <div class="s6-rt-name">#${entry.rank} ${escHtml(entry.name)} <b>${formatAxisSr(entry.sr, ax)}</b></div>
          <div class="s6-rt-sub"><span class="s6-emb-dot" style="background:${fam.color}"></span>${escHtml(zh ? fam.zh : fam.en)} · ${escHtml(ax.bench)}</div>
        `;
        const sr = stage.getBoundingClientRect();
        tip.style.left = `${Math.min(sr.width - 190, Math.max(8, e.clientX - sr.left + 12))}px`;
        tip.style.top = `${Math.max(8, e.clientY - sr.top - 48)}px`;
        tip.classList.add('is-show');
      });
      dot.addEventListener('mouseleave', () => tip?.classList.remove('is-show'));
      dot.addEventListener('click', () => selectRadarAxis(Number(dot.dataset.ax), { pin: true }));
    });
    svg.querySelectorAll('[data-ax-hit]').forEach(h => {
      h.addEventListener('click', () => selectRadarAxis(Number(h.dataset.axHit), { pin: true }));
    });
  }

  function renderLeaderboardInspector() {
    const box = document.getElementById('sec6LeaderPanel');
    if (!box) return;
    const zh = isZh();
    const ax = RADAR_AXES[s6.activeAxis];
    const hasPaper = ax.citeId && s6.papersById[ax.citeId];

    const benchChip = hasPaper
      ? `<button type="button" class="ref-link s6-lb-bench" onclick="openPaperModal('${ax.citeId}')">${escHtml(ax.bench)} ↗</button>`
      : `<span class="s6-lb-bench">${escHtml(ax.bench)}</span>`;

    const h2hBadge = ax.headToHead
      ? `<span class="s6-h2h-badge">${zh ? '两类均有报告' : 'Both Reported'}</span>`
      : `<span class="s6-h2h-badge is-single">${ax.bestAgent != null ? (zh ? '仅智能体报告' : 'Agent-only') : (zh ? '仅非智能体报告' : 'Non-agent only')}</span>`;

    const barsHtml = ax.entries.map((entry, idx) => {
      const fam = FAMILY_META[entry.family] || { color: '#64748b', en: entry.family, zh: entry.family };
      const dim = !entryMatchesRadarFilter(entry, ax);
      const isAgent = entry.group === 'agent';
      return `
        <div class="s6-lb-row${dim ? ' is-dim' : ''}" style="--delay:${idx * 40}ms">
          <span class="s6-lb-rank ${entry.rank === 1 ? 'is-gold' : ''}">#${entry.rank}</span>
          <div class="s6-lb-main">
            <div class="s6-lb-top">
              <span class="s6-lb-name">${escHtml(entry.name)}</span>
              <span class="s6-lb-tags">
                <span class="s6-fam-chip" style="--fc:${fam.color};--fc-ink:${fInk(entry.family)}" title="${escHtml(zh ? (fam.tipZh || fam.zh) : (fam.tipEn || fam.en))}">${escHtml(zh ? fam.zh : fam.en)}</span>
              </span>
            </div>
            <div class="s6-lb-track">
              <span class="s6-lb-fill ${isAgent ? 'is-agent' : 'is-non'}" style="width:${Math.max(entry.sr, 1.5)}%"></span>
            </div>
          </div>
          <span class="s6-lb-sr">${formatAxisSr(entry.sr, ax)}</span>
        </div>
      `;
    }).join('');

    const insightBarsHtml = ax.insightBars.map(ib => `
      <div class="s6-cf-row">
        <span class="s6-cf-lbl">${escHtml(zh ? ib.lbl[1] : ib.lbl[0])}</span>
        <span class="s6-cf-track"><span class="s6-cf-fill tone-${ib.tone}" style="width:${ib.val}%"></span></span>
        <span class="s6-cf-val">${ib.val.toFixed(1)}%</span>
      </div>
    `).join('');

    box.innerHTML = `
      <div class="s6-lb-head">
        <div class="s6-lb-kicker">${escHtml(zh ? ax.zh : ax.en)}</div>
        <div class="s6-lb-meta">
          <div class="s6-lb-meta-row">
            ${benchChip}
            <span class="s6-top5-pill">Top-5</span>
          </div>
          <div class="s6-lb-iface">${escHtml(zh ? ax.ifaceZh : ax.ifaceEn)}</div>
        </div>
      </div>

      <div class="s6-lb-list">${barsHtml}</div>
      ${ax.sourceNote ? `<div class="s6-lb-src">${escHtml(zh ? ax.sourceNote[1] : ax.sourceNote[0])} (<a href="${ax.sourceNote[2]}" target="_blank" rel="noopener noreferrer">openai.com/index/voyager ↗</a>)</div>` : ''}

      <div class="s6-cf-card">
        <div class="s6-cf-head">
          <strong>${escHtml(zh ? ax.insightTitle[1] : ax.insightTitle[0])}</strong>
        </div>
        <div class="s6-cf-bars">${insightBarsHtml}</div>
      </div>
    `;
  }

  function renderAxisDeck() {
    const deck = document.getElementById('sec6AxisDeck');
    if (!deck) return;
    const zh = isZh();
    const order = [6, 0, 1, 2, 3, 4, 5];
    deck.innerHTML = order.map(i => {
      const ax = RADAR_AXES[i];
      if (!ax) return '';
      const act = i === s6.activeAxis;
      return `
        <button type="button" class="s6-ax-card${act ? ' is-active' : ''}${ax.headToHead ? ' is-h2h' : ''}"
          data-ax="${i}" aria-pressed="${act}">
          <span class="s6-ax-top">
            <span class="s6-ax-title">${escHtml(zh ? ax.zh : ax.en)}</span>
          </span>
          <span class="s6-ax-bench">${escHtml(ax.bench)}</span>
        </button>
      `;
    }).join('');

    deck.querySelectorAll('.s6-ax-card').forEach(btn => {
      btn.addEventListener('click', () => selectRadarAxis(Number(btn.dataset.ax), { pin: true }));
    });
  }

  /* R17 #18: one entry point for switching the Fig. 13 capability.
     pin = explicit click/tap/Enter → also stops the auto-tour (as before).
     Hover / keyboard focus call it without pin: the tour is only paused while the pointer or focus is inside.
     The radar SVG and the axis deck are re-rendered with innerHTML, so keyboard focus is restored to the
     equivalent new element afterwards (otherwise Tab order would reset to <body>). */
  const RADAR_HOVER_INTENT_MS = 120;
  function selectRadarAxis(i, { pin = false } = {}) {
    if (!Number.isInteger(i) || i < 0 || i >= RADAR_AXES.length) return;
    clearTimeout(s6.radarHoverTimer);
    s6.radarHoverPending = -1;
    if (pin && s6.autoTour) {
      s6.autoTour = false;
      syncRadarTourBtn();
    }
    if (i === s6.activeAxis && !pin) return;
    const ae = document.activeElement;
    let refocusSel = '';
    if (ae && ae.matches?.('#sec6RadarSvg [data-ax-select]')) refocusSel = `#sec6RadarSvg [data-ax-select="${ae.dataset.axSelect}"]`;
    else if (ae && ae.matches?.('#sec6AxisDeck .s6-ax-card')) refocusSel = `#sec6AxisDeck .s6-ax-card[data-ax="${ae.dataset.ax}"]`;
    s6.activeAxis = i;
    s6.autoTourTimer = 0;
    renderRadarStudio();
    if (refocusSel) document.querySelector(refocusSel)?.focus({ preventScroll: true });
  }

  function radarAxisFromTarget(t) {
    const el = t && t.closest ? t.closest('[data-ax-select], [data-ax-hit], .s6-radar-dot[data-ax], .s6-ax-card[data-ax]') : null;
    if (!el) return -1;
    const v = el.dataset.axSelect ?? el.dataset.axHit ?? el.dataset.ax;
    const n = Number(v);
    return Number.isInteger(n) ? n : -1;
  }

  function bindRadarHover() {
    const grid = document.querySelector('#benchmark-results .s6-radar-grid');
    if (!grid || grid.dataset.hoverBound) return;
    grid.dataset.hoverBound = '1';
    const tip = document.getElementById('sec6RadarTip');
    const cancelPending = () => { clearTimeout(s6.radarHoverTimer); s6.radarHoverPending = -1; };
    const isTouch = e => e.pointerType === 'touch';

    // Pause the auto-tour while a mouse/pen is anywhere over the radar, deck or inspector.
    grid.addEventListener('pointerenter', e => {
      if (isTouch(e)) return;
      s6.radarHoverHold = true;
    });
    grid.addEventListener('pointerleave', e => {
      if (isTouch(e)) return;
      cancelPending();
      s6.radarHoverHold = false;
      s6.autoTourTimer = 0; // resume with a full dwell on the capability the user left on
      tip?.classList.remove('is-show');
    });

    // Hover intent: switch after the pointer rests ~120 ms on a capability (label, dot, slice or card).
    grid.addEventListener('pointerover', e => {
      if (isTouch(e)) return;
      const i = radarAxisFromTarget(e.target);
      if (i < 0) { cancelPending(); return; }
      if (i === s6.radarHoverPending) return;
      cancelPending();
      if (i === s6.activeAxis) return;
      s6.radarHoverPending = i;
      s6.radarHoverTimer = setTimeout(() => selectRadarAxis(i), RADAR_HOVER_INTENT_MS);
    });

    // The SVG is rebuilt on every switch, so a dot can be replaced under the pointer without a mouseleave;
    // hide the dot tooltip whenever the pointer is not over a dot.
    grid.addEventListener('pointermove', e => {
      if (tip && !isTouch(e) && !(e.target.closest && e.target.closest('.s6-radar-dot'))) tip.classList.remove('is-show');
    }, { passive: true });

    // Keyboard focus behaves like hover: focusing a label or card shows it at once and pauses the tour.
    // Mouse/touch focus (not :focus-visible) is left to the click handler, which also pins the choice.
    grid.addEventListener('focusin', e => {
      let kb = true;
      try { kb = e.target.matches(':focus-visible'); } catch (_) { /* old browsers: treat as keyboard */ }
      if (!kb) return;
      s6.radarFocusHold = true;
      const i = radarAxisFromTarget(e.target);
      if (i >= 0 && i !== s6.activeAxis) selectRadarAxis(i);
    });
    grid.addEventListener('focusout', e => {
      if (e.relatedTarget && grid.contains(e.relatedTarget)) return;
      // The focused node may just be getting replaced by a re-render; check again after it settles.
      setTimeout(() => {
        if (!grid.contains(document.activeElement)) {
          s6.radarFocusHold = false;
          s6.autoTourTimer = 0;
        }
      }, 0);
    });
  }

  function syncRadarTourBtn() {
    const btn = document.getElementById('sec6TourBtn');
    if (!btn) return;
    const zh = isZh();
    btn.setAttribute('aria-pressed', String(s6.autoTour));
    btn.classList.toggle('active', s6.autoTour);
    btn.textContent = s6.autoTour ? (zh ? '❚❚ 自动巡览' : '❚❚ Auto-Tour') : (zh ? '▶ 自动巡览' : '▶ Auto-Tour');
  }

  function renderRadarStudio() {
    renderRadarSvg();
    renderLeaderboardInspector();
    renderAxisDeck();
  }

  /* ==========================================================================
     ANIMATION LOOP & INTERACTION WIRING
     ========================================================================== */

  function tick(ts) {
    if (!s6.lastFrameMs) s6.lastFrameMs = ts;
    const dt = Math.min(0.05, (ts - s6.lastFrameMs) / 1000);
    s6.lastFrameMs = ts;

    if (s6.visible) {
      if (!reducedMotion()) s6.scanPhase += dt;
      syncVideoUI();
      paintAtlasCanvas();

      if (s6.autoTour && !s6.radarHoverHold && !s6.radarFocusHold && !reducedMotion()) {
        s6.autoTourTimer += dt;
        if (s6.autoTourTimer >= 5.5) {
          s6.autoTourTimer = 0;
          s6.activeAxis = (s6.activeAxis + 1) % RADAR_AXES.length;
          renderRadarStudio();
        }
      }
    }
    s6.rafId = requestAnimationFrame(tick);
  }

  function syncStaticLabels() {
    const zh = isZh();

    // Module 1 controls (R16 #2: bilingual)
    document.querySelectorAll('#sec6ScenarioPills .sel-btn').forEach(btn => {
      const sc = SCENARIOS[btn.dataset.scenario];
      if (sc) btn.textContent = zh ? SCENARIO_ZH[btn.dataset.scenario].tab : sc.en;
      const act = btn.dataset.scenario === s6.scenario;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
    const lBin = document.getElementById('sec6LensBinary');
    const lDiag = document.getElementById('sec6LensDiag');
    if (lBin) {
      lBin.textContent = zh ? '二元成功率' : 'Binary SR';
      lBin.classList.toggle('active', s6.lens === 'binary');
      lBin.setAttribute('aria-pressed', String(s6.lens === 'binary'));
    }
    if (lDiag) {
      lDiag.textContent = zh ? '五维诊断' : '5-Dim';
      lDiag.classList.toggle('active', s6.lens === 'diagnostic');
      lDiag.setAttribute('aria-pressed', String(s6.lens === 'diagnostic'));
    }
    const playBtn = document.getElementById('sec6DiagPlay');
    if (playBtn) {
      playBtn.textContent = s6.playing ? (zh ? '❚❚ 暂停' : '❚❚ Pause') : (zh ? '▶ 播放' : '▶ Play');
      playBtn.setAttribute('aria-pressed', String(s6.playing));
    }
    const cycleBtn = document.getElementById('sec6DiagCycle');
    if (cycleBtn) {
      cycleBtn.textContent = zh ? '↻ 自动轮播' : '↻ Auto';
      cycleBtn.setAttribute('aria-pressed', String(s6.autoCycle));
    }
    const setAria = (sel, en, zhTxt) => { const el = document.querySelector(sel); if (el) el.setAttribute('aria-label', zh ? zhTxt : en); };
    setAria('#sec6ScenarioPills', 'Five diagnostic evaluation dimensions', '五个评测维度的诊断案例');
    setAria('#sec6DiagVideo', 'Dual-track 3DGS mobile manipulation diagnostic comparison', '双轨 3DGS 移动操作诊断对比视频');
    setAria('#sec6DiagScrub', 'Scrub dual-track timeline', '拖动双轨时间轴');
    setAria('#sec6EventRail', 'Jump to trajectory events', '跳转到轨迹事件');

    const nTot = s6.benchmarks.length || 42;
    const atlasTitle = document.getElementById('sec6AtlasRailTitle');
    if (atlasTitle) atlasTitle.textContent = zh ? `${nTot} 基准全景图谱` : `${nTot}-Benchmark Atlas`;

    const aScat = document.getElementById('sec6AtlasByScatter');
    const aMat = document.getElementById('sec6AtlasByMatrix');
    if (aScat) {
      aScat.textContent = zh ? '气泡时间轴' : 'Bubble Timeline';
      aScat.classList.toggle('active', s6.atlasMode === 'scatter');
      aScat.setAttribute('aria-pressed', String(s6.atlasMode === 'scatter'));
    }
    if (aMat) {
      aMat.textContent = zh ? `${nTot}×11 热力图` : `${nTot}×11 Heatmap`;
      aMat.classList.toggle('active', s6.atlasMode === 'matrix');
      aMat.setAttribute('aria-pressed', String(s6.atlasMode === 'matrix'));
    }

    const detBtn = document.getElementById('sec6TableDetailBtn');
    if (detBtn) {
      const allExp = s6.expandedGroups.size === 5;
      detBtn.textContent = allExp ? (zh ? '收起为 5 维' : 'Collapse to 5') : (zh ? '全部展开 (11)' : 'Expand All (11)');
      detBtn.classList.toggle('active', allExp);
      detBtn.setAttribute('aria-pressed', String(allExp));
    }

    const embCnt = key => s6.benchmarks.filter(b => b.embodiment === key).length;
    const setCnt = key => s6.benchmarks.filter(b => b.setting === key).length;
    const atlasLeg = document.getElementById('sec6AtlasLegend');
    if (atlasLeg) {
      const nW = embCnt('Wheeled') || 21;
      const nB = embCnt('Bipedal') || 12;
      const nQ = embCnt('Quadrupedal') || 4;
      const nM = embCnt('Mixed') || 4;
      const nS = setCnt('S') || 15;
      const nSR = setCnt('S+R') || 24;
      const nR = setCnt('R') || 2;
      const sizeSamples = [
        { n: null, lbl: zh ? '— (未报告)' : '— (N/A)', na: true },
        { n: 1,    lbl: '1' },
        { n: 10,   lbl: '10' },
        { n: 100,  lbl: '100' },
        { n: 1000, lbl: '1k' },
      ];
      const sizeRow = s6.atlasMode === 'scatter'
        ? `<div class="s6-radar-leg-row s6-leg-size-row">
             <span class="s6-leg-size-label">${zh ? '圆点大小 = 任务规模 (log₁₀):' : 'Bubble size = Tasks (log₁₀):'}</span>
             ${sizeSamples.map(sp => {
               const d = (radiusForTasks(sp.n) * 2).toFixed(1);
               return `<span class="s6-leg-size-item"><i class="s6-leg-size-dot${sp.na ? ' is-na' : ''}" style="width:${d}px;height:${d}px"></i>${escHtml(sp.lbl)}</span>`;
             }).join('')}
           </div>`
        : '';
      atlasLeg.innerHTML = zh
        ? `<div class="s6-radar-leg-row">
             <span><i class="s6-leg-dot" style="background:#3b5bdb"></i> 轮式 (${nW})</span>
             <span><i class="s6-leg-dot" style="background:#795bd4"></i> 双足人形 (${nB})</span>
             <span><i class="s6-leg-dot" style="background:#0f766e"></i> 四足 (${nQ})</span>
             <span><i class="s6-leg-dot" style="background:#d97706"></i> 多本体混合 (${nM})</span>
             <span class="s6-leg-sep" aria-hidden="true">·</span>
             <span><i class="s6-leg-sim"></i> 仅仿真 S (${nS})</span>
             <span><i class="s6-leg-sr"></i> 仿真+实机 S+R (${nSR})</span>
             <span><i class="s6-leg-real"></i> 纯实机 R (${nR})</span>
           </div>
           ${sizeRow}`
        : `<div class="s6-radar-leg-row">
             <span><i class="s6-leg-dot" style="background:#3b5bdb"></i> Wheeled (${nW})</span>
             <span><i class="s6-leg-dot" style="background:#795bd4"></i> Bipedal (${nB})</span>
             <span><i class="s6-leg-dot" style="background:#0f766e"></i> Quadrupedal (${nQ})</span>
             <span><i class="s6-leg-dot" style="background:#d97706"></i> Mixed (${nM})</span>
             <span class="s6-leg-sep" aria-hidden="true">·</span>
             <span><i class="s6-leg-sim"></i> Sim only · S (${nS})</span>
             <span><i class="s6-leg-sr"></i> Sim + Real · S+R (${nSR})</span>
             <span><i class="s6-leg-real"></i> Real only · R (${nR})</span>
           </div>
           ${sizeRow}`;
    }

    const atlasCap = document.getElementById('sec6AtlasCaption');
    if (atlasCap) {
      atlasCap.innerHTML = zh
        ? `<strong class="fig-lbl">${nTot} 基准全景图谱（表 1）。</strong> 本图按精确发布日期（横轴自左向右按年 → 月 → 具体日渐进展开）与评测指标覆盖数（纵轴 1/11–7/11，对应表 1 中的 11 项细分指标）展示全部 ${nTot} 个移动操作基准的演进分布与评测缺口。气泡<strong>填充颜色</strong>表示机器人本体（轮式、双足人形、四足、多本体混合）；气泡<strong>大小</strong>按 log₁₀ 比例编码基准任务规模（Tasks，1–1,000），其中<strong>虚线描边小圆（—）</strong>表示论文未报告任务数量；气泡<strong>外圈样式</strong>表示评测环境——<strong>无外圈</strong>为仅仿真（S），<strong>同色外圈</strong>为仿真+实机（S+R），<strong>红色外圈</strong>为纯实机（R）。点击上方 11 项指标圆环或任意气泡可联动筛选，也可切换至 ${nTot}×11 热力图查看逐项覆盖矩阵。`
        : `<strong class="fig-lbl">${nTot}-Benchmark Atlas (Table 1).</strong> Overview of all ${nTot} mobile manipulation benchmarks plotted by exact publication date (progressive x-axis: yearly 2021–2025, monthly 2026.01–09, and exact calendar days 2026.10–12) against metric coverage (y-axis: 1/11–7/11 across the 11 evaluation metrics in Table 1), highlighting both the 2026 release surge and persistent evaluation gaps. Bubble <strong>fill color</strong> encodes robot embodiment (Wheeled, Bipedal, Quadrupedal, Mixed); bubble <strong>size</strong> encodes reported task scale on a log₁₀ scale (1–1,000), with a <strong>dashed border (—)</strong> marking suites with unreported task counts; and the <strong>outer ring</strong> encodes evaluation setting—<strong>no outer ring</strong> for simulation only (S), a <strong>same-color outer ring</strong> for simulation + real-world (S+R), and a <strong>red outer ring</strong> for real-world only (R). Click any metric ring above or bubble below to cross-filter, or switch to the ${nTot}×11 Heatmap for the full per-metric matrix.`;
    }

    const radarLeg = document.getElementById('sec6RadarLegend');
    if (radarLeg) {
      const agAct = s6.radarFilter === 'agent' ? ' is-active' : '';
      const naAct = s6.radarFilter === 'nonagent' ? ' is-active' : '';
      radarLeg.innerHTML = `
        <div class="s6-radar-leg-row">
          <button type="button" class="s6-radar-leg-btn${agAct}" data-leg-rf="agent"><i class="s6-env-dash"></i> ${zh ? '智能体' : 'Agent-based'}</button>
          <button type="button" class="s6-radar-leg-btn${naAct}" data-leg-rf="nonagent"><i class="s6-env-solid"></i> ${zh ? '非智能体' : 'Non-agent'}</button>
        </div>
        <div class="s6-radar-leg-row">
          <span title="${escHtml(zh ? '大模型智能体' : 'LLM / VLM Agent')}"><i class="s6-leg-dot" style="background:#4f46e5"></i> ${zh ? '智能体' : 'Agent'}</span>
          <span title="${escHtml(zh ? '智能体+策略混合系统' : 'Hybrid Agent + Policy')}"><i class="s6-leg-dot" style="background:#10b981"></i> ${zh ? '混合系统' : 'Hybrid'}</span>
          <span title="${escHtml(zh ? '世界动作模型' : 'World-Action Model')}"><i class="s6-leg-dot" style="background:#ea580c"></i> WAM</span>
          <span title="${escHtml(zh ? '视觉-语言-动作模型' : 'Vision-Language-Action')}"><i class="s6-leg-dot" style="background:#3b82f6"></i> VLA</span>
          <span title="${escHtml(zh ? '视觉运动模仿策略（DP / ACT）' : 'Visuomotor policy (DP, ACT)')}"><i class="s6-leg-dot" style="background:#eab308"></i> ${zh ? '视觉运动策略' : 'Visuomotor'}</span>
          <span title="${escHtml(zh ? '其他学习策略（Plan-Pop / Learn-Single）' : 'Other learned skill policies (Plan-Pop, Learn-Single)')}"><i class="s6-leg-dot" style="background:#ec4899"></i> ${zh ? '其他策略' : 'Others'}</span>
        </div>
      `;
      radarLeg.querySelectorAll('[data-leg-rf]').forEach(btn => {
        btn.addEventListener('click', () => {
          const rf = btn.dataset.legRf;
          s6.radarFilter = s6.radarFilter === rf ? 'all' : rf;
          syncStaticLabels();
          renderRadarStudio();
        });
      });
    }

    const adaCapNote = document.getElementById('sec6AdaSourceNote');
    if (adaCapNote) {
      adaCapNote.innerHTML = zh
        ? ` * BEHAVIOR-1K 2026 包含来自 <a href="https://openai.com/index/voyager/#robotics" target="_blank" rel="noopener noreferrer">OpenAI Voyager ↗</a> 的 GPT-Ada（60.8%）与 GPT-6.3 Astra（40.4%）。`
        : ` * BEHAVIOR-1K 2026 includes GPT-Ada (60.8%) and GPT-6.3 Astra (40.4%) from <a href="https://openai.com/index/voyager/#robotics" target="_blank" rel="noopener noreferrer">OpenAI Voyager ↗</a>.`;
    }

    const search = document.getElementById('sec6BenchSearch');
    if (search) search.placeholder = zh ? `搜索 ${nTot} 个基准…` : `Search ${nTot} benchmarks…`;

    const sortSel = document.getElementById('sec6BenchSort');
    if (sortSel) {
      // R17 #17: newest first is the default, so list it first; add "Tasks ↓" next to the year sorts.
      const sortLabels = [
        ['year_desc', 'Year ↓ (Newest)', '年份 ↓（最新）'],
        ['year_asc', 'Year ↑ (Oldest)', '年份 ↑（最早）'],
        ['tasks_desc', 'Tasks ↓ (Most)', '任务数 ↓（最多）'],
        ['default', 'By Embodiment', '按本体分组'],
        ['coverage', 'Most Metrics ↓', '指标覆盖 ↓'],
      ];
      sortLabels.forEach(([val, en, zhLbl]) => {
        let opt = Array.from(sortSel.options).find(o => o.value === val);
        if (!opt) { opt = document.createElement('option'); opt.value = val; }
        opt.textContent = zh ? zhLbl : en;
        opt.defaultSelected = val === 'year_desc';
        sortSel.appendChild(opt);
      });
      sortSel.value = s6.sortBy;
    }

    const setMap = { ALL: ['All', '全部'], S: ['Sim', '仿真'], 'S+R': ['Sim+Real', '仿真+实机'], R: ['Real', '实机'] };
    document.querySelectorAll('#sec6SettingPills .sel-btn').forEach(btn => {
      const m = setMap[btn.dataset.setting];
      if (m) btn.textContent = zh ? m[1] : m[0];
    });

    const rfMap = {
      all: ['All (35)', '全部 (35)'],
      Agent: ['Agent', '智能体'],
      'Hybrid system': ['Hybrid', '混合系统'],
      WAM: ['WAM', 'WAM'],
      VLA: ['VLA', 'VLA'],
      'Other learned policy': ['Visuomotor', '视觉运动策略'],
      'RL policy': ['Others', '其他策略'],
    };
    document.querySelectorAll('#sec6RadarFilters .sel-btn').forEach(btn => {
      const m = rfMap[btn.dataset.rf];
      if (m) btn.textContent = zh ? m[1] : m[0];
      const act = btn.dataset.rf === s6.radarFilter;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
    syncRadarTourBtn();
  }

  function bindEvents() {
    const video = document.getElementById('sec6DiagVideo');
    if (video) {
      video.addEventListener('timeupdate', syncVideoUI);
      video.addEventListener('loadedmetadata', syncVideoUI);
      video.addEventListener('ended', () => {
        if (s6.autoCycle && s6.playing && !reducedMotion()) {
          const nextIdx = (SCENARIO_ORDER.indexOf(s6.scenario) + 1) % SCENARIO_ORDER.length;
          s6.scenario = SCENARIO_ORDER[nextIdx];
          syncStaticLabels();
          renderArenaTelemetry();
          loadScenarioMedia(true);
        } else if (s6.playing) {
          video.currentTime = 0;
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      });
    }

    document.querySelectorAll('#sec6ScenarioPills .sel-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        s6.scenario = btn.dataset.scenario;
        s6.autoCycle = false;
        s6.playing = true;
        syncStaticLabels();
        renderArenaTelemetry();
        loadScenarioMedia(true);
      });
    });

    document.getElementById('sec6DiagCycle')?.addEventListener('click', () => {
      s6.autoCycle = !s6.autoCycle;
      if (s6.autoCycle) {
        s6.playing = true;
        loadScenarioMedia(true);
      }
      syncStaticLabels();
    });

    document.getElementById('sec6LensBinary')?.addEventListener('click', () => {
      s6.lens = 'binary';
      s6.lastActiveEventIdx = -1;
      syncStaticLabels();
      renderArenaTelemetry();
      syncVideoUI();
    });

    document.getElementById('sec6LensDiag')?.addEventListener('click', () => {
      s6.lens = 'diagnostic';
      s6.lastActiveEventIdx = -1;
      syncStaticLabels();
      renderArenaTelemetry();
      syncVideoUI();
    });

    document.getElementById('sec6DiagPlay')?.addEventListener('click', () => {
      const v = document.getElementById('sec6DiagVideo');
      s6.playing = !s6.playing;
      if (v) {
        if (s6.playing) {
          const p = v.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else {
          v.pause();
        }
      }
      syncStaticLabels();
    });

    const scrub = document.getElementById('sec6DiagScrub');
    if (scrub) {
      scrub.addEventListener('pointerdown', () => { s6.scrubbing = true; });
      scrub.addEventListener('pointerup', () => { s6.scrubbing = false; });
      scrub.addEventListener('input', () => {
        const sc = SCENARIOS[s6.scenario];
        const v = document.getElementById('sec6DiagVideo');
        if (!sc || !v) return;
        const frac = clamp01(Number(scrub.value) / 1000);
        const dur = (Number.isFinite(v.duration) && v.duration > 0) ? v.duration : sc.duration;
        v.currentTime = frac * dur;
        s6.autoCycle = false;
        syncStaticLabels();
        syncVideoUI();
      });
    }

    document.getElementById('sec6ModeCovered')?.addEventListener('click', () => { s6.metricMode = 'covered'; refreshAtlasAndTable(); });
    document.getElementById('sec6ModeMissing')?.addEventListener('click', () => { s6.metricMode = 'missing'; refreshAtlasAndTable(); });
    document.getElementById('sec6LogicAll')?.addEventListener('click', () => { s6.metricLogic = 'all'; refreshAtlasAndTable(); });
    document.getElementById('sec6LogicAny')?.addEventListener('click', () => { s6.metricLogic = 'any'; refreshAtlasAndTable(); });
    document.getElementById('sec6ClearMetricsBtn')?.addEventListener('click', () => { s6.selectedMetrics.clear(); refreshAtlasAndTable(); });

    document.getElementById('sec6PickAllMatched')?.addEventListener('click', () => {
      s6.benchmarks.filter(b => matchesBenchFilters(b, true, false)).forEach(b => s6.pickedBenchNames.add(b.name));
      refreshAtlasAndTable();
    });
    document.getElementById('sec6TogglePickedOnly')?.addEventListener('click', () => {
      s6.pickedOnly = !s6.pickedOnly;
      refreshAtlasAndTable();
    });
    document.getElementById('sec6ClearPicked')?.addEventListener('click', () => {
      s6.pickedBenchNames.clear();
      s6.pickedOnly = false;
      refreshAtlasAndTable();
    });

    document.getElementById('sec6AtlasByScatter')?.addEventListener('click', () => {
      s6.atlasMode = 'scatter';
      s6.matrixHoverMetricIdx = -1;
      syncStaticLabels();
      paintAtlasCanvas();
    });
    document.getElementById('sec6AtlasByMatrix')?.addEventListener('click', () => {
      s6.atlasMode = 'matrix';
      syncStaticLabels();
      paintAtlasCanvas();
    });
    document.getElementById('sec6GuideTab5')?.addEventListener('click', () => { s6.guideTab = 'dims'; renderGuideTable(); });
    document.getElementById('sec6GuideTab7')?.addEventListener('click', () => { s6.guideTab = 'caps'; renderGuideTable(); });

    document.getElementById('sec6TableDetailBtn')?.addEventListener('click', () => {
      if (s6.expandedGroups.size === 5) s6.expandedGroups.clear();
      else ['comp', 'eff', 'safe', 'acc', 'adapt'].forEach(g => s6.expandedGroups.add(g));
      syncStaticLabels();
      renderEnhancedBenchmarksTable();
    });
    document.querySelectorAll('#sec6SettingPills .sel-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        s6.settingFilter = btn.dataset.setting;
        refreshAtlasAndTable();
      });
    });
    document.getElementById('sec6BenchSearch')?.addEventListener('input', e => {
      s6.searchQuery = e.target.value.trim();
      refreshAtlasAndTable();
    });
    document.getElementById('sec6BenchSort')?.addEventListener('change', e => {
      s6.sortBy = e.target.value;
      renderEnhancedBenchmarksTable();
    });

    const atlasCanvas = document.getElementById('sec6AtlasCanvas');
    if (atlasCanvas) {
      const hitTest = (clientX, clientY) => {
        const r = atlasCanvas.getBoundingClientRect();
        const mx = clientX - r.left, my = clientY - r.top;
        if (s6.atlasMode === 'matrix') {
          const g = getMatrixGeometry(r.width, r.height);
          const ri = Math.floor((my - g.padT) / g.cellH);
          const ci = Math.floor((mx - g.padL) / g.cellW);
          s6.matrixHoverMetricIdx = (ci >= 0 && ci < g.nCols) ? ci : -1;
          return (ri >= 0 && ri < s6.benchmarks.length && my >= g.padT) ? ri : -1;
        }
        s6.matrixHoverMetricIdx = -1;
        let best = -1, bestScore = Infinity;
        for (let i = 0; i < s6.atlasNodes.length; i++) {
          const n = s6.atlasNodes[i];
          const d = Math.hypot(mx - n.x, my - n.y);
          const hitR = Math.max(n.r + 4, 11);
          if (d <= hitR) {
            // Prefer smaller foreground bubbles drawn on top, then closer center
            const score = n.r * 0.45 + d;
            if (score < bestScore) { best = i; bestScore = score; }
          }
        }
        return best;
      };
      atlasCanvas.addEventListener('mousemove', e => {
        const hit = hitTest(e.clientX, e.clientY);
        const changed = hit !== s6.hoveredBenchIdx;
        s6.hoveredBenchIdx = hit;
        if (hit >= 0) s6.spotlightIdx = hit;
        atlasCanvas.style.cursor = hit >= 0 ? 'pointer' : 'default';
        updateAtlasTooltip(e.clientX, e.clientY);
        if (changed) renderAtlasSpotlight();
        if (s6.atlasMode === 'matrix') paintAtlasCanvas();
      });
      atlasCanvas.addEventListener('mouseleave', () => {
        s6.hoveredBenchIdx = -1;
        s6.matrixHoverMetricIdx = -1;
        updateAtlasTooltip(0, 0);
        if (s6.atlasMode === 'matrix') paintAtlasCanvas();
      });
      atlasCanvas.addEventListener('click', e => {
        const hit = hitTest(e.clientX, e.clientY);
        if (hit >= 0) {
          s6.spotlightIdx = hit;
          renderAtlasSpotlight();
          const b = s6.benchmarks[hit];
          if (b?.citeId && s6.papersById[b.citeId] && typeof window.openPaperModal === 'function') {
            window.openPaperModal(b.citeId);
          }
        }
      });
    }

    document.querySelectorAll('#sec6RadarFilters .sel-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        s6.radarFilter = btn.dataset.rf;
        syncStaticLabels();
        renderRadarStudio();
      });
    });
    document.getElementById('sec6TourBtn')?.addEventListener('click', () => {
      s6.autoTour = !s6.autoTour;
      s6.autoTourTimer = 0;
      syncRadarTourBtn();
    });
    bindRadarHover();

    const tableWrap = document.querySelector('#panel-bench .s6-full-table-wrap');
    if (tableWrap) {
      tableWrap.addEventListener('scroll', syncTableScrollFade, { passive: true });
      window.addEventListener('resize', syncTableScrollFade, { passive: true });
    }

    // Native redesign-1220 theme & language events
    window.addEventListener('mm:themechange', () => {
      paintAtlasCanvas();
      renderRadarSvg();
    });
    window.addEventListener('mm:langchange', () => {
      window.__syncSec6Lang();
    });
  }

  window.initSection6Studio = function initSection6Studio() {
    const sec = document.getElementById('evaluation');
    if (!sec) return;
    if (reducedMotion()) {
      s6.playing = false;
      s6.autoCycle = false;
      s6.autoTour = false;
    }
    bindEvents();
    syncStaticLabels();
    renderGuideTable();
    renderArenaTelemetry();
    loadScenarioMedia(false);
    renderRadarStudio();

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        const nowVis = entries.some(en => en.isIntersecting);
        s6.visible = nowVis;
        const v = document.getElementById('sec6DiagVideo');
        if (v) {
          if (nowVis && s6.playing && !reducedMotion()) {
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else if (!nowVis) {
            v.pause();
          }
        }
      }, { rootMargin: '200px 0px' });
      io.observe(sec);
    } else {
      s6.visible = true;
    }
    if (!s6.rafId) s6.rafId = requestAnimationFrame(tick);
  };

  window.__refreshSec6Benchmarks = function (benchmarks, papersById) {
    s6.benchmarks = Array.isArray(benchmarks) ? benchmarks : [];
    s6.papersById = papersById || {};
    syncStaticLabels();
    refreshAtlasAndTable();
    renderRadarStudio();
  };

  window.__syncSec6Lang = function () {
    s6.lastActiveEventIdx = -1;
    syncStaticLabels();
    renderArenaTelemetry();
    syncVideoUI();
    refreshAtlasAndTable();
    renderRadarStudio();
  };

  window.__syncSec6Theme = function () {
    paintAtlasCanvas();
    renderRadarSvg();
  };
})();
