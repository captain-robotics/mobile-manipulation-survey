// Fig. 1 · native guided overview (R6, 2026-12-21).
// The paper's three-column figure is redrawn on a fixed 1200 x 690 design
// stage in site tokens; a camera (translate + scale on the stage) fits it to the
// viewport (no zoom since 2026-12-21). On phones the viewport becomes a
// horizontally pannable window with a legibility floor on the scale, and each
// step pans the window to its region unless the reader has just panned.
import { chapters, panels, challenges } from './narration.js?v=20261222-r20';

// R9 §C viewport-start gate. on(true) once the figure has held ≥35% visible (tall
// figures: ≥45% of the viewport) for 120 ms; on(false) when it drops below 5%.
// The 56 px masthead and the bottom 8% of the viewport don't count as visible.
function viewGate(el, on) {
  let timer = 0, inView = false;
  const shown = () => {
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(innerHeight * .92, r.bottom) - Math.max(56, r.top)) / Math.max(1, r.height);
  };
  const io = new IntersectionObserver(([e]) => {
    const h = e.boundingClientRect.height, vh = innerHeight;
    const need = h > .85 * vh ? Math.min(.35, .45 * vh / h) : .35;
    if (e.intersectionRatio >= need - 1e-3) {
      // Re-measure when the debounce ends: a late callback during a layout shift must
      // not start a figure that has already moved away.
      if (!inView && !timer) timer = setTimeout(() => {
        timer = 0;
        if (shown() < need - 1e-3) return;
        inView = true;
        on(true);
      }, 120);
      return;
    }
    clearTimeout(timer);
    timer = 0;
    if (inView && e.intersectionRatio < .05) { inView = false; on(false); }
  }, { rootMargin: '-56px 0px -8% 0px', threshold: [0, .05, .1, .15, .2, .25, .3, .35, .5] });
  io.observe(el);
  return { disconnect() { clearTimeout(timer); io.disconnect(); } };
}
import { doorMarks, challengeIcons, reprIcons } from './art.js?v=20261222-r25';

const W = 1200, H = 690;

// ---------------------------------------------------------------- copy
const T = {
  name: ['Figure 1 guided overview', '图 1 综述导览'],
  intro: ['Mobile manipulation from a coordination perspective: when coordination is essential, how it is achieved, and what it brings.', '从协同视角看移动操作：何时需要协同、如何实现、带来什么收益。'],
  overview: ['Overview', '全景'],
  tour: ['Guided tour', '分步导览'],
  step: ['Step', '步骤'],
  previous: ['Previous step', '上一步'],
  next: ['Next step', '下一步'],
  play: ['Play', '播放'],
  pause: ['Pause', '暂停'],
  replay: ['Replay', '重播'],
  hold: ['Hover pause', '悬停暂停'],
  // R12 item 4: caption-bar kicker + optional voice narration.
  kicker: ['Guided tour', '导览'],
  narrate: ['Narrate', '语音讲解'],
  narrateAria: ['Read the tour aloud', '朗读导览'],
  global: ['Section view', '全局'],
  // R17 (PI: what do the thick and thin progress marks mean?): key under the track.
  legendSteps: ['Steps:', '步骤：'],
  legendGlobal: ['section view', '全局'],
  legendLocal: ['detail', '细节'],
  chipQ1: ['Q1 · When', 'Q1 · 何时'],
  chipQ2: ['Q2 · How', 'Q2 · 如何'],
  chipQ3: ['Q3 · Benefits', 'Q3 · 收益'],
  // Q1
  poor: ['Poor Stance', '站位不当'], reach: ['Reach Lost', '够不着'],
  planned: ['Planned Stance', '规划站位'], short: ['Short Pull', '短程拉开'],
  wider: ['Wider Pull', '开得更大'], stepBack: ['Move Back', '向后移动'],
  // §3
  pacTitle: ['PAC & Functional Expansion', 'PAC 与功能扩展'],
  planning: ['Planning', '规划'], planningSub: ['Task reasoning & planning', '任务推理与规划'],
  acting: ['Acting', '动作'], actingSub: ['Action generation', '动作生成'],
  controlling: ['Controlling', '控制'], controllingSub: ['Real-time control', '实时控制'],
  agent: ['Agent', '智能体'], policy: ['Policy', '策略'], wbc: ['WBC', 'WBC'],
  boundary: ['Functional boundary', '功能边界'], expanding: ['Expanding scope', '范围扩展'],
  routes: ['Possible Routes', '可能的路线'],
  generalist: ['Generalist Agent', '通用智能体'], generalistNote: ['Calls tools or writes programs', '调用工具或编写程序'],
  toolLLM: ['Tool-Using LLM', '使用工具的大模型'], viaTools: ['via tools / code', '经由工具 / 代码'],
  wbController: ['WB Controller', '全身控制器'],
  specialist: ['Robotics Specialist', '机器人专用模型'], specialistNote: ['Learns actions alongside language', '与语言一同学习动作'],
  nativePolicy: ['Action-Native Policy', '动作原生策略'], viaNative: ['via native actions', '经由原生动作'],
  // §4–5
  teleop: ['Robot Teleoperation', '机器人遥操作'], sensorized: ['Sensorized Demos', '传感器示教'],
  human: ['Human Videos', '人类视频'], sim: ['Simulation Data', '仿真数据'],
  processing: ['Processing & Observation', '处理与观测'],
  filter: ['Screen & Align', '筛选与对齐'], reconstruct: ['Reconstruct & Adapt', '重建与适配'], annotate: ['Filter, Annotate & Validate', '过滤、标注与校验'],
  head: ['Head', '头部'], waist: ['Waist', '腰部'], base: ['Base', '底盘'],
  headCam: ['Head Cam', '头部相机'], eef: ['EEF', '末端'], wristCam: ['Wrist Cam', '腕部相机'],
  reprTitle: ['Representation & Embodiments', '表示与本体'],
  actionRepr: ['Action Representation', '动作表示'],
  actions: ['Actions', '动作'], frames: ['Frames', '参考系'], encoding: ['Encoding', '编码'],
  targets: ['Target Embodiments', '目标本体'],
  wheeled: ['Wheeled', '轮式'], quadruped: ['Quadruped', '四足'], humanoid: ['Humanoid', '人形'], hybrid: ['Hybrid', '混合'],
  // §6–8
  agentBased: ['Agent-based', '基于智能体'], nonAgent: ['Non-agent-based', '非智能体'],
  everyday: ['Everyday Services', '日常服务'], professional: ['Professional Operations', '专业作业'], dynamic: ['Dynamic Interaction', '动态交互'],
  deployed: ['Demo → Deployed', '演示 → 部署'],
};
// Sec. 8 card labels as printed in the paper figure; ZH and tooltips follow the narration file.
const challengeShort = ['Long-Horizon Coordination', 'Whole-Body Dynamics', 'Safety under Uncertainty',
  'Cross-Embodiment Representations', 'Data Scaling & Continual Learning', 'Diagnostic Evaluation'];
// Radar axes clockwise from the top, values = best reported success (%) in Fig. 13 / Intro.pdf
// (R12, 21 Dec: "Instruction Generalization" -> "Generalization", 46.2 / 44.6 per appendix Tab. C.1).
// (R13, 22 Dec: Long-Horizon Planning agent 48.2 -> 60.8, GPT-Ada, as in the 22 Dec Intro.pdf and Tab. C.1.)
const radar = [
  { key: ['Active Perception', '主动感知'], agent: 40.0, non: null },
  { key: ['Memory', '记忆'], agent: 24.2, non: 16.2 },
  { key: ['Fine Manipulation', '精细操作'], agent: null, non: 31.3 },
  { key: ['Whole-Body Coordination', '全身协同'], agent: null, non: 55.67 },
  { key: ['Human-Robot Interaction', '人机交互'], agent: null, non: 71.79 },
  { key: ['Generalization', '泛化'], agent: 46.2, non: 44.6 },
  { key: ['Long-Horizon Planning', '长时程规划'], agent: 60.8, non: 41.2 },
];

