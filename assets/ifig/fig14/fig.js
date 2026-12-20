// Interactive Fig. 14 — Representative real-world applications
// Pure ES module, zero dependencies. Crops photos directly from application.webp (3601x2635)
// and links each tile to matching Appendix Table B.1 rows from data/tables.json ("industry").

const IMG_W = 3601;
const IMG_H = 2635;

const SECTORS = [
  {
    id: 'Everyday Services',
    labelEn: 'Everyday Services',
    labelZh: '日常服务',
    cssVar: '--f14-everyday',
    // Degrees clockwise from 3 o'clock (0 deg = right, 90 = bottom, 180 = left, 270 = top)
    startDeg: 183,
    endDeg: 282,
    reverseText: false,
  },
  {
    id: 'Dynamic Interaction',
    labelEn: 'Dynamic Interaction',
    labelZh: '动态交互',
    cssVar: '--f14-dynamic',
    startDeg: 288,
    endDeg: 357,
    reverseText: false,
  },
  {
    id: 'Professional Operations',
    labelEn: 'Professional Operations',
    labelZh: '专业作业',
    cssVar: '--f14-prof',
    startDeg: 4,
    endDeg: 176,
    reverseText: true,
  },
];

const STATUSES = [
  { id: 'Demo', labelEn: 'Demo', labelZh: '演示', cssVar: '--f14-demo' },
  { id: 'Field trial', labelEn: 'Field trial', labelZh: '现场试验', cssVar: '--f14-trial' },
  { id: 'Deployed', labelEn: 'Deployed', labelZh: '已部署', cssVar: '--f14-deployed' },
];

// Exact titles, task lines, featured system names, status icons, and pixel crops from application.webp
const TILES = [
  {
    id: 'retail',
    sector: 'Everyday Services',
    tableApp: 'Retail & convenience',
    titleEn: 'Retail',
    titleZh: '零售与便利店',
    taskEn: 'Picking items for an online order',
    taskZh: '分拣线上订单商品',
    system: 'Galaxea G0.5',
    status: 'Demo',
    crop: [190, 50, 1025, 384],
  },
  {
    id: 'food',
    sector: 'Everyday Services',
    tableApp: 'Food & beverage',
    titleEn: 'Food & Beverage',
    titleZh: '餐饮',
    taskEn: 'Placing a hot snack in a basket',
    taskZh: '将热食放入餐篮',
    system: 'Genie G2',
    status: 'Field trial',
    crop: [1270, 50, 1062, 384],
  },
  {
    id: 'sports',
    sector: 'Dynamic Interaction',
    tableApp: 'Sports',
    titleEn: 'Sports',
    titleZh: '运动',
    taskEn: 'Stepping into position to return a shot',
    taskZh: '移动步法到位回球',
    system: 'SMASH',
    status: 'Demo',
    crop: [2386, 50, 1025, 384],
  },
  {
    id: 'household',
    sector: 'Everyday Services',
    tableApp: 'Household services',
    titleEn: 'Household',
    titleZh: '家庭服务',
    taskEn: 'Loading the dishwasher',
    taskZh: '向洗碗机装载餐具',
    system: 'ACT-1',
    status: 'Demo',
    crop: [46, 704, 1052, 384],
  },
  {
    id: 'public',
    sector: 'Dynamic Interaction',
    tableApp: 'Public-space services',
    titleEn: 'Public Spaces',
    titleZh: '公共空间服务',
    taskEn: 'Carrying a parcel to the stairs',
    taskZh: '搬运包裹行至楼梯处',
    system: 'Reflect v1.0',
    status: 'Demo',
    crop: [2504, 704, 1052, 384],
  },
  {
    id: 'logistics',
    sector: 'Professional Operations',
    tableApp: 'Logistics',
    titleEn: 'Logistics',
    titleZh: '物流',
    taskEn: 'Lifting a load to a higher shelf',
    taskZh: '将货物举升至高层货架',
    system: 'CL-1',
    status: 'Demo',
    crop: [46, 1358, 1052, 384],
  },
  {
    id: 'construction',
    sector: 'Professional Operations',
    tableApp: 'Construction & field',
    titleEn: 'Construction & Field',
    titleZh: '建筑与野外作业',
    taskEn: 'Moving into place to spray a wall',
    taskZh: '移动到位执行墙面喷涂',
    system: 'Okibo',
    status: 'Deployed',
    crop: [2504, 1358, 1052, 384],
  },
  {
    id: 'manufacturing',
    sector: 'Professional Operations',
    tableApp: 'Manufacturing',
    titleEn: 'Manufacturing',
    titleZh: '制造',
    taskEn: 'Moving parts to a sequencing rack',
    taskZh: '将工件搬运至排序料架',
    system: 'Atlas',
    status: 'Field trial',
    crop: [190, 2010, 1025, 384],
  },
  {
    id: 'maintenance',
    sector: 'Professional Operations',
    tableApp: 'Maintenance',
    titleEn: 'Maintenance',
    titleZh: '维护',
    taskEn: 'Replacing a server hard drive',
    taskZh: '更换服务器硬盘',
    system: 'H10-W',
    status: 'Demo',
    crop: [1270, 2010, 1062, 384],
  },
  {
    id: 'healthcare',
    sector: 'Professional Operations',
    tableApp: 'Healthcare',
    titleEn: 'Healthcare',
    titleZh: '医疗',
    taskEn: 'Passing sterile sutures to a clinician',
    taskZh: '向临床医生递送无菌缝合线',
    system: 'AURORA',
    status: 'Demo',
    crop: [2386, 2010, 1025, 384],
  },
];

