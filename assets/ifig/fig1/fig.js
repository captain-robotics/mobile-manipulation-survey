// Fig. 1 · Guided reading of the overview, Intro.pdf (2026-12-20).
import { chapters } from './narration.js';

const W = 3600, H = 2074;
const full = [0, 0, W, H];
// Left, top, right, bottom on intro-latest.webp. The frames include the
// small gutters around the source panels so the slight zoom preserves text.
const panels = {
  'q1.poor':           [[16, 156, 647, 789],     1, '#door-demo',            'Poor Stance',                 '站位不当'],
  'q1.planned':        [[16, 790, 647, 1423],    1, '#door-demo',            'Planned Stance',              '规划站位'],
  'q1.wider':          [[16, 1424, 647, 2058],   1, '#door-demo',            'Wider Pull',                 '更大幅度开门'],
  'q2.pac':            [[700, 238, 1612, 917],   3, '#framework',            'PAC & Functional Expansion',  'PAC 与功能扩展'],
  'q2.routes':         [[1623, 238, 2780, 917],  3, '#framework-generalists','Possible Routes',             '可能的路线'],
  'q2.data':           [[688, 1040, 1311, 2062], 4, '#data-sources',         'Data Sources',                '数据来源'],
  'q2.processing':     [[1312, 1040, 2059, 2062],4, '#data-processing',      'Processing & Observation',   '处理与观测'],
  'q2.representation': [[2070, 1040, 2786, 2062],5, '#representations',      'Representation & Embodiments','表示与本体'],
  'q3.benchmarks':     [[2815, 141, 3591, 805],  6, '#evaluation',           'Benchmarks & Evaluation',     '基准与评测'],
  'q3.applications':   [[2815, 806, 3591, 1420], 7, '#industry',             'Applications',               '应用'],
  'q3.challenges':     [[2815, 1421, 3591, 2066],8, '#frontiers',            'Open Challenges',            '开放挑战'],
  'all':               [full, null, null, 'Overview', '全景总览'],
};

const steps = chapters.flatMap(({id, title, steps}) => steps.map(line => {
  const [box, section, href, en, zh] = panels[line.region];
  return { ...line, chapter: id, title, box, section, href, label: { en, zh } };
}));
const last = steps.length - 1;
const starts = chapters.map(ch => steps.findIndex(step => step.chapter === ch.id));
const headings = [[0, 0, 669, 139], [670, 0, 2809, 139], [2810, 0, W, 139]];
const copy = {
  en: {
    name: 'Figure 1 guided overview', overview: 'Overview', chapters: ['When', 'How', 'What benefits'],
    intro: 'Mobile manipulation from a coordination perspective.',
    previous: 'Previous step', next: 'Next step', play: 'Play', pause: 'Pause', replay: 'Replay',
    jump: n => `Jump to §${n} →`, step: 'Step', tour: 'Guided tour',
  },
  zh: {
    name: '图 1 综述导览', overview: '全景总览', chapters: ['何时', '如何', '什么收益'],
    intro: '从协同视角看移动操作。',
    previous: '上一步', next: '下一步', play: '播放', pause: '暂停', replay: '重播',
    jump: n => `前往第 ${n} 节 →`, step: '步骤', tour: '分步导览',
  },
};

const two = n => String(n).padStart(2, '0');
const percent = (n, total) => `${100 * n / total}%`;
const clamp = p => Math.max(0, Math.min(1, p));

// Parametric cubic-bezier(.4, 0, .2, 1), shared by the aperture and zoom.
function morph(t) {
  if (t <= 0 || t >= 1) return clamp(t);
  let lo = 0, hi = 1;
  for (let i = 0; i < 12; ++i) {
    const u = (lo + hi) / 2;
    if (u * (1.2 + u * (-1.8 + 1.6 * u)) < t) lo = u;
    else hi = u;
  }
  return hi * hi * (3 - 2 * hi);
}

function button(parent, classes, onClick) {
  const el = document.createElement('button');
  el.className = classes;
  el.type = 'button';
  el.addEventListener('click', onClick);
  parent.append(el);
  return el;
}

