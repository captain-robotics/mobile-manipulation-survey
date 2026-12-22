// Fig. 15 — applications in the figure, evidence in Appendix Table D.1.
import { domains, embodimentZh, taskZh } from './labels.js?v=20261222-r19';

const sectors = ['Everyday Services', 'Dynamic Interaction', 'Professional Operations'];
const statuses = ['Demo', 'Field trial', 'Deployed'];
const namesZh = {
  'Everyday Services': '日常服务', 'Dynamic Interaction': '动态交互', 'Professional Operations': '专业作业',
  Demo: '演示', 'Field trial': '现场试验', Deployed: '已部署',
};
const tour = ['Manufacturing', 'Logistics', 'Household', 'Sports', 'Construction & Field',
  'Retail', 'Food & Beverage', 'Public Spaces', 'Maintenance', 'Healthcare'];
const dwell = 3400;
const rise = [{opacity: 0, transform: 'translateY(10px)'}, {opacity: 1, transform: 'translateY(0)'}];
const ease = 'cubic-bezier(0.22, 1, 0.36, 1)';

function node(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (tag === 'button') el.type = 'button';
  if (text != null) el.textContent = text;
  return el;
}

// All viewports use one cached copy of the original. Slightly inset edges
// exclude the diagram's connectors and rounded corners on the outer panels.
function photo(src, domain, full = false) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  const image = document.createElementNS(ns, 'image');
  const [x, y, w, h] = domain.panel;
  const box = (!full && domain.action) || [x + 13, y + 6, w - 26, h - 12];
  svg.setAttribute('viewBox', box.join(' '));
  const align = ['Sports', 'Household', 'Public Spaces'].includes(domain.titleEn) ? 'xMax' : 'xMid';
  const vertical = ['Retail', 'Logistics', 'Sports', 'Manufacturing', 'Household'].includes(domain.titleEn)
    ? 'YMin' : 'YMid';
  svg.setAttribute('preserveAspectRatio', align + vertical + ' slice');
  svg.setAttribute('aria-hidden', 'true');
  image.setAttribute('width', 3600);
  image.setAttribute('height', 2182);
  image.setAttribute('href', src);
  svg.append(image);
  return svg;
}

// R9 §C viewport-start gate. on(true) once the figure has held ≥35% visible (tall
// figures: ≥45% of the viewport) for 120 ms; on(false) when it drops below 5%.
// The 56 px masthead and the bottom 8% of the viewport don't count as visible.
function viewGate(el, on) {
  let timer = 0, inView = false;
  const shown = () => {
    const r = el.getBoundingClientRect();
    return Math.max(0, Math.min(innerHeight * .92, r.bottom) - Math.max(56, r.top)) / Math.max(1, r.height);
  };
  const io = new IntersectionObserver(([e]) => {
    const h = e.boundingClientRect.height, vh = innerHeight;
    const need = h > .85 * vh ? Math.min(.35, .45 * vh / h) : .35;
    if (e.intersectionRatio >= need - 1e-3) {
      // Re-measure when the debounce ends: a late callback during a layout shift must
      // not start a figure that has already moved away.
      if (!inView && !timer) timer = setTimeout(() => {
        timer = 0;
        if (shown() < need - 1e-3) return;
        inView = true;
        on(true);
      }, 120);
      return;
    }
    clearTimeout(timer);
    timer = 0;
    if (inView && e.intersectionRatio < .05) { inView = false; on(false); }
  }, { rootMargin: '-56px 0px -8% 0px', threshold: [0, .05, .1, .15, .2, .25, .3, .35, .5] });
  io.observe(el);
  return { disconnect() { clearTimeout(timer); io.disconnect(); } };
}

