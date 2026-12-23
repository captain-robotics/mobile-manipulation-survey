/* ============================================================================
   SECTION 6 — BENCHMARKS & EVALUATION INTERACTIVE STUDIO
   Adapted for redesign-1220 (decluttered typography & Grid Light/Dark themes)
   1. 5-Case Real-3DGS Diagnostic Theater (Binary SR vs. 5-Dim Telemetry)
   2. 39-Benchmark Constellation / 39×11 Heatmap + 11-Metric Spectrum + Full Table
   3. Fig. 13: 7-axis capability radar with seven open benchmark lists (34 settings)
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
    { num: '01', axisIdx: 6, en: 'Long-Horizon Planning',      zh: '长程规划', bench: 'RobotAgentBench +3',  qEn: 'Sequence interdependent subgoals across rooms.',         qZh: '跨区域安排子目标并追踪长程执行。' },
    { num: '02', axisIdx: 0, en: 'Active Perception',          zh: '主动感知', bench: 'REAL-Bench +1',     qEn: 'Move camera or base to resolve occlusion.',              qZh: '主动调整视角与站位以消除遮挡。' },
    { num: '03', axisIdx: 1, en: 'Memory',                     zh: '记忆',     bench: 'HuMeGo +2',         qEn: 'Retain object states and workflow progress.',            qZh: '保留历史物体状态与跨步过程进度。' },
    { num: '04', axisIdx: 2, en: 'Fine Manipulation',          zh: '精细操作', bench: 'MobileManiBench +2', qEn: 'Control tight finger contacts and placement.',           qZh: '控制指尖接触，把物体放准。' },
    { num: '05', axisIdx: 3, en: 'Whole-Body Coordination',    zh: '全身协同', bench: 'QLM-Bench +10',     qEn: 'Sync legs, torso, and arms under dynamic balance.',      qZh: '在姿态变化与载荷下协同维持全身平衡。' },
    { num: '06', axisIdx: 4, en: 'Human–Robot Interaction',    zh: '人机交互', bench: 'REAL-Bench +2',     qEn: 'Adapt division of labor to diverse partners.',           qZh: '响应伙伴意图动态调整协作分工。' },
    { num: '07', axisIdx: 5, en: 'Generalization',             zh: '综合泛化', bench: 'ManipulaTHOR +7', qEn: 'Handle unseen objects, backgrounds, and instructions jointly.', qZh: '同时换物体、背景和指令说法。' },
  ];

  const V4_EMB_STYLE = {
    W: { en: 'Wheeled',   zh: '轮式' },
    B: { en: 'Bipedal',   zh: '双足' },
    Q: { en: 'Quadruped', zh: '四足' },
    M: { en: 'Mixed',     zh: '混合' },
  };

  // Fig. 13 V5 Multi-Benchmark Fusion Dataset: 31 / 42 Table 1 benchmarks (34 settings) across 7 capabilities
  // Clockwise from 12 o'clock: (b), (c), (d), (e), (f), (g), (a)
  const RAW_RADAR_AXES = [
    {
      key: 'ap',
      code: '(b)',
      en: 'Active Perception',
      zh: '主动感知',
      shortEn: 'Active Perception',
      shortZh: '主动感知',
      rows: [
        { name: 'RMMBench · No BEV',       emb: 'W', agent: 40.0, nonag: null, citeId: 'sec5li2026rmmbench' },
        { name: 'REAL-Bench · FODP',       emb: 'W', agent: 41.1, nonag: null, citeId: 'realbench' },
      ],
    },
    {
      key: 'mem',
      code: '(c)',
      en: 'Memory',
      zh: '记忆',
      shortEn: 'Memory',
      shortZh: '记忆',
      rows: [
        { name: 'HuMeGo',                  emb: 'B', agent: null, nonag: 72.6, citeId: 'sec5chen2026humego' },
        { name: 'RoboCasa-Mem',            emb: 'W', agent: 24.2, nonag: 16.2, citeId: 'sec5chen2026robocasamem' },
        { name: 'MIKASA-Robo-MMM',         emb: 'W', agent: 7.2,  nonag: 10.7, citeId: 'sec5volovikov2026mikasarobommm' },
      ],
    },
    {
      key: 'dex',
      code: '(d)',
      en: 'Fine Manipulation',
      zh: '精细操作',
      shortEn: 'Fine\nManipulation',
      shortZh: '精细操作',
      rows: [
        { name: 'MobileManiBench · XHand', emb: 'W', agent: null, nonag: 57.3, citeId: 'sec5wang2026mobilemanibench' },
        { name: 'Humanoid World · H2 Dex', emb: 'B', agent: null, nonag: 55.0, citeId: 'sec5zuo2026humanoidworld' },
        { name: 'HumanoidDojo · Dex',      emb: 'B', agent: null, nonag: 31.3, citeId: 'sec5guo2026humanoiddojo' },
      ],
    },
    {
      key: 'wbc',
      code: '(e)',
      en: 'Whole-Body Coordination',
      zh: '全身协同',
      shortEn: 'Whole-Body\nCoordination',
      shortZh: '全身协同',
      rows: [
        { name: 'QLM-Bench',               emb: 'Q', agent: null, nonag: 86.3, citeId: 'sec5long2026qlmbench' },
        { name: 'BiGym 2.0',               emb: 'B', agent: 65.0, nonag: 75.0, citeId: 'sec5zhang2026bigym2' },
        { name: 'CurrentDojo · Mobile*',   emb: 'M', agent: 75.0, nonag: null, citeId: 'currentdojo2026' },
        { name: 'MoMa-Kitchen',            emb: 'W', agent: null, nonag: 72.0, citeId: 'sec6zhang2025momakitchen' },
        { name: 'HumanoidToolBench',       emb: 'B', agent: 33.3, nonag: 57.5, citeId: 'sec6jang2026humanoidtoolbench' },
        { name: 'LocoMan',                 emb: 'B', agent: null, nonag: 55.7, citeId: 'sec5zhu2026locoman' },
        { name: 'HumanoidArena · HOI',     emb: 'B', agent: null, nonag: 52.2, citeId: 'sec5wang2026humanoidarena' },
        { name: 'RoboColiseum · WBC†',     emb: 'W', agent: 51.5, nonag: 32.8, isScore: true, citeId: 'sec5yin2026robocoliseum' },
        { name: 'HumanoidDojo · Main',     emb: 'B', agent: 4.8,  nonag: 30.8, citeId: 'sec5guo2026humanoiddojo' },
        { name: 'HUMANO',                  emb: 'B', agent: null, nonag: 28.5, citeId: 'sec5fu2026humano' },
        { name: 'M³Bench · Base Pick',     emb: 'W', agent: null, nonag: 20.1, citeId: 'sec5zhang2025m3bench' },
      ],
    },
    {
      key: 'hri',
      code: '(f)',
      en: 'Human–Robot Interaction',
      zh: '人机交互',
      shortEn: 'Human–Robot\nInteraction',
      shortZh: '人机交互',
      rows: [
        { name: 'REAL-Bench · SUL',        emb: 'W', agent: 56.9, nonag: null, citeId: 'realbench' },
        { name: 'PARTNR',                  emb: 'Q', agent: 30.0, nonag: null, citeId: 'sec6chang2025partnr' },
        { name: 'Habitat 3.0 · Learned',   emb: 'Q', agent: null, nonag: 21.4, citeId: 'sec6puig2024habitat3' },
      ],
    },
    {
      key: 'inst',
      code: '(g)',
      en: 'Generalization',
      zh: '综合泛化',
      shortEn: 'Generalization',
      shortZh: '综合泛化',
      rows: [
        { name: 'ManipulaTHOR · Test-NovelObj', emb: 'W', agent: null, nonag: 83.5, citeId: 'sec6ehsani2021manipulathor' },
        { name: 'Zero-HLM-Bench*',         emb: 'B', agent: null, nonag: 66.7, citeId: 'sec5yang2026zerohlm' },
        { name: 'HELM · Unseen',           emb: 'B', agent: null, nonag: 65.0, citeId: 'yang2026beyondego' },
        { name: 'RoboCasa365 · Composite-Unseen', emb: 'W', agent: 76.1, nonag: 35.8, citeId: 'sec5nasiriany2026robocasa365' },
        { name: 'SIMPLE · L2 DR',          emb: 'B', agent: null, nonag: 48.8, citeId: 'sec5wei2026simple' },
        { name: 'EBench · Mix‡',           emb: 'W', agent: 46.2, nonag: 44.6, citeId: 'sec5gao2026ebench' },
        { name: 'MobileManiBench · OOD',   emb: 'W', agent: null, nonag: 28.2, citeId: 'sec5wang2026mobilemanibench' },
        { name: 'LocoManiLab · Unseen',    emb: 'B', agent: null, nonag: 25.2, citeId: 'sec5wang2026locomanilab' },
      ],
    },
    {
      key: 'lhp',
      code: '(a)',
      en: 'Long-Horizon Planning',
      zh: '长程规划',
      shortEn: 'Long-Horizon\nPlanning',
      shortZh: '长程规划',
      rows: [
        { name: 'Habitat 2.0 · HAB',       emb: 'W', agent: null, nonag: 66.5, citeId: 'sec6szot2021habitat2' },
        { name: 'RobotAgentBench†',        emb: 'W', agent: 70.5, nonag: 19.3, isScore: true, citeId: 'sec6mao2026robotagentbench' },
        { name: 'BEHAVIOR-1K 2026§',       emb: 'W', agent: 60.8, nonag: 41.2, citeId: 'sec4li2023behavior1k' },
        { name: 'HomeRobot OVMM',          emb: 'W', agent: null, nonag: 10.8, citeId: 'yenamandra2023homerobot' },
      ],
    },
  ];

  // Sort rows strictly descending by top score (dual-paradigm breaks ties) & compute ceilings/spans
  const RADAR_AXES = RAW_RADAR_AXES.map(ax => {
    const rows = ax.rows.slice().sort((a, b) => {
      const aVals = [a.agent, a.nonag].filter(v => v != null);
      const bVals = [b.agent, b.nonag].filter(v => v != null);
      const aMax = Math.max(...aVals), bMax = Math.max(...bVals);
      if (bMax !== aMax) return bMax - aMax;
      const aDual = a.agent != null && a.nonag != null ? 0 : 1;
      const bDual = b.agent != null && b.nonag != null ? 0 : 1;
      if (aDual !== bDual) return aDual - bDual;
      return Math.min(...bVals) - Math.min(...aVals);
    });
    const agVals = rows.filter(r => r.agent != null).map(r => r.agent);
    const naVals = rows.filter(r => r.nonag != null).map(r => r.nonag);
    const allVals = [...agVals, ...naVals];
    return {
      ...ax,
      rows,
      bestAgent: agVals.length ? Math.max(...agVals) : null,
      bestNonAgent: naVals.length ? Math.max(...naVals) : null,
      minScore: allVals.length ? Math.min(...allVals) : 0,
      maxScore: allVals.length ? Math.max(...allVals) : 0,
      headToHead: agVals.length > 0 && naVals.length > 0,
      hasDual: rows.some(r => r.agent != null && r.nonag != null),
    };
  });

  // Appendix C (Table C.1) lists the source of every score below; it reads the same rows.
  window.MM_FIG13_AXES = RADAR_AXES;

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
    autoTour: false, // R30: all seven lists are visible at once, so the tour is opt-in
    radarCompact: false,
    radarHot: false,
    radarPinned: false,
    radarGeom: null,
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
     MODULE 3: FIG. 13 — CAPABILITY RADAR + SEVEN OPEN LISTS (31 SETTINGS)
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

  function formatV4Val(val, isScore = false) {
    return isScore ? `${val.toFixed(1)}` : `${val.toFixed(1)}%`;
  }

  function dotMatchesRadarFilter(dot) {
    const f = s6.radarFilter;
    if (f === 'all') return true;
    if (f === 'dual') return dot.row.agent != null && dot.row.nonag != null;
    if (f === 'agent') return dot.kind === 'agent';
    if (f === 'nonagent') return dot.kind === 'nonag';
    return dot.row.emb === f;
  }

  function rowMatchesRadarFilter(row) {
    const f = s6.radarFilter;
    if (f === 'all') return true;
    if (f === 'dual') return row.agent != null && row.nonag != null;
    if (f === 'agent') return row.agent != null;
    if (f === 'nonagent') return row.nonag != null;
    return row.emb === f;
  }

  // Compute non-overlapping true-heptagon equal-SR contour placements for all benchmark dots on axis i
  function computeV4AxisDots(ax, i, cx, cy, maxR, r0) {
    const items = [];
    ax.rows.forEach((row, ri) => {
      if (row.agent != null) {
        items.push({ ri, row, kind: 'agent', val: row.agent, isCeiling: ax.bestAgent != null && Math.abs(row.agent - ax.bestAgent) < 1e-6 });
      }
      if (row.nonag != null) {
        items.push({ ri, row, kind: 'nonag', val: row.nonag, isCeiling: ax.bestNonAgent != null && Math.abs(row.nonag - ax.bestNonAgent) < 1e-6 });
      }
    });

    const placed = [];
    const out = [];
    const ceilings = items.filter(it => it.isCeiling);
    const others = items.filter(it => !it.isCeiling).sort((a, b) => a.val - b.val);

    ceilings.forEach(it => {
      placed.push({ val: it.val, off: 0 });
      const pt = radarContourCoord(i, it.val, 0, cx, cy, maxR, r0);
      out.push({ ...it, off: 0, x: pt.x, y: pt.y });
    });

    const candidates = [8.5, -8.5, 16.5, -16.5, 24.0, -24.0];
    others.forEach(it => {
      const nearOffs = placed.filter(p => Math.abs(it.val - p.val) < 7.8).map(p => p.off);
      let off = 0;
      if (nearOffs.length > 0) {
        for (const step of candidates) {
          if (nearOffs.every(o => Math.abs(step - o) >= 7.2)) {
            off = step;
            break;
          }
        }
      }
      placed.push({ val: it.val, off });
      const pt = radarContourCoord(i, it.val, off, cx, cy, maxR, r0);
      out.push({ ...it, off, x: pt.x, y: pt.y });
    });

    // Draw non-ceiling dots first so ceiling dots sit cleanly on top
    return [...out.filter(d => !d.isCeiling), ...out.filter(d => d.isCeiling)];
  }

  function renderRadarSvg() {
    const svg = document.getElementById('sec6RadarSvg');
    const stage = document.getElementById('sec6RadarStage');
    if (!svg || !stage) return;
    const zh = isZh();
    const compact = s6.radarCompact;
    const hot = radarIsHot();
    // Drawn 1:1 in CSS pixels, so 11 px text stays 11 px at every width.
    const W = Math.max(260, Math.round(stage.clientWidth || 300));
    const named = compact && W >= 440; // desktop lists and phone tabs already spell out the names
    const side = named ? (zh ? 86 : 124) : 30;
    const r0 = compact ? 18 : 20;
    const maxR = Math.min(150, W / 2 - side);
    const cx = W / 2;
    const cy = maxR + (named ? 38 : 28);
    const H = Math.round(cy + maxR * Math.cos(Math.PI / RADAR_AXES.length) + (named ? 44 : 32));
    s6.radarGeom = { W, H, cx, cy, maxR, r0 };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.height = `${H}px`;
    const levels = [0, 20, 40, 60, 80, 100];
    const f1 = n => n.toFixed(1);
    const N = RADAR_AXES.length;
    let html = '';

    for (let li = levels.length - 1; li >= 0; li--) {
      const pts = RADAR_AXES.map((_, i) => {
        const p = radarCoord(i, levels[li], cx, cy, maxR, r0);
        return `${f1(p.x)},${f1(p.y)}`;
      }).join(' ');
      html += `<polygon class="s6-r-ring${li % 2 ? ' is-band' : ''}${li === levels.length - 1 ? ' is-outer' : ''}" points="${pts}"/>`;
    }

    const halfStep = Math.PI / N;
    const sector = (i, rOut) => {
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / N;
      const q = (rr, a) => `${f1(cx + rr * Math.cos(a))} ${f1(cy + rr * Math.sin(a))}`;
      return `M ${q(r0, ang - halfStep)} L ${q(rOut, ang - halfStep)} A ${rOut} ${rOut} 0 0 1 ${q(rOut, ang + halfStep)} L ${q(r0, ang + halfStep)} A ${r0} ${r0} 0 0 0 ${q(r0, ang - halfStep)} Z`;
    };
    if (hot) {
      // Highlight wedge follows the heptagon: inner edge, side midpoints and the vertex.
      const ang = -Math.PI / 2 + (s6.activeAxis * Math.PI * 2) / N;
      const q = (rr, a) => `${f1(cx + rr * Math.cos(a))},${f1(cy + rr * Math.sin(a))}`;
      const k = Math.cos(halfStep);
      html += `<polygon class="s6-r-wedge" points="${[q(r0 * k, ang - halfStep), q(maxR * k, ang - halfStep), q(maxR, ang), q(maxR * k, ang + halfStep), q(r0 * k, ang + halfStep), q(r0, ang)].join(' ')}"/>`;
    }

    RADAR_AXES.forEach((ax, i) => {
      const act = hot && i === s6.activeAxis ? ' is-active' : '';
      const off = ax.rows.some(rowMatchesRadarFilter) ? '' : ' is-off';
      const p0 = radarCoord(i, 0, cx, cy, maxR, r0);
      const p1 = radarCoord(i, 100, cx, cy, maxR, r0);
      html += `<line class="s6-r-spoke${act}${off}" x1="${f1(p0.x)}" y1="${f1(p0.y)}" x2="${f1(p1.x)}" y2="${f1(p1.y)}"/>`;
      if (ax.maxScore - ax.minScore > 2) {
        const a = radarCoord(i, ax.minScore, cx, cy, maxR, r0);
        const b = radarCoord(i, ax.maxScore, cx, cy, maxR, r0);
        html += `<line class="s6-r-span${off}" x1="${f1(a.x)}" y1="${f1(a.y)}" x2="${f1(b.x)}" y2="${f1(b.y)}"/>`;
      }
    });

    // Best-score envelopes; the line breaks wherever a paradigm has no reported result.
    const f = s6.radarFilter;
    const envelope = (key, cls, quiet) => {
      const has = RADAR_AXES.map(ax => ax[key] != null);
      const start = has.findIndex((v, i) => v && !has[(i - 1 + N) % N]);
      const runs = [];
      if (start < 0) { if (has[0]) runs.push([...RADAR_AXES.keys(), 0]); } else {
        let run = [];
        for (let k = 0; k < N; k++) {
          const i = (start + k) % N;
          if (has[i]) run.push(i); else if (run.length) { runs.push(run); run = []; }
        }
        if (run.length) runs.push(run);
      }
      runs.filter(r => r.length > 1).forEach(r => {
        const d = r.map((i, k) => {
          const p = radarCoord(i, RADAR_AXES[i][key], cx, cy, maxR, r0);
          return `${k ? 'L' : 'M'} ${f1(p.x)} ${f1(p.y)}`;
        }).join(' ');
        html += `<path class="s6-env-poly ${cls}${quiet ? ' is-quiet' : ''}" d="${d}"/>`;
      });
    };
    const byRobot = ['W', 'B', 'Q', 'M'].includes(f);
    envelope('bestNonAgent', 'is-non', f === 'agent' || byRobot);
    envelope('bestAgent', 'is-agent', f === 'nonagent' || byRobot);

    // Scale labels sit in the bottom gap between (e) and (f).
    levels.forEach(lv => {
      const y = lv === 0 ? cy + 4 : cy + radarRadius(lv, maxR, r0) * Math.cos(Math.PI / N) + 4;
      html += `<text class="s6-r-tick" x="${f1(cx)}" y="${f1(y)}" text-anchor="middle">${lv}${lv === 100 || lv === 0 ? '%' : ''}</text>`;
    });

    RADAR_AXES.forEach((_, i) => {
      html += `<path class="s6-radar-hit" data-ax-hit="${i}" aria-hidden="true" d="${sector(i, maxR + 8)}"/>`;
    });

    const dotsByAxis = RADAR_AXES.map((ax, i) => computeV4AxisDots(ax, i, cx, cy, maxR, r0));
    dotsByAxis.forEach((dots, i) => dots.forEach((dot, di) => {
      const cls = `${dot.kind === 'agent' ? 'is-agent' : 'is-non'}${dot.isCeiling ? ' is-peak' : ''}${dotMatchesRadarFilter(dot) ? '' : ' is-off'}`;
      html += `<circle class="s6-radar-dot ${cls}" data-ax="${i}" data-di="${di}" cx="${f1(dot.x)}" cy="${f1(dot.y)}" r="${dot.isCeiling ? 4 : 2.7}"/>`;
    }));

    RADAR_AXES.forEach((ax, i) => {
      const act = hot && i === s6.activeAxis;
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / N;
      const v = radarCoord(i, 100, cx, cy, maxR, r0);
      html += `<circle class="s6-r-vertex${act ? ' is-active' : ''}" cx="${f1(v.x)}" cy="${f1(v.y)}" r="${act ? 4.5 : 3.2}"/>`;
      const c = Math.cos(ang), s = Math.sin(ang);
      const anchor = !named || Math.abs(c) < 0.2 ? 'middle' : (c > 0 ? 'start' : 'end');
      const lines = named ? `${ax.code} ${zh ? ax.shortZh : ax.shortEn}`.split('\n') : [ax.code];
      const d = named ? 11 : 17;
      const x = cx + (maxR + d) * c;
      let y = cy + (maxR + d) * s + 4;
      if (named) y += s < -0.5 ? -(lines.length - 1) * 13 : (s > 0.5 ? 6 : -(lines.length - 1) * 6.5);
      html += `<g class="s6-radar-lbl${act ? ' is-active' : ''}${ax.rows.some(rowMatchesRadarFilter) ? '' : ' is-off'}" data-ax-select="${i}" role="button" tabindex="0" aria-label="${escHtml(`${ax.code} ${zh ? ax.zh : ax.en}`)}">
        <rect x="${f1(anchor === 'start' ? x - 4 : anchor === 'end' ? x - side + 14 : x - (named ? 60 : 14))}" y="${f1(y - 15)}" width="${named ? (anchor === 'middle' ? 120 : side - 10) : 28}" height="${lines.length * 13 + 9}" rx="5"/>
        ${lines.map((ln, li) => `<text x="${f1(x)}" y="${f1(y + li * 13)}" text-anchor="${anchor}">${escHtml(ln)}</text>`).join('')}
      </g>`;
    });

    svg.innerHTML = html;

    svg.querySelectorAll('[data-ax-select]').forEach(g => {
      const pick = () => selectRadarAxis(Number(g.dataset.axSelect), { pin: true });
      g.addEventListener('click', pick);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
    svg.querySelectorAll('[data-ax-hit]').forEach(h => {
      h.addEventListener('click', () => selectRadarAxis(Number(h.dataset.axHit), { pin: true }));
    });

    const tip = document.getElementById('sec6RadarTip');
    svg.querySelectorAll('.s6-radar-dot').forEach(dotEl => {
      dotEl.addEventListener('mouseenter', e => {
        const ax = RADAR_AXES[Number(dotEl.dataset.ax)];
        const dot = dotsByAxis[Number(dotEl.dataset.ax)]?.[Number(dotEl.dataset.di)];
        if (!tip || !dot) return;
        const agent = dot.kind === 'agent';
        const pLbl = agent ? (zh ? '智能体 (Agent-based)' : 'Agent-based') : (zh ? '非智能体 (Non-agent)' : 'Non-agent-based');
        tip.innerHTML = `
          <div class="s6-rt-name"><span class="s6-emb-tag">${dot.row.emb}</span>${escHtml(dot.row.name)} <b class="${agent ? 'is-agent' : 'is-non'}">${formatV4Val(dot.val, dot.row.isScore)}</b></div>
          <div class="s6-rt-sub">${escHtml(pLbl)} · ${escHtml(zh ? ax.zh : ax.en)}</div>`;
        const sr = stage.getBoundingClientRect();
        tip.style.left = `${Math.min(sr.width - 210, Math.max(8, e.clientX - sr.left + 12))}px`;
        tip.style.top = `${Math.max(8, e.clientY - sr.top - 50)}px`;
        tip.classList.add('is-show');
      });
      dotEl.addEventListener('mouseleave', () => tip?.classList.remove('is-show'));
      dotEl.addEventListener('click', () => selectRadarAxis(Number(dotEl.dataset.ax), { pin: true }));
    });
  }

  function radarGroupHtml(i) {
    const zh = isZh();
    const ax = RADAR_AXES[i];
    const bar = (val, kind, isScore) => `
      <span class="s6-bar-track"><span class="s6-bar-fill ${kind}" style="width:${val}%"></span></span>
      <span class="s6-row-val ${kind}">${formatV4Val(val, isScore)}</span>`;
    const rows = ax.rows.map(row => {
      const emb = V4_EMB_STYLE[row.emb];
      const dual = row.agent != null && row.nonag != null;
      const name = row.citeId && s6.papersById[row.citeId]
        ? `<button type="button" class="s6-row-name" onclick="openPaperModal('${row.citeId}')">${escHtml(row.name)}</button>`
        : `<span class="s6-row-name">${escHtml(row.name)}</span>`;
      return `<li class="s6-row${dual ? ' is-dual' : ''}${rowMatchesRadarFilter(row) ? '' : ' is-off'}">
        <span class="s6-emb-tag${s6.radarFilter === row.emb ? ' is-active' : ''}" title="${escHtml(zh ? emb.zh : emb.en)}">${row.emb}</span>
        ${name}
        <span class="s6-row-bars">${row.agent != null ? bar(row.agent, 'is-agent', row.isScore) : ''}${row.nonag != null ? bar(row.nonag, 'is-non', row.isScore) : ''}</span>
      </li>`;
    }).join('');
    const span = `${ax.minScore.toFixed(1)}–${ax.maxScore.toFixed(1)}`;
    return `<section class="s6-open-group" data-ax-group="${i}" aria-label="${escHtml(`${ax.code} ${zh ? ax.zh : ax.en}`)}">
      <div class="s6-grp-head"><span class="s6-grp-code">${escHtml(ax.code)}</span><span class="s6-grp-title">${escHtml(zh ? ax.zh : ax.en)}</span><span class="s6-grp-span" title="${zh ? '跨基准区间' : 'Cross-benchmark span'}">${span}</span></div>
      <ul>${rows}</ul>
    </section>`;
  }

  // Same placement as the paper: (a)(g)(f) left, (b) top centre, (c)(d)(e) right.
  function renderRadarGroups() {
    const put = (id, idxs) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = idxs.map(radarGroupHtml).join('');
    };
    const c = s6.radarCompact;
    put('sec6CapLeft', c ? [] : [6, 5, 4]);
    put('sec6CapTop', c ? [] : [0]);
    put('sec6CapRight', c ? [] : [1, 2, 3]);
    put('sec6LeaderPanel', c ? [s6.activeAxis] : []);
  }

  function renderAxisDeck() {
    const deck = document.getElementById('sec6AxisDeck');
    if (!deck) return;
    const zh = isZh();
    deck.innerHTML = !s6.radarCompact ? '' : [6, 0, 1, 2, 3, 4, 5].map(i => {
      const ax = RADAR_AXES[i];
      const act = i === s6.activeAxis;
      return `<button type="button" class="s6-cap-tab${act ? ' is-active' : ''}" data-ax="${i}" aria-pressed="${act}"><span class="s6-cap-code">${escHtml(ax.code)}</span>${escHtml(zh ? ax.zh : ax.en)}</button>`;
    }).join('');
    deck.querySelectorAll('.s6-cap-tab').forEach(btn => {
      btn.addEventListener('click', () => selectRadarAxis(Number(btn.dataset.ax), { pin: true }));
    });
  }

  // Leader lines from each radar vertex to the heading of its list.
  function renderRadarConnectors() {
    const svg = document.getElementById('sec6RadarConn');
    const grid = document.querySelector('#benchmark-results .s6-radar-grid');
    const stageSvg = document.getElementById('sec6RadarSvg');
    if (!svg || !grid || !stageSvg) return;
    if (s6.radarCompact || !s6.radarGeom) { svg.innerHTML = ''; return; }
    const g = grid.getBoundingClientRect();
    const st = stageSvg.getBoundingClientRect();
    const { cx, cy, maxR } = s6.radarGeom;
    const hot = radarIsHot();
    svg.setAttribute('viewBox', `0 0 ${Math.round(g.width)} ${Math.round(g.height)}`);
    svg.innerHTML = RADAR_AXES.map((ax, i) => {
      const grp = grid.querySelector(`[data-ax-group="${i}"]`);
      if (!grp) return '';
      const ang = -Math.PI / 2 + (i * Math.PI * 2) / RADAR_AXES.length;
      const ox = st.left - g.left + cx, oy = st.top - g.top + cy;
      const lx = ox + (maxR + 17) * Math.cos(ang), ly = oy + (maxR + 17) * Math.sin(ang);
      const b = grp.getBoundingClientRect();
      const headY = grp.querySelector('.s6-grp-head').getBoundingClientRect().bottom - g.top - 0.5;
      const f = n => n.toFixed(1);
      let d;
      if (i === 0) d = `M ${f(lx)} ${f(ly - 13)} V ${f(b.bottom - g.top + 6)}`;
      else {
        const dir = b.left < st.left ? -1 : 1; // -1: list sits left of the radar
        const edge = (dir < 0 ? b.right : b.left) - g.left;
        const gx = edge - dir * 10;
        if (Math.abs(ly - headY) < 14) d = `M ${f(lx + dir * 16)} ${f(headY)} H ${f(edge)}`;
        else if (ly > headY && ly < b.bottom - g.top) d = `M ${f(lx + dir * 16)} ${f(ly)} H ${f(edge - dir * 5)}`;
        else {
          // Climb the gutter to the heading rule, staying clear of the (b) list above the radar.
          const top = grid.querySelector('[data-ax-group="0"]').getBoundingClientRect().bottom - g.top + 10;
          d = `M ${f(lx + dir * (Math.abs(Math.cos(ang)) > 0.9 ? 4 : 10))} ${f(ly - 13)} L ${f(gx)} ${f(Math.max(top, headY))} V ${f(headY)} H ${f(edge)}`;
        }
      }
      return `<path class="${hot ? (i === s6.activeAxis ? 'is-active' : 'is-quiet') : ''}" d="${d}"/>`;
    }).join('');
  }

  function radarIsHot() {
    return s6.radarCompact || s6.radarHot || s6.radarPinned || (s6.autoTour && !reducedMotion());
  }

  function syncRadarActive() {
    const hot = radarIsHot() && !s6.radarCompact;
    document.querySelectorAll('#benchmark-results [data-ax-group]').forEach(el => {
      const act = Number(el.dataset.axGroup) === s6.activeAxis;
      el.classList.toggle('is-active', hot && act);
      el.classList.toggle('is-quiet', hot && !act);
    });
    renderRadarSvg();
    renderRadarConnectors();
  }

  function setRadarHot(on) {
    if (s6.radarHot === on) return;
    s6.radarHot = on;
    if (!s6.radarCompact) syncRadarActive();
  }

  /* R17 #18: one entry point for switching the Fig. 13 capability.
     pin = explicit click/tap/Enter → stops the auto-tour and keeps the choice (press again to release it).
     The radar SVG and the tabs are re-rendered with innerHTML, so keyboard focus is restored afterwards. */
  const RADAR_HOVER_INTENT_MS = 120;
  function selectRadarAxis(i, { pin = false } = {}) {
    if (!Number.isInteger(i) || i < 0 || i >= RADAR_AXES.length) return;
    clearTimeout(s6.radarHoverTimer);
    s6.radarHoverPending = -1;
    if (pin) {
      s6.radarPinned = !(s6.radarPinned && i === s6.activeAxis);
      if (s6.autoTour) { s6.autoTour = false; syncRadarTourBtn(); }
    } else {
      if (i === s6.activeAxis && s6.radarHot) return;
      if (i !== s6.activeAxis) s6.radarPinned = false;
      s6.radarHot = true;
    }
    const ae = document.activeElement;
    let refocusSel = '';
    if (ae && ae.matches?.('#sec6RadarSvg [data-ax-select]')) refocusSel = `#sec6RadarSvg [data-ax-select="${ae.dataset.axSelect}"]`;
    else if (ae && ae.matches?.('#sec6AxisDeck .s6-cap-tab')) refocusSel = `#sec6AxisDeck .s6-cap-tab[data-ax="${ae.dataset.ax}"]`;
    const changed = i !== s6.activeAxis;
    s6.activeAxis = i;
    s6.autoTourTimer = 0;
    if (s6.radarCompact && changed) { renderRadarGroups(); renderAxisDeck(); }
    syncRadarActive();
    if (refocusSel) document.querySelector(refocusSel)?.focus({ preventScroll: true });
  }

  function radarAxisFromTarget(t) {
    const el = t && t.closest ? t.closest('[data-ax-select], [data-ax-hit], .s6-radar-dot[data-ax], .s6-cap-tab[data-ax], [data-ax-group]') : null;
    if (!el) return -1;
    const n = Number(el.dataset.axSelect ?? el.dataset.axHit ?? el.dataset.axGroup ?? el.dataset.ax);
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
      setRadarHot(false);
      s6.autoTourTimer = 0; // resume with a full dwell on the capability the user left on
      tip?.classList.remove('is-show');
    });

    // Hover intent: switch after the pointer rests ~120 ms on a capability (label, dot, slice or card).
    grid.addEventListener('pointerover', e => {
      if (isTouch(e)) return;
      const i = radarAxisFromTarget(e.target);
      if (i < 0) { cancelPending(); setRadarHot(false); return; }
      if (i === s6.radarHoverPending) return;
      cancelPending();
      if (i === s6.activeAxis && s6.radarHot) return;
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
      if (i >= 0) selectRadarAxis(i);
    });
    grid.addEventListener('focusout', e => {
      if (e.relatedTarget && grid.contains(e.relatedTarget)) return;
      // The focused node may just be getting replaced by a re-render; check again after it settles.
      setTimeout(() => {
        if (!grid.contains(document.activeElement)) {
          s6.radarFocusHold = false;
          setRadarHot(false);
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
    const shell = document.querySelector('#benchmark-results .s6-radar-shell');
    if (shell?.clientWidth) s6.radarCompact = shell.clientWidth < 920;
    renderRadarGroups();
    renderAxisDeck();
    syncRadarActive();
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
          if (s6.radarCompact) { renderRadarGroups(); renderAxisDeck(); }
          syncRadarActive();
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
      const act = rf => (s6.radarFilter === rf ? ' is-active' : '');
      const btn = (rf, inner) => `<button type="button" class="s6-radar-leg-btn${act(rf)}" data-leg-rf="${rf}" aria-pressed="${s6.radarFilter === rf}">${inner}</button>`;
      const line = (cls, body) => `<svg class="s6-leg-line ${cls}" viewBox="0 0 26 10" aria-hidden="true">${body}</svg>`;
      const full = '<line x1="0" y1="5" x2="26" y2="5"/><circle cx="13" cy="5" r="3.4"/>';
      radarLeg.innerHTML = `
        <div class="s6-radar-leg-row">
          ${btn('agent', `${line('is-agent', full)}${zh ? '智能体 (Agent-based)' : 'Agent-based'}`)}
          ${btn('nonagent', `${line('is-non', full)}${zh ? '非智能体 (Non-agent)' : 'Non-agent-based'}`)}
          <span class="s6-leg-static">${line('is-span', '<line x1="4" y1="5" x2="22" y2="5"/>')}${zh ? '成绩区间' : 'Span'}</span>
          <span class="s6-leg-static">${line('is-gap', '<line x1="1" y1="5" x2="25" y2="5"/>')}${zh ? '断线：未报告' : 'Gap: unreported'}</span>
        </div>
        <div class="s6-radar-leg-row">
          ${['W', 'B', 'Q', 'M'].map(code => btn(code, `<span class="s6-emb-tag">${code}</span>${escHtml(zh ? V4_EMB_STYLE[code].zh : V4_EMB_STYLE[code].en)}`)).join('')}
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
        ? ` * 实机评测（Setting R）。† 0–100 综合/预算评分（其余为任务成功率 SR%）。‡ EBench Mix：物体/场景/指令联合偏移（19 项移动 + 7 项桌面）。共涵盖表 1 中 31/42 个基准（34 项设置）。<br>§ BEHAVIOR-1K 2026 全任务成功率：GPT-Ada（60.8%）来自 2026 年 12 月 21 日 OpenAI Voyager 报告，IF1001（41.2%）来自 12 月 17 日挑战赛排行榜。`
        : ` *Real-world (Setting R). †0–100 composite/budget score (others: SR%). ‡EBench Mix: joint object/scene/instruction shift (19 mobile + 7 tabletop). 31/42 Table 1 benchmarks (34 settings).<br>§ BEHAVIOR-1K 2026 full-task success rates come from the OpenAI Voyager report of 21 Dec 2026 (GPT-Ada, 60.8%) and the 17 Dec 2026 challenge leaderboard snapshot (IF1001, 41.2%).`;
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

    // Counts come from the Fig. 13 rows so the labels cannot drift from the data.
    const radarRows = RADAR_AXES.flatMap(ax => ax.rows);
    const nRows = test => radarRows.filter(test).length;
    const nEmb = e => nRows(r => r.emb === e);
    const nAll = radarRows.length;
    const nDual = nRows(r => r.agent != null && r.nonag != null);
    const rfMap = {
      all:  [`All (${nAll})`, `全部 (${nAll})`],
      dual: [`Dual-paradigm (${nDual})`, `双范式对比 (${nDual})`],
      W:    [`Wheeled (${nEmb('W')})`, `轮式 W (${nEmb('W')})`],
      B:    [`Bipedal (${nEmb('B')})`, `双足 B (${nEmb('B')})`],
      Q:    [`Quadruped (${nEmb('Q')})`, `四足 Q (${nEmb('Q')})`],
      M:    [`Mixed (${nEmb('M')})`, `混合 M (${nEmb('M')})`],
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
      s6.radarPinned = false;
      syncRadarTourBtn();
      syncRadarActive();
    });
    bindRadarHover();
    const radarShell = document.querySelector('#benchmark-results .s6-radar-shell');
    if (radarShell && 'ResizeObserver' in window) {
      let lastW = 0;
      new ResizeObserver(() => {
        const w = radarShell.clientWidth;
        if (!w || w === lastW) return;
        lastW = w;
        renderRadarStudio();
      }).observe(radarShell);
    }
    document.fonts?.ready.then(renderRadarConnectors);

    const tableWrap = document.querySelector('#panel-bench .s6-full-table-wrap');
    if (tableWrap) {
      tableWrap.addEventListener('scroll', syncTableScrollFade, { passive: true });
      window.addEventListener('resize', syncTableScrollFade, { passive: true });
    }

    // Native redesign-1220 theme & language events
    window.addEventListener('mm:themechange', () => {
      paintAtlasCanvas();
      syncStaticLabels();
      renderRadarStudio();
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
