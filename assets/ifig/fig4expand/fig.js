// Fig. 4 · The tasks stay put. A boundary moves as one module takes on
// a neighbour's function. Indices follow the paper from top to bottom.
const COPY = {
  zh: {
    title: '移动操作中的跨层功能扩展',
    hint: '点击任一模块或拖动分界线，合并相邻两层。',
    undo: '反向拖动或再次点击，拆开两层。',
    snap: ['松手合并，规划智能体也能生成动作。', '松手合并，学习策略也能规划。', '松手合并，全身控制器也能生成动作。'],
    split: '松手还原三层。',
    reset: '还原三层',
    play: '播放', pause: '暂停', replay: '重播',
    steps: ['规划智能体', '学习策略', '全身控制器'],
    stepsTo: ['兼做动作生成', '兼做规划', '兼做动作生成'],
    tour: '演示：依次点击三个模块，各点两次',
    names: ['规划智能体', '学习策略', '全身控制器'],
    layers: ['规划', '动作生成', '实时控制'],
    tasks: ['推理、规划与修正', '预测运动', '跟踪运动目标、保持平衡'],
    methods: [
      '通过工具或代码',
      '通过思维链（CoT）、记忆或搜索',
      '通过优化、强化学习（RL）策略或运动先验',
    ],
    actions: ['向下扩展到动作生成', '向上扩展到规划', '向上扩展到动作生成'],
    initial: '规划、动作生成和实时控制分别由三个模块承担。',
    result: [
      '规划智能体同时负责规划和动作生成，通过工具或代码预测运动。',
      '学习策略同时负责规划和动作生成，通过思维链（CoT）、记忆或搜索进行推理、规划与修正。',
      '全身控制器同时负责动作生成和实时控制，通过优化、强化学习（RL）策略或运动先验预测运动。',
    ],
  },
  en: {
    title: 'Functional expansion across layers in mobile manipulation',
    hint: 'Tap any module or drag a boundary to merge layers.',
    undo: 'Drag back or tap again to separate the layers.',
    snap: ['Release to let the planner predict motion.', 'Release to let the learned policy plan.', 'Release to let the controller predict motion.'],
    split: 'Release to restore all three layers.',
    reset: 'Reset layers',
    play: 'Play', pause: 'Pause', replay: 'Replay',
    steps: ['Planning agent', 'Learned policy', 'Whole-body controller'],
    stepsTo: ['Acting', 'Planning', 'Acting'],
    tour: 'Demo: tapping each module twice, top to bottom',
    names: ['Planning agent', 'Learned policy', 'Whole-body controller'],
    layers: ['Planning', 'Acting', 'Controlling'],
    tasks: ['Reason, plan, and revise', 'Predict motion', 'Track motion targets and maintain balance'],
    methods: [
      'via tools or code',
      'via chain-of-thought (CoT), memory, or search',
      'via optimization, reinforcement learning (RL) policies, or motion priors',
    ],
    actions: ['Expand down into Acting', 'Expand up into Planning', 'Expand up into Acting'],
    initial: 'Three separate modules handle planning, acting, and controlling.',
    result: [
      'The planning agent also handles acting. It predicts motion via tools or code.',
      'The learned policy also handles planning. It reasons, plans, and revises via chain-of-thought (CoT), memory, or search.',
      'The whole-body controller also handles acting. It predicts motion via optimization, reinforcement learning (RL) policies, or motion priors.',
    ],
  },
};