const EMB_ZH = {
  'Bipedal humanoid': '双足人形',
  'Wheeled dual-arm': '轮式双臂',
  'Mobile dual-arm': '移动双臂',
  'Wheeled humanoid': '轮式人形',
  'Wheeled single-arm': '轮式单臂',
  'Mobile manipulator': '移动操作机器人',
  'Mobile manipulators': '移动操作机器人',
  'Wheeled manipulator': '轮式移动操作',
  'Mixed platforms': '混合平台',
  'Quadruped + arm': '四足+机械臂',
  Humanoid: '人形机器人',
};

const STRINGS = {
  en: {
    ariaRoot: 'Interactive map of representative real-world mobile manipulation applications across Everyday Services, Professional Operations, and Dynamic Interaction, linked to Appendix Table B.1.',
    allSectors: 'All sectors',
    allStatuses: 'All statuses',
    wheelLine1: 'Mobile',
    wheelLine2: 'Manipulation',
    deployLegend: 'Deployment status',
    inspDefaultTitle: 'Appendix Table B.1 · 40 cataloged systems',
    inspDefaultHint: 'Hover or tap any application tile to inspect its matching Table B.1 systems, or filter by sector and deployment status.',
    inspLink: 'Open Appendix B (#applications) →',
    featuredTag: 'In figure',
    inB1: (n) => `${n} in B.1`,
    matchedB1: (m, total) => `${m}/${total} in B.1`,
    rowsMeta: (n) => `${n} ${n === 1 ? 'system' : 'systems'} in Table B.1`,
    loading: 'Loading Appendix Table B.1…',
  },
  zh: {
    ariaRoot: '移动操作在日常服务、专业作业与动态交互三大领域代表性实际应用的交互图，关联附录表 B.1。',
    allSectors: '全部领域',
    allStatuses: '全部状态',
    wheelLine1: '移动操作',
    wheelLine2: '代表性应用',
    deployLegend: '部署状态',
    inspDefaultTitle: '附录表 B.1 · 共收录 40 项系统',
    inspDefaultHint: '悬停或点击任意应用卡片查看附录表 B.1 对应系统，或按领域与部署状态筛选。',
    inspLink: '查看附录 B 完整目录 →',
    featuredTag: '图示案例',
    inB1: (n) => `表 B.1 · ${n}项`,
    matchedB1: (m, total) => `匹配 ${m}/${total}`,
    rowsMeta: (n) => `表 B.1 共 ${n} 项系统`,
    loading: '正在加载附录表 B.1…',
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

function polar(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r];
}

function donutArcPath(cx, cy, rOuter, rInner, startDeg, endDeg) {
  const [x1, y1] = polar(cx, cy, rOuter, startDeg);
  const [x2, y2] = polar(cx, cy, rOuter, endDeg);
  const [x3, y3] = polar(cx, cy, rInner, endDeg);
  const [x4, y4] = polar(cx, cy, rInner, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${x1.toFixed(2)} ${y1.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`,
    `L ${x3.toFixed(2)} ${y3.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function textArcPath(cx, cy, r, startDeg, endDeg, reverse) {
  const a0 = reverse ? endDeg : startDeg;
  const a1 = reverse ? startDeg : endDeg;
  const [x1, y1] = polar(cx, cy, r, a0);
  const [x2, y2] = polar(cx, cy, r, a1);
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = reverse ? 0 : 1;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

function statusIconSvg(statusId, tokens) {
  const svg = svgEl('svg', { viewBox: '0 0 14 14', class: 'f14-status-svg', 'aria-hidden': 'true' });
  const c = tokens.statuses[statusId];
  if (statusId === 'Demo') {
    svg.appendChild(svgEl('circle', { cx: 7, cy: 7, r: 4.8, fill: 'none', stroke: c, 'stroke-width': 1.8 }));
  } else if (statusId === 'Field trial') {
    svg.appendChild(svgEl('circle', { cx: 7, cy: 7, r: 4.8, fill: 'none', stroke: c, 'stroke-width': 1.6 }));
    // Right-half fill matching application.webp
    svg.appendChild(svgEl('path', { d: 'M 7 2.2 A 4.8 4.8 0 0 1 7 11.8 Z', fill: c }));
  } else {
    svg.appendChild(svgEl('circle', { cx: 7, cy: 7, r: 5.2, fill: c }));
  }
  return svg;
}

export function mount(container, options = {}) {
  const {
    lang: initLang = 'en',
    imageSrc = new URL('../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/application.webp', import.meta.url).href,
    tablesUrl = new URL('../../../../ProjectPage-site/mobile-manipulation-survey/data/tables.json', import.meta.url).href,
    industryRows = null,
    onApplicationsLink = null,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  let rows = Array.isArray(industryRows) ? industryRows : [];
  let loaded = Array.isArray(industryRows);
  let activeSector = null; // locked sector filter
  let hoveredSector = null;
  let activeStatus = null; // locked deployment status filter
  let selectedTileId = null; // locked tile for inspector
  let hoveredTileId = null;
  let destroyed = false;

  const uid = `f14-${Math.random().toString(36).slice(2, 8)}`;
  const supportsHover = () =>
    Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  const root = document.createElement('div');
  root.className = 'ifig-fig14';
  root.setAttribute('role', 'group');
  container.innerHTML = '';
  container.appendChild(root);

  function readTokens() {
    const rs = getComputedStyle(root);
    const ds = getComputedStyle(document.documentElement);
    const get = (n) => rs.getPropertyValue(n).trim() || ds.getPropertyValue(n).trim();
    return {
      box: get('--box'),
      panel: get('--panel'),
      ink: get('--ink'),
      muted: get('--muted'),
      stroke: get('--stroke'),
      rail: get('--rail'),
      sectors: Object.fromEntries(SECTORS.map((s) => [s.id, get(s.cssVar)])),
      statuses: Object.fromEntries(STATUSES.map((s) => [s.id, get(s.cssVar)])),
    };
  }

  let tokens = readTokens();

  // --- Structure ---
  const bar = document.createElement('div');
  bar.className = 'f14-bar';
  const sectorBar = document.createElement('div');
  sectorBar.className = 'f14-filter-group';
  const statusBar = document.createElement('div');
  statusBar.className = 'f14-filter-group';
  bar.append(sectorBar, statusBar);

  const grid = document.createElement('div');
  grid.className = 'f14-grid';

  const wheelCell = document.createElement('div');
  wheelCell.className = 'f14-wheel-cell';
  const wheelSvg = svgEl('svg', { viewBox: '0 0 340 340', class: 'f14-wheel-svg' });
  wheelCell.appendChild(wheelSvg);

  const inspector = document.createElement('div');
  inspector.className = 'f14-inspector';
  inspector.setAttribute('aria-live', 'polite');

  root.append(bar, grid, inspector);

  const sectorPillMap = new Map();
  const statusPillMap = new Map();
  const arcBtnMap = new Map();
  const wheelStatusMap = new Map();
  const tileElMap = new Map();
  const tileMatchTagMap = new Map();

  function rowsForTile(tile) {
    return rows.filter((r) => r.application === tile.tableApp);
  }

  function tileMatchesStatus(tile, statusId) {
    if (!statusId) return true;
    const tRows = rowsForTile(tile);
    if (tRows.length) return tRows.some((r) => r.evidence === statusId);
    return tile.status === statusId;
  }

  function countForSector(sectorId) {
    if (!rows.length) return TILES.filter((t) => t.sector === sectorId).length;
    return rows.filter((r) => r.sector === sectorId).length;
  }

  function countForStatus(statusId) {
    if (!rows.length) return TILES.filter((t) => t.status === statusId).length;
    return rows.filter((r) => r.evidence === statusId).length;
  }

  // --- Build top filter pills ---
  function buildFilterBars() {
    sectorBar.innerHTML = '';
    statusBar.innerHTML = '';
    sectorPillMap.clear();
    statusPillMap.clear();
    const s = STRINGS[currentLang];

    // All sectors
    const allSec = document.createElement('button');
    allSec.type = 'button';
    allSec.className = 'f14-pill';
    allSec.innerHTML = `<span>${s.allSectors}</span><span class="f14-pill-count">${rows.length || 40}</span>`;
    allSec.addEventListener('click', () => {
      activeSector = null;
      syncState();
    });
    sectorBar.appendChild(allSec);
    sectorPillMap.set('ALL', allSec);

    SECTORS.forEach((sec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f14-pill';
      btn.dataset.sector = sec.id;
      const sw = document.createElement('span');
      sw.className = 'f14-swatch';
      const lbl = document.createElement('span');
      lbl.textContent = currentLang === 'zh' ? sec.labelZh : sec.labelEn;
      const cnt = document.createElement('span');
      cnt.className = 'f14-pill-count';
      cnt.textContent = String(countForSector(sec.id));
      btn.append(sw, lbl, cnt);
      btn.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredSector = sec.id;
        syncState();
      });
      btn.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredSector === sec.id) hoveredSector = null;
        syncState();
      });
      btn.addEventListener('click', () => {
        activeSector = activeSector === sec.id ? null : sec.id;
        syncState();
      });
      sectorBar.appendChild(btn);
      sectorPillMap.set(sec.id, btn);
    });

    // All statuses
    const allSt = document.createElement('button');
    allSt.type = 'button';
    allSt.className = 'f14-pill';
    allSt.textContent = s.allStatuses;
    allSt.addEventListener('click', () => {
      activeStatus = null;
      syncState();
    });
    statusBar.appendChild(allSt);
    statusPillMap.set('ALL', allSt);

    STATUSES.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f14-pill';
      btn.dataset.status = st.id;
      const lbl = document.createElement('span');
      lbl.textContent = currentLang === 'zh' ? st.labelZh : st.labelEn;
      const cnt = document.createElement('span');
      cnt.className = 'f14-pill-count';
      cnt.textContent = String(countForStatus(st.id));
      btn.append(statusIconSvg(st.id, tokens), lbl, cnt);
      btn.addEventListener('click', () => {
        activeStatus = activeStatus === st.id ? null : st.id;
        syncState();
      });
      statusBar.appendChild(btn);
      statusPillMap.set(st.id, btn);
    });
  }

  // --- Build Central SVG Wheel ---
  function buildWheel() {
    wheelSvg.innerHTML = '';
    arcBtnMap.clear();
    wheelStatusMap.clear();
    const s = STRINGS[currentLang];
    const CX = 170;
    const CY = 170;
    const R_OUT = 152;
    const R_IN = 104;
    const R_TEXT = 128;

    const defs = svgEl('defs');
    SECTORS.forEach((sec, idx) => {
      const p = svgEl('path', {
        id: `${uid}-arc-txt-${idx}`,
        d: textArcPath(CX, CY, R_TEXT + (sec.reverseText ? 4 : -4), sec.startDeg + 4, sec.endDeg - 4, sec.reverseText),
      });
      defs.appendChild(p);
    });
    wheelSvg.appendChild(defs);

    // Subtle outer guide ring
    wheelSvg.appendChild(
      svgEl('circle', {
        cx: CX,
        cy: CY,
        r: R_OUT + 7,
        fill: 'none',
        stroke: tokens.rail,
        'stroke-width': '1',
        'stroke-dasharray': '3 4',
      }),
    );

    // Three sector arcs
    SECTORS.forEach((sec, idx) => {
      const color = tokens.sectors[sec.id];
      const label = currentLang === 'zh' ? sec.labelZh : sec.labelEn;
      const g = svgEl('g', {
        class: 'f14-arc-btn',
        'data-sector': sec.id,
        tabindex: '0',
        role: 'button',
        'aria-label': label,
      });

      const arc = svgEl('path', {
        class: 'f14-arc-path',
        d: donutArcPath(CX, CY, R_OUT, R_IN, sec.startDeg, sec.endDeg),
        fill: color,
        'fill-opacity': '0.92',
        stroke: tokens.box,
        'stroke-width': '1.5',
      });

      const text = svgEl('text', { class: 'f14-arc-text', dy: sec.reverseText ? '4' : '4' });
      const tp = svgEl('textPath', {
        href: `#${uid}-arc-txt-${idx}`,
        startOffset: '50%',
        'text-anchor': 'middle',
      });
      tp.textContent = label;
      text.appendChild(tp);

      g.append(arc, text);
      g.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredSector = sec.id;
        syncState();
      });
      g.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredSector === sec.id) hoveredSector = null;
        syncState();
      });
      g.addEventListener('click', () => {
        activeSector = activeSector === sec.id ? null : sec.id;
        syncState();
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activeSector = activeSector === sec.id ? null : sec.id;
          syncState();
        }
      });

      wheelSvg.appendChild(g);
      arcBtnMap.set(sec.id, g);
    });

    // Center disc
    wheelSvg.appendChild(
      svgEl('circle', {
        cx: CX,
        cy: CY,
        r: R_IN - 4,
        fill: tokens.box,
        stroke: tokens.stroke,
        'stroke-width': '1',
      }),
    );

    const t1 = svgEl('text', { class: 'f14-wheel-title', x: CX, y: 120, 'text-anchor': 'middle' });
    t1.textContent = s.wheelLine1;
    const t2 = svgEl('text', { class: 'f14-wheel-title', x: CX, y: 140, 'text-anchor': 'middle' });
    t2.textContent = s.wheelLine2;
    const rule = svgEl('line', {
      x1: CX - 56,
      y1: 152,
      x2: CX + 56,
      y2: 152,
      stroke: tokens.rail,
      'stroke-width': '1',
    });
    const sub = svgEl('text', { class: 'f14-wheel-sub', x: CX, y: 168, 'text-anchor': 'middle' });
    sub.textContent = s.deployLegend;

    wheelSvg.append(t1, t2, rule, sub);

    // Interactive status legend rows inside wheel center
    STATUSES.forEach((st, i) => {
      const y = 186 + i * 21;
      const g = svgEl('g', {
        class: 'f14-wheel-status-btn',
        'data-status': st.id,
        tabindex: '0',
        role: 'button',
        'aria-label': currentLang === 'zh' ? st.labelZh : st.labelEn,
      });

      const hit = svgEl('rect', { x: CX - 54, y: y - 11, width: 108, height: 19, rx: 4, fill: 'transparent' });
      const c = tokens.statuses[st.id];
      const ix = CX - 34;
      let iconEl;
      if (st.id === 'Demo') {
        iconEl = svgEl('circle', { cx: ix, cy: y - 2, r: 4.4, fill: 'none', stroke: c, 'stroke-width': 1.8 });
      } else if (st.id === 'Field trial') {
        iconEl = svgEl('g');
        iconEl.append(
          svgEl('circle', { cx: ix, cy: y - 2, r: 4.4, fill: 'none', stroke: c, 'stroke-width': 1.5 }),
          svgEl('path', { d: `M ${ix} ${y - 6.4} A 4.4 4.4 0 0 1 ${ix} ${y + 2.4} Z`, fill: c }),
        );
      } else {
        iconEl = svgEl('circle', { cx: ix, cy: y - 2, r: 4.8, fill: c });
      }

      const txt = svgEl('text', { class: 'f14-wheel-status-label', x: ix + 11, y: y + 2 });
      txt.textContent = currentLang === 'zh' ? st.labelZh : st.labelEn;

      g.append(hit, iconEl, txt);
      g.addEventListener('click', () => {
        activeStatus = activeStatus === st.id ? null : st.id;
        syncState();
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activeStatus = activeStatus === st.id ? null : st.id;
          syncState();
        }
      });

      wheelSvg.appendChild(g);
      wheelStatusMap.set(st.id, g);
    });
  }

  // --- Build 10 Photo Tiles ---
  function buildTiles() {
    grid.innerHTML = '';
    tileElMap.clear();
    tileMatchTagMap.clear();

    grid.appendChild(wheelCell);

    TILES.forEach((tile) => {
      const card = document.createElement('div');
      card.className = 'f14-tile';
      card.dataset.id = tile.id;
      card.dataset.sector = tile.sector;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');

      const titleText = currentLang === 'zh' ? tile.titleZh : tile.titleEn;
      const taskText = currentLang === 'zh' ? tile.taskZh : tile.taskEn;
      card.setAttribute('aria-label', `${titleText} — ${tile.system}: ${taskText}`);

      const photoWrap = document.createElement('div');
      photoWrap.className = 'f14-photo-wrap';

      const [cx, cy, cw, ch] = tile.crop;
      const svg = svgEl('svg', {
        viewBox: `${cx} ${cy} ${cw} ${ch}`,
        preserveAspectRatio: 'xMidYMid slice',
        class: 'f14-photo-svg',
        'aria-hidden': 'true',
      });
      svg.appendChild(svgEl('image', { href: imageSrc, x: 0, y: 0, width: IMG_W, height: IMG_H }));
      photoWrap.appendChild(svg);

      const tag = document.createElement('span');
      tag.className = 'f14-match-tag';
      photoWrap.appendChild(tag);
      tileMatchTagMap.set(tile.id, tag);

      const body = document.createElement('div');
      body.className = 'f14-tile-body';

      const head = document.createElement('div');
      head.className = 'f14-tile-head';
      const titleEl = document.createElement('span');
      titleEl.className = 'f14-tile-title';
      titleEl.textContent = titleText;

      const sysEl = document.createElement('span');
      sysEl.className = 'f14-tile-sys';
      sysEl.append(statusIconSvg(tile.status, tokens), document.createTextNode(tile.system));

      head.append(titleEl, sysEl);

      const taskEl = document.createElement('div');
      taskEl.className = 'f14-tile-task';
      taskEl.textContent = taskText;
      taskEl.title = taskText;

      body.append(head, taskEl);
      card.append(photoWrap, body);

      card.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredTileId = tile.id;
        syncState();
      });
      card.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredTileId === tile.id) hoveredTileId = null;
        syncState();
      });
      card.addEventListener('click', () => {
        selectedTileId = selectedTileId === tile.id ? null : tile.id;
        syncState();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectedTileId = selectedTileId === tile.id ? null : tile.id;
          syncState();
        }
      });

      grid.appendChild(card);
      tileElMap.set(tile.id, card);
    });
  }

  // --- Render Appendix Table B.1 Inspector ---
  function renderInspector(focusTile) {
    const s = STRINGS[currentLang];
    inspector.innerHTML = '';

    const head = document.createElement('div');
    head.className = 'f14-insp-head';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'f14-insp-title-wrap';

    const link = document.createElement('a');
    link.className = 'f14-app-link';
    link.href = '#applications';
    link.textContent = s.inspLink;
    link.addEventListener('click', (event) => {
      const detail = {
        tileId: focusTile ? focusTile.id : null,
        application: focusTile ? focusTile.tableApp : null,
        sector: focusTile ? focusTile.sector : activeSector,
        status: activeStatus,
        href: '#applications',
      };
      if (typeof onApplicationsLink === 'function') {
        onApplicationsLink({ ...detail, event });
      }
      root.dispatchEvent(new CustomEvent('fig14:applications-link', { bubbles: true, detail }));
    });

    if (!focusTile) {
      const title = document.createElement('span');
      title.className = 'f14-insp-title';
      title.textContent = s.inspDefaultTitle;
      titleWrap.appendChild(title);
      head.append(titleWrap, link);

      const hint = document.createElement('p');
      hint.className = 'f14-insp-hint';
      hint.textContent = loaded ? s.inspDefaultHint : s.loading;
      inspector.append(head, hint);
      return;
    }

    const tileRows = rowsForTile(focusTile);
    const title = document.createElement('span');
    title.className = 'f14-insp-title';
    title.textContent = currentLang === 'zh' ? focusTile.titleZh : focusTile.titleEn;

    const meta = document.createElement('span');
    meta.className = 'f14-insp-meta';
    meta.textContent = s.rowsMeta(tileRows.length);

    titleWrap.append(title, meta);
    head.append(titleWrap, link);
    inspector.appendChild(head);

    if (!loaded) {
      const p = document.createElement('p');
      p.className = 'f14-insp-hint';
      p.textContent = s.loading;
      inspector.appendChild(p);
      return;
    }

    const list = document.createElement('div');
    list.className = 'f14-b1-list';

    tileRows.forEach((r) => {
      const item = document.createElement('div');
      const isFeat = r.system === focusTile.system;
      const statusMismatch = Boolean(activeStatus && r.evidence !== activeStatus);
      item.className = `f14-b1-row${isFeat ? ' is-featured' : ''}${statusMismatch ? ' is-status-dim' : ''}`;

      const top = document.createElement('div');
      top.className = 'f14-b1-top';

      const sys = document.createElement('span');
      sys.className = 'f14-b1-sys';
      sys.textContent = r.system;
      if (isFeat) {
        const badge = document.createElement('span');
        badge.className = 'f14-b1-feat-dot';
        badge.textContent = s.featuredTag;
        sys.appendChild(badge);
      }

      const stObj = STATUSES.find((x) => x.id === r.evidence);
      const stEl = document.createElement('span');
      stEl.className = 'f14-b1-status';
      if (stObj) {
        stEl.append(
          statusIconSvg(stObj.id, tokens),
          document.createTextNode(currentLang === 'zh' ? stObj.labelZh : stObj.labelEn),
        );
      } else {
        stEl.textContent = r.evidence || '';
      }

      top.append(sys, stEl);

      const emb = document.createElement('div');
      emb.className = 'f14-b1-emb';
      emb.textContent = currentLang === 'zh' ? EMB_ZH[r.embodiment] || r.embodiment : r.embodiment;

      const task = document.createElement('div');
      task.className = 'f14-b1-task';
      task.textContent = r.task;

      item.append(top, emb, task);
      list.appendChild(item);
    });

    inspector.appendChild(list);
  }

  function syncState() {
    const s = STRINGS[currentLang];
    const effSector = hoveredSector || activeSector;
    const focusTileId = hoveredTileId || selectedTileId;
    const focusTile = TILES.find((t) => t.id === focusTileId) || null;

    // Pills
    sectorPillMap.forEach((btn, key) => {
      const act = key === 'ALL' ? !activeSector : activeSector === key;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
    statusPillMap.forEach((btn, key) => {
      const act = key === 'ALL' ? !activeStatus : activeStatus === key;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });

    // Wheel arcs & status rows
    arcBtnMap.forEach((g, secId) => {
      const isAct = effSector === secId || (focusTile && !effSector && focusTile.sector === secId);
      const isDim = Boolean(effSector && effSector !== secId);
      g.classList.toggle('is-active', Boolean(isAct));
      g.classList.toggle('is-dim', isDim);
    });
    wheelStatusMap.forEach((g, stId) => {
      g.classList.toggle('is-dim', Boolean(activeStatus && activeStatus !== stId));
    });

    // Tiles
    TILES.forEach((tile) => {
      const el = tileElMap.get(tile.id);
      const tag = tileMatchTagMap.get(tile.id);
      if (!el) return;
      const sectorMatch = !effSector || tile.sector === effSector;
      const statusMatch = tileMatchesStatus(tile, activeStatus);
      const isDim = !sectorMatch || !statusMatch;
      el.classList.toggle('is-dim', isDim);
      el.classList.toggle('is-selected', focusTileId === tile.id);
      el.setAttribute('aria-pressed', String(selectedTileId === tile.id));

      if (tag) {
        const tRows = rowsForTile(tile);
        if (activeStatus && tRows.length) {
          const m = tRows.filter((r) => r.evidence === activeStatus).length;
          tag.textContent = s.matchedB1(m, tRows.length);
        } else if (tRows.length) {
          tag.textContent = s.inB1(tRows.length);
        } else {
          tag.textContent = '';
        }
      }
    });

    renderInspector(focusTile);
  }

  function applyLang() {
    root.setAttribute('aria-label', STRINGS[currentLang].ariaRoot);
    tokens = readTokens();
    buildFilterBars();
    buildWheel();
    buildTiles();
    syncState();
  }

  applyLang();

  // Fetch tables.json asynchronously if rows were not pre-supplied
  if (!loaded && tablesUrl) {
    fetch(tablesUrl)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (destroyed || !json || !Array.isArray(json.industry)) return;
        rows = json.industry;
        loaded = true;
        buildFilterBars();
        syncState();
      })
      .catch(() => {
        if (destroyed) return;
        loaded = true;
        syncState();
      });
  }

  return {
    setLang(nextLang) {
      currentLang = nextLang === 'zh' ? 'zh' : 'en';
      applyLang();
    },
    selectTile(tileId) {
      selectedTileId = TILES.some((t) => t.id === tileId) ? tileId : null;
      syncState();
    },
    filterSector(secId) {
      activeSector = SECTORS.some((s) => s.id === secId) ? secId : null;
      syncState();
    },
    filterStatus(stId) {
      activeStatus = STATUSES.some((s) => s.id === stId) ? stId : null;
      syncState();
    },
    destroy() {
      destroyed = true;
      container.innerHTML = '';
    },
  };
}
