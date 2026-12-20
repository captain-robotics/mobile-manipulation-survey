// Interactive Fig. 6 — Data sources and their trade-offs in mobile manipulation
// Pure ES module, zero dependencies. Reads all colours from CSS custom properties.

const IMG_W = 3200;
const IMG_H = 1269;

const AXES = [
  { id: 'scalability', en: ['Scalability'], zh: ['可扩展性'] },
  { id: 'fidelity', en: ['Physical', 'fidelity'], zh: ['物理', '保真度'] },
  { id: 'alignment', en: ['Robot', 'alignment'], zh: ['本体', '对齐度'] },
  { id: 'reusability', en: ['Reusability'], zh: ['可复用性'] },
  { id: 'diversity', en: ['Diversity'], zh: ['多样性'] },
];

// Exact qualitative ratings read from ProjectPage-site/mobile-manipulation-survey/assets/figs/data-sources.webp
// Scale: L = 1, M = 2, H = 3
const TIERS = [
  {
    id: 'teleop',
    marker: 'circle',
    scalePct: 26,
    cssVar: '--f6-teleop',
    inkVar: '--f6-teleop-ink',
    section: '§4.1.3',
    tableEn: 'Table A.3',
    tableZh: '表 A.3',
    href: '#datasets',
    labelEn: 'Robot teleop.',
    labelZh: '机器人遥操作',
    pyrEn: ['Robot', 'teleop.'],
    pyrZh: ['机器人', '遥操作'],
    ratings: { scalability: 'L', fidelity: 'H', alignment: 'H', reusability: 'L', diversity: 'L' },
    examples: [
      { en: 'VR / gamepad', zh: 'VR / 手柄', crop: [776, 135, 347, 168] },
      { en: 'Leader–follower', zh: '主从遥操作', crop: [1144, 135, 347, 168] },
      { en: 'MoCap control', zh: '动捕控制', crop: [1512, 135, 347, 168] },
    ],
  },
  {
    id: 'sensor',
    marker: 'diamond',
    scalePct: 48,
    cssVar: '--f6-sensor',
    inkVar: '--f6-sensor-ink',
    section: '§4.1.2',
    tableEn: 'Table A.2',
    tableZh: '表 A.2',
    href: '#datasets',
    labelEn: 'Sensorized demos',
    labelZh: '传感器示范',
    pyrEn: ['Sensorized', 'demos'],
    pyrZh: ['传感器', '示范'],
    ratings: { scalability: 'M', fidelity: 'H', alignment: 'M', reusability: 'H', diversity: 'M' },
    examples: [
      { en: 'Handheld tool', zh: '手持工具', crop: [776, 423, 255, 168] },
      { en: 'Tactile glove', zh: '触觉手套', crop: [1052, 423, 255, 168] },
      { en: 'Wearable vision', zh: '可穿戴视觉', crop: [1328, 423, 255, 168] },
      { en: 'Body tracking', zh: '全身追踪', crop: [1604, 423, 255, 168] },
    ],
  },
  {
    id: 'human',
    marker: 'triangle',
    scalePct: 74,
    cssVar: '--f6-human',
    inkVar: '--f6-human-ink',
    section: '§4.1.1',
    tableEn: 'Table A.1',
    tableZh: '表 A.1',
    href: '#datasets',
    labelEn: 'Human videos',
    labelZh: '人类视频',
    pyrEn: ['Human videos'],
    pyrZh: ['人类视频'],
    ratings: { scalability: 'H', fidelity: 'M', alignment: 'L', reusability: 'M', diversity: 'H' },
    examples: [
      { en: 'Egocentric', zh: '第一人称', crop: [776, 710, 347, 168] },
      { en: 'Exocentric', zh: '第三人称', crop: [1144, 710, 347, 168] },
      { en: 'Web video', zh: '网络视频', crop: [1512, 710, 347, 168] },
    ],
  },
  {
    id: 'sim',
    marker: 'square',
    scalePct: 100,
    cssVar: '--f6-sim',
    inkVar: '--f6-sim-ink',
    section: '§4.1.4',
    tableEn: 'Table A.4',
    tableZh: '表 A.4',
    href: '#datasets',
    labelEn: 'Simulation',
    labelZh: '仿真数据',
    pyrEn: ['Simulation'],
    pyrZh: ['仿真数据'],
    ratings: { scalability: 'H', fidelity: 'L', alignment: 'H', reusability: 'M', diversity: 'M' },
    examples: [
      { en: 'Real-to-sim', zh: '实景转仿真', crop: [776, 997, 347, 168] },
      { en: 'Procedural scenes', zh: '程序化场景', crop: [1144, 997, 347, 168] },
      { en: 'World model', zh: '世界模型', crop: [1512, 997, 347, 168] },
    ],
  },
];

const LEVEL_R = { L: 0.34, M: 0.67, H: 1.0 };

