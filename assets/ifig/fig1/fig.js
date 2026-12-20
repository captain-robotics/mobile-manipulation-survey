// Interactive Fig. 1 — Survey Overview (Intro.webp, 3600x2025)
// Pure ES module, zero dependencies. Maps Q1/Q2/Q3 columns and 7 finer hotspots
// in exact pixel space with soft spotlighting, visibility-aware tour, and navigation hooks.

const IMG_W = 3600;
const IMG_H = 2025;

// Site strings copied verbatim from ProjectPage-site/mobile-manipulation-survey/app.js (I18N)
const QUESTIONS = {
  q1: {
    id: 'q1',
    cssVar: '--f1-q1',
    shortEn: 'Q1 · When',
    shortZh: '问题一 · 何时',
    headEn: 'Q1 · When is coordination essential?',
    headZh: '问题一 · 何时需要全身协调？',
    bodyEn: 'Door opening illustrates poor stance (reach lost), planned stance (short pull), and wider pull (step back).',
    bodyZh: '以开门展示站位不当（够不到）、规划站位（短拉）与更大开角（后退协同）。',
    href: '#door-demo',
    sectionEn: '§1 Door-Opening Demo',
    sectionZh: '§1 开门交互示例',
    bannerBox: { x: 133, y: 58, w: 612, h: 126 },
    colBox: { x: 133, y: 58, w: 612, h: 1940, rx: 28 },
  },
  q2: {
    id: 'q2',
    cssVar: '--f1-q2',
    shortEn: 'Q2 · How',
    shortZh: '问题二 · 如何',
    headEn: 'Q2 · How should coordination be achieved?',
    headZh: '问题二 · 如何实现全身协调？',
    bodyEn: 'Spans PAC taxonomy & shifting module boundaries (§3) together with data and representations (§4–5).',
    bodyZh: '涵盖 PAC 功能分类与跨层边界演化（§3），以及数据采集处理与观测动作表示（§4–5）。',
    href: '#framework',
    sectionEn: '§3–5 Mechanisms, Data & Representations',
    sectionZh: '§3–5 协调机制、数据与表示',
    bannerBox: { x: 766, y: 58, w: 1982, h: 126 },
    colBox: { x: 766, y: 58, w: 1982, h: 1940, rx: 28 },
  },
  q3: {
    id: 'q3',
    cssVar: '--f1-q3',
    shortEn: 'Q3 · What',
    shortZh: '问题三 · 收益',
    headEn: 'Q3 · What benefits does coordination bring?',
    headZh: '问题三 · 全身协调带来哪些收益？',
    bodyEn: 'Examines benchmarks & evaluation (§6), real-world applications (§7), and open challenges (§8).',
    bodyZh: '结合评测基准（§6）、代表性实际应用（§7）与开放挑战（§8）考察全身协调的收益。',
    href: '#evaluation',
    sectionEn: '§6–8 Benchmarks, Applications & Challenges',
    sectionZh: '§6–8 基准、应用与开放挑战',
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
    chipEn: 'Door Opening',
    chipZh: '开门示例',
    sectionEn: 'Door Opening · When Coordination Is Essential',
    sectionZh: '开门示例 · 何时需要全身协调',
    descEn: 'Poor Stance (× Reach Lost), Planned Stance (✓ Short Pull), and Wider Pull (✓ Step Back).',
    descZh: '对比站位不当（失去可达性）、规划站位（短拉）与大开角（步退配合）。',
    shape: 'rect',
    rect: { x: 133, y: 193, w: 612, h: 1805, rx: 24 },
  },
  {
    id: 'pac',
    q: 'q2',
    href: '#framework',
    chipEn: '§3 PAC Taxonomy',
    chipZh: '§3 PAC 分类',
    sectionEn: '§3 PAC Functional Taxonomy',
    sectionZh: '§3 PAC 功能分类框架',
    descEn: 'Planning (task reasoning), Acting (action generation), and Controlling (real-time feedback control).',
    descZh: '规划层（任务推理与规划）、动作生成层与控制层（实时反馈控制）。',
    shape: 'rect',
    rect: { x: 794, y: 288, w: 420, h: 616, rx: 20 },
  },
  {
    id: 'boundaries',
    q: 'q2',
    href: '#boundary-squeeze',
    chipEn: '§3 Shifting Boundaries',
    chipZh: '§3 边界演化',
    sectionEn: '§3 Shifting Module Boundaries & Perspectives',
    sectionZh: '§3 跨层边界演化与两种视角',
    descEn: 'Expanding scope across P/A/C layers (Agent, Policy, WBC) and Generalist Agent vs. Robotics Specialist.',
    descZh: '规划、策略与全身控制器的职责边界迁移，以及通用智能体与机器人专用模型之争。',
    shape: 'rect',
    rect: { x: 1218, y: 288, w: 1502, h: 616, rx: 20 },
  },
  {
    id: 'data',
    q: 'q2',
    href: '#data',
    chipEn: '§4 Data',
    chipZh: '§4 数据',
    sectionEn: '§4 Data Acquisition and Processing',
    sectionZh: '§4 数据采集与处理',
    descEn: 'Four data sources (Teleoperation, Sensorized Demos, Human Videos, Simulation) and Filter → Reconstruct → Annotate pipeline.',
    descZh: '四类数据来源（遥操作、传感器示范、人类视频、仿真）及筛选、重建与标注处理管线。',
    shape: 'polygon',
    points: '794,1040 2068,1040 2068,1456 1366,1456 1366,1976 794,1976',
  },
  {
    id: 'representations',
    q: 'q2',
    href: '#representations',
    chipEn: '§5 Representations',
    chipZh: '§5 观测与动作表示',
    sectionEn: '§5 Observation and Action Representations',
    sectionZh: '§5 观测与动作表示',
    descEn: 'Onboard viewpoints (Head/Wrist Cam, Waist, Base, EEF), Action Representation (Actions, Frames, Encoding), and Cross-Embodiment.',
    descZh: '随动观测视角（头部/腕部相机、机身与末端）、动作/参考系/编码表示及跨本体形态。',
    shape: 'polygon',
    points: '2096,1040 2720,1040 2720,1976 1390,1976 1390,1470 2096,1470',
  },
  {
    id: 'benchmarks',
    q: 'q3',
    href: '#evaluation',
    chipEn: '§6 Benchmarks',
    chipZh: '§6 评测基准',
    sectionEn: '§6 Benchmarks and Evaluation',
    sectionZh: '§6 基准与评测',
    descEn: 'Seven capability dimensions comparing Agent-based vs. Non-agent-based methods.',
    descZh: '七项能力维度上的评测基准，对比智能体与非智能体方法。',
    shape: 'rect',
    rect: { x: 2770, y: 193, w: 722, h: 614, rx: 22 },
  },
  {
    id: 'applications',
    q: 'q3',
    href: '#industry',
    chipEn: '§7 Applications',
    chipZh: '§7 实际应用',
    sectionEn: '§7 Representative Applications',
    sectionZh: '§7 代表性应用',
    descEn: 'Everyday Services, Professional Operations, and Dynamic Interaction from Demo to Deployed.',
    descZh: '日常服务、专业作业与动态交互三大领域，覆盖演示至部署阶段。',
    shape: 'rect',
    rect: { x: 2770, y: 820, w: 722, h: 562, rx: 22 },
  },
  {
    id: 'challenges',
    q: 'q3',
    href: '#frontiers',
    chipEn: '§8 Open Challenges',
    chipZh: '§8 开放挑战',
    sectionEn: '§8 Open Challenges and Future Directions',
    sectionZh: '§8 开放挑战与未来方向',
    descEn: 'Long-Horizon Coordination, Whole-Body Interaction, Safety under Uncertainty, Representations, Data, and Diagnostic Evaluation.',
    descZh: '长程协调、全身交互、不确定性下的安全、泛化表示、数据与持续进化及诊断式评测。',
    shape: 'rect',
    rect: { x: 2770, y: 1395, w: 722, h: 602, rx: 22 },
  },
];