export function mount(container, opts = {}) {
  const base = new URL(opts.siteRoot || './', document.baseURI);
  const src = new URL(opts.imageSrc || 'assets/figs/application.webp?v=20261222-r19', base).href;
  const life = new AbortController();
  const { signal } = life;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const root = node('div', 'ifig-fig14atlas');
  const $ = selector => root.querySelector(selector);
  const listen = (el, type, fn) => el.addEventListener(type, fn, {signal});
  const reduced = () => reduce.matches || opts.reducedMotion === true;
  let zh = opts.lang === 'zh';
  const t = (en, cn) => zh ? cn : en;
  const local = key => t(key, namesZh[key] || key);
  const systems = n => t(n + (n === 1 ? ' system' : ' systems'), n + ' 项系统');
  const title = d => t(d.titleEn, d.titleZh);
  const caption = d => t(d.taskEn, d.taskZh);

  let rows, tiles, ready = false;
  let sector = '', status = '', locked = null, spotlight = null, expanded = false;
  let visible = false, entered = false, over = false, focused = false;
  let paused = opts.autoplay === false, pending = !paused && !reduced();
  let entrance, clock;
  const motion = new Set();
  root.lang = t('en', 'zh-CN');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-busy', 'true');
  root.innerHTML = `
    <div class="ifig-bar">
      <div class="ifig-group atlas-sectors" role="group"></div>
      <div class="ifig-group atlas-statuses" role="group"></div>
      <div class="ifig-group atlas-transport">
        <button type="button" class="ifig-btn" data-action="reset"></button>
        <button type="button" class="ifig-btn" data-action="play"></button>
        <button type="button" class="ifig-btn" data-action="replay"></button>
      </div>
      <div class="atlas-tour">
        <span class="atlas-step"></span>
        <span class="atlas-track" aria-hidden="true"><i></i></span>
        <strong></strong>
      </div>
    </div>
    <div class="atlas-split">
      <div class="atlas-grid" role="group"></div>
      <div class="atlas-dossier">
        <div class="atlas-kicker"></div>
        <div class="atlas-heading" aria-atomic="true">
          <strong></strong><span></span>
        </div>
        <div class="atlas-mix" role="img"></div>
        <div class="atlas-legend" aria-hidden="true"></div>
        <div class="atlas-preview"></div>
        <div class="atlas-list" role="list"></div>
        <div class="atlas-footer">
          <button type="button" class="ifig-readout-link" data-action="more" hidden></button>
          <a class="ifig-readout-link" href="#applications"></a>
        </div>
      </div>
    </div>`;
  const grid = $('.atlas-grid'), list = $('.atlas-list'), heading = $('.atlas-heading');
  const mix = $('.atlas-mix'), preview = $('.atlas-preview'), more = $('[data-action="more"]');
  const playBtn = $('[data-action="play"]'), replayBtn = $('[data-action="replay"]');
  const link = $('.atlas-footer a');
  const tourLine = $('.atlas-tour'), step = $('.atlas-step'), track = $('.atlas-track i');
  const hero = new Image();
  hero.src = src;
  container.append(root);

  function badge(value) {
    const el = node('span', 'atlas-badge', local(value));
    el.dataset.level = statuses.indexOf(value);
    return el;
  }

  function filters(group, keys, kind, field) {
    for (const key of keys) {
      const button = node('button', 'ifig-chip');
      button.dataset[kind] = key;
      const count = key ? rows.filter(r => r[field] === key).length : rows.length;
      if (key) {
        button.dataset[kind === 'sector' ? 'band' : 'level'] = keys.indexOf(key) - (kind === 'sector' ? 1 : 0);
        button.append(node('span', 'ifig-dot'));
      }
      button.append(node('span', 'atlas-label'), node('span', 'atlas-n', count));
      group.append(button);
    }
  }

  function build() {
    filters($('.atlas-sectors'), ['', ...sectors], 'sector', 'sector');
    filters($('.atlas-statuses'), statuses, 'status', 'evidence');
    tiles = domains.map(d => {
      const records = rows.filter(r => r.application === d.tableApp);
      const featured = records.find(r => r.system === d.system);
      const el = node('button', 'atlas-tile');
      el.dataset.domain = d.tableApp;
      el.dataset.band = sectors.indexOf(featured.sector);
      const shot = node('span', 'atlas-shot');
      shot.append(photo(src, d));
      const count = node('span', 'atlas-count');
      count.append(node('span', 'ifig-dot'), node('span', '', records.length));
      const label = node('span', 'atlas-labels');
      label.append(node('strong'), node('span', 'atlas-model', d.system), badge(featured.evidence));
      const progress = node('span', 'atlas-progress');
      progress.setAttribute('aria-hidden', 'true');
      progress.append(node('i'));
      el.append(shot, count, label, progress);
      grid.append(el);
      return {...d, records, featured, el};
    });
    statuses.forEach((_, i) => {
      const segment = node('span');
      segment.dataset.level = i;
      mix.append(segment);
    });
  }

  function transport() {
    const stopped = paused || reduced();
    playBtn.textContent = stopped ? t('Play', '播放') : t('Pause', '暂停');
    playBtn.setAttribute('aria-pressed', String(stopped));
    playBtn.disabled = replayBtn.disabled = reduced();
    playBtn.title = replayBtn.title = reduced() ? t('Reduced motion', '已减少动态效果') : '';
    replayBtn.textContent = t('↻ Replay', '↻ 重播');
  }

  function labels() {
    root.lang = t('en', 'zh-CN');
    root.setAttribute('aria-label', t('Real-world applications', '实际应用'));
    $('.atlas-kicker').textContent = t('Field dossier · Appendix Table D.1', '应用档案 · 附录表 D.1');
    $('.atlas-sectors').setAttribute('aria-label', t('Sector', '领域'));
    $('.atlas-statuses').setAttribute('aria-label', t('Deployment status', '部署状态'));
    grid.setAttribute('aria-label', t('Application domains', '应用类别'));
    list.setAttribute('aria-label', t('Systems in Table D.1', '表 D.1 中的系统'));
    $('[data-action="reset"]').textContent = t('Reset', '重置');
    link.textContent = t('Open Appendix D →', '打开附录 D →');
    transport();
    if (!ready) {
      heading.firstElementChild.textContent = t('Loading Table D.1…', '正在加载表 D.1…');
      return;
    }
    root.querySelectorAll('.ifig-chip').forEach(el => {
      const key = el.dataset.sector ?? el.dataset.status;
      el.querySelector('.atlas-label').textContent = key ? local(key) : t('All', '全部');
    });
    for (const d of tiles) {
      const { el, featured, records } = d;
      el.querySelector('strong').textContent = title(d);
      el.querySelector('.atlas-badge').textContent = local(featured.evidence);
      el.title = d.system + ' · ' + caption(d);
      el.setAttribute('aria-label', [title(d), local(featured.sector), systems(records.length),
        d.system, local(featured.evidence), caption(d)].join(' · '));
    }
  }

  function rowItem(r) {
    const row = node('div', 'atlas-row');
    row.setAttribute('role', 'listitem');
    const button = node('button', 'atlas-entry');
    button.dataset.cite = r.citeId;
    const app = tiles.find(d => d.tableApp === r.application);
    button.append(node('strong', '', r.system), badge(r.evidence),
      node('span', 'atlas-meta', t(r.application, app.titleZh) + ' · ' + t(r.embodiment, embodimentZh[r.embodiment])),
      node('span', 'atlas-task', t(r.task, taskZh[r.task] || r.task)));
    button.title = t('View source', '查看来源') + ' · ' + r.system;
    row.append(button);
    return row;
  }

  function matches(r) {
    return (!sector || sector === r.sector) && (!status || status === r.evidence);
  }

  function options() {
    return tour.map(name => tiles.find(d => d.titleEn === name)).filter(d => d.records.some(matches));
  }

  function summary() {
    if (!ready) return;
    const choices = options();
    const at = choices.indexOf(spotlight);
    const manual = locked || reduced() || !choices.length || (paused && !spotlight);
    const label = manual ? t('Domains', '应用类别') : t('Tour', '巡览');
    const index = at < 0 ? '' : String(at + 1).padStart(2, '0') + ' / ';
    step.textContent = label + ' · ' + index + (locked ? 1 : choices.length);
    tourLine.lastElementChild.textContent = heading.firstElementChild.textContent;
  }

  function animate(el, frames, duration, delay = 0, easing = ease, fill = 'backwards') {
    const animation = el.animate(frames, {duration, delay, easing, fill});
    motion.add(animation);
    if (fill === 'backwards') animation.onfinish = () => motion.delete(animation);
    return animation;
  }

  function render(animateChange = true) {
    const active = locked || spotlight;
    const found = (active ? active.records : rows).filter(matches);
    const n = found.length;
    for (const {el, records} of tiles) {
      const selected = el.dataset.domain === locked?.tableApp;
      const match = records.some(matches) && (!locked || selected);
      el.setAttribute('aria-pressed', String(selected));
      el.classList.toggle('is-spot', el.dataset.domain === spotlight?.tableApp);
      el.classList.toggle('is-match', match && !!(sector || status));
      el.classList.toggle('is-muted', !match);
    }
    root.querySelectorAll('[data-sector]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sector === sector)));
    root.querySelectorAll('[data-status]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.status === status)));
    heading.setAttribute('aria-live', paused || reduced() ? 'polite' : 'off');
    heading.firstElementChild.textContent = active ? title(active) : local(sector || status) || t('All applications', '全部应用');
    heading.lastElementChild.textContent = systems(n);
    const counts = statuses.map(s => found.filter(r => r.evidence === s).length);
    const legend = $('.atlas-legend');
    legend.replaceChildren();
    counts.forEach((count, i) => {
      mix.children[i].style.width = (n ? count / n * 100 : 0) + '%';
      const key = node('span', '', local(statuses[i]) + ' ' + count);
      key.dataset.level = i;
      legend.append(key);
    });
    mix.setAttribute('aria-label', t('Deployment maturity mix', '部署成熟度分布') + ' · ' +
      Array.from(legend.children, el => el.textContent).join(', '));

    preview.replaceChildren();
    if (active) {
      const line = node('span', 'atlas-caption');
      // A deployed system in the same domain need not be the example in the photograph.
      if (status && status !== active.featured.evidence) {
        line.append(t('In figure', '图示案例') + ' · ', badge(active.featured.evidence), ' ');
      }
      line.append(node('strong', '', active.system), ' · ' + caption(active));
      preview.append(photo(src, active, true), line);
    }
    list.replaceChildren(...found.map(rowItem));
    if (!n) list.append(node('div', 'atlas-empty', t('No systems match these filters.', '没有符合筛选条件的系统。')));
    list.scrollTop = 0;
    list.classList.toggle('is-expanded', expanded);
    more.hidden = n <= 4;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? t('Show less ↑', '收起 ↑') : t('Show all ' + systems(n) + ' ↓', '显示全部 ' + systems(n) + ' ↓');
    summary();
    if (animateChange && visible && !reduced()) {
      if (spotlight) {
        animate(heading, rise, 260);
        animate(preview, rise, 260, 30);
        Array.from(list.children).forEach((row, i) => animate(row, rise, 260, 45 * i));
        animate(spotlight.el, [{transform:'translateY(0)'}, {transform:'translateY(-3px)', offset:.36},
          {transform:'translateY(0)'}], 560, 0, 'ease-in-out');
      } else {
        for (const el of [heading, preview, list]) animate(el, [{opacity: .1}, {opacity: 1}], 200);
      }
    }
  }

  // The toolbar line itself is the tour clock. Photo, tile line and dossier
  // share the same animation timeline, including hover and offscreen holds.
  function unschedule() {
    if (clock) { clock.onfinish = null; clock.cancel(); clock = null; }
    for (const a of motion) a.cancel();
    motion.clear();
  }

  function schedule() {
    const choices = options();
    if (!choices.length || (spotlight && choices.length === 1)) {
      paused = true;
      transport();
      summary();
      return;
    }
    const duration = spotlight ? dwell : 800;
    const fill = [{transform:'scaleX(0)'}, {transform:'scaleX(1)'}];
    clock = track.animate(fill, {duration, fill:'both'});
    if (spotlight) {
      const el = spotlight.el;
      animate(el.querySelector('.atlas-progress i'), fill, dwell, 0, 'linear', 'both');
      animate(el.querySelector('.atlas-shot svg'),
        [{transform:'scale(1)'}, {transform:'scale(1.06) translate(-1.4%, -.65%)'}],
        dwell, 0, 'ease-out', 'both');
    }
    for (const el of [heading, preview, list]) {
      animate(el, [{opacity:1,transform:'translateY(0)'}, {opacity:0,transform:'translateY(-6px)'}],
        140, duration - 140, 'ease-in', 'forwards');
    }
    clock.onfinish = advance;
  }

  function sync() {
    const inView = visible && !document.hidden;
    root.classList.toggle('is-still', !inView || reduced());
    transport();
    if (!ready) return;
    const playing = inView && !paused && !reduced();
    if (pending && entered && playing) reveal();
    const running = playing && entered && !pending && !entrance && !over && !focused && !locked;
    const update = (anim, run) => {
      if (anim.playState === 'finished') return;
      if (!run && anim.playState !== 'paused') anim.pause();
      else if (run && anim.playState === 'paused') anim.play();
    };
    if (entrance) entrance.forEach(a => update(a, playing));
    if (running && !clock) schedule();
    if (clock) update(clock, running);
    // Finish manual edits and incoming text on hover. Don't strand a reader
    // looking at an empty dossier during the very short outgoing fade.
    for (const a of motion) {
      const timing = a.effect.getTiming();
      const isExit = timing.fill === 'forwards';
      if (isExit && !running && a.currentTime >= timing.delay) {
        a.cancel();
        motion.delete(a);
      } else {
        update(a, timing.fill === 'backwards' ? inView : running);
      }
    }
    summary();
    // Exposed for the R9 in-view check: idle = first frame, not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced() ? 'static' : !entered || pending ? 'idle' : running ? 'run' : 'pause';
    host.dataset.motionT = spotlight ? options().indexOf(spotlight) : '';
  }

  function advance() {
    const choices = options();
    unschedule();
    if (!choices.length) return pause();
    spotlight = choices[(choices.indexOf(spotlight) + 1) % choices.length];
    render();
    sync();
  }

  function settle() {
    pending = false;
    root.classList.remove('is-waiting');
    entrance?.forEach(a => { a.onfinish = null; a.cancel(); });
    entrance = null;
    unschedule();
  }

  function reveal() {
    root.classList.remove('is-waiting');
    pending = false;
    entrance = [];
    const start = (el, keyframes, delay, duration) => {
      const anim = el.animate(keyframes, {delay, duration, easing: ease, fill: 'backwards'});
      entrance.push(anim);
      return anim;
    };
    tiles.forEach(({el}, i) => start(el, rise, i * 55, 320));
    start(mix, [{transform: 'scaleX(0)'}, {transform: 'scaleX(1)'}], 160, 480);
    start(heading, rise, 160, 320);
    Array.from(list.children).slice(0, 7).forEach((el, i) => start(el, rise, 375 + i * 45, 340));
    entrance.at(-1).onfinish = () => {
      entrance = null;
      sync();
    };
  }

  function pause() {
    paused = true;
    if (pending) settle();
    sync();
  }

  function play() {
    if (reduced()) return;
    paused = false;
    if (locked) { unschedule(); spotlight = locked; locked = null; render(false); }
    sync();
  }

  function reset(replay = false) {
    settle();
    sector = status = '';
    locked = spotlight = null;
    expanded = false;
    paused = !replay || reduced();
    pending = !paused;
    if (ready) render(!replay);
    root.classList.toggle('is-waiting', pending);
    sync();
  }

  function interact(button) {
    const data = button.dataset;
    if (data.action === 'play') return paused ? play() : pause();
    if (data.action === 'replay') return reset(true);
    if (data.action === 'reset') return reset();
    if (!ready) return;
    settle();
    paused = true;
    sync();
    if (data.cite) {
      if (typeof window.openPaperModal === 'function') window.openPaperModal(data.cite);
      else link.click();
      return;
    }
    if (data.action === 'more') {
      expanded = !expanded;
      render(false);
      return;
    }
    expanded = false;
    spotlight = null;
    if (data.domain) {
      const next = tiles.find(d => d.tableApp === data.domain);
      locked = locked === next ? null : next;
      if (locked && sector !== locked.featured.sector) sector = '';
      if (locked && !locked.records.some(matches)) status = '';
    } else if ('sector' in data) {
      sector = sector === data.sector ? '' : data.sector;
      locked = null;
    } else if (data.status) {
      status = status === data.status ? '' : data.status;
      if (locked && !locked.records.some(matches)) locked = null;
    }
    render();
  }

  listen(root, 'click', event => {
    const button = event.target.closest('button');
    if (button) interact(button);
  });
  listen(link, 'click', event => {
    if (opts.onApplicationsLink) opts.onApplicationsLink({event});
    else opts.onNavigate?.({href: '#applications', event});
  });
  listen(root, 'keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); reset(); return; }
    if (!e.target.matches('.atlas-tile')) return;
    const i = tiles.findIndex(d => d.el === e.target);
    const j = {ArrowLeft: i - 1, ArrowRight: i + 1, ArrowDown: i + 2, ArrowUp: i - 2}[e.key];
    if (j == null) return;
    e.preventDefault();
    tiles[j]?.el.focus();
  });

  // Transport retains focus after Play/Replay. Reading or exploring suspends the tour.
  listen(root, 'pointerover', e => {
    if (!fine.matches || e.pointerType === 'touch') return;
    const hover = !e.target.closest('.atlas-transport');
    if (over !== hover) { over = hover; sync(); }
  });
  listen(root, 'pointerleave', () => { over = false; sync(); });
  listen(root, 'focusin', e => { focused = !e.target.closest('.atlas-transport'); sync(); });
  listen(root, 'focusout', () => { focused = false; sync(); });
  listen(document, 'visibilitychange', sync);
  listen(reduce, 'change', () => {
    if (reduced()) {
      settle();
      if (spotlight) { spotlight = null; render(false); }
    }
    sync();
  });
  // §C: the atlas tour waits on its first frame until ≥35% has been in view for
  // 120 ms, pauses below 5%, and resumes the same sector on the way back.
  const observer = viewGate(root, inView => {
    visible = inView;
    if (inView) entered = true;
    sync();
  });

  labels();
  Promise.all([
    fetch(new URL('data/tables.json?v=20261222-r19', base), {signal}).then(res => {
      if (!res.ok) throw Error('Table D.1');
      return res.json();
    }),
    hero.decode().catch(() => root.classList.add('no-image')),
  ]).then(([data]) => {
    if (signal.aborted) return;
    rows = data.industry;
    build();
    ready = true;
    labels();
    render(false);
    root.classList.toggle('is-waiting', pending);
    root.setAttribute('aria-busy', 'false');
    sync();
  }).catch(err => {
    if (signal.aborted) return;
    root.setAttribute('aria-busy', 'false');
    heading.firstElementChild.textContent = t('Table D.1 unavailable', '无法加载表 D.1');
    console.warn('[fig14atlas]', err);
  });

  return {
    setLang(lang) {
      zh = lang === 'zh';
      labels();
      if (ready) { settle(); render(false); sync(); }
    },
    play, pause, replay() { reset(true); },
    destroy() {
      life.abort();
      observer.disconnect();
      settle();
      root.remove();
    },
  };
}
