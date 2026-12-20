// Fig. 4 · fig_32_boundaries.pdf. The animation uses the three crossings of
// two conventional layer boundaries. No scene assets or data requests.
const COPY = {
  en: {
    title: 'Functional expansion across layers in mobile manipulation',
    all: 'All 3', play: 'Play', pause: 'Pause', replay: 'Replay', beat: 'Beat',
    layers: ['Planning', 'Acting', 'Controlling'],
    names: ['Planning agent', 'Learned policy', 'Whole-body controller'],
    base: ['Reason, plan, and revise', 'Predict motion', 'Track motion targets', 'Maintain balance'],
    // Keep punctuation and conjunctions outside the mechanism chips.
    roles: [
      '<strong>Predict motion</strong> <span>via <b>tools</b> or <b>code</b></span>',
      '<strong>Reason, plan, and revise</strong> <span>via <i><b>CoT</b>,</i> <i><b>memory</b>,</i> or <b>search</b></span>',
      '<strong>Predict motion</strong> <span>via <i><b>optimization</b>,</i> <i><b>RL</b>,</i> or <b>motion priors</b></span>',
    ],
  },
  zh: {
    title: '移动操作中的跨层功能扩展',
    all: '全部', play: '播放', pause: '暂停', replay: '重播', beat: '步骤',
    layers: ['规划', '动作生成', '实时控制'],
    names: ['规划智能体', '学习策略', '全身控制器'],
    base: ['推理、规划与修正', '预测运动', '跟踪运动目标', '保持平衡'],
    roles: [
      '<span>通过<b>工具</b>或<b>代码</b></span><strong>预测运动</strong>',
      '<span>通过<i><b>思维链（CoT）</b>、</i><b>记忆</b>或<b>搜索</b></span><strong>进行推理、规划与修正</strong>',
      '<span>通过<i><b>优化</b>、</i><b>强化学习（RL）策略</b>或<b>运动先验</b></span><strong>预测运动</strong>',
    ],
  },
};

// Compact SVG primitives traced from the vector figure (drawings 15–64).
const icons = [
  '<rect x="11" y="2" width="10" height="8" rx="2"/><path d="M16 10v7M6 22v-5h20v5"/><rect x="2" y="22" width="8" height="8" rx="1.5"/><rect x="22" y="22" width="8" height="8" rx="1.5"/>',
  '<path d="M5 7l11 9-11 8M5 7l11-3 11 7-11 5 11 6-11 6-11-4M16 4v24"/><g fill="currentColor"><circle cx="5" cy="7" r="2.2"/><circle cx="5" cy="24" r="2.2"/><circle cx="16" cy="4" r="2.2"/><circle cx="16" cy="16" r="2.2"/><circle cx="16" cy="28" r="2.2"/><circle cx="27" cy="11" r="2.2"/><circle cx="27" cy="22" r="2.2"/></g>',
  '<path d="M3 14a13 13 0 0 1 22-9l4 5m0-8v8h-8M29 18a13 13 0 0 1-22 9l-4-5m0 8v-8h8"/><circle cx="16" cy="16" r="4"/>',
  '<path d="M5 16h22"/><g fill="var(--box)"><rect x="1" y="12" width="8" height="8" rx="1.5"/><rect x="12" y="12" width="8" height="8" rx="1.5"/><rect x="23" y="12" width="8" height="8" rx="1.5"/></g>',
  `<g fill="var(--box)">
    <path d="M686 159.3l2-15.5h7l2 15.5zM687.4 151.6h8.6"/>
    <g fill="var(--fx-lobe)">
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
    <path d="M692.4 128.7l14.1 10.9 16.9-7.1" fill="none" stroke="var(--box)" stroke-width="2.5"/>
    <circle cx="692.4" cy="128.7" r="3.8" fill="var(--fx-lobe)"/><circle cx="706.5" cy="139.6" r="3.1"/><circle cx="723.4" cy="132.5" r="2.5"/>
    <path d="M725.9 131.7l4.9-2 4.2-3.9 3.9 1.5m-8.1 2.4 4.9 2.7 3.9-1.4" fill="none"/>
    <g stroke="var(--acting)" fill="none">
      <path d="M717.5 172h46m-21-42.2q20 1.1 27 17.8" stroke-dasharray="4 3"/>
      <path d="M758.3 168.1l6.3 3.9-6.3 3.9M765.2 144l5 5 2.2-6.2"/>
      <circle cx="771" cy="156.2" r="5.1"/><circle cx="771" cy="156.2" r="1.6" fill="var(--acting)" stroke="none"/>
    </g>
  </g>`,
  '<circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="1.5" fill="currentColor"/><path d="M16 2v7M16 23v7M2 16h7M23 16h7"/>',
  '<path d="M6 28h20M16 3v25M4 8h24M5.5 8l-4 9h8zM26.5 8l-4 9h8z"/>',
];

