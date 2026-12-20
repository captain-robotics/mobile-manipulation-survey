// Interactive Fig. 1 — Survey Overview (Intro.webp, 3600x2025)
// Pure ES module, zero dependencies. Opens un-dimmed with no autoplay; maps Q1/Q2/Q3
// columns and 8 navigable hotspots in exact pixel space using shared .ifig-* controls.

const IMG_W = 3600;
const IMG_H = 2025;

// Site strings copied verbatim from ProjectPage-site/mobile-manipulation-survey/app.js (I18N)
const QUESTIONS = {
  q1: {
    id: 'q1',
    cssVar: '--f1-q1',
    dotClass: 'f1-dot-q1',
    shortEn: 'Q1 · When',
    shortZh: '问题一 · 何时',
    headEn: 'Q1 · When is coordination essential?',
    headZh: '问题一 · 何时需要全身协调？',
    sectionEn: '§1 Door-Opening Demo',
    sectionZh: '§1 开门交互示例',
    jumpEn: 'Go to door demo →',
    jumpZh: '前往开门示例 →',
    href: '#door-demo',
    bannerBox: { x: 133, y: 58, w: 612, h: 126 },
    colBox: { x: 133, y: 58, w: 612, h: 1940, rx: 28 },
  },
  q2: {
    id: 'q2',
    cssVar: '--f1-q2',
    dotClass: 'f1-dot-q2',
    shortEn: 'Q2 · How',
    shortZh: '问题二 · 如何',
    headEn: 'Q2 · How should coordination be achieved?',
    headZh: '问题二 · 如何实现全身协调？',
    sectionEn: '§3–5 Mechanisms, Data & Representations',
    sectionZh: '§3–5 协调机制、数据与表示',
    jumpEn: 'Go to mechanisms →',
    jumpZh: '前往协调机制 →',
    href: '#framework',
    bannerBox: { x: 766, y: 58, w: 1982, h: 126 },
    colBox: { x: 766, y: 58, w: 1982, h: 1940, rx: 28 },
  },
  q3: {
    id: 'q3',
    cssVar: '--f1-q3',
    dotClass: 'f1-dot-q3',
    shortEn: 'Q3 · What',
    shortZh: '问题三 · 收益',
    headEn: 'Q3 · What benefits does coordination bring?',
    headZh: '问题三 · 全身协调带来哪些收益？',
    sectionEn: '§6–8 Benchmarks, Applications & Challenges',
    sectionZh: '§6–8 基准、应用与开放挑战',
    jumpEn: 'Go to benchmarks →',
    jumpZh: '前往基准评测 →',
    href: '#evaluation',
    bannerBox: { x: 2768, y: 58, w: 726, h: 126 },
    colBox: { x: 2768, y: 58, w: 726, h: 1940, rx: 28 },
  },
};

// 8 navigable hotspots (Q1 door opening + 4 center hotspots + 3 right hotspots)
// Exact coordinates measured in Intro.webp (3600x2025) pixel space
const HOTSPOTS = [
  {
    id: 'q1',
    q: 'q1',
    href: '#door-demo',
    sectionEn: '§1 Door-Opening Demo',
    sectionZh: '§1 开门交互示例',
    jumpEn: 'Go to door demo →',
    jumpZh: '前往开门示例 →',
    shape: 'rect',
    rect: { x: 133, y: 193, w: 612, h: 1805, rx: 24 },
  },
  {
    id: 'pac',
    q: 'q2',
    href: '#framework',
    sectionEn: '§3 PAC Functional Taxonomy',
    sectionZh: '§3 PAC 功能分类框架',
    jumpEn: 'Go to PAC taxonomy →',
    jumpZh: '前往 PAC 分类 →',
    shape: 'rect',
    rect: { x: 794, y: 288, w: 420, h: 616, rx: 20 },
  },
  {
    id: 'boundaries',
    q: 'q2',
    href: '#boundary-squeeze',
    sectionEn: '§3 Shifting Module Boundaries & Perspectives',
    sectionZh: '§3 跨层边界演化与两种视角',
    jumpEn: 'Go to shifting boundaries →',
    jumpZh: '前往边界演化 →',
    shape: 'rect',
    rect: { x: 1218, y: 288, w: 1502, h: 616, rx: 20 },
  },
  {
    id: 'data',
    q: 'q2',
    href: '#data',
    sectionEn: '§4 Data Acquisition and Processing',
    sectionZh: '§4 数据采集与处理',
    jumpEn: 'Go to data pipeline →',
    jumpZh: '前往数据章节 →',
    shape: 'polygon',
    points: '794,1040 2068,1040 2068,1456 1366,1456 1366,1976 794,1976',
  },
  {
    id: 'representations',
    q: 'q2',
    href: '#representations',
    sectionEn: '§5 Observation and Action Representations',
    sectionZh: '§5 观测与动作表示',
    jumpEn: 'Go to representations →',
    jumpZh: '前往表示章节 →',
    shape: 'polygon',
    points: '2096,1040 2720,1040 2720,1976 1390,1976 1390,1470 2096,1470',
  },
  {
    id: 'benchmarks',
    q: 'q3',
    href: '#evaluation',
    sectionEn: '§6 Benchmarks and Evaluation',
    sectionZh: '§6 基准与评测',
    jumpEn: 'Go to benchmarks →',
    jumpZh: '前往基准评测 →',
    shape: 'rect',
    rect: { x: 2770, y: 193, w: 722, h: 614, rx: 22 },
  },
  {
    id: 'applications',
    q: 'q3',
    href: '#industry',
    sectionEn: '§7 Representative Applications',
    sectionZh: '§7 代表性应用',
    jumpEn: 'Go to applications →',
    jumpZh: '前往代表性应用 →',
    shape: 'rect',
    rect: { x: 2770, y: 820, w: 722, h: 562, rx: 22 },
  },
  {
    id: 'challenges',
    q: 'q3',
    href: '#frontiers',
    sectionEn: '§8 Open Challenges and Future Directions',
    sectionZh: '§8 开放挑战与未来方向',
    jumpEn: 'Go to open challenges →',
    jumpZh: '前往开放挑战 →',
    shape: 'rect',
    rect: { x: 2770, y: 1395, w: 722, h: 602, rx: 22 },
  },
];

