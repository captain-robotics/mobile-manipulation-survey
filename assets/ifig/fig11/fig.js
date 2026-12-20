// Fig. 11 — Action Encoding (Interactive Exhibit)
// Pure ES module, zero dependencies, EN/ZH, Ora palette tokens via CSS variables.

const STRINGS = {
  en: {
    ariaRoot: 'Interactive figure 11: Action encoding covering temporal reference, base-command lead timing, continuous and discrete chunk encoding, and latent actions.',
    panelATitle: 'Temporal reference',
    panelASub: 'temporal reference of each target',
    play: 'Play',
    pause: 'Pause',
    stepAria: 'Scrub trajectory step',
    absTitle: 'Absolute',
    relTitle: 'Chunk-relative',
    delTitle: 'Delta',
    cmdTiming: 'Command timing',
    baseLead: 'Base lead',
    armLbl: 'Arm',
    baseLbl: 'Base',
    targetGrasp: 'Target grasp time',
    cmdLegend: 'Command',
    respLegend: 'Response (schematic)',
    tauLabel: 'Base lead Δτ',
    tauSync: 'Synchronized at t<sub>g</sub>',
    tauLag: 'Base arrives late',
    tauEarly: 'Base arrives early',
    tauSnap: 'Sync Δτ*',
    panelBTitle: 'Continuous and discrete encoding',
    actionChunk: 'Action chunk',
    replay: 'Replay',
    contTitle: 'Continuous values',
    regTitle: 'Regression',
    regSub: 'one forward pass',
    diffTitle: 'Diffusion',
    diffSub: 'iterative denoising, k = K → 0',
    flowTitle: 'Flow matching',
    flowSub: 'integrate vector field v<sub>&theta;</sub>',
    discTitle: 'Discrete tokens',
    whatQuant: 'WHAT IS QUANTIZED',
    directH: 'Direct',
    directSub: 'action values',
    binning: 'Binning',
    clustering: 'Clustering',
    analyticalH: 'Analytical',
    analyticalSub: 'basis coefficients',
    dct: 'DCT',
    bspline: 'B-spline',
    learnedH: 'Learned',
    learnedSub: 'latent embeddings',
    vqrvq: 'VQ · RVQ',
    fsqlfq: 'FSQ · LFQ',
    tokensLbl: 'Tokens',
    howGrouped: 'HOW TOKENS ARE GROUPED',
    grpHD: 'H × D',
    grpHDCap: 'time × dim grid',
    grpBody: 'Body parts',
    grpBodyCap: 'arm · torso · base',
    grpCoarse: 'Coarse → fine',
    grpCoarseCap: 'intent · residual',
    armTag: 'arm',
    torsoTag: 'torso',
    baseTag: 'base',
    intentTag: 'intent',
    residualTag: 'residual',
    panelCTitle: 'Latent actions',
    whereFrom: 'WHERE THE LATENT COMES FROM',
    obsChange: 'Observation change',
    motionTraj: 'Motion trajectory',
    whatExplain: 'WHAT THE LATENT MUST EXPLAIN',
    futureObs: 'Future observation',
    futureObsSub: 'pixels · visual features',
    sceneMotion: 'Scene motion',
    sceneMotionSub: 'optical flow · 3D geometry',
    robotMotion: 'Robot motion',
    robotMotionSub: 'actions · states · alignment',
    howUsed: 'HOW THE POLICY USES IT',
    useDirect: 'Direct prediction',
    useDirectNote: 'z: pretraining only',
    useDecode: 'Latent decoding',
    useJoint: 'Joint prediction',
    useCond: 'Latent conditioning',
    modeStatus: {
      regression: 'Regression · 1 pass',
      diffusion: 'Diffusion · denoising',
      flow: 'Flow matching · v<sub>&theta;</sub>',
      binning: 'Direct · Binning',
      clustering: 'Direct · Clustering',
      dct: 'Analytical · DCT',
      bspline: 'Analytical · B-spline',
      vq: 'Learned · VQ · RVQ',
      fsq: 'Learned · FSQ · LFQ'
    }
  },
  zh: {
    ariaRoot: '交互式图 11：移动操作的动作编码，包括时序锚定参考、底盘提前量时序、连续与离散动作块编码以及潜在动作。',
    panelATitle: '时序参考',
    panelASub: '各目标点的时间参考方式',
    play: '播放',
    pause: '暂停',
    stepAria: '拖动轨迹时间步',
    absTitle: '绝对目标',
    relTitle: '块内相对',
    delTitle: '单步增量',
    cmdTiming: '指令时序',
    baseLead: '底盘提前量',
    armLbl: '手臂',
    baseLbl: '底盘',
    targetGrasp: '目标抓取时刻',
    cmdLegend: '指令',
    respLegend: '响应（示意）',
    tauLabel: '底盘提前量 Δτ',
    tauSync: '在 t<sub>g</sub> 同步到位',
    tauLag: '底盘响应滞后',
    tauEarly: '底盘提前到位',
    tauSnap: '对齐 Δτ*',
    panelBTitle: '连续与离散编码',
    actionChunk: '动作块',
    replay: '重播',
    contTitle: '连续值预测',
    regTitle: '直接回归',
    regSub: '单次前向推理',
    diffTitle: '扩散生成',
    diffSub: '迭代去噪，k = K → 0',
    flowTitle: '流匹配',
    flowSub: '积分向量场 v<sub>&theta;</sub>',
    discTitle: '离散词元',
    whatQuant: '量化对象',
    directH: '直接量化',
    directSub: '动作数值',
    binning: '分箱',
    clustering: '聚类',
    analyticalH: '解析基',
    analyticalSub: '基函数系数',
    dct: 'DCT',
    bspline: 'B 样条',
    learnedH: '学习码本',
    learnedSub: '潜在嵌入',
    vqrvq: 'VQ · RVQ',
    fsqlfq: 'FSQ · LFQ',
    tokensLbl: '词元',
    howGrouped: '词元分组方式',
    grpHD: 'H × D',
    grpHDCap: '时间 × 维度网格',
    grpBody: '身体部位',
    grpBodyCap: '手臂 · 躯干 · 底盘',
    grpCoarse: '由粗到细',
    grpCoarseCap: '意图 · 残差',
    armTag: '手臂',
    torsoTag: '躯干',
    baseTag: '底盘',
    intentTag: '意图',
    residualTag: '残差',
    panelCTitle: '潜在动作',
    whereFrom: '潜在动作来源',
    obsChange: '观测变化',
    motionTraj: '运动轨迹',
    whatExplain: '潜在动作需解释的对象',
    futureObs: '未来观测',
    futureObsSub: '像素 · 视觉特征',
    sceneMotion: '场景运动',
    sceneMotionSub: '光流 · 三维几何',
    robotMotion: '机器人运动',
    robotMotionSub: '动作 · 状态 · 对齐',
    howUsed: '策略使用方式',
    useDirect: '直接预测',
    useDirectNote: 'z：仅用于预训练',
    useDecode: '潜在解码',
    useJoint: '联合预测',
    useCond: '潜在条件控制',
    modeStatus: {
      regression: '直接回归 · 单次前向',
      diffusion: '扩散生成 · 迭代去噪',
      flow: '流匹配 · 向量场 v<sub>&theta;</sub>',
      binning: '直接量化 · 分箱',
      clustering: '直接量化 · 聚类',
      dct: '解析基 · DCT 系数',
      bspline: '解析基 · B 样条',
      vq: '学习码本 · VQ · RVQ',
      fsq: '学习码本 · FSQ · LFQ'
    }
  }
};

// Schematic positions along 1D axis from origin O (0..1) for p_0, p_1, p_2, p_3
const TRAJ_PTS = [0.24, 0.44, 0.72, 0.90];

// Exemplar tokens copied verbatim from action-encoding.webp
const EXEMPLAR_TOKENS = ['17', '142', '89', '5', '203', '64', '…'];

// Sampled arm and base trajectories for the shared action chunk (H = 16 steps)
const CHUNK_N = 16;
const ARM_REF = Array.from({ length: CHUNK_N }, (_, i) => {
  const u = i / (CHUNK_N - 1);
  return 0.50 - 0.24 * Math.sin(u * Math.PI * 1.65) - 0.08 * Math.cos(u * Math.PI * 2.4);
});
const BASE_REF = Array.from({ length: CHUNK_N }, (_, i) => {
  const u = i / (CHUNK_N - 1);
  return 0.64 - 0.26 * Math.sin(u * Math.PI * 0.92 + 0.12) * 0.85 - 0.10 * u;
});

// Deterministic pseudo-random noise seeds for diffusion & flow matching
const NOISE_ARM = Array.from({ length: CHUNK_N }, (_, i) => Math.sin(i * 4.3 + 1.1) * 0.28 + Math.cos(i * 7.7) * 0.14);
const NOISE_BASE = Array.from({ length: CHUNK_N }, (_, i) => Math.cos(i * 5.1 + 0.4) * 0.24 + Math.sin(i * 8.3) * 0.12);

