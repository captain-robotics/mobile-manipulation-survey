// Fig. 14. The page owns the hit targets, PAC filters, tooltip and paper modal.
const sweep = 5400, pop = 260, cycle = 6500;
const clamp = n => Math.min(1, Math.max(0, n));
const ease = p => 1 - (1 - clamp(p)) ** 3;
const bezier = (t, a, b) => 3 * t * (1-t) * ((1-t) * a + t * b) + t ** 3;
function inverse(x, a, b) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 18; ++i) {
    const mid = (lo + hi) / 2;
    if (bezier(mid, a, b) < x) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}
// cubic-bezier(.35, 0, .25, 1). Its inverse also dates each logo's entrance.
const distanceAt = ms => ms >= sweep ? 1 : ms <= 0 ? 0 : bezier(inverse(ms / sweep, .35, .25), 0, 1);
const timeAt = pos => bezier(inverse(pos, 0, 1), .35, .25) * sweep;
// The latest month's releases keep twinkling once the curve has grown,
// with the same star grammar and R9 §B13 timing as the December works in Fig. 2:
// long period, short twinkle, golden-ratio phases so only ~2 stars peak at once.
const PERIOD = 7200, TWINKLE = 1200, GOLDEN = .6180339887;
// Lit star (R6 spec B.1): soft corona, diagonal sub-rays, main rays and a white
// pinpoint core. fig.css drives every layer from one --lit value (0 rest … 1 peak).
const rays = 'M0 -11 Q.95 -.95 11 0 Q.95 .95 0 11 Q-.95 .95 -11 0 Q-.95 -.95 0 -11Z';
const subRays = 'M0 -7 Q.7 -.7 7 0 Q.7 .7 0 7 Q-.7 .7 -7 0 Q-.7 -.7 0 -7Z';
const litStar = '<circle class="star-halo" r="15" fill="url(#ig14-star-halo)"/>' +
  '<path class="star-rays-sub" d="' + subRays + '"/><path class="star-rays" d="' + rays + '"/>' +
  '<circle class="star-core" r="2.2"/>';
// The arrowhead rides the growing tip; drawn along +x with the curve's end
// tucked into its notch (about 2x the printed head; SVG units scale with the figure).
const head = 'M8.6 0 L-10.4 -8.7 Q-6.1 -3.8 -6.1 0 Q-6.1 3.8 -10.4 8.7Z';
const TANGENT = 9;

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

