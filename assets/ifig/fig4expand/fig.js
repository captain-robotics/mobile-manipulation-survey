// Fig. 4 · The tasks stay put. A boundary moves as one module takes on
// a neighbour's function. Indices follow the paper from top to bottom.
const COPY = {
  zh: {
    title: '移动操作中的跨层功能扩展',
    hint: '拖动分界线或点击模块，合并相邻两层。',
    undo: '反向拖动或再次点击，拆开两层。',
    snap: ['松手合并，规划智能体也能生成动作。', '松手合并，学习策略也能规划。', '松手合并，全身控制器也能生成动作。'],
    split: '松手还原三层。',
    reset: '还原三层',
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
    hint: 'Drag a boundary or tap a module to merge layers.',
    undo: 'Drag back or tap again to separate the layers.',
    snap: ['Release to let the planner predict motion.', 'Release to let the learned policy plan.', 'Release to let the controller predict motion.'],
    split: 'Release to restore all three layers.',
    reset: 'Reset layers',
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

function markup() {
  return `<div class="fx-toolbar">
    <span class="fx-help">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2v10m-3-7 3-3 3 3m-6 4 3 3 3-3M11 14V6a1.6 1.6 0 0 1 3.2 0v5l5.5 1.4q2 .5 1.6 3.4L20 22h-9l-4-5a1.7 1.7 0 0 1 2.4-2.4l1.6 1.2Z"/></svg>
      <span></span>
    </span>
    <button type="button" class="fx-reset">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v6h6M4 10a8.3 8.3 0 1 1 1 7"/></svg><span></span>
    </button>
  </div>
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
  const reset = root.querySelector('.fx-reset');
  const status = root.querySelector('.fx-status');
  const hint = root.querySelector('.fx-help span');
  const duties = all('.fx-duty');
  const methods = all('.fx-method');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let copy, drag, raf, lastTime, intro;
  let selected = -1, owner = 0, x = 500;
  let point = 0, edge = 0, speed = 0, edgeSpeed = 0;

  function showHint() {
    const ready = drag?.moved && drag.destination !== selected;
    const message = ready
      ? copy.snap[drag.destination] || copy.split
      : selected < 0 ? copy.hint : copy.undo;
    if (hint.textContent !== message) {
      hint.textContent = message;
      hint.dataset.tone = ready ? owner : '';
    }
  }

  function describe() {
    showHint();
    reset.disabled = selected < 0;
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
    reset.querySelector('span').textContent = copy.reset;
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

    layers.forEach((el, i) => {
      const y = (bounds[i] + bounds[i + 1]) * 50;
      const isTarget = i === target;
      const alpha = isTarget ? clamp(1 - p * 1.9) : 1;
      el.style.top = bounds[i] * 100 / 3 + '%';
      el.style.height = (bounds[i + 1] - bounds[i]) * 100 / 3 + '%';
      el.style.opacity = alpha;
      el.style.pointerEvents = alpha ? '' : 'none';
      const duty = i === owner && p > .5
        ? copy.layers.slice(Math.min(owner, target), Math.max(owner, target) + 1).join(' + ')
        : copy.layers[i];
      if (duties[i].textContent !== duty) duties[i].textContent = duty;
      const transfer = isTarget ? handover : 0;
      connect(links[i], y, i, alpha);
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
  reset.addEventListener('click', () => choose(-1));
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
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

  // One small tug hints at the interaction, leaving the original three layers
  // in place. Any input takes over immediately, even during the initial delay.
  let timer;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.intersectionRatio >= .55)) return;
    observer.disconnect();
    timer = setTimeout(() => {
      intro = true;
      animate();
      timer = setTimeout(stopIntro, 380);
    }, 750);
  }, { threshold: .55 });
  function stopIntro() {
    observer.disconnect();
    clearTimeout(timer);
    if (intro) {
      intro = false;
      animate();
    }
  }
  for (const event of ['pointerdown', 'focusin', 'keydown', 'click']) {
    root.addEventListener(event, stopIntro, { capture: true, once: true });
  }
  function onMotionChange() {
    stopIntro();
    animate();
  }
  reduce.addEventListener('change', onMotionChange);
  setLang(opts.lang);
  if (opts.autoplay !== false && !reduce.matches) observer.observe(scene);

  return {
    setLang,
    destroy() {
      stopIntro();
      cancelAnimationFrame(raf);
      reduce.removeEventListener('change', onMotionChange);
      root.remove();
    },
  };
}