let serial = 0;
export function mount(container, opts = {}) {
  const base = new URL(opts.siteRoot || './', document.baseURI);
  const imageSrc = new URL(opts.imageSrc || 'assets/figs/intro-latest.webp', base).href;
  const reduce = matchMedia(opts.reducedMotion ? 'all' : '(prefers-reduced-motion: reduce)');
  let reduced = reduce.matches;
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const uid = `fig1-tour-${++serial}`;
  const root = document.createElement('div');
  root.className = 'ifig-fig1';
  root.tabIndex = 0;
  root.setAttribute('role', 'group');
  root.setAttribute('aria-keyshortcuts', 'Space ArrowLeft ArrowRight');
  root.innerHTML = `
    <div class="ifig-bar">
      <div class="ifig-group f1-chapters"></div>
      <div class="ifig-group f1-transport">
        <span class="f1-counter"></span>
        <button type="button" class="ifig-btn icon-only f1-prev">←</button>
        <button type="button" class="ifig-btn f1-play"></button>
        <button type="button" class="ifig-btn icon-only f1-next">→</button>
        <button type="button" class="ifig-btn f1-replay"></button>
      </div>
    </div>
    <div class="f1-canvas">
      <img width="${W}" height="${H}" class="f1-base-img" alt="">
      <svg class="f1-overlay" aria-hidden="true" viewBox="0 0 ${W} ${H}">
        <defs>
          <mask id="${uid}-veil" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}">
            <path d="M0 0H${W}V${H}H0Z" fill="white"/>
            <rect id="${uid}-window" rx="32" vector-effect="non-scaling-stroke"/>
          </mask>
          <clipPath id="${uid}-crop"><use href="#${uid}-window"/></clipPath>
        </defs>
        <g class="f1-light" opacity="0">
          <rect class="f1-veil" width="${W}" height="${H}" mask="url(#${uid}-veil)"/>
          <g clip-path="url(#${uid}-crop)">
            <image width="${W}" height="${H}"/>
          </g>
          <use class="f1-frame" href="#${uid}-window" fill="none"/>
        </g>
      </svg>
      <span class="f1-tag" aria-hidden="true"></span>
    </div>
    <div class="ifig-readout f1-caption">
      <div class="f1-line">
        <div class="f1-script" aria-live="polite" aria-atomic="true">
          <div class="f1-meta"></div>
          <div class="f1-sentence"></div>
        </div>
        <a class="ifig-readout-link"></a>
      </div>
      <div class="f1-track"></div>
    </div>`;
  container.replaceChildren(root);
  const find = selector => root.querySelector(selector);
  const canvas = find('.f1-canvas');
  const img = find('img');
  const crop = find('image');
  const aperture = find('mask rect');
  const light = find('.f1-light');
  const tag = find('.f1-tag');
  const jump = find('.ifig-readout-link');
  const toggle = find('.f1-play');
  const prev = find('.f1-prev'), next = find('.f1-next'), restart = find('.f1-replay');
  const pills = find('.f1-chapters');
  const track = find('.f1-track');
  const overview = button(pills, 'ifig-chip', () => seek(-1));
  const ticks = [];
  const hits = [];
  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  let index = -1, fraction = 0, playing = false;
  let pending = opts.autoplay !== false && !reduced;
  let ratio = 0, raf = 0, previousTime = null, destroyed = false;
  let box = full, opacity = 0, zoom = 1, glide = null;

  const groups = chapters.map((chapter, c) => {
    const start = starts[c];
    const go = () => seek(start);
    const chip = button(pills, 'ifig-chip', go);
    chip.dataset.chapter = chapter.id;
    chip.innerHTML = '<i class="ifig-dot"></i><span></span><span></span>';
    watchHover(chip, start);
    const segment = document.createElement('div');
    segment.className = 'f1-segment';
    segment.dataset.chapter = chapter.id;
    segment.style.flexGrow = chapter.steps.length;
    const title = button(segment, 'f1-title', go);
    const rail = document.createElement('div');
    rail.className = 'f1-rail';
    segment.append(rail);
    track.append(segment);
    chapter.steps.forEach(({region}, j) => {
      const i = start + j;
      const tick = button(rail, 'f1-tick', () => seek(i));
      tick.dataset.region = region;
      tick.innerHTML = '<i></i>';
      ticks.push(tick);
    });
    return { chip, title, segment };
  });

  function navigate(i, event) {
    const step = steps[i];
    seek(i);
    const detail = {
      id: step.region, question: step.chapter, href: step.href,
      section: `§${step.section} ${step.label[lang]}`,
    };
    opts.onNavigate?.({ ...detail, event });
    root.dispatchEvent(new CustomEvent('fig1:navigate', { bubbles: true, detail }));
  }

  // A page can scroll under a parked pointer. Only intentional movement
  // across a fine pointer target should interrupt the tour.
  function watchHover(el, i) {
    let entered = false;
    el.addEventListener('pointermove', event => {
      if (entered || !hover.matches || event.pointerType === 'touch') return;
      entered = true;
      seek(i);
    });
    el.addEventListener('pointerleave', () => { entered = false; });
  }

  function hotspot(i, bounds, heading = false) {
    const [x, y, x2, y2] = bounds;
    const link = document.createElement('a');
    link.className = 'f1-hit';
    link.href = steps[i].href;
    link.dataset.region = heading ? steps[i].chapter : steps[i].region;
    Object.assign(link.style, {
      left: percent(x, W), top: percent(y, H),
      width: percent(x2 - x, W), height: percent(y2 - y, H),
    });
    watchHover(link, i);
    link.addEventListener('focus', () => {
      if (!link.matches(':focus-visible')) return;
      if (heading) seek(-1);
      else if (i === index) pause();
      else seek(i);
    });
    link.addEventListener('click', event => navigate(i, event));
    canvas.append(link);
    hits.push({ link, i, heading });
  }

  // Keep the three image headers navigable and extend the §3 and §4–5
  // hit areas through the shared section titles without enlarging the cutout.
  starts.forEach((i, c) => hotspot(i, headings[c], true));
  steps.forEach(({ box, region, section }, i) => {
    if (region === 'all') return;
    const hit = box.slice();
    if (section === 3) hit[1] = 141;
    if (section === 4 || section === 5) hit[1] = 945;
    hotspot(i, hit);
  });

  function draw() {
    const [x, y, right, bottom] = box;
    aperture.setAttribute('x', x);
    aperture.setAttribute('y', y);
    aperture.setAttribute('width', right - x);
    aperture.setAttribute('height', bottom - y);
    light.setAttribute('opacity', opacity);
    const dx = (1 - zoom) * (right + x) / 2;
    const dy = (1 - zoom) * (bottom + y) / 2;
    crop.setAttribute('transform', `matrix(${zoom} 0 0 ${zoom} ${dx} ${dy})`);
    tag.style.opacity = glide ? clamp((glide.ms - 360) / 160) * opacity : opacity;
  }

  function target(step) {
    const active = !!step?.href;
    const to = active ? step.box : full;
    tag.style.left = percent(to[0], W);
    tag.style.top = percent(to[1], H);
    if (reduced || !visible() || (box === to && !glide)) {
      glide = null;
      box = to;
      opacity = +active;
      zoom = active && !reduced ? 1.016 : 1;
    } else {
      glide = { from: box, to, opacity, zoom, end: +active, ms: 0 };
    }
    draw();
  }

  function move(dt) {
    const g = glide;
    g.ms += dt;
    const p = morph(g.ms / 520);
    box = p === 1 ? g.to : g.from.map((value, j) => value + (g.to[j] - value) * p);
    opacity = g.opacity + (g.end - g.opacity) * p;
    // The duplicate stays registered while traversing the paper, then lifts
    // locally by 1.6% once the moving window reaches its destination.
    zoom = 1 + (g.zoom - 1) * (1 - clamp(p * 4)) + .016 * g.end * clamp((p - .7) / .3);
    if (p === 1) glide = null;
    draw();
  }

  function progress() {
    if (index >= 0) ticks[index].firstChild.style.transform = `scaleX(${fraction})`;
  }

  function transport() {
    const t = copy[lang];
    const label = playing ? t.pause : t.play;
    toggle.hidden = reduced;
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.textContent = `${playing ? 'Ⅱ' : '▶'} ${label}`;
  }

  function render() {
    const t = copy[lang], step = steps[index];
    const active = !!step?.href;
    root.classList.toggle('is-reduced', reduced);
    root.dataset.chapter = step?.chapter || 'all';
    root.dataset.region = step?.region || 'all';
    overview.setAttribute('aria-pressed', String(!active));
    groups.forEach(({ chip, segment }, c) => {
      const current = step?.chapter === chapters[c].id;
      chip.setAttribute('aria-pressed', String(active && current));
      segment.classList.toggle('is-current', current);
    });
    ticks.forEach((tick, i) => {
      if (i === index) tick.setAttribute('aria-current', 'step');
      else tick.removeAttribute('aria-current');
      tick.firstChild.style.transform = `scaleX(${i < index ? 1 : 0})`;
    });
    progress();
    const count = `${two(index + 1)} / ${two(steps.length)}`;
    find('.f1-counter').textContent = step ? `${t.step} ${count}` : t.tour;
    const label = active ? `§${step.section} · ${step.label[lang]}` : t.overview;
    tag.textContent = active ? `§${step.section}` : '';
    find('.f1-meta').textContent = step
      ? `${count} · ${step.chapter.toUpperCase()} ${step.title[lang]} · ${label}`
      : t.name;
    find('.f1-sentence').textContent = step?.[lang] || t.intro;
    jump.hidden = !active;
    if (active) {
      jump.href = step.href;
      jump.textContent = t.jump(step.section);
    } else jump.removeAttribute('href');
    transport();
  }

  function setLang(value) {
    lang = value === 'zh' ? 'zh' : 'en';
    const t = copy[lang];
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    root.setAttribute('aria-label', t.name);
    overview.textContent = t.overview;
    img.alt = chapters.map(ch => ch.title[lang]).join(' ');
    prev.setAttribute('aria-label', t.previous);
    next.setAttribute('aria-label', t.next);
    restart.textContent = `↻ ${t.replay}`;
    restart.setAttribute('aria-label', t.replay);
    groups.forEach(({ chip, title }, c) => {
      const id = chapters[c].id.toUpperCase();
      chip.children[1].textContent = id;
      chip.children[2].textContent = `· ${t.chapters[c]}`;
      chip.setAttribute('aria-label', `${id} · ${chapters[c].title[lang]}`);
      title.textContent = `${'①②③'[c]} ${t.chapters[c]}`;
    });
    hits.forEach(({ link, i, heading }) => {
      const step = steps[i];
      const label = heading ? step.title[lang] : step.label[lang];
      link.setAttribute('aria-label', `${label} · ${t.jump(step.section)}`);
    });
    ticks.forEach((tick, i) => {
      const label = `${t.step} ${i + 1} · ${steps[i].label[lang]}`;
      tick.title = label;
      tick.setAttribute('aria-label', label);
    });
    render();
  }

  function visible() {
    return !destroyed && ratio >= .05 && !document.hidden;
  }

  function schedule() {
    if (visible() && !reduced && (playing || glide)) {
      if (!raf) raf = requestAnimationFrame(frame);
    } else {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      previousTime = null;
    }
  }

  function frame(now) {
    raf = 0;
    if (!visible() || reduced) return;
    const dt = previousTime === null ? 0 : Math.max(0, now - previousTime);
    previousTime = now;
    if (glide) move(dt);
    if (playing) {
      const duration = Math.max(2800, steps[index][lang].length * (lang === 'zh' ? 120 : 55));
      fraction = clamp(fraction + dt / duration);
      progress();
      if (fraction === 1) {
        if (index < last) seek(index + 1, true);
        else pause();
      }
    }
    schedule();
  }

  function seek(i, run = false) {
    pending = false;
    playing = run && !reduced;
    index = i;
    fraction = 0;
    previousTime = null;
    render();
    target(steps[index]);
    schedule();
  }

  function pause() {
    playing = pending = false;
    transport();
    schedule();
  }

  function play() {
    if (index === -1 || (index === last && fraction === 1)) return seek(0, true);
    if (reduced) return;
    playing = true;
    transport();
    schedule();
  }

  const replay = () => seek(0, true);
  const togglePlay = () => playing ? pause() : play();
  const forward = () => seek(index === last ? 0 : index + 1);
  const back = () => seek(index <= 0 ? last : index - 1);
  toggle.addEventListener('click', togglePlay);
  restart.addEventListener('click', replay);
  next.addEventListener('click', forward);
  prev.addEventListener('click', back);
  jump.addEventListener('click', event => navigate(index, event));
  root.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.isComposing) return;
    if (event.key === 'ArrowLeft') back();
    else if (event.key === 'ArrowRight') forward();
    else if (event.key === ' ' && !reduced) {
      if (!event.repeat) togglePlay();
    } else return;
    event.preventDefault();
    // Keep Enter on the newly selected destination and avoid a lingering
    // focus outline on a different region as the window moves.
    if (event.target.matches('.f1-hit, .ifig-readout-link')) {
      const selected = hits.find(hit => !hit.heading && hit.i === index);
      const focus = event.key === ' ' ? toggle : selected?.link || ticks[index];
      focus.focus({ preventScroll: true });
    }
  });

  function wake() {
    if (pending && visible() && ratio >= .28 && img.naturalWidth) replay();
    else schedule();
  }
  function onMotionChange(event) {
    reduced = event.matches;
    if (reduced) seek(-1);
    else {
      render();
      target(steps[index]);
    }
  }
  const observer = new IntersectionObserver(entries => {
    ratio = entries[entries.length - 1].intersectionRatio;
    wake();
  }, { threshold: [0, .05, .28] });

  img.addEventListener('load', wake, { once: true });
  img.src = imageSrc;
  crop.setAttribute('href', imageSrc);
  setLang(lang);
  observer.observe(root);
  document.addEventListener('visibilitychange', wake);
  reduce.addEventListener('change', onMotionChange);
  return {
    setLang, play, pause, replay,
    selectRegion(kind, id) {
      const aliases = { q1: 'q1.poor', boundaries: 'q2.routes', representations: 'q2.representation' };
      const i = kind === 'q'
        ? steps.findIndex(s => s.chapter === id)
        : steps.findIndex(s => s.region === (aliases[id] || id) || s.region.split('.')[1] === id);
      seek(i);
    },
    destroy() {
      destroyed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', wake);
      reduce.removeEventListener('change', onMotionChange);
      img.removeEventListener('load', wake);
      schedule();
      root.remove();
    },
  };
}