function icon(i) {
  return `<svg class="fx-icon" aria-hidden="true" viewBox="${i === 4 ? '666 98 114 85' : '0 0 32 32'}"
    fill="none" stroke="currentColor" stroke-width="${i === 4 ? 1.7 : 2.2}"
    stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg>`;
}

const STEPS = [0, 1, 2];
const ARROWS = ['↓', '↑', '↑'];
const BEAT = 2800, REVEAL = 620, END = 3 * BEAT, LOOP = END + 2200;

function nativeRole(i) {
  return `<span class="fx-base">${icon(i + 3)}<span data-base="${i}"></span></span>`;
}

function row(i) {
  return `<button type="button" class="fx-row" data-step="${i}">
    <span class="fx-native">
      <span class="fx-key">${icon(i)}<span><strong></strong><em></em></span></span>
      ${nativeRole(i)}${i === 2 ? nativeRole(3) : ''}
    </span>
    <span class="fx-zone">
      <span class="fx-target" aria-hidden="true"></span>
      <svg aria-hidden="true" class="fx-seam" width="100%" height="4">
        <line x1="0" x2="100%" y1="2" y2="2" stroke-dasharray="8 6"/>
      </svg>
      <span class="fx-lobe">
        <svg class="fx-membrane" aria-hidden="true" viewBox="0 0 400 100" preserveAspectRatio="none">
          <path vector-effect="non-scaling-stroke"/>
        </svg>
        <svg class="fx-arrow" aria-hidden="true" viewBox="-26 -44 52 88">
          <circle r="12" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <path fill="currentColor" stroke="var(--box)" stroke-width="2.7" stroke-linejoin="round"/>
        </svg>
        <span class="fx-role"></span>
      </span>
    </span>
  </button>`;
}

function markup() {
  return `<div class="ifig-bar">
    <div class="ifig-group fx-steps" role="group">
      <button type="button" class="ifig-chip" data-step="3"></button>
      ${STEPS.map(i => `<button type="button" class="ifig-chip" data-step="${i}">
        <span class="ifig-dot"></span><span class="fx-name"></span><span class="fx-number">${i + 1}</span>${ARROWS[i]}
      </button>`).join('')}
    </div>
    <div class="ifig-group fx-transport">
      <span class="fx-counter"></span>
      <button type="button" class="ifig-btn fx-play">
        <svg viewBox="0 0 14 14" width="12" height="12" fill="currentColor" aria-hidden="true">
          <path class="fx-stop" d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z"/><path class="fx-start" d="M2 1l11 6-11 6z"/>
        </svg><span></span>
      </button>
      <button type="button" class="ifig-btn fx-replay">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2.5 4.5A6 6 0 1 1 2 9M2.5 1v4h4"/>
        </svg><span></span>
      </button>
    </div>
  </div>
  <div class="fx-board">${STEPS.map(row).join('')}</div>
  <div class="fx-rail">
    ${STEPS.map(i => `<button type="button" data-step="${i}" class="fx-summary">
      <span class="fx-head">0${i + 1} · <span></span> ${ARROWS[i]}</span>
      <span class="fx-description"></span>
    </button>`).join('')}
  </div>`;
}

const clamp = n => Math.max(0, Math.min(1, n));
// Invert the time coordinate of cubic-bezier(.22,1,.36,1).
function ease(t) {
  if (t <= 0 || t >= 1) return clamp(t);
  let x = t;
  for (let j = 0; j < 4; j++) {
    x -= (((.58 * x - .24) * x + .66) * x - t) / ((1.74 * x - .48) * x + .66);
  }
  return 1 - (1 - x) ** 3;
}

