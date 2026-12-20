// Interactive Fig. 8 — End-to-end data processing and curation pipeline
// Pure ES module, zero dependencies. Opens un-dimmed on All stages (no autoplay);
// single left rail (All + ← / → .ifig-btn + clickable stages 1-7) over data-processing.webp (3601x4079).

const IMG_W = 3601;
const IMG_H = 4079;

const HEADER_BOX = { x: 134, y: 26, w: 3412, h: 170 };

const STAGES = [
  {
    num: 1,
    id: 'screening',
    titleEn: 'Visual & Schema Screening',
    titleZh: '视觉与格式筛选',
    scopeEn: 'All sources',
    scopeZh: '全部来源',
    detailEn: 'Retains clean episodes (✓ Clean) and filters out Blur, Missing, Corrupted, and Frozen frames.',
    detailZh: '保留清晰片段（✓ Clean），剔除模糊、缺失、损坏与画面冻结帧。',
    box: { x: 134, y: 234, w: 3412, h: 422 },
  },
  {
    num: 2,
    id: 'temporal',
    titleEn: 'Temporal Alignment',
    titleZh: '时序对齐',
    scopeEn: 'All motion data',
    scopeZh: '全部运动数据',
    detailEn: 'Separates clock offset from physical delay between Command and State; aligns Camera, Base, Arm, and Gripper onto a shared clock and interpolates.',
    detailZh: '区分时钟偏移与指令—状态物理延迟；将相机、底盘、机械臂与夹爪对齐到统一时钟并插值。',
    box: { x: 134, y: 694, w: 3412, h: 486 },
  },
  {
    num: 3,
    id: 'reconstruction',
    titleEn: 'Kinematic & 3D Reconstruction',
    titleZh: '运动学与三维重建',
    scopeEn: 'By source',
    scopeZh: '按来源处理',
    detailEn: 'Teleoperation & Simulation: forward kinematics & transforms. Sensorized demos: motion sensing & registration. Human videos: camera, body, hand & object poses.',
    detailZh: '遥操作与仿真：正运动学与坐标变换；传感器示教：运动感知与配准；人类视频：相机、人体、手部与物体位姿估计。',
    box: { x: 134, y: 1218, w: 3412, h: 464 },
  },
  {
    num: 4,
    id: 'adaptation',
    titleEn: 'Embodiment & Observation Adaptation',
    titleZh: '本体与观测适配',
    scopeEn: 'By embodiment',
    scopeZh: '按本体适配',
    detailEn: 'Robot data: align frames & rates, unify action spaces. Human data: retarget actions (SE(2) / SE(3)) and/or adapt observations (Human view → Robot view).',
    detailZh: '机器人数据：对齐坐标系与采样率、统一动作空间；人类数据：动作重定向（SE(2) / SE(3)）与/或视角观测适配。',
    box: { x: 134, y: 1716, w: 3412, h: 464 },
  },
  {
    num: 5,
    id: 'filtering',
    titleEn: 'Signal & Cross-Modal Filtering',
    titleZh: '信号与跨模态过滤',
    scopeEn: 'All motion data',
    scopeZh: '全部运动数据',
    detailEn: 'Detects jumps & dropouts, checks cross-modal consistency (commanded, encoders, vision: fault vs. slip/compliance), and trims dual-idle stalls while keeping overlap.',
    detailZh: '检测跳变与丢帧；校验指令、编码器与视觉间的跨模态一致性（区分故障与打滑/柔顺）；裁剪底盘与手臂双静止冗余段并保留并发重叠段。',
    box: { x: 134, y: 2212, w: 3412, h: 488 },
  },
  {
    num: 6,
    id: 'annotation',
    titleEn: 'Hierarchical & Multi-Track Annotation',
    titleZh: '分层多轨标注',
    scopeEn: 'All sources',
    scopeZh: '全部来源',
    detailEn: 'Aligns keyframes (t₁–t₄) across Task (“Pick up the cup”), Subtask, Mobility, Manipulation, Events (Contact, Closure, Lift-off), and Outcome (reachability loss → recovery → success).',
    detailZh: '将关键帧（t₁–t₄）对齐到任务、子任务、移动轨、操作轨、接触/闭合/离地事件及结果（可达性失效 → 恢复 → 成功）。',
    box: { x: 134, y: 2736, w: 3412, h: 972 },
  },
  {
    num: 7,
    id: 'validation',
    titleEn: 'Validation & Curation',
    titleZh: '验证与分级入库',
    scopeEn: 'All sources',
    scopeZh: '全部来源',
    detailEn: 'Routes feasible states & actions (including recovery) → Action Supervision; observations only (including semantic videos) → Visual / Semantic Supervision; corrupted/infeasible → Repair / Quarantine.',
    detailZh: '可行状态与动作（含恢复片段）→ 动作监督；仅含观测（含语义视频）→ 视觉/语义监督；损坏或不可行记录 → 修复/隔离。',
    box: { x: 134, y: 3748, w: 3412, h: 316 },
  },
];