// ---------------------------------------------------------------- steps
const parentOf = r => {
  if (r === 'q2.pac' || r === 'q2.routes') return 'q2.sec3';
  if (r === 'q2.data' || r === 'q2.processing' || r === 'q2.representation') return 'q2.sec45';
  return r.includes('.') ? r.split('.')[0] : null;
};
const ancestors = r => { const out = []; for (let p = parentOf(r); p; p = parentOf(p)) out.push(p); return out; };
// Local boxes keep their specific page anchors; globals use the panel table.
const localLinks = {
  'q1.poor': ['#door-demo', '1–2'], 'q1.planned': ['#door-demo', '1–2'], 'q1.wider': ['#door-demo', '1–2'],
  'q2.pac': ['#framework', '3'], 'q2.routes': ['#framework-generalists', '3'],
  'q2.data': ['#data-sources', '4'], 'q2.processing': ['#data-processing', '4'], 'q2.representation': ['#representations', '5'],
};
const panelFor = r => panels[r] || panels[ancestors(r).find(a => panels[a])];
const steps = chapters.flatMap(ch => ch.steps.map(s => {
  const panel = panelFor(s.region);
  const own = panels[s.region];
  const m = /^§([\d–]+)\s+(.*)$/.exec(panel.en);
  const [href, section] = localLinks[s.region] || [panel.href, panel.section || m?.[1]];
  const label = own
    ? { en: own.en.replace(/^§[\d–]+\s+/, ''), zh: own.zh.replace(/^§[\d–]+\s+/, '') }
    : { en: panel.en.replace(/^§[\d–]+\s+/, ''), zh: panel.zh.replace(/^§[\d–]+\s+/, '') };
  return { ...s, global: s.kind === 'global', chapter: ch.id, title: ch.title, href, section, label };
}));
const last = steps.length - 1;
const starts = chapters.map(ch => steps.findIndex(s => s.chapter === ch.id));
const stepOf = region => steps.findIndex(s => s.region === region);