function drawCrossing(parts, amount, age, emphasis) {
  // Skip DOM writes between reveals and through the final hold.
  age = Math.max(0, Math.min(age, 780));
  if (parts.age === age && parts.amount === amount && parts.emphasis === emphasis) return;
  Object.assign(parts, { age, amount, emphasis });
  const { lobe, arrow, ring, membrane, title, methods, target } = parts;
  // Only the pocket and solid arrow flex. The dashed seam stays in place.
  const h = (100 * amount).toFixed(2);
  membrane.setAttribute('d', `M0 0C32 0 19 ${h} 57 ${h}H343C381 ${h} 368 0 400 0`);
  const tip = 35 * amount;
  arrow.setAttribute('d', `M-8 -36H8V${tip - 24}H20L0 ${tip}L-20 ${tip - 24}H-8Z`);
  const pulse = clamp((age - 120) / 480);
  ring.setAttribute('r', 12 + pulse * 10);
  ring.style.opacity = age < 120 ? 0 : .4 * (1 - pulse);
  target.style.opacity = 1 - amount;
  lobe.style.opacity = Math.min(1, amount * 3);
  lobe.style.pointerEvents = amount > .9 ? 'auto' : 'none';
  lobe.style.setProperty('--fx-emphasis', emphasis);
  const rise = ease((age - 175) / 400) * amount;
  const chips = ease((age - 330) / 450) * amount;
  title.style.opacity = rise;
  title.style.transform = `translateY(${(1 - rise) * 9}px)`;
  methods.style.opacity = chips;
  methods.style.transform = `translateY(${(1 - chips) * 7}px)`;
}

