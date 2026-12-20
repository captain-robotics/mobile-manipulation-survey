/**
 * Fig. 5 — Tool-Using Generalists vs. Action-Native Specialists
 * Preserves the original illustration verbatim and layers a pixel-space
 * (viewBox 0 0 1263 738) interactive spotlight and flow overlay.
 *
 * API:
 *   export function mount(container, { lang = 'en', imageSrc } = {})
 *   -> { setLang(lang), destroy() }
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function defaultImageSrc() {
  try {
    const url = import.meta.url;
    if (url.includes('/interactive-figs/')) {
      return new URL(
        '../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/generalist-specialist.webp',
        url
      ).href;
    }
  } catch {
    // fallback below
  }
  return './assets/figs/generalist-specialist.webp';
}

const COPY = {
  en: {
    ariaRoot: 'Interactive comparison of Tool-Using Generalists versus Action-Native Robotics Specialists',
    artAlt: 'Two characters debating: The Generalist (Tool-Using LLM via tools / code to Arm and Base Motion) vs. The Robotics Specialist (Action-Native Policy via native actions to Arm and Base Motion)',
    tabBoth: 'Both',
    tabGen: 'The Generalist',
    tabSpec: 'The Robotics Specialist',
    btnDebatePlay: 'Auto-debate',
    btnDebatePause: 'Pause',
    statusBoth: 'Side-by-side',
    statusGen: '1/2 · The Generalist',
    statusSpec: '2/2 · The Robotics Specialist',
    hitGenAria: 'Focus The Generalist: Tool-Using LLM via tools and code',
    hitSpecAria: 'Focus The Robotics Specialist: Action-Native Policy via native actions',
    gen: {
      title: 'The Generalist',
      lead: 'Tools are enough!',
      body: 'A generalist can coordinate motion through tools and code.',
      model: 'Tool-Using LLM',
      sub: 'Call tools or write code',
      via: 'via tools / code',
      motion: 'Arm and Base Motion'
    },
    spec: {
      title: 'The Robotics Specialist',
      lead: 'Native actions are essential!',
      body: 'Dexterous coordination demands a model that learns to act.',
      model: 'Action-Native Policy',
      sub: 'Reason and predict actions',
      via: 'native actions',
      motion: 'Arm and Base Motion'
    }
  },
  zh: {
    ariaRoot: '工具调用型通用智能体与动作原生型机器人专用模型交互对比图',
    artAlt: '两位研究者辩论插图：通用智能体（工具调用型大模型经由工具或代码驱动手臂与底盘运动）对比机器人专用模型（动作原生型策略通过原生动作驱动手臂与底盘运动）',
    tabBoth: '双侧对比',
    tabGen: '通用智能体',
    tabSpec: '机器人专用模型',
    btnDebatePlay: '自动轮播',
    btnDebatePause: '暂停',
    statusBoth: '双侧总览',
    statusGen: '1/2 · 通用智能体',
    statusSpec: '2/2 · 机器人专用模型',
    hitGenAria: '聚焦通用智能体：工具调用型大模型经由工具与代码协调运动',
    hitSpecAria: '聚焦机器人专用模型：动作原生型策略通过原生动作协调运动',
    gen: {
      title: '通用智能体',
      lead: '工具就够了！',
      body: '通用智能体可以通过工具与代码来协调运动。',
      model: '工具调用型大模型',
      sub: '调用工具或编写代码',
      via: '经由工具 / 代码',
      motion: '手臂与底盘运动'
    },
    spec: {
      title: '机器人专用模型',
      lead: '原生动作不可或缺！',
      body: '灵巧协调需要学会直接行动的模型。',
      model: '动作原生型策略',
      sub: '推理并预测动作',
      via: '原生动作',
      motion: '手臂与底盘运动'
    }
  }
};

const DEBATE_DURATION_MS = 4200;

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

export function mount(container, { lang = 'en', imageSrc } = {}) {
  const resolvedImageSrc = imageSrc || defaultImageSrc();
  const uid = `f5-${Math.random().toString(36).slice(2, 8)}`;
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    pinnedSide: reducedMotionMq.matches ? 'both' : 'generalist',
    hoverSide: null,
    playing: !reducedMotionMq.matches,
    visible: true,
    elapsed: 0
  };

  let rafId = null;
  let lastTs = null;

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'ifig-fig5';
  root.setAttribute('role', 'group');

  // ---------- Toolbar ----------
  const toolbar = document.createElement('div');
  toolbar.className = 'f5-toolbar';

  const tabs = document.createElement('div');
  tabs.className = 'f5-tabs';
  tabs.setAttribute('role', 'group');

  const tabDefs = [
    { side: 'both', dot: null },
    { side: 'generalist', dot: 'is-gen' },
    { side: 'specialist', dot: 'is-spec' }
  ];
  const tabEls = {};
  tabDefs.forEach(({ side, dot }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'f5-tab';
    btn.dataset.side = side;
    if (dot) {
      const d = document.createElement('span');
      d.className = `f5-tab-dot ${dot}`;
      d.setAttribute('aria-hidden', 'true');
      btn.appendChild(d);
    }
    const label = document.createElement('span');
    btn.appendChild(label);
    btn.addEventListener('click', () => {
      state.playing = false;
      state.hoverSide = null;
      state.pinnedSide = side;
      state.elapsed = 0;
      stopLoop();
      updateUi();
    });
    tabEls[side] = { btn, label };
    tabs.appendChild(btn);
  });

  const controls = document.createElement('div');
  controls.className = 'f5-controls';

  const statusWrap = document.createElement('span');
  statusWrap.className = 'f5-status';
  statusWrap.setAttribute('aria-live', 'polite');
  const statusDot = document.createElement('span');
  statusDot.className = 'f5-status-dot';
  statusDot.setAttribute('aria-hidden', 'true');
  const statusText = document.createElement('span');
  statusWrap.append(statusDot, statusText);

  const btnDebate = document.createElement('button');
  btnDebate.type = 'button';
  btnDebate.className = 'f5-ctrl-btn';
  btnDebate.innerHTML = `
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"></svg>
    <span></span>
  `;
  btnDebate.addEventListener('click', () => {
    if (reducedMotionMq.matches) return;
    state.playing = !state.playing;
    if (state.playing) {
      if (state.pinnedSide === 'both') state.pinnedSide = 'generalist';
      state.elapsed = 0;
      startLoop();
    } else {
      stopLoop();
    }
    updateUi();
  });

  controls.append(statusWrap, btnDebate);
  toolbar.append(tabs, controls);
  root.appendChild(toolbar);

  // ---------- Stage: Original Illustration + Pixel-Space SVG Overlay ----------
  const stage = document.createElement('div');
  stage.className = 'f5-stage';

  const artImg = document.createElement('img');
  artImg.className = 'f5-art';
  artImg.src = resolvedImageSrc;
  artImg.width = 1263;
  artImg.height = 738;
  artImg.decoding = 'async';

  const svg = svgEl('svg', {
    class: 'f5-overlay',
    viewBox: '0 0 1263 738',
    preserveAspectRatio: 'xMidYMid meet'
  });

  // Mask that keeps the central "vs." medallion completely crisp while veiling an inactive half
  const defs = svgEl('defs');
  const mask = svgEl('mask', { id: `${uid}-vs-cutout` });
  mask.appendChild(svgEl('rect', { x: 0, y: 0, width: 1263, height: 738, fill: 'white' }));
  mask.appendChild(svgEl('circle', { cx: 631.5, cy: 589, r: 34, fill: 'black' }));
  defs.appendChild(mask);
  svg.appendChild(defs);

  // Soft dimming veils
  svg.appendChild(svgEl('rect', {
    x: 0, y: 0, width: 631.5, height: 738,
    class: 'f5-veil-left',
    mask: `url(#${uid}-vs-cutout)`
  }));
  svg.appendChild(svgEl('rect', {
    x: 631.5, y: 0, width: 631.5, height: 738,
    class: 'f5-veil-right',
    mask: `url(#${uid}-vs-cutout)`
  }));

  // Generalist (Left) overlay elements — exact pixel coordinates in 1263x738 space
  const genGroup = svgEl('g', { class: 'f5-side-gen', 'aria-hidden': 'true' });
  genGroup.appendChild(svgEl('path', {
    d: 'M 229 23 H 572 Q 590 23 590 41 V 136 Q 590 154 572 154 H 512 L 474 189 L 479 154 H 229 Q 211 154 211 136 V 41 Q 211 23 229 23 Z',
    class: 'f5-hi f5-hi-gen'
  }));
  genGroup.appendChild(svgEl('rect', { x: 204, y: 520, width: 355, height: 70, rx: 10, class: 'f5-hi f5-hi-gen' }));
  genGroup.appendChild(svgEl('path', { d: 'M 381.5 591 L 381.5 631', class: 'f5-flow-line f5-flow-gen' }));
  genGroup.appendChild(svgEl('circle', { cx: 381.5, cy: 593, r: 5, class: 'f5-flow-bead f5-bead-gen' }));
  genGroup.appendChild(svgEl('rect', { x: 204, y: 636, width: 355, height: 60, rx: 10, class: 'f5-hi f5-hi-motion' }));
  genGroup.appendChild(svgEl('rect', { x: 201, y: 633, width: 361, height: 66, rx: 12, class: 'f5-motion-pulse' }));
  svg.appendChild(genGroup);

  // Robotics Specialist (Right) overlay elements — exact pixel coordinates in 1263x738 space
  const specGroup = svgEl('g', { class: 'f5-side-spec', 'aria-hidden': 'true' });
  specGroup.appendChild(svgEl('path', {
    d: 'M 693 23 H 1041 Q 1059 23 1059 41 V 136 Q 1059 154 1041 154 H 785 L 791 189 L 751 154 H 693 Q 675 154 675 136 V 41 Q 675 23 693 23 Z',
    class: 'f5-hi f5-hi-spec'
  }));
  specGroup.appendChild(svgEl('rect', { x: 705, y: 520, width: 355, height: 70, rx: 10, class: 'f5-hi f5-hi-spec' }));
  specGroup.appendChild(svgEl('path', { d: 'M 882.5 591 L 882.5 631', class: 'f5-flow-line f5-flow-spec' }));
  specGroup.appendChild(svgEl('circle', { cx: 882.5, cy: 593, r: 5, class: 'f5-flow-bead f5-bead-spec' }));
  specGroup.appendChild(svgEl('rect', { x: 705, y: 636, width: 355, height: 60, rx: 10, class: 'f5-hi f5-hi-motion' }));
  specGroup.appendChild(svgEl('rect', { x: 702, y: 633, width: 361, height: 66, rx: 12, class: 'f5-motion-pulse' }));
  svg.appendChild(specGroup);

  // Accessible SVG hit targets
  const hitEls = {};
  const hits = [
    { side: 'generalist', x: 18, y: 12, w: 586, h: 714 },
    { side: 'specialist', x: 659, y: 12, w: 586, h: 714 }
  ];
  hits.forEach(({ side, x, y, w, h }) => {
    const g = svgEl('g', {
      class: 'f5-hit',
      'data-side': side,
      role: 'button',
      tabindex: '0'
    });
    g.appendChild(svgEl('rect', { x, y, width: w, height: h, rx: 14, class: 'f5-hit-rect' }));

    g.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
      state.hoverSide = side;
      updateUi();
    });
    g.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverSide === side) {
        state.hoverSide = null;
        updateUi();
      }
    });

    const togglePin = () => {
      state.playing = false;
      state.hoverSide = null;
      state.pinnedSide = state.pinnedSide === side ? 'both' : side;
      state.elapsed = 0;
      stopLoop();
      updateUi();
    };
    g.addEventListener('click', togglePin);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePin();
      } else if (e.key === 'ArrowRight' && side === 'generalist') {
        hitEls.specialist.focus();
      } else if (e.key === 'ArrowLeft' && side === 'specialist') {
        hitEls.generalist.focus();
      }
    });

    hitEls[side] = g;
    svg.appendChild(g);
  });

  const progressTrack = document.createElement('div');
  progressTrack.className = 'f5-progress-track';
  progressTrack.setAttribute('aria-hidden', 'true');
  const progressFill = document.createElement('div');
  progressFill.className = 'f5-progress-fill';
  progressTrack.appendChild(progressFill);

  stage.append(artImg, svg, progressTrack);
  root.appendChild(stage);

  // ---------- Companion Bilingual Debate Strip ----------
  const cardsWrap = document.createElement('div');
  cardsWrap.className = 'f5-cards';

  const cardEls = {};
  ['generalist', 'specialist'].forEach((side) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'f5-card';
    btn.dataset.side = side;

    const head = document.createElement('div');
    head.className = 'f5-card-head';
    const title = document.createElement('span');
    title.className = 'f5-card-title';
    const dot = document.createElement('span');
    dot.className = `f5-tab-dot ${side === 'generalist' ? 'is-gen' : 'is-spec'}`;
    dot.setAttribute('aria-hidden', 'true');
    const titleTxt = document.createElement('span');
    title.append(dot, titleTxt);
    head.appendChild(title);

    const quote = document.createElement('p');
    quote.className = 'f5-card-quote';
    const quoteLead = document.createElement('strong');
    const quoteBody = document.createElement('span');
    quote.append(quoteLead, ' ', quoteBody);

    const chain = document.createElement('div');
    chain.className = 'f5-chain';
    const chipModel = document.createElement('span');
    chipModel.className = 'f5-chip';
    const arr1 = document.createElement('span');
    arr1.setAttribute('aria-hidden', 'true');
    arr1.textContent = '→';
    const chipVia = document.createElement('span');
    chipVia.className = 'f5-chip is-via';
    const arr2 = document.createElement('span');
    arr2.setAttribute('aria-hidden', 'true');
    arr2.textContent = '→';
    const chipMotion = document.createElement('span');
    chipMotion.className = 'f5-chip is-motion';
    chain.append(chipModel, arr1, chipVia, arr2, chipMotion);

    btn.append(head, quote, chain);

    btn.addEventListener('click', () => {
      state.playing = false;
      state.hoverSide = null;
      state.pinnedSide = state.pinnedSide === side ? 'both' : side;
      state.elapsed = 0;
      stopLoop();
      updateUi();
    });

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
      state.hoverSide = side;
      updateUi();
    });
    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverSide === side) {
        state.hoverSide = null;
        updateUi();
      }
    });

    cardEls[side] = { btn, titleTxt, quoteLead, quoteBody, chipModel, chipVia, chipMotion };
    cardsWrap.appendChild(btn);
  });

  root.appendChild(cardsWrap);
  container.appendChild(root);

  function effectiveSide() {
    return state.hoverSide || state.pinnedSide;
  }

  function updateUi() {
    const t = COPY[state.lang];
    const active = effectiveSide();

    root.dataset.active = active;
    root.classList.toggle('is-paused-offscreen', !state.visible);
    root.setAttribute('aria-label', t.ariaRoot);
    artImg.alt = t.artAlt;

    tabEls.both.label.textContent = t.tabBoth;
    tabEls.generalist.label.textContent = t.tabGen;
    tabEls.specialist.label.textContent = t.tabSpec;

    for (const [side, { btn }] of Object.entries(tabEls)) {
      btn.setAttribute('aria-pressed', String(state.pinnedSide === side));
    }

    statusText.textContent =
      active === 'generalist' ? t.statusGen : active === 'specialist' ? t.statusSpec : t.statusBoth;

    btnDebate.setAttribute('aria-pressed', String(state.playing));
    btnDebate.querySelector('span').textContent = state.playing ? t.btnDebatePause : t.btnDebatePlay;
    btnDebate.querySelector('svg').innerHTML = state.playing
      ? '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'
      : '<polygon points="6,4 20,12 6,20"/>';

    hitEls.generalist.setAttribute('aria-label', t.hitGenAria);
    hitEls.generalist.setAttribute('aria-pressed', String(active === 'generalist'));
    hitEls.specialist.setAttribute('aria-label', t.hitSpecAria);
    hitEls.specialist.setAttribute('aria-pressed', String(active === 'specialist'));

    const fillCard = (side, data) => {
      const c = cardEls[side];
      c.titleTxt.textContent = data.title;
      c.quoteLead.textContent = data.lead;
      c.quoteBody.textContent = data.body;
      c.chipModel.textContent = data.model;
      c.chipVia.textContent = data.via;
      c.chipMotion.textContent = data.motion;
      c.btn.setAttribute('aria-pressed', String(active === side));
    };
    fillCard('generalist', t.gen);
    fillCard('specialist', t.spec);

    if (!state.playing) {
      progressFill.style.width = '0%';
    }
  }

  function tick(ts) {
    if (!state.playing || !state.visible || reducedMotionMq.matches) {
      rafId = null;
      lastTs = null;
      return;
    }
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(80, ts - lastTs);
    lastTs = ts;

    if (!state.hoverSide) {
      state.elapsed += dt;
      if (state.elapsed >= DEBATE_DURATION_MS) {
        state.elapsed = 0;
        state.pinnedSide = state.pinnedSide === 'generalist' ? 'specialist' : 'generalist';
        updateUi();
      }
      progressFill.style.width = `${((state.elapsed / DEBATE_DURATION_MS) * 100).toFixed(1)}%`;
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId !== null || !state.playing || !state.visible || reducedMotionMq.matches) return;
    lastTs = null;
    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTs = null;
  }

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      state.visible = entry.isIntersecting;
      root.classList.toggle('is-paused-offscreen', !state.visible);
      if (state.visible && state.playing && !reducedMotionMq.matches) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.15 }
  );
  io.observe(root);

  const onReducedMotionChange = (e) => {
    if (e.matches) {
      state.playing = false;
      state.pinnedSide = 'both';
      stopLoop();
      updateUi();
    }
  };
  reducedMotionMq.addEventListener('change', onReducedMotionChange);

  updateUi();
  if (state.playing) startLoop();

  return {
    setLang(nextLang) {
      state.lang = nextLang === 'zh' ? 'zh' : 'en';
      updateUi();
    },
    destroy() {
      stopLoop();
      io.disconnect();
      reducedMotionMq.removeEventListener('change', onReducedMotionChange);
      container.innerHTML = '';
    }
  };
}