const BYPASS_PATH = 'M 140 286 L 68 286 L 68 2796 L 136 2796';

const STRINGS = {
  en: {
    ariaRoot: 'Interactive seven-stage data processing and curation pipeline for heterogeneous mobile manipulation datasets.',
    all: 'All',
    allTitle: 'Full pipeline (Stages 1–7)',
    allScope: 'Robot & Human data',
    allDetail: 'Select any numbered stage—or step through 1–7—to spotlight each operation on the pipeline.',
    prev: 'Previous stage',
    next: 'Next stage',
    bypassLabel: 'Semantic-only videos: 1 → 6',
    bypassTitle: 'Semantic-only bypass · Stages 2–5 skipped',
    bypassDetail: 'Semantic-only human videos pass Stage 1 screening and route along the left dashed bypass straight to Stage 6 (Hierarchical & Multi-Track Annotation).',
  },
  zh: {
    ariaRoot: '异构移动操作数据集的七阶段端到端处理与治理管线交互图。',
    all: '全景',
    allTitle: '完整处理管线（阶段 1–7）',
    allScope: '机器人与人类数据',
    allDetail: '点选任意编号阶段或使用步进按钮，在管线图中聚焦查看对应处理操作。',
    prev: '上一阶段',
    next: '下一阶段',
    bypassLabel: '纯语义视频直通：1 → 6',
    bypassTitle: '直通路径 · 跳过阶段 2–5',
    bypassDetail: '仅用于语义理解的人类视频通过阶段 1 筛选后，沿左侧橙色虚线直达阶段 6（分层多轨标注）。',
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
    imageSrc = new URL('../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/data-processing.webp', import.meta.url).href,
  } = options;

  let currentLang = initLang === 'zh' ? 'zh' : 'en';
  // Opens un-dimmed on All stages (0 = All, 1..7 = stage, 'bypass' = Stage 1 -> 6)
  let activeStep = 0;

  const uid = `f8-${Math.random().toString(36).slice(2, 8)}`;

  const root = document.createElement('div');
  root.className = 'ifig-fig8';
  root.setAttribute('role', 'group');

  container.innerHTML = '';
  container.appendChild(root);

  // --- Mobile shared toolbar (.ifig-bar) ---
  const mobileBar = document.createElement('div');
  mobileBar.className = 'ifig-bar f8-mobile-bar';
  const mobileChips = document.createElement('div');
  mobileChips.className = 'f8-mobile-chips';
  mobileBar.appendChild(mobileChips);

  // --- Desktop 2-column layout ---
  const layout = document.createElement('div');
  layout.className = 'f8-layout';

  // Left sticky rail: All (.ifig-chip) + ← / → (.ifig-btn) + stages 1–7 + bypass
  const rail = document.createElement('div');
  rail.className = 'f8-rail';

  const railBar = document.createElement('div');
  railBar.className = 'ifig-bar f8-rail-bar';

  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = 'ifig-chip';

  const stepBtns = document.createElement('div');
  stepBtns.className = 'ifig-group';
  const prevBtn = document.createElement('button');
  prevBtn.type = 'button';
  prevBtn.className = 'ifig-btn icon-only';
  prevBtn.textContent = '←';
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'ifig-btn icon-only';
  nextBtn.textContent = '→';
  stepBtns.append(prevBtn, nextBtn);

  const railCounter = document.createElement('span');
  railCounter.className = 'f8-step-counter';

  railBar.append(allBtn, stepBtns, railCounter);

  const stepList = document.createElement('ol');
  stepList.className = 'f8-steps';

  const bypassBtn = document.createElement('button');
  bypassBtn.type = 'button';
  bypassBtn.className = 'f8-bypass-btn';

  rail.append(railBar, stepList, bypassBtn);

  // Right stage column (no duplicate title banner!)
  const stageCol = document.createElement('div');
  stageCol.className = 'f8-stage-col';

  const canvas = document.createElement('div');
  canvas.className = 'f8-canvas';

  const img = document.createElement('img');
  img.className = 'f8-base-img';
  img.src = imageSrc;
  img.width = IMG_W;
  img.height = IMG_H;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');

  const overlay = svgEl('svg', {
    viewBox: `0 0 ${IMG_W} ${IMG_H}`,
    class: 'f8-overlay',
  });

  canvas.append(img, overlay);
  stageCol.appendChild(canvas);

  // Mobile single-strip readout (.ifig-readout)
  const mobileReadout = document.createElement('div');
  mobileReadout.className = 'ifig-readout f8-mobile-readout';
  mobileReadout.setAttribute('aria-live', 'polite');
  const mobileHead = document.createElement('div');
  mobileHead.className = 'f8-mobile-readout-head';
  const mobileTitle = document.createElement('strong');
  const mobileScope = document.createElement('span');
  mobileScope.className = 'f8-mobile-readout-scope';
  mobileHead.append(mobileTitle, mobileScope);
  const mobileBody = document.createElement('p');
  mobileBody.className = 'f8-mobile-readout-body';
  mobileReadout.append(mobileHead, mobileBody);

  layout.append(rail, stageCol);
  root.append(mobileBar, layout, mobileReadout);

  const stepBtnMap = new Map();
  const chipBtnMap = new Map();
  let maskMainRect = null;
  let maskSecondaryRect = null;
  let maskHeaderRect = null;
  let maskBypassStrip = null;
  let spotFrame = null;
  let bypassPathEl = null;

  function buildStepControls() {
    stepList.innerHTML = '';
    mobileChips.innerHTML = '';
    stepBtnMap.clear();
    chipBtnMap.clear();
    const s = STRINGS[currentLang];

    const allChip = document.createElement('button');
    allChip.type = 'button';
    allChip.className = 'ifig-chip';
    allChip.textContent = s.all;
    allChip.addEventListener('click', () => selectStep(0));
    mobileChips.appendChild(allChip);
    chipBtnMap.set(0, allChip);

    STAGES.forEach((st) => {
      const title = currentLang === 'zh' ? st.titleZh : st.titleEn;
      const scope = currentLang === 'zh' ? st.scopeZh : st.scopeEn;
      const detail = currentLang === 'zh' ? st.detailZh : st.detailEn;

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'f8-step-item';
      btn.dataset.step = String(st.num);

      const top = document.createElement('span');
      top.className = 'f8-step-top';
      const num = document.createElement('span');
      num.className = 'f8-step-num';
      num.textContent = String(st.num);
      const name = document.createElement('span');
      name.className = 'f8-step-name';
      name.textContent = title;
      top.append(num, name);

      const sc = document.createElement('span');
      sc.className = 'f8-step-scope';
      sc.textContent = scope;

      const det = document.createElement('p');
      det.className = 'f8-step-detail';
      det.textContent = detail;

      btn.append(top, sc, det);
      btn.addEventListener('click', () => selectStep(activeStep === st.num ? 0 : st.num));
      li.appendChild(btn);
      stepList.appendChild(li);
      stepBtnMap.set(st.num, btn);

      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'ifig-chip';
      chip.textContent = String(st.num);
      chip.setAttribute('aria-label', `${st.num}. ${title}`);
      chip.addEventListener('click', () => selectStep(activeStep === st.num ? 0 : st.num));
      mobileChips.appendChild(chip);
      chipBtnMap.set(st.num, chip);
    });
  }

  function buildOverlay() {
    overlay.innerHTML = '';

    const defs = svgEl('defs');
    const mask = svgEl('mask', { id: `${uid}-spot-mask` });
    mask.appendChild(svgEl('rect', { x: 0, y: 0, width: IMG_W, height: IMG_H, fill: '#ffffff' }));
    maskHeaderRect = svgEl('rect', {
      x: HEADER_BOX.x,
      y: HEADER_BOX.y,
      width: HEADER_BOX.w,
      height: HEADER_BOX.h,
      rx: 24,
      fill: '#000000',
      opacity: '0',
    });
    maskMainRect = svgEl('rect', { x: 0, y: 0, width: 0, height: 0, rx: 28, fill: '#000000' });
    maskSecondaryRect = svgEl('rect', { x: 0, y: 0, width: 0, height: 0, rx: 28, fill: '#000000' });
    maskBypassStrip = svgEl('rect', { x: 18, y: 245, width: 118, height: 2590, rx: 24, fill: '#000000', opacity: '0' });
    mask.append(maskHeaderRect, maskMainRect, maskSecondaryRect, maskBypassStrip);
    defs.appendChild(mask);
    overlay.appendChild(defs);

    overlay.appendChild(
      svgEl('rect', {
        class: 'f8-veil',
        x: 0,
        y: 0,
        width: IMG_W,
        height: IMG_H,
        mask: `url(#${uid}-spot-mask)`,
      }),
    );

    spotFrame = svgEl('rect', {
      class: 'f8-spot-frame',
      x: 134,
      y: 234,
      width: 3412,
      height: 422,
      rx: 28,
    });
    overlay.appendChild(spotFrame);

    bypassPathEl = svgEl('path', {
      class: 'f8-bypass-path',
      d: BYPASS_PATH,
    });
    overlay.appendChild(bypassPathEl);

    const hitLayer = svgEl('g');
    STAGES.forEach((st) => {
      const title = currentLang === 'zh' ? st.titleZh : st.titleEn;
      const r = svgEl('rect', {
        class: 'f8-hit',
        x: st.box.x,
        y: st.box.y,
        width: st.box.w,
        height: st.box.h,
        rx: 24,
        fill: 'transparent',
        tabindex: '0',
        role: 'button',
        'aria-label': `${st.num}. ${title}`,
      });
      r.addEventListener('click', () => selectStep(activeStep === st.num ? 0 : st.num));
      r.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectStep(activeStep === st.num ? 0 : st.num);
        }
      });
      hitLayer.appendChild(r);
    });
    overlay.appendChild(hitLayer);
  }

  function selectStep(step) {
    activeStep = step;
    syncState();
  }

  function stepDelta(delta) {
    if (activeStep === 0) {
      selectStep(delta > 0 ? 1 : 7);
      return;
    }
    const cur = typeof activeStep === 'number' ? activeStep : 6;
    let next = cur + delta;
    if (next < 1) next = 7;
    if (next > 7) next = 1;
    selectStep(next);
  }

  function syncState() {
    const s = STRINGS[currentLang];
    const isOverview = activeStep === 0;
    const isBypass = activeStep === 'bypass';
    const stage = typeof activeStep === 'number' && activeStep >= 1 ? STAGES[activeStep - 1] : null;

    root.classList.toggle('has-focus', !isOverview);

    railCounter.textContent = isOverview ? '1–7' : isBypass ? '1 → 6' : `${activeStep} / 7`;
    allBtn.setAttribute('aria-pressed', String(isOverview));
    bypassBtn.classList.toggle('is-active', isBypass);
    bypassBtn.setAttribute('aria-pressed', String(isBypass));

    if (stage) {
      mobileTitle.textContent = `${stage.num}. ${currentLang === 'zh' ? stage.titleZh : stage.titleEn}`;
      mobileScope.textContent = currentLang === 'zh' ? stage.scopeZh : stage.scopeEn;
      mobileBody.textContent = currentLang === 'zh' ? stage.detailZh : stage.detailEn;
    } else if (isBypass) {
      mobileTitle.textContent = s.bypassTitle;
      mobileScope.textContent = currentLang === 'zh' ? '人类视频' : 'Human videos';
      mobileBody.textContent = s.bypassDetail;
    } else {
      mobileTitle.textContent = s.allTitle;
      mobileScope.textContent = s.allScope;
      mobileBody.textContent = s.allDetail;
    }

    stepBtnMap.forEach((btn, num) => {
      const act = Boolean(stage && stage.num === num);
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-current', act ? 'step' : 'false');
    });

    chipBtnMap.forEach((chip, num) => {
      const act = Boolean((isOverview && num === 0) || (stage && stage.num === num));
      chip.setAttribute('aria-pressed', String(act));
    });

    if (stage && maskMainRect && spotFrame) {
      const b = stage.box;
      maskMainRect.setAttribute('x', String(b.x));
      maskMainRect.setAttribute('y', String(b.y));
      maskMainRect.setAttribute('width', String(b.w));
      maskMainRect.setAttribute('height', String(b.h));
      maskSecondaryRect.setAttribute('width', '0');
      maskSecondaryRect.setAttribute('height', '0');
      maskHeaderRect.setAttribute('opacity', stage.num === 1 ? '1' : '0.45');
      maskBypassStrip.setAttribute('opacity', stage.num === 1 || stage.num === 6 ? '0.65' : '0');

      spotFrame.setAttribute('x', String(b.x));
      spotFrame.setAttribute('y', String(b.y));
      spotFrame.setAttribute('width', String(b.w));
      spotFrame.setAttribute('height', String(b.h));
      spotFrame.classList.add('is-visible');
      bypassPathEl.classList.toggle('is-active', false);
    } else if (isBypass && maskMainRect && maskSecondaryRect && spotFrame) {
      const b1 = STAGES[0].box;
      const b6 = STAGES[5].box;
      maskMainRect.setAttribute('x', String(b1.x));
      maskMainRect.setAttribute('y', String(b1.y));
      maskMainRect.setAttribute('width', String(b1.w));
      maskMainRect.setAttribute('height', String(b1.h));
      maskSecondaryRect.setAttribute('x', String(b6.x));
      maskSecondaryRect.setAttribute('y', String(b6.y));
      maskSecondaryRect.setAttribute('width', String(b6.w));
      maskSecondaryRect.setAttribute('height', String(b6.h));
      maskHeaderRect.setAttribute('opacity', '1');
      maskBypassStrip.setAttribute('opacity', '1');

      spotFrame.classList.remove('is-visible');
      bypassPathEl.classList.add('is-active');
    } else if (spotFrame) {
      spotFrame.classList.remove('is-visible');
      bypassPathEl.classList.remove('is-active');
    }
  }

  prevBtn.addEventListener('click', () => stepDelta(-1));
  nextBtn.addEventListener('click', () => stepDelta(1));
  allBtn.addEventListener('click', () => selectStep(0));
  bypassBtn.addEventListener('click', () => selectStep(activeStep === 'bypass' ? 0 : 'bypass'));

  function applyLang() {
    const s = STRINGS[currentLang];
    root.setAttribute('aria-label', s.ariaRoot);
    allBtn.textContent = s.all;
    prevBtn.setAttribute('aria-label', s.prev);
    nextBtn.setAttribute('aria-label', s.next);
    bypassBtn.textContent = s.bypassLabel;
    buildStepControls();
    buildOverlay();
    syncState();
  }

  applyLang();

  return {
    setLang(nextLang) {
      currentLang = nextLang === 'zh' ? 'zh' : 'en';
      applyLang();
    },
    setStage(step) {
      selectStep(step);
    },
    destroy() {
      container.innerHTML = '';
    },
  };
}
