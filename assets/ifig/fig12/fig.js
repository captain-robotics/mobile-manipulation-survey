/**
 * Fig. 12 — Task Success Rates Across Seven Simulated Mobile Manipulation Capabilities
 * Pure ES module, zero dependencies, Ora palette via CSS variables only.
 * Data verified verbatim against benchmark-results.webp and Table tab:benchmark-results.
 *
 * API:
 *   export function mount(container, { lang = 'en' } = {})
 *   -> { setLang(lang), destroy() }
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

const TYPE_ORDER = ['agent', 'vla', 'wam', 'policy', 'hybrid'];

const COPY = {
  en: {
    ariaRoot: 'Interactive seven-axis radar chart of task success rates across simulated mobile manipulation capabilities',
    lineBoth: 'Both lines',
    lineAgent: 'Agent-based',
    lineNonagent: 'Non-agent-based',
    playTour: 'Cycle axes',
    pauseTour: 'Pause',
    top5Kicker: 'Top 5 per setting',
    notReportedZero: 'Not reported (shown at 0%)',
    bestAgent: 'Best Agent',
    bestNonagent: 'Best Non-agent',
    notReported: 'Not reported',
    rankComparableNote: 'Ranks are comparable only within each setting.',
    groupAgent: 'Agent-based',
    groupNonagent: 'Non-agent-based',
    rankPrefix: '#',
    inSetting: 'within',
    interfaceLbl: 'Interface',
    noReportedAgentTt: 'No agent-based result reported in this setting (plotted at 0%).',
    noReportedNonagentTt: 'No non-agent-based result reported in this setting (plotted at 0%).',
    types: {
      agent: 'Agent',
      vla: 'VLA',
      wam: 'WAM',
      policy: 'Other learned policy',
      hybrid: 'Hybrid system'
    }
  },
  zh: {
    ariaRoot: '七项移动操作仿真能力维度任务成功率交互雷达图',
    lineBoth: '双线对比',
    lineAgent: '智能体领先线',
    lineNonagent: '非智能体领先线',
    playTour: '轮播维度',
    pauseTour: '暂停',
    top5Kicker: '各设置前五',
    notReportedZero: '未报告（示于 0%）',
    bestAgent: '最佳智能体',
    bestNonagent: '最佳非智能体',
    notReported: '未报告',
    rankComparableNote: '排名仅在同一设置内可比。',
    groupAgent: '智能体方法',
    groupNonagent: '非智能体方法',
    rankPrefix: '#',
    inSetting: '设置内排名 ·',
    interfaceLbl: '控制接口',
    noReportedAgentTt: '该设置下未报告智能体方法结果（以 0% 空心圆标示）。',
    noReportedNonagentTt: '该设置下未报告非智能体方法结果（以 0% 空心圆标示）。',
    types: {
      agent: '智能体',
      vla: 'VLA',
      wam: 'WAM',
      policy: '其他学习策略',
      hybrid: '混合系统'
    }
  }
};

/**
 * Exact 7 axes (clockwise from 12 o'clock) and all 35 verified top-5 entries.
 * Source: benchmark-results.webp + Table tab:benchmark-results (_snapshots/ol-1220a/Sections/appendix.tex).
 */
