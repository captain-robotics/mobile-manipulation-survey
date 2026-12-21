import { acquisitionClips } from './clips.js';

// Fig. 6 · ratings (L/M/H in AXES order) and crop rectangles from the approved fig6.
const SOURCES = [
  {
    id: 'teleop', source: 'Robot Teleoperation',
    title: ['Robot teleop.', '机器人遥操作'], short: ['Teleop', '遥操作'],
    lines: ['Robot<br>teleop.', '机器人<br>遥操作'],
    ratings: 'LHHLL',
    examples: [
      ['VR / gamepad', 'VR / 手柄', 776, 135, 347, 168],
      ['Leader–follower', '主从遥操作', 1144, 135, 347, 168],
      ['MoCap control', '动捕控制', 1512, 135, 347, 168],
    ],
  },
  {
    id: 'sensorized', source: 'Sensorized Demonstrations',
    title: ['Sensorized demos', '传感器示教'], short: ['Sensorized', '传感器示教'],
    lines: ['Sensorized<br>demos', '传感器示教'],
    ratings: 'MHMHM',
    examples: [
      ['Wearable camera', '可穿戴相机', 776, 423, 255, 168],
      ['Handheld gripper', '手持夹爪', 1052, 423, 255, 168],
      ['Hand interface', '手部接口', 1328, 423, 255, 168],
      ['Body tracking', '全身追踪', 1604, 423, 255, 168],
    ],
  },
  {
    id: 'human', source: 'Human Videos',
    title: ['Human videos', '人类视频'], short: ['Human', '人类视频'],
    lines: ['Human videos', '人类视频'],
    ratings: 'HMLMH',
    examples: [
      ['Egocentric', '第一人称', 776, 710, 347, 168],
      ['Exocentric', '第三人称', 1144, 710, 347, 168],
      ['Web video', '网络视频', 1512, 710, 347, 168],
    ],
  },
  {
    id: 'sim', source: 'Simulation Data',
    title: ['Simulation', '仿真数据'], short: ['Simulation', '仿真'],
    lines: ['Simulation', '仿真数据'],
    ratings: 'HLHMM',
    examples: [
      ['Real-to-sim', '实景转仿真', 776, 997, 347, 168],
      ['Procedural scenes', '程序化场景', 1144, 997, 347, 168],
      ['World model', '世界模型', 1512, 997, 347, 168],
    ],
  },
];

const AXES = [
  ['Scalability', '可扩展性'], ['Physical fidelity', '物理保真度'],
  ['Robot alignment', '机器人对齐度'], ['Reusability', '可复用性'], ['Diversity', '多样性'],
];
const shapes = [
  'M-4 0a4 4 0 1 1 8 0a4 4 0 1 1 -8 0',
  'M0 -5L5 0 0 5 -5 0Z', 'M0 -5L5 4H-5Z', 'M-3.8 -3.8h7.6v7.6h-7.6Z',
];
const levels = 'LMH';
const clamp = x => Math.min(1, Math.max(0, x));
const marker = (i, x, y) =>
  `<path d="${shapes[i]}" class="mark" transform="translate(${x} ${y})"/>`;
const glyph = i =>
  `<svg viewBox="-7 -7 14 14" aria-hidden="true">${marker(i, 0, 0)}</svg>`;

// Cubic Bézier with both y control points at 1 (entrance) or with y1 = 0 (morph).
function ease(x, a = .22, b = .36, y1 = 1) {
  if (x <= 0 || x >= 1) return clamp(x);
  let lo = 0, hi = 1;
  for (let i = 0; i < 12; i++) {
    const t = (lo + hi) / 2, s = 1 - t;
    if (3 * s * s * t * a + 3 * s * t * t * b + t ** 3 < x) lo = t;
    else hi = t;
  }
  return 3 * (1-lo) ** 2 * lo * y1 + (3-2*lo) * lo ** 2;
}