// Precompute 1D DCT-II coefficients for ARM_REF
function computeDCT(vals) {
  const N = vals.length;
  const out = [];
  for (let k = 0; k < N; k++) {
    let sum = 0;
    for (let n = 0; n < N; n++) {
      sum += vals[n] * Math.cos((Math.PI / N) * (n + 0.5) * k);
    }
    out.push(sum * (k === 0 ? Math.sqrt(1 / N) : Math.sqrt(2 / N)));
  }
  return out;
}

function reconstructDCT(coeffs, keepK) {
  const N = coeffs.length;
  const out = [];
  for (let n = 0; n < N; n++) {
    let sum = 0;
    for (let k = 0; k < Math.min(keepK, N); k++) {
      const w = k === 0 ? Math.sqrt(1 / N) : Math.sqrt(2 / N);
      sum += w * coeffs[k] * Math.cos((Math.PI / N) * (n + 0.5) * k);
    }
    out.push(sum);
  }
  return out;
}

const ARM_DCT = computeDCT(ARM_REF);
const ARM_DCT_RECON = reconstructDCT(ARM_DCT, 6);

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function buildCurvePath(xs, ys) {
  return xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(' ');
}

function buildStepPath(xs, ys) {
  let d = `M${xs[0].toFixed(1)},${ys[0].toFixed(1)}`;
  for (let i = 1; i < xs.length; i++) {
    const midX = ((xs[i - 1] + xs[i]) / 2).toFixed(1);
    d += ` H${midX} V${ys[i].toFixed(1)} H${xs[i].toFixed(1)}`;
  }
  return d;
}