const AXES = [
  {
    id: 'active_perception',
    titleEn: 'Active Perception',
    titleZh: '主动感知',
    shortEn: 'Active Perc.',
    shortZh: '主动感知',
    benchEn: 'RMMBench · No BEV map (proxy)',
    benchZh: 'RMMBench · 无鸟瞰图（代理）',
    scopeEn: '30 composite scenarios × 3 episodes, no BEV map · Task SR (proxy)',
    scopeZh: '30 项复合场景 × 3 回合，无 BEV 地图 · 任务成功率（代理）',
    bestAgent: { name: 'GPT-6-Astra', rank: 1, val: 40.0, display: '40.0%' },
    bestNonagent: null,
    entries: [
      { rank: 1, name: 'GPT-6-Astra', type: 'agent', group: 'agent', val: 40.0, exact: '40.00%', iface: 'Discrete skills', shift: 0 },
      { rank: 2, name: 'Gemini-3-Flash', type: 'agent', group: 'agent', val: 21.11, exact: '21.11%', iface: 'Discrete skills', shift: -9 },
      { rank: 3, name: 'Gemini-3-Pro', type: 'agent', group: 'agent', val: 17.78, exact: '17.78%', iface: 'Discrete skills', shift: 9 },
      { rank: 4, name: 'Doubao-SEED-2.0-Pro', type: 'agent', group: 'agent', val: 11.11, exact: '11.11%', iface: 'Discrete skills', shift: -9 },
      { rank: 5, name: 'Gemini-2.5-Pro', type: 'agent', group: 'agent', val: 10.0, exact: '10.00%', iface: 'Discrete skills', shift: 9 }
    ]
  },
  {
    id: 'memory',
    titleEn: 'Memory',
    titleZh: '记忆',
    shortEn: 'Memory',
    shortZh: '记忆',
    benchEn: 'RoboCasa-Mem · 9 tasks',
    benchZh: 'RoboCasa-Mem · 9 项任务',
    scopeEn: '9 tasks × 50 held-out seeds · Mean task SR',
    scopeZh: '9 项任务 × 50 个保留随机种子 · 平均任务成功率',
    bestAgent: { name: 'HMAP', rank: 1, val: 24.2, display: '24.2%' },
    bestNonagent: { name: 'π₀.₅', rank: 2, val: 16.2, display: '16.2%' },
    entries: [
      { rank: 1, name: 'HMAP', type: 'hybrid', group: 'agent', val: 24.2, exact: '24.2%', iface: '13-D actions at 20 Hz', shift: 0 },
      { rank: 2, name: 'π₀.₅', type: 'vla', group: 'nonagent', val: 16.2, exact: '16.2%', iface: '13-D actions at 20 Hz', shift: 0 },
      { rank: 3, name: 'DP', type: 'policy', group: 'nonagent', val: 2.0, exact: '2%', iface: '13-D actions at 20 Hz', shift: -11 },
      { rank: 3, name: 'MemER-style', type: 'hybrid', group: 'agent', val: 2.0, exact: '2%', iface: '13-D actions at 20 Hz', shift: 11 },
      { rank: 5, name: 'ACT', type: 'policy', group: 'nonagent', val: 0.0, exact: '0%', iface: '13-D actions at 20 Hz', shift: 13 }
    ]
  },
  {
    id: 'fine_manip',
    titleEn: 'Fine Manipulation',
    titleZh: '精细操作',
    shortEn: 'Fine Manip.',
    shortZh: '精细操作',
    benchEn: 'HumanoidDojo-Dex · 4 tasks',
    benchZh: 'HumanoidDojo-Dex · 4 项任务',
    scopeEn: 'S01–S04, 20 episodes per task, no tactile feedback · Mean task SR',
    scopeZh: 'S01–S04，每任务 20 回合，无触觉反馈 · 平均任务成功率',
    bestAgent: null,
    bestNonagent: { name: 'XR-1', rank: 1, val: 31.3, display: '31.3%' },
    entries: [
      { rank: 1, name: 'XR-1', type: 'vla', group: 'nonagent', val: 31.3, exact: '31.3%', iface: 'SONIC and Wuji hand actions', shift: 0 },
      { rank: 2, name: 'π₀.₅', type: 'vla', group: 'nonagent', val: 27.5, exact: '27.5%', iface: 'SONIC and Wuji hand actions', shift: 11 },
      { rank: 3, name: 'Fast-WAM', type: 'wam', group: 'nonagent', val: 22.5, exact: '22.5%', iface: 'SONIC and Wuji hand actions', shift: -10 },
      { rank: 4, name: 'Ψ₀', type: 'vla', group: 'nonagent', val: 16.3, exact: '16.3%', iface: 'SONIC and Wuji hand actions', shift: 8 },
      { rank: 5, name: 'Xiaomi-Robotics-1', type: 'vla', group: 'nonagent', val: 10.0, exact: '10.0%', iface: 'SONIC and Wuji hand actions', shift: -9 }
    ]
  },
  {
    id: 'whole_body',
    titleEn: 'Whole-Body Coordination',
    titleZh: '全身协调',
    shortEn: 'Whole-Body',
    shortZh: '全身协调',
    benchEn: 'LocoMan · 15 tasks',
    benchZh: 'LocoMan · 15 项任务',
    scopeEn: 'Tasks 71–85, 20 configurations per task · Mean task SR',
    scopeZh: '任务 71–85，每任务 20 组初始配置 · 平均任务成功率',
    bestAgent: null,
    bestNonagent: { name: 'WB-WAM', rank: 1, val: 55.67, display: '55.7%' },
    entries: [
      { rank: 1, name: 'WB-WAM', type: 'wam', group: 'nonagent', val: 55.67, exact: '55.67%', iface: 'SONIC tokens and hand-closure commands', shift: 0 },
      { rank: 2, name: 'π₀.₅', type: 'vla', group: 'nonagent', val: 40.0, exact: '40.00%', iface: 'SONIC tokens and hand-closure commands', shift: 9 },
      { rank: 3, name: 'MotionWAM', type: 'wam', group: 'nonagent', val: 34.67, exact: '34.67%', iface: 'SONIC tokens and hand-closure commands', shift: -10 },
      { rank: 4, name: 'GR00T N1.7', type: 'vla', group: 'nonagent', val: 31.0, exact: '31.00%', iface: 'SONIC tokens and hand-closure commands', shift: 12 },
      { rank: 5, name: 'OpenWAM', type: 'wam', group: 'nonagent', val: 24.67, exact: '24.67%', iface: 'SONIC tokens and hand-closure commands', shift: -7 }
    ]
  },
  {
    id: 'hri',
    titleEn: 'Human-Robot Interaction',
    titleZh: '人机交互',
    shortEn: 'HRI',
    shortZh: '人机交互',
    benchEn: 'Habitat 3.0 · Social Rearrangement',
    benchZh: 'Habitat 3.0 · 社交重排',
    scopeEn: '10 simulated partners, 3 training seeds · Team SR',
    scopeZh: '10 位仿真人类伙伴，3 组训练种子 · 团队成功率',
    bestAgent: null,
    bestNonagent: { name: 'Plan-Pop3', rank: 1, val: 71.79, display: '71.8%' },
    entries: [
      { rank: 1, name: 'Plan-Pop3', type: 'policy', group: 'nonagent', val: 71.79, exact: '71.79%', iface: 'Oracle skills', shift: 0 },
      { rank: 2, name: 'Plan-Pop4', type: 'policy', group: 'nonagent', val: 71.32, exact: '71.32%', iface: 'Oracle skills', shift: -13 },
      { rank: 3, name: 'Plan-Pop2', type: 'policy', group: 'nonagent', val: 70.23, exact: '70.23%', iface: 'Oracle skills', shift: 13 },
      { rank: 4, name: 'Learn-Single', type: 'policy', group: 'nonagent', val: 50.94, exact: '50.94%', iface: 'Oracle skills', shift: -9 },
      { rank: 5, name: 'Plan-Pop1', type: 'policy', group: 'nonagent', val: 50.44, exact: '50.44%', iface: 'Oracle skills', shift: 9 }
    ]
  },
  {
    id: 'instruction_gen',
    titleEn: 'Instruction Generalization',
    titleZh: '指令泛化',
    shortEn: 'Instruction',
    shortZh: '指令泛化',
    benchEn: 'EBench · Instruction (mixed interfaces)',
    benchZh: 'EBench · 指令泛化（混合接口）',
    scopeEn: '26 tasks (19 mobile, 7 tabletop) × 5 episodes · Instruction SR',
    scopeZh: '26 项任务（19 项移动，7 项桌面）× 5 回合 · 指令成功率',
    bestAgent: { name: 'GPT-6-Astra (direct)', rank: 5, val: 44.6, display: '44.6%' },
    bestNonagent: { name: 'OpenWAM-α', rank: 1, val: 60.0, display: '60.0%' },
    entries: [
      { rank: 1, name: 'OpenWAM-α', type: 'wam', group: 'nonagent', val: 60.0, exact: '60.0%', iface: 'Policy actions', shift: 0 },
      { rank: 2, name: 'InternW0-Δ', type: 'wam', group: 'nonagent', val: 52.3, exact: '52.3%', iface: 'Policy actions', shift: -11 },
      { rank: 3, name: 'Qwen-RobotManip', type: 'vla', group: 'nonagent', val: 51.5, exact: '51.5%', iface: 'Policy actions', shift: 11 },
      { rank: 4, name: 'π₀.₅', type: 'vla', group: 'nonagent', val: 46.2, exact: '46.2%', iface: 'Policy actions', shift: -12 },
      { rank: 5, name: 'GPT-6-Astra (direct)', type: 'agent', group: 'agent', val: 44.6, exact: '44.6%', iface: 'EEF and base waypoints', shift: 0 }
    ]
  },
  {
    id: 'long_horizon',
    titleEn: 'Long-Horizon Planning',
    titleZh: '长程规划',
    shortEn: 'Long-Horizon',
    shortZh: '长程规划',
    benchEn: 'BEHAVIOR-1K 2026 · 100 tasks',
    benchZh: 'BEHAVIOR-1K 2026 · 100 项任务',
    scopeEn: '100 tasks, 20 hidden instances per task · Full-task SR',
    scopeZh: '100 项任务，每任务 20 组隐藏实例 · 完整任务成功率',
    bestAgent: { name: 'The North Star', rank: 1, val: 48.2, display: '48.2%' },
    bestNonagent: { name: 'IF1001', rank: 2, val: 41.2, display: '41.2%' },
    entries: [
      { rank: 1, name: 'The North Star', type: 'hybrid', group: 'agent', val: 48.2, exact: '48.2%', iface: 'Robot action vectors or action chunks', shift: 0 },
      { rank: 2, name: 'IF1001', type: 'wam', group: 'nonagent', val: 41.2, exact: '41.2%', iface: 'Robot action vectors or action chunks', shift: 0 },
      { rank: 3, name: 'Cyber', type: 'wam', group: 'nonagent', val: 39.6, exact: '39.6%', iface: 'Robot action vectors or action chunks', shift: 12 },
      { rank: 4, name: 'Anyverse', type: 'hybrid', group: 'agent', val: 32.0, exact: '32.0%', iface: 'Robot action vectors or action chunks', shift: 9 },
      { rank: 5, name: 'Autolab', type: 'wam', group: 'nonagent', val: 30.9, exact: '30.9%', iface: 'Robot action vectors or action chunks', shift: -10 }
    ]
  }
];