export function mount(container, opts = {}) {
  const root = document.createElement('div');
  root.className = 'ifig-fig4expand';
  root.setAttribute('role', 'group');
  root.innerHTML = markup();
  container.append(root);
  const find = s => root.querySelector(s);
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const toggle = find('.fx-play');
  const pills = [...root.querySelectorAll('.ifig-chip')];
  const rows = [...root.querySelectorAll('.fx-row')].map(el => ({
    el,
    target: el.querySelector('.fx-target'),
    lobe: el.querySelector('.fx-lobe'), role: el.querySelector('.fx-role'),
    arrow: el.querySelector('.fx-arrow path'), ring: el.querySelector('.fx-arrow circle'),
    membrane: el.querySelector('.fx-membrane path'),
  }));
  const selection = [...root.querySelectorAll('[data-step]')];
  const summary = [...root.querySelectorAll('.fx-summary')];

  let reduced = media.matches || !!opts.reducedMotion;
  let running = !reduced && opts.autoplay !== false;
  let elapsed = running ? 0 : END;
  let entered = false, visible = false, held = false, repeat = false;
  let frame = 0, previous = null, selected = -1, pinned = running ? null : 3, copy;

  function updateControls() {
    toggle.setAttribute('aria-pressed', String(running));
    toggle.querySelector('span').textContent = running ? copy.pause : copy.play;
    find('.fx-counter').textContent = selected === 3 ? '' : `${copy.beat} ${selected + 1} / 3`;
    root.classList.toggle('fx-static', reduced);
  }

  function paint() {
    const step = pinned ?? Math.min(3, Math.floor(elapsed / BEAT));
    if (step !== selected) {
      selected = step;
      for (const button of selection) {
        button.setAttribute('aria-pressed', String(Number(button.dataset.step) === step));
      }
      updateControls();
    }
    const start = elapsed < 240 && pinned === null;
    const reset = start && repeat;
    root.style.setProperty('--fx-datum', start && !repeat ? ease(elapsed / 240) : 1);
    rows.forEach((parts, i) => {
      const age = pinned !== null ? BEAT : elapsed - (i * BEAT || 240);
      const amount = reset ? 1 - ease(elapsed / 240) : ease(age / REVEAL);
      let focus = step === 3 || step === i ? 1 : .62;
      if (pinned === null && step < 3) {
        if (i === step - 1) focus = 1 - .38 * ease((elapsed % BEAT) / 260);
        if (elapsed > END - 260) focus += (1 - focus) * ease((elapsed - END + 260) / 260);
      }
      drawCrossing(parts, amount, reset ? BEAT : age, focus);
      summary[i].style.setProperty('--fx-progress', pinned !== null ? Number(i === pinned || pinned === 3) : clamp(elapsed / BEAT - i));
    });
  }

  function tick(now) {
    if (previous !== null) elapsed += now - previous;
    previous = now;
    if (elapsed >= LOOP) {
      elapsed %= LOOP;
      repeat = true;
    }
    paint();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const active = running && entered && visible && !held && !document.hidden;
    if (active && !frame) frame = requestAnimationFrame(tick);
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = null;
    }
  }

  function pause() {
    running = false;
    sync();
    updateControls();
  }

  function play() {
    if (reduced) return;
    if (pinned !== null) {
      elapsed = pinned === 3 ? 0 : pinned * BEAT + 1050;
      pinned = null;
    }
    entered = running = true;
    held = false;
    paint();
    updateControls();
    sync();
  }

  function focusStep(index) {
    pinned = index;
    pause();
    paint();
  }

  function replay() {
    if (reduced) return focusStep(3);
    elapsed = 0;
    pinned = previous = null;
    repeat = false;
    play();
  }

  function setLang(lang) {
    const zh = lang === 'zh' || lang === 'zh-CN';
    copy = zh ? COPY.zh : COPY.en;
    root.lang = zh ? 'zh-CN' : 'en';
    root.setAttribute('aria-label', copy.title);
    find('.fx-steps').setAttribute('aria-label', copy.title);
    pills[0].textContent = copy.all;
    find('.fx-replay span').textContent = copy.replay;
    for (const node of root.querySelectorAll('[data-base]')) node.textContent = copy.base[node.dataset.base];
    rows.forEach((parts, i) => {
      const { el, role } = parts;
      const name = copy.names[i];
      pills[i + 1].querySelector('.fx-name').textContent = name;
      pills[i + 1].setAttribute('aria-label', `${name} ${ARROWS[i]}`);
      el.querySelector('.fx-key strong').textContent = name;
      el.querySelector('.fx-key em').textContent = copy.layers[i];
      parts.target.textContent = copy.layers[i === 1 ? 0 : 1];
      parts.age = null;
      role.innerHTML = copy.roles[i];
      const base = i === 2 ? copy.base.slice(2).join(' · ') : copy.base[i];
      el.setAttribute('aria-label', `${name} · ${copy.layers[i]} · ${base} ${ARROWS[i]} ${parts.target.textContent} · ${role.textContent}`);
      parts.title = role.querySelector('strong');
      parts.methods = role.querySelector('span');
      summary[i].querySelector('.fx-head span').textContent = name;
      summary[i].querySelector('.fx-description').textContent = role.textContent;
    });
    paint();
    updateControls();
  }

  function motionChange() {
    reduced = media.matches || !!opts.reducedMotion;
    if (reduced) focusStep(3);
    else updateControls();
  }

  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button === toggle) running ? pause() : play();
    else if (button.matches('.fx-replay')) replay();
    else focusStep(Number(button.dataset.step));
  });
  find('.fx-steps').addEventListener('keydown', event => {
    const index = pills.indexOf(event.target);
    const next = { ArrowRight: (index + 1) % 4, ArrowLeft: (index + 3) % 4, Home: 0, End: 3 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    pills[next].focus();
    pills[next].click();
  });
  // Only deliberate mouse movement over the diagram holds the loop. Scrolling
  // past with a stationary cursor must not strand the first frame.
  const board = find('.fx-board');
  board.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && hover.matches && running && !held) {
      held = true;
      sync();
    }
  });
  board.addEventListener('pointerleave', () => {
    held = false;
    sync();
  });

  setLang(opts.lang);
  media.addEventListener('change', motionChange);
  document.addEventListener('visibilitychange', sync);
  const observer = new IntersectionObserver(entries => {
    const { intersectionRatio } = entries[entries.length - 1];
    if (intersectionRatio >= .28) entered = true;
    visible = intersectionRatio >= .05;
    if (!visible) held = false;
    sync();
  }, { threshold: [0, .05, .28], rootMargin: '0px 0px -8% 0px' });
  observer.observe(root);

  return {
    setLang, play, pause, replay,
    destroy() {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      media.removeEventListener('change', motionChange);
      visible = running = false;
      sync();
      root.remove();
    },
  };
}