export function mount(stage, opts = {}) {
  const root = stage.closest('figure');
  const toolbar = opts.toolbar || root.querySelector('.timeline-toolbar');
  const overlay = stage.querySelector('.timeline-overlay');
  const scroll = stage.closest('.timeline-scroll');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const life = new AbortController();
  const {signal} = life;
  const listen = (el, event, fn) => el.addEventListener(event, fn, {signal});
  const reduced = () => media.matches || opts.reducedMotion === true;
  let lang = opts.lang, paused = opts.autoplay === false, visible = false, entered = false;
  let following = true, hovering = false, focused = false, frame = 0, last;
  let elapsed = reduced() ? sweep : 0, scrubbing = false, revealedThrough = 0;
  let art, trace, trail, gradient, length, arrow, tip, bead, releases, marks, eras, boundaries, region;
  let previousCount, previousEra, previousPos, latest = [], latestMonth = '', settled = null;
  const t = (en, zh) => lang === 'zh' ? zh : en;

  const bar = document.createElement('div');
  bar.className = 'ig-bar ifig-group';
  bar.innerHTML = `<div class="ig-hud"><span class="ig-period"></span><b></b><span class="ig-count"></span></div>
    <button type="button" class="ifig-btn ig-play"></button>
    <button type="button" class="ifig-btn ig-replay"></button>`;
  const period = bar.querySelector('.ig-period'), date = bar.querySelector('b');
  const count = bar.querySelector('.ig-count'), playBtn = bar.querySelector('.ig-play');
  const replayBtn = bar.querySelector('.ig-replay');
  let decKey;
  const foot = document.createElement('div');
  foot.className = 'ig-foot';
  foot.innerHTML = `<div class="ig-eras"><span></span><span></span><span></span></div>
    <div class="ig-track">2022<input type="range" min="0" max="10000" step="1">2026</div>
    <span class="ig-dec-key" aria-hidden="true"><svg viewBox="-12 -12 24 24" width="15" height="15" aria-hidden="true"><path class="star-rays" d="${rays}"/><circle class="star-core" r="2.1"/></svg><span></span></span>`;
  decKey = foot.querySelector('.ig-dec-key');
  const range = foot.querySelector('input'), legend = [...foot.querySelector('.ig-eras').children];
  const names = () => t(['Early', 'Expansion', 'Surge'], ['早期', '扩展期', '爆发期']);
  const eraAt = pos => pos < boundaries[0] ? 0 : pos < boundaries[1] ? 1 : 2;

  function transport() {
    playBtn.disabled = replayBtn.disabled = reduced();
    playBtn.textContent = paused || reduced() ? t('Play','播放') : t('Pause','暂停');
    replayBtn.textContent = t('↻ Replay','↻ 重播');
    playBtn.title = replayBtn.title = reduced() ? t('Reduced motion','已减少动态效果') : '';
  }

  function label() {
    if (!art) return;
    transport();
    const titles = names();
    const years = ['2022–2024','2025','2026'];
    eras.forEach((el, i) => {
      const line = el.querySelector('text:last-child tspan');
      // Replacing explicit per-character x coordinates lets Chinese typeset naturally.
      line.setAttribute('x', line.getAttribute('x').split(' ')[0]);
      line.textContent = titles[i];
      const total = releases.filter(r => eraAt(r.at) === i).length;
      const year = document.createElement('i');
      year.textContent = '(' + years[i] + ')';
      legend[i].replaceChildren(titles[i] + ' · ' + total + ' ', year);
    });
    count.title = t('Releases', '已发布条目');
    if (latest.length) {
      decKey.querySelector('span').textContent = latestMonth + ' · ' + latest.length;
      decKey.title = t('Latest releases (' + latestMonth + ')', '最新发布（' + latestMonth.replace('.', ' 年 ') + ' 月）');
    }
    range.setAttribute('aria-label',t('Explore releases by date', '按时间浏览发布条目'));
    previousEra = previousCount = null;
    draw();
  }

  // App re-renders may replace links or change only their spotlight classes.
  function mirror() {
    const links = new Map([...overlay.querySelectorAll('.tl-node')].map(a => [a.dataset.paperId, a]));
    releases.forEach(r => {
      r.link = links.get(r.el.dataset.paper);
      r.link?.classList.toggle('ig-pending', !r.shown);
      r.el.classList.toggle('is-active', !!r.link?.matches('.is-active'));
      r.el.classList.toggle('is-dimmed', !!r.link?.matches('.is-dimmed:not(.is-active)'));
    });
  }
  const watch = new MutationObserver(events => {
    if (events.some(e => e.target === overlay || e.target.matches('.tl-node'))) mirror();
  });

  function position(el, pos) {
    const point = trace.getPointAtLength(length * pos);
    el.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
    return point;
  }

  // Orient the arrowhead along the curve's tangent at the drawn length.
  function aim(pos) {
    const at = pos * length;
    const back = trace.getPointAtLength(Math.max(0, at - TANGENT));
    const front = trace.getPointAtLength(Math.min(length, Math.max(at, TANGENT)));
    const point = trace.getPointAtLength(at);
    const angle = Math.atan2(front.y - back.y, front.x - back.x) * 180 / Math.PI;
    arrow.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ') rotate(' + angle + ')');
  }

  function draw() {
    if (!art) return;
    const pos = distanceAt(elapsed);
    settle(pos >= 1);
    if (previousPos === 1 && pos === 1 && previousCount != null) return;
    const era = eraAt(pos);
    const instant = scrubbing || reduced();
    let n = 0;
    for (const r of releases) {
      const shown = pos >= r.at;
      if (shown) n++;
      if (shown !== r.shown) {
        r.link?.classList.toggle('ig-pending', !shown);
        r.el.classList.toggle('ig-veiled', !shown);
        r.shown = shown;
      }
      const p = !shown ? 0 : instant || r.at <= revealedThrough ? 1 : ease((elapsed-r.time)/pop);
      if (r.progress !== p) {
        r.el.style.opacity = .14 + .86 * p;
        r.el.style.transform = p > 0 && p < 1 ? 'scale(' + (.9 + p*.1) + ')' : '';
        r.progress = p;
      }
    }
    if (previousEra !== era) {
      period.textContent = names()[era];
      eras.forEach((el,i) => {
        el.classList.toggle('is-passed',i <= era);
        legend[i].classList.toggle('is-now',i === era);
      });
    }
    if (previousCount !== n || previousEra !== era) {
      const current = releases[n-1]?.el.dataset.released;
      const year = ['2022','2025','2026'][era];
      date.textContent = current && current.slice(0,4) >= year ? current : year;
      count.textContent = n + ' / ' + releases.length;
      range.setAttribute('aria-valuetext', [period.textContent, date.textContent, count.textContent,
        t('releases','项发布')].join(' · '));
      previousCount = n;
      previousEra = era;
    }
    for (const mark of marks) {
      const active = pos >= mark.at;
      if (active !== mark.active) {
        mark.el.classList.toggle('is-passed',active);
        mark.active = active;
      }
    }
    trace.style.strokeDashoffset = (1-pos) * length;
    aim(pos);
    tip.style.opacity = instant ? 0 : clamp((1-pos)*160);
    const point = position(tip,pos);
    // Paint only the last 28 units. The same x occurs on multiple arms,
    // so an unrestricted gradient would highlight earlier years too.
    const start = pos*length - 28;
    trail.style.opacity = tip.style.opacity;
    if (pos < 1 && !instant) {
      const from = trace.getPointAtLength(Math.max(0,start));
      trail.style.strokeDashoffset = -start;
      gradient.setAttribute('x1',from.x);
      gradient.setAttribute('y1',from.y);
      gradient.setAttribute('x2',point.x);
      gradient.setAttribute('y2',point.y);
    }
    if (pos < 1 || instant) bead.style.opacity = 0;
    if (following && !reduced() && region.extra > 0) {
      scroll.scrollLeft = Math.max(0, Math.min(region.extra, region.width * point.x / 1296 - region.window/2));
    }
    range.value = Math.round(pos * 10000);
    range.style.setProperty('--ig-at', pos*100 + '%');
    previousPos = pos;
  }

  function settle(done) {
    if (settled === done || !latest.length) return;
    settled = done;
    art.classList.toggle('ig-settled', done);
    // Toggle visibility only, so neither the toolbar nor the scrubber reflows.
    decKey.classList.toggle('is-visible', done);
    decKey.setAttribute('aria-hidden', String(!done));
    if (done) twinkle(reduced() ? null : Math.max(0, elapsed - sweep));
  }

  function twinkle(idle) {
    latest.forEach((d, i) => {
      const age = idle == null ? PERIOD : (idle + PERIOD - (i * GOLDEN) % 1 * PERIOD) % PERIOD;
      const u = age / TWINKLE;
      // Reduced motion holds a calm, steady star (§B13).
      const light = idle == null ? .35 : u >= 1 ? 0 : Math.sin(Math.PI * u) ** 2;
      if (d.light === light) return;
      d.light = light;
      d.star.style.setProperty('--lit', light.toFixed(3));
      d.outline.style.opacity = idle == null ? 0 : 'calc(var(--star-outline-op-peak) * ' + light.toFixed(3) + ')';
    });
  }

  function tick(now) {
    const dt = last == null ? 0 : Math.min(80, now-last);
    last = now;
    elapsed += dt;
    draw();
    if (elapsed >= sweep) {
      const progress = ((elapsed-sweep) % cycle) / cycle;
      position(bead,progress);
      bead.style.opacity = .47 * clamp(Math.min(progress, 1-progress)*16);
      twinkle(elapsed - sweep);
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    if (!art) return;
    const run = visible && entered && !document.hidden && !paused && !hovering && !focused && !reduced();
    if (run && !frame) frame = requestAnimationFrame(tick);
    if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = null;
    }
    transport();
    // Exposed for the R9 in-view check: idle = frame 0, never started.
    root.dataset.motion = reduced() ? 'static' : !entered ? 'idle'
      : elapsed >= sweep ? 'done' : frame ? 'run' : 'pause';
    root.dataset.motionT = Math.round(Math.min(elapsed, sweep));
  }

  function pause() { paused = true; sync(); }
  function play() {
    if (reduced()) return;
    paused = false;
    entered = true;
    scrubbing = false;
    sync();
  }
  function replay() {
    elapsed = reduced() ? sweep : 0;
    following = true;
    revealedThrough = 0;
    last = null;
    scrubbing = false;
    draw();
    play();
  }

  function seek(pos) {
    pause();
    scrubbing = true;
    revealedThrough = pos;
    elapsed = pos >= 1 ? sweep : pos <= 0 ? 0 : timeAt(pos);
    draw();
  }

  // §C: hold the curve at frame 0 until the reader reaches it; pause off-screen and
  // resume (never restart) on the way back. The gate is attached in setup().
  let observe = null;
  function measure() {
    const width = stage.clientWidth;
    region = {width, window: scroll.clientWidth, extra: width - scroll.clientWidth};
  }
  const resize = new ResizeObserver(measure);

  function setup(svg) {
    releases = [...svg.querySelectorAll('.ig-release')].map(el => ({
      el, at: +el.dataset.at, time: timeAt(+el.dataset.at)
    }));
    marks = [...svg.querySelectorAll('.ig-mark')].map(el => ({el,at:+el.dataset.at}));
    boundaries = ['2025','2026'].map(y => marks.find(m => m.el.dataset.mark === y).at);
    eras = [...svg.querySelectorAll('.ig-era')];
    trace = svg.querySelector('.ig-trace');
    const printed = svg.querySelector('.ig-arrow');
    if (!trace || !printed || !releases.length || eras.length !== 3) throw Error('Invalid industry figure');
    const ns = 'http://www.w3.org/2000/svg';
    gradient = document.createElementNS(ns,'linearGradient');
    gradient.id = 'ig14-tail';
    gradient.setAttribute('gradientUnits','userSpaceOnUse');
    gradient.innerHTML = '<stop offset="0" stop-opacity="0"/><stop offset="1"/>';
    svg.querySelector('defs').append(gradient);
    // Star corona; stop colours come from the --star-* tokens in fig.css.
    const halo = document.createElementNS(ns,'radialGradient');
    halo.id = 'ig14-star-halo';
    halo.innerHTML = '<stop offset="0" class="star-halo-c0"/><stop offset=".46" class="star-halo-c1"/>' +
      '<stop offset="1" class="star-halo-c2"/>';
    svg.querySelector('defs').append(halo);
    trail = trace.cloneNode(false);
    trail.setAttribute('class','ig-trail');
    trail.setAttribute('stroke','url(#ig14-tail)');
    trace.after(trail);
    tip = document.createElementNS(ns,'g');
    tip.classList.add('ig-tip');
    tip.innerHTML = '<circle r="14"/><circle r="6.5"/>';
    bead = document.createElementNS(ns,'circle');
    bead.classList.add('ig-bead');
    bead.setAttribute('r','4.5');
    // Replace the printed end-only arrow with one that is always present.
    arrow = document.createElementNS(ns,'path');
    arrow.setAttribute('class','ig-head');
    arrow.setAttribute('d',head);
    printed.remove();
    svg.append(tip,arrow,bead);
    art = svg;
    overlay.before(art);
    // Mark the most recent month once the figure is in the DOM, so getBBox works.
    latestMonth = releases.reduce((m, r) => r.el.dataset.released > m ? r.el.dataset.released : m, '');
    latest = releases.filter(r => r.el.dataset.released === latestMonth).map(r => {
      const box = r.el.getBBox();
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', 'ig-dec');
      const outline = document.createElementNS(ns, 'rect');
      outline.setAttribute('class', 'ig-dec-outline');
      Object.entries({x: box.x - 4, y: box.y - 3, width: box.width + 8, height: box.height + 6, rx: 6, opacity: 0})
        .forEach(([k, v]) => outline.setAttribute(k, v));
      const pin = document.createElementNS(ns, 'g');
      pin.setAttribute('transform', 'translate(' + Math.min(1290, box.x + box.width + 3) + ' ' + (box.y - 2) + ')');
      const star = document.createElementNS(ns, 'g');
      star.setAttribute('class', 'lit-star');
      star.innerHTML = litStar;
      pin.append(star);
      g.append(outline, pin);
      r.el.append(g);
      return {star, outline, light: null};
    });
    toolbar.append(bar);
    scroll.after(foot);
    root.classList.add('ifig-fig14grow');
    length = trace.getTotalLength();
    trail.style.strokeDasharray = '28 ' + (length+1);
    trace.style.strokeDasharray = length + ' ' + (length+1);
    measure();
    mirror();
    label();
    watch.observe(overlay, {subtree:true,childList:true,attributes:true,attributeFilter:['class']});
    resize.observe(scroll);
    observe = viewGate(scroll, inView => {
      visible = inView;
      if (inView) entered = true;
      sync();
    });
    sync();
    listen(playBtn,'click',() => paused ? play() : pause());
    listen(replayBtn,'click',replay);
    listen(range,'input',() => seek(+range.value/10000));
    listen(range,'keydown', e => {
      if (e.key === ' ') {
        e.preventDefault();
        return paused ? play() : pause();
      }
      if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const forward = ['ArrowRight','ArrowUp'].includes(e.key);
      const pos = +range.value/10000;
      const stops = releases.map(r => r.at);
      const next = forward ? stops.find(x => x > pos+.0001) ?? 1 :
        stops.reverse().find(x => x < pos-.0001) ?? 0;
      seek(next === 0 ? 0 : next+.00003);
    });
    listen(scroll,'pointerdown',() => { following = false; });
    listen(scroll,'wheel',e => { if (e.deltaX || e.shiftKey) following = false; });
    listen(overlay,'pointerover',e => {
      if (e.pointerType !== 'touch' && e.target.closest('.tl-node')) { hovering = true; sync(); }
    });
    listen(overlay,'pointerout',e => {
      if (!e.relatedTarget?.closest?.('.tl-node')) { hovering = false; sync(); }
    });
    listen(overlay,'focusin',() => { focused = true; following = false; sync(); });
    listen(overlay,'focusout',() => { focused = false; sync(); });
    listen(media,'change',() => {
      if (reduced()) { elapsed = sweep; draw(); bead.style.opacity = 0; twinkle(null); }
      sync();
    });
    listen(document,'visibilitychange', sync);
  }

  function destroy() {
    life.abort();
    observe?.disconnect();
    resize.disconnect();
    watch.disconnect();
    cancelAnimationFrame(frame);
    overlay.querySelectorAll('.ig-pending').forEach(a => a.classList.remove('ig-pending'));
    art?.remove();
    art = null;
    bar.remove();
    foot.remove();
    root.classList.remove('ifig-fig14grow');
  }

  fetch(new URL('./industry.svg?v=20261222-r13', import.meta.url), {signal})
    .then(res => {
      if (!res.ok) throw Error('Industry figure unavailable');
      return res.text();
    }).then(text => {
      if (!signal.aborted) setup(document.importNode(new DOMParser().parseFromString(text,'image/svg+xml').documentElement,true));
    }).catch(error => {
      if (signal.aborted) return;
      destroy();
      console.warn('[fig14grow]', error);
    });

  return {play, pause, replay, destroy, setLang(value) { lang = value; label(); }};
}
