/**
 * Fig. 5 — Tool-Using Generalists vs. Action-Native Specialists (R1)
 * Preserves the original illustration verbatim beneath a pixel-space SVG overlay
 * (viewBox 0 0 1263 738). No autoplay, no redundant summary cards; defaults to
 * an un-dimmed static "Both" view and animates arrow flow only for the active side.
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
    modeAria: 'Spotlight comparison side',
    tabBoth: 'Both',
    tabGen: 'Generalist',
    tabSpec: 'Specialist',
    hitGenAria: 'Spotlight The Generalist: Tool-Using LLM via tools and code',
    hitSpecAria: 'Spotlight The Robotics Specialist: Action-Native Policy via native actions'
  },
  zh: {
    ariaRoot: '工具调用型通用智能体与动作原生型机器人专用模型交互对比图',
    artAlt: '两位研究者辩论插图：通用智能体（工具调用型大模型经由工具或代码驱动手臂与底盘运动）对比机器人专用模型（动作原生型策略通过原生动作驱动手臂与底盘运动）',
    modeAria: '选择聚焦对象',
    tabBoth: '双侧对比',
    tabGen: '通用模型',
    tabSpec: '专用模型',
    hitGenAria: '聚焦通用智能体：工具调用型大模型经由工具与代码协调运动',
    hitSpecAria: '聚焦机器人专用模型：动作原生型策略通过原生动作协调运动'
  }
};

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
  const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    pinnedSide: 'both',
    hoverSide: null,
    visible: true
  };

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'ifig-fig5';
  root.setAttribute('role', 'group');

  // ---------- Quiet Single Shared .ifig-bar with .ifig-seg ----------
  const bar = document.createElement('div');
  bar.className = 'ifig-bar';

  const seg = document.createElement('div');
  seg.className = 'ifig-seg';
  seg.setAttribute('role', 'group');

  const tabEls = {};
  [
    { side: 'both', dot: null },
    { side: 'generalist', dot: 'is-gen' },
    { side: 'specialist', dot: 'is-spec' }
  ].forEach(({ side, dot }) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ifig-seg-btn';
    btn.dataset.side = side;
    if (dot) {
      const d = document.createElement('span');
      d.className = `ifig-dot ${dot}`;
      d.setAttribute('aria-hidden', 'true');
      btn.appendChild(d);
    }
    const label = document.createElement('span');
    btn.appendChild(label);
    btn.addEventListener('click', () => {
      state.hoverSide = null;
      state.pinnedSide = side;
      updateUi();
    });
    tabEls[side] = { btn, label };
    seg.appendChild(btn);
  });

  bar.appendChild(seg);
  root.appendChild(bar);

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

  const defs = svgEl('defs');
  const mask = svgEl('mask', { id: `${uid}-vs-cutout` });
  mask.appendChild(svgEl('rect', { x: 0, y: 0, width: 1263, height: 738, fill: 'white' }));
  mask.appendChild(svgEl('circle', { cx: 631.5, cy: 589, r: 34, fill: 'black' }));
  defs.appendChild(mask);
  svg.appendChild(defs);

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

  // Generalist (Left) pixel-space overlay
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

  // Robotics Specialist (Right) pixel-space overlay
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

  // Accessible SVG hit regions
  const hitEls = {};
  [
    { side: 'generalist', x: 18, y: 12, w: 586, h: 714 },
    { side: 'specialist', x: 659, y: 12, w: 586, h: 714 }
  ].forEach(({ side, x, y, w, h }) => {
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
      state.hoverSide = null;
      state.pinnedSide = state.pinnedSide === side ? 'both' : side;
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

  stage.append(artImg, svg);
  root.appendChild(stage);
  container.appendChild(root);

  function updateUi() {
    const t = COPY[state.lang];
    const active = state.hoverSide || state.pinnedSide;

    root.dataset.active = active;
    root.classList.toggle('is-paused-offscreen', !state.visible);
    root.setAttribute('aria-label', t.ariaRoot);
    seg.setAttribute('aria-label', t.modeAria);
    artImg.alt = t.artAlt;

    tabEls.both.label.textContent = t.tabBoth;
    tabEls.generalist.label.textContent = t.tabGen;
    tabEls.specialist.label.textContent = t.tabSpec;

    for (const [side, { btn }] of Object.entries(tabEls)) {
      btn.setAttribute('aria-pressed', String(state.pinnedSide === side));
    }

    hitEls.generalist.setAttribute('aria-label', t.hitGenAria);
    hitEls.generalist.setAttribute('aria-pressed', String(active === 'generalist'));
    hitEls.specialist.setAttribute('aria-label', t.hitSpecAria);
    hitEls.specialist.setAttribute('aria-pressed', String(active === 'specialist'));
  }

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      state.visible = entry.isIntersecting;
      root.classList.toggle('is-paused-offscreen', !state.visible);
    },
    { threshold: 0.1 }
  );
  io.observe(root);

  updateUi();

  return {
    setLang(nextLang) {
      state.lang = nextLang === 'zh' ? 'zh' : 'en';
      updateUi();
    },
    destroy() {
      io.disconnect();
      container.innerHTML = '';
    }
  };
}