const CX = 285;
const CY = 252;
const R0 = 38;
const R80 = 192;
const R_CAP = 205;
const R_LBL = 218;
const RINGS = [0, 20, 40, 60, 80];

function svgEl(tag, attrs = {}, text) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (text !== undefined) el.textContent = text;
  return el;
}

function axisAngle(idx) {
  return -Math.PI / 2 + (idx * 2 * Math.PI) / AXES.length;
}

function valToRadius(val) {
  return R0 + (Math.max(0, Math.min(85, val)) / 80) * (R80 - R0);
}

function polarPoint(idx, r, tangentShift = 0) {
  const a = axisAngle(idx);
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  const tx = -sin;
  const ty = cos;
  return {
    x: CX + cos * r + tx * tangentShift,
    y: CY + sin * r + ty * tangentShift
  };
}

function ringPolygonPoints(r) {
  return AXES.map((_, i) => {
    const p = polarPoint(i, r);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');
}

function wedgePath(idx) {
  const n = AXES.length;
  const pPrev = polarPoint((idx - 1 + n) % n, R_CAP);
  const pCurr = polarPoint(idx, R_CAP);
  const pNext = polarPoint((idx + 1) % n, R_CAP);
  const m1 = { x: (pPrev.x + pCurr.x) / 2, y: (pPrev.y + pCurr.y) / 2 };
  const m2 = { x: (pCurr.x + pNext.x) / 2, y: (pCurr.y + pNext.y) / 2 };
  return `M ${CX} ${CY} L ${m1.x.toFixed(1)} ${m1.y.toFixed(1)} L ${pCurr.x.toFixed(1)} ${pCurr.y.toFixed(1)} L ${m2.x.toFixed(1)} ${m2.y.toFixed(1)} Z`;
}

export function mount(container, { lang = 'en' } = {}) {
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    lineMode: 'both', // 'both' | 'agent' | 'nonagent'
    activeTypes: new Set(TYPE_ORDER),
    pinnedAxis: 'long_horizon',
    hoverAxis: null,
    selectedDot: null, // { axisId, entryIdx } | { axisId, nrGroup }
    playing: !reducedMotionMq.matches,
    visible: true,
    tourIdx: 6 // starts on Long-Horizon Planning
  };

  let tourTimer = null;

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'ifig-fig12';
  root.setAttribute('role', 'group');

  // ---------- Top Toolbar ----------
  const toolbar = document.createElement('div');
  toolbar.className = 'f12-toolbar';

  const lineTabs = document.createElement('div');
  lineTabs.className = 'f12-line-tabs';
  lineTabs.setAttribute('role', 'group');

  const lineBtns = {};
  [
    { id: 'both', swatch: null },
    { id: 'agent', swatch: 'is-agent' },
    { id: 'nonagent', swatch: 'is-nonagent' }
  ].forEach(({ id, swatch }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'f12-btn';
    btn.dataset.line = id;
    if (swatch) {
      const sw = document.createElement('span');
      sw.className = `f12-line-swatch ${swatch}`;
      sw.setAttribute('aria-hidden', 'true');
      btn.appendChild(sw);
    }
    const lbl = document.createElement('span');
    btn.appendChild(lbl);
    btn.addEventListener('click', () => {
      state.lineMode = id;
      updateUi();
    });
    lineBtns[id] = { btn, lbl };
    lineTabs.appendChild(btn);
  });

  const controls = document.createElement('div');
  controls.className = 'f12-controls';
  const btnTour = document.createElement('button');
  btnTour.type = 'button';
  btnTour.className = 'f12-ctrl-btn';
  btnTour.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"></svg><span></span>`;
  btnTour.addEventListener('click', () => {
    if (reducedMotionMq.matches) return;
    state.playing = !state.playing;
    if (state.playing) startTour();
    else stopTour();
    updateUi();
  });
  controls.appendChild(btnTour);

  toolbar.append(lineTabs, controls);
  root.appendChild(toolbar);

  // ---------- Type Filter Legend Bar ----------
  const legendBar = document.createElement('div');
  legendBar.className = 'f12-legend-bar';

  const typeFilters = document.createElement('div');
  typeFilters.className = 'f12-type-filters';
  const legendKicker = document.createElement('span');
  legendKicker.className = 'f12-legend-kicker';
  typeFilters.appendChild(legendKicker);

  const typeBtns = {};
  TYPE_ORDER.forEach((typeId) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'f12-type-pill';
    btn.dataset.type = typeId;
    const sw = document.createElement('span');
    sw.className = 'f12-dot-swatch';
    sw.dataset.type = typeId;
    sw.setAttribute('aria-hidden', 'true');
    const lbl = document.createElement('span');
    btn.append(sw, lbl);
    btn.addEventListener('click', () => {
      stopTour();
      state.playing = false;
      if (state.activeTypes.size === TYPE_ORDER.length) {
        // Clicking one pill isolates it immediately for fast exploration
        state.activeTypes = new Set([typeId]);
      } else if (state.activeTypes.has(typeId) && state.activeTypes.size === 1) {
        // Clicking the only active pill restores all
        state.activeTypes = new Set(TYPE_ORDER);
      } else if (state.activeTypes.has(typeId)) {
        state.activeTypes.delete(typeId);
      } else {
        state.activeTypes.add(typeId);
      }
      updateUi();
    });
    typeBtns[typeId] = { btn, lbl };
    typeFilters.appendChild(btn);
  });

  const legendMeta = document.createElement('div');
  legendMeta.className = 'f12-legend-meta';
  const openCircles = document.createElement('span');
  openCircles.className = 'f12-open-circles';
  const ringA = document.createElement('span');
  ringA.className = 'f12-open-ring';
  ringA.setAttribute('aria-hidden', 'true');
  const ringB = document.createElement('span');
  ringB.className = 'f12-open-ring is-nonagent';
  ringB.setAttribute('aria-hidden', 'true');
  const openText = document.createElement('span');
  openCircles.append(ringA, ringB, openText);
  legendMeta.appendChild(openCircles);

  legendBar.append(typeFilters, legendMeta);
  root.appendChild(legendBar);

  // ---------- Main Board: 7 Side Cards + Center Radar ----------
  const board = document.createElement('div');
  board.className = 'f12-board';

  // Center Radar Wrap
  const radarWrap = document.createElement('div');
  radarWrap.className = 'f12-radar-wrap';

  const svg = svgEl('svg', {
    viewBox: '0 0 570 506',
    class: 'f12-radar-svg',
    role: 'img'
  });

  // 1. Alternating heptagon rings (80 -> 0)
  const ringsGroup = svgEl('g', { 'aria-hidden': 'true' });
  ringsGroup.appendChild(svgEl('polygon', { points: ringPolygonPoints(R_CAP), class: 'f12-ring-poly is-even' }));
  [80, 60, 40, 20, 0].forEach((val, idx) => {
    const cls = val === 0 ? 'f12-ring-poly is-zero' : idx % 2 === 0 ? 'f12-ring-poly is-odd' : 'f12-ring-poly is-even';
    ringsGroup.appendChild(svgEl('polygon', { points: ringPolygonPoints(valToRadius(val)), class: cls }));
  });
  svg.appendChild(ringsGroup);

  // 2. Highlight wedges + Spokes + Axis captions + Hit wedges
  const wedgesGroup = svgEl('g');
  const spokesGroup = svgEl('g');
  const wedgeEls = {};
  const spokeEls = {};
  const vertexEls = {};
  const axisCapEls = {};
  const axisHitEls = {};

  AXES.forEach((axis, i) => {
    const wedge = svgEl('path', { d: wedgePath(i), class: 'f12-wedge' });
    wedgeEls[axis.id] = wedge;
    wedgesGroup.appendChild(wedge);

    const p0 = polarPoint(i, R0);
    const pOut = polarPoint(i, R_CAP);
    const spoke = svgEl('line', {
      x1: p0.x.toFixed(1),
      y1: p0.y.toFixed(1),
      x2: pOut.x.toFixed(1),
      y2: pOut.y.toFixed(1),
      class: 'f12-spoke'
    });
    spokeEls[axis.id] = spoke;
    spokesGroup.appendChild(spoke);

    const vDot = svgEl('circle', {
      cx: pOut.x.toFixed(1),
      cy: pOut.y.toFixed(1),
      r: '3',
      class: 'f12-vertex-dot'
    });
    vertexEls[axis.id] = vDot;
    spokesGroup.appendChild(vDot);

    const pLbl = polarPoint(i, R_LBL);
    const cosA = Math.cos(axisAngle(i));
    const sinA = Math.sin(axisAngle(i));
    const anchor = Math.abs(cosA) < 0.15 ? 'middle' : cosA > 0 ? 'start' : 'end';
    const dy = sinA < -0.6 ? -2 : sinA > 0.6 ? 9 : 3;
    const cap = svgEl('text', {
      x: pLbl.x.toFixed(1),
      y: (pLbl.y + dy).toFixed(1),
      'text-anchor': anchor,
      class: 'f12-axis-cap'
    });
    axisCapEls[axis.id] = cap;
    spokesGroup.appendChild(cap);

    const hit = svgEl('path', {
      d: wedgePath(i),
      class: 'f12-axis-hit',
      role: 'button',
      tabindex: '0'
    });
    hit.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
      state.hoverAxis = axis.id;
      updateUi();
    });
    hit.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverAxis === axis.id) {
        state.hoverAxis = null;
        updateUi();
      }
    });
    const pickAxis = () => {
      stopTour();
      state.playing = false;
      state.pinnedAxis = axis.id;
      state.selectedDot = null;
      hideTooltip();
      updateUi();
    };
    hit.addEventListener('click', pickAxis);
    hit.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pickAxis();
      }
    });
    axisHitEls[axis.id] = hit;
    spokesGroup.appendChild(hit);
  });

  svg.append(wedgesGroup, spokesGroup);

  // 3. Ring percentage labels along bottom midline (matching benchmark-results.webp)
  const ringLabelsGroup = svgEl('g', { 'aria-hidden': 'true' });
  RINGS.forEach((val) => {
    const r = valToRadius(val);
    const y = val === 0 ? CY + 4 : CY + r * Math.cos(Math.PI / AXES.length) - 4;
    ringLabelsGroup.appendChild(svgEl('text', { x: CX, y: y.toFixed(1), class: 'f12-ring-lbl' }, `${val}%`));
  });
  svg.appendChild(ringLabelsGroup);

  // 4. Leading Agent-based (dashed) and Non-agent-based (solid) polygons
  const agentPts = AXES.map((axis, i) => {
    const r = valToRadius(axis.bestAgent ? axis.bestAgent.val : 0);
    const p = polarPoint(i, r);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  const nonagentPts = AXES.map((axis, i) => {
    const r = valToRadius(axis.bestNonagent ? axis.bestNonagent.val : 0);
    const p = polarPoint(i, r);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  const polyNonagent = svgEl('polygon', { points: nonagentPts, class: 'f12-poly-nonagent' });
  const polyAgent = svgEl('polygon', { points: agentPts, class: 'f12-poly-agent' });
  svg.append(polyNonagent, polyAgent);

  // 5. Open circles at 0% for Not Reported categories
  const nrGroup = svgEl('g');
  AXES.forEach((axis, i) => {
    const p0 = polarPoint(i, R0);
    if (!axis.bestAgent) {
      const c = svgEl('circle', {
        cx: p0.x.toFixed(1),
        cy: p0.y.toFixed(1),
        r: '5.5',
        class: 'f12-nr-dot f12-nr-agent',
        role: 'button',
        tabindex: '0'
      });
      const showNr = () => {
        state.pinnedAxis = axis.id;
        state.selectedDot = { axisId: axis.id, nrGroup: 'agent' };
        updateUi();
        showTooltipForNr(axis, 'agent', p0);
      };
      c.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
        showTooltipForNr(axis, 'agent', p0);
      });
      c.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        if (!state.selectedDot) hideTooltip();
      });
      c.addEventListener('click', (e) => {
        e.stopPropagation();
        stopTour();
        state.playing = false;
        showNr();
      });
      c.addEventListener('focus', () => showTooltipForNr(axis, 'agent', p0));
      c.addEventListener('blur', () => { if (!state.selectedDot) hideTooltip(); });
      nrGroup.appendChild(c);
    }
    if (!axis.bestNonagent) {
      const c = svgEl('circle', {
        cx: p0.x.toFixed(1),
        cy: p0.y.toFixed(1),
        r: '5.5',
        class: 'f12-nr-dot f12-nr-nonagent',
        role: 'button',
        tabindex: '0'
      });
      const showNr = () => {
        state.pinnedAxis = axis.id;
        state.selectedDot = { axisId: axis.id, nrGroup: 'nonagent' };
        updateUi();
        showTooltipForNr(axis, 'nonagent', p0);
      };
      c.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
        showTooltipForNr(axis, 'nonagent', p0);
      });
      c.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        if (!state.selectedDot) hideTooltip();
      });
      c.addEventListener('click', (e) => {
        e.stopPropagation();
        stopTour();
        state.playing = false;
        showNr();
      });
      c.addEventListener('focus', () => showTooltipForNr(axis, 'nonagent', p0));
      c.addEventListener('blur', () => { if (!state.selectedDot) hideTooltip(); });
      nrGroup.appendChild(c);
    }
  });
  svg.appendChild(nrGroup);

  // 6. All 35 Top-5 Entry Dots
  const dotsGroup = svgEl('g');
  const dotEls = [];

  AXES.forEach((axis, axisIdx) => {
    // Render non-leading dots first, leading dots on top
    const ordered = axis.entries.map((entry, entryIdx) => ({ entry, entryIdx }));
    ordered.sort((a, b) => b.entry.rank - a.entry.rank);

    ordered.forEach(({ entry, entryIdx }) => {
      const isLeadAgent = Boolean(axis.bestAgent && axis.bestAgent.name === entry.name && entry.group === 'agent');
      const isLeadNonagent = Boolean(axis.bestNonagent && axis.bestNonagent.name === entry.name && entry.group === 'nonagent');
      const p = polarPoint(axisIdx, valToRadius(entry.val), entry.shift || 0);

      const g = svgEl('g', {
        class: `f12-dot${isLeadAgent ? ' is-lead-agent' : ''}${isLeadNonagent ? ' is-lead-nonagent' : ''}`,
        'data-axis': axis.id,
        'data-type': entry.type,
        'data-entry': entryIdx,
        role: 'button',
        tabindex: '0'
      });

      // Larger invisible hit circle for easy touch/hover
      g.appendChild(svgEl('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: '12', fill: 'transparent' }));
      g.appendChild(svgEl('circle', {
        cx: p.x.toFixed(1),
        cy: p.y.toFixed(1),
        r: isLeadAgent || isLeadNonagent ? '9.5' : '8',
        class: 'f12-dot-halo'
      }));
      g.appendChild(svgEl('circle', {
        cx: p.x.toFixed(1),
        cy: p.y.toFixed(1),
        r: isLeadAgent || isLeadNonagent ? '6.2' : '5.2',
        class: 'f12-dot-core'
      }));

      g.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
        state.hoverAxis = axis.id;
        updateUi();
        showTooltipForEntry(axis, entry, p);
      });
      g.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        state.hoverAxis = null;
        if (state.selectedDot) {
          refreshSelectedTooltip();
        } else {
          hideTooltip();
        }
        updateUi();
      });
      const selectDot = () => {
        stopTour();
        state.playing = false;
        state.pinnedAxis = axis.id;
        state.selectedDot = { axisId: axis.id, entryIdx };
        updateUi();
        showTooltipForEntry(axis, entry, p);
      };
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        selectDot();
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectDot();
        }
      });
      g.addEventListener('focus', () => showTooltipForEntry(axis, entry, p));
      g.addEventListener('blur', () => { if (!state.selectedDot) hideTooltip(); });

      dotEls.push({ g, axis, entry, entryIdx, point: p });
      dotsGroup.appendChild(g);
    });
  });
  svg.appendChild(dotsGroup);

  // Floating Tooltip
  const tooltip = document.createElement('div');
  tooltip.className = 'f12-tooltip';
  tooltip.setAttribute('role', 'status');
  tooltip.setAttribute('aria-live', 'polite');

  radarWrap.append(svg, tooltip);
  board.appendChild(radarWrap);

  // 7 Side Cards
  const cardEls = {};
  AXES.forEach((axis) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'f12-card';
    card.dataset.axis = axis.id;

    const head = document.createElement('div');
    head.className = 'f12-card-head';
    const title = document.createElement('div');
    title.className = 'f12-card-title';
    const bench = document.createElement('div');
    bench.className = 'f12-card-bench';
    head.append(title, bench);

    const body = document.createElement('div');
    body.className = 'f12-card-body';

    const makeBarRow = (kind, data) => {
      const row = document.createElement('div');
      row.className = 'f12-bar-row';
      const meta = document.createElement('div');
      meta.className = 'f12-bar-meta';
      const role = document.createElement('span');
      role.className = `f12-bar-role is-${kind}`;
      const entry = document.createElement('span');
      entry.className = data ? 'f12-bar-entry' : 'f12-bar-entry is-nr';
      if (data) entry.textContent = data.name;
      meta.append(role, entry);

      const track = document.createElement('div');
      track.className = 'f12-bar-track';
      if (data) {
        const pct = Math.min(76, (data.val / 80) * 76);
        const fill = document.createElement('div');
        fill.className = `f12-bar-fill is-${kind}`;
        fill.style.width = `${pct.toFixed(1)}%`;
        const rk = document.createElement('span');
        rk.className = 'f12-bar-rank';
        rk.textContent = `#${data.rank}`;
        fill.appendChild(rk);

        const val = document.createElement('span');
        val.className = `f12-bar-val is-${kind}`;
        val.textContent = data.display;
        track.append(fill, val);
      }
      row.append(meta, track);
      return { row, role, entry, isNr: !data };
    };

    const rowAgent = makeBarRow('agent', axis.bestAgent);
    const rowNonagent = makeBarRow('nonagent', axis.bestNonagent);
    body.append(rowAgent.row, rowNonagent.row);
    card.append(head, body);

    card.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
      state.hoverAxis = axis.id;
      updateUi();
    });
    card.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverAxis === axis.id) {
        state.hoverAxis = null;
        updateUi();
      }
    });
    card.addEventListener('click', () => {
      stopTour();
      state.playing = false;
      state.pinnedAxis = axis.id;
      state.selectedDot = null;
      hideTooltip();
      updateUi();
    });

    cardEls[axis.id] = { card, title, bench, rowAgent, rowNonagent };
    board.appendChild(card);
  });

  root.appendChild(board);

  // ---------- Focused Dimension Top-5 Detail Breakdown ----------
  const detail = document.createElement('div');
  detail.className = 'f12-detail';
  detail.setAttribute('aria-live', 'polite');

  const detailHead = document.createElement('div');
  detailHead.className = 'f12-detail-head';
  const detailLeft = document.createElement('div');
  const detailTitle = document.createElement('span');
  detailTitle.className = 'f12-detail-title';
  const detailScope = document.createElement('span');
  detailScope.className = 'f12-detail-scope';
  detailLeft.append(detailTitle, ' · ', detailScope);
  const detailNote = document.createElement('span');
  detailNote.className = 'f12-detail-note';
  detailHead.append(detailLeft, detailNote);

  const top5Grid = document.createElement('div');
  top5Grid.className = 'f12-top5-grid';

  detail.append(detailHead, top5Grid);
  root.appendChild(detail);
  container.appendChild(root);

  function positionTooltip(svgPoint) {
    const leftPct = (svgPoint.x / 570) * 100;
    const topPct = (svgPoint.y / 506) * 100;
    tooltip.style.left = leftPct > 56 ? 'auto' : `${Math.max(4, leftPct + 4)}%`;
    tooltip.style.right = leftPct > 56 ? `${Math.max(4, 100 - leftPct + 4)}%` : 'auto';
    tooltip.style.top = topPct > 68 ? 'auto' : `${Math.max(4, topPct - 8)}%`;
    tooltip.style.bottom = topPct > 68 ? `${Math.max(4, 100 - topPct + 5)}%` : 'auto';
  }

  function showTooltipForEntry(axis, entry, svgPoint) {
    const t = COPY[state.lang];
    const groupLbl = entry.group === 'agent' ? t.groupAgent : t.groupNonagent;
    const benchTitle = state.lang === 'zh' ? axis.benchZh : axis.benchEn;
    tooltip.innerHTML = `
      <div class="f12-tt-head">
        <span class="f12-tt-name">${entry.name}</span>
        <span class="f12-tt-val">${entry.exact}</span>
      </div>
      <div class="f12-tt-meta">
        <span class="f12-dot-swatch" data-type="${entry.type}"></span>
        <span>${t.types[entry.type]}</span>
        <span>·</span>
        <span>${groupLbl}</span>
        <span>·</span>
        <span>${t.rankPrefix}${entry.rank}</span>
      </div>
      <div class="f12-tt-sub">${benchTitle} · ${t.interfaceLbl}: ${entry.iface}</div>
    `;
    positionTooltip(svgPoint);
    tooltip.classList.add('is-open');
  }

  function showTooltipForNr(axis, group, svgPoint) {
    const t = COPY[state.lang];
    const title = state.lang === 'zh' ? axis.titleZh : axis.titleEn;
    const msg = group === 'agent' ? t.noReportedAgentTt : t.noReportedNonagentTt;
    tooltip.innerHTML = `
      <div class="f12-tt-head">
        <span class="f12-tt-name">${title}</span>
        <span class="f12-tt-val">${t.notReported}</span>
      </div>
      <div class="f12-tt-sub">${msg}</div>
    `;
    positionTooltip(svgPoint);
    tooltip.classList.add('is-open');
  }

  function hideTooltip() {
    tooltip.classList.remove('is-open');
  }

  function refreshSelectedTooltip() {
    if (!state.selectedDot) return;
    const axis = AXES.find((a) => a.id === state.selectedDot.axisId);
    if (!axis) return;
    if (state.selectedDot.nrGroup) {
      const idx = AXES.indexOf(axis);
      showTooltipForNr(axis, state.selectedDot.nrGroup, polarPoint(idx, R0));
      return;
    }
    const found = dotEls.find(
      (d) => d.axis.id === state.selectedDot.axisId && d.entryIdx === state.selectedDot.entryIdx
    );
    if (found) showTooltipForEntry(found.axis, found.entry, found.point);
  }

  function effectiveAxisId() {
    return state.hoverAxis || state.pinnedAxis;
  }

  function renderDetailPanel(axis) {
    const t = COPY[state.lang];
    detailTitle.textContent = state.lang === 'zh' ? axis.titleZh : axis.titleEn;
    detailScope.textContent = state.lang === 'zh' ? axis.scopeZh : axis.scopeEn;
    detailNote.textContent = t.rankComparableNote;

    top5Grid.innerHTML = '';
    axis.entries.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f12-row-btn';
      const isSelected = Boolean(
        state.selectedDot && state.selectedDot.axisId === axis.id && state.selectedDot.entryIdx === idx
      );
      const isVisible = state.activeTypes.has(entry.type);
      btn.classList.toggle('is-selected', isSelected);
      btn.classList.toggle('is-filtered-out', !isVisible);

      const groupLbl = entry.group === 'agent' ? t.groupAgent : t.groupNonagent;
      btn.innerHTML = `
        <div class="f12-row-top">
          <span class="f12-row-rank"><span class="f12-dot-swatch" data-type="${entry.type}"></span>#${entry.rank}</span>
          <span class="f12-row-sr">${entry.exact}</span>
        </div>
        <div class="f12-row-name">${entry.name}</div>
        <div class="f12-row-meta">${t.types[entry.type]} · ${groupLbl}</div>
      `;

      btn.addEventListener('click', () => {
        stopTour();
        state.playing = false;
        state.pinnedAxis = axis.id;
        state.selectedDot = { axisId: axis.id, entryIdx: idx };
        updateUi();
        refreshSelectedTooltip();
      });

      top5Grid.appendChild(btn);
    });
  }

  function updateUi() {
    const t = COPY[state.lang];
    const activeAxisId = effectiveAxisId();

    root.setAttribute('aria-label', t.ariaRoot);
    root.dataset.lineMode = state.lineMode;
    svg.setAttribute('aria-label', t.ariaRoot);

    lineBtns.both.lbl.textContent = t.lineBoth;
    lineBtns.agent.lbl.textContent = t.lineAgent;
    lineBtns.nonagent.lbl.textContent = t.lineNonagent;
    for (const [id, { btn }] of Object.entries(lineBtns)) {
      btn.setAttribute('aria-pressed', String(state.lineMode === id));
    }

    btnTour.setAttribute('aria-pressed', String(state.playing));
    btnTour.querySelector('span').textContent = state.playing ? t.pauseTour : t.playTour;
    btnTour.querySelector('svg').innerHTML = state.playing
      ? '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'
      : '<polygon points="6,4 20,12 6,20"/>';

    legendKicker.textContent = t.top5Kicker;
    openText.textContent = t.notReportedZero;

    const soloActive = state.activeTypes.size === 1;
    TYPE_ORDER.forEach((typeId) => {
      const { btn, lbl } = typeBtns[typeId];
      const on = state.activeTypes.has(typeId);
      lbl.textContent = t.types[typeId];
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('is-solo', soloActive && on);
    });

    AXES.forEach((axis) => {
      const isAct = axis.id === activeAxisId;
      wedgeEls[axis.id].classList.toggle('is-active', isAct);
      spokeEls[axis.id].classList.toggle('is-active', isAct);
      vertexEls[axis.id].classList.toggle('is-active', isAct);
      axisCapEls[axis.id].classList.toggle('is-active', isAct);
      axisCapEls[axis.id].textContent = state.lang === 'zh' ? axis.shortZh : axis.shortEn;
      axisHitEls[axis.id].setAttribute('aria-label', state.lang === 'zh' ? axis.titleZh : axis.titleEn);

      const c = cardEls[axis.id];
      c.card.classList.toggle('is-active', isAct);
      c.card.classList.toggle('is-dim', !isAct && Boolean(activeAxisId));
      c.card.setAttribute('aria-pressed', String(isAct));
      c.title.textContent = state.lang === 'zh' ? axis.titleZh : axis.titleEn;
      c.bench.textContent = state.lang === 'zh' ? axis.benchZh : axis.benchEn;
      c.rowAgent.role.textContent = t.bestAgent;
      c.rowNonagent.role.textContent = t.bestNonagent;
      if (c.rowAgent.isNr) c.rowAgent.entry.textContent = t.notReported;
      if (c.rowNonagent.isNr) c.rowNonagent.entry.textContent = t.notReported;
    });

    dotEls.forEach(({ g, axis, entry, entryIdx }) => {
      const typeOn = state.activeTypes.has(entry.type);
      const axisMatch = axis.id === activeAxisId;
      const isSel = Boolean(
        state.selectedDot && state.selectedDot.axisId === axis.id && state.selectedDot.entryIdx === entryIdx
      );
      g.classList.toggle('is-filtered-out', !typeOn);
      g.classList.toggle('is-axis-dim', typeOn && !axisMatch);
      g.classList.toggle('is-selected', isSel);
      g.setAttribute(
        'aria-label',
        `${entry.name}, #${entry.rank} in ${axis.titleEn}, ${t.types[entry.type]}, ${entry.exact}`
      );
    });

    const activeAxisObj = AXES.find((a) => a.id === activeAxisId) || AXES[0];
    renderDetailPanel(activeAxisObj);
    if (state.selectedDot) refreshSelectedTooltip();
  }

  function startTour() {
    if (tourTimer !== null || !state.playing || !state.visible || reducedMotionMq.matches) return;
    tourTimer = window.setInterval(() => {
      if (state.hoverAxis || !state.visible) return;
      state.tourIdx = (state.tourIdx + 1) % AXES.length;
      state.pinnedAxis = AXES[state.tourIdx].id;
      state.selectedDot = null;
      hideTooltip();
      updateUi();
    }, 4200);
  }

  function stopTour() {
    if (tourTimer !== null) {
      window.clearInterval(tourTimer);
      tourTimer = null;
    }
  }

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      state.visible = entry.isIntersecting;
      if (state.visible && state.playing && !reducedMotionMq.matches) {
        startTour();
      } else {
        stopTour();
      }
    },
    { threshold: 0.15 }
  );
  io.observe(root);

  const onReducedMotionChange = (e) => {
    if (e.matches) {
      state.playing = false;
      stopTour();
      updateUi();
    }
  };
  reducedMotionMq.addEventListener('change', onReducedMotionChange);

  updateUi();
  if (state.playing) startTour();

  return {
    setLang(nextLang) {
      state.lang = nextLang === 'zh' ? 'zh' : 'en';
      updateUi();
    },
    destroy() {
      stopTour();
      io.disconnect();
      reducedMotionMq.removeEventListener('change', onReducedMotionChange);
      container.innerHTML = '';
    }
  };
}
