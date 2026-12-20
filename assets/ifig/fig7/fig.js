// Interactive Fig. 7 — Hardware and measurements for sensorized demonstrations
// Pure ES module, zero dependencies. Pixel-aligned overlay on sensorized-demonstrations.webp (2600x1362).

const IMG_W = 2600;
const IMG_H = 1362;

// Exact pixel coordinates measured from sensorized-demonstrations.webp
const STREAMS = [
  {
    id: 'cam',
    cssVar: '--f7-cam',
    labelEn: 'Wearable Cameras',
    labelZh: '可穿戴相机',
    signalsEn: 'RGB / RGB-D video',
    signalsZh: 'RGB / RGB-D 视频',
    outputEn: 'Visual observations',
    outputZh: '视觉观测',
    devicesEn: ['Camera Glasses', 'Camera Headband', 'Chest Cameras', 'Wrist Cameras'],
    devicesZh: ['相机眼镜', '相机头带', '胸前相机', '腕部相机'],
    bodyEn: 'Head / gaze viewpoint',
    bodyZh: '头部 / 视线视角',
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
    labelEn: 'Grippers',
    labelZh: '手持夹爪',
    signalsEn: 'Tool pose · Gripper state',
    signalsZh: '工具位姿 · 夹爪状态',
    outputEn: 'Gripper trajectories',
    outputZh: '夹爪轨迹',
    devicesEn: ['Parallel-jaw', 'Finger-aligned', 'Multi-finger', 'Four-bar'],
    devicesZh: ['平行双指', '手指对齐', '多指夹爪', '四连杆'],
    bodyEn: 'Right wrist & tray edge',
    bodyZh: '右手腕与托盘边缘',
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
    labelEn: 'Hand Interfaces',
    labelZh: '手部接口',
    signalsEn: 'Hand kinematics · Touch · sEMG',
    signalsZh: '手部运动学 · 触觉 · 表面肌电 (sEMG)',
    outputEn: 'Hand pose',
    outputZh: '手部位姿',
    devicesEn: ['Gloves', 'Hand Exoskeleton', 'Fingertip Trackers', 'Wristbands'],
    devicesZh: ['数据手套', '手部外骨骼', '指尖追踪器', '腕带'],
    bodyEn: 'Left gloved hand & wrist',
    bodyZh: '左手手套与腕部',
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
    labelEn: 'Whole-body Sensing',
    labelZh: '全身感知',
    signalsEn: 'Body kinematics · Contact',
    signalsZh: '全身运动学 · 接触信号',
    outputEn: 'Body motion',
    outputZh: '全身运动',
    devicesEn: ['Sparse Trackers', 'IMU Suit', 'Optical MoCap', 'Contact Sensing'],
    devicesZh: ['稀疏追踪器', '惯性动捕服', '光学动捕', '接触感知'],
    bodyEn: 'Ankle tracker & turning stance',
    bodyZh: '踝部追踪与转身步态',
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
    play: 'Cycle turn',
    pause: 'Pause cycle',
    overviewBadge: 'Turning with a tray',
    overviewText: 'Hover or tap any hardware row or body sensor to trace its measurement stream.',
  },
  zh: {
    ariaRoot: '传感器示范硬件与测量信号交互图：围绕“端托盘转身”任务展示可穿戴相机、手持夹爪、手部接口与全身感知四条信号流。',
    all: '全部通道',
    play: '循环演示',
    pause: '暂停循环',
    overviewBadge: '端托盘转身',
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
    autoplay = true,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  let selectedId = null; // user-locked stream or cycle stream
  let hoveredId = null;
  let cycleActive = false;
  let cycleIndex = 0;
  let cycleTimer = null;
  let isVisible = false;
  let userInteracted = false;

  const prefersReduced = () =>
    Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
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

  // --- Controls ---
  const controls = document.createElement('div');
  controls.className = 'f7-controls';

  const pillsWrap = document.createElement('div');
  pillsWrap.className = 'f7-pills';
  pillsWrap.setAttribute('role', 'tablist');

  const playBtn = document.createElement('button');
  playBtn.type = 'button';
  playBtn.className = 'f7-play-btn';
  const playDot = document.createElement('span');
  playDot.className = 'f7-play-dot';
  const playText = document.createElement('span');
  playBtn.append(playDot, playText);

  controls.append(pillsWrap, playBtn);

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

  // --- Footer readout ---
  const footer = document.createElement('div');
  footer.className = 'f7-footer';
  footer.setAttribute('aria-live', 'polite');

  root.append(controls, canvas, footer);

  // Overlay element maps
  const pillMap = new Map();
  let allPill = null;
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
    pillsWrap.innerHTML = '';
    pillMap.clear();
    const s = STRINGS[currentLang];

    allPill = document.createElement('button');
    allPill.type = 'button';
    allPill.className = 'f7-pill';
    allPill.dataset.stream = 'all';
    allPill.textContent = s.all;
    allPill.addEventListener('click', () => {
      stopCycle();
      userInteracted = true;
      selectedId = null;
      hoveredId = null;
      syncState();
    });
    pillsWrap.appendChild(allPill);

    STREAMS.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f7-pill';
      btn.dataset.stream = st.id;
      const dot = document.createElement('span');
      dot.className = 'f7-pill-dot';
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
        stopCycle();
        userInteracted = true;
        selectedId = selectedId === st.id ? null : st.id;
        syncState();
      });

      pillsWrap.appendChild(btn);
      pillMap.set(st.id, btn);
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
    // White = veiled (dimmed), Black = revealed (clear spotlight)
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

    // Warm-paper dimming veil
    const veil = svgEl('rect', {
      class: 'f7-veil',
      x: 0,
      y: 0,
      width: IMG_W,
      height: IMG_H,
      mask: `url(#${uid}-veil-mask)`,
    });
    overlay.appendChild(veil);

    // Turning with a tray floor arc (lit when Whole-body Sensing is active)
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

      // Row crisp frame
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

      // Output measurement preview callout box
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

      // Connector solid animated trace + flowing dash overlay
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

      // Measure path length for smooth draw-in
      requestAnimationFrame(() => {
        try {
          const len = Math.ceil(cl.getTotalLength());
          cl.style.setProperty('--path-len', String(len));
          cl.setAttribute('stroke-dasharray', String(len));
        } catch (_) {
          // ignore if disconnected
        }
      });

      // Body region halo + pulse reticle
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

      // Interactive hit targets: full row + body sensor region
      const hitG = svgEl('g', {
        class: 'f7-hit',
        'data-stream': st.id,
        tabindex: '0',
        role: 'button',
        'aria-label': currentLang === 'zh'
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
        stopCycle();
        userInteracted = true;
        selectedId = selectedId === st.id ? null : st.id;
        syncState();
      });
      hitG.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          stopCycle();
          userInteracted = true;
          selectedId = selectedId === st.id ? null : st.id;
          syncState();
        }
      });

      hitLayer.appendChild(hitG);
    });

    overlay.append(visualLayer, hitLayer);
  }

  function renderFooter(activeStream) {
    const s = STRINGS[currentLang];
    footer.innerHTML = '';

    const main = document.createElement('div');
    main.className = 'f7-readout-main';

    if (!activeStream) {
      const badge = document.createElement('span');
      badge.className = 'f7-badge';
      badge.textContent = s.overviewBadge;
      const txt = document.createElement('span');
      txt.className = 'f7-flow-text';
      txt.textContent = s.overviewText;
      main.append(badge, txt);
      footer.appendChild(main);
      return;
    }

    const color = tokens.streams[activeStream.id];
    const badge = document.createElement('span');
    badge.className = 'f7-badge';
    badge.style.borderColor = color;
    const dot = document.createElement('span');
    dot.className = 'f7-pill-dot';
    dot.style.background = color;
    badge.append(dot, document.createTextNode(currentLang === 'zh' ? activeStream.labelZh : activeStream.labelEn));

    const flow = document.createElement('span');
    flow.className = 'f7-flow-text';
    const sig = document.createElement('span');
    sig.textContent = currentLang === 'zh' ? activeStream.signalsZh : activeStream.signalsEn;
    const arr = document.createElement('span');
    arr.className = 'f7-flow-arrow';
    arr.textContent = '→';
    const out = document.createElement('span');
    out.className = 'f7-flow-out';
    out.textContent = currentLang === 'zh' ? activeStream.outputZh : activeStream.outputEn;
    flow.append(sig, arr, out);

    main.append(badge, flow);

    const devs = document.createElement('div');
    devs.className = 'f7-devices';
    const devList = currentLang === 'zh' ? activeStream.devicesZh : activeStream.devicesEn;
    devList.forEach((d) => {
      const c = document.createElement('span');
      c.className = 'f7-dev-chip';
      c.textContent = d;
      devs.appendChild(c);
    });

    footer.append(main, devs);
  }

  function syncState() {
    const activeId = hoveredId || selectedId;
    const activeStream = STREAMS.find((st) => st.id === activeId) || null;

    root.classList.toggle('has-focus', Boolean(activeStream));

    if (allPill) {
      allPill.classList.toggle('is-active', !activeStream);
      allPill.setAttribute('aria-selected', String(!activeStream));
    }
    STREAMS.forEach((st) => {
      const isAct = activeId === st.id;
      const pill = pillMap.get(st.id);
      if (pill) {
        pill.classList.toggle('is-active', isAct);
        pill.setAttribute('aria-selected', String(isAct));
      }
      rowOutlineMap.get(st.id)?.classList.toggle('is-active', isAct);
      outOutlineMap.get(st.id)?.classList.toggle('is-active', isAct);

      const cl = connLineMap.get(st.id);
      const cf = connFlowMap.get(st.id);
      if (cl && cf) {
        if (isAct && !cl.classList.contains('is-active')) {
          // restart draw animation cleanly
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

    const s = STRINGS[currentLang];
    playBtn.setAttribute('aria-pressed', String(cycleActive));
    playText.textContent = cycleActive ? s.pause : s.play;

    renderFooter(activeStream);
  }

  // --- Visibility-aware "Turning with a tray" cycle ---
  function tickCycle() {
    if (!cycleActive) return;
    selectedId = STREAMS[cycleIndex].id;
    cycleIndex = (cycleIndex + 1) % STREAMS.length;
    syncState();
  }

  function startCycle() {
    if (prefersReduced()) return;
    stopCycle();
    cycleActive = true;
    tickCycle();
    cycleTimer = window.setInterval(() => {
      if (!isVisible || hoveredId) return;
      tickCycle();
    }, 2800);
    syncState();
  }

  function stopCycle() {
    cycleActive = false;
    if (cycleTimer !== null) {
      window.clearInterval(cycleTimer);
      cycleTimer = null;
    }
    syncState();
  }

  playBtn.addEventListener('click', () => {
    userInteracted = true;
    if (cycleActive) {
      stopCycle();
    } else {
      startCycle();
    }
  });

  // Pause cycle while offscreen; start gently once visible if user hasn't interacted
  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible && autoplay && !userInteracted && !prefersReduced() && !cycleActive) {
            startCycle();
          } else if (!isVisible && cycleActive) {
            if (cycleTimer !== null) {
              window.clearInterval(cycleTimer);
              cycleTimer = null;
            }
          } else if (isVisible && cycleActive && cycleTimer === null && !prefersReduced()) {
            cycleTimer = window.setInterval(() => {
              if (!isVisible || hoveredId) return;
              tickCycle();
            }, 2800);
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
    selectStream(id) {
      stopCycle();
      userInteracted = true;
      selectedId = STREAMS.some((s) => s.id === id) ? id : null;
      syncState();
    },
    destroy() {
      stopCycle();
      if (io) io.disconnect();
      container.innerHTML = '';
    },
  };
}
