// Interactive Fig. 7 — Hardware and measurements for sensorized demonstrations
// Pure ES module, zero dependencies. Opens un-dimmed on All streams (no autoplay);
// pixel-aligned SVG overlay on sensorized-demonstrations.webp (2600x1362) with shared .ifig-* controls.

const IMG_W = 2600;
const IMG_H = 1362;

// Exact pixel coordinates measured from sensorized-demonstrations.webp
const STREAMS = [
  {
    id: 'cam',
    cssVar: '--f7-cam',
    dotClass: 'f7-dot-cam',
    labelEn: 'Wearable Cameras',
    labelZh: '可穿戴相机',
    signalsEn: 'RGB / RGB-D video',
    signalsZh: 'RGB / RGB-D 视频',
    outputEn: 'Visual observations',
    outputZh: '视觉观测',
    rowBox: { x: 656, y: 31, w: 1928, h: 308, rx: 14 },
    outBox: { x: 2092, y: 114, w: 468, h: 212, rx: 10 },
    connector: 'M 324 222 L 611 222 L 611 68 L 656 68',
    anchor: { cx: 324, cy: 222 },
    bodyRegion: { cx: 282, cy: 222, rx: 112, ry: 84 },
    maskSpot: { x: 145, y: 115, w: 265, h: 210, rx: 105 },
  },
  {
    id: 'grip',
    cssVar: '--f7-grip',
    dotClass: 'f7-dot-grip',
    labelEn: 'Grippers',
    labelZh: '手持夹爪',
    signalsEn: 'Tool pose · Gripper state',
    signalsZh: '工具位姿 · 夹爪状态',
    outputEn: 'Gripper trajectories',
    outputZh: '夹爪轨迹',
    rowBox: { x: 656, y: 362, w: 1928, h: 308, rx: 14 },
    outBox: { x: 2092, y: 448, w: 468, h: 208, rx: 10 },
    connector: 'M 486 544 L 611 544 L 611 398 L 656 398',
    anchor: { cx: 486, cy: 544 },
    bodyRegion: { cx: 468, cy: 544, rx: 108, ry: 78 },
    maskSpot: { x: 180, y: 455, w: 398, h: 175, rx: 70 },
  },
  {
    id: 'hand',
    cssVar: '--f7-hand',
    dotClass: 'f7-dot-hand',
    labelEn: 'Hand Interfaces',
    labelZh: '手部接口',
    signalsEn: 'Hand kinematics · Touch · sEMG',
    signalsZh: '手部运动学 · 触觉 · 表面肌电 (sEMG)',
    outputEn: 'Hand pose',
    outputZh: '手部位姿',
    rowBox: { x: 656, y: 692, w: 1928, h: 308, rx: 14 },
    outBox: { x: 2092, y: 778, w: 468, h: 208, rx: 10 },
    connector: 'M 239 600 L 239 660 L 611 660 L 611 729 L 656 729',
    anchor: { cx: 239, cy: 600 },
    bodyRegion: { cx: 235, cy: 590, rx: 94, ry: 82 },
    maskSpot: { x: 125, y: 495, w: 225, h: 185, rx: 85 },
  },
  {
    id: 'body',
    cssVar: '--f7-body',
    dotClass: 'f7-dot-body',
    labelEn: 'Whole-body Sensing',
    labelZh: '全身感知',
    signalsEn: 'Body kinematics · Contact',
    signalsZh: '全身运动学 · 接触信号',
    outputEn: 'Body motion',
    outputZh: '全身运动',
    rowBox: { x: 656, y: 1022, w: 1928, h: 308, rx: 14 },
    outBox: { x: 2092, y: 1108, w: 468, h: 208, rx: 10 },
    connector: 'M 125 1009 L 611 1009 L 611 1059 L 656 1059',
    anchor: { cx: 125, cy: 1009 },
    bodyRegion: { cx: 132, cy: 1012, rx: 95, ry: 88 },
    maskSpot: { x: 24, y: 110, w: 565, h: 1120, rx: 90 },
  },
];

