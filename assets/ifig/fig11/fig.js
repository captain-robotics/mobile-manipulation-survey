// Fig. 12 — Action encoding (action_encoding_v119.pdf)
// Pure ES module, zero dependencies, EN/ZH, zero autoplay (Play/Replay user-initiated), shared .ifig-* controls.

const STRINGS = {
  en: {
    ariaRoot: 'Interactive figure 12: Action encoding covering temporal reference, continuous and discrete encoding, and latent actions.',
    mobileTabA: '(a) Reference',
    mobileTabB: '(b) Encoding',
    mobileTabC: '(c) Latent',
    panelATitle: 'Temporal reference',
    play: 'Play',
    pause: 'Pause',
    stepAria: 'Scrub trajectory step', startState: 'Last observed state', latent: 'Latent',
    absTitle: 'Absolute',
    relTitle: 'Chunk-relative',
    delTitle: 'Delta',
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
    grpBody: 'Body parts',
    grpCoarse: 'Coarse → fine',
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
      regression: 'Regression · one forward pass',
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
    ariaRoot: '交互式图 12：移动操作的动作编码，包括时序参考、连续与离散编码以及潜在动作。',
    mobileTabA: '(a) 时序参考',
    mobileTabB: '(b) 编码',
    mobileTabC: '(c) 潜在动作',
    panelATitle: '时序参考',
    play: '播放',
    pause: '暂停',
    stepAria: '拖动轨迹时间步', startState: '最后观测状态', latent: '潜在动作',
    absTitle: '绝对目标',
    relTitle: '块内相对',
    delTitle: '单步增量',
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
    grpBody: '身体部位',
    grpCoarse: '由粗到细',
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
    howUsed: '策略如何使用潜在动作',
    useDirect: '直接预测',
    useDirectNote: 'z：仅用于预训练',
    useDecode: '潜在动作解码',
    useJoint: '联合预测',
    useCond: '潜在动作条件输入',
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

// Figure 12(b), action_encoding_v119.pdf, page 1. Y coordinates (pt) at
// the 61 endpoints of each vector trace. Each fifth endpoint has a marker.
// These are illustration coordinates within y=96…116, not measured commands.
const ARM_TRACE = [103.122,102.252,101.442,100.707,100.072,99.557,99.172,98.922,98.817,98.847,99.012,99.292,99.667,100.127,100.647,101.202,101.772,102.337,102.882,103.387,103.847,104.262,104.622,104.937,105.212,105.462,105.697,105.937,106.192,106.477,106.802,107.177,107.607,108.092,108.632,109.207,109.817,110.432,111.042,111.622,112.147,112.597,112.952,113.187,113.297,113.272,113.097,112.787,112.337,111.767,111.087,110.322,109.497,108.632,107.757,106.892,106.067,105.297,104.597,103.982,103.462];
const BASE_TRACE = [111.637,111.432,111.207,110.972,110.717,110.447,110.162,109.867,109.562,109.247,108.927,108.602,108.277,107.947,107.617,107.287,106.967,106.647,106.337,106.037,105.742,105.462,105.197,104.947,104.712,104.497,104.302,104.122,103.967,103.827,103.717,103.627,103.557,103.517,103.497,103.502,103.532,103.587,103.662,103.762,103.887,104.032,104.202,104.387,104.592,104.817,105.062,105.317,105.587,105.872,106.172,106.477,106.792,107.112,107.437,107.767,108.097,108.422,108.752,109.072,109.392];
const EXEMPLAR_TOKENS = ['17', '142', '89', '5', '203', '64', '…'];

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

export function mount(container, { lang = 'en' } = {}) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let forcedReduce = false, reducedMotion = motion.matches;

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    mobileTab: 'a',         // 'a' | 'b' | 'c' (phone <= 640px)
    stepIdx: 2,             // Active p_i in Panel (a), 0..3
    activeAnchor: 'rel',    // 'abs' | 'rel' | 'del'
    playingSteps: false,    // NO autoplay — strictly user Play
    encMode: 'diffusion',   // 'regression' | 'diffusion' | 'flow' | 'binning' | 'clustering' | 'dct' | 'bspline' | 'vq' | 'fsq'
    groupMode: 'hd',        // 'hd' | 'body' | 'coarse'
    latSrc: 'obs',          // 'obs' | 'traj'
    latExplain: 'robot',    // 'future' | 'scene' | 'robot'
    latUse: 'decode',       // 'direct' | 'decode' | 'joint' | 'cond'
    animPhase: 1            // User-initiated trace reveal
  };

  const root = document.createElement('div');
  root.className = 'ifig-fig11';
  root.dataset.mobileTab = state.mobileTab;
  root.setAttribute('role', 'group');
  container.innerHTML = '';
  container.appendChild(root);

  let stepTimer = null, rafId = null, lastFrame = 0;
  let stepsVisible = false, chunkVisible = false;
  const visibility = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const shown = entry.isIntersecting && entry.intersectionRatio >= .05;
      if (entry.target === root.querySelector('.f11-section-a')) stepsVisible = shown;
      if (entry.target === root.querySelector('.f11-chunk-stage')) chunkVisible = shown;
    }
    syncClocks();
  }, { threshold:[0,.05] });

  function syncClocks() {
    const allowed = !document.hidden && !reducedMotion;
    if (allowed && stepsVisible && state.playingSteps) {
      stepTimer ??= setInterval(() => {
        state.stepIdx = (state.stepIdx + 1) % 4;
        updatePanelAAnchors();
      }, 1500);
    } else {
      clearInterval(stepTimer);
      stepTimer = null;
    }
    if (allowed && chunkVisible && state.animPhase < 1) {
      rafId ??= requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(rafId);
      rafId = null;
      lastFrame = 0;
    }
  }

  function tick(now) {
    rafId = null;
    if (lastFrame) state.animPhase = Math.min(1, state.animPhase + Math.min(80, now-lastFrame)/1900);
    lastFrame = now;
    drawTrace();
    syncClocks();
  }

  function stopStepLoop() {
    state.playingSteps = false;
    syncPlayBtn();
    syncClocks();
  }
  function startStepLoop() {
    state.playingSteps = !reducedMotion;
    syncPlayBtn();
    syncClocks();
  }
  function syncPlayBtn() {
    const t = STRINGS[state.lang];
    const btn = root.querySelector('.f11-play-btn');
    btn.disabled = reducedMotion;
    btn.setAttribute('aria-pressed', String(state.playingSteps));
    btn.textContent = state.playingSteps ? `❚❚ ${t.pause}` : `▶ ${t.play}`;
  }
  function runOneShotEncAnim() {
    state.animPhase = reducedMotion ? 1 : 0;
    lastFrame = 0;
    updateChunkPlot();
  }
  function preference() {
    reducedMotion = motion.matches || forcedReduce;
    root.classList.toggle('reduced', reducedMotion);
    if (reducedMotion) {
      state.animPhase = 1;
      state.playingSteps = false;
    }
    syncPlayBtn();
    updateChunkPlot();
  }

  function render() {
    const t = STRINGS[state.lang];
    visibility.disconnect();
    stepsVisible = chunkVisible = false;
    syncClocks();
    root.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    root.setAttribute('aria-label', t.ariaRoot);
    root.dataset.mobileTab = state.mobileTab;
    root.innerHTML = '';

    // Phone <=640px: 3 top tabs (a) Reference | (b) Encoding | (c) Latent
    const mobileTabs = document.createElement('div');
    mobileTabs.className = 'ifig-seg f11-mobile-tabs';
    mobileTabs.setAttribute('role', 'tablist');
    [
      { id: 'a', label: t.mobileTabA },
      { id: 'b', label: t.mobileTabB },
      { id: 'c', label: t.mobileTabC }
    ].forEach((mt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = 'ifig-seg-btn';
      btn.dataset.mtab = mt.id;
      btn.setAttribute('aria-selected', String(state.mobileTab === mt.id));
      btn.textContent = mt.label;
      btn.addEventListener('click', () => {
        state.mobileTab = mt.id;
        root.dataset.mobileTab = mt.id;
        mobileTabs.querySelectorAll('.ifig-seg-btn').forEach((b) => {
          b.setAttribute('aria-selected', String(b.dataset.mtab === mt.id));
        });
      });
      mobileTabs.appendChild(btn);
    });
    root.appendChild(mobileTabs);

    // ==================== SECTION (a) ====================
    const secA = document.createElement('section');
    secA.className = 'f11-section f11-section-a';

    const barA = document.createElement('div');
    barA.className = 'ifig-bar';
    barA.innerHTML = `
      <h3 class="f11-title"><span class="f11-tag">(a)</span><span>${t.panelATitle}</span></h3>
    `;
    secA.appendChild(barA);

    barA.classList.add('f11-scrub-bar');

    const leftGrp = document.createElement('div');
    leftGrp.className = 'ifig-group';

    const stepSeg = document.createElement('div');
    stepSeg.className = 'ifig-seg';
    stepSeg.setAttribute('role', 'tablist');
    stepSeg.setAttribute('aria-label', t.stepAria);
    for (let i = 0; i < 4; i++) {
      const sp = document.createElement('button');
      sp.type = 'button';
      sp.role = 'tab';
      sp.className = 'ifig-seg-btn f11-step-btn';
      sp.dataset.step = String(i);
      sp.setAttribute('aria-selected', String(state.stepIdx === i));
      sp.innerHTML = i === 0 ? 'p<sub>0</sub><sup>obs</sup>' : `p<sub>${i}</sub>`; // R-sync: paper labels p0 as the last observed state
      sp.addEventListener('click', () => {
        stopStepLoop();
        state.stepIdx = i;
        updatePanelAAnchors();
      });
      stepSeg.appendChild(sp);
    }
    leftGrp.appendChild(stepSeg);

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
      stopStepLoop();
      state.stepIdx = Number(stepRange.value);
      updatePanelAAnchors();
    });
    sliderWrap.appendChild(stepRange);
    leftGrp.appendChild(sliderWrap);


    // Transport button top-right in .ifig-bar (user-initiated Play only)
    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'ifig-btn f11-play-btn';
    playBtn.setAttribute('aria-pressed', String(state.playingSteps));
    playBtn.textContent = state.playingSteps ? `❚❚ ${t.pause}` : `▶ ${t.play}`;
    playBtn.addEventListener('click', () => {
      if (state.playingSteps) stopStepLoop();
      else startStepLoop();
    });
    leftGrp.appendChild(playBtn);
    barA.appendChild(leftGrp);

    const railSvg = svgEl('svg', {
      class: 'f11-rail-svg',
      viewBox: '0 0 460 50',
      'aria-hidden': 'true'
    });
    secA.appendChild(railSvg);

    const cardsWrap = document.createElement('div');
    cardsWrap.className = 'f11-anchor-cards';

    [
      { id: 'abs', title: t.absTitle, formula: 'a<sub>i</sub> = p<sub>i</sub>' },
      { id: 'rel', title: t.relTitle, formula: 'a<sub>i</sub> = p<sub>i</sub> &minus; p<sub>0</sub><sup>obs</sup>' },
      { id: 'del', title: t.delTitle, formula: 'a<sub>i</sub> = p<sub>i</sub> &minus; p<sub>i&minus;1</sub>' }
    ].forEach((ad) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'f11-anchor-card';
      card.dataset.anchor = ad.id;
      card.setAttribute('aria-pressed', String(state.activeAnchor === ad.id));
      card.innerHTML = `
        <div class="f11-anchor-name">${ad.title}</div>
        <svg class="f11-anchor-svg" viewBox="0 0 180 58" aria-hidden="true"></svg>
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
    secA.appendChild(cardsWrap);
    root.appendChild(secA);

    // ==================== BOTTOM ROW: (b) + (c) ====================
    const bcGrid = document.createElement('div');
    bcGrid.className = 'f11-bc-grid';

    // -------------------- SECTION (b) --------------------
    const secB = document.createElement('section');
    secB.className = 'f11-section f11-section-b';

    const barB = document.createElement('div');
    barB.className = 'ifig-bar';
    barB.innerHTML = `<h3 class="f11-title"><span class="f11-tag">(b)</span><span>${t.panelBTitle}</span></h3>`;
    secB.appendChild(barB);

    // Shared Action Chunk Stage (borderless var(--panel))
    const chunkStage = document.createElement('div');
    chunkStage.className = 'f11-chunk-stage';

    const chunkBar = document.createElement('div');
    chunkBar.className = 'ifig-bar f11-chunk-bar';
    chunkBar.innerHTML = `
      <div class="f11-chunk-title">
        <span>${t.actionChunk}</span>
        <span class="f11-chunk-math">a<sub>t:t+H</sub> &isin; &Ropf;<sup>H&times;D</sup></span>
      </div>
      <div class="ifig-group">
        <span class="f11-mode-readout"></span>
      </div>
    `;
    const replayBtn = document.createElement('button');
    replayBtn.type = 'button';
    replayBtn.className = 'ifig-btn f11-replay-btn';
    replayBtn.textContent = `↻ ${t.replay}`;
    replayBtn.addEventListener('click', () => runOneShotEncAnim());
    chunkBar.querySelector('.ifig-group').appendChild(replayBtn);
    chunkStage.appendChild(chunkBar);

    const chunkSvg = svgEl('svg', {
      class: 'f11-chunk-svg',
      viewBox: '0 0 600 80',
      role: 'img',
      'aria-label': t.actionChunk
    });
    chunkStage.appendChild(chunkSvg);
    secB.appendChild(chunkStage);

    const bCols = document.createElement('div');
    bCols.className = 'f11-b-cols';

    // Branch 1: Continuous values (borderless tinted fill)
    const brCont = document.createElement('div');
    brCont.className = 'f11-branch f11-branch--cont';
    brCont.innerHTML = `<div class="f11-branch-head">${t.contTitle}</div>`;

    [
      { id: 'regression', name: t.regTitle, sub: t.regSub },
      { id: 'diffusion', name: t.diffTitle, sub: t.diffSub },
      { id: 'flow', name: t.flowTitle, sub: t.flowSub }
    ].forEach((cc) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f11-method-card';
      btn.dataset.enc = cc.id;
      btn.setAttribute('aria-pressed', String(state.encMode === cc.id));
      btn.innerHTML = `
        <div class="f11-method-name">${cc.name}</div>
        ${buildContGlyph(cc.id)}
        <div class="f11-method-sub">${cc.sub}</div>
      `;
      btn.addEventListener('click', () => {
        state.encMode = cc.id;
        syncEncSelection();
        if (cc.id === 'diffusion' || cc.id === 'flow') runOneShotEncAnim();
        else {
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          state.animPhase = 1;
          updateChunkPlot();
        }
      });
      brCont.appendChild(btn);
    });
    bCols.appendChild(brCont);

    // Branch 2: Discrete tokens (borderless tinted fill + borderless sub-columns)
    const brDisc = document.createElement('div');
    brDisc.className = 'f11-branch f11-branch--disc';
    brDisc.innerHTML = `
      <div class="f11-branch-head">${t.discTitle}</div>
      <div class="f11-sec-kicker">${t.whatQuant}</div>
    `;

    const qCols = document.createElement('div');
    qCols.className = 'f11-quant-cols';

    [
      { h: t.directH, sub: t.directSub, items: [{ id: 'binning', label: t.binning }, { id: 'clustering', label: t.clustering }] },
      { h: t.analyticalH, sub: t.analyticalSub, items: [{ id: 'dct', label: t.dct }, { id: 'bspline', label: t.bspline }] },
      { h: t.learnedH, sub: t.learnedSub, items: [{ id: 'vq', label: t.vqrvq }, { id: 'fsq', label: t.fsqlfq }] }
    ].forEach((qg) => {
      const col = document.createElement('div');
      col.className = 'f11-quant-col';
      col.innerHTML = `<div class="f11-quant-h">${qg.h}</div><div class="f11-quant-sub">${qg.sub}</div>`;
      qg.items.forEach((it) => {
        const qb = document.createElement('button');
        qb.type = 'button';
        qb.className = 'f11-q-btn';
        qb.dataset.enc = it.id;
        qb.setAttribute('aria-pressed', String(state.encMode === it.id));
        qb.innerHTML = `${buildQuantGlyph(it.id)}<span>${it.label}</span>`;
        qb.addEventListener('click', () => {
          if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
          state.encMode = it.id;
          state.animPhase = 1;
          syncEncSelection();
          updateChunkPlot();
        });
        col.appendChild(qb);
      });
      qCols.appendChild(col);
    });
    brDisc.appendChild(qCols);

    const tokBar = document.createElement('div');
    tokBar.className = 'f11-token-bar';
    tokBar.innerHTML = `
      <span class="f11-token-lbl">${t.tokensLbl} c<sub>1:M</sub></span>
      <div class="f11-tokens">
        ${EXEMPLAR_TOKENS.map((v, i) => `<span class="f11-tok${i === 1 || i === 4 ? ' is-hi' : ''}">${v}</span>`).join('')}
      </div>
    `;
    brDisc.appendChild(tokBar);

    const gKicker = document.createElement('div');
    gKicker.className = 'f11-sec-kicker';
    gKicker.textContent = t.howGrouped;
    brDisc.appendChild(gKicker);

    const gCols = document.createElement('div');
    gCols.className = 'f11-group-cols';
    [
      { id: 'hd', title: t.grpHD },
      { id: 'body', title: t.grpBody },
      { id: 'coarse', title: t.grpCoarse }
    ].forEach((gd) => {
      const gb = document.createElement('button');
      gb.type = 'button';
      gb.className = 'f11-group-btn';
      gb.dataset.grp = gd.id;
      gb.setAttribute('aria-pressed', String(state.groupMode === gd.id));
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
    secB.appendChild(bCols);
    bcGrid.appendChild(secB);

    // -------------------- SECTION (c): Latent actions --------------------
    const secC = document.createElement('section');
    secC.className = 'f11-section f11-section-c';

    const barC = document.createElement('div');
    barC.className = 'ifig-bar';
    barC.innerHTML = `<h3 class="f11-title"><span class="f11-tag">(c)</span><span>${t.panelCTitle}</span></h3>`;
    secC.appendChild(barC);

    const lat1 = document.createElement('div');
    lat1.innerHTML = `<div class="f11-lat-kicker">${t.whereFrom}</div>`;
    const box1 = document.createElement('div');
    box1.className = 'f11-lat-box';
    box1.innerHTML = `
      <div class="f11-lat-src-grid">
        <div class="f11-lat-rows">
          <button type="button" class="f11-lat-item" data-lsrc="obs" aria-pressed="${state.latSrc === 'obs'}">
            <div>
              <div class="f11-lat-name">${t.obsChange}</div>
              <div class="f11-lat-sub">o<sub>t</sub>, o<sub>t+k</sub></div>
            </div>
            <span class="f11-lat-badge">IDM</span>
          </button>
          <button type="button" class="f11-lat-item" data-lsrc="traj" aria-pressed="${state.latSrc === 'traj'}">
            <div>
              <div class="f11-lat-name">${t.motionTraj}</div>
              <div class="f11-lat-sub">m<sub>t:t+H</sub></div>
            </div>
            <span class="f11-lat-badge">Enc</span>
          </button>
        </div>
        <svg class="f11-lat-conn" viewBox="0 0 20 74" aria-hidden="true">
          <path d="M1 18 H10 V37 H18" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <path d="M1 56 H10 V37 H18" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <polygon points="15,34 20,37 15,40" fill="var(--acting)"/>
        </svg>
        <div class="f11-zt-hub" aria-label="${t.latent} z_t">z<sub>t</sub></div>
      </div>
    `;
    box1.querySelectorAll('[data-lsrc]').forEach((b) => {
      b.addEventListener('click', () => {
        state.latSrc = b.dataset.lsrc;
        syncLatentPanel();
      });
    });
    lat1.appendChild(box1);
    secC.appendChild(lat1);

    const lat2 = document.createElement('div');
    lat2.innerHTML = `<div class="f11-lat-kicker">${t.whatExplain}</div>`;
    const box2 = document.createElement('div');
    box2.className = 'f11-lat-box';
    box2.innerHTML = `
      <div class="f11-explain-grid">
        <div class="f11-zt-hub" aria-hidden="true">z<sub>t</sub></div>
        <svg class="f11-lat-conn" viewBox="0 0 20 106" style="height:106px" aria-hidden="true">
          <path d="M1 53 H9 V18 H18" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <path d="M1 53 H18" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <path d="M1 53 H9 V88 H18" fill="none" stroke="var(--acting)" stroke-width="1.35" opacity="0.72"/>
          <polygon points="15,15.5 20,18 15,20.5" fill="var(--acting)"/>
          <polygon points="15,50.5 20,53 15,55.5" fill="var(--acting)"/>
          <polygon points="15,85.5 20,88 15,90.5" fill="var(--acting)"/>
        </svg>
        <div class="f11-lat-rows">
          <button type="button" class="f11-lat-item" data-lexp="future" aria-pressed="${state.latExplain === 'future'}">
            <div>
              <div class="f11-lat-name">${t.futureObs}</div>
              <div class="f11-lat-sub">${t.futureObsSub}</div>
            </div>
          </button>
          <button type="button" class="f11-lat-item" data-lexp="scene" aria-pressed="${state.latExplain === 'scene'}">
            <div>
              <div class="f11-lat-name">${t.sceneMotion}</div>
              <div class="f11-lat-sub">${t.sceneMotionSub}</div>
            </div>
          </button>
          <button type="button" class="f11-lat-item" data-lexp="robot" aria-pressed="${state.latExplain === 'robot'}">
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
    lat2.appendChild(box2);
    secC.appendChild(lat2);

    const lat3 = document.createElement('div');
    lat3.innerHTML = `<div class="f11-lat-kicker">${t.howUsed}</div>`;
    const useGrid = document.createElement('div');
    useGrid.className = 'f11-use-grid';
    [
      { id: 'direct', title: t.useDirect, eq: 'o &rarr; a', note: t.useDirectNote },
      { id: 'decode', title: t.useDecode, eq: 'o &rarr; z &rarr; a', note: '' },
      { id: 'joint', title: t.useJoint, eq: 'o &rarr; (z, a)', note: '' },
      { id: 'cond', title: t.useCond, eq: '(o, z) &rarr; a', note: '' }
    ].forEach((u) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'f11-use-card';
      card.dataset.luse = u.id;
      card.setAttribute('aria-pressed', String(state.latUse === u.id));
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
    lat3.appendChild(useGrid);
    secC.appendChild(lat3);

    bcGrid.appendChild(secC);
    root.appendChild(bcGrid);

    updatePanelAAnchors();
    syncPlayBtn();
    visibility.observe(secA);
    visibility.observe(chunkStage);
    syncEncSelection();
    syncTokenGrouping();
    syncLatentPanel();
    updateChunkPlot();
  }

  function buildContGlyph(id) {
    if (id === 'regression') {
      return `<svg class="f11-method-svg" viewBox="0 0 180 34" aria-hidden="true">
        <rect x="6" y="6" width="26" height="22" rx="4" fill="var(--panel)" stroke="var(--planning)" stroke-width="1.3"/>
        <text x="19" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--ink)">o<tspan baseline-shift="sub" font-size="72%">t</tspan></text>
        <path d="M35 17 H53" stroke="var(--planning)" stroke-width="1.5"/>
        <polygon points="53,14 58,17 53,20" fill="var(--planning)"/>
        <rect x="60" y="6" width="32" height="22" rx="4" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.4"/>
        <text x="76" y="20" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--planning)">π<tspan baseline-shift="sub" font-size="72%">θ</tspan></text>
        <path d="M95 17 H111" stroke="var(--planning)" stroke-width="1.5"/>
        <polygon points="111,14 116,17 111,20" fill="var(--planning)"/>
        <rect x="119" y="9" width="12" height="16" rx="2.5" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="134" y="9" width="12" height="16" rx="2.5" fill="var(--pastel-planning)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="149" y="9" width="12" height="16" rx="2.5" fill="color-mix(in srgb, var(--planning) 55%, var(--box))" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="164" y="9" width="12" height="16" rx="2.5" fill="var(--planning)" stroke="var(--planning)" stroke-width="1.2"/>
      </svg>`;
    }
    if (id === 'diffusion') {
      return `<svg class="f11-method-svg" viewBox="0 0 180 34" aria-hidden="true">
        <rect x="4" y="7" width="38" height="20" rx="3.5" fill="var(--panel)" stroke="var(--stroke)" stroke-width="1.1"/>
        <path d="M8 17 L12 11 L16 23 L20 12 L24 22 L28 10 L32 23 L36 15 L39 18" fill="none" stroke="var(--planning)" stroke-width="1.3"/>
        <path d="M44 17 H56" stroke="var(--planning)" stroke-width="1.4"/>
        <polygon points="56,14 61,17 56,20" fill="var(--planning)"/>
        <rect x="63" y="8" width="32" height="20" rx="4" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.4"/>
        <text x="79" y="21" text-anchor="middle" font-family="var(--font-mono)" font-size="10.5" fill="var(--planning)">ε<tspan baseline-shift="sub" font-size="72%">θ</tspan></text>
        <path d="M88 8 C88 2 70 2 70 7" fill="none" stroke="var(--planning)" stroke-width="1.2"/>
        <text x="98" y="8" font-family="var(--font-mono)" font-size="8.5" fill="var(--planning)">×K</text>
        <path d="M97 17 H111" stroke="var(--planning)" stroke-width="1.4"/>
        <polygon points="111,14 116,17 111,20" fill="var(--planning)"/>
        <rect x="119" y="9" width="12" height="16" rx="2.5" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="134" y="9" width="12" height="16" rx="2.5" fill="var(--pastel-planning)" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="149" y="9" width="12" height="16" rx="2.5" fill="color-mix(in srgb, var(--planning) 55%, var(--box))" stroke="var(--planning)" stroke-width="1.2"/>
        <rect x="164" y="9" width="12" height="16" rx="2.5" fill="var(--planning)" stroke="var(--planning)" stroke-width="1.2"/>
      </svg>`;
    }
    return `<svg class="f11-method-svg" viewBox="0 0 180 34" aria-hidden="true">
      <circle cx="14" cy="10" r="2.1" fill="var(--planning)"/>
      <circle cx="23" cy="15" r="1.8" fill="var(--planning)" opacity="0.7"/>
      <circle cx="12" cy="23" r="2" fill="var(--planning)" opacity="0.8"/>
      <circle cx="26" cy="25" r="1.6" fill="var(--planning)"/>
      <circle cx="19" cy="19" r="1.5" fill="var(--planning)" opacity="0.6"/>
      <path d="M36 9 C64 12 84 13 111 13 M36 17 C64 17 86 17 111 17 M36 25 C64 22 84 21 111 21" fill="none" stroke="var(--planning)" stroke-width="1.3"/>
      <polygon points="111,14 116,17 111,20" fill="var(--planning)"/>
      <rect x="119" y="9" width="12" height="16" rx="2.5" fill="var(--f11-cont-soft)" stroke="var(--planning)" stroke-width="1.2"/>
      <rect x="134" y="9" width="12" height="16" rx="2.5" fill="var(--pastel-planning)" stroke="var(--planning)" stroke-width="1.2"/>
      <rect x="149" y="9" width="12" height="16" rx="2.5" fill="color-mix(in srgb, var(--planning) 55%, var(--box))" stroke="var(--planning)" stroke-width="1.2"/>
      <rect x="164" y="9" width="12" height="16" rx="2.5" fill="var(--planning)" stroke="var(--planning)" stroke-width="1.2"/>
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
          cells.push(`<rect x="${8 + c * 16}" y="${4 + r * 9.5}" width="13" height="7.5" rx="1.5" fill="${hi ? 'var(--accent)' : 'var(--box)'}" stroke="var(--accent)" stroke-width="1"/>`);
        }
      }
      return `<svg class="f11-group-svg" viewBox="0 0 94 34" aria-hidden="true">${cells.join('')}</svg>`;
    }
    if (id === 'body') {
      return `<svg class="f11-group-svg" viewBox="0 0 96 34" aria-hidden="true">
        <rect x="4" y="4" width="12" height="13" rx="2" fill="var(--planning)"/>
        <rect x="18" y="4" width="12" height="13" rx="2" fill="var(--planning)"/>
        <rect x="35" y="4" width="12" height="13" rx="2" fill="color-mix(in srgb, var(--highlight) 55%, var(--box))" stroke="var(--highlight)" stroke-width="1"/>
        <rect x="49" y="4" width="12" height="13" rx="2" fill="color-mix(in srgb, var(--highlight) 55%, var(--box))" stroke="var(--highlight)" stroke-width="1"/>
        <rect x="66" y="4" width="12" height="13" rx="2" fill="var(--box)" stroke="var(--controlling)" stroke-width="1.2"/>
        <rect x="80" y="4" width="12" height="13" rx="2" fill="var(--box)" stroke="var(--controlling)" stroke-width="1.2"/>
        <text x="17" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.armTag}</text>
        <text x="48" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.torsoTag}</text>
        <text x="79" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.baseTag}</text>
      </svg>`;
    }
    return `<svg class="f11-group-svg" viewBox="0 0 96 34" aria-hidden="true">
      <rect x="6" y="4" width="24" height="14" rx="2.5" fill="var(--accent)"/>
      <text x="18" y="14" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--box)">q₀</text>
      <rect x="36" y="4" width="24" height="14" rx="2.5" fill="color-mix(in srgb, var(--accent) 32%, var(--box))" stroke="var(--accent)" stroke-width="1"/>
      <text x="48" y="14" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent-text)">q₁</text>
      <rect x="66" y="4" width="24" height="14" rx="2.5" fill="var(--box)" stroke="var(--accent)" stroke-width="1"/>
      <text x="78" y="14" text-anchor="middle" font-family="var(--font-mono)" font-size="9" fill="var(--accent-text)">q₂</text>
      <text x="18" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.intentTag}</text>
      <text x="63" y="29" text-anchor="middle" font-family="var(--font-mono)" font-size="8.5" fill="var(--muted)">${t.residualTag}</text>
    </svg>`;
  }

  function updatePanelAAnchors() {
    const i = state.stepIdx;

    root.querySelectorAll('.f11-step-btn').forEach((el) => {
      el.setAttribute('aria-selected', String(Number(el.dataset.step) === i));
    });
    const rng = root.querySelector('.f11-step-range');
    if (rng) rng.value = String(i);

    const rail = root.querySelector('.f11-rail-svg');
    if (rail) {
      const xO = 36;
      const xs = [1,2,3,4].map(k => xO + k * 96);
      const xTarget = xs[i];
      let xStart = xO;
      if (state.activeAnchor === 'rel') xStart = xs[0];
      else if (state.activeAnchor === 'del') xStart = i > 0 ? xs[i - 1] : xTarget;

      rail.innerHTML = '';
      rail.appendChild(svgEl('line', { class: 'f11-rail-axis', x1: xO, y1: 27, x2: 444, y2: 27 }));
      rail.appendChild(svgEl('line', { class: 'f11-rail-axis', x1: xO, y1: 19, x2: xO, y2: 35 }));
      const oTxt = svgEl('text', { class: 'f11-rail-lbl', x: xO, y: 13, 'text-anchor': 'middle' });
      oTxt.textContent = 'O';
      rail.appendChild(oTxt);

      if (Math.abs(xTarget - xStart) > 2) {
        rail.appendChild(svgEl('line', { class: 'f11-rail-span', x1: xStart, y1: 27, x2: xTarget - 4, y2: 27 }));
        rail.appendChild(svgEl('polygon', { points: `${xTarget - 6},23 ${xTarget - 1},27 ${xTarget - 6},31`, fill: 'var(--accent)' }));
      }

      xs.forEach((px, idx) => {
        const isAnchor = (state.activeAnchor === 'rel' && idx === 0) ||
                         (state.activeAnchor === 'del' && idx === Math.max(0, i - 1) && i > 0);
        const isActive = idx === i;
        const c = svgEl('circle', {
          class: `f11-rail-pt${isAnchor ? ' is-anchor' : ''}${isActive ? ' is-active' : ''}`,
          cx: px, cy: 27, r: isActive ? 5.2 : 4
        });
        c.addEventListener('click', () => {
          stopStepLoop();
          state.stepIdx = idx;
          updatePanelAAnchors();
        });
        rail.appendChild(c);

        const lbl = svgEl('text', {
          class: `f11-rail-lbl${isActive ? ' is-active' : ''}`,
          x: px, y: 44, 'text-anchor': 'middle'
        });
        lbl.textContent = `p${'₀₁₂₃'[idx]}`;
        rail.appendChild(lbl);
      });
    }

    const slotXs = [36, 72, 108, 144];
    root.querySelectorAll('.f11-anchor-card').forEach((card) => {
      const id = card.dataset.anchor;
      card.setAttribute('aria-pressed', String(state.activeAnchor === id));
      const svg = card.querySelector('.f11-anchor-svg');
      const live = card.querySelector('.f11-anchor-live');
      if (!svg) return;
      svg.innerHTML = '';

      svg.appendChild(svgEl('rect', {
        x: 16, y: 15, width: 148, height: 22, rx: 5,
        fill: 'var(--panel)'
      }));

      slotXs.forEach((cx, idx) => {
        const isAnchor = (id === 'rel' && idx === 0) || (id === 'del' && idx === i - 1);
        const isActive = idx === i;
        svg.appendChild(svgEl('rect', {
          class: `f11-slot-box${isAnchor ? ' is-anchor' : ''}${isActive ? ' is-active' : ''}`,
          x: cx - 14, y: 19, width: 28, height: 14, rx: 3
        }));
        const lbl = svgEl('text', {
          class: `f11-slot-text${isActive ? ' is-active' : ''}`,
          x: cx, y: 12
        });
        lbl.textContent = `p${'₀₁₂₃'[idx]}`;
        svg.appendChild(lbl);
      });

      if (id === 'abs') {
        svg.appendChild(svgEl('path', {
          d: 'M18 54 V41 M18 54 H34',
          fill: 'none', stroke: 'var(--planning)', 'stroke-width': 1.3
        }));
        const oL = svgEl('text', { x: 10, y: 55, 'font-family': 'var(--font-mono)', 'font-size': 9.5, fill: 'var(--planning)' });
        oL.textContent = 'O';
        svg.appendChild(oL);

        const tx = slotXs[i];
        svg.appendChild(svgEl('path', {
          d: `M22 51 Q ${(22 + tx) / 2} 54 ${tx} 35`,
          class: 'f11-arc-active'
        }));
        if (live) live.innerHTML = `a<sub>${i}</sub> = p<sub>${i}</sub>`;
      } else if (id === 'rel') {
        [1, 2, 3].forEach((k) => {
          const x0 = slotXs[0];
          const x1 = slotXs[k];
          const depth = 40 + k * 5.2;
          svg.appendChild(svgEl('path', {
            d: `M${x0} 34 Q ${(x0 + x1) / 2} ${depth} ${x1} 34`,
            class: k === i ? 'f11-arc-active' : 'f11-arc-base'
          }));
        });
        if (live) live.innerHTML = i === 0 ? 'a<sub>0</sub> = 0' : `a<sub>${i}</sub> = p<sub>${i}</sub> &minus; p<sub>0</sub><sup>obs</sup>`;
      } else {
        [1, 2, 3].forEach((k) => {
          const x0 = slotXs[k - 1];
          const x1 = slotXs[k];
          svg.appendChild(svgEl('path', {
            d: `M${x0} 34 Q ${(x0 + x1) / 2} 51 ${x1} 34`,
            class: k === i ? 'f11-arc-active' : 'f11-arc-base'
          }));
        });
        if (live) live.innerHTML = i === 0 ? STRINGS[state.lang].startState : `a<sub>${i}</sub> = p<sub>${i}</sub> &minus; p<sub>${i - 1}</sub>`;
      }
    });
  }

  // All encodings describe the same printed chunk. Replay only reveals the
  // published curves. No assumed diffusion steps, fitted bases or codebook.
  function updateChunkPlot() {
    const t = STRINGS[state.lang];
    const svg = root.querySelector('.f11-chunk-svg');
    const mode = root.querySelector('.f11-mode-readout');
    const replay = root.querySelector('.f11-replay-btn');
    replay.disabled = reducedMotion;
    mode.innerHTML = t.modeStatus[state.encMode];
    mode.classList.toggle('is-disc', !['regression','diffusion','flow'].includes(state.encMode));
    if (svg.childElementCount === 0) {
      const x = i => 58 + i * 518 / (ARM_TRACE.length - 1);
      const y = v => 10 + (v - 96) * 3;
      for (let i=0; i<ARM_TRACE.length; i+=5) {
        svg.append(svgEl('line', {x1:x(i),x2:x(i),y1:10,y2:70,stroke:'var(--rail)'}));
      }
      const end = svgEl('text', {x:586,y:44,fill:'var(--muted)'});
      end.textContent = 't';
      svg.append(end);
      for (const [values, part, caption, ink] of [
        [BASE_TRACE,'base', t.baseTag,'var(--acting)'], [ARM_TRACE,'arm',t.armTag,'var(--ink)'],
      ]) {
        const label = svgEl('text', { x:10, y:y(values[0])+4, fill:ink });
        label.textContent = caption;
        const path = values.map((v,i) => `${i ? 'L':'M'}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join('');
        svg.append(label,
          svgEl('path', { class:'f11-curve-'+part+'-ref', d:path }),
          svgEl('path', { class:'f11-curve-'+part, d:path, pathLength:1, 'stroke-dasharray':1 })
        );
        for (let i=0; i<values.length; i+=5) {
          svg.append(svgEl('circle', {
            cx:x(i), cy:y(values[i]), r:part==='arm' ? 2.7 : 2.25, fill:'var(--box)',
            stroke:ink, 'stroke-width':1.4, 'data-fraction':i/(values.length-1),
          }));
        }
      }
    }
    drawTrace();
    syncClocks();
  }

  function drawTrace() {
    const svg = root.querySelector('.f11-chunk-svg');
    const p = state.animPhase;
    for (const line of svg.querySelectorAll('.f11-curve-arm,.f11-curve-base')) {
      line.style.strokeDashoffset = 1-p;
    }
    for (const dot of svg.querySelectorAll('circle')) {
      dot.setAttribute('opacity', Number(dot.dataset.fraction) <= p ? 1 : 0);
    }
  }

  function syncEncSelection() {
    root.querySelectorAll('[data-enc]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.enc === state.encMode));
    });
  }

  function syncTokenGrouping() {
    root.querySelectorAll('[data-grp]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.grp === state.groupMode));
    });

    // The printed exemplar token IDs stay fixed for all grouping choices.
  }

  function syncLatentPanel() {
    root.querySelectorAll('[data-lsrc]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.lsrc === state.latSrc));
    });
    root.querySelectorAll('[data-lexp]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.lexp === state.latExplain));
    });
    root.querySelectorAll('[data-luse]').forEach((el) => {
      el.setAttribute('aria-pressed', String(el.dataset.luse === state.latUse));
    });
    const isPretrainOnly = state.latUse === 'direct';
    root.querySelectorAll('.f11-zt-hub').forEach((hub) => {
      hub.classList.toggle('is-pretrain', isPretrainOnly);
    });
  }

  document.addEventListener('visibilitychange',syncClocks);
  motion.addEventListener('change',preference);
  render();

  return {
    play: startStepLoop,
    pause() {
      state.animPhase = 1;
      stopStepLoop();
      drawTrace();
    },
    replay: runOneShotEncAnim,
    setReducedMotion(value) { forcedReduce = !!value; preference(); },
    setLang(nextLang) {
      const normalized = nextLang === 'zh' ? 'zh' : 'en';
      if (state.lang === normalized) return;
      state.lang = normalized;
      render();
    },
    destroy() {
      visibility.disconnect();
      document.removeEventListener('visibilitychange',syncClocks);
      motion.removeEventListener('change',preference);
      clearInterval(stepTimer);
      cancelAnimationFrame(rafId);
      root.remove();
    }
  };
}