const STRINGS = {
  en: {
    ariaRoot: 'Interactive overview of the survey organized around Q1 (When), Q2 (How), and Q3 (What), with clickable hotspots mapped to survey sections.',
    all: 'Full overview',
    tourPlay: 'Tour Q1→Q3',
    tourPause: 'Pause tour',
    defaultTag: 'Survey roadmap',
    defaultDesc: 'Hover or click any column or panel to inspect its guiding question and jump to that section.',
    jump: 'Go to section →',
  },
  zh: {
    ariaRoot: '综述全景交互导览图：围绕问题一（何时）、问题二（如何）与问题三（收益）划分区域，点击各子模块可跳转至对应章节。',
    all: '全景总览',
    tourPlay: '导览 Q1→Q3',
    tourPause: '暂停导览',
    defaultTag: '综述全景导览',
    defaultDesc: '悬停或点击任意栏目或子模块，查看对应的核心问题并跳转至相关章节。',
    jump: '跳转至该节 →',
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
    autoplay = true,
    onNavigate = null,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  // focus: null | { kind: 'q', id: 'q1'|'q2'|'q3' } | { kind: 'spot', id: hotspot.id }
  let selectedFocus = null;
  let hoveredFocus = null;
  let tourActive = false;
  let tourIndex = 0;
  let tourTimer = null;
  let isVisible = false;
  let userInteracted = false;

  const uid = `f1-${Math.random().toString(36).slice(2, 8)}`;
  const prefersReduced = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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

  // --- Structure ---
  const bar = document.createElement('div');
  bar.className = 'f1-bar';
  const qPills = document.createElement('div');
  qPills.className = 'f1-q-pills';
  const tourBtn = document.createElement('button');
  tourBtn.type = 'button';
  tourBtn.className = 'f1-tour-btn';
  const tourDot = document.createElement('span');
  tourDot.className = 'f1-tour-dot';
  const tourText = document.createElement('span');
  tourBtn.append(tourDot, tourText);
  bar.append(qPills, tourBtn);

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

  const footer = document.createElement('div');
  footer.className = 'f1-footer';
  const readout = document.createElement('div');
  readout.className = 'f1-readout';
  readout.setAttribute('aria-live', 'polite');
  const spotRow = document.createElement('div');
  spotRow.className = 'f1-spot-row';
  footer.append(readout, spotRow);

  root.append(bar, canvas, footer);

  const qPillMap = new Map();
  const spotChipMap = new Map();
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
    qPills.innerHTML = '';
    spotRow.innerHTML = '';
    qPillMap.clear();
    spotChipMap.clear();
    const s = STRINGS[currentLang];

    // All overview pill
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'f1-pill';
    allBtn.textContent = s.all;
    allBtn.addEventListener('click', () => {
      stopTour();
      userInteracted = true;
      selectedFocus = null;
      hoveredFocus = null;
      syncState();
    });
    qPills.appendChild(allBtn);
    qPillMap.set('all', allBtn);

    ['q1', 'q2', 'q3'].forEach((qid) => {
      const q = QUESTIONS[qid];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f1-pill';
      btn.dataset.q = qid;
      const dot = document.createElement('span');
      dot.className = 'f1-pill-dot';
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
        stopTour();
        userInteracted = true;
        selectedFocus = selectedFocus && selectedFocus.kind === 'q' && selectedFocus.id === qid ? null : { kind: 'q', id: qid };
        syncState();
      });

      qPills.appendChild(btn);
      qPillMap.set(qid, btn);
    });

    // 8 finer hotspot chips
    HOTSPOTS.forEach((sp) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'f1-spot-chip';
      chip.dataset.q = sp.q;
      chip.dataset.spot = sp.id;
      chip.textContent = currentLang === 'zh' ? sp.chipZh : sp.chipEn;

      chip.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredFocus = { kind: 'spot', id: sp.id };
        syncState();
      });
      chip.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredFocus && hoveredFocus.kind === 'spot' && hoveredFocus.id === sp.id) hoveredFocus = null;
        syncState();
      });
      chip.addEventListener('click', (event) => {
        stopTour();
        userInteracted = true;
        const alreadySelected = selectedFocus && selectedFocus.kind === 'spot' && selectedFocus.id === sp.id;
        selectedFocus = { kind: 'spot', id: sp.id };
        syncState();
        if (alreadySelected || supportsHover()) {
          emitNavigate(sp, event);
        }
      });

      spotRow.appendChild(chip);
      spotChipMap.set(sp.id, chip);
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

    // Warm-paper spotlight veil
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

    // Macro Q1/Q2/Q3 frames + top banner hit targets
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
        stopTour();
        userInteracted = true;
        selectedFocus = { kind: 'q', id: qid };
        syncState();
        emitNavigate({ id: qid, q: qid, sectionEn: q.sectionEn, sectionZh: q.sectionZh, href: q.href }, event);
      });
      hit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          stopTour();
          userInteracted = true;
          selectedFocus = { kind: 'q', id: qid };
          syncState();
          emitNavigate({ id: qid, q: qid, sectionEn: q.sectionEn, sectionZh: q.sectionZh, href: q.href }, e);
        }
      });
      hitLayer.appendChild(hit);
    });

    // 8 finer hotspot frames + hit targets
    HOTSPOTS.forEach((sp) => {
      const f = makeShapeEl(sp, { class: 'f1-frame', stroke: tokens[sp.q] });
      frameLayer.appendChild(f);
      frameElMap.set(`spot:${sp.id}`, f);

      const hit = makeShapeEl(sp, {
        class: 'f1-hit',
        fill: 'transparent',
        tabindex: '0',
        role: 'button',
        'aria-label': currentLang === 'zh'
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
        stopTour();
        userInteracted = true;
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
          stopTour();
          userInteracted = true;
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

    const left = document.createElement('div');
    left.className = 'f1-readout-left';

    if (!focus) {
      const tag = document.createElement('span');
      tag.className = 'f1-q-tag';
      tag.textContent = s.defaultTag;
      const desc = document.createElement('span');
      desc.className = 'f1-sec-desc';
      desc.textContent = s.defaultDesc;
      left.append(tag, desc);
      readout.appendChild(left);
      return;
    }

    const qId = focus.kind === 'q' ? focus.id : HOTSPOTS.find((x) => x.id === focus.id).q;
    const q = QUESTIONS[qId];
    const item =
      focus.kind === 'q'
        ? {
            id: q.id,
            q: q.id,
            href: q.href,
            sectionEn: q.sectionEn,
            sectionZh: q.sectionZh,
            descEn: q.bodyEn,
            descZh: q.bodyZh,
          }
        : HOTSPOTS.find((x) => x.id === focus.id);

    const qTag = document.createElement('span');
    qTag.className = 'f1-q-tag';
    qTag.dataset.q = qId;
    qTag.textContent = currentLang === 'zh' ? q.headZh : q.headEn;

    const sec = document.createElement('span');
    sec.className = 'f1-sec-label';
    sec.textContent = currentLang === 'zh' ? item.sectionZh : item.sectionEn;

    const desc = document.createElement('span');
    desc.className = 'f1-sec-desc';
    desc.textContent = currentLang === 'zh' ? item.descZh : item.descEn;

    left.append(qTag, sec, desc);

    const jump = document.createElement('a');
    jump.className = 'f1-jump-link';
    jump.href = item.href;
    jump.textContent = `${s.jump} ${item.href}`;
    jump.addEventListener('click', (event) => {
      emitNavigate(item, event);
    });

    readout.append(left, jump);
  }

  function syncState() {
    const focus = hoveredFocus || selectedFocus;
    root.classList.toggle('has-focus', Boolean(focus));

    // Top Q pills
    const activeQ = focus ? (focus.kind === 'q' ? focus.id : HOTSPOTS.find((x) => x.id === focus.id)?.q) : null;
    qPillMap.forEach((btn, key) => {
      const act = key === 'all' ? !focus : activeQ === key;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });

    // Spot chips
    spotChipMap.forEach((chip, id) => {
      const act = focus && focus.kind === 'spot' && focus.id === id;
      chip.classList.toggle('is-active', Boolean(act));
      chip.setAttribute('aria-pressed', String(Boolean(act)));
    });

    // Spotlight mask & vector frames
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

    const s = STRINGS[currentLang];
    tourBtn.setAttribute('aria-pressed', String(tourActive));
    tourText.textContent = tourActive ? s.tourPause : s.tourPlay;

    renderReadout(focus);
  }

  // --- Visibility-aware left -> center -> right tour ---
  const TOUR_SEQ = ['q1', 'q2', 'q3'];

  function tickTour() {
    if (!tourActive) return;
    selectedFocus = { kind: 'q', id: TOUR_SEQ[tourIndex] };
    tourIndex = (tourIndex + 1) % TOUR_SEQ.length;
    syncState();
  }

  function startTour() {
    if (prefersReduced()) return;
    stopTour();
    tourActive = true;
    tickTour();
    tourTimer = window.setInterval(() => {
      if (!isVisible || hoveredFocus) return;
      tickTour();
    }, 3200);
    syncState();
  }

  function stopTour() {
    tourActive = false;
    if (tourTimer !== null) {
      window.clearInterval(tourTimer);
      tourTimer = null;
    }
    syncState();
  }

  tourBtn.addEventListener('click', () => {
    userInteracted = true;
    if (tourActive) stopTour();
    else startTour();
  });

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible && autoplay && !userInteracted && !prefersReduced() && !tourActive) {
            startTour();
          } else if (!isVisible && tourActive && tourTimer !== null) {
            window.clearInterval(tourTimer);
            tourTimer = null;
          } else if (isVisible && tourActive && tourTimer === null && !prefersReduced()) {
            tourTimer = window.setInterval(() => {
              if (!isVisible || hoveredFocus) return;
              tickTour();
            }, 3200);
          }
        }
      },
      { threshold: 0.25 },
    );
    io.observe(root);
  } else {
    isVisible = true;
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
      stopTour();
      userInteracted = true;
      if (kind === 'q' && QUESTIONS[id]) selectedFocus = { kind: 'q', id };
      else if (kind === 'spot' && HOTSPOTS.some((x) => x.id === id)) selectedFocus = { kind: 'spot', id };
      else selectedFocus = null;
      syncState();
    },
    destroy() {
      stopTour();
      if (io) io.disconnect();
      container.innerHTML = '';
    },
  };
}