const STRINGS = {
  en: {
    ariaRoot: 'Interactive hardware and measurement overlay for sensorized demonstrations: Turning with a tray across Wearable Cameras, Grippers, Hand Interfaces, and Whole-body Sensing.',
    all: 'All streams',
    overviewLead: 'Turning with a tray',
    overviewText: 'Hover or tap any hardware row or body sensor to trace its measurement stream.',
  },
  zh: {
    ariaRoot: '传感器示范硬件与测量信号交互图：围绕“端托盘转身”任务展示可穿戴相机、手持夹爪、手部接口与全身感知四条信号流。',
    all: '全部通道',
    overviewLead: '端托盘转身',
    overviewText: '悬停或点击任意硬件行或身体传感器位点，查看对应的测量信号流。',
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
    imageSrc = new URL('../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/sensorized-demonstrations.webp', import.meta.url).href,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  let selectedId = null; // opens un-dimmed on All streams
  let hoveredId = null;

  const supportsHover = () =>
    Boolean(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  const uid = `f7-${Math.random().toString(36).slice(2, 8)}`;

  const root = document.createElement('div');
  root.className = 'ifig-fig7';
  root.setAttribute('role', 'group');

  container.innerHTML = '';
  container.appendChild(root);

  function readTokens() {
    const rs = getComputedStyle(root);
    const ds = getComputedStyle(document.documentElement);
    const get = (n) => rs.getPropertyValue(n).trim() || ds.getPropertyValue(n).trim();
    return {
      box: get('--box'),
      ink: get('--ink'),
      streams: Object.fromEntries(STREAMS.map((s) => [s.id, get(s.cssVar)])),
    };
  }

  let tokens = readTokens();

  // --- Shared toolbar (.ifig-bar) ---
  const bar = document.createElement('div');
  bar.className = 'ifig-bar';
  const chipGroup = document.createElement('div');
  chipGroup.className = 'ifig-group';
  bar.appendChild(chipGroup);

  // --- Stage ---
  const canvas = document.createElement('div');
  canvas.className = 'f7-canvas';

  const img = document.createElement('img');
  img.className = 'f7-base-img';
  img.src = imageSrc;
  img.width = IMG_W;
  img.height = IMG_H;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');

  const overlay = svgEl('svg', {
    viewBox: `0 0 ${IMG_W} ${IMG_H}`,
    class: 'f7-overlay',
  });

  canvas.append(img, overlay);

  // --- Single-strip shared readout (.ifig-readout) ---
  const readout = document.createElement('div');
  readout.className = 'ifig-readout';
  readout.setAttribute('aria-live', 'polite');

  root.append(bar, canvas, readout);

  const chipMap = new Map();
  let allChip = null;
  let maskCutoutRow = null;
  let maskCutoutBody = null;
  let maskCutoutConn = null;
  const rowOutlineMap = new Map();
  const outOutlineMap = new Map();
  const connLineMap = new Map();
  const connFlowMap = new Map();
  const haloMap = new Map();
  let turnArc = null;

  function buildControls() {
    chipGroup.innerHTML = '';
    chipMap.clear();
    const s = STRINGS[currentLang];

    allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = 'ifig-chip';
    allChip.textContent = s.all;
    allChip.addEventListener('click', () => {
      selectedId = null;
      hoveredId = null;
      syncState();
    });
    chipGroup.appendChild(allChip);

    STREAMS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ifig-chip';
      const dot = document.createElement('span');
      dot.className = `ifig-dot ${st.dotClass}`;
      btn.append(dot, document.createTextNode(currentLang === 'zh' ? st.labelZh : st.labelEn));

      btn.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredId = st.id;
        syncState();
      });
      btn.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredId === st.id) hoveredId = null;
        syncState();
      });
      btn.addEventListener('click', () => {
        selectedId = selectedId === st.id ? null : st.id;
        syncState();
      });

      chipGroup.appendChild(btn);
      chipMap.set(st.id, btn);
    });
  }

  function buildOverlay() {
    overlay.innerHTML = '';
    rowOutlineMap.clear();
    outOutlineMap.clear();
    connLineMap.clear();
    connFlowMap.clear();
    haloMap.clear();

    const defs = svgEl('defs');
    const mask = svgEl('mask', { id: `${uid}-veil-mask` });
    mask.appendChild(svgEl('rect', { x: 0, y: 0, width: IMG_W, height: IMG_H, fill: '#ffffff' }));
    maskCutoutRow = svgEl('rect', { x: 0, y: 0, width: 0, height: 0, rx: 14, fill: '#000000' });
    maskCutoutBody = svgEl('rect', { x: 0, y: 0, width: 0, height: 0, rx: 90, fill: '#000000' });
    maskCutoutConn = svgEl('path', {
      d: '',
      fill: 'none',
      stroke: '#000000',
      'stroke-width': '44',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    });
    mask.append(maskCutoutRow, maskCutoutBody, maskCutoutConn);
    defs.appendChild(mask);
    overlay.appendChild(defs);

    overlay.appendChild(
      svgEl('rect', {
        class: 'f7-veil',
        x: 0,
        y: 0,
        width: IMG_W,
        height: IMG_H,
        mask: `url(#${uid}-veil-mask)`,
      }),
    );

    turnArc = svgEl('path', {
      class: 'f7-turn-arc',
      d: 'M 70 1052 Q 290 1280 564 1134',
      stroke: tokens.streams.body,
    });
    overlay.appendChild(turnArc);

    const visualLayer = svgEl('g');
    const hitLayer = svgEl('g');

    STREAMS.forEach((st) => {
      const color = tokens.streams[st.id];

      const ro = svgEl('rect', {
        class: 'f7-row-outline',
        x: st.rowBox.x,
        y: st.rowBox.y,
        width: st.rowBox.w,
        height: st.rowBox.h,
        rx: st.rowBox.rx,
        stroke: color,
      });
      visualLayer.appendChild(ro);
      rowOutlineMap.set(st.id, ro);

      const oo = svgEl('rect', {
        class: 'f7-out-outline',
        x: st.outBox.x,
        y: st.outBox.y,
        width: st.outBox.w,
        height: st.outBox.h,
        rx: st.outBox.rx,
        stroke: color,
      });
      visualLayer.appendChild(oo);
      outOutlineMap.set(st.id, oo);

      const cl = svgEl('path', {
        class: 'f7-conn-line',
        d: st.connector,
        stroke: color,
      });
      const cf = svgEl('path', {
        class: 'f7-conn-flow',
        d: st.connector,
        stroke: tokens.box,
      });
      visualLayer.append(cl, cf);
      connLineMap.set(st.id, cl);
      connFlowMap.set(st.id, cf);

      requestAnimationFrame(() => {
        try {
          const len = Math.ceil(cl.getTotalLength());
          cl.style.setProperty('--path-len', String(len));
          cl.setAttribute('stroke-dasharray', String(len));
        } catch (_) {
          // ignore if disconnected
        }
      });

      const hg = svgEl('g', { class: 'f7-halo' });
      const softArea = svgEl('ellipse', {
        cx: st.bodyRegion.cx,
        cy: st.bodyRegion.cy,
        rx: st.bodyRegion.rx,
        ry: st.bodyRegion.ry,
        fill: color,
        'fill-opacity': '0.14',
        stroke: color,
        'stroke-width': '4',
        'stroke-dasharray': '14 10',
      });
      const pulse = svgEl('circle', {
        class: 'f7-pulse-ring',
        cx: st.anchor.cx,
        cy: st.anchor.cy,
        r: '34',
        fill: 'none',
        stroke: color,
        'stroke-width': '5',
      });
      const pin = svgEl('circle', {
        cx: st.anchor.cx,
        cy: st.anchor.cy,
        r: '15',
        fill: tokens.box,
        stroke: color,
        'stroke-width': '6',
      });
      hg.append(softArea, pulse, pin);
      visualLayer.appendChild(hg);
      haloMap.set(st.id, hg);

      const hitG = svgEl('g', {
        class: 'f7-hit',
        'data-stream': st.id,
        tabindex: '0',
        role: 'button',
        'aria-label':
          currentLang === 'zh'
            ? `${st.labelZh}：${st.signalsZh} → ${st.outputZh}`
            : `${st.labelEn}: ${st.signalsEn} → ${st.outputEn}`,
      });
      const rowHit = svgEl('rect', {
        x: st.rowBox.x,
        y: st.rowBox.y,
        width: st.rowBox.w,
        height: st.rowBox.h,
        rx: st.rowBox.rx,
        fill: 'transparent',
      });
      const bodyHit = svgEl('ellipse', {
        cx: st.bodyRegion.cx,
        cy: st.bodyRegion.cy,
        rx: st.bodyRegion.rx + 18,
        ry: st.bodyRegion.ry + 18,
        fill: 'transparent',
      });
      hitG.append(rowHit, bodyHit);

      hitG.addEventListener('pointerenter', () => {
        if (!supportsHover()) return;
        hoveredId = st.id;
        syncState();
      });
      hitG.addEventListener('pointerleave', () => {
        if (!supportsHover()) return;
        if (hoveredId === st.id) hoveredId = null;
        syncState();
      });
      hitG.addEventListener('click', () => {
        selectedId = selectedId === st.id ? null : st.id;
        syncState();
      });
      hitG.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectedId = selectedId === st.id ? null : st.id;
          syncState();
        }
      });

      hitLayer.appendChild(hitG);
    });

    overlay.append(visualLayer, hitLayer);
  }

  function renderReadout(activeStream) {
    const s = STRINGS[currentLang];
    readout.innerHTML = '';

    const flow = document.createElement('div');
    flow.className = 'f7-flow';

    if (!activeStream) {
      const lead = document.createElement('strong');
      lead.textContent = s.overviewLead;
      const sep = document.createElement('span');
      sep.className = 'f7-flow-arrow f7-flow-dot';
      sep.textContent = '·';
      const txt = document.createElement('span');
      txt.textContent = s.overviewText;
      flow.append(lead, sep, txt);
      readout.appendChild(flow);
      return;
    }

    const dot = document.createElement('span');
    dot.className = `ifig-dot ${activeStream.dotClass}`;
    const name = document.createElement('strong');
    name.textContent = currentLang === 'zh' ? activeStream.labelZh : activeStream.labelEn;
    const arr1 = document.createElement('span');
    arr1.className = 'f7-flow-arrow';
    arr1.textContent = '→';
    const sig = document.createElement('span');
    sig.className = 'f7-flow-sig';
    sig.textContent = currentLang === 'zh' ? activeStream.signalsZh : activeStream.signalsEn;
    const arr2 = document.createElement('span');
    arr2.className = 'f7-flow-arrow';
    arr2.textContent = '→';
    const out = document.createElement('strong');
    out.textContent = currentLang === 'zh' ? activeStream.outputZh : activeStream.outputEn;

    flow.append(dot, name, arr1, sig, arr2, out);
    readout.appendChild(flow);
  }

  function syncState() {
    const activeId = hoveredId || selectedId;
    const activeStream = STREAMS.find((st) => st.id === activeId) || null;

    root.classList.toggle('has-focus', Boolean(activeStream));

    if (allChip) {
      allChip.setAttribute('aria-pressed', String(!activeStream));
    }
    STREAMS.forEach((st) => {
      const isAct = activeId === st.id;
      const chip = chipMap.get(st.id);
      if (chip) chip.setAttribute('aria-pressed', String(isAct));

      rowOutlineMap.get(st.id)?.classList.toggle('is-active', isAct);
      outOutlineMap.get(st.id)?.classList.toggle('is-active', isAct);

      const cl = connLineMap.get(st.id);
      const cf = connFlowMap.get(st.id);
      if (cl && cf) {
        if (isAct && !cl.classList.contains('is-active')) {
          cl.classList.remove('is-active');
          void cl.getBoundingClientRect();
        }
        cl.classList.toggle('is-active', isAct);
        cf.classList.toggle('is-active', isAct);
      }

      haloMap.get(st.id)?.classList.toggle('is-active', isAct);
    });

    if (turnArc) {
      turnArc.classList.toggle('is-active', activeId === 'body');
    }

    if (activeStream && maskCutoutRow && maskCutoutBody && maskCutoutConn) {
      const r = activeStream.rowBox;
      maskCutoutRow.setAttribute('x', String(r.x - 6));
      maskCutoutRow.setAttribute('y', String(r.y - 6));
      maskCutoutRow.setAttribute('width', String(r.w + 12));
      maskCutoutRow.setAttribute('height', String(r.h + 12));
      const b = activeStream.maskSpot;
      maskCutoutBody.setAttribute('x', String(b.x));
      maskCutoutBody.setAttribute('y', String(b.y));
      maskCutoutBody.setAttribute('width', String(b.w));
      maskCutoutBody.setAttribute('height', String(b.h));
      maskCutoutBody.setAttribute('rx', String(b.rx));
      maskCutoutConn.setAttribute('d', activeStream.connector);
    }

    renderReadout(activeStream);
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
    selectStream(id) {
      selectedId = STREAMS.some((s) => s.id === id) ? id : null;
      syncState();
    },
    destroy() {
      container.innerHTML = '';
    },
  };
}
