/* ============================================================================
   SECTION 6 — BENCHMARKS & EVALUATION INTERACTIVE STUDIO
   Adapted for redesign-1220 (decluttered typography & Grid Light/Dark themes)
   1. 5-Case Real-3DGS Diagnostic Theater (Binary SR vs. 5-Dim Telemetry)
   2. Benchmark Constellation / 39×11 Heatmap + 11-Metric Spectrum + Full Table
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
    Wheeled:     { color: '#3b5bdb', en: 'Wheeled',     zh: '轮式' },
    Bipedal:     { color: '#795bd4', en: 'Bipedal',     zh: '双足人形' },
    Quadrupedal: { color: '#0f766e', en: 'Quadrupedal', zh: '四足' },
    Mixed:       { color: '#d97706', en: 'Mixed',       zh: '多本体混合' },
  };

  const FAMILY_META = {
    'Agent':                { color: '#4f46e5', en: 'Agent',                zh: '智能体' },
    'Hybrid system':        { color: '#10b981', en: 'Hybrid system',        zh: '混合系统' },
    'WAM':                  { color: '#ea580c', en: 'WAM',                  zh: 'WAM' },
    'VLA':                  { color: '#3b82f6', en: 'VLA',                  zh: 'VLA' },
    'Other learned policy': { color: '#eab308', en: 'Other learned policy', zh: '其他策略' },
  };

  const RADAR_AXES = [
    {
      key: 'ap',
      code: '(b)',
      en: 'Active Perception',
      zh: '主动感知',
      shortEn: 'Active\nPerception',
      shortZh: '主动感知',
      bench: 'RMMBench',
      citeId: 'sec5li2026rmmbench',
      ifaceEn: 'Discrete skills',
      ifaceZh: '离散技能原语',
      headToHead: false,
      bestAgent: 40.0,
      bestNonAgent: null,
      entries: [
        { rank: 1, name: 'GPT-6-Astra',         family: 'Agent', group: 'agent', sr: 40.00 },
        { rank: 2, name: 'Gemini-3-Flash',      family: 'Agent', group: 'agent', sr: 21.11 },
        { rank: 3, name: 'Gemini-3-Pro',        family: 'Agent', group: 'agent', sr: 17.78 },
        { rank: 4, name: 'Doubao-SEED-2.0-Pro', family: 'Agent', group: 'agent', sr: 11.11 },
        { rank: 5, name: 'Gemini-2.5-Pro',      family: 'Agent', group: 'agent', sr: 10.00 },
      ],
      insightTitle: ['Map Removal Ablation (−8.9 pp)', '移除 BEV 地图消融（−8.9%）'],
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
      en: 'Spatiotemporal Memory',
      zh: '时空记忆',
      shortEn: 'Memory',
      shortZh: '时空记忆',
      bench: 'RoboCasa-Mem',
      citeId: 'sec5chen2026robocasamem',
      ifaceEn: '13-D actions @ 20 Hz',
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
      insightTitle: ['Single-Task Skew: TempReport Effect', '单项驱动：移除 TempReport 差距缩至 1%'],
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
      en: 'Fine Manipulation',
      zh: '精细操作',
      shortEn: 'Fine\nManipulation',
      shortZh: '精细操作',
      bench: 'HumanoidDojo-Dex',
      citeId: 'sec5guo2026humanoiddojo',
      ifaceEn: 'SONIC + Wuji Hand',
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
      insightTitle: ['Per-Task Cliff (6 Policies Pooled)', '任务悬崖（六策略汇总）'],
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
      en: 'Whole-Body Coordination',
      zh: '全身协调',
      shortEn: 'Whole-Body\nCoordination',
      shortZh: '全身协调',
      bench: 'LocoMan',
      citeId: 'sec5zhu2026locoman',
      ifaceEn: 'SONIC motion tokens',
      ifaceZh: 'SONIC 运动令牌',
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
      insightTitle: ['Posture Cliff: Cart Push vs. Kneeling Rise', '姿态悬崖：推车 ≥90% vs. 跪地起身 <10%'],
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
      en: 'Human–Robot Interaction',
      zh: '人机交互',
      shortEn: 'Human–Robot\nInteraction',
      shortZh: '人机交互',
      bench: 'Habitat 3.0',
      citeId: 'sec6puig2024habitat3',
      ifaceEn: 'Oracle vs. learned skills',
      ifaceZh: '理想技能 vs. 学习技能',
      headToHead: false,
      bestAgent: null,
      bestNonAgent: 71.79,
      entries: [
        { rank: 1, name: 'Plan-Pop3',    family: 'Other learned policy', group: 'nonagent', sr: 71.79 },
        { rank: 2, name: 'Plan-Pop4',    family: 'Other learned policy', group: 'nonagent', sr: 71.32 },
        { rank: 3, name: 'Plan-Pop2',    family: 'Other learned policy', group: 'nonagent', sr: 70.23 },
        { rank: 4, name: 'Learn-Single', family: 'Other learned policy', group: 'nonagent', sr: 50.94 },
        { rank: 5, name: 'Plan-Pop1',    family: 'Other learned policy', group: 'nonagent', sr: 50.44 },
      ],
      insightTitle: ['Oracle-to-Learned Drop (−50.4 pp)', '底层技能退化（−50.4%）与伙伴切换反转'],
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
      en: 'Generalization',
      zh: '泛化',
      shortEn: 'Generalization',
      shortZh: '泛化',
      bench: 'EBench Mix',
      citeId: 'sec5gao2026ebench',
      ifaceEn: 'Policy actions vs. waypoints',
      ifaceZh: '端到端动作 vs. 路点控制',
      headToHead: true,
      bestAgent: 46.2,
      bestNonAgent: 44.6,
      entries: [
        { rank: 1, name: 'GPT-6-Astra (direct)', family: 'Agent', group: 'agent',    sr: 46.2 },
        { rank: 2, name: 'OpenWAM-α',           family: 'WAM',   group: 'nonagent', sr: 44.6 },
        { rank: 2, name: 'InternW0-∆',          family: 'WAM',   group: 'nonagent', sr: 44.6 },
        { rank: 4, name: 'π0.5',                family: 'VLA',   group: 'nonagent', sr: 34.6 },
        { rank: 5, name: 'Qwen-RobotManip',     family: 'VLA',   group: 'nonagent', sr: 33.8 },
      ],
      // Sec. 5 (21 Dec): Background-only vs. Mix (objects + background + wording), EBench Tab. B.4.
      insightTitle: ['Background-only lead reverses under Mix', '仅换背景时的领先在组合变化下反转'],
      insightBars: [
        { lbl: ['OpenWAM-α · Background', 'OpenWAM-α · 仅换背景'], val: 61.5, tone: 'policy' },
        { lbl: ['OpenWAM-α · Mix (−16.9 pp)', 'OpenWAM-α · 组合变化（−16.9）'], val: 44.6, tone: 'warn' },
        { lbl: ['GPT-6-Astra · Background', 'GPT-6-Astra · 仅换背景'], val: 50.8, tone: 'muted' },
        { lbl: ['GPT-6-Astra · Mix (−4.6 pp)', 'GPT-6-Astra · 组合变化（−4.6）'], val: 46.2, tone: 'agent' },
      ],
    },
    {
      key: 'lhp',
      code: '(a)',
      en: 'Long-Horizon Planning',
      zh: '长程规划',
      shortEn: 'Long-Horizon\nPlanning',
      shortZh: '长程规划',
      bench: 'BEHAVIOR-1K 2026',
      citeId: 'sec4li2023behavior1k',
      ifaceEn: 'Action vectors / chunks',
      ifaceZh: '动作向量 / 动作块',
      headToHead: true,
      bestAgent: 48.2,
      bestNonAgent: 41.2,
      entries: [
        { rank: 1, name: 'The North Star', family: 'Hybrid system', group: 'agent',    sr: 48.2 },
        { rank: 2, name: 'IF1001',         family: 'WAM',           group: 'nonagent', sr: 41.2 },
        { rank: 3, name: 'Cyber',          family: 'WAM',           group: 'nonagent', sr: 39.6 },
        { rank: 4, name: 'Anyverse',       family: 'Hybrid system', group: 'agent',    sr: 32.0 },
        { rank: 5, name: 'Autolab',        family: 'WAM',           group: 'nonagent', sr: 30.9 },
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
      video: 'assets/videos/mm-01-tray.mp4?v=fig9',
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
      video: 'assets/videos/mm-02-cart.mp4?v=fig9',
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
      video: 'assets/videos/mm-03-dishwasher.mp4?v=orig3',
      duration: 5.5625,
      en: '3 · Safety',
      leftEn: 'Fixed Initial Stance',
      rightEn: 'Straight Retreat & Pitch Ctrl',
      headlineDiag: 'Safety Violation — Fixed stance breaches clearance at 1.72s; coordinated retreat opens cleanly (7/41 assess collisions).',
      headlineBin: 'Without collision telemetry, forcing an articulated door open masks physical safety breaches.',
      events: [
        { t: 0.00, en: 'Grip handle' },
        { t: 0.90, en: 'Begin opening' },
        { t: 1.72, en: 'Safety line breached', alert: true },
        { t: 4.67, en: 'Straight retreat · full open' },
        { t: 5.44, en: 'Release & retract' },
      ],
      aTitle: 'Left · Fixed-Stance Baseline',
      bTitle: 'Right · Coordinated Step-Back',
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
      video: 'assets/videos/mm-04-peg.mp4?v=fig9',
      duration: 8.40,
      en: '4 · Accuracy',
      leftEn: 'Coarse Stop · Rim Jam',
      rightEn: 'Whole-Body Coaxial Align',
      headlineDiag: 'Spatial Accuracy — 46 mm base drift jams the pin on the housing; whole-body trim seats it within 1.5 mm (7/41 assess spatial acc.).',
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
      video: 'assets/videos/mm-05-adapt.mp4?v=fig9',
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
    atlasMode: 'embodiment',
    embFilter: 'ALL',
    settingFilter: 'ALL',
    selectedMetrics: new Set(),
    metricMode: 'covered',
    metricLogic: 'all',
    pickedBenchNames: new Set(),
    pickedOnly: false,
    searchQuery: '',
    sortBy: 'default',
    tableDetail: 'all11',
    hoveredBenchIdx: -1,
    spotlightIdx: -1,
    matrixHoverMetricIdx: -1,
    atlasNodes: [],
    activeAxis: 6,
    radarFilter: 'all',
    autoTour: true,
    autoTourTimer: 0,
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

    const leftHud = document.getElementById('sec6VhudLeft');
    const rightHud = document.getElementById('sec6VhudRight');
    const leftIsGood = Boolean(sc.leftGood);
    if (leftHud) {
      leftHud.textContent = `LEFT · ${sc.leftEn}`;
      leftHud.classList.toggle('is-warn', !binary && !leftIsGood);
      leftHud.classList.toggle('is-right', !binary && leftIsGood);
    }
    if (rightHud) {
      rightHud.textContent = `RIGHT · ${sc.rightEn}`;
    }

    const strip = document.getElementById('sec6BinaryBanner');
    if (strip) {
      strip.classList.toggle('is-binary', binary);
      strip.innerHTML = binary
        ? `<span class="s6-diag-badge is-warn">BINARY SR</span><span>${escHtml(sc.headlineBin)}</span>`
        : `<span class="s6-diag-badge is-good">5-DIM</span><span>${escHtml(sc.headlineDiag)}</span>`;
    }

    const renderList = (elId, title, items, isRunA) => {
      const box = document.getElementById(elId);
      if (!box) return;
      const badge = binary
        ? (isRunA && !sc.aBinaryOk
          ? `<span class="s6-verdict fail">FAIL</span>`
          : `<span class="s6-verdict good">✓ SR 100%</span>`)
        : (isRunA && !leftIsGood
          ? `<span class="s6-verdict fail">✕ ISSUE</span>`
          : (isRunA && leftIsGood
            ? `<span class="s6-verdict good">✓ SOURCE</span>`
            : `<span class="s6-verdict good">✓ COORDINATED</span>`));
      box.innerHTML = `
        <div class="s6-tm-head">
          <span class="s6-tm-title">${escHtml(title)}</span>
          ${badge}
        </div>
        <div class="s6-tm-bars">
          ${items.map((m, idx) => {
            const masked = binary && idx > 0;
            const valText = masked ? '—' : m.text;
            const barW = masked ? 0 : m.v;
            const tone = masked ? 'masked' : m.tone;
            return `
              <div class="s6-tm-row ${masked ? 'is-masked' : ''}">
                <span class="s6-tm-lbl">${escHtml(m.en)}</span>
                <span class="s6-tm-track"><span class="s6-tm-fill tone-${tone}" style="width:${barW}%"></span></span>
                <span class="s6-tm-val tone-${tone}">${escHtml(valText)}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    };
    renderList('sec6TelemetryA', sc.aTitle, sc.metricsA, true);
    renderList('sec6TelemetryB', sc.bTitle, sc.metricsB, false);

    const rail = document.getElementById('sec6EventRail');
    if (rail) {
      rail.innerHTML = sc.events.map((ev, idx) => `
        <button type="button" class="s6-ev-btn${ev.alert ? ' is-alert' : ''}" data-ev-idx="${idx}" data-ev-t="${ev.t}">
          <small>${ev.t.toFixed(1)}s</small>
          <span>${escHtml(ev.en)}</span>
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
        evHud.textContent = `${ev.t.toFixed(1)}s · ${ev.en}`;
        evHud.classList.toggle('is-alert', Boolean(ev.alert) && s6.lens !== 'binary');
      }
      document.querySelectorAll('#sec6EventRail .s6-ev-btn').forEach((btn, idx) => {
        btn.classList.toggle('is-active', idx === activeIdx);
      });
    }
  }

  /* ==========================================================================
     MODULE 2: BENCHMARK CONSTELLATION / HEATMAP + 11-METRIC SPECTRUM + TABLE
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
          <div class="s6-ms-items">
            ${defs.map(m => {
              const cnt = pool.filter(b => b.metrics?.[m.key] === 'full').length;
              const miss = pool.length - cnt;
              const showCnt = s6.metricMode === 'covered' ? cnt : miss;
              const pct = Math.round((showCnt / denom) * 100);
              const active = s6.selectedMetrics.has(m.key);
              return `
                <button type="button" class="s6-ms-pill${active ? ' is-active' : ''}${m.alert ? ' is-alert' : ''}"
                  data-mkey="${m.key}" aria-pressed="${active}" style="--mc:${m.color}">
                  <span class="s6-ms-top">
                    <span class="s6-ms-name">${escHtml(zh ? m.zh : m.en)}</span>
                    <span class="s6-ms-cnt">${showCnt}<small>/${pool.length}</small></span>
                  </span>
                  <span class="s6-ms-bar"><span style="width:${pct}%"></span></span>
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
        else defs.forEach(m => s6.selectedMetrics.add(m.key));
        refreshAtlasAndTable();
      });
    });

    el.querySelectorAll('.s6-ms-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.mkey;
        if (s6.selectedMetrics.has(key)) s6.selectedMetrics.delete(key);
        else s6.selectedMetrics.add(key);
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
      titleEl.innerHTML = `${zh ? `全部 ${s6.benchmarks.length} 个基准` : `All ${s6.benchmarks.length} Benchmarks`}${nPicked > 0 ? `<span class="s6-picker-badge">${nPicked}/${s6.benchmarks.length}</span>` : ''}`;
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
          <div class="s6-picker-glabel" style="--gc:${meta.color}">${escHtml(zh ? meta.zh : meta.en)} (${items.length})</div>
          <div class="s6-picker-chips">
            ${items.map(({ b, i }) => {
              const sel = s6.pickedBenchNames.has(b.name);
              const match = matchesBenchFilters(b, true, false);
              const cov = benchMetricCount(b);
              return `
                <button type="button" class="s6-pick-chip${sel ? ' is-selected' : ''}${!match && !sel ? ' is-dim' : ''}"
                  data-bname="${escHtml(b.name)}" data-bidx="${i}" aria-pressed="${sel}" style="--gc:${meta.color}"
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
    const padL = 94, padR = 26, padT = 22, padB = 34;
    const plotW = Math.max(120, W - padL - padR);
    const plotH = Math.max(120, H - padT - padB);
    const years = ['2021', '2023', '2024', '2025', '2026'];
    const embs = ['Wheeled', 'Bipedal', 'Quadrupedal', 'Mixed'];

    const buckets = new Map();
    const list = s6.benchmarks.map((b, i) => {
      const yi = Math.max(0, years.indexOf(String(b.year)));
      const cov = benchMetricCount(b);
      const rowKey = s6.atlasMode === 'embodiment' ? embs.indexOf(b.embodiment) : cov;
      const bk = `${yi}:${rowKey}`;
      if (!buckets.has(bk)) buckets.set(bk, []);
      buckets.get(bk).push(i);
      return { i, yi, cov, rowKey, bk };
    });

    const targets = new Array(s6.benchmarks.length);
    for (const item of list) {
      const grp = buckets.get(item.bk);
      const pos = grp.indexOf(item.i);
      const n = grp.length;
      const colCenter = padL + (item.yi === 4 ? plotW * 0.87 : plotW * (0.07 + item.yi * 0.18));

      let baseY;
      if (s6.atlasMode === 'embodiment') {
        baseY = padT + ((item.rowKey + 0.5) / embs.length) * plotH;
      } else {
        const norm = clamp01((item.cov - 1) / 6);
        baseY = padT + (1 - norm) * (plotH - 22) + 11;
      }

      let dx = 0, dy = 0;
      if (n > 1) {
        const cols = n <= 3 ? n : Math.min(4, Math.ceil(Math.sqrt(n * 1.4)));
        const rows = Math.ceil(n / cols);
        const c = pos % cols;
        const r = Math.floor(pos / cols);
        const spX = item.yi === 4 ? Math.min(28, (plotW * 0.25) / cols) : 22;
        const spY = s6.atlasMode === 'embodiment' ? Math.min(20, (plotH / 4.8) / Math.max(rows, 1)) : 18;
        dx = (c - (cols - 1) / 2) * spX;
        dy = (r - (rows - 1) / 2) * spY;
      }
      const r = 5.6 + Math.min(item.cov, 7) * 0.72;
      targets[item.i] = { x: colCenter + dx, y: baseY + dy, r };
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
      ctx.fillStyle = isColHot ? m.color : muted;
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
      ctx.fillStyle = m.alert ? m.color : ink;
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
    const muted = dark ? '#90A0B8' : '#59677B';
    const ink = dark ? '#E8EEF8' : '#17233C';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const padL = 94, padR = 26, padT = 22, padB = 34;
    const plotW = Math.max(120, W - padL - padR);
    const plotH = Math.max(120, H - padT - padB);
    const years = ['2021', '2023', '2024', '2025', '2026'];
    const embs = ['Wheeled', 'Bipedal', 'Quadrupedal', 'Mixed'];

    years.forEach((yr, yi) => {
      const x = padL + (yi === 4 ? plotW * 0.87 : plotW * (0.07 + yi * 0.18));
      if (yi === 4) {
        ctx.fillStyle = dark ? 'rgba(157,178,255,0.06)' : 'rgba(66,99,235,0.045)';
        ctx.fillRect(x - plotW * 0.135, padT - 6, plotW * 0.27, plotH + 12);
      }
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(x, padT - 4);
      ctx.lineTo(x, padT + plotH + 4);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = yi === 4 ? '700 11.5px "Geist Mono", monospace' : '500 11px "Geist Mono", monospace';
      ctx.fillStyle = yi === 4 ? (dark ? '#9DB2FF' : '#294CC8') : muted;
      ctx.textAlign = 'center';
      const cnt = s6.benchmarks.filter(b => String(b.year) === yr).length;
      ctx.fillText(`${yr} (${cnt})`, x, H - 12);
    });

    if (s6.atlasMode === 'embodiment') {
      embs.forEach((e, idx) => {
        const y = padT + ((idx + 0.5) / embs.length) * plotH;
        ctx.strokeStyle = lineCol;
        ctx.beginPath();
        ctx.moveTo(padL - 4, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();

        ctx.font = '600 11px "Mona Sans", "PingFang SC", sans-serif';
        ctx.fillStyle = EMB_META[e].color;
        ctx.textAlign = 'right';
        ctx.fillText(zh ? EMB_META[e].zh : EMB_META[e].en, padL - 12, y + 4);
      });
    } else {
      [1, 3, 5, 7].forEach(v => {
        const norm = (v - 1) / 6;
        const y = padT + (1 - norm) * (plotH - 22) + 11;
        ctx.strokeStyle = lineCol;
        ctx.beginPath();
        ctx.moveTo(padL - 4, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();
        ctx.font = '500 10.5px "Geist Mono", monospace';
        ctx.fillStyle = muted;
        ctx.textAlign = 'right';
        ctx.fillText(`${v}/11`, padL - 10, y + 4);
      });
    }

    const matchedIdx = [];
    s6.benchmarks.forEach((b, i) => { if (matchesBenchFilters(b, true)) matchedIdx.push(i); });

    if ((s6.selectedMetrics.size > 0 || s6.pickedBenchNames.size > 1 || s6.hoveredBenchIdx >= 0) && matchedIdx.length > 1 && matchedIdx.length <= 16) {
      const firstKey = Array.from(s6.selectedMetrics)[0];
      const linkColor = firstKey
        ? (METRIC_DEFS.find(m => m.key === firstKey)?.color || '#4263EB')
        : EMB_META[s6.benchmarks[s6.hoveredBenchIdx]?.embodiment]?.color || '#4263EB';
      ctx.strokeStyle = linkColor;
      ctx.globalAlpha = dark ? 0.30 : 0.22;
      ctx.lineWidth = 1.2;
      for (let a = 0; a < matchedIdx.length - 1; a++) {
        const n1 = s6.atlasNodes[matchedIdx[a]];
        const n2 = s6.atlasNodes[matchedIdx[a + 1]];
        const mx = (n1.x + n2.x) / 2;
        const my = (n1.y + n2.y) / 2 - 14;
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.quadraticCurveTo(mx, my, n2.x, n2.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const pulse = reducedMotion() ? 0 : (Math.sin(s6.scanPhase * 3.2) * 0.5 + 0.5);
    s6.benchmarks.forEach((b, i) => {
      const node = s6.atlasNodes[i];
      const active = matchesBenchFilters(b, true);
      const picked = s6.pickedBenchNames.has(b.name);
      const hovered = i === s6.hoveredBenchIdx;
      const meta = EMB_META[b.embodiment] || { color: '#64748b' };
      const hasSafety = b.metrics?.collision === 'full' || b.metrics?.stability === 'full';

      ctx.save();
      ctx.globalAlpha = active || picked ? 1 : 0.16;

      if ((hovered || picked || (active && s6.selectedMetrics.size > 0)) && !reducedMotion()) {
        ctx.strokeStyle = picked ? '#d97706' : meta.color;
        ctx.globalAlpha = hovered || picked ? 0.72 : 0.22 + pulse * 0.18;
        ctx.lineWidth = hovered || picked ? 2.1 : 1.2;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + (hovered || picked ? 6 : 3 + pulse * 3), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = active || picked ? 1 : 0.16;
      }

      if (b.setting === 'S+R' || b.setting === 'R') {
        ctx.strokeStyle = b.setting === 'R' ? '#e11d48' : meta.color;
        ctx.lineWidth = b.setting === 'R' ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r + 2.6, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = meta.color;
      ctx.beginPath();
      ctx.arc(node.x, node.y, hovered ? node.r + 1.5 : node.r, 0, Math.PI * 2);
      ctx.fill();

      if (hasSafety) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(node.x, node.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (hovered || (active && matchedIdx.length <= 10)) {
        ctx.font = hovered ? '700 11px "Mona Sans", sans-serif' : '500 9.5px "Mona Sans", sans-serif';
        ctx.fillStyle = ink;
        ctx.textAlign = 'center';
        ctx.fillText(b.name, node.x, node.y - node.r - 5);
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
      .map(m => `<span class="s6-tip-chip" style="--mc:${m.color}">${escHtml(zh ? m.zh : m.en)}</span>`).join('');
    tip.innerHTML = `
      <div class="s6-tip-head">
        <strong>${escHtml(b.name)}</strong>
        <span class="s6-tip-yr">${escHtml(b.year)} · ${escHtml(b.setting)}</span>
      </div>
      <div class="s6-tip-meta">
        <span style="color:${meta.color};font-weight:600">${escHtml(zh ? meta.zh : meta.en)}</span>
        <span>${zh ? '任务' : 'Tasks'}: ${escHtml(b.tasks)}</span>
        <span>${zh ? '场景' : 'Scenes'}: ${escHtml(b.scenes)}</span>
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
      embWrap.innerHTML = embs.map(e => {
        const lbl = e === 'ALL' ? (zh ? `全部本体 (${s6.benchmarks.length})` : `All (${s6.benchmarks.length})`) : (zh ? (EMB_META[e]?.zh || e) : (EMB_META[e]?.en || e));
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
    if (s6.sortBy === 'year') {
      rows = [...rows].sort((a, b) => Number(b.year) - Number(a.year) || benchMetricCount(b) - benchMetricCount(a));
    } else if (s6.sortBy === 'coverage') {
      rows = [...rows].sort((a, b) => benchMetricCount(b) - benchMetricCount(a) || Number(b.year) - Number(a.year));
    }

    const tableEl = document.querySelector('#panel-bench .clean-table');
    const isAll11 = s6.tableDetail === 'all11';
    if (tableEl) tableEl.classList.toggle('is-all11', isAll11);

    const dims = [
      { key: 'comp',  en: 'Comp.',  zh: '完成', keys: ['success', 'progress'] },
      { key: 'eff',   en: 'Eff.',   zh: '效率', keys: ['time', 'distance', 'cost'] },
      { key: 'safe',  en: 'Safe.',  zh: '安全', keys: ['collision', 'stability'] },
      { key: 'acc',   en: 'Acc.',   zh: '准确', keys: ['position', 'decision'] },
      { key: 'adapt', en: 'Adapt.', zh: '适应', keys: ['generalization', 'robustness'] },
    ];
    const activeCols = isAll11
      ? METRIC_DEFS.map(m => ({ key: m.key, group: m.group, en: m.shortEn, zh: m.shortZh, fullEn: m.en, fullZh: m.zh, keys: [m.key], color: m.color }))
      : dims;

    const thead = document.getElementById('sec6BenchThead');
    if (thead) {
      const allRowsPicked = rows.length > 0 && rows.every(r => s6.pickedBenchNames.has(r.name));
      if (isAll11) {
        const gCells = dims.map(d => {
          const allOn = d.keys.every(k => s6.selectedMetrics.has(k));
          return `<th colspan="${d.keys.length}" class="td-c s6-grp-sep"><button type="button" class="s6-th-btn${allOn ? ' is-active' : ''}" data-th-grp="${d.key}">${escHtml(zh ? d.zh : d.en)} (${d.keys.length})</button></th>`;
        }).join('');
        const subCells = activeCols.map((c, idx) => {
          const prevGrp = idx > 0 ? activeCols[idx - 1].group : null;
          const sep = idx === 0 || c.group !== prevGrp ? ' s6-grp-sep' : '';
          const act = s6.selectedMetrics.has(c.key);
          return `<th class="td-c${sep}"><button type="button" class="s6-th-btn${act ? ' is-active' : ''}" data-th-mkey="${c.key}" style="${act ? '' : `color:${c.color}`}" title="${escHtml(zh ? c.fullZh : c.fullEn)}">${escHtml(zh ? c.zh : c.en)}</button></th>`;
        }).join('');
        thead.innerHTML = `
          <tr class="s6-th-groups">
            <th rowspan="2" class="td-c" style="width:28px;"><input type="checkbox" class="s6-row-chk" id="sec6ChkAll" ${allRowsPicked ? 'checked' : ''} aria-label="${zh ? '全选' : 'Select visible rows'}" /></th>
            <th rowspan="2">${zh ? '本体' : 'Embodiment'}</th>
            <th rowspan="2">${zh ? `评测基准 (${s6.benchmarks.length})` : `Benchmark (${s6.benchmarks.length})`}</th>
            <th rowspan="2" class="td-c">${zh ? '年份' : 'Year'}</th>
            <th rowspan="2" class="td-c">${zh ? '环境' : 'Set'}</th>
            <th rowspan="2" class="td-c">${zh ? '任务' : 'Tasks'}</th>
            <th rowspan="2" class="td-c">${zh ? '场景' : 'Scenes'}</th>
            <th rowspan="2" class="td-c">${zh ? '覆盖' : 'Score'}</th>
            ${gCells}
          </tr>
          <tr class="s6-th-sub">${subCells}</tr>
        `;
      } else {
        const gCells = dims.map(d => {
          const allOn = d.keys.every(k => s6.selectedMetrics.has(k));
          return `<th class="td-c"><button type="button" class="s6-th-btn${allOn ? ' is-active' : ''}" data-th-grp="${d.key}">${escHtml(zh ? d.zh : d.en)}</button></th>`;
        }).join('');
        thead.innerHTML = `
          <tr>
            <th class="td-c" style="width:28px;"><input type="checkbox" class="s6-row-chk" id="sec6ChkAll" ${allRowsPicked ? 'checked' : ''} aria-label="${zh ? '全选' : 'Select visible rows'}" /></th>
            <th>${zh ? '本体' : 'Embodiment'}</th>
            <th>${zh ? `评测基准 (${s6.benchmarks.length})` : `Benchmark (${s6.benchmarks.length})`}</th>
            <th class="td-c">${zh ? '年份' : 'Year'}</th>
            <th class="td-c">${zh ? '环境' : 'Setting'}</th>
            <th class="td-c">${zh ? '任务数' : 'Tasks'}</th>
            <th class="td-c">${zh ? '场景数' : 'Scenes'}</th>
            <th class="td-c">${zh ? '覆盖' : 'Score'}</th>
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
      thead.querySelectorAll('[data-th-grp]').forEach(btn => {
        btn.addEventListener('click', () => {
          const g = btn.dataset.thGrp;
          const keys = METRIC_DEFS.filter(m => m.group === g).map(m => m.key);
          const allOn = keys.every(k => s6.selectedMetrics.has(k));
          if (allOn) keys.forEach(k => s6.selectedMetrics.delete(k));
          else keys.forEach(k => s6.selectedMetrics.add(k));
          refreshAtlasAndTable();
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
      tbody.innerHTML = `<tr><td colspan="${8 + activeCols.length}" style="text-align:center;padding:24px;color:var(--muted);">${zh ? '无匹配评测基准' : 'No matching benchmarks.'}</td></tr>`;
      return;
    }

    tbody.innerHTML = rows.map(b => {
      const origIdx = s6.benchmarks.indexOf(b);
      const cov = benchMetricCount(b);
      const picked = s6.pickedBenchNames.has(b.name);
      const embMeta = EMB_META[b.embodiment] || { color: 'var(--muted)', en: b.embodiment, zh: b.embodiment };
      const dimCells = activeCols.map((d, ci) => {
        const hit = d.keys.some(k => b.metrics?.[k] === 'full');
        const breakdown = d.keys.map(k => {
          const md = METRIC_DEFS.find(m => m.key === k);
          const nm = md ? (zh ? md.zh : md.en) : k;
          return `${nm}: ${b.metrics?.[k] === 'full' ? '✓' : '✗'}`;
        }).join(' · ');
        const prevGrp = ci > 0 ? activeCols[ci - 1].group : null;
        const sep = isAll11 && (ci === 0 || d.group !== prevGrp) ? ' s6-grp-sep' : '';
        const dotStyle = hit && d.color ? ` style="background:${d.color};border-color:${d.color}"` : '';
        return `<td class="td-c${sep}" data-label="${escHtml(zh ? d.zh : d.en)}"><span class="cov-dot cov-${hit ? 'full' : 'none'}"${dotStyle} role="img" aria-label="${escHtml(breakdown)}" title="${escHtml(breakdown)}"></span></td>`;
      }).join('');
      const hasPaper = b.citeId && s6.papersById[b.citeId];
      const cls = [origIdx === s6.spotlightIdx ? 'is-spotlit' : '', picked ? 'is-picked' : ''].filter(Boolean).join(' ');
      return `
        <tr data-bidx="${origIdx}" data-bname="${escHtml(b.name)}"${cls ? ` class="${cls}"` : ''}>
          <td class="td-c"><input type="checkbox" class="s6-row-chk" data-pick-row="${escHtml(b.name)}" ${picked ? 'checked' : ''} aria-label="${escHtml(b.name)}" /></td>
          <td style="white-space:nowrap;font-size:11.6px;"><span class="s6-emb-dot" style="background:${embMeta.color}"></span>${escHtml(zh ? embMeta.zh : embMeta.en)}</td>
          <td style="white-space:nowrap;">${hasPaper
            ? `<button type="button" class="ref-link" onclick="openPaperModal('${b.citeId}')">${escHtml(b.name)}</button>`
            : `<strong>${escHtml(b.name)}</strong>`}</td>
          <td class="td-c table-number">${escHtml(b.year)}</td>
          <td class="td-c table-number"><span class="s6-set-pill set-${b.setting === 'R' ? 'r' : (b.setting === 'S+R' ? 'sr' : 's')}">${escHtml(b.setting)}</span></td>
          <td class="td-c table-number">${escHtml(b.tasks)}</td>
          <td class="td-c table-number">${escHtml(b.scenes)}</td>
          <td class="td-c table-number"><span class="s6-cov-mini"><i style="width:${Math.round((cov / 11) * 100)}%"></i></span> <b>${cov}</b>/11</td>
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
      const sumCells = activeCols.map((d, ci) => {
        const cnt = rows.filter(r => d.keys.some(k => r.metrics?.[k] === 'full')).length;
        const prevGrp = ci > 0 ? activeCols[ci - 1].group : null;
        const sep = isAll11 && (ci === 0 || d.group !== prevGrp) ? ' s6-grp-sep' : '';
        return `<td class="td-c table-number${sep}" style="font-weight:700;color:var(--ink);">${cnt}</td>`;
      }).join('');
      tfoot.innerHTML = `<tr style="background:var(--panel);border-top:1.5px solid var(--stroke);">
        <td colspan="8" style="font-weight:700;color:var(--ink);font-size:12px;">${zh ? `覆盖基准数（共 ${rows.length} 项）` : `Total covered (of ${rows.length})`}</td>
        ${sumCells}
      </tr>`;
    }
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
          <span class="s6-spot-meta-pill" style="color:${meta.color};font-weight:700">${cov}/11</span>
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

  function refreshAtlasAndTable() {
    renderMetricSpectrum();
    renderBenchPicker();
    renderEnhancedBenchmarksTable();
    renderAtlasSpotlight();
    paintAtlasCanvas();
  }

  /* ==========================================================================
     MODULE 3: ANIMATED 7-AXIS CAPABILITY RADAR + 35-ENTRY LEADERBOARD
     ========================================================================== */

  function radarCoord(axisIdx, pct, cx, cy, maxR) {
    const angle = -Math.PI / 2 + (axisIdx * Math.PI * 2) / RADAR_AXES.length;
    const r = (clamp01(pct / 85) * maxR);
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), angle };
  }

  function entryMatchesRadarFilter(entry, axis) {
    const f = s6.radarFilter;
    if (f === 'all') return true;
    if (f === 'h2h') return axis.headToHead;
    if (f === 'agent') return entry.group === 'agent';
    if (f === 'nonagent') return entry.group === 'nonagent';
    return entry.family === f;
  }

  function renderRadarSvg() {
    const svg = document.getElementById('sec6RadarSvg');
    if (!svg) return;
    const zh = isZh();
    const dark = isDark();
    const cx = 230, cy = 205, maxR = 132;
    const levels = [20, 40, 60, 80];

    const ringStroke = dark ? 'rgba(148,163,184,0.18)' : 'rgba(23,35,60,0.11)';
    const ringFill = dark ? 'rgba(30,41,59,0.34)' : 'rgba(241,245,252,0.55)';
    const labelColor = dark ? '#C6D2E5' : '#17233C';
    const muted = dark ? '#90A0B8' : '#59677B';
    const agentStroke = dark ? '#9DB2FF' : '#4f46e5';
    const nonStroke = dark ? '#5ED0A5' : '#0f766e';

    let html = `<defs>
      <radialGradient id="s6RadarGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#4263EB" stop-opacity="${dark ? '0.16' : '0.09'}"/>
        <stop offset="100%" stop-color="#4263EB" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="s6SweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#4263EB" stop-opacity="0"/>
        <stop offset="100%" stop-color="#4263EB" stop-opacity="${dark ? '0.22' : '0.13'}"/>
      </linearGradient>
    </defs>`;

    html += `<circle cx="${cx}" cy="${cy}" r="${maxR + 6}" fill="url(#s6RadarGlow)"/>`;

    for (let li = levels.length - 1; li >= 0; li--) {
      const lv = levels[li];
      const pts = RADAR_AXES.map((_, i) => {
        const p = radarCoord(i, lv, cx, cy, maxR);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      html += `<polygon points="${pts}" fill="${li % 2 === 1 ? ringFill : 'none'}" stroke="${ringStroke}" stroke-width="1"/>`;
      const tick = radarCoord(0, lv, cx, cy, maxR);
      html += `<text x="${(tick.x + 5).toFixed(1)}" y="${(tick.y + 3).toFixed(1)}" fill="${muted}" font-size="9" font-family="Geist Mono, monospace">${lv}%</text>`;
    }

    const activeAngle = -Math.PI / 2 + (s6.activeAxis * Math.PI * 2) / RADAR_AXES.length;
    const halfStep = Math.PI / RADAR_AXES.length;
    const wx1 = cx + (maxR + 4) * Math.cos(activeAngle - halfStep);
    const wy1 = cy + (maxR + 4) * Math.sin(activeAngle - halfStep);
    const wx2 = cx + (maxR + 4) * Math.cos(activeAngle + halfStep);
    const wy2 = cy + (maxR + 4) * Math.sin(activeAngle + halfStep);
    html += `<path d="M ${cx} ${cy} L ${wx1.toFixed(1)} ${wy1.toFixed(1)} A ${maxR + 4} ${maxR + 4} 0 0 1 ${wx2.toFixed(1)} ${wy2.toFixed(1)} Z" fill="${dark ? 'rgba(157,178,255,0.13)' : 'rgba(66,99,235,0.08)'}" class="s6-radar-wedge"/>`;

    if (!reducedMotion()) {
      html += `<g class="s6-radar-sweep" style="transform-origin:${cx}px ${cy}px">
        <path d="M ${cx} ${cy} L ${cx} ${cy - maxR} A ${maxR} ${maxR} 0 0 1 ${(cx + maxR * 0.42).toFixed(1)} ${(cy - maxR * 0.90).toFixed(1)} Z" fill="url(#s6SweepGrad)"/>
      </g>`;
    }

    RADAR_AXES.forEach((ax, i) => {
      const tip = radarCoord(i, 85, cx, cy, maxR);
      const isAct = i === s6.activeAxis;
      const dimH2H = s6.radarFilter === 'h2h' && !ax.headToHead;
      html += `<line x1="${cx}" y1="${cy}" x2="${tip.x.toFixed(1)}" y2="${tip.y.toFixed(1)}"
        stroke="${isAct ? (dark ? '#9DB2FF' : '#4263EB') : ringStroke}"
        stroke-width="${isAct ? 1.8 : 1}" stroke-dasharray="${isAct ? '' : '3 3'}" opacity="${dimH2H ? 0.3 : 1}"/>`;
    });

    const showAgentEnv = s6.radarFilter === 'all' || s6.radarFilter === 'h2h' || s6.radarFilter === 'agent';
    const showNonAgentEnv = s6.radarFilter === 'all' || s6.radarFilter === 'h2h' || s6.radarFilter === 'nonagent';

    if (showNonAgentEnv) {
      const pts = RADAR_AXES.map((ax, i) => {
        const p = radarCoord(i, ax.bestNonAgent ?? 0, cx, cy, maxR);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      html += `<polygon points="${pts}" fill="${dark ? 'rgba(94,208,165,0.14)' : 'rgba(15,118,110,0.12)'}" stroke="${nonStroke}" stroke-width="2.1" class="s6-env-poly"/>`;
    }
    if (showAgentEnv) {
      const pts = RADAR_AXES.map((ax, i) => {
        const p = radarCoord(i, ax.bestAgent ?? 0, cx, cy, maxR);
        return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      }).join(' ');
      html += `<polygon points="${pts}" fill="${dark ? 'rgba(157,178,255,0.12)' : 'rgba(79,70,229,0.10)'}" stroke="${agentStroke}" stroke-width="2.1" stroke-dasharray="6 4" class="s6-env-poly"/>`;
    }

    RADAR_AXES.forEach((ax, i) => {
      const baseAngle = -Math.PI / 2 + (i * Math.PI * 2) / RADAR_AXES.length;
      if (showAgentEnv && ax.bestAgent == null) {
        html += `<circle cx="${(cx + Math.cos(baseAngle) * 7).toFixed(1)}" cy="${(cy + Math.sin(baseAngle) * 7).toFixed(1)}" r="3.4" fill="${dark ? '#192334' : '#ffffff'}" stroke="${agentStroke}" stroke-width="1.5" opacity="0.88"/>`;
      }
      if (showNonAgentEnv && ax.bestNonAgent == null) {
        html += `<circle cx="${(cx + Math.cos(baseAngle) * 7).toFixed(1)}" cy="${(cy + Math.sin(baseAngle) * 7).toFixed(1)}" r="3.4" fill="${dark ? '#192334' : '#ffffff'}" stroke="${nonStroke}" stroke-width="1.5" opacity="0.88"/>`;
      }
      ax.entries.forEach((entry, ei) => {
        const match = entryMatchesRadarFilter(entry, ax);
        const fam = FAMILY_META[entry.family] || { color: '#64748b' };
        const jitter = (ei - 2) * 0.048;
        const r = clamp01(entry.sr / 85) * maxR;
        const x = cx + r * Math.cos(baseAngle + jitter);
        const y = cy + r * Math.sin(baseAngle + jitter);
        const isActAxis = i === s6.activeAxis;
        const rad = entry.rank === 1 ? (isActAxis ? 6.2 : 5.2) : (isActAxis ? 4.8 : 4.0);
        if (isActAxis && entry.rank === 1 && match) {
          html += `<circle class="s6-radar-pulse" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5" fill="none" stroke="${fam.color}" stroke-width="1.8"/>`;
        }
        html += `<circle class="s6-radar-dot" data-ax="${i}" data-ei="${ei}"
          cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad}"
          fill="${fam.color}" stroke="${dark ? '#192334' : '#ffffff'}" stroke-width="${entry.rank === 1 ? 1.8 : 1.2}"
          opacity="${match ? (isActAxis ? 1 : 0.85) : 0.14}"/>`;
      });
    });

    RADAR_AXES.forEach((ax, i) => {
      const lblPos = radarCoord(i, 102, cx, cy, maxR);
      const isAct = i === s6.activeAxis;
      const lines = (zh ? ax.shortZh : ax.shortEn).split('\n');
      const anchor = Math.abs(lblPos.x - cx) < 16 ? 'middle' : (lblPos.x > cx ? 'start' : 'end');
      const ox = anchor === 'start' ? 4 : (anchor === 'end' ? -4 : 0);
      const dimH2H = s6.radarFilter === 'h2h' && !ax.headToHead;

      html += `<g class="s6-radar-lbl${isAct ? ' is-active' : ''}" data-ax-select="${i}" role="button" tabindex="0" opacity="${dimH2H ? 0.35 : 1}">`;
      lines.forEach((ln, li) => {
        const dy = (li - (lines.length - 1) / 2) * 13;
        html += `<text x="${(lblPos.x + ox).toFixed(1)}" y="${(lblPos.y + dy).toFixed(1)}" text-anchor="${anchor}"
          fill="${isAct ? (dark ? '#9DB2FF' : '#294CC8') : labelColor}"
          font-size="${isAct ? 11.5 : 10.8}" font-weight="${isAct ? 700 : 600}" font-family="Mona Sans, PingFang SC, sans-serif">${escHtml(ln)}</text>`;
      });
      const badgeY = lblPos.y + (lines.length * 6.5) + 8;
      html += `<text x="${(lblPos.x + ox).toFixed(1)}" y="${badgeY.toFixed(1)}" text-anchor="${anchor}"
        fill="${muted}" font-size="8.6" font-weight="600" font-family="Geist Mono, monospace">${escHtml(ax.bench.split(' ')[0])}</text>`;
      html += `</g>`;
    });

    svg.innerHTML = html;

    svg.querySelectorAll('[data-ax-select]').forEach(g => {
      const pick = () => {
        s6.activeAxis = Number(g.dataset.axSelect);
        s6.autoTour = false;
        syncRadarTourBtn();
        renderRadarStudio();
      };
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
          <div class="s6-rt-name">#${entry.rank} ${escHtml(entry.name)} <b>${entry.sr.toFixed(1)}%</b></div>
          <div class="s6-rt-sub"><span class="s6-emb-dot" style="background:${fam.color}"></span>${escHtml(zh ? fam.zh : fam.en)} · ${escHtml(ax.bench)}</div>
        `;
        const sr = stage.getBoundingClientRect();
        tip.style.left = `${Math.min(sr.width - 190, Math.max(8, e.clientX - sr.left + 12))}px`;
        tip.style.top = `${Math.max(8, e.clientY - sr.top - 48)}px`;
        tip.classList.add('is-show');
      });
      dot.addEventListener('mouseleave', () => tip?.classList.remove('is-show'));
      dot.addEventListener('click', () => {
        s6.activeAxis = Number(dot.dataset.ax);
        s6.autoTour = false;
        syncRadarTourBtn();
        renderRadarStudio();
      });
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
                <span class="s6-fam-chip" style="--fc:${fam.color}">${escHtml(zh ? fam.zh : entry.family)}</span>
                <span class="s6-grp-chip ${isAgent ? 'is-agent' : 'is-non'}">${isAgent ? (zh ? '智能体' : 'Agent') : (zh ? '策略' : 'Policy')}</span>
              </span>
            </div>
            <div class="s6-lb-track">
              <span class="s6-lb-fill ${isAgent ? 'is-agent' : 'is-non'}" style="width:${Math.max(entry.sr, 1.5)}%"></span>
            </div>
          </div>
          <span class="s6-lb-sr">${entry.sr.toFixed(1)}%</span>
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
        <div class="s6-lb-kicker">${ax.code} · ${escHtml(zh ? ax.zh : ax.en)} ${h2hBadge}</div>
        <div class="s6-lb-meta">${benchChip} · <span>${escHtml(zh ? ax.ifaceZh : ax.ifaceEn)}</span></div>
      </div>

      <div class="s6-lb-list">${barsHtml}</div>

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
    deck.innerHTML = RADAR_AXES.map((ax, i) => {
      const act = i === s6.activeAxis;
      const aTxt = ax.bestAgent != null ? `${ax.bestAgent.toFixed(1)}%` : '—';
      const nTxt = ax.bestNonAgent != null ? `${ax.bestNonAgent.toFixed(1)}%` : '—';
      return `
        <button type="button" class="s6-ax-card${act ? ' is-active' : ''}${ax.headToHead ? ' is-h2h' : ''}"
          data-ax="${i}" aria-pressed="${act}">
          <span class="s6-ax-top">
            <span class="s6-ax-title">${escHtml(zh ? ax.zh : ax.en)}</span>
          </span>
          <span class="s6-ax-bench">${escHtml(ax.bench)}</span>
          <span class="s6-ax-scores">
            <span class="sc-a">A ${aTxt}</span>
            <span class="sc-n">P ${nTxt}</span>
          </span>
        </button>
      `;
    }).join('');

    deck.querySelectorAll('.s6-ax-card').forEach(btn => {
      btn.addEventListener('click', () => {
        s6.activeAxis = Number(btn.dataset.ax);
        s6.autoTour = false;
        syncRadarTourBtn();
        renderRadarStudio();
      });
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

      if (s6.autoTour && !reducedMotion()) {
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

    // Module 1 controls stay pure English-only
    document.querySelectorAll('#sec6ScenarioPills .sel-btn').forEach(btn => {
      const sc = SCENARIOS[btn.dataset.scenario];
      if (sc) btn.textContent = sc.en;
      const act = btn.dataset.scenario === s6.scenario;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
    const lBin = document.getElementById('sec6LensBinary');
    const lDiag = document.getElementById('sec6LensDiag');
    if (lBin) {
      lBin.textContent = 'Binary SR';
      lBin.classList.toggle('active', s6.lens === 'binary');
      lBin.setAttribute('aria-pressed', String(s6.lens === 'binary'));
    }
    if (lDiag) {
      lDiag.textContent = '5-Dim';
      lDiag.classList.toggle('active', s6.lens === 'diagnostic');
      lDiag.setAttribute('aria-pressed', String(s6.lens === 'diagnostic'));
    }
    const playBtn = document.getElementById('sec6DiagPlay');
    if (playBtn) {
      playBtn.textContent = s6.playing ? '❚❚ Pause' : '▶ Play';
      playBtn.setAttribute('aria-pressed', String(s6.playing));
    }
    const cycleBtn = document.getElementById('sec6DiagCycle');
    if (cycleBtn) {
      cycleBtn.textContent = '↻ Auto';
      cycleBtn.setAttribute('aria-pressed', String(s6.autoCycle));
    }

    const atlasTitle = document.getElementById('sec6AtlasRailTitle');
    if (atlasTitle) atlasTitle.textContent = zh ? `${s6.benchmarks.length || 41} 基准全景图谱` : `${s6.benchmarks.length || 41}-Benchmark Atlas`;

    const aEmb = document.getElementById('sec6AtlasByEmb');
    const aRich = document.getElementById('sec6AtlasByRich');
    const aMat = document.getElementById('sec6AtlasByMatrix');
    if (aEmb) {
      aEmb.textContent = zh ? '按本体' : 'By Embodiment';
      aEmb.classList.toggle('active', s6.atlasMode === 'embodiment');
      aEmb.setAttribute('aria-pressed', String(s6.atlasMode === 'embodiment'));
    }
    if (aRich) {
      aRich.textContent = zh ? '按指标数' : 'By Richness';
      aRich.classList.toggle('active', s6.atlasMode === 'richness');
      aRich.setAttribute('aria-pressed', String(s6.atlasMode === 'richness'));
    }
    if (aMat) {
      aMat.textContent = zh ? `${s6.benchmarks.length || 41}×11 热力图` : `${s6.benchmarks.length || 41}×11 Heatmap`;
      aMat.classList.toggle('active', s6.atlasMode === 'matrix');
      aMat.setAttribute('aria-pressed', String(s6.atlasMode === 'matrix'));
    }

    const detBtn = document.getElementById('sec6TableDetailBtn');
    if (detBtn) {
      const all11 = s6.tableDetail === 'all11';
      detBtn.textContent = all11 ? (zh ? '收起为 5 维' : '5-Group View') : (zh ? '展开 11 指标' : 'All 11 Metrics');
      detBtn.classList.toggle('active', all11);
      detBtn.setAttribute('aria-pressed', String(all11));
    }

    const atlasLeg = document.getElementById('sec6AtlasLegend');
    if (atlasLeg) {
      atlasLeg.innerHTML = zh
        ? `<span><i class="s6-leg-dot" style="background:#3b5bdb"></i> 轮式 (20)</span>
           <span><i class="s6-leg-dot" style="background:#795bd4"></i> 双足人形 (12)</span>
           <span><i class="s6-leg-dot" style="background:#0f766e"></i> 四足 (4)</span>
           <span><i class="s6-leg-dot" style="background:#d97706"></i> 多本体混合 (3)</span>
           <span class="s6-leg-sep">·</span>
           <span><i class="s6-leg-ring"></i> S+R / R</span>
           <span><i class="s6-leg-spark"></i> 含安全/稳定</span>`
        : `<span><i class="s6-leg-dot" style="background:#3b5bdb"></i> Wheeled (20)</span>
           <span><i class="s6-leg-dot" style="background:#795bd4"></i> Bipedal (12)</span>
           <span><i class="s6-leg-dot" style="background:#0f766e"></i> Quadrupedal (4)</span>
           <span><i class="s6-leg-dot" style="background:#d97706"></i> Mixed (3)</span>
           <span class="s6-leg-sep">·</span>
           <span><i class="s6-leg-ring"></i> S+R / R</span>
           <span><i class="s6-leg-spark"></i> Safety-scored</span>`;
    }

    const radarLeg = document.getElementById('sec6RadarLegend');
    if (radarLeg) {
      const agAct = s6.radarFilter === 'agent' ? ' is-active' : '';
      const naAct = s6.radarFilter === 'nonagent' ? ' is-active' : '';
      radarLeg.innerHTML = `
        <button type="button" class="s6-radar-leg-btn${agAct}" data-leg-rf="agent"><i class="s6-env-dash"></i> ${zh ? '智能体' : 'Agent-based'}</button>
        <button type="button" class="s6-radar-leg-btn${naAct}" data-leg-rf="nonagent"><i class="s6-env-solid"></i> ${zh ? '非智能体' : 'Non-agent'}</button>
        <span class="s6-leg-sep">·</span>
        <span><i class="s6-leg-dot" style="background:#4f46e5"></i> ${zh ? '智能体' : 'Agent'}</span>
        <span><i class="s6-leg-dot" style="background:#10b981"></i> ${zh ? '混合' : 'Hybrid'}</span>
        <span><i class="s6-leg-dot" style="background:#ea580c"></i> WAM</span>
        <span><i class="s6-leg-dot" style="background:#3b82f6"></i> VLA</span>
        <span><i class="s6-leg-dot" style="background:#eab308"></i> ${zh ? '其他' : 'Policy'}</span>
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

    const search = document.getElementById('sec6BenchSearch');
    if (search) search.placeholder = zh ? `搜索 ${s6.benchmarks.length || 41} 个基准…` : `Search ${s6.benchmarks.length || 41} benchmarks…`;

    const sortSel = document.getElementById('sec6BenchSort');
    if (sortSel) {
      sortSel.options[0].textContent = zh ? '默认排序' : 'Default Order';
      sortSel.options[1].textContent = zh ? '最新优先' : 'Newest First';
      sortSel.options[2].textContent = zh ? '指标覆盖 ↓' : 'Most Metrics ↓';
    }

    const setMap = { ALL: ['All', '全部'], S: ['Sim', '仿真'], 'S+R': ['Sim+Real', '仿真+实机'], R: ['Real', '实机'] };
    document.querySelectorAll('#sec6SettingPills .sel-btn').forEach(btn => {
      const m = setMap[btn.dataset.setting];
      if (m) btn.textContent = zh ? m[1] : m[0];
    });

    const rfMap = {
      all: ['All (35)', '全部 (35)'],
      h2h: ['Both Reported (3)', '两类均有 (3)'],
      agent: ['Agent', '智能体'],
      nonagent: ['Non-agent', '非智能体'],
      WAM: ['WAM', 'WAM'],
      VLA: ['VLA', 'VLA'],
      'Hybrid system': ['Hybrid', '混合'],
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

    document.getElementById('sec6AtlasByEmb')?.addEventListener('click', () => {
      s6.atlasMode = 'embodiment';
      s6.matrixHoverMetricIdx = -1;
      syncStaticLabels();
      paintAtlasCanvas();
    });
    document.getElementById('sec6AtlasByRich')?.addEventListener('click', () => {
      s6.atlasMode = 'richness';
      s6.matrixHoverMetricIdx = -1;
      syncStaticLabels();
      paintAtlasCanvas();
    });
    document.getElementById('sec6AtlasByMatrix')?.addEventListener('click', () => {
      s6.atlasMode = 'matrix';
      syncStaticLabels();
      paintAtlasCanvas();
    });
    document.getElementById('sec6TableDetailBtn')?.addEventListener('click', () => {
      s6.tableDetail = s6.tableDetail === 'all11' ? 'groups' : 'all11';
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
        let best = -1, bestD = 16;
        for (let i = 0; i < s6.atlasNodes.length; i++) {
          const n = s6.atlasNodes[i];
          const d = Math.hypot(mx - n.x, my - n.y);
          if (d < Math.max(n.r + 5, 13) && d < bestD) { best = i; bestD = d; }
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
    const radarStage = document.getElementById('sec6RadarStage');
    if (radarStage) {
      radarStage.addEventListener('mouseenter', () => { s6.autoTourTimer = 0; });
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