const STRINGS = {
  en: {
    ariaRoot: 'Interactive overview of the survey organized around Q1 (When), Q2 (How), and Q3 (What), with clickable hotspots mapped to survey sections.',
    all: 'Full overview',
    defaultLead: 'Survey overview',
    defaultDesc: 'Hover or click any column or panel to inspect its guiding question and jump to that section.',
  },
  zh: {
    ariaRoot: '综述全景交互导览图：围绕问题一（何时）、问题二（如何）与问题三（收益）划分区域，点击各子模块可跳转至对应章节。',
    all: '全景总览',
    defaultLead: '综述全景导览',
    defaultDesc: '悬停或点击任意栏目或子模块，查看对应的核心问题并跳转至相关章节。',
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

export function mount(container, options = {}) {
  const {
    lang: initLang = 'en',
    imageSrc = new URL('../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/Intro.webp', import.meta.url).href,
    onNavigate = null,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  let selectedFocus = null; // opens un-dimmed on Full overview
  let hoveredFocus = null;

  const uid = `f1-${Math.random().toString(36).slice(2, 8)}`;
  const supportsHover = () =>
    Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  const root = document.createElement('div');
  root.className = 'ifig-fig1';
  root.setAttribute('role', 'group');
  container.innerHTML = '';
  container.appendChild(root);

  function readTokens() {
    const rs = getComputedStyle(root);
    const ds = getComputedStyle(document.documentElement);
    const get = (n) => rs.getPropertyValue(n).trim() || ds.getPropertyValue(n).trim();
    return {
      q1: get('--f1-q1'),
      q2: get('--f1-q2'),
      q3: get('--f1-q3'),
    };
  }

  let tokens = readTokens();

  // --- Shared toolbar (.ifig-bar) ---
  const bar = document.createElement('div');
  bar.className = 'ifig-bar';
  const qGroup = document.createElement('div');
  qGroup.className = 'ifig-group';
  bar.appendChild(qGroup);

  // --- Canvas ---
  const canvas = document.createElement('div');
  canvas.className = 'f1-canvas';

  const img = document.createElement('img');
  img.className = 'f1-base-img';
  img.src = imageSrc;
  img.width = IMG_W;
  img.height = IMG_H;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');

  const overlay = svgEl('svg', { viewBox: `0 0 ${IMG_W} ${IMG_H}`, class: 'f1-overlay' });
  canvas.append(img, overlay);

  // --- Single-strip shared readout (.ifig-readout) ---
  const readout = document.createElement('div');
  readout.className = 'ifig-readout';
  readout.setAttribute('aria-live', 'polite');

  root.append(bar, canvas, readout);

  const qChipMap = new Map();
  const frameElMap = new Map();
  let maskCutoutLayer = null;

  function emitNavigate(item, event) {
    const detail = {
      id: item.id,
      question: item.q,
      section: currentLang === 'zh' ? item.sectionZh : item.sectionEn,
      href: item.href,
    };
    if (typeof onNavigate === 'function') {
      onNavigate({ ...detail, event });
    }
    root.dispatchEvent(new CustomEvent('fig1:navigate', { bubbles: true, detail }));
  }

  function buildControls() {
    qGroup.innerHTML = '';
    qChipMap.clear();
    const s = STRINGS[currentLang];

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'ifig-chip';
    allBtn.textContent = s.all;
    allBtn.addEventListener('click', () => {
      selectedFocus = null;
      hoveredFocus = null;
      syncState();
    });
    qGroup.appendChild(allBtn);
    qChipMap.set('all', allBtn);

    ['q1', 'q2', 'q3'].forEach((qid) => {
      const q = QUESTIONS[qid];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ifig-chip';
      const dot = document.createElement('span');
      dot.className = `ifig-dot ${q.dotClass}`;
      btn.append(dot, document.createTextNode(currentLang === 'zh' ? q.shortZh : q.shortEn));

      btn.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredFocus = { kind: 'q', id: qid };
        syncState();
      });
      btn.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredFocus && hoveredFocus.kind === 'q' && hoveredFocus.id === qid) hoveredFocus = null;
        syncState();
      });
      btn.addEventListener('click', () => {
        selectedFocus =
          selectedFocus && selectedFocus.kind === 'q' && selectedFocus.id === qid
            ? null
            : { kind: 'q', id: qid };
        syncState();
      });

      qGroup.appendChild(btn);
      qChipMap.set(qid, btn);
    });
  }

  function makeShapeEl(spec, attrs = {}) {
    if (spec.shape === 'polygon') {
      return svgEl('polygon', { points: spec.points, ...attrs });
    }
    const r = spec.rect || spec;
    return svgEl('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: r.rx || 20, ...attrs });
  }

  function buildOverlay() {
    overlay.innerHTML = '';
    frameElMap.clear();

    const defs = svgEl('defs');
    const mask = svgEl('mask', { id: `${uid}-mask` });
    mask.appendChild(svgEl('rect', { x: 0, y: 0, width: IMG_W, height: IMG_H, fill: '#ffffff' }));
    maskCutoutLayer = svgEl('g');
    mask.appendChild(maskCutoutLayer);
    defs.appendChild(mask);
    overlay.appendChild(defs);

    overlay.appendChild(
      svgEl('rect', {
        class: 'f1-veil',
        x: 0,
        y: 0,
        width: IMG_W,
        height: IMG_H,
        mask: `url(#${uid}-mask)`,
      }),
    );

    const frameLayer = svgEl('g');
    const hitLayer = svgEl('g');

    ['q1', 'q2', 'q3'].forEach((qid) => {
      const q = QUESTIONS[qid];
      const f = svgEl('rect', {
        class: 'f1-frame',
        x: q.colBox.x,
        y: q.colBox.y,
        width: q.colBox.w,
        height: q.colBox.h,
        rx: q.colBox.rx,
        stroke: tokens[qid],
      });
      frameLayer.appendChild(f);
      frameElMap.set(`q:${qid}`, f);

      const hit = svgEl('rect', {
        class: 'f1-hit',
        x: q.bannerBox.x,
        y: q.bannerBox.y,
        width: q.bannerBox.w,
        height: q.bannerBox.h,
        rx: 20,
        fill: 'transparent',
        tabindex: '0',
        role: 'button',
        'aria-label': currentLang === 'zh' ? q.headZh : q.headEn,
      });
      hit.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredFocus = { kind: 'q', id: qid };
        syncState();
      });
      hit.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredFocus && hoveredFocus.kind === 'q' && hoveredFocus.id === qid) hoveredFocus = null;
        syncState();
      });
      hit.addEventListener('click', (event) => {
        selectedFocus = { kind: 'q', id: qid };
        syncState();
        emitNavigate({ id: qid, q: qid, sectionEn: q.sectionEn, sectionZh: q.sectionZh, href: q.href }, event);
      });
      hit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectedFocus = { kind: 'q', id: qid };
          syncState();
          emitNavigate({ id: qid, q: qid, sectionEn: q.sectionEn, sectionZh: q.sectionZh, href: q.href }, e);
        }
      });
      hitLayer.appendChild(hit);
    });

    HOTSPOTS.forEach((sp) => {
      const f = makeShapeEl(sp, { class: 'f1-frame', stroke: tokens[sp.q] });
      frameLayer.appendChild(f);
      frameElMap.set(`spot:${sp.id}`, f);

      const hit = makeShapeEl(sp, {
        class: 'f1-hit',
        fill: 'transparent',
        tabindex: '0',
        role: 'button',
        'aria-label':
          currentLang === 'zh'
            ? `${QUESTIONS[sp.q].headZh} — ${sp.sectionZh}`
            : `${QUESTIONS[sp.q].headEn} — ${sp.sectionEn}`,
      });

      hit.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredFocus = { kind: 'spot', id: sp.id };
        syncState();
      });
      hit.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredFocus && hoveredFocus.kind === 'spot' && hoveredFocus.id === sp.id) hoveredFocus = null;
        syncState();
      });
      hit.addEventListener('click', (event) => {
        const alreadySelected = selectedFocus && selectedFocus.kind === 'spot' && selectedFocus.id === sp.id;
        selectedFocus = { kind: 'spot', id: sp.id };
        syncState();
        if (alreadySelected || supportsHover()) {
          emitNavigate(sp, event);
        }
      });
      hit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectedFocus = { kind: 'spot', id: sp.id };
          syncState();
          emitNavigate(sp, e);
        }
      });
      hitLayer.appendChild(hit);
    });

    overlay.append(frameLayer, hitLayer);
  }

  function renderReadout(focus) {
    const s = STRINGS[currentLang];
    readout.innerHTML = '';

    const body = document.createElement('div');
    body.className = 'f1-readout-body';

    if (!focus) {
      const strong = document.createElement('strong');
      strong.textContent = s.defaultLead;
      const sep = document.createElement('span');
      sep.className = 'f1-readout-sep';
      sep.textContent = '·';
      const desc = document.createElement('span');
      desc.textContent = s.defaultDesc;
      body.append(strong, sep, desc);
      readout.appendChild(body);
      return;
    }

    const qId = focus.kind === 'q' ? focus.id : HOTSPOTS.find((x) => x.id === focus.id).q;
    const q = QUESTIONS[qId];
    const item = focus.kind === 'q' ? { ...q, q: q.id } : HOTSPOTS.find((x) => x.id === focus.id);

    const qSpan = document.createElement('span');
    qSpan.className = 'f1-readout-q';
    const dot = document.createElement('span');
    dot.className = `ifig-dot ${q.dotClass}`;
    qSpan.append(dot, document.createTextNode(currentLang === 'zh' ? q.headZh : q.headEn));

    const sep = document.createElement('span');
    sep.className = 'f1-readout-sep';
    sep.textContent = '—';

    const sec = document.createElement('strong');
    sec.textContent = currentLang === 'zh' ? item.sectionZh : item.sectionEn;

    body.append(qSpan, sep, sec);

    const link = document.createElement('a');
    link.className = 'ifig-readout-link';
    link.href = item.href;
    link.textContent = currentLang === 'zh' ? item.jumpZh : item.jumpEn;
    link.addEventListener('click', (event) => {
      emitNavigate(item, event);
    });

    readout.append(body, link);
  }

  function syncState() {
    const focus = hoveredFocus || selectedFocus;
    root.classList.toggle('has-focus', Boolean(focus));

    const activeQ = focus ? (focus.kind === 'q' ? focus.id : HOTSPOTS.find((x) => x.id === focus.id)?.q) : null;
    qChipMap.forEach((btn, key) => {
      const act = key === 'all' ? !focus : activeQ === key;
      btn.setAttribute('aria-pressed', String(act));
    });

    if (maskCutoutLayer) {
      maskCutoutLayer.innerHTML = '';
      if (focus) {
        if (focus.kind === 'q') {
          const b = QUESTIONS[focus.id].colBox;
          maskCutoutLayer.appendChild(
            svgEl('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: b.rx, fill: '#000000' }),
          );
        } else {
          const sp = HOTSPOTS.find((x) => x.id === focus.id);
          const qBanner = QUESTIONS[sp.q].bannerBox;
          maskCutoutLayer.appendChild(
            svgEl('rect', { x: qBanner.x, y: qBanner.y, width: qBanner.w, height: qBanner.h, rx: 20, fill: '#000000' }),
          );
          maskCutoutLayer.appendChild(makeShapeEl(sp, { fill: '#000000' }));
        }
      }
    }

    const activeKey = focus ? `${focus.kind}:${focus.id}` : null;
    frameElMap.forEach((el, key) => {
      el.classList.toggle('is-active', key === activeKey);
    });

    renderReadout(focus);
  }

  function applyLang() {
    root.setAttribute('aria-label', STRINGS[currentLang].ariaRoot);
    tokens = readTokens();
    buildControls();
    buildOverlay();
    syncState();
  }

  applyLang();

  return {
    setLang(nextLang) {
      currentLang = nextLang === 'zh' ? 'zh' : 'en';
      applyLang();
    },
    selectRegion(kind, id) {
      if (kind === 'q' && QUESTIONS[id]) selectedFocus = { kind: 'q', id };
      else if (kind === 'spot' && HOTSPOTS.some((x) => x.id === id)) selectedFocus = { kind: 'spot', id };
      else selectedFocus = null;
      syncState();
    },
    destroy() {
      container.innerHTML = '';
    },
  };
}
