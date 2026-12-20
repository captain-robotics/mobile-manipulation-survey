/**
 * Fig. 12 — Task Success Rates Across Seven Simulated Capabilities (R1)
 * Pure ES module, zero dependencies, Ora palette via CSS variables only.
 * No autoplay: opens in full un-dimmed state with one merged .ifig-bar
 * (line-mode .ifig-seg left + non-interactive .ifig-legend right).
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
    lineAria: 'Leading line visibility',
    lineBoth: 'Both lines',
    lineAgent: 'Agent-based',
    lineNonagent: 'Non-agent-based',
    notReportedShort: 'Not reported (0%)',
    bestAgent: 'Best Agent',
    bestNonagent: 'Best Non-agent',
    notReported: 'Not reported',
    rankComparableNote: 'Ranks are comparable only within each setting.',
    groupAgent: 'Agent-based',
    groupNonagent: 'Non-agent-based',
    rankPrefix: '#',
    interfaceLbl: 'Interface',
    noReportedAgentTt: 'No agent-based result reported in this setting (plotted at 0%).',
    noReportedNonagentTt: 'No non-agent-based result reported in this setting (plotted at 0%).',
    types: {
      agent: 'Agent',
      vla: 'VLA',
      wam: 'WAM',
      policy: 'Other policy',
      hybrid: 'Hybrid'
    },
    typesFull: {
      agent: 'Agent',
      vla: 'VLA',
      wam: 'WAM',
      policy: 'Other learned policy',
      hybrid: 'Hybrid system'
    }
  },
  zh: {
    ariaRoot: '七项移动操作仿真能力维度任务成功率交互雷达图',
    lineAria: '选择领先线显示',
    lineBoth: '双线对比',
    lineAgent: '智能体领先线',
    lineNonagent: '非智能体领先线',
    notReportedShort: '未报告 (0%)',
    bestAgent: '最佳智能体',
    bestNonagent: '最佳非智能体',
    notReported: '未报告',
    rankComparableNote: '排名仅在同一设置内可比。',
    groupAgent: '智能体方法',
    groupNonagent: '非智能体方法',
    rankPrefix: '#',
    interfaceLbl: '控制接口',
    noReportedAgentTt: '该设置下未报告智能体方法结果（以 0% 空心圆标示）。',
    noReportedNonagentTt: '该设置下未报告非智能体方法结果（以 0% 空心圆标示）。',
    types: {
      agent: '智能体',
      vla: 'VLA',
      wam: 'WAM',
      policy: '其他策略',
      hybrid: '混合系统'
    },
    typesFull: {
      agent: '智能体',
      vla: 'VLA',
      wam: 'WAM',
      policy: '其他学习策略',
      hybrid: '混合系统'
    }
  }
};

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
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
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
  return {
    x: CX + cos * r + -sin * tangentShift,
    y: CY + sin * r + cos * tangentShift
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
  const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    lineMode: 'both',
    pinnedAxis: null,       // null at rest => full un-dimmed overview of all 7 dimensions
    hoverAxis: null,
    detailAxis: 'long_horizon',
    selectedDot: null
  };

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'ifig-fig12';
  root.setAttribute('role', 'group');

  // ---------- Single Merged .ifig-bar: .ifig-seg (left) + .ifig-legend (right) ----------
  const bar = document.createElement('div');
  bar.className = 'ifig-bar';

  const lineSeg = document.createElement('div');
  lineSeg.className = 'ifig-seg';
  lineSeg.setAttribute('role', 'group');

  const lineBtns = {};
  [
    { id: 'both', swatch: null },
    { id: 'agent', swatch: 'is-agent' },
    { id: 'nonagent', swatch: 'is-nonagent' }
  ].forEach(({ id, swatch }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ifig-seg-btn';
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
    lineSeg.appendChild(btn);
  });

  // Non-interactive inline legend with 7px dots
  const legend = document.createElement('div');
  legend.className = 'ifig-legend';
  const legendItems = {};
  TYPE_ORDER.forEach((typeId) => {
    const item = document.createElement('span');
    item.className = 'ifig-legend-item';
    const dot = document.createElement('span');
    dot.className = 'f12-dot-swatch';
    dot.dataset.type = typeId;
    dot.setAttribute('aria-hidden', 'true');
    const txt = document.createElement('span');
    item.append(dot, txt);
    legendItems[typeId] = txt;
    legend.appendChild(item);
  });
  const nrLegendItem = document.createElement('span');
  nrLegendItem.className = 'ifig-legend-item';
  const ringA = document.createElement('span');
  ringA.className = 'f12-open-ring';
  ringA.setAttribute('aria-hidden', 'true');
  const ringB = document.createElement('span');
  ringB.className = 'f12-open-ring is-nonagent';
  ringB.setAttribute('aria-hidden', 'true');
  const nrLegendTxt = document.createElement('span');
  nrLegendItem.append(ringA, ringB, nrLegendTxt);
  legend.appendChild(nrLegendItem);

  bar.append(lineSeg, legend);
  root.appendChild(bar);

  // ---------- Main Board: 7 Side Cards + Center Radar + Phone 2-Col Chip Grid ----------
  const board = document.createElement('div');
  board.className = 'f12-board';

  const radarWrap = document.createElement('div');
  radarWrap.className = 'f12-radar-wrap';

  const svg = svgEl('svg', { viewBox: '0 0 570 506', class: 'f12-radar-svg', role: 'img' });

  // Rings
  const ringsGroup = svgEl('g', { 'aria-hidden': 'true' });
  ringsGroup.appendChild(svgEl('polygon', { points: ringPolygonPoints(R_CAP), class: 'f12-ring-poly is-even' }));
  [80, 60, 40, 20, 0].forEach((val, idx) => {
    const cls = val === 0 ? 'f12-ring-poly is-zero' : idx % 2 === 0 ? 'f12-ring-poly is-odd' : 'f12-ring-poly is-even';
    ringsGroup.appendChild(svgEl('polygon', { points: ringPolygonPoints(valToRadius(val)), class: cls }));
  });
  svg.appendChild(ringsGroup);

  // Wedges, spokes, axis labels
  const wedgesGroup = svgEl('g');
  const spokesGroup = svgEl('g');
  const wedgeEls = {};
  const spokeEls = {};
  const vertexEls = {};
  const axisCapEls = {};
  const axisHitEls = {};

  function toggleAxisFocus(axisId) {
    state.selectedDot = null;
    hideTooltip();
    if (state.pinnedAxis === axisId) {
      state.pinnedAxis = null;
    } else {
      state.pinnedAxis = axisId;
      state.detailAxis = axisId;
    }
    updateUi();
  }

  AXES.forEach((axis, i) => {
    const wedge = svgEl('path', { d: wedgePath(i), class: 'f12-wedge' });
    wedgeEls[axis.id] = wedge;
    wedgesGroup.appendChild(wedge);

    const p0 = polarPoint(i, R0);
    const pOut = polarPoint(i, R_CAP);
    const spoke = svgEl('line', {
      x1: p0.x.toFixed(1), y1: p0.y.toFixed(1),
      x2: pOut.x.toFixed(1), y2: pOut.y.toFixed(1),
      class: 'f12-spoke'
    });
    spokeEls[axis.id] = spoke;
    spokesGroup.appendChild(spoke);

    const vDot = svgEl('circle', { cx: pOut.x.toFixed(1), cy: pOut.y.toFixed(1), r: '3', class: 'f12-vertex-dot' });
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

    const hit = svgEl('path', { d: wedgePath(i), class: 'f12-axis-hit', role: 'button', tabindex: '0' });
    hit.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
      state.hoverAxis = axis.id;
      state.detailAxis = axis.id;
      updateUi();
    });
    hit.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverAxis === axis.id) {
        state.hoverAxis = null;
        updateUi();
      }
    });
    hit.addEventListener('click', () => toggleAxisFocus(axis.id));
    hit.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAxisFocus(axis.id);
      }
    });
    axisHitEls[axis.id] = hit;
    spokesGroup.appendChild(hit);
  });

  svg.append(wedgesGroup, spokesGroup);

  // Ring percentage labels
  const ringLabelsGroup = svgEl('g', { 'aria-hidden': 'true' });
  RINGS.forEach((val) => {
    const r = valToRadius(val);
    const y = val === 0 ? CY + 4 : CY + r * Math.cos(Math.PI / AXES.length) - 4;
    ringLabelsGroup.appendChild(svgEl('text', { x: CX, y: y.toFixed(1), class: 'f12-ring-lbl' }, `${val}%`));
  });
  svg.appendChild(ringLabelsGroup);

  // Leading polygons
  const agentPts = AXES.map((a, i) => {
    const p = polarPoint(i, valToRadius(a.bestAgent ? a.bestAgent.val : 0));
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');
  const nonagentPts = AXES.map((a, i) => {
    const p = polarPoint(i, valToRadius(a.bestNonagent ? a.bestNonagent.val : 0));
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');

  svg.append(
    svgEl('polygon', { points: nonagentPts, class: 'f12-poly-nonagent' }),
    svgEl('polygon', { points: agentPts, class: 'f12-poly-agent' })
  );

  // Not-reported open circles at 0%
  const nrGroup = svgEl('g');
  AXES.forEach((axis, i) => {
    const p0 = polarPoint(i, R0);
    const addNr = (group) => {
      const c = svgEl('circle', {
        cx: p0.x.toFixed(1), cy: p0.y.toFixed(1), r: '5.5',
        class: `f12-nr-dot f12-nr-${group}`,
        role: 'button', tabindex: '0'
      });
      c.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
        showTooltipForNr(axis, group, p0);
      });
      c.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        if (!state.selectedDot) hideTooltip();
      });
      c.addEventListener('click', (e) => {
        e.stopPropagation();
        state.pinnedAxis = axis.id;
        state.detailAxis = axis.id;
        state.selectedDot = { axisId: axis.id, nrGroup: group };
        updateUi();
        showTooltipForNr(axis, group, p0);
      });
      c.addEventListener('focus', () => showTooltipForNr(axis, group, p0));
      c.addEventListener('blur', () => { if (!state.selectedDot) hideTooltip(); });
      nrGroup.appendChild(c);
    };
    if (!axis.bestAgent) addNr('agent');
    if (!axis.bestNonagent) addNr('nonagent');
  });
  svg.appendChild(nrGroup);

  // All 35 top-5 entry dots
  const dotsGroup = svgEl('g');
  const dotEls = [];

  AXES.forEach((axis, axisIdx) => {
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

      g.appendChild(svgEl('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: '12', fill: 'transparent' }));
      g.appendChild(svgEl('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: isLeadAgent || isLeadNonagent ? '9.5' : '8', class: 'f12-dot-halo' }));
      g.appendChild(svgEl('circle', { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: isLeadAgent || isLeadNonagent ? '6.2' : '5.2', class: 'f12-dot-core' }));

      g.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
        state.hoverAxis = axis.id;
        state.detailAxis = axis.id;
        updateUi();
        showTooltipForEntry(axis, entry, p);
      });
      g.addEventListener('pointerleave', (e) => {
        if (e.pointerType !== 'mouse') return;
        state.hoverAxis = null;
        if (state.selectedDot) refreshSelectedTooltip();
        else hideTooltip();
        updateUi();
      });
      const selectDot = () => {
        state.pinnedAxis = axis.id;
        state.detailAxis = axis.id;
        state.selectedDot = { axisId: axis.id, entryIdx };
        updateUi();
        showTooltipForEntry(axis, entry, p);
      };
      g.addEventListener('click', (e) => { e.stopPropagation(); selectDot(); });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectDot(); }
      });
      g.addEventListener('focus', () => showTooltipForEntry(axis, entry, p));
      g.addEventListener('blur', () => { if (!state.selectedDot) hideTooltip(); });

      dotEls.push({ g, axis, entry, entryIdx, point: p });
      dotsGroup.appendChild(g);
    });
  });
  svg.appendChild(dotsGroup);

  const tooltip = document.createElement('div');
  tooltip.className = 'f12-tooltip';
  tooltip.setAttribute('role', 'status');
  tooltip.setAttribute('aria-live', 'polite');

  radarWrap.append(svg, tooltip);
  board.appendChild(radarWrap);

  // Desktop 7 Side Cards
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
      state.detailAxis = axis.id;
      updateUi();
    });
    card.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverAxis === axis.id) {
        state.hoverAxis = null;
        updateUi();
      }
    });
    card.addEventListener('click', () => toggleAxisFocus(axis.id));

    cardEls[axis.id] = { card, title, bench, rowAgent, rowNonagent };
    board.appendChild(card);
  });

  // Phone-only compact 2-column chip grid (~40px each)
  const mobGrid = document.createElement('div');
  mobGrid.className = 'f12-mob-grid';
  mobGrid.setAttribute('role', 'group');
  const mobChipEls = {};
  AXES.forEach((axis) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'f12-mob-chip';
    chip.dataset.axis = axis.id;
    const name = document.createElement('span');
    name.className = 'f12-mob-chip-name';
    const vals = document.createElement('span');
    vals.className = 'f12-mob-chip-vals';
    const aVal = axis.bestAgent ? `<span class="is-agent">${axis.bestAgent.display}</span>` : `<span>—</span>`;
    const nVal = axis.bestNonagent ? `<span class="is-nonagent">${axis.bestNonagent.display}</span>` : `<span>—</span>`;
    vals.innerHTML = `${aVal}<span>/</span>${nVal}`;
    chip.append(name, vals);
    chip.addEventListener('click', () => {
      state.pinnedAxis = axis.id;
      state.detailAxis = axis.id;
      state.selectedDot = null;
      hideTooltip();
      updateUi();
    });
    mobChipEls[axis.id] = { chip, name };
    mobGrid.appendChild(chip);
  });
  board.appendChild(mobGrid);

  root.appendChild(board);

  // ---------- Focused Dimension Top-5 Detail Panel ----------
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
  const detailSep = document.createElement('span');
  detailSep.className = 'f12-detail-sep';
  detailSep.textContent = ' · ';
  detailLeft.append(detailTitle, detailSep, detailScope);
  const detailNote = document.createElement('span');
  detailNote.className = 'f12-detail-note';
  detailHead.append(detailLeft, detailNote);

  const mobLeaders = document.createElement('div');
  mobLeaders.className = 'f12-mob-leaders';

  const top5Grid = document.createElement('div');
  top5Grid.className = 'f12-top5-grid';

  detail.append(detailHead, mobLeaders, top5Grid);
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
        <span>${t.typesFull[entry.type]}</span>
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
      showTooltipForNr(axis, state.selectedDot.nrGroup, polarPoint(AXES.indexOf(axis), R0));
      return;
    }
    const found = dotEls.find(
      (d) => d.axis.id === state.selectedDot.axisId && d.entryIdx === state.selectedDot.entryIdx
    );
    if (found) showTooltipForEntry(found.axis, found.entry, found.point);
  }

  function renderDetailPanel(axis) {
    const t = COPY[state.lang];
    detailTitle.textContent = state.lang === 'zh' ? axis.titleZh : axis.titleEn;
    detailScope.textContent = state.lang === 'zh' ? axis.scopeZh : axis.scopeEn;
    detailNote.textContent = t.rankComparableNote;

    const aStr = axis.bestAgent ? `${axis.bestAgent.name} (#${axis.bestAgent.rank}, ${axis.bestAgent.display})` : t.notReported;
    const nStr = axis.bestNonagent ? `${axis.bestNonagent.name} (#${axis.bestNonagent.rank}, ${axis.bestNonagent.display})` : t.notReported;
    mobLeaders.innerHTML = `
      <span><strong class="is-agent">${t.bestAgent}:</strong> ${aStr}</span>
      <span><strong class="is-nonagent">${t.bestNonagent}:</strong> ${nStr}</span>
    `;

    top5Grid.innerHTML = '';
    axis.entries.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f12-row-btn';
      const isSelected = Boolean(
        state.selectedDot && state.selectedDot.axisId === axis.id && state.selectedDot.entryIdx === idx
      );
      btn.classList.toggle('is-selected', isSelected);

      const groupLbl = entry.group === 'agent' ? t.groupAgent : t.groupNonagent;
      btn.innerHTML = `
        <div class="f12-row-top">
          <span class="f12-row-rank"><span class="f12-dot-swatch" data-type="${entry.type}"></span>#${entry.rank}</span>
          <span class="f12-row-sr">${entry.exact}</span>
        </div>
        <div class="f12-row-name">${entry.name}</div>
        <div class="f12-row-meta">${t.typesFull[entry.type]} · ${groupLbl}</div>
      `;

      btn.addEventListener('click', () => {
        state.pinnedAxis = axis.id;
        state.detailAxis = axis.id;
        state.selectedDot = { axisId: axis.id, entryIdx: idx };
        updateUi();
        refreshSelectedTooltip();
      });
      top5Grid.appendChild(btn);
    });
  }

  function updateUi() {
    const t = COPY[state.lang];
    const focusAxis = state.hoverAxis || state.pinnedAxis; // null at rest => un-dimmed!
    const shownDetailId = focusAxis || state.detailAxis;

    root.setAttribute('aria-label', t.ariaRoot);
    root.dataset.lineMode = state.lineMode;
    lineSeg.setAttribute('aria-label', t.lineAria);
    svg.setAttribute('aria-label', t.ariaRoot);

    lineBtns.both.lbl.textContent = t.lineBoth;
    lineBtns.agent.lbl.textContent = t.lineAgent;
    lineBtns.nonagent.lbl.textContent = t.lineNonagent;
    for (const [id, { btn }] of Object.entries(lineBtns)) {
      btn.setAttribute('aria-pressed', String(state.lineMode === id));
    }

    TYPE_ORDER.forEach((typeId) => {
      legendItems[typeId].textContent = t.types[typeId];
    });
    nrLegendTxt.textContent = t.notReportedShort;

    AXES.forEach((axis) => {
      const isAct = axis.id === focusAxis;
      // At rest, mark the setting whose top-5 is listed below, without dimming the rest.
      const isCur = !focusAxis && axis.id === shownDetailId;
      const isDetail = axis.id === shownDetailId;
      wedgeEls[axis.id].classList.toggle('is-active', isAct);
      spokeEls[axis.id].classList.toggle('is-active', isAct);
      spokeEls[axis.id].classList.toggle('is-current', isCur);
      vertexEls[axis.id].classList.toggle('is-active', isAct);
      axisCapEls[axis.id].classList.toggle('is-active', isAct);
      axisCapEls[axis.id].classList.toggle('is-current', isCur);
      axisCapEls[axis.id].textContent = state.lang === 'zh' ? axis.shortZh : axis.shortEn;
      axisHitEls[axis.id].setAttribute('aria-label', state.lang === 'zh' ? axis.titleZh : axis.titleEn);

      const c = cardEls[axis.id];
      c.card.classList.toggle('is-active', isAct);
      c.card.classList.toggle('is-current', isCur);
      c.card.classList.toggle('is-dim', Boolean(focusAxis) && !isAct);
      c.card.setAttribute('aria-pressed', String(isAct));
      c.title.textContent = state.lang === 'zh' ? axis.titleZh : axis.titleEn;
      c.bench.textContent = state.lang === 'zh' ? axis.benchZh : axis.benchEn;
      c.rowAgent.role.textContent = t.bestAgent;
      c.rowNonagent.role.textContent = t.bestNonagent;
      if (c.rowAgent.isNr) c.rowAgent.entry.textContent = t.notReported;
      if (c.rowNonagent.isNr) c.rowNonagent.entry.textContent = t.notReported;

      mobChipEls[axis.id].name.textContent = state.lang === 'zh' ? axis.titleZh : axis.shortEn;
      mobChipEls[axis.id].chip.setAttribute('aria-pressed', String(isDetail));
    });

    dotEls.forEach(({ g, axis, entry, entryIdx }) => {
      const isSel = Boolean(
        state.selectedDot && state.selectedDot.axisId === axis.id && state.selectedDot.entryIdx === entryIdx
      );
      g.classList.toggle('is-axis-dim', Boolean(focusAxis) && axis.id !== focusAxis);
      g.classList.toggle('is-selected', isSel);
      g.setAttribute(
        'aria-label',
        `${entry.name}, #${entry.rank} in ${axis.titleEn}, ${t.typesFull[entry.type]}, ${entry.exact}`
      );
    });

    const detailObj = AXES.find((a) => a.id === shownDetailId) || AXES[0];
    renderDetailPanel(detailObj);
    if (state.selectedDot) refreshSelectedTooltip();
  }

  // Initial render: full, un-dimmed static state (zero autoplay)
  updateUi();

  return {
    setLang(nextLang) {
      state.lang = nextLang === 'zh' ? 'zh' : 'en';
      updateUi();
    },
    destroy() {
      container.innerHTML = '';
    }
  };
}