function point(axis, level, shift = 0) {
  const angle = axis * Math.PI * .4 - Math.PI / 2;
  const c = Math.cos(angle), s = Math.sin(angle);
  return [200 + c * level * 38 - s * shift, 167 + s * level * 38 + c * shift];
}

const ring = level => AXES.map((_, a) => point(a, level)).join(' ');
// Retain the radial values and separate coincident markers only along the tangent.
const profiles = SOURCES.map(source => AXES.map((_, a) => {
  const rating = source.ratings[a];
  const peers = SOURCES.filter(s => s.ratings[a] === rating);
  return point(a, levels.indexOf(rating) + 1, (peers.indexOf(source) - (peers.length - 1) / 2) * 10);
}));

const INTRO = 1350;
const DWELL = 650;
const BEAT = 2800;
const MORPH = 460;
const LANDING = MORPH + 320;
// Frame 0 before the reader arrives (R9 §C.3): a faint scaffold, never a blank box.
const FLOOR = .16;

// The data pyramid is one square pyramid with a sharp apex, sliced into four
// tiers (R9 §B8) and pulled apart by a uniform 8-unit gap, so every tier's front
// edges lie on one unbroken slope: the front face widens linearly from a point
// to a 256-unit base. The apex rises 40 units above the first row (into the
// column's top padding) so the apex tier is tall enough to hold its 3-line label
// in its lower part, as in the paper figure. Tier 0 has no top bevel; the lower
// tiers keep a thin lit top bevel. A shaded right bevel (axonometric dx = .07 w,
// dy = .032 w) keeps the rear-right edge collinear too, while the front face stays
// flat so every label sits on an even tint. Each tier is its own SVG row aligned
// with its example strip, so the geometry is computed in the shared 296 x 112 frame
// (global pyramid y = row * vbH + local y).
const PYR = {
  vbW: 296, vbH: 112,
  cx: 132,
  halfTop: 0,
  halfBot: 128,
  // Local [y0, height] per tier inside its 112-unit row: the gap between tiers is 8.
  // Tier 0 starts at the apex, 40 units above its row (drawn with overflow visible).
  slices: [[-40, 148], [4, 104], [4, 104], [4, 104]],
  kx: 0.070,
  ky: 0.032,
  markerX: 283,
};
function pyramid(i) {
  const { vbW, vbH, cx, halfTop, halfBot, slices, kx, ky, markerX } = PYR;
  const [y0, height] = slices[i];
  const y1 = y0 + height;
  const apex = slices[0][0];
  const base = 3 * vbH + slices[3][0] + slices[3][1];
  const half = y => halfTop + (halfBot - halfTop) * (y - apex) / (base - apex);
  const w0 = half(i * vbH + y0), w1 = half(i * vbH + y1);
  const f = n => +n.toFixed(2);
  const L0 = f(cx - w0), R0 = f(cx + w0), L1 = f(cx - w1), R1 = f(cx + w1);
  const TLx = f(L0 + w0 * kx), TRx = f(R0 + w0 * kx), Ty = f(y0 - w0 * ky);
  const BRx = f(R1 + w1 * kx), By = f(y1 - w1 * ky);
  const mid = f(vbH / 2); // row centre, level with the example strip
  const start = f(TRx + (BRx - TRx) * (mid - Ty) / (By - Ty));
  const top = i ? `<path class="top" d="M${L0} ${y0}L${TLx} ${Ty}H${TRx}L${R0} ${y0}Z"/>` : '';
  const face = `M${L0} ${y0}H${R0}L${R1} ${y1}H${L1}Z`;
  const side = `M${R0} ${y0}L${TRx} ${Ty}L${BRx} ${By}L${R1} ${y1}Z`;
  const seams = i ? `M${L0} ${y0}H${R0}L${R1} ${y1}M${R0} ${y0}L${TRx} ${Ty}` : `M${R0} ${y0}L${R1} ${y1}`;
  const rim = i ? `M${L0} ${y0}L${TLx} ${Ty}H${TRx}L${BRx} ${By}L${R1} ${y1}H${L1}Z`
    : `M${cx} ${y0}L${BRx} ${By}L${R1} ${y1}H${L1}Z`;
  return `<svg viewBox="0 0 ${vbW} ${vbH}" preserveAspectRatio="none" aria-hidden="true">
    ${top}
    <path class="face" d="${face}"/>
    <path class="shade" d="${side}"/>
    <path class="seam" d="${seams}"/>
    <path class="rim" d="${rim}"/>
    <path class="line" pathLength="1" d="M${start} ${mid}H${vbW}"/>
    <circle class="bead" r="3.5" cx="${start}" cy="${mid}" style="--reach:${f(markerX - start)}px"/>
    ${marker(i, markerX, mid)}
  </svg>`;
}