// ---------------------------------------------------------------- markup
const at = (x, y, w, h) => `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
const t = key => `<span data-t="${key}"></span>`;
const badge = (cls, mark, key) => `<span class="f1-badge ${cls}"><b aria-hidden="true">${mark}</b>${t(key)}</span>`;
const pa = '<i class="f1-l f1-p">P</i><i class="f1-l f1-a">A</i>';
const cc = '<i class="f1-l f1-c">C</i>';
const pyramid = (() => {
  // Tier trapezoids widen with depth, like the paper's data pyramid.
  const Wd = 196, top = 8, tier = 72, gap = 9, w0 = 120, w1 = 192, span = 4 * tier + 3 * gap;
  const wAt = y => w0 + (w1 - w0) * (y - top) / span;
  return [['teleop', 'teleop'], ['sensorized', 'sensorized'], ['human', 'human'], ['sim', 'sim']].map(([src, key], i) => {
    const y0 = top + i * (tier + gap), y1 = y0 + tier;
    const a = (Wd - wAt(y0)) / 2, b = (Wd - wAt(y1)) / 2;
    const clip = `polygon(${a}px 0,${Wd - a}px 0,${Wd - b}px ${tier}px,${b}px ${tier}px)`;
    return `<div class="f1-tier" data-src="${src}" style="top:${y0}px;height:${tier}px;clip-path:${clip}">
      <span class="f1-tier-band">${t(key)}</span>
      <img src="IMG/src-${src}.webp" alt="" decoding="async" draggable="false">
    </div>`;
  }).join('');
})();
const radarSvg = (() => {
  const R = 47, cx = 120, cy = 88;
  const pt = (i, v) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / 7;
    return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v];
  };
  const ring = v => radar.map((_, i) => pt(i, v).map(n => n.toFixed(1)).join(',')).join(' ');
  const line = (key, order) => {
    const pts = order.map(i => pt(i, radar[i][key] / 100));
    return `<polyline class="f1-rd-${key}" points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}"/>`
      + pts.map(p => `<circle class="f1-rd-${key}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.4"/>`).join('');
  };
  const anchors = ['middle', 'start', 'start', 'start', 'end', 'end', 'end'];
  // Two-line labels as in the paper; data-v tells setLang how to stack them.
  const labels = radar.map((r, i) => {
    const [x, y] = pt(i, i === 0 ? 1.16 : 1.14);
    const v = i === 0 ? 'up' : (i === 3 || i === 4 ? 'down' : 'mid');
    return `<text class="f1-rd-label" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchors[i]}" data-tr="${i}" data-v="${v}"></text>`;
  }).join('');
  return `<svg class="f1-radar" viewBox="0 0 240 176" aria-hidden="true">
    ${[1, .75, .5, .25].map(v => `<polygon class="f1-rd-ring" points="${ring(v)}"/>`).join('')}
    ${radar.map((_, i) => { const [x, y] = pt(i, 1); return `<line class="f1-rd-spoke" x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }).join('')}
    <text class="f1-rd-tick" x="${cx + 3}" y="${cy + 3}">0%</text>
    <text class="f1-rd-tick" x="${cx + 3}" y="${cy + R * .5 + 3}">50%</text>
    <text class="f1-rd-tick" x="${cx + 3}" y="${cy + R * .96}">100%</text>
    ${line('non', [1, 2, 3, 4, 5, 6])}
    ${line('agent', [5, 6, 0, 1])}
    ${labels}
  </svg>`;
})();
const doorArt = key => `<svg class="f1-marks" viewBox="0 0 111 111" aria-hidden="true">${doorMarks[key]
  .map(m => `<path class="${m.kind === 'x' ? 'f1-mark-x' : 'f1-mark-path'}" d="${m.d}"/>`).join('')}</svg>`;
const card = (region, key, img, y, badgeHtml) => `
  <div class="f1-box f1-card" data-region="${region}" style="${at(12, y, 198, 204)}">
    <span class="f1-card-title">${t(key)}</span>
    <span class="f1-door"><img src="IMG/door-${img}.webp?v=20261222-r25" alt="" decoding="async" draggable="false">${doorArt(img)}</span>
    ${badgeHtml}
  </div>`;

function markup() {
  return `
  <div class="f1-frame f1-colframe" data-region="q1" style="${at(4, 46, 214, 640)}"></div>
  <div class="f1-frame f1-colframe is-ghost" data-region="q2" style="${at(224, 46, 714, 640)}"></div>
  <div class="f1-frame f1-colframe is-ghost" data-region="q3" style="${at(940, 46, 260, 640)}"></div>

  <div class="f1-head" data-region="q1" data-q="q1" style="${at(4, 0, 214, 40)}"><b>Q1</b>${t('p.q1')}</div>
  <div class="f1-head" data-region="q2" data-q="q2" style="${at(228, 0, 706, 40)}"><b>Q2</b>${t('p.q2')}</div>
  <div class="f1-head" data-region="q3" data-q="q3" style="${at(944, 0, 252, 40)}"><b>Q3</b>${t('p.q3')}</div>
  <span class="f1-chev" style="left:217px;top:9px">›</span>
  <span class="f1-chev" style="left:933px;top:9px">›</span>

  ${card('q1.poor', 'poor', 'poor', 54, badge('is-fail', '✕', 'reach'))}
  ${card('q1.planned', 'planned', 'planned', 267, badge('is-plan', '✓', 'short'))}
  ${card('q1.wider', 'wider', 'wider', 480, badge('is-ctrl', '✓', 'stepBack'))}

  <div class="f1-frame f1-sec" data-region="q2.sec3" style="${at(228, 46, 706, 262)}"></div>
  <div class="f1-band" data-region="q2.sec3" style="${at(228, 46, 706, 32)}"><b>§3</b>${t('p.q2.sec3')}</div>
  <div class="f1-box f1-pac" data-region="q2.pac" style="${at(238, 86, 290, 214)}">
    <span class="f1-box-title">${t('pacTitle')}</span>
    <svg class="f1-strata" viewBox="0 0 270 156" aria-hidden="true">
      <rect class="f1-st-p" x="0" y="0" width="270" height="52" rx="6"/>
      <rect class="f1-st-a" x="0" y="52" width="270" height="52"/>
      <rect class="f1-st-c" x="0" y="104" width="270" height="52" rx="6"/>
      <rect class="f1-st-frame" x=".5" y=".5" width="269" height="155" rx="6"/>
      <path class="f1-lobe f1-lobe-a" d="M128 52h2c6 0 6 4 6 10v14c0 10 6 16 16 16h22c10 0 16-6 16-16V62c0-6 0-10 6-10h2"/>
      <path class="f1-lobe f1-lobe-p" d="M188 52h2c6 0 6-4 6-10V24c0-10 6-16 16-16h18c10 0 16 6 16 16v18c0 6 0 10 6 10h2"/>
      <path class="f1-lobe f1-lobe-c" d="M206 104h2c6 0 6-4 6-10V78c0-10 6-16 16-16h14c10 0 16 6 16 16v16c0 6 0 10 6 10h2"/>
      <line class="f1-st-line" x1="0" y1="52" x2="270" y2="52"/>
      <line class="f1-st-line" x1="0" y1="104" x2="270" y2="104"/>
      <path class="f1-arr f1-arr-p" d="M170 40v10m-4-4 4 4 4-4"/>
      <path class="f1-arr f1-arr-a" d="M221 66V54m-4.5 4.5L221 54l4.5 4.5"/>
      <path class="f1-arr f1-arr-c" d="M237 124v-14m-4.5 4.5L237 110l4.5 4.5"/>
      <text class="f1-lobe-label f1-ink-p" x="163" y="77" text-anchor="middle" data-t="agent"></text>
      <text class="f1-lobe-label f1-ink-a" x="221" y="30" text-anchor="middle" data-t="policy"></text>
      <text class="f1-lobe-label f1-ink-c" x="237" y="88" text-anchor="middle" data-t="wbc"></text>
      ${[['p', 'P', 'planning', 0], ['a', 'A', 'acting', 52], ['c', 'C', 'controlling', 104]].map(([c, L, key, y]) => `
        <rect class="f1-st-badge f1-fill-${c}" x="8" y="${y + 11}" width="28" height="28" rx="6"/>
        <text class="f1-st-letter" x="22" y="${y + 30}" text-anchor="middle">${L}</text>
        <text class="f1-st-name f1-ink-${c}" x="44" y="${y + 24}" data-t="${key}"></text>
        <text class="f1-st-sub" x="44" y="${y + 38}" data-t="${key}Sub"></text>`).join('')}
    </svg>
    <span class="f1-legend"><i class="f1-dash"></i>${t('boundary')}<i class="f1-updown">↓↑</i>${t('expanding')}</span>
  </div>
  <span class="f1-chev f1-chev-sm" style="left:530px;top:176px">›</span>
  <div class="f1-box f1-routes" data-region="q2.routes" style="${at(540, 86, 386, 214)}">
    <span class="f1-box-title">${t('routes')}</span>
    <div class="f1-route is-gen">
      <div class="f1-route-head"><strong>${t('generalist')}</strong><em>${t('generalistNote')}</em></div>
      <div class="f1-route-flow"><span class="f1-node is-p">${pa}${t('toolLLM')}</span><span class="f1-via">${t('viaTools')}</span><span class="f1-node is-c">${cc}${t('wbController')}</span></div>
    </div>
    <div class="f1-route is-spec">
      <div class="f1-route-head"><strong>${t('specialist')}</strong><em>${t('specialistNote')}</em></div>
      <div class="f1-route-flow"><span class="f1-node is-a">${pa}${t('nativePolicy')}</span><span class="f1-via">${t('viaNative')}</span><span class="f1-node is-c">${cc}${t('wbController')}</span></div>
    </div>
  </div>

  <div class="f1-frame f1-sec" data-region="q2.sec45" style="${at(228, 316, 706, 370)}"></div>
  <div class="f1-band" data-region="q2.sec45" style="${at(228, 316, 706, 32)}"><b>§4–5</b>${t('p.q2.sec45')}</div>
  <div class="f1-box f1-data is-bare" data-region="q2.data" style="${at(236, 356, 196, 324)}">${pyramid}</div>
  <span class="f1-chev f1-chev-sm" style="left:434px;top:500px">›</span>
  <div class="f1-box f1-proc" data-region="q2.processing" style="${at(446, 356, 236, 324)}">
    <span class="f1-box-band">${t('processing')}</span>
    <span class="f1-pill" style="top:38px">${t('filter')}</span>
    <span class="f1-pill" style="top:70px">${t('reconstruct')}</span>
    <span class="f1-pill" style="top:102px">${t('annotate')}</span>
    <i class="f1-vline" style="top:60px;height:10px"></i><i class="f1-vline" style="top:92px;height:10px"></i><i class="f1-vline is-long" style="top:124px;height:16px"></i>
    <span class="f1-scene" style="${at(8, 142, 220, 171)}">
      <img src="IMG/obs-scene.webp" alt="" decoding="async" draggable="false">
      <b class="f1-body is-head" style="left:3%;top:15%">${t('head')}</b>
      <b class="f1-body is-waist" style="left:3%;top:40%">${t('waist')}</b>
      <b class="f1-body is-base" style="left:3%;top:73%">${t('base')}</b>
      <span class="f1-cam is-cam" style="left:84%;top:35%">${t('headCam')}</span>
      <span class="f1-cam is-eef" style="left:49%;top:65%">${t('eef')}</span>
      <span class="f1-cam is-eef" style="left:83%;top:80%">${t('wristCam')}</span>
    </span>
  </div>
  <span class="f1-chev f1-chev-sm" style="left:684px;top:500px">›</span>
  <div class="f1-box f1-repr" data-region="q2.representation" style="${at(694, 356, 232, 324)}">
    <span class="f1-box-band">${t('reprTitle')}</span>
    <span class="f1-pill" style="top:38px">${t('actionRepr')}</span>
    <div class="f1-glyphs">
      <span><i class="f1-glyph">${reprIcons.actions}</i>${t('actions')}</span>
      <span><i class="f1-glyph">${reprIcons.frames}</i>${t('frames')}</span>
      <span><i class="f1-glyph">${reprIcons.encoding}</i>${t('encoding')}</span>
    </div>
    <span class="f1-pill" style="top:124px">${t('targets')}</span>
    <div class="f1-embodiments">
      ${['wheeled', 'quadruped', 'humanoid', 'hybrid'].map(k => `<span><img src="IMG/emb-${k}.webp" alt="" decoding="async" draggable="false">${t(k)}</span>`).join('')}
    </div>
  </div>

  <div class="f1-frame f1-sec" data-region="q3.benchmarks" style="${at(944, 46, 252, 224)}"></div>
  <div class="f1-band" data-region="q3.benchmarks" style="${at(944, 46, 252, 32)}"><b>§6</b>${t('p.q3.benchmarks')}</div>
  <div class="f1-box f1-bench is-bare" data-region="q3.benchmarks" style="${at(950, 80, 240, 186)}">
    ${radarSvg}
    <span class="f1-rd-legend"><span class="is-agent"><i></i>${t('agentBased')}</span><span class="is-non"><i></i>${t('nonAgent')}</span></span>
  </div>

  <div class="f1-frame f1-sec" data-region="q3.applications" style="${at(944, 278, 252, 200)}"></div>
  <div class="f1-band" data-region="q3.applications" style="${at(944, 278, 252, 32)}"><b>§7</b>${t('p.q3.applications')}</div>
  <div class="f1-box f1-apps is-bare" data-region="q3.applications" style="${at(950, 312, 240, 162)}">
    <svg class="f1-app-arc" viewBox="0 0 240 162" aria-hidden="true"><path d="M30 104C38 52 78 30 120 28s82 24 90 76"/><path d="M116 120h8"/></svg>
    <span class="f1-app" style="${at(62, 0, 116, 72)}"><img src="IMG/app-everyday.webp" alt="" decoding="async" draggable="false">${t('everyday')}</span>
    <span class="f1-deploy" style="left:120px;top:84px">${t('deployed')}</span>
    <span class="f1-app" style="${at(0, 100, 114, 62)}"><img src="IMG/app-professional.webp" alt="" decoding="async" draggable="false">${t('professional')}</span>
    <span class="f1-app" style="${at(126, 100, 114, 62)}"><img src="IMG/app-dynamic.webp" alt="" decoding="async" draggable="false">${t('dynamic')}</span>
  </div>

  <div class="f1-frame f1-sec" data-region="q3.challenges" style="${at(944, 486, 252, 200)}"></div>
  <div class="f1-band" data-region="q3.challenges" style="${at(944, 486, 252, 32)}"><b>§8</b>${t('p.q3.challenges')}</div>
  <div class="f1-box f1-chal is-bare" data-region="q3.challenges" style="${at(950, 522, 240, 160)}">
    ${challengeIcons.map((svg, i) => `<span class="f1-ch" data-ch="${i}"><i>${svg}</i><span data-tc="${i}"></span></span>`).join('')}
  </div>`;
}

// ---------------------------------------------------------------- helpers
const two = n => String(n).padStart(2, '0');
const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
// cubic-bezier(.65,0,.35,1)-like ease in/out for the camera.
const ease = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

let serial = 0;
export function mount(container, opts = {}) {
  const base = new URL(opts.siteRoot || './', document.baseURI);
  const imgBase = new URL('assets/ifig/fig1/img/', base).href;
  const reduce = matchMedia(opts.reducedMotion ? 'all' : '(prefers-reduced-motion: reduce)');
  let reduced = reduce.matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const uid = ++serial;
  const root = document.createElement('div');
  root.className = 'ifig-fig1';
  root.tabIndex = 0;
  root.setAttribute('role', 'group');
  root.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight Home End Space');
  root.innerHTML = `
    <div class="ifig-bar">
      <div class="ifig-group f1-chapters"></div>
      <div class="ifig-group f1-transport">
        <span class="f1-hold" aria-hidden="true"></span>
        <span class="f1-counter"></span>
        <button type="button" class="ifig-btn icon-only f1-prev"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg></button>
        <button type="button" class="ifig-btn f1-play"><svg viewBox="0 0 14 14" width="12" height="12" fill="currentColor" aria-hidden="true"><path class="f1-i-pause" d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z"/><path class="f1-i-play" d="M2.5 1l10 6-10 6z"/></svg><span></span></button>
        <button type="button" class="ifig-btn icon-only f1-next"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg></button>
        <button type="button" class="ifig-btn f1-replay"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 4.5A6 6 0 1 1 2 9M2.5 1v4h4"/></svg><span></span></button>
      </div>
    </div>
    <div class="f1-window">
      <div class="f1-viewport">
        <div class="f1-sizer" aria-hidden="true"></div>
        <div class="f1-stage" aria-hidden="true" style="width:${W}px;height:${H}px">${markup().replaceAll('IMG/', imgBase)}</div>
      </div>
    </div>
    <div class="ifig-readout f1-caption">
      <div class="f1-line">
        <div class="f1-script" aria-live="polite" aria-atomic="true">
          <div class="f1-meta"><span class="f1-kicker"><i class="f1-eq" aria-hidden="true"><b></b><b></b><b></b></i><span class="f1-kicker-l"></span></span><span class="f1-meta-t"></span></div>
          <div class="f1-sentence"></div>
        </div>
        <a class="ifig-readout-link"></a>
      </div>
      <div class="f1-track"></div>
      <div class="f1-stepkey" aria-hidden="true"><span class="f1-stepkey-t"></span><span class="f1-key is-global"><i></i><span></span></span><span class="f1-key"><i></i><span></span></span></div>
    </div>`;
  container.replaceChildren(root);
  const find = s => root.querySelector(s);
  const viewport = find('.f1-viewport');
  const stage = find('.f1-stage');
  const sizer = find('.f1-sizer');
  const pane = find('.f1-window');
  const toggle = find('.f1-play'), prev = find('.f1-prev'), next = find('.f1-next'), restart = find('.f1-replay');
  const voiceBtn = find('.f1-voice');
  const jump = find('.ifig-readout-link');
  const holdTag = find('.f1-hold');
  const pills = find('.f1-chapters');
  const track = find('.f1-track');
  const items = [...stage.querySelectorAll('[data-region]')].map(el => ({ el, region: el.dataset.region }));

  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  const L = pair => pair[lang === 'zh' ? 1 : 0];

  // ------------------------------------------------ chips + track
  const button = (parent, cls, onClick) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls;
    b.addEventListener('click', onClick);
    parent.append(b);
    return b;
  };
  const overviewChip = button(pills, 'ifig-chip f1-chip-all', () => user(() => go(-1)));
  const chips = chapters.map((ch, c) => {
    const chip = button(pills, 'ifig-chip', () => user(() => go(starts[c])));
    chip.dataset.chapter = ch.id;
    chip.innerHTML = `<i class="ifig-dot"></i><span class="f1-chip-q">${ch.id.toUpperCase()} ·</span><span class="f1-chip-l"></span>`;
    return chip;
  });
  const ticks = [];
  const segments = chapters.map((ch, c) => {
    const seg = document.createElement('div');
    seg.className = 'f1-segment';
    seg.dataset.chapter = ch.id;
    seg.style.flexGrow = ch.steps.length + ch.steps.filter(s => s.kind === 'global').length * .4;
    const title = button(seg, 'f1-title', () => user(() => go(starts[c])));
    const rail = document.createElement('div');
    rail.className = 'f1-rail';
    seg.append(rail);
    track.append(seg);
    ch.steps.forEach((s, j) => {
      const i = starts[c] + j;
      const tick = button(rail, `f1-tick${s.kind === 'global' ? ' is-global' : ''}`, () => user(() => go(i)));
      tick.innerHTML = '<i></i>';
      ticks.push(tick);
    });
    return { seg, title };
  });

  // ------------------------------------------------ geometry
  function rectOf(el) {
    let x = 0, y = 0;
    for (let n = el; n && n !== stage; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    return [x, y, x + el.offsetWidth, y + el.offsetHeight];
  }
  const regionRects = {};
  function measureRegions() {
    for (const { el, region } of items) {
      const r = rectOf(el);
      for (const id of [region, ...ancestors(region)]) {
        const u = regionRects[id];
        regionRects[id] = u ? [Math.min(u[0], r[0]), Math.min(u[1], r[1]), Math.max(u[2], r[2]), Math.max(u[3], r[3])] : r;
      }
    }
  }

  let vw = 0, vh = 0;
  let cam = null;            // current { cx, cy, s }
  let flight = null;         // { from, to, t, ms, bump }
  // A small gutter so frame borders and focus shadows never touch the clip edge.
  const GUTTER = 14;
  // Phone pan window (CSS turns on overflow-x there): the stage never drops below a
  // legibility floor; the sizer gives the window its scroll width and its height
  // (so a classic scrollbar adds height instead of clipping the stage).
  const PAN_FLOOR = 676 / W;   // ~0.56x: the stage stays at least 676 px wide
  const PAN_GUTTER = 5;        // per side, around the scaled stage
  let pan = false;
  function fitScale() {
    if (!pan) return Math.min(vw / (W + GUTTER), vh / (H + GUTTER));
    return Math.max(PAN_FLOOR, vw / (W + GUTTER));
  }
  // PI (2026-12-21): no camera zoom — the whole figure stays in view so readers
  // can click any panel at any time; steps only highlight their region in place.
  const ZOOM = false;
  function cameraFor(step) {
    const fit = fitScale();
    if (!step || !ZOOM) return { cx: W / 2, cy: H / 2, s: fit };
    const [x0, y0, x1, y1] = regionRects[step.region];
    const pad = step.global ? 12 : 26;
    const s0 = Math.min(vw / (x1 - x0 + 2 * pad), vh / (y1 - y0 + 2 * pad));
    // Globals frame the whole column/section; locals zoom further in.
    const cap = step.global ? Math.max(fit * 1.7, 1.15) : Math.max(fit * 2.05, 1.6);
    const s = clamp(s0, fit, cap);
    return clampCam({ cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, s });
  }
  function clampCam(c) {
    const m = 6;
    const hw = vw / (2 * c.s), hh = vh / (2 * c.s);
    const cx = 2 * hw >= W + 2 * m ? W / 2 : clamp(c.cx, hw - m, W - hw + m);
    const cy = 2 * hh >= H + 2 * m ? H / 2 : clamp(c.cy, hh - m, H - hh + m);
    return { cx, cy, s: c.s };
  }
  function apply(c) {
    let x = vw / 2 - c.cx * c.s;
    const y = vh / 2 - c.cy * c.s;
    // Pan window: the stage starts at the gutter and the scroll offset does the rest.
    if (pan && W * c.s + 2 * PAN_GUTTER > vw) x = PAN_GUTTER;
    stage.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${c.s.toFixed(4)})`;
  }
  // quick: Replay (R12) caps the flight at 260 ms so the tour restarts at once;
  // other flights and step pans are capped at FLIGHT_MS (R17: was 620 ms and up).
  const FLIGHT_MS = 340;   // R27: was 450
  function aim(step, instant, quick = false) {
    const to = cameraFor(step);
    if (!cam || instant || reduced || !visible()) {
      flight = null;
      cam = to;
      stage.classList.remove('is-flying');
      apply(cam);
      return;
    }
    const from = flight ? current() : cam;
    // Moving between distant local boxes: ease out a little mid-flight.
    const dist = Math.hypot(to.cx - from.cx, to.cy - from.cy) * Math.min(from.s, to.s) / Math.max(vw, vh);
    const bump = clamp(dist * .5, 0, .28) * (Math.min(from.s, to.s) > fitScale() * 1.2 ? 1 : .3);
    const ms = Math.min(quick ? 260 : FLIGHT_MS, 220 + 170 * clamp(Math.abs(Math.log(to.s / from.s)) + dist));
    flight = { from, to, t: 0, ms, bump };
    stage.classList.add('is-flying');
    schedule();
  }
  function current() {
    const { from, to, t: tt, ms, bump } = flight;
    const p = ease(clamp(tt / ms));
    const s = from.s * Math.pow(to.s / from.s, p) * (1 - bump * Math.sin(Math.PI * p));
    return { cx: from.cx + (to.cx - from.cx) * p, cy: from.cy + (to.cy - from.cy) * p, s };
  }
  function fly(dt) {
    flight.t += dt;
    cam = current();
    if (flight.t >= flight.ms) {
      cam = flight.to;
      flight = null;
      stage.classList.remove('is-flying');
    }
    apply(cam);
  }

  // ------------------------------------------------ phone pan window
  const MANUAL_MS = 9000;      // a reader's own pan wins over step pans for this long
  let manualAt = -Infinity;    // last time the reader panned by hand
  let panAnim = null;          // { from, to, t0, ms }
  let panRaf = 0;
  let setLeft = null;          // last scrollLeft written by code (to tell our scrolls from theirs)
  const maxLeft = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  function writeLeft(x) {
    viewport.scrollLeft = x;
    setLeft = viewport.scrollLeft;
  }
  function stopPan() {
    if (panRaf) cancelAnimationFrame(panRaf);
    panRaf = 0; panAnim = null;
  }
  function panTarget(step) {
    const s = cam?.s || fitScale();
    const r = step && regionRects[step.region];
    // Overview: rest on the left edge, where the tour starts.
    if (!r) return 0;
    const mid = PAN_GUTTER + (r[0] + r[2]) / 2 * s;
    return clamp(mid - viewport.clientWidth / 2, 0, maxLeft());
  }
  function panTo(step, { instant = false, force = false, quick = false } = {}) {
    if (!pan) return;
    if (!force && performance.now() - manualAt < MANUAL_MS) return;
    const to = Math.round(panTarget(step));
    const from = viewport.scrollLeft;
    stopPan();
    if (Math.abs(to - from) < 1) return;
    if (instant || reduced || !visible()) { writeLeft(to); edges(); return; }
    panAnim = { from, to, t0: null, ms: Math.min(quick ? 320 : FLIGHT_MS, 280 + 200 * clamp(Math.abs(to - from) / Math.max(1, viewport.clientWidth))) };
    const tick = now => {
      panRaf = 0;
      if (!panAnim) return;
      if (panAnim.t0 === null) panAnim.t0 = now;
      const p = clamp((now - panAnim.t0) / panAnim.ms);
      writeLeft(panAnim.from + (panAnim.to - panAnim.from) * ease(p));
      if (p < 1) panRaf = requestAnimationFrame(tick); else panAnim = null;
    };
    panRaf = requestAnimationFrame(tick);
  }
  function edges() {
    const x = viewport.scrollLeft, m = maxLeft();
    pane.classList.toggle('is-pan', pan && m > 0);
    pane.classList.toggle('is-start', x <= 1);
    pane.classList.toggle('is-end', x >= m - 1);
  }
  function grabbed() { manualAt = performance.now(); stopPan(); }
  viewport.addEventListener('scroll', () => {
    // A scroll that is not the offset we just wrote came from the reader.
    if (pan && (setLeft === null || Math.abs(viewport.scrollLeft - setLeft) > 1.5)) grabbed();
    setLeft = null;
    edges();
  }, { passive: true });
  // Touch / pen down on the window: the reader is taking over (also stops a pan mid-flight).
  viewport.addEventListener('pointerdown', e => { if (pan && e.pointerType !== 'mouse') stopPan(); }, { passive: true });
  viewport.addEventListener('wheel', e => { if (pan && Math.abs(e.deltaX) > Math.abs(e.deltaY)) grabbed(); }, { passive: true });

  // ------------------------------------------------ state
  let index = -1, fraction = 0;
  let mode = 'idle';         // 'auto' while the tour plays, 'manual' after an explicit action
  let hover = false;         // transient pause while a fine pointer moves over the figure
  let inView = false, toured = false, destroyed = false, raf = 0, prevTime = null;
  let holdTimer = 0, resumeTimer = 0;
  let elapsed = 0;           // ms into the current step (voice mode timing)
  // R12 item 3: the first autoplay holds the overview only briefly (was 1800 ms;
  // R17: 600 -> 400 ms; R27: 250 ms).
  const OVERVIEW_MS = 250;
  // R17 (PI, 22 Dec: "too slow"): each step holds just long enough for a fast reader
  // to take in its line (35 ms/char EN, 80 ms/char ZH), never under 1.7 s. Was
  // max(2200 global / 3400 local, 56 or 125 ms/char): tour 86.6 -> ~53 s EN,
  // 66.9 -> ~40 s ZH. Hover/focus still pauses, and Prev/Next skip at any time.
  // R27 (PI: still a little slow): 35/80 -> 22/50 ms per char, floor 1.7 -> 1.1 s;
  // tour ~53 -> ~33 s EN, ~40 -> ~25 s ZH.
  const READ_MS = { en: 22, zh: 50 }, MIN_STEP_MS = 1100;

  function visible() { return !destroyed && inView && !document.hidden; }
  function running() { return mode === 'auto' && !hover && visible() && !reduced; }
  function duration(i) {
    if (i < 0) return OVERVIEW_MS;
    return Math.max(MIN_STEP_MS, steps[i][lang].length * READ_MS[lang]);
  }

  function classify() {
    const step = steps[index];
    const f = step?.region;
    const anc = f ? ancestors(f) : [];
    const sib = f && !step.global ? parentOf(f) : null;
    for (const { el, region } of items) {
      let state = 'lit';
      if (f) {
        if (region === f) state = 'focus';
        else if (anc.includes(region)) state = 'path';
        else if (ancestors(region).includes(f)) state = 'inner';
        else if (sib && ancestors(region).includes(sib)) state = 'sib';
        else state = 'dim';
      }
      el.dataset.state = state;
      el.classList.toggle('is-lift', state === 'focus' && !!step?.global);
    }
    root.dataset.mode = f ? (step.global ? 'global' : 'local') : 'overview';
    root.dataset.chapter = step?.chapter || 'all';
    root.dataset.region = f || 'all';
  }

  function progress() {
    if (index >= 0) ticks[index].firstChild.style.transform = `scaleX(${fraction})`;
  }

  function transport() {
    const auto = mode === 'auto';
    const label = L(auto ? T.pause : T.play);
    toggle.classList.toggle('is-playing', auto);
    toggle.setAttribute('aria-pressed', String(auto));
    toggle.setAttribute('aria-label', label);
    toggle.lastChild.textContent = label;
    toggle.hidden = reduced;
    root.classList.toggle('is-running', running());
    holdTag.textContent = auto && hover ? L(T.hold) : '';
    root.classList.toggle('is-held', auto && hover);
    // Exposed for the R9 in-view check: idle = overview frame, tour not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced ? 'static' : mode === 'idle' ? 'idle' : toured ? 'done'
      : auto && visible() && !hover ? 'run' : 'pause';
    host.dataset.motionT = index;
  }

  function render() {
    const step = steps[index];
    classify();
    overviewChip.setAttribute('aria-pressed', String(!step));
    chips.forEach((chip, c) => chip.setAttribute('aria-pressed', String(step?.chapter === chapters[c].id)));
    segments.forEach(({ seg }, c) => seg.classList.toggle('is-current', step?.chapter === chapters[c].id));
    ticks.forEach((tick, i) => {
      if (i === index) tick.setAttribute('aria-current', 'step'); else tick.removeAttribute('aria-current');
      tick.firstChild.style.transform = `scaleX(${i < index ? 1 : 0})`;
    });
    progress();
    const count = `${two(index + 1)} / ${two(steps.length)}`;
    find('.f1-counter').textContent = step ? count : L(T.tour);
    find('.f1-kicker').hidden = !step;
    find('.f1-kicker-l').textContent = L(T.kicker);
    find('.f1-meta-t').textContent = step
      ? `${count} · ${step.chapter.toUpperCase()} ${step.title[lang]} · §${step.section} ${step.label[lang]}${step.global ? ` · ${L(T.global)}` : ''}`
      : L(T.name);
    find('.f1-sentence').textContent = step ? step[lang] : L(T.intro);
    jump.hidden = !step;
    if (step) {
      jump.href = step.href;
      jump.textContent = lang === 'zh' ? `前往第 ${step.section} 节 →` : `Jump to §${step.section} →`;
    } else jump.removeAttribute('href');
    transport();
  }

  function seek(i, { instant = false, force = false, quick = false } = {}) {
    index = clamp(i, -1, last);
    fraction = 0;
    elapsed = 0;
    prevTime = null;
    render();
    aim(steps[index], instant, quick);
    panTo(steps[index], { instant, force, quick });
    // Voice: each new step cancels the old utterance; it is read aloud while the tour
    // runs, or once after an explicit step change (prev/next, chips, track, clicks).
    stopSpeech();
    if (voiceOn && index >= 0 && (mode === 'manual' || running())) speak(index);
    schedule();
  }
  // Step controls outside the figure (chips, track, arrows, keys) always bring the
  // region into view; taps on the figure and autoplay respect a recent manual pan.
  const go = i => seek(i, { force: true });

  // Explicit user action: switch to manual mode before acting.
  function user(fn) {
    mode = 'manual';
    hover = false;
    clearTimeout(holdTimer); clearTimeout(resumeTimer);
    fn();
    transport();
    schedule();
  }

  function play() {
    if (reduced) return;
    mode = 'auto';
    hover = false;
    toured = false;
    if (index === last && fraction >= 1) seek(0);
    else if (index === -1 && fraction >= 1) seek(0);
    else if (voiceOn && index >= 0) restartStep();
    transport();
    schedule();
  }
  function pause() { mode = 'manual'; stopSpeech(); transport(); schedule(); }
  // R12 item 3: Replay goes straight to step 1 with a short flight (was: overview,
  // 1800 ms hold, then step 1), so the progress bar moves on the next frame.
  function replay() {
    mode = reduced ? 'manual' : 'auto'; hover = false; toured = false;
    clearTimeout(holdTimer); clearTimeout(resumeTimer);
    seek(0, { force: true, quick: true });
    transport();
  }

  // ------------------------------------------------ voice narration (R12 item 4)
  // Optional, off by default: the browser's own speechSynthesis reads each step's
  // narration.js text. No audio files, no network requests of our own.
  // Voice narration removed at the PI's request (22 Dec); the tour runs on its timer only.
  const synth = null;
  const VOICE_KEY = 'mm-fig1-narrate';
  let voiceOn = false;
  try { localStorage.removeItem(VOICE_KEY); } catch { /* storage blocked */ }
  let speech = { i: -2, done: true };   // utterance state for step speech.i
  // Novelty / effect voices shipped with macOS; never pick them.
  const NOVELTY = /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|junior|organ|princess|superstar|trinoids|whisper|wobble|zarvox|grandma|grandpa|eddy|flo\b|reed|rocko|sandy|shelley|ralph|fred|kathy/i;
  const PREFERRED = { en: /samantha|ava|allison|susan|zoe|alex|daniel|serena|kate|aria|jenny|guy|libby|sonia|google (us|uk) english/i, zh: /婷婷|美嘉|ting-?ting|lili|yu-?shu|xiaoxiao|yunxi|huihui|google\s*(普通话|mandarin)/i };
  function pickVoice(l = lang) {
    if (!synth) return null;
    const norm = v => (v.lang || '').replace('_', '-').toLowerCase();
    const want = l === 'zh' ? ['zh-cn', 'cmn-hans-cn', 'cmn-cn'] : ['en-us', 'en-gb'];
    const score = v => (PREFERRED[l].test(v.name) ? 4 : 0) + (v.localService ? 2 : 0) + (v.default ? 1 : 0)
      - want.indexOf(norm(v)) * .5 - (NOVELTY.test(v.name) ? 20 : 0);
    const list = synth.getVoices().filter(v => want.includes(norm(v)));
    list.sort((a, b) => score(b) - score(a));
    return list[0] && score(list[0]) > -10 ? list[0] : null;
  }
  // Rough spoken length at rate 1, used only to pace the bar while a step is read.
  const speechEstimate = i => steps[i][lang].length * (lang === 'zh' ? 225 : 60) + 300;
  function stopSpeech() {
    const had = speech.u;
    clearTimeout(speech.guard);
    speech = { i: -2, done: true };
    root.classList.remove('is-speaking');
    if (had && synth) synth.cancel();
  }
  function speak(i) {
    const voice = pickVoice();
    if (!voice) return;
    stopSpeech();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(steps[i][lang]);
    u.voice = voice; u.lang = voice.lang; u.rate = 1;
    const est = speechEstimate(i);
    const s = speech = { i, u, done: false, est, doneAt: 0 };
    const finish = () => {
      if (speech !== s || s.done) return;
      s.done = true; s.doneAt = elapsed;
      clearTimeout(s.guard);
      root.classList.remove('is-speaking');
      schedule();
    };
    u.onend = finish;
    u.onerror = e => {
      // Our own cancel() reports interrupted/canceled; anything else (e.g. autoplay
      // policy "not-allowed") falls back to the timed tour for this step.
      if (e.error === 'not-allowed') armGesture();
      if (e.error !== 'interrupted' && e.error !== 'canceled') finish();
    };
    // Some engines drop onend; never let the tour stall on a lost event.
    s.guard = setTimeout(finish, est * 2 + 4000);
    root.classList.add('is-speaking');
    synth.speak(u);
  }
  // Restart the current step (bar and speech) in sync, e.g. after Play or a language switch.
  function restartStep() {
    fraction = 0; elapsed = 0; prevTime = null;
    progress();
    stopSpeech();
    if (voiceOn && index >= 0 && (mode === 'manual' || running())) speak(index);
    schedule();
  }
  // Chrome may refuse speech before the first user gesture (voice remembered from a
  // previous visit, autoplay on scroll). Retry on the next tap/key anywhere.
  let gestureArmed = false;
  function armGesture() {
    if (gestureArmed) return;
    gestureArmed = true;
    const retry = () => {
      gestureArmed = false;
      removeEventListener('pointerdown', retry, true); removeEventListener('keydown', retry, true);
      if (!destroyed && voiceOn && running() && index >= 0) setTimeout(() => { if (speech.i !== index || speech.done) restartStep(); }, 0);
    };
    addEventListener('pointerdown', retry, true); addEventListener('keydown', retry, true);
  }
  function voiceUI() {
    const ok = !!pickVoice();
    if (!voiceBtn) { if (!ok) stopSpeech(); return ok; }
    voiceBtn.hidden = !ok;
    voiceBtn.setAttribute('aria-pressed', String(voiceOn && ok));
    voiceBtn.setAttribute('aria-label', L(T.narrateAria));
    voiceBtn.title = L(T.narrateAria);
    voiceBtn.lastChild.textContent = L(T.narrate);
    if (!ok) stopSpeech();
    return ok;
  }
  function setVoice(on) {
    voiceOn = on;
    try { localStorage.setItem(VOICE_KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
    voiceUI();
    if (!on) { stopSpeech(); schedule(); return; }
    // Turning it on reads the current step from its start (bar restarts with it).
    if (index >= 0 && (mode === 'manual' || running())) restartStep();
  }
  voiceBtn?.addEventListener('click', () => setVoice(!voiceOn));
  const onVoices = () => { if (!destroyed) voiceUI(); };
  synth?.addEventListener?.('voiceschanged', onVoices);

  function schedule() {
    const need = visible() && (running() || flight);
    if (need && !raf) raf = requestAnimationFrame(frame);
    if (!need && raf) { cancelAnimationFrame(raf); raf = 0; prevTime = null; }
    if (!need && flight && !visible()) { cam = flight.to; flight = null; stage.classList.remove('is-flying'); apply(cam); }
  }
  function frame(now) {
    raf = 0;
    const dt = prevTime === null ? 0 : Math.min(64, now - prevTime);
    prevTime = now;
    if (flight) fly(dt);
    if (running()) {
      const min = duration(index);
      if (voiceOn && index >= 0 && speech.i === index) {
        // Voice mode: the step ends when its utterance ends, but never before its
        // usual duration. Until then the bar fills against a speech estimate and
        // stops short of the end; afterwards it fills the remaining time evenly.
        elapsed += dt;
        if (!speech.done) fraction = Math.min(.97, Math.max(fraction, elapsed / Math.max(min, speech.est)));
        else {
          const rem = Math.max(min, speech.doneAt + 250) - elapsed;
          fraction = rem <= 0 ? 1 : fraction + (1 - fraction) * Math.min(1, dt / rem);
        }
      } else fraction = clamp(fraction + dt / min);
      progress();
      if (fraction >= 1) {
        if (index < last) seek(index + 1);
        else { mode = 'manual'; toured = true; seek(-1); fraction = 1; transport(); }
      }
    }
    if (visible() && (running() || flight)) raf = requestAnimationFrame(frame);
    else prevTime = null;
  }

  // ------------------------------------------------ hover pause (transient)
  function releaseHover(delay) {
    clearTimeout(holdTimer);
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => { hover = false; prevTime = null; transport(); schedule(); }, delay);
  }
  viewport.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !fine.matches || mode !== 'auto') return;
    // While the tour is read aloud, hovering the figure must not cut the speech.
    if (voiceOn && speech.i >= 0) return;
    // Scrolling under a parked cursor yields zero-movement events: ignore them.
    if (!e.movementX && !e.movementY) return;
    clearTimeout(resumeTimer);
    if (!hover) { hover = true; transport(); schedule(); }
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => releaseHover(0), 4000);   // idle pointer → resume
  });
  viewport.addEventListener('pointerleave', () => { if (hover) releaseHover(450); });

  // ------------------------------------------------ clicks on the figure
  viewport.addEventListener('click', e => {
    const hit = e.target.closest('[data-region]');
    if (!hit) return;
    let region = hit.dataset.region;
    // The two hidden column frames only catch clicks in their gutters.
    let i = stepOf(region);
    while (i < 0 && region) { region = parentOf(region); i = region ? stepOf(region) : -1; }
    if (i >= 0) user(() => seek(i));
  });

  // ------------------------------------------------ transport + keys
  toggle.addEventListener('click', () => (mode === 'auto' ? pause() : play()));
  restart.addEventListener('click', replay);
  next.addEventListener('click', () => user(() => go(index >= last ? -1 : index + 1)));
  prev.addEventListener('click', () => user(() => go(index <= -1 ? last : index - 1)));
  jump.addEventListener('click', e => {
    const step = steps[index];
    if (!step) return;
    mode = 'manual'; transport(); schedule();
    const detail = { id: step.region, question: step.chapter, href: step.href, section: `§${step.section} ${step.label[lang]}` };
    opts.onNavigate?.({ ...detail, event: e });
    root.dispatchEvent(new CustomEvent('fig1:navigate', { bubbles: true, detail }));
  });
  root.addEventListener('keydown', e => {
    if (e.altKey || e.metaKey || e.ctrlKey || e.isComposing) return;
    if (e.target.closest('a')) { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return; }
    if (e.key === 'ArrowRight') user(() => go(index >= last ? -1 : index + 1));
    else if (e.key === 'ArrowLeft') user(() => go(index <= -1 ? last : index - 1));
    else if (e.key === 'Home') user(() => go(0));
    else if (e.key === 'End') user(() => go(last));
    else if (e.key === ' ' && !reduced && !e.target.closest('button')) { if (!e.repeat) (mode === 'auto' ? pause() : play()); }
    else return;
    e.preventDefault();
  });

  // ------------------------------------------------ language
  function setLang(value) {
    lang = value === 'zh' ? 'zh' : 'en';
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    root.setAttribute('aria-label', L(T.name));
    stage.querySelectorAll('[data-t]').forEach(el => {
      const key = el.dataset.t;
      if (key.startsWith('p.')) {
        const id = key.slice(2);
        if (id === 'q2.sec') { el.textContent = ''; return; }
        el.textContent = panels[id][lang].replace(/^§[\d–]+\s+/, '');
      } else el.textContent = L(T[key]);
    });
    stage.querySelectorAll('[data-tr]').forEach(el => {
      const text = L(radar[+el.dataset.tr].key);
      const lines = lang === 'zh' ? [text] : (text.includes(' ') ? [text.slice(0, text.lastIndexOf(' ')), text.slice(text.lastIndexOf(' ') + 1)] : [text]);
      const lh = 9.4, v = el.dataset.v;
      const first = v === 'up' ? -(lines.length - 1) * lh - 2 : v === 'down' ? 7 : -(lines.length - 1) * lh / 2 + 3;
      const x = el.getAttribute('x');
      el.innerHTML = lines.map((ln, k) => `<tspan x="${x}" dy="${k ? lh : first}"></tspan>`).join('');
      [...el.children].forEach((tspan, k) => { tspan.textContent = lines[k]; });
    });
    stage.querySelectorAll('[data-tc]').forEach(el => {
      const i = +el.dataset.tc;
      el.textContent = lang === 'zh' ? challenges[i].zh : challengeShort[i];
      el.parentElement.title = challenges[i][lang];
    });
    overviewChip.textContent = L(T.overview);
    chips.forEach((chip, c) => {
      chip.lastChild.textContent = L([T.chipQ1, T.chipQ2, T.chipQ3][c]).replace(/^Q\d · /, '');
      chip.setAttribute('aria-label', `${chapters[c].id.toUpperCase()} · ${chapters[c].title[lang]}`);
    });
    segments.forEach(({ title }, c) => { title.textContent = `${'①②③'[c]} ${chapters[c].title[lang]}`; });
    ticks.forEach((tick, i) => {
      const s = steps[i];
      const label = `${L(T.step)} ${i + 1} · ${s.global ? L(T.global) + ' · ' : ''}${s.label[lang]}`;
      tick.title = label;
      tick.setAttribute('aria-label', label);
    });
    const [legendT, legendG, legendL] = root.querySelectorAll('.f1-stepkey > span');
    legendT.textContent = L(T.legendSteps);
    legendG.lastChild.textContent = L(T.legendGlobal);
    legendL.lastChild.textContent = L(T.legendLocal);
    prev.setAttribute('aria-label', L(T.previous));
    next.setAttribute('aria-label', L(T.next));
    restart.lastChild.textContent = L(T.replay);
    restart.setAttribute('aria-label', L(T.replay));
    root.classList.toggle('is-zh', lang === 'zh');
    render();
    // Voice: cancel the old language and carry on with the same step in the new one.
    const speaking = speech.i >= 0 && (!speech.done || running());
    if (voiceUI() && voiceOn && speaking) restartStep();
  }

  // ------------------------------------------------ lifecycle
  function resize() {
    const r = viewport.getBoundingClientRect();
    if (!r.width || !r.height) return;
    pan = getComputedStyle(viewport).overflowX !== 'hidden';
    if (flight) { flight = null; stage.classList.remove('is-flying'); }
    if (pan) {
      // Scale from the width only, then let the sizer set the window height.
      vw = viewport.clientWidth;
      const s = fitScale();
      sizer.style.width = `${Math.ceil(W * s + 2 * PAN_GUTTER)}px`;
      sizer.style.height = `${Math.ceil(H * s + 2 * PAN_GUTTER)}px`;
      vh = viewport.clientHeight;
    } else {
      sizer.style.width = sizer.style.height = '';
      vw = r.width; vh = r.height;
    }
    cam = cameraFor(steps[index]);
    apply(cam);
    stopPan();
    if (pan) panTo(steps[index], { instant: true });
    else if (viewport.scrollLeft) writeLeft(0);
    edges();
  }
  function wake() {
    if (mode === 'idle' && opts.autoplay !== false && !reduced && inView && !document.hidden) {
      mode = 'auto';
      seek(-1, { instant: true });
    }
    // Voice follows the visibility gate: stop when the figure leaves the viewport or
    // the tab is hidden; on return the running tour re-reads the current step.
    if (!visible()) stopSpeech();
    else if (voiceOn && running() && index >= 0 && speech.i !== index) restartStep();
    prevTime = null;
    schedule();
    transport();
  }
  function onMotion(e) {
    reduced = e.matches;
    root.classList.toggle('is-reduced', reduced);
    if (reduced) { mode = 'manual'; if (flight) { cam = flight.to; flight = null; apply(cam); } }
    transport();
    schedule();
  }
  // §C: the tour starts from the overview once the figure has held ≥35% in view for
  // 120 ms, pauses below 5%, and resumes the same step when the reader returns.
  let io = null;
  const ro = new ResizeObserver(resize);

  root.classList.toggle('is-reduced', reduced);
  // Decode the photos up front so the first deep zoom never waits on them.
  stage.querySelectorAll('img').forEach(im => im.decode?.().catch(() => {}));
  measureRegions();
  setLang(lang);
  ro.observe(viewport);
  io = viewGate(root, v => { inView = v; wake(); });
  document.addEventListener('visibilitychange', wake);
  reduce.addEventListener('change', onMotion);
  // Re-measure once web fonts settle (text never changes box geometry, but be safe).
  document.fonts?.ready.then(() => { if (!destroyed) { measureRegions(); resize(); } });

  return {
    setLang, play, pause, replay,
    selectRegion(kind, id) {
      const aliases = { boundaries: 'q2.routes', representations: 'q2.representation' };
      const i = kind === 'q' ? starts[chapters.findIndex(c => c.id === id)] ?? -1
        : steps.findIndex(s => s.region === (aliases[id] || id) || s.region.split('.')[1] === id);
      user(() => go(i));
    },
    destroy() {
      destroyed = true;
      stopPan();
      stopSpeech();
      synth?.removeEventListener?.('voiceschanged', onVoices);
      io.disconnect(); ro.disconnect();
      clearTimeout(holdTimer); clearTimeout(resumeTimer);
      document.removeEventListener('visibilitychange', wake);
      reduce.removeEventListener('change', onMotion);
      if (raf) cancelAnimationFrame(raf);
      root.remove();
    },
    // Test hooks (not used by the page).
    _state: () => ({ index, mode, hover, fraction, voiceOn, speech: { i: speech.i, done: speech.done, est: speech.est, doneAt: speech.doneAt }, elapsed, region: steps[index]?.region || 'all', cam: cam && { ...cam }, uid,
      pan, scrollLeft: viewport.scrollLeft, maxLeft: maxLeft(), manualAgo: performance.now() - manualAt }),
  };
}