// Compact SVG primitives traced from the vector figure (drawings 15–64).
const icons = [
  '<rect x="11" y="2" width="10" height="8" rx="2"/><path d="M16 10v7M6 22v-5h20v5"/><rect x="2" y="22" width="8" height="8" rx="1.5"/><rect x="22" y="22" width="8" height="8" rx="1.5"/>',
  '<path d="M5 7l11 9-11 8M5 7l11-3 11 7-11 5 11 6-11 6-11-4M16 4v24"/><g fill="currentColor"><circle cx="5" cy="7" r="2.2"/><circle cx="5" cy="24" r="2.2"/><circle cx="16" cy="4" r="2.2"/><circle cx="16" cy="16" r="2.2"/><circle cx="16" cy="28" r="2.2"/><circle cx="27" cy="11" r="2.2"/><circle cx="27" cy="22" r="2.2"/></g>',
  '<path d="M3 14a13 13 0 0 1 22-9l4 5m0-8v8h-8M29 18a13 13 0 0 1-22 9l-4-5m0 8v-8h8"/><circle cx="16" cy="16" r="4"/>',
  `<g fill="var(--card)">
    <path d="M686 159.3l2-15.5h7l2 15.5zM687.4 151.6h8.6"/>
    <g fill="var(--wash)">
      <path d="M671.6 170.6c0-8.5 7.7-11.3 19.7-11.3s19.8 2.8 19.8 11.3z"/>
      <path d="M683.6 127.6c0-5 4.2-7.1 8.8-7.1s8.4 2.9 8.4 7.8l-1.4 16.2h-14.1z"/>
      <path d="M689.6 116.7v4h5.9v-4z"/>
    </g>
    <rect x="669.5" y="169.2" width="43.7" height="4.6" rx="2.3"/>
    <circle cx="679.4" cy="175.9" r="3.7"/><circle cx="703.3" cy="175.9" r="3.7"/>
    <rect x="683.6" y="101.5" width="19" height="15.9" rx="7.5"/>
    <g fill="currentColor" stroke="none"><rect x="692.4" y="104.7" width="9.5" height="8.5" rx="4"/>
      <circle cx="679.4" cy="175.9" r="1.4"/><circle cx="703.3" cy="175.9" r="1.4"/></g>
    <g stroke="none"><circle cx="695.5" cy="108.7" r="1.1"/><circle cx="699.2" cy="108.7" r="1.1"/></g>
    <path d="M692.4 128.7l14.1 10.9 16.9-7.1" fill="none" stroke-width="5.9"/>
    <path d="M692.4 128.7l14.1 10.9 16.9-7.1" fill="none" stroke="var(--card)" stroke-width="2.5"/>
    <circle cx="692.4" cy="128.7" r="3.8" fill="var(--wash)"/><circle cx="706.5" cy="139.6" r="3.1"/><circle cx="723.4" cy="132.5" r="2.5"/>
    <path d="M725.9 131.7l4.9-2 4.2-3.9 3.9 1.5m-8.1 2.4 4.9 2.7 3.9-1.4" fill="none"/>
    <g stroke="currentColor" fill="none">
      <path d="M717.5 172h46m-21-42.2q20 1.1 27 17.8" stroke-dasharray="4 3"/>
      <path d="M758.3 168.1l6.3 3.9-6.3 3.9M765.2 144l5 5 2.2-6.2"/>
      <circle cx="771" cy="156.2" r="5.1"/><circle cx="771" cy="156.2" r="1.6" fill="currentColor" stroke="none"/>
    </g>
  </g>`,
];

function icon(i) {
  return `<svg class="fx-icon" aria-hidden="true" viewBox="${i === 3 ? '666 98 114 85' : '0 0 32 32'}"
    fill="none" stroke="currentColor" stroke-width="${i === 3 ? 1.7 : 2.2}"
    stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg>`;
}


// The paper's mobile manipulator with two companion line drawings.
const plan = `<svg viewBox="0 0 140 88">
  <g stroke-dasharray="3 4" opacity=".58">
    <path d="M16 49H31C52 49 43 72 65 72H94Q111 72 112 53"/>
    <path d="M85 19C73 1 39 4 27 24"/>
  </g>
  <path d="M26 16l-1 10 10-2"/>
  <path d="M15 49H31C51 49 43 26 64 26H82C102 26 94 49 114 49H124"/>
  <g fill="var(--card)">
    <circle cx="14" cy="49" r="6"/><rect x="56" y="18" width="16" height="16" rx="4"/>
    <rect x="56" y="64" width="16" height="16" rx="4" opacity=".6"/>
    <path d="M121 48V15q6-4 16 0v13q-9-4-16 0" fill="var(--wash)"/>
  </g>
  <path d="M61 26h6M117 49h9"/><circle cx="14" cy="49" r="2" fill="currentColor"/>
</svg>`;
const control = `<svg viewBox="0 0 140 88">
  <circle cx="31" cy="42" r="27" stroke-dasharray="2 5" opacity=".5"/>
  <circle cx="31" cy="42" r="18" fill="var(--card)"/>
  <path d="M31 16v16m0 20v16M5 42h16m20 0h16"/>
  <circle cx="31" cy="42" r="4" fill="currentColor"/>
  <path d="M80 70h43M101.5 18v51m-30-42h60m-49 0-10 23h20l-10-23m39 0-10 23h20l-10-23"/>
  <path d="M71 50a11 10 0 0 0 22 0zm39 0a11 10 0 0 0 22 0z" fill="var(--wash)"/>
  <circle cx="101.5" cy="27" r="4" fill="var(--card)"/>
</svg>`;
const art = [plan, icon(3), control];
const TARGET = [1, 0, 1];
const DIR = [1, -1, -1];
const clamp = x => Math.max(0, Math.min(1, x));
const arrow = `<svg class="fx-arrow" viewBox="0 0 16 16"><path d="M8 2v12M3 9l5 5 5-5"/></svg>`;