export function mount(container, opts = {}) {
  const base = new URL(opts.siteRoot || './', document.baseURI);
  const image = new URL(opts.imageSrc || 'assets/figs/data-sources.webp', base);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const controller = new AbortController();
  const { signal } = controller;
  const root = document.createElement('div');
  root.className = 'ifig-fig6live';
  root.setAttribute('role', 'group');
  container.replaceChildren(root);
  const $ = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  let zh = opts.lang === 'zh', reduced = motion.matches, forceReduce = false;
  let paused = opts.autoplay === false, entered = false, visible = false, ready = false, failed = false;
  let frame = 0, lastTime = 0, intro = (reduced || paused) ? INTRO : 0, untilNext = DWELL;
  let active = -1, locked = null, axis = -1, hover = false, focused = false;
  let positions = null, from = null, tween = LANDING;
  let tiers, bands, web, overlay, marks, ratings, pulses, dialog;
  const t = ([en, cn]) => zh ? cn : en;
  const levelName = l => zh ? '低中高'[levels.indexOf(l)] : l;
  const label = i => t(tiers[i].title);
  const connection = navigator.connection;
  const clips = acquisitionClips(SOURCES, syncClips);
  let clipsInView = false;
  function allowVideo() {
    return !paused && !reduced && !document.hidden && !connection?.saveData;
  }
  function syncClips() {
    clips.update(active, allowVideo(), clipsInView, dialog?.open);
  }

  function crop([, , x, y, w, h]) {
    return `<svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true" class="crop">
      <image width="3200" height="1269"/></svg>`;
  }

  function band(s, i) {
    const table = `${t(['Table', '表'])} ${s.table}`;
    const section = `§${s.section}`;
    const dest = document.getElementById(s.section) ? '#' + s.section : '#tab-sources';
    return `<div class="band" data-tier="${i}">
      <button type="button" class="pyr" aria-label="${label(i)} · ${s.count}">
        ${pyramid(i)}
        <span class="pyr-text">${t(s.lines)}<b>${s.count}</b></span>
        <span class="mobile-scale">${glyph(i)}<b>${s.count}</b><span>${t(s.short)}</span></span>
      </button>
      <div class="strip">
        <div class="pictures" style="--cols:${s.examples.length}">
          ${s.examples.map((ex, j) => `<button class="photo" type="button" data-photo="${j}">
            <span class="clip" style="--phase:${j*900}ms">${crop(ex)}</span><span>${t(ex)}</span></button>`).join('')}
        </div>
        <div class="refs"><strong>${label(i)}</strong>
          <a href="${dest}" data-section>${section}</a>
          <a href="#datasets" data-table>${table}</a>
        </div>
      </div>
      <svg class="travel" viewBox="0 0 42 16" aria-hidden="true">
        <path d="M4 8H38"/><circle class="bead" cx="4" cy="8" r="3.5"/>
      </svg>
    </div>`;
  }

  function radar() {
    const titles = [[200, 24], [343, zh ? 112 : 98], [279, 293], [117, 293], [53, 113]];
    return `<svg viewBox="0 0 400 332" class="radar" role="group" aria-label="${t(['Qualitative comparison','定性对比'])}">
      <g class="web">
        ${[1,2,3].map(l => `<polygon points="${ring(l)}" pathLength="1"/>`).join('')}
        ${AXES.map((_, a) => `<path d="M200 167L${point(a, 3)}" pathLength="1"/>`).join('')}
      </g>
      <g class="profiles">
        ${profiles.map((profile, i) => `<g data-profile data-tier="${i}">
          <polygon points="${profile.join(' ')}"/>
          ${profile.map(p => marker(i, ...p)).join('')}
        </g>`).join('')}
        <g class="overlay"><polygon/>
          ${AXES.map(() => '<circle class="pulse" r="0"/><path class="mark"/>').join('')}
        </g>
      </g>
      ${[...levels].map((l,i) => `<text class="tick" x="181" y="${171-(i+1)*38}">${levelName(l)}</text>`).join('')}
      ${titles.map(([x,y], a) => {
        const lines = t(AXES[a]).split(' ');
        return `<g class="axis" role="button" tabindex="0" data-axis="${a}"
            aria-label="${t(AXES[a])} · ${tiers.map((s,i) => label(i)+' '+levelName(s.ratings[a])).join(' · ')}">
          <rect x="${x-45}" y="${y-15}" width="90" height="32" fill="transparent"/>
          ${lines.map((line,j) => `<text x="${x}" y="${y+15*j}">${line}${j === lines.length-1 ? '<tspan class="rating"></tspan>' : ''}</text>`).join('')}
        </g>`;
      }).join('')}
    </svg>`;
  }

  function render() {
    root.lang = zh ? 'zh-CN' : 'en';
    root.setAttribute('aria-label', t(['Data sources and their trade-offs', '数据来源及其权衡']));
    if (failed) {
      root.textContent = t(['Dataset catalog unavailable.', '暂时无法读取数据集目录。']);
      return;
    }
    if (!ready) return;
    const chip = (s,i,full = false) => `<button type="button" class="ifig-chip" data-tier="${i}">
      ${glyph(i)}${full ? label(i) : t(s.short)}${full ? '' : ` <span>${s.count}</span>`}</button>`;
    root.innerHTML = `<div class="ifig-bar">
      <div class="ifig-group selectors">
        <button class="ifig-chip" data-tier="-1" type="button">${t(['All','全部'])} ${tiers.reduce((n,s)=>n+s.count,0)}</button>
        ${tiers.map((s,i)=>chip(s,i)).join('')}
      </div>
      <div class="ifig-group transport">
        <button type="button" class="ifig-btn" data-replay>↻ ${t(['Replay','重播'])}</button>
        <button type="button" class="ifig-btn" data-play></button>
      </div>
    </div>
    <div class="comparison">
      <div class="examples">
        <div class="heads">
          <span>${t(['Data sources','数据来源'])}</span>
          <span>${t(['Acquisition examples','采集示例'])}</span>
          <span>${t(['In this survey','文中对应'])}</span>
        </div>
        <div class="bands">${tiers.map(band).join('')}</div>
      </div>
      <div class="chart">
        <div class="heads">${t(['Qualitative comparison','定性对比'])}<span>${t(['L / M / H','低 / 中 / 高'])}</span></div>
        <div class="legend">${tiers.map((s,i)=>chip(s,i,true)).join('')}</div>
        ${radar()}
        <div class="scale"></div>
      </div>
    </div>
    <dialog><div class="detail"><button class="ifig-btn" type="button" data-close>${t(['Close','关闭'])} ×</button>
      <div class="detail-media"></div><strong></strong>
      <div class="clip-attribution" hidden>
        <span class="clip-match"></span>
        <a class="clip-credit" target="_blank" rel="noopener noreferrer"></a>
        <span class="clip-note" hidden>${t(['Paper figure still available via Inspect.', '可点击「放大查看」查看论文原图。'])}</span>
      </div></div></dialog>`;
    dialog = $('dialog');
    dialog.addEventListener('close', () => {
      clips.closeDetail();
      sync();
    });
    all('.crop image').forEach(img => img.setAttribute('href', image.href));
    bands = all('.band').map(el => ({
      el, pyr: el.querySelector('.pyr'), counts: el.querySelectorAll('b'),
      line: el.querySelector('.line'), strip: el.querySelector('.strip'), photos: el.querySelectorAll('.photo'),
    }));
    clips.bind(bands, zh ? 'zh' : 'en');
    web = $('.radar');
    overlay = $('.overlay');
    marks = all('.overlay .mark');
    ratings = all('.rating');
    pulses = all('.overlay .pulse');
    entrance();
    highlight();
    sync();
  }

  function entrance() {
    bands.forEach(({pyr, counts, line, strip, photos}, i) => {
      const ms = intro - (3-i)*110;
      const k = ease(ms/390);
      pyr.style.opacity = FLOOR + (1 - FLOOR) * k;
      pyr.style.translate = `0 ${14*(1-k)}px`;
      line.style.strokeDashoffset = 1 - ease((ms-90)/315);
      const value = String(Math.round(tiers[i].count * clamp(ms/400)));
      counts.forEach(el => { if (el.textContent !== value) el.textContent = value; });
      strip.style.opacity = FLOOR + (1 - FLOOR) * ease((ms-150)/330);
      photos.forEach((photo, j) => {
        const f = ease((ms-190-j*52)/325);
        photo.style.opacity = FLOOR + (1 - FLOOR) * f;
        photo.style.transform = `translateX(${8*(f-1)}px)`;
      });
    });
    web.style.opacity = FLOOR + (1 - FLOOR) * ease((intro-520)/350);
    web.style.setProperty('--draw', 1 - ease((intro-520)/490));
    web.style.setProperty('--grow', .08 + .92*ease((intro-720)/575));
  }

  function highlight() {
    const focus = active >= 0;
    all('.ifig-chip,.band,[data-profile]').forEach(el => {
      const selected = Number(el.dataset.tier) === active;
      el.classList.toggle('selected', selected);
      el.classList.toggle('dim', focus && !selected);
      const button = el.matches('button') ? el : el.querySelector('.pyr');
      if (button) button.setAttribute('aria-pressed', selected);
    });
    bands.forEach(({el},i) => {
      el.classList.toggle('shown', i === (focus ? active : 0));
    });
    all('.axis').forEach((el,a) => el.setAttribute('aria-pressed', a === axis));
    all('.web path').forEach((el,a) => el.classList.toggle('compare', a === axis));
    const scale = $('.scale');
    scale.classList.toggle('compare', axis >= 0);
    scale.innerHTML = axis >= 0
      ? tiers.map((s,i) => `<span data-tier="${i}">${glyph(i)}${t(s.short)} <b>${levelName(s.ratings[axis])}</b></span>`).join('')
      : [t(['Low','低']),t(['Medium','中']),t(['High','高'])].map((v,i) =>
          `<span><b>${levels[i]}</b> ${v}</span>`).join('');
    overlay.style.display = focus ? '' : 'none';
    web.dataset.tint = active;
    ratings.forEach((el,a) => {
      el.textContent = focus ? ' · ' + levelName(tiers[active].ratings[a]) : '';
    });
    if (focus) {
      marks.forEach(el => el.setAttribute('d', shapes[active]));
      morph();
    }
    syncClips();
  }

  function morph() {
    const progress = ease(tween/MORPH, .4, .2, 0);
    const target = profiles[active];
    positions = target.map((p,i) => p.map((v,j) => from[i][j]*(1-progress) + v*progress));
    overlay.firstElementChild.setAttribute('points', positions.join(' '));
    marks.forEach((el,i) => el.setAttribute('transform', `translate(${positions[i]})`));
    web.style.setProperty('--rating-opacity', clamp((tween-290)/170));
    const landing = clamp((tween-MORPH)/(LANDING-MORPH));
    pulses.forEach((el,a) => {
      const high = tiers[active].ratings[a] === 'H';
      el.setAttribute('opacity', high && landing > 0 ? (1-landing)*.85 : 0);
      el.setAttribute('r', 5+landing*11);
      el.setAttribute('cx', target[a][0]);
      el.setAttribute('cy', target[a][1]);
    });
  }

  function select(i, a = -1, instant = false) {
    if (intro < INTRO) { intro = INTRO; entrance(); }
    if (i === active && a === axis && !instant) return;
    from = positions || (i >= 0 ? profiles[i].map(p => p.map((v,j) => (v + [200,167][j])/2)) : null);
    tween = (instant || reduced || paused || i < 0) ? LANDING : 0;
    active = i;
    axis = a;
    highlight();
  }

  function tick(time) {
    frame = 0;
    const dt = lastTime ? Math.min(80, time - lastTime) : 0;
    lastTime = time;
    if (intro < INTRO) {
      intro = Math.min(INTRO,intro + dt);
      entrance();
    } else if (locked === null && !hover && !focused) {
      untilNext -= dt;
      if (untilNext <= 0) {
        select(active < 0 ? 3 : active-1);
        untilNext = BEAT;
      }
    }
    if (tween < LANDING) { tween = Math.min(LANDING, tween + dt); morph(); }
    if (intro < INTRO || tween < LANDING || (locked === null && !hover && !focused)) frame = requestAnimationFrame(tick);
    else lastTime = 0;
  }

  function sync() {
    if (!ready || signal.aborted) return;
    syncClips();
    const run = entered && visible && !paused && !reduced && !document.hidden && !dialog.open;
    root.classList.toggle('running', run);
    root.classList.toggle('reduced', reduced);
    const btn = $('[data-play]');
    btn.disabled = reduced;
    btn.setAttribute('aria-pressed', paused || reduced);
    btn.textContent = (paused || reduced) ? t(['▶ Play', '▶ 播放']) : t(['Ⅱ Pause', 'Ⅱ 暂停']);
    if (!run) {
      cancelAnimationFrame(frame);
      frame = lastTime = 0;
    } else if (!frame) frame = requestAnimationFrame(tick);
  }

  function play() {
    paused = false;
    entered = true;
    locked = null;
    untilNext = DWELL;
    sync();
  }
  function pause() { paused = true; sync(); }
  function replay() {
    hover = focused = false;
    if (ready) select(-1, -1, true);
    positions = null;
    intro = reduced ? INTRO : 0;
    if (ready) entrance();
    play();
  }
  function updateMotion() {
    reduced = forceReduce || motion.matches;
    if (reduced) {
      intro = INTRO;
      locked = null;
      if (ready) { entrance(); select(-1, -1, true); }
    }
    sync();
  }

  // Preview a source on hover or keyboard focus, pin it on click. The transport
  // can always restart the guided tour. Touch taps never use synthesized hover.
  function target(el) {
    return el.closest('.band,.ifig-chip,[data-axis]');
  }
  function choose(el, pin = false) {
    entered = true; // an explicit selection counts as having entered the scene
    let i = el.hasAttribute('data-axis') ? -1 : Number(el.dataset.tier);
    let a = Number(el.dataset.axis ?? -1);
    if (pin) {
      const key = `${i}/${a}`;
      if (key === locked) i = a = -1;
      locked = i === -1 && a === -1 ? null : key;
    }
    select(i, a);
    untilNext = BEAT;
    sync();
  }
  root.addEventListener('pointerover', e => {
    const el = target(e.target);
    if (!el || !fine.matches || e.pointerType === 'touch' || el.contains(e.relatedTarget)) return;
    hover = true;
    if (locked === null) choose(el);
  });
  root.addEventListener('pointerout', e => {
    const el = target(e.target);
    if (!el || el.contains(e.relatedTarget)) return;
    hover = false;
    sync();
  });
  root.addEventListener('focusin', e => {
    const el = target(e.target);
    if (el && e.target.matches(':focus-visible')) { focused = true; choose(el); }
  });
  root.addEventListener('focusout', () => { focused = false; sync(); });
  root.addEventListener('keydown', e => {
    if (e.target.matches('.axis') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      choose(e.target, true);
    }
  });
  root.addEventListener('click', e => {
    const btn = e.target.closest('button,a');
    if (btn?.hasAttribute('data-play')) return paused ? play() : pause();
    if (btn?.hasAttribute('data-replay')) return replay();
    if (btn?.hasAttribute('data-close') || e.target === dialog) return dialog.close();
    const el = target(e.target);
    if (!el) return;
    const i = Number(el.dataset.tier), s = tiers[i];
    if (btn?.matches('a')) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = btn.getAttribute('href');
      if (btn.hasAttribute('data-table')) {
        const card = document.querySelector(`#datasetGroups .dataset-card[data-source="${s.source}"]`);
        if (card?.getAttribute('aria-expanded') === 'false') card.click();
      }
      opts.onNavigate?.({ href, event:e, source:s.id, section:s.section, table:s.table });
      return;
    }
    if (btn?.matches('.photo')) {
      const j = Number(btn.dataset.photo);
      const ex = s.examples[j];
      const caption = `${label(i)} · ${t(ex)}`;
      const slot = $('.detail-media');
      slot.classList.remove('with-clip');
      slot.innerHTML = crop(ex);
      $('.detail image').setAttribute('href', image.href);
      $('.detail strong').textContent = caption;
      dialog.setAttribute('aria-label', caption);
      dialog.showModal();
      choose(el);
      clips.openDetail(i,j,slot,$('.clip-attribution'),allowVideo() && clipsInView);
      return;
    }
    choose(el, true);
  });

  // R9 §C: the intro starts from frame 0 once the figure has stayed >= 35 % visible
  // (tall figures: >= 45 % of the viewport) for 120 ms, below the 56 px masthead.
  // Below 5 % it pauses; back in view it resumes from the paused frame.
  let arm = 0;
  const observer = new IntersectionObserver(entries => {
    // A scroll can deliver several threshold crossings in one batch; the newest entry is the current state.
    const entry = entries[entries.length - 1];
    if (!entry) return;
    const ratio = entry.intersectionRatio, h = entry.boundingClientRect.height;
    const need = h > .85 * innerHeight ? Math.min(.35, .45 * innerHeight / h) : .35;
    visible = ratio >= .05;
    clipsInView = ratio >= .15;
    if (entered || ratio < need) { clearTimeout(arm); arm = 0; }
    else if (!arm) arm = setTimeout(() => { arm = 0; entered = true; sync(); }, 120);
    sync();
  }, { rootMargin: '-56px 0px -8% 0px', threshold: Array.from({ length: 11 }, (_, i) => i / 20) });
  observer.observe(container);
  document.addEventListener('visibilitychange', sync, { signal });
  motion.addEventListener('change', updateMotion, { signal });
  connection?.addEventListener?.('change',syncClips,{signal});
  root.setAttribute('aria-busy','true');
  fetch(new URL('data/datasets-latest.json?v=20261221-sync', base), { signal })
    .then(res => res.json()).then(rows => {
      if (signal.aborted) return;
      tiers = SOURCES.map(s => {
        const records = rows.filter(d => d.source === s.id);
        const { tableNo, section } = records[0];
        return { ...s, count:records.length, table:tableNo, section };
      });
      ready = true;
      render();
      sync(); // visibility may have been reported while data was still loading
    }).catch(err => {
      if (signal.aborted) return;
      failed = true;
      ready = false;
      render();
      console.warn('Fig. 6', err);
    }).finally(() => root.removeAttribute('aria-busy'));

  return {
    play, pause, replay,
    setLang(lang) { zh = lang === 'zh'; hover = focused = false; render(); },
    setReducedMotion(value) { forceReduce = value; updateMotion(); },
    destroy() {
      clearTimeout(arm);
      clips.destroy();
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.remove();
    },
  };
}