const STRINGS = {
  en: {
    ariaRoot: 'Interactive comparison of four mobile manipulation data sources: scale pyramid, acquisition examples, and five-axis qualitative radar chart.',
    hint: 'Hover or select a source tier, or inspect any radar axis to compare all four.',
    reset: 'Show all',
    colSources: 'Data sources',
    colExamples: 'Acquisition examples',
    colSurvey: 'In this survey',
    radarTitle: 'Qualitative comparison',
    scaleNote: 'L / M / H · qualitative',
    levels: [
      ['L', 'Low'],
      ['M', 'Medium'],
      ['H', 'High'],
    ],
    tierReadoutSub: '5-axis profile',
    axisReadoutSub: 'Across all 4 sources',
    scalePyramidHint: 'Scale pyramid (narrow → wide)',
  },
  zh: {
    ariaRoot: '移动操作四类数据来源的交互式对比：采集规模金字塔、代表性采集示例与五维定性雷达图。',
    hint: '悬停或点选任意数据来源层级，或点击雷达维度对比四类来源表现。',
    reset: '显示全部',
    colSources: '数据来源',
    colExamples: '采集示例',
    colSurvey: '文中对应',
    radarTitle: '定性对比',
    scaleNote: '低 / 中 / 高 · 定性评估',
    levels: [
      ['L', '低 (Low)'],
      ['M', '中 (Medium)'],
      ['H', '高 (High)'],
    ],
    tierReadoutSub: '五维特征',
    axisReadoutSub: '四类来源对比',
    scalePyramidHint: '采集规模金字塔（上窄下宽）',
  },
};

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function markerPath(type, cxIn, cyIn, size) {
  const cx = Number(cxIn);
  const cy = Number(cyIn);
  if (type === 'circle') {
    return svgEl('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: size });
  }
  if (type === 'square') {
    const s = size * 1.66;
    return svgEl('rect', {
      x: (cx - s / 2).toFixed(1),
      y: (cy - s / 2).toFixed(1),
      width: s.toFixed(1),
      height: s.toFixed(1),
      rx: 1.2,
    });
  }
  if (type === 'diamond') {
    const r = size * 1.25;
    const pts = `${cx.toFixed(1)},${(cy - r).toFixed(1)} ${(cx + r).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + r).toFixed(1)} ${(cx - r).toFixed(1)},${cy.toFixed(1)}`;
    return svgEl('polygon', { points: pts });
  }
  // triangle
  const r = size * 1.28;
  const h = r * 1.5;
  const pts = `${cx.toFixed(1)},${(cy - r * 1.02).toFixed(1)} ${(cx + r * 0.96).toFixed(1)},${(cy + h * 0.54).toFixed(1)} ${(cx - r * 0.96).toFixed(1)},${(cy + h * 0.54).toFixed(1)}`;
  return svgEl('polygon', { points: pts });
}

function legendGlyphSvg(marker, color) {
  const svg = svgEl('svg', { viewBox: '0 0 16 16', class: 'f6-legend-glyph', 'aria-hidden': 'true' });
  const shape = markerPath(marker, 8, 8, 4.3);
  shape.setAttribute('fill', 'var(--box, #FBFAF6)');
  shape.setAttribute('stroke', color);
  shape.setAttribute('stroke-width', '2');
  svg.appendChild(shape);
  return svg;
}

export function mount(container, options = {}) {
  const {
    lang: initLang = 'en',
    imageSrc = new URL('../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/data-sources.webp', import.meta.url).href,
    onTableLink = null,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  let selectedTier = null; // locked via click
  let hoveredTier = null;
  let selectedAxis = null; // locked via click
  let hoveredAxis = null;

  const root = document.createElement('div');
  root.className = 'ifig-fig6';
  root.setAttribute('role', 'group');

  // Read live CSS tokens from root once mounted
  container.innerHTML = '';
  container.appendChild(root);

  function readTokens() {
    const rootStyle = getComputedStyle(root);
    const docStyle = getComputedStyle(document.documentElement);
    const get = (name) => rootStyle.getPropertyValue(name).trim() || docStyle.getPropertyValue(name).trim();
    return {
      ink: get('--ink'),
      muted: get('--muted'),
      faint: get('--faint'),
      box: get('--box'),
      panel: get('--panel'),
      stroke: get('--stroke'),
      rail: get('--rail'),
      accent: get('--accent'),
      tiers: Object.fromEntries(
        TIERS.map((t) => [
          t.id,
          { color: get(t.cssVar), ink: get(t.inkVar) },
        ]),
      ),
    };
  }

  let tokens = readTokens();

  // --- Build DOM structure ---
  const bar = document.createElement('div');
  bar.className = 'f6-bar';
  const hintEl = document.createElement('p');
  hintEl.className = 'f6-bar-hint';
  const barActions = document.createElement('div');
  barActions.className = 'f6-bar-actions';
  const resetBtn = document.createElement('button');
  resetBtn.type = 'button';
  resetBtn.className = 'f6-reset-btn';
  resetBtn.hidden = true;
  barActions.appendChild(resetBtn);
  bar.append(hintEl, barActions);

  const stage = document.createElement('div');
  stage.className = 'f6-stage';

  // Left column
  const left = document.createElement('div');
  left.className = 'f6-left';

  const colHeads = document.createElement('div');
  colHeads.className = 'f6-col-heads';
  const headSources = document.createElement('div');
  headSources.className = 'f6-col-head f6-col-head--center';
  const headExamples = document.createElement('div');
  headExamples.className = 'f6-col-head f6-col-head--center';
  const headSurvey = document.createElement('div');
  headSurvey.className = 'f6-col-head f6-col-head--right';
  colHeads.append(headSources, headExamples, headSurvey);

  // Mobile tier pills (visible <= 640px)
  const mobileTiers = document.createElement('div');
  mobileTiers.className = 'f6-mobile-tiers';
  const mobilePillMap = new Map();

  const matrix = document.createElement('div');
  matrix.className = 'f6-matrix';

  const pyrWrap = document.createElement('div');
  pyrWrap.className = 'f6-pyramid-wrap';
  const pyrSvg = svgEl('svg', {
    viewBox: '0 0 168 468',
    preserveAspectRatio: 'xMidYMid meet',
    class: 'f6-pyramid-svg',
  });
  pyrWrap.appendChild(pyrSvg);

  const rowsWrap = document.createElement('div');
  rowsWrap.className = 'f6-rows';

  matrix.append(pyrWrap, rowsWrap);
  left.append(colHeads, mobileTiers, matrix);

  // Right column (Radar)
  const right = document.createElement('div');
  right.className = 'f6-right';

  const rightHead = document.createElement('div');
  rightHead.className = 'f6-right-head';
  const rightTitle = document.createElement('div');
  rightTitle.className = 'f6-right-title';
  const scaleNote = document.createElement('div');
  scaleNote.className = 'f6-scale-note';
  rightHead.append(rightTitle, scaleNote);

  const legendEl = document.createElement('div');
  legendEl.className = 'f6-legend';

  const radarWrap = document.createElement('div');
  radarWrap.className = 'f6-radar-wrap';
  const radarSvg = svgEl('svg', {
    viewBox: '0 0 380 326',
    class: 'f6-radar-svg',
  });
  radarWrap.appendChild(radarSvg);

  const readoutEl = document.createElement('div');
  readoutEl.className = 'f6-readout';

  right.append(rightHead, legendEl, radarWrap, readoutEl);
  stage.append(left, right);
  root.append(bar, stage);

  // References for dynamic updates
  const pyrGroupMap = new Map();
  const rowMap = new Map();
  const legendBtnMap = new Map();
  const radarPolyMap = new Map();
  const radarMarkerGroupMap = new Map();
  const radarAxisGroupMap = new Map();
  const radarSpokeMap = new Map();
  const radarDotByAxis = new Map(AXES.map((a) => [a.id, []]));

  // --- Build Pyramid SVG (4 aligned horizontal bands matching the 4 rows) ---
  // Total height 468, 4 bands of ~110 with 9px gap
  const pyrBands = [
    { y0: 4, y1: 108, topHalf: 0, botHalf: 24 },
    { y0: 118, y1: 222, topHalf: 27, botHalf: 42 },
    { y0: 232, y1: 336, topHalf: 45, botHalf: 58 },
    { y0: 346, y1: 462, topHalf: 61, botHalf: 74 },
  ];
  const pyrCenterX = 76;
  const pyrSideDx = 8;
  const pyrSideDy = -4;

  function buildPyramid() {
    pyrSvg.innerHTML = '';
    pyrGroupMap.clear();
    TIERS.forEach((tier, i) => {
      const b = pyrBands[i];
      const tc = tokens.tiers[tier.id].color;
      const g = svgEl('g', {
        class: 'f6-tier-hit',
        'data-tier': tier.id,
        tabindex: '0',
        role: 'button',
      });

      const tlx = pyrCenterX - b.topHalf;
      const trx = pyrCenterX + b.topHalf;
      const blx = pyrCenterX - b.botHalf;
      const brx = pyrCenterX + b.botHalf;

      // Subtle architectural 3D right facet (echoes paper pyramid without heavy gradient)
      const sidePts = `${trx},${b.y0} ${trx + pyrSideDx},${b.y0 + pyrSideDy} ${brx + pyrSideDx},${b.y1 + pyrSideDy} ${brx},${b.y1}`;
      const side = svgEl('polygon', {
        points: sidePts,
        fill: tc,
        'fill-opacity': '0.32',
        stroke: tc,
        'stroke-opacity': '0.55',
        'stroke-width': '1',
        'stroke-linejoin': 'round',
      });

      // Front trapezoid / triangle face
      const frontPts = `${tlx},${b.y0} ${trx},${b.y0} ${brx},${b.y1} ${blx},${b.y1}`;
      const front = svgEl('polygon', {
        class: 'f6-pyr-front',
        points: frontPts,
        fill: tc,
        'fill-opacity': '0.16',
        stroke: tc,
        'stroke-width': '1.25',
        'stroke-linejoin': 'round',
      });

      // Connector line to row edge + tier marker
      const midY = (b.y0 + b.y1) / 2;
      const rightMidX = (trx + brx) / 2 + pyrSideDx * 0.7;
      const conn = svgEl('line', {
        x1: rightMidX,
        y1: midY,
        x2: 158,
        y2: midY,
        stroke: tc,
        'stroke-width': '1.4',
        'stroke-opacity': '0.78',
      });

      const mk = markerPath(tier.marker, 160, midY, 4.4);
      mk.setAttribute('fill', tokens.box);
      mk.setAttribute('stroke', tc);
      mk.setAttribute('stroke-width', '2');

      g.append(side, front, conn, mk);

      // Label lines inside pyramid slice (placed cleanly inside wider lower half for apex)
      const lines = currentLang === 'zh' ? tier.pyrZh : tier.pyrEn;
      const labelYBase = i === 0 ? b.y0 + 78 : midY - (lines.length - 1) * 7.5 + 4;
      lines.forEach((line, li) => {
        const txt = svgEl('text', {
          class: 'f6-pyr-label',
          x: pyrCenterX,
          y: labelYBase + li * 13.5,
          'text-anchor': 'middle',
          'font-size': i === 0 ? '9.8' : '11.2',
        });
        txt.textContent = line;
        g.appendChild(txt);
      });

      bindTierEvents(g, tier.id);
      pyrSvg.appendChild(g);
      pyrGroupMap.set(tier.id, g);
    });
  }

  // --- Build Acquisition Rows + Mobile Pills + Legend ---
  function buildRowsAndControls() {
    rowsWrap.innerHTML = '';
    mobileTiers.innerHTML = '';
    legendEl.innerHTML = '';
    rowMap.clear();
    mobilePillMap.clear();
    legendBtnMap.clear();

    TIERS.forEach((tier) => {
      const tc = tokens.tiers[tier.id].color;
      const tierLabel = currentLang === 'zh' ? tier.labelZh : tier.labelEn;
      const tblLabel = currentLang === 'zh' ? tier.tableZh : tier.tableEn;

      // Mobile tier switcher pill
      const mPill = document.createElement('button');
      mPill.type = 'button';
      mPill.className = 'f6-mobile-pill';
      mPill.dataset.tier = tier.id;
      const mHead = document.createElement('span');
      mHead.style.display = 'inline-flex';
      mHead.style.alignItems = 'center';
      mHead.style.gap = '6px';
      mHead.append(legendGlyphSvg(tier.marker, tc), document.createTextNode(tierLabel));
      const mScale = document.createElement('span');
      mScale.className = 'f6-mobile-scale';
      const mFill = document.createElement('span');
      mFill.style.width = `${tier.scalePct}%`;
      mScale.appendChild(mFill);
      mPill.append(mHead, mScale);
      bindTierEvents(mPill, tier.id);
      mobileTiers.appendChild(mPill);
      mobilePillMap.set(tier.id, mPill);

      // Legend button
      const lBtn = document.createElement('button');
      lBtn.type = 'button';
      lBtn.className = 'f6-legend-btn';
      lBtn.dataset.tier = tier.id;
      const lSpan = document.createElement('span');
      lSpan.className = 'f6-legend-label';
      lSpan.textContent = tierLabel;
      lBtn.append(legendGlyphSvg(tier.marker, tc), lSpan);
      bindTierEvents(lBtn, tier.id);
      legendEl.appendChild(lBtn);
      legendBtnMap.set(tier.id, lBtn);

      // Row card
      const row = document.createElement('div');
      row.className = 'f6-row';
      row.dataset.tier = tier.id;
      row.tabIndex = 0;
      row.setAttribute('role', 'button');
      row.setAttribute('aria-label', `${tierLabel} — ${tier.section} ${tblLabel}`);

      // Mobile header inside row
      const mRowHead = document.createElement('div');
      mRowHead.className = 'f6-row-head-mobile';
      const mRowTitle = document.createElement('span');
      mRowTitle.className = 'f6-row-title-mobile';
      mRowTitle.append(legendGlyphSvg(tier.marker, tc), document.createTextNode(tierLabel));
      const mLink = createSurveyLink(tier, tblLabel, true);
      mRowHead.append(mRowTitle, mLink);

      // Thumbnails grid (pixel-exact SVG crops of original data-sources.webp)
      const thumbs = document.createElement('div');
      thumbs.className = 'f6-thumbs';
      thumbs.dataset.cols = String(tier.examples.length);

      tier.examples.forEach((ex) => {
        const item = document.createElement('div');
        item.className = 'f6-thumb-item';

        const frame = document.createElement('div');
        frame.className = 'f6-thumb-frame';

        const [cx, cy, cw, ch] = ex.crop;
        const svg = svgEl('svg', {
          viewBox: `${cx} ${cy} ${cw} ${ch}`,
          preserveAspectRatio: 'xMidYMid slice',
          class: 'f6-thumb-svg',
          'aria-hidden': 'true',
        });
        const img = svgEl('image', {
          href: imageSrc,
          x: 0,
          y: 0,
          width: IMG_W,
          height: IMG_H,
        });
        svg.appendChild(img);
        frame.appendChild(svg);

        const cap = document.createElement('div');
        cap.className = 'f6-thumb-cap';
        cap.textContent = currentLang === 'zh' ? ex.zh : ex.en;
        cap.title = cap.textContent;

        item.append(frame, cap);
        thumbs.appendChild(item);
      });

      // Desktop survey cell
      const surveyCell = document.createElement('div');
      surveyCell.className = 'f6-survey-cell';
      surveyCell.appendChild(createSurveyLink(tier, tblLabel, false));

      row.append(mRowHead, thumbs, surveyCell);
      bindTierEvents(row, tier.id);
      rowsWrap.appendChild(row);
      rowMap.set(tier.id, row);
    });
  }

  function createSurveyLink(tier, tblLabel, inline) {
    const a = document.createElement('a');
    a.className = inline ? 'f6-survey-link f6-survey-link--inline' : 'f6-survey-link';
    a.href = tier.href;
    a.dataset.tier = tier.id;
    a.dataset.section = tier.section;
    a.dataset.table = tier.tableEn;

    const sec = document.createElement('span');
    sec.className = 'f6-survey-sec';
    sec.textContent = tier.section;
    const tbl = document.createElement('span');
    tbl.className = 'f6-survey-tbl';
    tbl.textContent = tblLabel;
    a.append(sec, tbl);

    a.addEventListener('click', (event) => {
      event.stopPropagation();
      if (typeof onTableLink === 'function') {
        onTableLink({
          tierId: tier.id,
          section: tier.section,
          table: tier.tableEn,
          href: tier.href,
          event,
        });
      }
      root.dispatchEvent(
        new CustomEvent('fig6:table-link', {
          bubbles: true,
          detail: { tierId: tier.id, section: tier.section, table: tier.tableEn, href: tier.href },
        }),
      );
    });
    return a;
  }

  // --- Build Radar SVG ---
  const RCX = 190;
  const RCY = 170;
  const RMAX = 112;

  function axisAngle(idx) {
    return -Math.PI / 2 + (idx * 2 * Math.PI) / AXES.length;
  }

  function polar(angle, radius) {
    return [RCX + Math.cos(angle) * radius, RCY + Math.sin(angle) * radius];
  }

  // Compute small tangential offsets when multiple tiers share the exact same L/M/H rating on an axis
  function computeOffsets() {
    const map = new Map();
    AXES.forEach((ax, ai) => {
      const byLevel = { L: [], M: [], H: [] };
      TIERS.forEach((t) => byLevel[t.ratings[ax.id]].push(t.id));
      for (const lvl of ['L', 'M', 'H']) {
        const list = byLevel[lvl];
        list.forEach((tid, idx) => {
          const shift = (idx - (list.length - 1) / 2) * 9.5;
          map.set(`${tid}:${ax.id}`, shift);
        });
      }
    });
    return map;
  }

  const OFFSET_MAP = computeOffsets();

  function vertexCoords(tier, axisIndex) {
    const ax = AXES[axisIndex];
    const angle = axisAngle(axisIndex);
    const r = LEVEL_R[tier.ratings[ax.id]] * RMAX;
    const [bx, by] = polar(angle, r);
    const tangent = OFFSET_MAP.get(`${tier.id}:${ax.id}`) || 0;
    const tx = -Math.sin(angle) * tangent;
    const ty = Math.cos(angle) * tangent;
    return [bx + tx, by + ty];
  }

  let radarPolyLayer = null;
  let radarMarkerLayer = null;

  function buildRadar() {
    radarSvg.innerHTML = '';
    radarPolyMap.clear();
    radarMarkerGroupMap.clear();
    radarAxisGroupMap.clear();
    radarSpokeMap.clear();
    AXES.forEach((a) => radarDotByAxis.set(a.id, []));

    const gridLayer = svgEl('g', { class: 'f6-radar-grid' });

    // Concentric pentagons (H, M, L)
    ['H', 'M', 'L'].forEach((lvl) => {
      const r = LEVEL_R[lvl] * RMAX;
      const pts = AXES.map((_, i) => polar(axisAngle(i), r).map((v) => v.toFixed(1)).join(',')).join(' ');
      const poly = svgEl('polygon', {
        points: pts,
        fill: lvl === 'H' ? tokens.panel : 'none',
        'fill-opacity': lvl === 'H' ? '0.62' : '0',
        stroke: tokens.stroke,
        'stroke-width': lvl === 'H' ? '1.15' : '0.9',
      });
      gridLayer.appendChild(poly);
    });

    // Spokes
    AXES.forEach((ax, i) => {
      const [x2, y2] = polar(axisAngle(i), RMAX);
      const spoke = svgEl('line', {
        class: 'f6-radar-spoke',
        x1: RCX,
        y1: RCY,
        x2: x2.toFixed(1),
        y2: y2.toFixed(1),
        stroke: tokens.stroke,
        'stroke-width': '0.9',
      });
      gridLayer.appendChild(spoke);
      radarSpokeMap.set(ax.id, spoke);
    });

    // L / M / H ring ticks slightly left of top spoke
    ['L', 'M', 'H'].forEach((lvl) => {
      const y = RCY - LEVEL_R[lvl] * RMAX + 3;
      const t = svgEl('text', {
        class: 'f6-ring-tick',
        x: RCX - 16,
        y: y.toFixed(1),
        'text-anchor': 'end',
      });
      t.textContent = lvl;
      gridLayer.appendChild(t);
    });

    radarPolyLayer = svgEl('g', { class: 'f6-radar-polys' });
    radarMarkerLayer = svgEl('g', { class: 'f6-radar-all-markers' });

    // Polygons & Markers (draw order: sim, human, sensor, teleop so apex is crisp)
    [...TIERS].reverse().forEach((tier) => {
      const tc = tokens.tiers[tier.id].color;
      const pts = AXES.map((_, i) => vertexCoords(tier, i).map((v) => v.toFixed(1)).join(',')).join(' ');
      const poly = svgEl('polygon', {
        class: 'f6-radar-poly',
        'data-tier': tier.id,
        points: pts,
        fill: tc,
        'fill-opacity': '0.09',
        stroke: tc,
        'stroke-width': '1.85',
        'stroke-linejoin': 'round',
      });
      radarPolyLayer.appendChild(poly);
      radarPolyMap.set(tier.id, poly);

      const mg = svgEl('g', { class: 'f6-radar-markers', 'data-tier': tier.id });
      AXES.forEach((ax, i) => {
        const [vx, vy] = vertexCoords(tier, i);
        const mk = markerPath(tier.marker, vx, vy, 4.3);
        mk.setAttribute('fill', tokens.box);
        mk.setAttribute('stroke', tc);
        mk.setAttribute('stroke-width', '2');
        mk.setAttribute('data-tier', tier.id);
        mk.setAttribute('data-axis', ax.id);
        mg.appendChild(mk);
        radarDotByAxis.get(ax.id).push({ el: mk, tierId: tier.id });
      });
      radarMarkerLayer.appendChild(mg);
      radarMarkerGroupMap.set(tier.id, mg);
    });

    // Interactive Axis Labels
    const axisLayer = svgEl('g', { class: 'f6-radar-axes' });
    const labelSpecs = [
      { dx: 0, dy: -22, anchor: 'middle' }, // Scalability (top)
      { dx: 14, dy: -4, anchor: 'start' }, // Physical fidelity (top-right)
      { dx: 12, dy: 20, anchor: 'middle' }, // Robot alignment (bottom-right)
      { dx: -12, dy: 20, anchor: 'middle' }, // Reusability (bottom-left)
      { dx: -14, dy: 4, anchor: 'end' }, // Diversity (top-left)
    ];

    AXES.forEach((ax, i) => {
      const [px, py] = polar(axisAngle(i), RMAX);
      const spec = labelSpecs[i];
      const lx = px + spec.dx;
      const ly = py + spec.dy;
      const lines = currentLang === 'zh' ? ax.zh : ax.en;

      const g = svgEl('g', {
        class: 'f6-axis-btn',
        'data-axis': ax.id,
        tabindex: '0',
        role: 'button',
        'aria-label': lines.join(' '),
      });

      // Invisible generous hit box around label
      const hitX = spec.anchor === 'start' ? lx - 6 : spec.anchor === 'end' ? lx - 72 : lx - 48;
      const hit = svgEl('rect', {
        x: hitX.toFixed(1),
        y: (ly - 15).toFixed(1),
        width: '92',
        height: lines.length > 1 ? '36' : '24',
        rx: '5',
        fill: 'transparent',
      });
      g.appendChild(hit);

      lines.forEach((line, li) => {
        const t = svgEl('text', {
          class: 'f6-axis-text',
          x: lx.toFixed(1),
          y: (ly + li * 14).toFixed(1),
          'text-anchor': spec.anchor,
        });
        t.textContent = line;
        g.appendChild(t);
      });

      bindAxisEvents(g, ax.id);
      axisLayer.appendChild(g);
      radarAxisGroupMap.set(ax.id, g);
    });

    radarSvg.append(gridLayer, radarPolyLayer, radarMarkerLayer, axisLayer);
  }

  // --- Interaction wiring ---
  const supportsHover = () => window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function bindTierEvents(el, tierId) {
    el.addEventListener('pointerenter', () => {
      if (!supportsHover()) return;
      hoveredTier = tierId;
      hoveredAxis = null;
      syncState();
    });
    el.addEventListener('pointerleave', () => {
      if (!supportsHover()) return;
      if (hoveredTier === tierId) hoveredTier = null;
      syncState();
    });
    el.addEventListener('click', () => {
      selectedAxis = null;
      selectedTier = selectedTier === tierId ? null : tierId;
      syncState();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectedAxis = null;
        selectedTier = selectedTier === tierId ? null : tierId;
        syncState();
      }
    });
  }

  function bindAxisEvents(el, axisId) {
    el.addEventListener('pointerenter', () => {
      if (!supportsHover()) return;
      hoveredAxis = axisId;
      syncState();
    });
    el.addEventListener('pointerleave', () => {
      if (!supportsHover()) return;
      if (hoveredAxis === axisId) hoveredAxis = null;
      syncState();
    });
    el.addEventListener('click', () => {
      selectedTier = null;
      selectedAxis = selectedAxis === axisId ? null : axisId;
      syncState();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectedTier = null;
        selectedAxis = selectedAxis === axisId ? null : axisId;
        syncState();
      }
    });
  }

  resetBtn.addEventListener('click', () => {
    selectedTier = null;
    hoveredTier = null;
    selectedAxis = null;
    hoveredAxis = null;
    syncState();
  });

  function renderReadout(activeTierId, activeAxisId) {
    const s = STRINGS[currentLang];
    readoutEl.innerHTML = '';

    if (activeAxisId) {
      const ax = AXES.find((a) => a.id === activeAxisId);
      const axName = (currentLang === 'zh' ? ax.zh : ax.en).join(currentLang === 'zh' ? '' : ' ');
      const title = document.createElement('div');
      title.className = 'f6-readout-title';
      title.innerHTML = `<span>${axName}</span><span class="f6-readout-sub">${s.axisReadoutSub}</span>`;

      const grid = document.createElement('div');
      grid.className = 'f6-readout-grid';
      TIERS.forEach((tier) => {
        const chip = document.createElement('span');
        chip.className = 'f6-chip';
        const dot = legendGlyphSvg(tier.marker, tokens.tiers[tier.id].color);
        dot.style.width = '11px';
        dot.style.height = '11px';
        const name = document.createElement('span');
        name.textContent = currentLang === 'zh' ? tier.labelZh : tier.labelEn;
        const val = document.createElement('span');
        const lvl = tier.ratings[activeAxisId];
        val.className = 'f6-chip-val';
        val.dataset.level = lvl;
        val.textContent = lvl;
        chip.append(dot, name, val);
        grid.appendChild(chip);
      });
      readoutEl.append(title, grid);
      return;
    }

    if (activeTierId) {
      const tier = TIERS.find((t) => t.id === activeTierId);
      const tName = currentLang === 'zh' ? tier.labelZh : tier.labelEn;
      const title = document.createElement('div');
      title.className = 'f6-readout-title';
      const leftPart = document.createElement('span');
      leftPart.style.display = 'inline-flex';
      leftPart.style.alignItems = 'center';
      leftPart.style.gap = '6px';
      leftPart.style.color = tokens.tiers[tier.id].ink;
      leftPart.append(legendGlyphSvg(tier.marker, tokens.tiers[tier.id].color), document.createTextNode(tName));
      const rightPart = document.createElement('span');
      rightPart.className = 'f6-readout-sub';
      rightPart.textContent = `${tier.section} · ${currentLang === 'zh' ? tier.tableZh : tier.tableEn}`;
      title.append(leftPart, rightPart);

      const grid = document.createElement('div');
      grid.className = 'f6-readout-grid';
      AXES.forEach((ax) => {
        const chip = document.createElement('span');
        chip.className = 'f6-chip';
        const name = document.createElement('span');
        name.textContent = (currentLang === 'zh' ? ax.zh : ax.en).join(currentLang === 'zh' ? '' : ' ');
        const val = document.createElement('span');
        const lvl = tier.ratings[ax.id];
        val.className = 'f6-chip-val';
        val.dataset.level = lvl;
        val.textContent = lvl;
        chip.append(name, val);
        grid.appendChild(chip);
      });
      readoutEl.append(title, grid);
      return;
    }

    // Default overview: L / M / H legend
    const leg = document.createElement('div');
    leg.className = 'f6-levels-legend';
    s.levels.forEach(([code, desc]) => {
      const item = document.createElement('span');
      item.className = 'f6-level-item';
      const b = document.createElement('span');
      b.className = 'f6-level-badge';
      b.textContent = code;
      item.append(b, document.createTextNode(desc));
      leg.appendChild(item);
    });
    readoutEl.appendChild(leg);
  }

  function syncState() {
    const activeAxis = hoveredAxis || selectedAxis;
    const activeTier = activeAxis ? null : hoveredTier || selectedTier;

    resetBtn.hidden = !(selectedTier || selectedAxis);

    // Sync rows, pyramid slices, legend, mobile pills
    TIERS.forEach((tier) => {
      const isAct = activeTier === tier.id;
      const isDim = Boolean(activeTier && activeTier !== tier.id);

      const row = rowMap.get(tier.id);
      if (row) {
        row.classList.toggle('is-active', isAct);
        row.classList.toggle('is-dim', isDim);
        row.setAttribute('aria-pressed', String(selectedTier === tier.id));
      }

      const pyr = pyrGroupMap.get(tier.id);
      if (pyr) {
        pyr.classList.toggle('is-active', isAct);
        pyr.classList.toggle('is-dim', isDim);
        pyr.setAttribute('aria-pressed', String(selectedTier === tier.id));
        const front = pyr.querySelector('.f6-pyr-front');
        if (front) front.setAttribute('fill-opacity', isAct ? '0.28' : '0.16');
      }

      const lBtn = legendBtnMap.get(tier.id);
      if (lBtn) {
        lBtn.classList.toggle('is-active', isAct);
        lBtn.classList.toggle('is-dim', isDim);
        lBtn.setAttribute('aria-pressed', String(selectedTier === tier.id));
      }

      const mPill = mobilePillMap.get(tier.id);
      if (mPill) {
        mPill.classList.toggle('is-active', isAct);
        mPill.setAttribute('aria-pressed', String(selectedTier === tier.id));
      }

      // Radar polygon & markers
      const poly = radarPolyMap.get(tier.id);
      const mg = radarMarkerGroupMap.get(tier.id);
      if (poly && mg) {
        if (activeTier) {
          poly.setAttribute('fill-opacity', isAct ? '0.22' : '0.025');
          poly.setAttribute('stroke-width', isAct ? '2.6' : '1.2');
          poly.setAttribute('opacity', isAct ? '1' : '0.22');
          mg.setAttribute('opacity', isAct ? '1' : '0.18');
          if (isAct && radarPolyLayer && radarMarkerLayer) {
            radarPolyLayer.appendChild(poly);
            radarMarkerLayer.appendChild(mg);
          }
        } else if (activeAxis) {
          poly.setAttribute('fill-opacity', '0.04');
          poly.setAttribute('stroke-width', '1.4');
          poly.setAttribute('opacity', '0.42');
          mg.setAttribute('opacity', '1');
        } else {
          poly.setAttribute('fill-opacity', '0.09');
          poly.setAttribute('stroke-width', '1.85');
          poly.setAttribute('opacity', '1');
          mg.setAttribute('opacity', '1');
        }
      }
    });

    // Sync axes & per-axis marker highlights
    AXES.forEach((ax) => {
      const isAct = activeAxis === ax.id;
      const spoke = radarSpokeMap.get(ax.id);
      if (spoke) {
        spoke.setAttribute('stroke', isAct ? tokens.accent : tokens.stroke);
        spoke.setAttribute('stroke-width', isAct ? '2.1' : '0.9');
      }
      const axG = radarAxisGroupMap.get(ax.id);
      if (axG) {
        axG.classList.toggle('is-active', isAct);
        axG.setAttribute('aria-pressed', String(selectedAxis === ax.id));
      }
      const dots = radarDotByAxis.get(ax.id) || [];
      dots.forEach(({ el }) => {
        if (activeAxis) {
          el.setAttribute('opacity', isAct ? '1' : '0.2');
          el.setAttribute('stroke-width', isAct ? '2.7' : '1.6');
        } else {
          el.setAttribute('opacity', '1');
          el.setAttribute('stroke-width', '2');
        }
      });
    });

    renderReadout(activeTier, activeAxis);
  }

  function applyLang() {
    const s = STRINGS[currentLang];
    root.setAttribute('aria-label', s.ariaRoot);
    hintEl.textContent = s.hint;
    resetBtn.textContent = s.reset;
    headSources.textContent = s.colSources;
    headExamples.textContent = s.colExamples;
    headSurvey.textContent = s.colSurvey;
    rightTitle.textContent = s.radarTitle;
    scaleNote.textContent = s.scaleNote;

    tokens = readTokens();
    buildPyramid();
    buildRowsAndControls();
    buildRadar();
    syncState();
  }

  applyLang();

  return {
    setLang(nextLang) {
      currentLang = nextLang === 'zh' ? 'zh' : 'en';
      applyLang();
    },
    selectTier(tierId) {
      selectedAxis = null;
      selectedTier = TIERS.some((t) => t.id === tierId) ? tierId : null;
      syncState();
    },
    selectAxis(axisId) {
      selectedTier = null;
      selectedAxis = AXES.some((a) => a.id === axisId) ? axisId : null;
      syncState();
    },
    destroy() {
      container.innerHTML = '';
    },
  };
}