// R14 (review: "上中下各点两次"): a guided tour taps the top, middle and bottom
// modules twice each (merge, then split). design spec: travelling touch-dot + ripple,
// numbered step chips with a progress bar, a readout strip under the scene.
// R17 (design spec §6): chips read "01 Planning agent → Acting"; the readout is a tinted
// bar between the toolbar and the scene with a leading step tag.
function markup() {
  return `<div class="fx-toolbar">
    <div class="fx-steps" role="group">
      ${TARGET.map((_, i) => `<button type="button" class="fx-chip" data-tone="${i}" aria-pressed="false">
        <span class="fx-chip-no">0${i + 1}</span><span class="fx-chip-src"></span><span class="fx-chip-arrow" aria-hidden="true">→</span><span class="fx-chip-dst"></span>
        <span class="fx-chip-bar" aria-hidden="true"></span>
      </button>`).join('')}
    </div>
    <div class="fx-transport">
      <button type="button" class="ifig-btn fx-toggle">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor" stroke="none">
          <path class="fx-ico-pause" d="M3.5 2h3v12h-3zM9.5 2h3v12h-3z"/><path class="fx-ico-play" d="M4 2l10 6-10 6z"/>
        </svg><span></span>
      </button>
      <button type="button" class="ifig-btn fx-replay">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor"
          stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6a5.7 5.7 0 1 1 0 4M2.5 1.8V6h4.2"/></svg><span></span>
      </button>
    </div>
  </div>
  <p class="fx-readout" aria-hidden="true"><span class="fx-readout-tag"></span><span class="fx-readout-text"></span></p>
  <div class="fx-scene">
    <svg class="fx-field" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true">
      <rect width="1000" height="300" data-tone="1"/>
      <path data-tone="0"/><path data-tone="2"/>
      <path class="fx-guide" d="M0 100H1000"/><path class="fx-guide" d="M0 200H1000"/>
      <path class="fx-edge"/><path class="fx-edge"/>
    </svg>
    <svg class="fx-links" viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
      ${TARGET.map((_, i) => `<path data-tone="${i}"/>`).join('')}
      <path class="fx-transfer"/>
    </svg>
    ${art.map((image, i) => `<div class="fx-task" data-tone="${i}" aria-hidden="true">
      <div class="fx-description"><strong></strong><span class="fx-method"></span></div>
      <div class="fx-drawing">${image}</div>
    </div>`).join('')}
    ${TARGET.map((_, i) => `<button type="button" class="fx-layer" data-tone="${i}">
      <span class="fx-name">${icon(i)}<span><strong></strong><span class="fx-duty"></span></span></span>
    </button>`).join('')}
    ${[0, 1].map(i => `<div class="fx-seam" data-seam="${i}" aria-hidden="true">
      <span class="fx-grip">${arrow}<svg viewBox="0 0 20 12"><path d="M4 3h.1m6 0h.1m6 0h.1M4 9h.1m6 0h.1m6 0h.1" stroke-width="3"/></svg>${arrow}</span>
    </div>`).join('')}
    <span class="fx-tap" aria-hidden="true"></span>
  </div>
  <span class="fx-status" role="status" aria-atomic="true"></span>`;
}