export function mount(container, { lang = 'en' } = {}) {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    stepIdx: 2,             // Active p_i in Panel (a), 0..3
    activeAnchor: 'rel',    // 'abs' | 'rel' | 'del'
    playingSteps: !reducedMotion,
    tauLead: 0.28,          // Base lead Δτ in [0, 0.44]; synced at 0.28
    encMode: 'diffusion',   // 'regression' | 'diffusion' | 'flow' | 'binning' | 'clustering' | 'dct' | 'bspline' | 'vq' | 'fsq'
    groupMode: 'hd',        // 'hd' | 'body' | 'coarse'
    latSrc: 'obs',          // 'obs' | 'traj'
    latExplain: 'robot',    // 'future' | 'scene' | 'robot'
    latUse: 'decode',       // 'direct' | 'decode' | 'joint' | 'cond'
    animPhase: reducedMotion ? 1 : 0, // 0..1 progress for diffusion / flow animation
    visible: false
  };

  const root = document.createElement('div');
  root.className = 'ifig-fig11';
  root.setAttribute('role', 'group');
  container.innerHTML = '';
  container.appendChild(root);

  let stepTimer = null;
  let rafId = null;
  let lastFrame = 0;
  let io = null;

  function stopTimers() {
    if (stepTimer) {
      clearInterval(stepTimer);
      stepTimer = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function startStepLoop() {
    if (stepTimer) clearInterval(stepTimer);
    if (reducedMotion || !state.playingSteps || !state.visible) return;
    stepTimer = setInterval(() => {
      if (!state.visible || !state.playingSteps) return;
      state.stepIdx = (state.stepIdx + 1) % 4;
      updatePanelAAnchors();
    }, 2200);
  }

  function startEncAnim() {
    if (rafId) cancelAnimationFrame(rafId);
    if (reducedMotion || !state.visible) {
      state.animPhase = 1;
      updateChunkPlot();
      return;
    }
    if (state.encMode !== 'diffusion' && state.encMode !== 'flow') {
      state.animPhase = 1;
      updateChunkPlot();
      return;
    }
    lastFrame = performance.now();
    const tick = (now) => {
      if (!state.visible) {
        rafId = null;
        return;
      }
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;
      // Cycle duration ~3.2s with 0.8s hold at clean trajectory
      state.animPhase += dt / 3.4;
      if (state.animPhase > 1.28) state.animPhase = 0;
      updateChunkPlot();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function render() {
    const t = STRINGS[state.lang];
    root.setAttribute('aria-label', t.ariaRoot);
    root.innerHTML = '';

    // ==================== PANEL (a) ====================
    const panelA = document.createElement('section');
    panelA.className = 'f11-panel f11-panel-a';

    const headA = document.createElement('div');
    headA.className = 'f11-panel-head';
    headA.innerHTML = `
      <h3 class="f11-title"><span class="f11-tag">(a)</span><span>${t.panelATitle}</span></h3>
      <span class="f11-subtitle">${t.panelASub}</span>
    `;
    panelA.appendChild(headA);

    const aGrid = document.createElement('div');
    aGrid.className = 'f11-a-grid';

    // Left: Scrubber + shared trajectory rail + 3 anchoring cards
    const aLeft = document.createElement('div');
    aLeft.className = 'f11-a-left';

    const scrubBar = document.createElement('div');
    scrubBar.className = 'f11-scrub-bar';

    const scrubLeft = document.createElement('div');
    scrubLeft.className = 'f11-scrub-left';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = `f11-play-btn${state.playingSteps ? ' is-playing' : ''}`;
    playBtn.textContent = state.playingSteps ? `❚❚ ${t.pause}` : `▶ ${t.play}`;
    playBtn.addEventListener('click', () => {
      state.playingSteps = !state.playingSteps;
      playBtn.classList.toggle('is-playing', state.playingSteps);
      playBtn.textContent = state.playingSteps ? `❚❚ ${t.pause}` : `▶ ${t.play}`;
      if (state.playingSteps) startStepLoop();
      else if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
    });
    scrubLeft.appendChild(playBtn);

    const stepPills = document.createElement('div');
    stepPills.className = 'f11-step-pills';
    for (let i = 0; i < 4; i++) {
      const sp = document.createElement('button');
      sp.type = 'button';
      sp.className = `f11-step-pill${state.stepIdx === i ? ' is-active' : ''}`;
      sp.dataset.step = String(i);
      sp.innerHTML = `p<sub>${i}</sub>`;
      sp.addEventListener('click', () => {
        state.playingSteps = false;
        playBtn.classList.remove('is-playing');
        playBtn.textContent = `▶ ${t.play}`;
        if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
        state.stepIdx = i;
        updatePanelAAnchors();
      });
      stepPills.appendChild(sp);
    }
    scrubLeft.appendChild(stepPills);
    scrubBar.appendChild(scrubLeft);

    const sliderWrap = document.createElement('div');
    sliderWrap.className = 'f11-scrub-slider-wrap';
    const stepRange = document.createElement('input');
    stepRange.type = 'range';
    stepRange.min = '0';
    stepRange.max = '3';
    stepRange.step = '1';
    stepRange.value = String(state.stepIdx);
    stepRange.className = 'f11-range f11-step-range';
    stepRange.setAttribute('aria-label', t.stepAria);
    stepRange.addEventListener('input', () => {
      state.playingSteps = false;
      playBtn.classList.remove('is-playing');
      playBtn.textContent = `▶ ${t.play}`;
      if (stepTimer) { clearInterval(stepTimer); stepTimer = null; }
      state.stepIdx = Number(stepRange.value);
      updatePanelAAnchors();
    });
    sliderWrap.appendChild(stepRange);
    scrubBar.appendChild(sliderWrap);
    aLeft.appendChild(scrubBar);

    // Shared schematic rail
    const railSvg = svgEl('svg', {
      class: 'f11-rail-svg',
      viewBox: '0 0 460 52',
      'aria-hidden': 'true'
    });
    aLeft.appendChild(railSvg);

    // Three anchoring convention cards
    const cardsWrap = document.createElement('div');
    cardsWrap.className = 'f11-anchor-cards';

    const anchorDefs = [
      { id: 'abs', title: t.absTitle, formula: 'a<sub>i</sub> = p<sub>i</sub>' },
      { id: 'rel', title: t.relTitle, formula: 'a<sub>i</sub> = p<sub>i</sub> &minus; p<sub>0</sub>' },
      { id: 'del', title: t.delTitle, formula: 'a<sub>i</sub> = p<sub>i</sub> &minus; p<sub>i&minus;1</sub>' }
    ];

    anchorDefs.forEach((ad) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `f11-anchor-card${state.activeAnchor === ad.id ? ' is-selected' : ''}`;
      card.dataset.anchor = ad.id;
      card.innerHTML = `
        <div class="f11-anchor-name">${ad.title}</div>
        <svg class="f11-anchor-svg" viewBox="0 0 180 62" aria-hidden="true"></svg>
        <div class="f11-anchor-eq">
          <span>${ad.formula}</span>
          <span class="f11-anchor-live"></span>
        </div>
      `;
      card.addEventListener('click', () => {
        state.activeAnchor = ad.id;
        updatePanelAAnchors();
      });
      cardsWrap.appendChild(card);
    });
    aLeft.appendChild(cardsWrap);
    aGrid.appendChild(aLeft);

    // Right: Command Timing with interactive Δτ slider
    const aRight = document.createElement('div');
    aRight.className = 'f11-a-right';

    const timingHead = document.createElement('div');
    timingHead.className = 'f11-timing-head';
    timingHead.innerHTML = `
      <span class="f11-timing-title">${t.cmdTiming}</span>
      <span class="f11-timing-formula">${t.baseLead} &nbsp;&Delta;&tau; = t<sub>arm</sub><sup>cmd</sup> &minus; t<sub>base</sub><sup>cmd</sup> &gt; 0</span>
    `;
    aRight.appendChild(timingHead);

    const timingSvg = svgEl('svg', {
      class: 'f11-timing-svg',
      viewBox: '0 0 380 156',
      role: 'img',
      'aria-label': t.cmdTiming
    });
    aRight.appendChild(timingSvg);

    const tauCtrl = document.createElement('div');
    tauCtrl.className = 'f11-tau-ctrl';
    tauCtrl.innerHTML = `<label class="f11-tau-lbl" for="f11-tau-input">${t.tauLabel}</label>`;
    const tauInput = document.createElement('input');
    tauInput.id = 'f11-tau-input';
    tauInput.type = 'range';
    tauInput.min = '0';
    tauInput.max = '0.42';
    tauInput.step = '0.01';
    tauInput.value = String(state.tauLead);
    tauInput.className = 'f11-tau-slider';
    tauInput.addEventListener('input', () => {
      state.tauLead = Number(tauInput.value);
      updateTimingPlot();
    });
    tauCtrl.appendChild(tauInput);

    const tauStatus = document.createElement('span');
    tauStatus.className = 'f11-tau-status';
    tauCtrl.appendChild(tauStatus);
    aRight.appendChild(tauCtrl);

    const tLegend = document.createElement('div');
    tLegend.className = 'f11-timing-legend';
    tLegend.innerHTML = `
      <div class="f11-leg-pair">
        <span class="f11-leg-item">
          <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true"><path d="M1 10 H6 V2 H19" fill="none" stroke="var(--highlight)" stroke-width="1.8"/></svg>
          <span>${t.cmdLegend}</span>
        </span>
        <span class="f11-leg-item">
          <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden="true"><path d="M1 10 C8 10 11 2 19 2" fill="none" stroke="var(--planning)" stroke-width="2"/></svg>
          <span>${t.respLegend}</span>
        </span>
      </div>
    `;
    const snapBtn = document.createElement('button');
    snapBtn.type = 'button';
    snapBtn.className = 'f11-snap-btn';
    snapBtn.textContent = t.tauSnap;
    snapBtn.addEventListener('click', () => {
      state.tauLead = 0.28;
      tauInput.value = '0.28';
      updateTimingPlot();
    });
    tLegend.appendChild(snapBtn);
    aRight.appendChild(tLegend);

    aGrid.appendChild(aRight);
    panelA.appendChild(aGrid);
    root.appendChild(panelA);

    // ==================== BOTTOM ROW: (b) + (c) ====================
    const bcGrid = document.createElement('div');
    bcGrid.className = 'f11-bc-grid';

    // -------------------- PANEL (b) --------------------
    const panelB = document.createElement('section');
    panelB.className = 'f11-panel f11-panel-b';

    const headB = document.createElement('div');
    headB.className = 'f11-panel-head';
    headB.innerHTML = `<h3 class="f11-title"><span class="f11-tag">(b)</span><span>${t.panelBTitle}</span></h3>`;
    panelB.appendChild(headB);

    // Shared Action Chunk Live Plot
    const chunkStage = document.createElement('div');
    chunkStage.className = 'f11-chunk-stage';

    const chunkTop = document.createElement('div');
    chunkTop.className = 'f11-chunk-top';
    chunkTop.innerHTML = `
      <div class="f11-chunk-title">
        <span>${t.actionChunk}</span>
        <span class="f11-chunk-math">a<sub>t:t+H</sub> &isin; &Ropf;<sup>H&times;D</sup></span>
      </div>
      <div class="f11-chunk-mode-badge">
        <span class="f11-mode-pill"></span>
        <span class="f11-k-readout"></span>
      </div>
    `;
    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'f11-replay-btn';
    replayBtn.textContent = `↻ ${t.replay}`;
    replayBtn.addEventListener('click', () => {
      state.animPhase = 0;
      startEncAnim();
    });
    chunkTop.querySelector('.f11-chunk-mode-badge').appendChild(replayBtn);
    chunkStage.appendChild(chunkTop);

    const chunkSvg = svgEl('svg', {
      class: 'f11-chunk-svg',
      viewBox: '0 0 600 84',
      role: 'img',
      'aria-label': t.actionChunk
    });
    chunkStage.appendChild(chunkSvg);
    panelB.appendChild(chunkStage);

    // Two branches: Continuous values | Discrete tokens
    const bCols = document.createElement('div');
    bCols.className = 'f11-b-cols';

    // Branch 1: Continuous values
    const brCont = document.createElement('div');
    brCont.className = 'f11-branch f11-branch--cont';
    brCont.innerHTML = `<div class="f11-branch-head">${t.contTitle}</div>`;

    const contCards = [
      { id: 'regression', name: t.regTitle, sub: t.regSub },
      { id: 'diffusion', name: t.diffTitle, sub: t.diffSub },
      { id: 'flow', name: t.flowTitle, sub: t.flowSub }
    ];
    contCards.forEach((cc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `f11-method-card${state.encMode === cc.id ? ' is-active' : ''}`;
      btn.dataset.enc = cc.id;
      btn.innerHTML = `
        <div class="f11-method-name">${cc.name}</div>
        ${buildContGlyph(cc.id)}
        <div class="f11-method-sub">${cc.sub}</div>
      `;
      btn.addEventListener('click', () => {
        state.encMode = cc.id;
        state.animPhase = reducedMotion ? 1 : 0;
        syncEncSelection();
        startEncAnim();
      });
      brCont.appendChild(btn);
    });
    bCols.appendChild(brCont);

    // Branch 2: Discrete tokens
    const brDisc = document.createElement('div');
    brDisc.className = 'f11-branch f11-branch--disc';
    brDisc.innerHTML = `
      <div class="f11-branch-head">${t.discTitle}</div>
      <div class="f11-sec-kicker">${t.whatQuant}</div>
    `;

    const qCols = document.createElement('div');
    qCols.className = 'f11-quant-cols';

    const quantGroups = [
      {
        h: t.directH,
        sub: t.directSub,
        items: [
          { id: 'binning', label: t.binning },
          { id: 'clustering', label: t.clustering }
        ]
      },
      {
        h: t.analyticalH,
        sub: t.analyticalSub,
        items: [
          { id: 'dct', label: t.dct },
          { id: 'bspline', label: t.bspline }
        ]
      },
      {
        h: t.learnedH,
        sub: t.learnedSub,
        items: [
          { id: 'vq', label: t.vqrvq },
          { id: 'fsq', label: t.fsqlfq }
        ]
      }
    ];

    quantGroups.forEach((qg) => {
      const col = document.createElement('div');
      col.className = 'f11-quant-col';
      col.innerHTML = `<div class="f11-quant-h">${qg.h}</div><div class="f11-quant-sub">${qg.sub}</div>`;
      qg.items.forEach((it) => {
        const qb = document.createElement('button');
        qb.type = 'button';
        qb.className = `f11-q-btn${state.encMode === it.id ? ' is-active' : ''}`;
        qb.dataset.enc = it.id;
        qb.innerHTML = `${buildQuantGlyph(it.id)}<span>${it.label}</span>`;
        qb.addEventListener('click', () => {
          state.encMode = it.id;
          state.animPhase = 1;
          syncEncSelection();
          startEncAnim();
        });
        col.appendChild(qb);
      });
      qCols.appendChild(col);
    });
    brDisc.appendChild(qCols);

    // Tokens c_{1:M} strip
    const tokBar = document.createElement('div');
    tokBar.className = 'f11-token-bar';
    tokBar.innerHTML = `
      <span class="f11-token-lbl">${t.tokensLbl} c<sub>1:M</sub></span>
      <div class="f11-tokens">
        ${EXEMPLAR_TOKENS.map((v, i) => `<span class="f11-tok" data-idx="${i}">${v}</span>`).join('')}
      </div>
    `;
    brDisc.appendChild(tokBar);

    const gKicker = document.createElement('div');
    gKicker.className = 'f11-sec-kicker';
    gKicker.textContent = t.howGrouped;
    brDisc.appendChild(gKicker);

    const gCols = document.createElement('div');
    gCols.className = 'f11-group-cols';
    const grpDefs = [
      { id: 'hd', title: t.grpHD, cap: t.grpHDCap },
      { id: 'body', title: t.grpBody, cap: t.grpBodyCap },
      { id: 'coarse', title: t.grpCoarse, cap: t.grpCoarseCap }
    ];
    grpDefs.forEach((gd) => {
      const gb = document.createElement('button');
      gb.type = 'button';
      gb.className = `f11-group-btn${state.groupMode === gd.id ? ' is-active' : ''}`;
      gb.dataset.grp = gd.id;
      gb.innerHTML = `
        <span class="f11-group-title">${gd.title}</span>
        ${buildGroupGlyph(gd.id, t)}
      `;
      gb.addEventListener('click', () => {
        state.groupMode = gd.id;
        syncTokenGrouping();
      });
      gCols.appendChild(gb);
    });
    brDisc.appendChild(gCols);

    bCols.appendChild(brDisc);
    panelB.appendChild(bCols);
    bcGrid.appendChild(panelB);

    // -------------------- PANEL (c): Latent actions --------------------
    const panelC = document.createElement('section');
    panelC.className = 'f11-panel f11-panel-c';

    const headC = document.createElement('div');
    headC.className = 'f11-panel-head';
    headC.innerHTML = `<h3 class="f11-title"><span class="f11-tag">(c)</span><span>${t.panelCTitle}</span></h3>`;
    panelC.appendChild(headC);

    // 1. WHERE THE LATENT COMES FROM
    const sec1 = document.createElement('div');
    sec1.innerHTML = `<div class="f11-lat-kicker">${t.whereFrom}</div>`;
    const box1 = document.createElement('div');
    box1.className = 'f11-lat-box';
    box1.innerHTML = `
      <div class="f11-lat-src-grid">
        <div class="f11-lat-rows">
          <button type="button" class="f11-lat-item${state.latSrc === 'obs' ? ' is-active' : ''}" data-lsrc="obs">
            <div>
              <div class="f11-lat-name">${t.obsChange}</div>
              <div class="f11-lat-sub">o<sub>t</sub>, o<sub>t+k</sub></div>
            </div>
            <span class="f11-lat-badge">IDM</span>
          </button>
          <button type="button" class="f11-lat-item${state.latSrc === 'traj' ? ' is-active' : ''}" data-lsrc="traj">
            <div>
              <div class="f11-lat-name">${t.motionTraj}</div>
              <div class="f11-lat-sub">m<sub>t:t+H</sub></div>
            </div>
            <span class="f11-lat-badge">Enc</span>
          </button>
        </div>
        <svg class="f11-lat-conn" viewBox="0 0 22 76" aria-hidden="true">
          <path d="M1 19 H11 V38 H20" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <path d="M1 57 H11 V38 H20" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <polygon points="17,35 22,38 17,41" fill="var(--acting)"/>
        </svg>
        <div class="f11-zt-hub f11-zt-src" aria-label="Latent z_t">z<sub>t</sub></div>
      </div>
    `;
    box1.querySelectorAll('[data-lsrc]').forEach((b) => {
      b.addEventListener('click', () => {
        state.latSrc = b.dataset.lsrc;
        syncLatentPanel();
      });
    });
    sec1.appendChild(box1);
    panelC.appendChild(sec1);

    // 2. WHAT THE LATENT MUST EXPLAIN
    const sec2 = document.createElement('div');
    sec2.innerHTML = `<div class="f11-lat-kicker">${t.whatExplain}</div>`;
    const box2 = document.createElement('div');
    box2.className = 'f11-lat-box';
    box2.innerHTML = `
      <div class="f11-explain-grid">
        <div class="f11-zt-hub f11-zt-exp" aria-hidden="true">z<sub>t</sub></div>
        <svg class="f11-lat-conn" viewBox="0 0 22 108" style="height:108px" aria-hidden="true">
          <path d="M1 54 H10 V18 H20" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <path d="M1 54 H20" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <path d="M1 54 H10 V90 H20" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <polygon points="17,15.5 22,18 17,20.5" fill="var(--acting)"/>
          <polygon points="17,51.5 22,54 17,56.5" fill="var(--acting)"/>
          <polygon points="17,87.5 22,90 17,92.5" fill="var(--acting)"/>
        </svg>
        <div class="f11-lat-rows">
          <button type="button" class="f11-lat-item${state.latExplain === 'future' ? ' is-active' : ''}" data-lexp="future">
            <div>
              <div class="f11-lat-name">${t.futureObs}</div>
              <div class="f11-lat-sub">${t.futureObsSub}</div>
            </div>
          </button>
          <button type="button" class="f11-lat-item${state.latExplain === 'scene' ? ' is-active' : ''}" data-lexp="scene">
            <div>
              <div class="f11-lat-name">${t.sceneMotion}</div>
              <div class="f11-lat-sub">${t.sceneMotionSub}</div>
            </div>
          </button>
          <button type="button" class="f11-lat-item${state.latExplain === 'robot' ? ' is-active' : ''}" data-lexp="robot">
            <div>
              <div class="f11-lat-name">${t.robotMotion}</div>
              <div class="f11-lat-sub">${t.robotMotionSub}</div>
            </div>
          </button>
        </div>
      </div>
    `;
    box2.querySelectorAll('[data-lexp]').forEach((b) => {
      b.addEventListener('click', () => {
        state.latExplain = b.dataset.lexp;
        syncLatentPanel();
      });
    });
    sec2.appendChild(box2);
    panelC.appendChild(sec2);

    // 3. HOW THE POLICY USES IT
    const sec3 = document.createElement('div');
    sec3.innerHTML = `<div class="f11-lat-kicker">${t.howUsed}</div>`;
    const useGrid = document.createElement('div');
    useGrid.className = 'f11-use-grid';
    const uses = [
      { id: 'direct', title: t.useDirect, eq: 'o &rarr; a', note: t.useDirectNote },
      { id: 'decode', title: t.useDecode, eq: 'o &rarr; z &rarr; a', note: '' },
      { id: 'joint', title: t.useJoint, eq: 'o &rarr; (z, a)', note: '' },
      { id: 'cond', title: t.useCond, eq: '(o, z) &rarr; a', note: '' }
    ];
    uses.forEach((u) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `f11-use-card${state.latUse === u.id ? ' is-active' : ''}`;
      card.dataset.luse = u.id;
      card.innerHTML = `
        <div class="f11-use-title">${u.title}</div>
        <div class="f11-use-eq">${u.eq}</div>
        ${u.note ? `<div class="f11-use-note">${u.note}</div>` : ''}
      `;
      card.addEventListener('click', () => {
        state.latUse = u.id;
        syncLatentPanel();
      });
      useGrid.appendChild(card);
    });
    sec3.appendChild(useGrid);
    panelC.appendChild(sec3);

    bcGrid.appendChild(panelC);
    root.appendChild(bcGrid);

    updatePanelAAnchors();
    updateTimingPlot();
    syncEncSelection();
    syncTokenGrouping();
    syncLatentPanel();
    updateChunkPlot();
  }

  function buildContGlyph(id) {
    if (id === 'regression') {
      return `<svg class="f11-method-svg" viewBox="0 0 180 36" aria-hidden="true">
        <rect x="6" y="7" width="26" height="22" rx="4" fill="var(--panel)" stroke="var(--planning)" stroke-width="1.3"/>
        <text x="19" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink)">o<tspan baseline-shift="sub" font-size="72%">t</tspan></text>
        <path d="M35 18 H53" stroke="var(--planning)" stroke-width="1.5" marker-end="none"/>
        <polygon points="53,15 58,18 53,21" fill="var(--planning)"/>
        <rect x="60" y="7" width="32" height="22" rx="4" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.4"/>
        <text x="76" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--planning)">π<tspan baseline-shift="sub" font-size="72%">θ</tspan></text>
        <path d="M95 18 H111" stroke="var(--planning)" stroke-width="1.5"/>
        <polygon points="111,15 116,18 111,21" fill="var(--planning)"/>
        <rect x="119" y="10" width="12" height="16" rx="2.5" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="134" y="10" width="12" height="16" rx="2.5" fill="var(--pastel-planning)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="149" y="10" width="12" height="16" rx="2.5" fill="color-mix(in srgb, var(--planning) 55%, var(--box))" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="164" y="10" width="12" height="16" rx="2.5" fill="var(--planning)" stroke="var(--planning)" stroke-width="1.2"/>
      </svg>`;
    }
    if (id === 'diffusion') {
      return `<svg class="f11-method-svg" viewBox="0 0 180 36" aria-hidden="true">
        <rect x="4" y="8" width="38" height="20" rx="3.5" fill="var(--panel)" stroke="var(--stroke)" stroke-width="1.1"/>
        <path d="M8 18 L12 12 L16 24 L20 13 L24 23 L28 11 L32 24 L36 16 L39 19" fill="none" stroke="var(--planning)" stroke-width="1.3"/>
        <path d="M44 18 H56" stroke="var(--planning)" stroke-width="1.4"/>
        <polygon points="56,15 61,18 56,21" fill="var(--planning)"/>
        <rect x="63" y="9" width="32" height="20" rx="4" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.4"/>
        <text x="79" y="22" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--planning)">ε<tspan baseline-shift="sub" font-size="72%">θ</tspan></text>
        <path d="M88 9 C88 2 70 2 70 8" fill="none" stroke="var(--planning)" stroke-width="1.2"/>
        <text x="98" y="9" font-family="var(--font-mono)" font-size="8.5" fill="var(--planning)">×K</text>
        <path d="M97 18 H111" stroke="var(--planning)" stroke-width="1.4"/>
        <polygon points="111,15 116,18 111,21" fill="var(--planning)"/>
        <rect x="119" y="10" width="12" height="16" rx="2.5" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="134" y="10" width="12" height="16" rx="2.5" fill="var(--pastel-planning)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="149" y="10" width="12" height="16" rx="2.5" fill="color-mix(in srgb, var(--planning) 55%, var(--box))" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="164" y="10" width="12" height="16" rx="2.5" fill="var(--planning)" stroke="var(--planning)" stroke-width="1.2"/>
      </svg>`;
    }
    return `<svg class="f11-method-svg" viewBox="0 0 180 36" aria-hidden="true">
      <circle cx="14" cy="11" r="2.1" fill="var(--planning)"/>
      <circle cx="23" cy="16" r="1.8" fill="var(--planning)" opacity="0.7"/>
      <circle cx="12" cy="24" r="2" fill="var(--planning)" opacity="0.8"/>
      <circle cx="26" cy="26" r="1.6" fill="var(--planning)"/>
      <circle cx="19" cy="20" r="1.5" fill="var(--planning)" opacity="0.6"/>
      <path d="M36 10 C64 13 84 14 111 14 M36 18 C64 18 86 18 111 18 M36 26 C64 23 84 22 111 22" fill="none" stroke="var(--planning)" stroke-width="1.3"/>
      <polygon points="111,15 116,18 111,21" fill="var(--planning)"/>
      <rect x="119" y="10" width="12" height="16" rx="2.5" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.2"/>
      <rect x="134" y="10" width="12" height="16" rx="2.5" fill="var(--pastel-planning)" stroke="var(--planning)" stroke-width="1.2"/>
      <rect x="149" y="10" width="12" height="16" rx="2.5" fill="color-mix(in srgb, var(--planning) 55%, var(--box))" stroke="var(--planning)" stroke-width="1.2"/>
      <rect x="164" y="10" width="12" height="16" rx="2.5" fill="var(--planning)" stroke="var(--planning)" stroke-width="1.2"/>
    </svg>`;
  }

  function buildQuantGlyph(id) {
    if (id === 'binning') {
      return `<svg class="f11-q-glyph" viewBox="0 0 58 22" aria-hidden="true">
        <rect x="3" y="9" width="7" height="10" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="12" y="9" width="7" height="10" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="21" y="9" width="7" height="10" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="30" y="9" width="7" height="10" rx="1.5" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="39" y="9" width="7" height="10" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="48" y="9" width="7" height="10" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <circle cx="33.5" cy="4" r="2.2" fill="var(--ink)"/>
        <line x1="33.5" y1="6" x2="33.5" y2="9" stroke="var(--ink)" stroke-width="1.2"/>
      </svg>`;
    }
    if (id === 'clustering') {
      return `<svg class="f11-q-glyph" viewBox="0 0 58 22" aria-hidden="true">
        <circle cx="11" cy="11" r="7.5" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.7"/>
        <circle cx="29" cy="11" r="7.5" fill="color-mix(in srgb, var(--accent) 16%, transparent)" stroke="var(--accent)" stroke-width="1.3"/>
        <circle cx="47" cy="11" r="7.5" fill="none" stroke="var(--accent)" stroke-width="1" opacity="0.7"/>
        <circle cx="29" cy="11" r="2.2" fill="var(--accent)"/>
        <circle cx="11" cy="10" r="1.4" fill="var(--accent)" opacity="0.7"/>
        <circle cx="47" cy="12" r="1.4" fill="var(--accent)" opacity="0.7"/>
      </svg>`;
    }
    if (id === 'dct') {
      return `<svg class="f11-q-glyph" viewBox="0 0 58 22" aria-hidden="true">
        <line x1="4" y1="19" x2="54" y2="19" stroke="var(--accent)" stroke-width="1"/>
        <rect x="7" y="4" width="6" height="15" rx="1" fill="var(--accent)"/>
        <rect x="16" y="8" width="6" height="11" rx="1" fill="var(--accent)" opacity="0.82"/>
        <rect x="25" y="12" width="6" height="7" rx="1" fill="var(--accent)" opacity="0.65"/>
        <rect x="34" y="15" width="6" height="4" rx="1" fill="var(--accent)" opacity="0.48"/>
        <rect x="43" y="17" width="6" height="2" rx="1" fill="var(--accent)" opacity="0.32"/>
      </svg>`;
    }
    if (id === 'bspline') {
      return `<svg class="f11-q-glyph" viewBox="0 0 58 22" aria-hidden="true">
        <path d="M6 16 L19 6 L39 17 L52 7" fill="none" stroke="var(--faint)" stroke-width="1" stroke-dasharray="2 2"/>
        <path d="M6 16 C18 7 36 16 52 7" fill="none" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="4.5" y="14.5" width="3" height="3" fill="var(--ink)"/>
        <rect x="17.5" y="4.5" width="3" height="3" fill="var(--ink)"/>
        <rect x="37.5" y="15.5" width="3" height="3" fill="var(--ink)"/>
        <rect x="50.5" y="5.5" width="3" height="3" fill="var(--ink)"/>
      </svg>`;
    }
    if (id === 'vq') {
      return `<svg class="f11-q-glyph" viewBox="0 0 58 22" aria-hidden="true">
        <circle cx="6" cy="11" r="2.2" fill="var(--ink)"/>
        <path d="M10 11 H17" stroke="var(--accent)" stroke-width="1.2"/>
        <rect x="20" y="4" width="6" height="14" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="28" y="4" width="6" height="14" rx="1.5" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="36" y="4" width="6" height="14" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
        <rect x="44" y="4" width="6" height="14" rx="1.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1.1"/>
      </svg>`;
    }
    return `<svg class="f11-q-glyph" viewBox="0 0 58 22" aria-hidden="true">
      ${[10, 22, 34, 46].map((x) => [5, 11, 17].map((y) =>
        `<circle cx="${x}" cy="${y}" r="1.6" fill="color-mix(in srgb, var(--accent) 45%, var(--box))"/>`
      ).join('')).join('')}
      <circle cx="29" cy="9" r="2" fill="var(--ink)"/>
      <line x1="29" y1="9" x2="34" y2="11" stroke="var(--accent)" stroke-width="1.4"/>
      <circle cx="34" cy="11" r="2.6" fill="var(--accent)"/>
    </svg>`;
  }

  function buildGroupGlyph(id, t) {
    if (id === 'hd') {
      const cells = [];
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 5; c++) {
          const hi = (r === 0 || r === 1) && (c === 1 || c === 2);
          cells.push(`<rect x="${8 + c * 16}" y="${4 + r * 10}" width="13" height="8" rx="1.5" fill="${hi ? 'var(--accent)' : 'var(--box)'}" stroke="var(--accent)" stroke-width="1"/>`);
        }
      }
      return `<svg class="f11-group-svg" viewBox="0 0 94 36" aria-hidden="true">${cells.join('')}</svg>`;
    }
    if (id === 'body') {
      return `<svg class="f11-group-svg" viewBox="0 0 96 36" aria-hidden="true">
        <rect x="4" y="5" width="12" height="14" rx="2" fill="var(--planning)"/>
        <rect x="18" y="5" width="12" height="14" rx="2" fill="var(--planning)"/>
        <rect x="35" y="5" width="12" height="14" rx="2" fill="color-mix(in srgb, var(--highlight) 55%, var(--box))" stroke="var(--highlight)" stroke-width="1"/>
        <rect x="49" y="5" width="12" height="14" rx="2" fill="color-mix(in srgb, var(--highlight) 55%, var(--box))" stroke="var(--highlight)" stroke-width="1"/>
        <rect x="66" y="5" width="12" height="14" rx="2" fill="var(--box)" stroke="var(--controlling)" stroke-width="1.2"/>
        <rect x="80" y="5" width="12" height="14" rx="2" fill="var(--box)" stroke="var(--controlling)" stroke-width="1.2"/>
        <text x="17" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.armTag}</text>
        <text x="48" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.torsoTag}</text>
        <text x="79" y="30" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.baseTag}</text>
      </svg>`;
    }
    return `<svg class="f11-group-svg" viewBox="0 0 96 36" aria-hidden="true">
      <rect x="6" y="5" width="24" height="15" rx="2.5" fill="var(--accent)"/>
      <text x="18" y="15.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--box)">q₀</text>
      <rect x="36" y="5" width="24" height="15" rx="2.5" fill="color-mix(in srgb, var(--accent) 32%, var(--box))" stroke="var(--accent)" stroke-width="1"/>
      <text x="48" y="15.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent-text)">q₁</text>
      <rect x="66" y="5" width="24" height="15" rx="2.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1"/>
      <text x="78" y="15.5" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent-text)">q₂</text>
      <text x="18" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.intentTag}</text>
      <text x="63" y="31" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.residualTag}</text>
    </svg>`;
  }

  function updatePanelAAnchors() {
    const i = state.stepIdx;

    // Update step pills and range slider
    root.querySelectorAll('.f11-step-pill').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.step) === i);
    });
    const rng = root.querySelector('.f11-step-range');
    if (rng) rng.value = String(i);

    // Update shared 1D schematic rail
    const rail = root.querySelector('.f11-rail-svg');
    if (rail) {
      const xO = 36;
      const xSpan = 394;
      const xs = TRAJ_PTS.map((v) => xO + v * xSpan);
      const xTarget = xs[i];
      let xStart = xO;
      if (state.activeAnchor === 'rel') xStart = xs[0];
      else if (state.activeAnchor === 'del') xStart = i > 0 ? xs[i - 1] : xO;

      rail.innerHTML = '';
      // Baseline axis
      rail.appendChild(svgEl('line', { class: 'f11-rail-axis', x1: xO, y1: 28, x2: 444, y2: 28 }));
      // Origin O tick
      rail.appendChild(svgEl('line', { class: 'f11-rail-axis', x1: xO, y1: 20, x2: xO, y2: 36 }));
      const oTxt = svgEl('text', { class: 'f11-rail-lbl', x: xO, y: 14, 'text-anchor': 'middle' });
      oTxt.textContent = 'O';
      rail.appendChild(oTxt);

      // Active vector span
      if (Math.abs(xTarget - xStart) > 2) {
        rail.appendChild(svgEl('line', {
          class: 'f11-rail-span',
          x1: xStart,
          y1: 28,
          x2: xTarget - 4,
          y2: 28
        }));
        rail.appendChild(svgEl('polygon', {
          points: `${xTarget - 6},24 ${xTarget - 1},28 ${xTarget - 6},32`,
          fill: 'var(--accent)'
        }));
      }

      // Points p0..p3
      xs.forEach((px, idx) => {
        const isAnchor = (state.activeAnchor === 'rel' && idx === 0) ||
                         (state.activeAnchor === 'del' && idx === Math.max(0, i - 1) && i > 0);
        const isActive = idx === i;
        const c = svgEl('circle', {
          class: `f11-rail-pt${isAnchor ? ' is-anchor' : ''}${isActive ? ' is-active' : ''}`,
          cx: px,
          cy: 28,
          r: isActive ? 5.5 : 4.2
        });
        c.addEventListener('click', () => {
          state.stepIdx = idx;
          updatePanelAAnchors();
        });
        rail.appendChild(c);

        const lbl = svgEl('text', {
          class: `f11-rail-lbl${isActive ? ' is-active' : ''}`,
          x: px,
          y: 46,
          'text-anchor': 'middle'
        });
        lbl.textContent = `p${idx}`;
        rail.appendChild(lbl);
      });
    }

    // Update the 3 convention cards
    const slotXs = [36, 72, 108, 144];
    root.querySelectorAll('.f11-anchor-card').forEach((card) => {
      const id = card.dataset.anchor;
      card.classList.toggle('is-selected', state.activeAnchor === id);
      const svg = card.querySelector('.f11-anchor-svg');
      const live = card.querySelector('.f11-anchor-live');
      if (!svg) return;
      svg.innerHTML = '';

      // Outer container track for p0..p3
      svg.appendChild(svgEl('rect', {
        x: 16, y: 17, width: 148, height: 22, rx: 5,
        fill: 'var(--panel)', stroke: 'var(--stroke)', 'stroke-width': 1
      }));

      slotXs.forEach((cx, idx) => {
        const isAnchor = (id === 'rel' && idx === 0) || (id === 'del' && idx === i - 1);
        const isActive = idx === i;
        const box = svgEl('rect', {
          class: `f11-slot-box${isAnchor ? ' is-anchor' : ''}${isActive ? ' is-active' : ''}`,
          x: cx - 14, y: 21, width: 28, height: 14, rx: 3
        });
        svg.appendChild(box);

        const lbl = svgEl('text', {
          class: `f11-slot-text${isActive ? ' is-active' : ''}`,
          x: cx, y: 13
        });
        lbl.textContent = `p${idx}`;
        svg.appendChild(lbl);
      });

      if (id === 'abs') {
        // Origin O axes on bottom-left + arrow to active slot
        svg.appendChild(svgEl('path', {
          d: 'M18 57 V44 M18 57 H34',
          fill: 'none', stroke: 'var(--planning)', 'stroke-width': 1.3
        }));
        const oL = svgEl('text', { x: 10, y: 58, 'font-family': 'var(--font-mono)', 'font-size': 9.5, fill: 'var(--planning)' });
        oL.textContent = 'O';
        svg.appendChild(oL);

        const tx = slotXs[i];
        svg.appendChild(svgEl('path', {
          d: `M22 54 Q ${(22 + tx) / 2} 57 ${tx} 37`,
          class: 'f11-arc-active'
        }));
        if (live) live.innerHTML = `a<sub>${i}</sub> = p<sub>${i}</sub>`;
      } else if (id === 'rel') {
        // Arcs from p0 to p1, p2, p3
        [1, 2, 3].forEach((k) => {
          const x0 = slotXs[0];
          const x1 = slotXs[k];
          const depth = 43 + k * 5.2;
          svg.appendChild(svgEl('path', {
            d: `M${x0} 36 Q ${(x0 + x1) / 2} ${depth} ${x1} 36`,
            class: k === i ? 'f11-arc-active' : 'f11-arc-base'
          }));
        });
        if (live) live.innerHTML = i === 0 ? 'a<sub>0</sub> = 0' : `a<sub>${i}</sub> = p<sub>${i}</sub> &minus; p<sub>0</sub>`;
      } else {
        // Step arcs p0->p1, p1->p2, p2->p3
        [1, 2, 3].forEach((k) => {
          const x0 = slotXs[k - 1];
          const x1 = slotXs[k];
          svg.appendChild(svgEl('path', {
            d: `M${x0} 36 Q ${(x0 + x1) / 2} 54 ${x1} 36`,
            class: k === i ? 'f11-arc-active' : 'f11-arc-base'
          }));
        });
        if (live) live.innerHTML = i === 0 ? 'a<sub>0</sub> = &Delta;p<sub>0</sub>' : `a<sub>${i}</sub> = p<sub>${i}</sub> &minus; p<sub>${i - 1}</sub>`;
      }
    });
  }

  function updateTimingPlot() {
    const t = STRINGS[state.lang];
    const svg = root.querySelector('.f11-timing-svg');
    const status = root.querySelector('.f11-tau-status');
    if (!svg) return;
    svg.innerHTML = '';

    // Normalized timeline u in [0, 1] -> x in [50, 360]
    const x0 = 50;
    const x1 = 358;
    const uToX = (u) => x0 + u * (x1 - x0);

    const uArmCmd = 0.44;
    const uBaseCmd = Math.max(0.04, uArmCmd - state.tauLead);
    const uGrasp = 0.80;

    // Smooth response helper: reaches ~96% after riseTime
    const resp = (u, uStart, rise) => {
      if (u <= uStart) return 0;
      const s = (u - uStart) / rise;
      // Smooth S-curve (quintic/logistic blend)
      if (s >= 1) return 1;
      return s * s * s * (10 - 15 * s + 6 * s * s);
    };

    const armRise = 0.36;   // Arm reaches target at uArmCmd + 0.36 = 0.80 (t_g)
    const baseRise = 0.64;  // Slower base reaches target at uBaseCmd + 0.64 -> synced when uBaseCmd = 0.16 (Δτ = 0.28)

    const yArmBase = 62;
    const yArmHigh = 34;
    const yBaseBase = 122;
    const yBaseHigh = 94;

    // Arm & Base labels
    const aLbl = svgEl('text', { class: 'f11-t-label', x: 4, y: 54 });
    aLbl.textContent = t.armLbl;
    svg.appendChild(aLbl);

    const bLbl = svgEl('text', { class: 'f11-t-label', x: 4, y: 114 });
    bLbl.textContent = t.baseLbl;
    svg.appendChild(bLbl);

    // Command shaded bands
    const xArmC = uToX(uArmCmd);
    const xBaseC = uToX(uBaseCmd);
    const xGrasp = uToX(uGrasp);

    svg.appendChild(svgEl('rect', {
      class: 'f11-t-cmd-area',
      x: xArmC, y: yArmHigh, width: x1 - xArmC, height: yArmBase - yArmHigh
    }));
    svg.appendChild(svgEl('rect', {
      class: 'f11-t-cmd-area',
      x: xBaseC, y: yBaseHigh, width: x1 - xBaseC, height: yBaseBase - yBaseHigh
    }));

    // Command step paths
    svg.appendChild(svgEl('path', {
      class: 'f11-t-cmd-line',
      d: `M${x0} ${yArmBase} H${xArmC.toFixed(1)} V${yArmHigh} H${x1}`
    }));
    svg.appendChild(svgEl('path', {
      class: 'f11-t-cmd-line',
      d: `M${x0} ${yBaseBase} H${xBaseC.toFixed(1)} V${yBaseHigh} H${x1}`
    }));

    // Vertical dashed guides for Δτ
    svg.appendChild(svgEl('line', { class: 'f11-t-lead-dash', x1: xBaseC, y1: 12, x2: xBaseC, y2: yBaseHigh }));
    svg.appendChild(svgEl('line', { class: 'f11-t-lead-dash', x1: xArmC, y1: 12, x2: xArmC, y2: yArmHigh }));

    if (xArmC - xBaseC > 8) {
      svg.appendChild(svgEl('line', { x1: xBaseC + 3, y1: 20, x2: xArmC - 3, y2: 20, stroke: 'var(--highlight)', 'stroke-width': 1.2 }));
      if (xArmC - xBaseC > 24) {
        svg.appendChild(svgEl('polygon', { points: `${xBaseC + 1},20 ${xBaseC + 6},17.5 ${xBaseC + 6},22.5`, fill: 'var(--highlight)' }));
        svg.appendChild(svgEl('polygon', { points: `${xArmC - 1},20 ${xArmC - 6},17.5 ${xArmC - 6},22.5`, fill: 'var(--highlight)' }));
      }
      const wideEnough = (xArmC - xBaseC) > 36;
      if (wideEnough) {
        svg.appendChild(svgEl('rect', { x: (xBaseC + xArmC) / 2 - 12, y: 12, width: 24, height: 15, fill: 'var(--box)' }));
      }
      const dtLbl = svgEl('text', {
        x: (xBaseC + xArmC) / 2, y: wideEnough ? 23 : 13, 'text-anchor': 'middle',
        'font-family': 'var(--font-mono)', 'font-size': 10.5, 'font-weight': 650, fill: 'var(--highlight)'
      });
      dtLbl.textContent = 'Δτ';
      svg.appendChild(dtLbl);
    }

    // Target grasp time t_g dashed vertical line
    svg.appendChild(svgEl('line', { class: 'f11-t-dash', x1: xGrasp, y1: 24, x2: xGrasp, y2: 136 }));
    const tgLbl = svgEl('text', {
      x: xGrasp, y: 16, 'text-anchor': 'middle',
      'font-family': 'var(--font-sans)', 'font-size': 10.5, 'font-weight': 600, fill: 'var(--planning)'
    });
    tgLbl.innerHTML = `${t.targetGrasp} t<tspan baseline-shift="sub" font-size="74%">g</tspan>`;
    svg.appendChild(tgLbl);

    // Response curves
    const steps = 64;
    const armXs = [];
    const armYs = [];
    const baseXs = [];
    const baseYs = [];
    for (let s = 0; s <= steps; s++) {
      const u = s / steps;
      const x = uToX(u);
      armXs.push(x);
      armYs.push(yArmBase - resp(u, uArmCmd, armRise) * (yArmBase - yArmHigh));
      baseXs.push(x);
      baseYs.push(yBaseBase - resp(u, uBaseCmd, baseRise) * (yBaseBase - yBaseHigh));
    }

    const baseAtGrasp = resp(uGrasp, uBaseCmd, baseRise);
    const isLate = baseAtGrasp < 0.96;
    const isEarly = state.tauLead > 0.31;

    svg.appendChild(svgEl('path', { class: 'f11-t-resp-line', d: buildCurvePath(armXs, armYs) }));
    svg.appendChild(svgEl('path', {
      class: `f11-t-resp-line${isLate ? ' is-late' : ''}`,
      d: buildCurvePath(baseXs, baseYs)
    }));

    // Grasp-time intersection dots & lag bracket if base is late
    const yArmAtG = yArmBase - resp(uGrasp, uArmCmd, armRise) * (yArmBase - yArmHigh);
    const yBaseAtG = yBaseBase - baseAtGrasp * (yBaseBase - yBaseHigh);

    if (isLate) {
      svg.appendChild(svgEl('line', {
        x1: xGrasp, y1: yBaseHigh, x2: xGrasp, y2: yBaseAtG,
        stroke: 'var(--accent)', 'stroke-width': 2.5
      }));
    }

    svg.appendChild(svgEl('circle', { class: 'f11-t-dot', cx: xGrasp, cy: yArmAtG, r: 3.6 }));
    svg.appendChild(svgEl('circle', { class: `f11-t-dot${isLate ? ' is-late' : ''}`, cx: xGrasp, cy: yBaseAtG, r: 3.6 }));

    // Bottom time axis
    svg.appendChild(svgEl('line', { x1: x0, y1: 138, x2: x1 + 6, y2: 138, stroke: 'var(--muted)', 'stroke-width': 1.2 }));
    svg.appendChild(svgEl('polygon', { points: `${x1 + 6},135 ${x1 + 11},138 ${x1 + 6},141`, fill: 'var(--muted)' }));
    const tAxis = svgEl('text', { class: 'f11-t-mono', x: x1 + 14, y: 141 });
    tAxis.textContent = 't';
    svg.appendChild(tAxis);

    if (status) {
      status.classList.remove('is-sync', 'is-lag', 'is-early');
      if (isLate) {
        status.classList.add('is-lag');
        status.innerHTML = t.tauLag;
      } else if (isEarly) {
        status.classList.add('is-early');
        status.innerHTML = t.tauEarly;
      } else {
        status.classList.add('is-sync');
        status.innerHTML = t.tauSync;
      }
    }
  }

  function updateChunkPlot() {
    const t = STRINGS[state.lang];
    const svg = root.querySelector('.f11-chunk-svg');
    const modePill = root.querySelector('.f11-mode-pill');
    const kReadout = root.querySelector('.f11-k-readout');
    if (!svg) return;

    const isCont = state.encMode === 'regression' || state.encMode === 'diffusion' || state.encMode === 'flow';
    const isAnim = state.encMode === 'diffusion' || state.encMode === 'flow';
    const replayEl = root.querySelector('.f11-replay-btn');
    if (replayEl) replayEl.classList.toggle('is-hidden', !isAnim);
    if (modePill) {
      modePill.innerHTML = t.modeStatus[state.encMode] || state.encMode;
      modePill.classList.toggle('is-cont', isCont);
      modePill.classList.toggle('is-disc', !isCont);
    }

    svg.innerHTML = '';
    const W = 600;
    const H = 84;
    const xStart = 58;
    const xEnd = 576;
    const yTop = 12;
    const yBot = 72;

    const xs = Array.from({ length: CHUNK_N }, (_, i) => xStart + (i / (CHUNK_N - 1)) * (xEnd - xStart));
    const toY = (v) => yTop + Math.max(0.04, Math.min(0.96, v)) * (yBot - yTop);

    // Subtle horizontal bin grid when in binning/fsq
    if (state.encMode === 'binning' || state.encMode === 'fsq') {
      const bins = state.encMode === 'binning' ? 7 : 5;
      for (let b = 0; b <= bins; b++) {
        const gy = yTop + (b / bins) * (yBot - yTop);
        svg.appendChild(svgEl('line', { class: 'f11-bin-grid', x1: xStart, y1: gy, x2: xEnd, y2: gy }));
      }
    }

    // Arm / base labels at left
    const armLbl = svgEl('text', { x: 10, y: toY(ARM_REF[0]) + 3, 'font-family': 'var(--font-mono)', 'font-size': 10, 'font-weight': 600, fill: 'var(--ink)' });
    armLbl.textContent = t.armTag;
    svg.appendChild(armLbl);

    const baseLbl = svgEl('text', { x: 10, y: toY(BASE_REF[0]) + 3, 'font-family': 'var(--font-mono)', 'font-size': 10, 'font-weight': 600, fill: 'var(--acting)' });
    baseLbl.textContent = t.baseTag;
    svg.appendChild(baseLbl);

    const armRefYs = ARM_REF.map(toY);
    const baseRefYs = BASE_REF.map(toY);

    // Faint ground-truth reference curves when animating or quantizing
    if (state.encMode !== 'regression') {
      svg.appendChild(svgEl('path', { class: 'f11-curve-arm-ref', d: buildCurvePath(xs, armRefYs) }));
      svg.appendChild(svgEl('path', { class: 'f11-curve-base-ref', d: buildCurvePath(xs, baseRefYs) }));
    }

    let armYs = armRefYs;
    let baseYs = baseRefYs;
    let readoutText = '';

    if (state.encMode === 'diffusion') {
      const p = Math.min(1, state.animPhase);
      // Discrete denoising schedule k = 8 -> 0
      const K = 8;
      const kStep = Math.max(0, Math.round((1 - p) * K));
      const sigma = Math.pow(kStep / K, 1.35);
      armYs = ARM_REF.map((v, i) => toY(v + NOISE_ARM[i] * sigma));
      baseYs = BASE_REF.map((v, i) => toY(v + NOISE_BASE[i] * sigma));
      readoutText = `k = ${kStep}`;
    } else if (state.encMode === 'flow') {
      const p = Math.min(1, state.animPhase);
      const ease = 1 - Math.pow(1 - p, 2.2);
      armYs = ARM_REF.map((v, i) => toY(0.5 + NOISE_ARM[i] * 0.9 * (1 - ease) + (v - 0.5) * ease));
      baseYs = BASE_REF.map((v, i) => toY(0.5 + NOISE_BASE[i] * 0.9 * (1 - ease) + (v - 0.5) * ease));
      // Show subtle velocity flow arrows while integrating
      if (ease < 0.95) {
        for (let i = 1; i < CHUNK_N; i += 3) {
          svg.appendChild(svgEl('line', {
            x1: xs[i], y1: armYs[i], x2: xs[i], y2: armRefYs[i],
            stroke: 'var(--planning)', 'stroke-width': 1, 'stroke-dasharray': '2 2', opacity: 0.65
          }));
        }
      }
      readoutText = `t = ${ease.toFixed(2)}`;
    } else if (state.encMode === 'regression') {
      readoutText = '1 forward pass';
    } else if (state.encMode === 'binning') {
      const levels = 7;
      const quantArm = ARM_REF.map((v) => toY(Math.round(v * levels) / levels));
      const quantBase = BASE_REF.map((v) => toY(Math.round(v * levels) / levels));
      svg.appendChild(svgEl('path', { class: 'f11-curve-quant', d: buildStepPath(xs, quantArm) }));
      svg.appendChild(svgEl('path', {
        class: 'f11-curve-base',
        d: buildStepPath(xs, quantBase),
        opacity: 0.72
      }));
      quantArm.forEach((y, i) => {
        svg.appendChild(svgEl('circle', { cx: xs[i], cy: y, r: 2.5, fill: 'var(--accent)' }));
      });
      readoutText = 'bin(a)';
    } else if (state.encMode === 'dct') {
      const reconYs = ARM_DCT_RECON.map(toY);
      svg.appendChild(svgEl('path', { class: 'f11-curve-quant', d: buildCurvePath(xs, reconYs) }));
      svg.appendChild(svgEl('path', { class: 'f11-curve-base', d: buildCurvePath(xs, baseRefYs), opacity: 0.65 }));
      // Mini DCT frequency bars on right edge
      const barBaseX = 468;
      for (let k = 0; k < 8; k++) {
        const mag = Math.min(26, Math.abs(ARM_DCT[k]) * 18);
        svg.appendChild(svgEl('rect', {
          class: 'f11-dct-bar',
          x: barBaseX + k * 11,
          y: 72 - mag,
          width: 7.5,
          height: Math.max(2, mag),
          rx: 1.5,
          opacity: k < 6 ? 0.9 : 0.22
        }));
      }
      readoutText = '6 / 16 coeffs';
    } else if (state.encMode === 'bspline') {
      svg.appendChild(svgEl('path', { class: 'f11-curve-quant', d: buildCurvePath(xs, armRefYs) }));
      svg.appendChild(svgEl('path', { class: 'f11-curve-base', d: buildCurvePath(xs, baseRefYs), opacity: 0.65 }));
      // Control points overlay
      [0, 5, 10, 15].forEach((idx, j, arr) => {
        if (j > 0) {
          svg.appendChild(svgEl('line', {
            x1: xs[arr[j - 1]], y1: armRefYs[arr[j - 1]] - 4,
            x2: xs[idx], y2: armRefYs[idx] - 4,
            stroke: 'var(--faint)', 'stroke-width': 1, 'stroke-dasharray': '3 2'
          }));
        }
        svg.appendChild(svgEl('rect', {
          x: xs[idx] - 3.5, y: armRefYs[idx] - 7.5, width: 7, height: 7, rx: 1,
          fill: 'var(--box)', stroke: 'var(--accent)', 'stroke-width': 1.6
        }));
      });
      readoutText = 'B-spline';
    } else if (state.encMode === 'clustering' || state.encMode === 'vq' || state.encMode === 'fsq') {
      // Quantized discrete trajectory points with centroid snaps
      const qStep = state.encMode === 'fsq' ? 5 : 6;
      const snapArm = ARM_REF.map((v) => toY(Math.round(v * qStep) / qStep));
      svg.appendChild(svgEl('path', { class: 'f11-curve-quant', d: buildCurvePath(xs, snapArm) }));
      svg.appendChild(svgEl('path', { class: 'f11-curve-base', d: buildCurvePath(xs, baseRefYs), opacity: 0.62 }));
      snapArm.forEach((y, i) => {
        if (i % 2 === 0) {
          svg.appendChild(svgEl('circle', { cx: xs[i], cy: y, r: 3.1, fill: 'var(--box)', stroke: 'var(--accent)', 'stroke-width': 1.5 }));
        }
      });
      readoutText = state.encMode === 'clustering' ? 'k-means' : (state.encMode === 'vq' ? 'VQ / RVQ' : 'FSQ / LFQ');
    }

    if (isCont) {
      svg.appendChild(svgEl('path', { class: 'f11-curve-base', d: buildCurvePath(xs, baseYs) }));
      svg.appendChild(svgEl('path', { class: 'f11-curve-arm', d: buildCurvePath(xs, armYs) }));
      xs.forEach((x, i) => {
        svg.appendChild(svgEl('circle', { cx: x, cy: baseYs[i], r: 2.3, fill: 'var(--box)', stroke: 'var(--acting)', 'stroke-width': 1.3 }));
        svg.appendChild(svgEl('circle', { cx: x, cy: armYs[i], r: 2.5, fill: 'var(--box)', stroke: 'var(--ink)', 'stroke-width': 1.4 }));
      });
    }

    // Time axis arrow at right
    const tEnd = svgEl('text', { x: 586, y: 46, 'font-family': 'var(--font-mono)', 'font-size': 10.5, fill: 'var(--muted)' });
    tEnd.textContent = 't';
    svg.appendChild(tEnd);

    if (kReadout) kReadout.textContent = readoutText;
  }

  function syncEncSelection() {
    root.querySelectorAll('[data-enc]').forEach((el) => {
      const on = el.dataset.enc === state.encMode;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', String(on));
    });
  }

  function syncTokenGrouping() {
    root.querySelectorAll('[data-grp]').forEach((el) => {
      const on = el.dataset.grp === state.groupMode;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-pressed', String(on));
    });

    root.querySelectorAll('.f11-tok').forEach((tok) => {
      const idx = Number(tok.dataset.idx);
      tok.classList.remove('is-hi', 'is-mid', 'is-arm', 'is-torso', 'is-base');
      if (idx >= 6) return; // ellipsis token
      if (state.groupMode === 'hd') {
        if (idx === 1 || idx === 4) tok.classList.add('is-hi');
      } else if (state.groupMode === 'body') {
        if (idx < 2) tok.classList.add('is-arm');
        else if (idx < 4) tok.classList.add('is-torso');
        else tok.classList.add('is-base');
      } else if (state.groupMode === 'coarse') {
        if (idx < 2) tok.classList.add('is-hi');
        else if (idx < 4) tok.classList.add('is-mid');
      }
    });
  }

  function syncLatentPanel() {
    root.querySelectorAll('[data-lsrc]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.lsrc === state.latSrc);
    });
    root.querySelectorAll('[data-lexp]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.lexp === state.latExplain);
    });
    root.querySelectorAll('[data-luse]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.luse === state.latUse);
    });
    const isPretrainOnly = state.latUse === 'direct';
    root.querySelectorAll('.f11-zt-hub').forEach((hub) => {
      hub.classList.toggle('is-pretrain', isPretrainOnly);
    });
  }

  render();

  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        state.visible = Boolean(entry && entry.isIntersecting);
        if (state.visible) {
          startStepLoop();
          startEncAnim();
        } else {
          stopTimers();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(root);
  } else {
    state.visible = true;
    startStepLoop();
    startEncAnim();
  }

  return {
    setLang(nextLang) {
      const normalized = nextLang === 'zh' ? 'zh' : 'en';
      if (state.lang === normalized) return;
      state.lang = normalized;
      render();
    },
    destroy() {
      stopTimers();
      if (io) io.disconnect();
      container.innerHTML = '';
    }
  };
}