// A smooth join at the pointer and horizontal tangents at both edges.
// All coordinates are in viewBox units, with 100 units per function.
function boundary(x, y, end) {
  return `M0 ${end}C${x * .55} ${end} ${x * .62} ${y} ${x} ${y}
    C${x + (1000 - x) * .38} ${y} ${x + (1000 - x) * .45} ${end} 1000 ${end}`;
}

// Connect the centre of a moving module to a fixed task. Cross-fading two
// paths keeps both ends attached throughout a handover.
function connect(path, from, task, opacity) {
  const to = 100 * task + 50;
  path.setAttribute('d', `M1 ${from}C60 ${from} 40 ${to} 99 ${to}`);
  path.style.opacity = opacity;
}

export function mount(container, opts = {}) {
  const root = document.createElement('div');
  root.className = 'ifig-fig4expand';
  root.setAttribute('role', 'group');
  root.innerHTML = markup();
  container.appendChild(root);

  const all = selector => [...root.querySelectorAll(selector)];
  const scene = root.querySelector('.fx-scene');
  const layers = all('.fx-layer');
  const tasks = all('.fx-task');
  const seams = all('.fx-seam');
  const fills = all('.fx-field > path[data-tone]');
  const edges = all('.fx-edge');
  const guides = all('.fx-guide');
  const links = all('.fx-links path[data-tone]');
  const branch = root.querySelector('.fx-transfer');
  const status = root.querySelector('.fx-status');
  const readout = root.querySelector('.fx-readout');
  const readoutTag = readout.querySelector('.fx-readout-tag');
  let readoutText = readout.querySelector('.fx-readout-text');
  const chips = all('.fx-chip');
  const toggle = root.querySelector('.fx-toggle');
  const replay = root.querySelector('.fx-replay');
  const dot = root.querySelector('.fx-tap');
  const icons = layers.map(el => el.querySelector('.fx-name svg'));
  const duties = all('.fx-duty');
  const methods = all('.fx-method');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let copy, drag, raf, lastTime, intro;
  let selected = -1, owner = 0, x = 500;
  let point = 0, edge = 0, speed = 0, edgeSpeed = 0;

  const escapeHtml = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  // The readout strip: a muted prompt at rest, the drag cue while dragging, and the
  // result sentence (method clause emphasised) while a module is merged.
  function showHint() {
    const ready = drag?.moved && drag.destination !== selected;
    let html, tone = '';
    if (ready) {
      html = escapeHtml(copy.snap[drag.destination] || copy.split);
      tone = String(owner);
    } else if (selected >= 0) {
      const method = copy.methods[selected];
      html = escapeHtml(copy.result[selected]).replace(escapeHtml(method), `<em>${escapeHtml(method)}</em>`);
      tone = String(selected);
    } else html = escapeHtml(tour && !tour.done ? copy.tour : copy.hint);
    if (readout.dataset.html !== html) {
      readout.dataset.html = html;
      // Re-create the text span so its fade-in replays on every new message.
      const span = readoutText.cloneNode(false);
      span.innerHTML = html;
      readoutText.replaceWith(span);
      readoutText = span;
      readout.classList.toggle('is-rest', !tone);
    }
    readoutTag.textContent = tone ? `0${+tone + 1}` : '';
    readout.dataset.tone = tone;
  }

  function describe() {
    showHint();
    chips.forEach((el, i) => el.setAttribute('aria-pressed', String(selected === i)));
    status.textContent = copy.result[selected] || copy.initial;
    layers.forEach((el, i) => {
      const active = selected === i;
      el.disabled = i === TARGET[selected];
      el.setAttribute('aria-hidden', el.disabled);
      el.setAttribute('aria-pressed', active);
      el.setAttribute('aria-label', active
        ? copy.result[i] + ' ' + copy.reset
        : [copy.names[i], copy.tasks[i], copy.actions[i]].join(copy === COPY.zh ? '，' : '. '));
    });
  }

  function setLang(lang) {
    copy = lang === 'zh' ? COPY.zh : COPY.en;
    root.setAttribute('aria-label', copy.title);
    chips.forEach((el, i) => {
      el.querySelector('.fx-chip-src').textContent = copy.steps[i];
      el.querySelector('.fx-chip-dst').textContent = copy.stepsTo[i];
      el.setAttribute('aria-label', [copy.names[i], copy.actions[i]].join(copy === COPY.zh ? '，' : '. '));
    });
    root.querySelector('.fx-steps').setAttribute('aria-label', copy.tour);
    updateTransport();
    layers.forEach((el, i) => {
      el.querySelector('strong').textContent = copy.names[i];
      tasks[i].querySelector('strong').textContent = copy.tasks[i];
    });
    describe();
    draw();
  }

  function draw() {
    const seam = owner === 2 ? 1 : 0;
    const target = TARGET[owner];
    const dir = DIR[owner];
    const p = clamp(point * .42 + edge * .58);
    const handover = clamp((p - .22) / .44);
    const bounds = [0, 1, 2, 3];
    bounds[seam + 1] += dir * p;
    const gripY = (seam + 1 + dir * point) * 100;
    scene.style.setProperty('--grab-x', x / 10 + '%');
    scene.classList.toggle('is-moving', point > .29 && point < .82);

    seams.forEach((el, i) => {
      const moving = seam === i;
      const y = (i + 1) * 100;
      const line = moving ? boundary(x, gripY, y + dir * edge * 100) : `M0 ${y}H1000`;
      fills[i].setAttribute('d', line + (i ? 'V300H0Z' : 'V0H0Z'));
      edges[i].setAttribute('d', line);
      edges[i].style.opacity = moving ? 1 : 1 - p;
      edges[i].dataset.tone = moving && point > .001 ? owner : '';
      guides[i].setAttribute('d', `M${moving ? 415 * handover : 0} ${y}H1000`);
      el.style.top = `max(18px, ${(moving ? gripY : y) / 3}%)`;
      el.style.opacity = moving ? 1 : clamp(1 - p * 2.5);
      el.style.pointerEvents = !moving && p > .3 ? 'none' : '';
      el.dataset.direction = moving && selected === owner ? (dir > 0 ? 'up' : 'down') : (i ? 'up' : 'both');
      el.dataset.tone = moving && (selected === owner || point > 0) ? owner : '';
    });

    // design spec R14 (e3): the row that takes no part in the merge steps back.
    const quietRow = 3 - owner - target;
    const quiet = 1 - .48 * clamp((p - .3) / .5);
    layers.forEach((el, i) => {
      const y = (bounds[i] + bounds[i + 1]) * 50;
      const isTarget = i === target;
      const alpha = isTarget ? clamp(1 - p * 1.9) : 1;
      const dim = i === quietRow ? quiet : 1;
      el.firstElementChild.style.opacity = dim;
      tasks[i].style.opacity = dim;
      el.style.top = bounds[i] * 100 / 3 + '%';
      el.style.height = (bounds[i + 1] - bounds[i]) * 100 / 3 + '%';
      el.style.opacity = alpha;
      el.style.pointerEvents = alpha ? '' : 'none';
      const duty = i === owner && p > .5
        ? copy.layers.slice(Math.min(owner, target), Math.max(owner, target) + 1).join(' + ')
        : copy.layers[i];
      if (duties[i].textContent !== duty) duties[i].textContent = duty;
      duties[i].classList.toggle('is-dual', i === owner && p > .5);
      const transfer = isTarget ? handover : 0;
      connect(links[i], y, i, alpha * dim);
      if (i === owner) {
        branch.dataset.tone = owner;
        connect(branch, y, target, handover);
      }

      const task = tasks[i];
      task.style.setProperty('--transfer', transfer);
      task.style.setProperty('--to', `var(--tone-${owner})`);
      task.style.setProperty('--to-ink', `var(--ink-${owner})`);
      const text = isTarget ? copy.methods[owner] : '';
      if (methods[i].textContent !== text) methods[i].textContent = text;
    });
  }

  // Keep tension under a stationary finger. On release, the ends catch up.
  function edgeGoal() {
    if (!drag?.moved && !intro) return point;
    const pull = owner === selected ? -1 : 1;
    return point - pull * .23 * Math.sin(Math.PI * point);
  }

  // Drive the grabbed point and the ends of the membrane separately. Integrate
  // in small steps so a slow frame won't fling a boundary past its neighbour.
  function tick(now) {
    raf = 0;
    const held = drag?.moved;
    const goal = intro ? .27 : selected === owner ? 1 : 0;
    let dt = Math.min(.048, (now - lastTime) / 1000);
    lastTime = now;
    while (dt > 0) {
      const step = Math.min(dt, 1 / 120);
      if (!held) {
        speed += ((goal - point) * 340 - speed * 29) * step;
        point += speed * step;
      }
      edgeSpeed += ((edgeGoal() - edge) * 245 - edgeSpeed * 25) * step;
      edge += edgeSpeed * step;
      dt -= step;
    }
    const settled = (held || Math.abs(point - goal) + Math.abs(speed) < .004)
      && Math.abs(edge - edgeGoal()) + Math.abs(edgeSpeed) < .004;
    if (settled) {
      if (!held) point = goal;
      edge = edgeGoal();
      edgeSpeed = speed = 0;
      if (!held && !goal && selected !== -1) {
        owner = selected; // return through the three-layer view when switching modules
        animate();
      }
    } else raf = requestAnimationFrame(tick);
    draw();
  }

  function animate() {
    if (reduce.matches) {
      cancelAnimationFrame(raf);
      raf = speed = edgeSpeed = 0;
      if (drag?.moved) edge = point;
      else {
        if (selected !== -1) owner = selected;
        point = edge = selected < 0 ? 0 : 1;
      }
      draw();
    } else if (!raf) {
      lastTime = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  function choose(i) {
    selected = i;
    if (point === 0 && i !== -1) owner = i;
    describe();
    animate();
  }

  // The upper seam moves in both directions. Only the controller can take
  // over the acting layer across the lower seam. A merged seam pulls back.
  let suppressClick = false;
  scene.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0 || drag) return;
    const handle = e.target.closest('.fx-seam, .fx-layer');
    if (!handle) return;
    const box = scene.getBoundingClientRect();
    suppressClick = false;
    drag = {
      id: e.pointerId, startY: e.clientY, height: box.height / 3,
      layer: layers.indexOf(handle), seam: seams.indexOf(handle),
      x: clamp((e.clientX - box.left) / box.width) * 1000,
    };
    handle.setPointerCapture(e.pointerId);
  });

  scene.addEventListener('pointermove', e => {
    if (e.pointerId !== drag?.id) return;
    const dy = e.clientY - drag.startY;
    if (!drag.moved && Math.abs(dy) < 4) return;
    drag.moved = suppressClick = true;
    scene.classList.add('is-dragging');
    x = drag.x;
    const reverse = selected >= 0 && (drag.layer === selected || drag.seam >= 0);
    const next = reverse ? selected : drag.layer >= 0 ? drag.layer : drag.seam ? 2 : dy > 0 ? 0 : 1;
    const distance = clamp(dy * DIR[next] * (reverse ? -1 : 1) / drag.height);
    // A short magnetic finish. Preserve the option to pull back before release.
    const magnet = clamp((distance - .42) / .42);
    const travel = distance + (1 - distance) * magnet * magnet * (3 - 2 * magnet);
    drag.destination = distance >= .44 ? (reverse ? -1 : next) : selected;
    if (selected >= 0 && !reverse && travel < .5) {
      owner = selected;
      point = 1 - 2 * travel;
    } else {
      if (owner !== next) edge = edgeSpeed = 0;
      owner = next;
      point = reverse ? 1 - travel : selected < 0 ? travel : 2 * travel - 1;
    }
    speed = 0;
    showHint();
    animate();
  });

  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { moved, destination } = drag;
    drag = null;
    scene.classList.remove('is-dragging');
    if (moved) choose(e.type === 'pointerup' ? destination : selected);
  }
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) scene.addEventListener(event, release);

  scene.addEventListener('click', e => {
    if (e.detail && suppressClick) return;
    const layer = layers.indexOf(e.target.closest('.fx-layer'));
    const seam = seams.indexOf(e.target.closest('.fx-seam'));
    if (layer < 0 && seam < 0) return;
    x = 500;
    if (layer >= 0) choose(selected === layer ? -1 : layer);
    else if (selected >= 0) choose(-1);
    else choose(seam ? 2 : e.clientX < scene.getBoundingClientRect().left + scene.clientWidth / 2 ? 1 : 0);
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      stopTour();
      drag = null;
      scene.classList.remove('is-dragging');
      choose(-1);
    }
    const layer = layers.indexOf(e.target);
    if (layer < 0 || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    if ((e.key === 'ArrowUp' ? -1 : 1) === DIR[layer]) choose(layer);
    else if (selected === layer) choose(-1);
  });

  // ---------------------------------------------------------------- guided tour
  // Per step: glide 360 ms → tap (merge at +160 ms) → hold → tap (split at +150 ms)
  // → 650 ms breath. Holds follow the length of each method line (design spec R14 b).
  const HOLD = [2300, 2600, 2900];
  const GLIDE = 360, PRESS = 280, PRESS2 = 260, BREATH = 650, FADE = 300;
  const stepLength = i => GLIDE + PRESS + HOLD[i] + PRESS2 + (i === 2 ? FADE : BREATH);
  let tour = null, tourRaf = 0, startTimer = 0, inView = false, started = false;
  const ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;

  function dotTarget(i) {
    const box = scene.getBoundingClientRect(), r = icons[i].getBoundingClientRect();
    return [r.right - box.left - 4, r.top - box.top + r.height / 2 + 8];
  }
  function placeDot(x, y) { dot.style.translate = `${x}px ${y}px`; }
  function press(i, dip) {
    if (reduce.matches) return;
    dot.animate([{ scale: 1 }, { scale: .8, offset: .5 }, { scale: 1 }], { duration: dip, easing: 'ease-out' });
    const ring = document.createElement('span');
    ring.className = 'fx-ripple';
    ring.dataset.tone = i;
    ring.style.translate = dot.style.translate;
    scene.append(ring);
    const start = parseFloat(getComputedStyle(root).getPropertyValue('--ripple-op')) || .55;
    ring.animate([{ width: '16px', height: '16px', opacity: start }, { width: '48px', height: '48px', opacity: 0 }],
      { duration: 440, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = () => ring.remove();
    layers[i].firstElementChild.animate([{ scale: 1 }, { scale: .975 }, { scale: 1 }],
      { duration: dip, easing: 'ease-out' });
  }

  function updateTransport() {
    if (!copy) return;
    const running = !!tour && !tour.done && !tour.paused;
    toggle.hidden = replay.hidden = reduce.matches;
    toggle.setAttribute('aria-pressed', String(running));
    toggle.classList.toggle('is-playing', running);
    toggle.querySelector('span').textContent = running ? copy.pause : copy.play;
    replay.querySelector('span').textContent = copy.replay;
    chips.forEach((el, i) => {
      const live = !!tour && !tour.done && tour.step === i;
      el.classList.toggle('is-touring', live);
    });
  }

  function startTour() {
    if (reduce.matches) return;
    stopTour(true);
    started = true;
    const lead = selected >= 0 ? 700 : 0;
    if (selected >= 0) choose(-1);
    tour = { t: -lead, step: 0, phase: -1, paused: false, done: false, from: null, last: performance.now() };
    dot.dataset.tone = 0;
    root.classList.add('is-touring');
    showHint();
    updateTransport();
    tourRaf = requestAnimationFrame(tourTick);
  }

  function stopTour(silent) {
    cancelAnimationFrame(tourRaf);
    tourRaf = 0;
    if (tour && !silent) dot.animate([{ opacity: getComputedStyle(dot).opacity }, { opacity: 0 }], { duration: 200 });
    dot.style.opacity = 0;
    if (tour) tour.done = true;
    root.classList.remove('is-touring');
    chips.forEach(el => el.style.setProperty('--p', 0));
    if (copy) { showHint(); updateTransport(); }
  }

  function tourTick(now) {
    tourRaf = 0;
    if (!tour || tour.done) return;
    const dt = Math.min(50, now - tour.last);
    tour.last = now;
    if (!tour.paused) tour.t += dt;
    let t = tour.t, i = 0;
    while (i < 2 && t >= stepLength(i)) t -= stepLength(i++);
    if (tour.t >= 0 && i !== tour.step) { tour.step = i; tour.phase = -1; tour.from = null; updateTransport(); }
    const marks = [0, GLIDE, GLIDE + 160, GLIDE + PRESS + HOLD[i], GLIDE + PRESS + HOLD[i] + 150, stepLength(i)];
    // Fire each beat once, in order.
    while (tour.t >= 0 && tour.phase < 5 && t >= marks[tour.phase + 1]) {
      tour.phase++;
      if (tour.phase === 0) { tour.from = tour.from || null; dot.dataset.tone = i; }
      if (tour.phase === 1) press(i, PRESS);
      if (tour.phase === 2) choose(i);
      if (tour.phase === 3) press(i, PRESS2);
      if (tour.phase === 4) choose(-1);
      if (tour.phase === 5 && i === 2) {
        tour.done = true;
        root.classList.remove('is-touring');
        chips.forEach(el => el.style.setProperty('--p', 0));
        showHint();
        updateTransport();
      }
    }
    // The touch-dot glides to the module, then rides with its icon as the layer moves.
    if (tour.t >= 0) {
      const [tx, ty] = dotTarget(i);
      let x = tx, y = ty, op = 1;
      if (t < GLIDE) {
        if (!tour.from) tour.from = i === 0 ? [tx, ty] : dotTarget(i - 1);
        const k = ease(t / GLIDE);
        x = tour.from[0] + (tx - tour.from[0]) * k;
        y = tour.from[1] + (ty - tour.from[1]) * k;
        if (i === 0) op = Math.min(1, t / 220);
      }
      if (i === 2 && t > stepLength(2) - FADE) op = Math.max(0, (stepLength(2) - t) / FADE);
      placeDot(x, y);
      dot.style.opacity = tour.done ? 0 : op * (t >= GLIDE && t < GLIDE + PRESS ? 1 : .9);
      chips.forEach((el, k) => el.style.setProperty('--p', k === i ? Math.min(1, t / stepLength(i)) : 0));
    }
    if (!tour.done) tourRaf = requestAnimationFrame(tourTick);
  }

  // Reader input inside the figure hands control over at once.
  // Input before the autostart cancels it, so the tour never undoes a reader's tap.
  for (const event of ['pointerdown', 'keydown', 'focusin']) {
    for (const el of [scene, root.querySelector('.fx-steps')]) el.addEventListener(event, e => {
      if (event === 'focusin' && !e.target.matches(':focus-visible')) return;
      started = true;
      clearTimeout(startTimer);
      if (tour && !tour.done) stopTour();
    }, { capture: true });
  }
  chips.forEach((el, i) => el.addEventListener('click', () => {
    if (tour && !tour.done) stopTour();
    x = 500;
    choose(selected === i ? -1 : i);
  }));
  toggle.addEventListener('click', () => {
    if (!tour || tour.done) return startTour();
    tour.paused = tour.userPaused = !tour.paused;
    tour.hidden = false;
    tour.last = performance.now();
    updateTransport();
  });
  replay.addEventListener('click', startTour);

  // Start once ≥55% visible (500 ms settle); pause while scrolled away.
  const observer = new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .55;
    if (inView && !started && !reduce.matches) {
      clearTimeout(startTimer);
      startTimer = setTimeout(() => { if (inView && !started) startTour(); }, 500);
    }
    if (tour && !tour.done && !tour.userPaused) {
      if (entry.intersectionRatio < .05) tour.hidden = tour.paused = true;
      else if (tour.hidden && inView) { tour.hidden = tour.paused = false; tour.last = performance.now(); }
      updateTransport();
    }
  }, { threshold: [0, .05, .55] });
  function onMotionChange() {
    if (reduce.matches) stopTour();
    updateTransport();
    animate();
  }
  reduce.addEventListener('change', onMotionChange);
  setLang(opts.lang);
  if (opts.autoplay !== false) observer.observe(scene);

  return {
    setLang,
    destroy() {
      stopTour(true);
      observer.disconnect();
      clearTimeout(startTimer);
      cancelAnimationFrame(raf);
      reduce.removeEventListener('change', onMotionChange);
      root.remove();
    },
  };
}
