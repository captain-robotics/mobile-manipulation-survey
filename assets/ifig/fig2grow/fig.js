// R13: the 22 Dec paper figure is cropped to 1500 × 825.3855 (21 Dec: 1507.5 × 838.8;
// 20 Dec: 1440). buildArt checks the geometry file against these numbers and keeps the
// static figure on a mismatch.
const WIDTH = 1500, HEIGHT = 825.3855, SWEEP = 5200, END = 5600;
// R12 review item 6 ("想要3个树枝都一起动"): each trunk carries its own growing tip, all
// three locked to the same front. TIP_LAG puts the bud on the faint end of the 56-unit
// reveal feather, so it reads as the point where that trunk is being drawn.
const TIP_LAG = 14;
// Lit stars mark every paper from the newest month in the figure (review R9 item 6:
// all of December, not only the rightmost column). Months come from the `date`
// field in timeline-anim.json (the printed figure's date column), never from links.
// R9 §B13: a long period, short twinkle and golden-ratio phases keep only ~2–3 of
// the ~13 stars bright at once, without a wave sweeping down adjacent rows.
const PERIOD = 7200, TWINKLE = 1200, GOLDEN = .6180339887;
function newestMonth(nodes) {
  const month = n => String(n.date || '').slice(0, 7);
  const latest = nodes.map(month).sort().pop();
  return new Set(nodes.filter(n => latest && month(n) === latest).map(n => n.id));
}
const copy = {
  en: {
    play: 'Play', pause: 'Pause', replay: 'Replay', reset: 'Show all',
    scrub: 'Scrub timeline growth from 1994 to 2026',
    swipe: 'Swipe to explore 1994 → 2026',
    key: 'All 3 layers', star: 'Convergence milestone (all 3 layers)', dec: 'Dec 2026'
  },
  zh: {
    play: '播放', pause: '暂停', replay: '重播', reset: '显示全部',
    scrub: '拖动时间轴查看 1994 至 2026 演进过程',
    swipe: '左右滑动查看 1994 → 2026',
    key: '三层融合', star: '三层融合节点', dec: '2026 年 12 月'
  }
};

const clamp = t => Math.max(0, Math.min(1, t));
const cubic = (t, a, b) => 3*t*(1-t)*((1-t)*a + t*b) + t*t*t;
function ease(v, x1, y1, x2, y2) {
  if (v <= 0 || v >= 1) return clamp(v);
  let low = 0, high = 1;
  for (let i = 0; i < 18; i++) {
    const u = (low + high) / 2;
    if (cubic(u, x1, x2) < v) low = u;
    else high = u;
  }
  return cubic((low + high) / 2, y1, y2);
}
// Invert the same Bézier to compute exact arrival times at the paper's x coordinates.
const frontAt = t => WIDTH * ease(t / SWEEP, .32, 0, .20, 1);
const arrival = x => SWEEP * ease(x / WIDTH, 0, .32, 1, .20);
const pop = t => ease(t, .22, 1, .36, 1);
const glint = t => ease(t, .16, 1, .3, 1);
const translate = (x, y) => `translate(${x} ${y})`;
const spark = 'M0 -8 Q1.3 -1.3 8 0 Q1.3 1.3 0 8 Q-1.3 1.3 -8 0 Q-1.3 -1.3 0 -8Z';
// Lit star for the newest works (R6 spec B.1): corona, diagonal sub-rays, main
// rays and a white pinpoint core. fig.css drives every layer from one --lit value.
const rays = 'M0 -11 Q.95 -.95 11 0 Q.95 .95 0 11 Q-.95 .95 -11 0 Q-.95 -.95 0 -11Z';
const subRays = 'M0 -7 Q.7 -.7 7 0 Q.7 .7 0 7 Q-.7 .7 -7 0 Q-.7 -.7 0 -7Z';
// R17 (design spec §4): "All 3 layers" is a PAC triad (planning / acting / controlling dots on
// a page-coloured disc), so gold stays exclusive to the Dec 2026 lit stars.
const triad = '<circle class="f2g-triad-back" r="7.8"/>' +
  '<circle class="f2g-triad-p" cy="-3.2" r="2.55"/>' +
  '<circle class="f2g-triad-a" cx="2.9" cy="2.1" r="2.55"/>' +
  '<circle class="f2g-triad-c" cx="-2.9" cy="2.1" r="2.55"/>';
const TRIAD_SCALE = .92;
const litStar = '<circle class="star-halo" r="15" fill="url(#f2g-star-halo)"/>' +
  `<path class="star-rays-sub" d="${subRays}"/><path class="star-rays" d="${rays}"/>` +
  '<circle class="star-core" r="2.2"/>';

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

function svgEl(name, attrs = {}, parent) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [a, v] of Object.entries(attrs)) el.setAttribute(a, v);
  parent?.append(el);
  return el;
}

function buildArt(svg, data, geometry) {
  const { junctions } = geometry;
  if (geometry.viewBox?.[0] !== WIDTH || geometry.viewBox?.[1] !== HEIGHT ||
      data.viewBox?.[0] !== WIDTH || geometry.nodes.length !== data.nodes.length) {
    throw new Error('Timeline geometry and module width differ');
  }
  const newest = newestMonth(geometry.nodes);
  svg.classList.add('f2g-art');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('preserveAspectRatio', 'none');
  const get = s => svg.querySelector(s);
  const all = s => [...svg.querySelectorAll(s)];
  const eras = all('.tl-axis-labels text').map(el => el.textContent.trim());
  const cuts = [0, ...all('.tl-guides [stroke-dasharray]').map(el =>
    Number(el.getAttribute('d').match(/^M([\d.]+)/)[1]))];
  const eraAt = x => eras[cuts.filter(cut => x >= cut).length - 1];
  const defs = get('defs');
  const gradient = svgEl('linearGradient', {
    id: 'f2g-edge', gradientUnits: 'userSpaceOnUse', x1: -56, x2: 0
  }, defs);
  svgEl('stop', { offset: 0, 'stop-color': 'white' }, gradient);
  svgEl('stop', { offset: 1, 'stop-color': 'white', 'stop-opacity': 0 }, gradient);
  // Star corona; stop colours come from the --star-* tokens in fig.css.
  const halo = svgEl('radialGradient', { id: 'f2g-star-halo' }, defs);
  ['c0', 'c1', 'c2'].forEach((c, i) => svgEl('stop', { offset: [0, .46, 1][i], class: 'star-halo-' + c }, halo));
  const mask = svgEl('mask', {
    id: 'f2g-reveal', maskUnits: 'userSpaceOnUse', x: -WIDTH, y: -HEIGHT, width: 3 * WIDTH, height: 3 * HEIGHT
  }, defs);
  // The edge slides up to 64 units past the right border while the cursor fades.
  // Keep the white side wide enough that its left end never uncovers the trunks.
  const edge = svgEl('rect', {
    x: -3 * WIDTH, y: -HEIGHT, width: 3 * WIDTH, height: 3 * HEIGHT, fill: 'url(#f2g-edge)'
  }, mask);
  const branches = get('.tl-branches');
  const ink = svgEl('g');
  branches.before(ink);
  ink.append(branches, get('.tl-trunks'), get('.tl-trunk-labels'));
  const tracks = all('.tl-track').map(path => ({ path, length: path.getTotalLength() }));
  const pulse = svgEl('g', { class: 'f2g-pulse' });
  ink.after(pulse);
  // R13 (review: "每个枝的亮点滑动做成3个枝一起动"): after the sweep, every trunk carries
  // its own glint and the three travel together, start to end on one clock, instead of
  // taking turns. Each glint is in its trunk's colour and dims with that trunk under a
  // PAC spotlight. Tracks are sampled once so a frame never calls getPointAtLength.
  const beadSpec = [
    { r: 5, offset: 0, opacity: .78 },
    { r: 3.2, offset: .014, opacity: .36 },
    { r: 2, offset: .026, opacity: .16 }
  ];
  const trails = tracks.map(({ path, length }) => {
    const count = 600, pts = new Float32Array(2 * (count + 1));
    for (let i = 0; i <= count; i++) {
      const pt = path.getPointAtLength(length * i / count);
      pts[2*i] = pt.x; pts[2*i+1] = pt.y;
    }
    const g = svgEl('g', { class: 'f2g-trail', 'data-layer': path.dataset.layer }, pulse);
    g.style.setProperty('--bud', `var(--${path.dataset.layer})`);
    const beads = beadSpec.map(({ r, offset, opacity }) => ({
      el: svgEl('circle', { class: 'f2g-bead', r, opacity: 0 }, g), offset, opacity
    }));
    return { pts, count, beads };
  });
  function trailAt({ pts, count }, u) {
    const f = u * count, i = Math.min(count - 1, Math.floor(f)), k = f - i;
    return [pts[2*i] + (pts[2*i+2] - pts[2*i]) * k, pts[2*i+1] + (pts[2*i+3] - pts[2*i+1]) * k];
  }
  const years = all('.tl-year').map(el => ({ el, at: arrival(+el.dataset.x) }));

  // R13: the crop moved the art up by 3.3 units; the ruler keeps its place on it.
  const line = svgEl('line', { class: 'f2g-line', y1: 14.7, y2: 798.7 });
  ink.after(line);
  // One bud per trunk. Sample each centre track once into an x-monotone table so a
  // frame costs a binary search, never getPointAtLength.
  const buds = svgEl('g', { class: 'f2g-buds' });
  line.after(buds);
  const growTips = tracks.map(({ path, length }) => {
    const count = 480, xs = new Float32Array(count + 1), ys = new Float32Array(count + 1);
    let reach = -Infinity;
    for (let i = 0; i <= count; i++) {
      const pt = path.getPointAtLength(length * i / count);
      xs[i] = reach = Math.max(reach, pt.x);
      ys[i] = pt.y;
    }
    const el = svgEl('g', { class: 'f2g-bud', opacity: 0 }, buds);
    const body = svgEl('g', { class: 'f2g-bud-body', 'data-layer': path.dataset.layer }, el);
    body.style.setProperty('--bud', `var(--${path.dataset.layer})`);
    const halo = svgEl('circle', { class: 'f2g-bud-halo', r: 12 }, body);
    svgEl('circle', { class: 'f2g-bud-head', r: 5 }, body);
    return { el, halo, xs, ys, count, end: reach };
  });
  function budAt(tip, x) {
    const { xs, ys, count } = tip;
    if (x <= xs[0]) return [xs[0], ys[0]];
    if (x >= tip.end) return [tip.end, ys[count]];
    let low = 0, high = count;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (xs[mid] < x) low = mid;
      else high = mid;
    }
    const f = (x - xs[low]) / Math.max(1e-6, xs[high] - xs[low]);
    return [x, ys[low] + (ys[high] - ys[low]) * f];
  }
  const badge = svgEl('g', { class: 'f2g-badge' }, svg);
  // Center the badge on y = -6. The first printed row begins at y = 0.8 (22 Dec crop).
  const card = svgEl('rect', { y: -9, height: 18, rx: 5 }, badge);
  const text = svgEl('text', { y: 4.5, 'text-anchor': 'middle' }, badge);

  const pins = svgEl('g', { class: 'f2g-pins' });
  badge.before(pins);
  const glints = [];
  const tips = [];
  const nodes = all('.tl-nodes > .tl-node').map((el, i) => {
    const n = data.nodes[i];
    const { id, x, cx, cy } = el.dataset;
    if (id !== n.paperId || +x !== n.x) throw new Error('Timeline geometry and paper index differ');
    const node = { el, at: arrival(+x), cx: +cx, cy: +cy, hit: null };
    const corner = { 'data-id': id, transform: translate(n.x + n.w + 2, n.y - 2) };
    // A node that is both 3-layer and Dec 2026 shows both marks side by side.
    const decX = Math.min(WIDTH - 6, n.x + n.w + 6);
    if (n.layers.length >= 3) {
      const dual = newest.has(id);
      const marker = svgEl('g', { class: 'f2g-pin', ...corner }, pins);
      if (dual) marker.setAttribute('transform', translate(decX - 12, n.y - 2));
      const ring = svgEl('circle', { class: 'f2g-ring' }, marker);
      const star = svgEl('g', { class: 'f2g-triad' }, marker);
      star.innerHTML = triad;
      node.pin = { marker, ring, star, phase: i * 1.3 };
    } else if (n.layers.length === 2) {
      node.glint = svgEl('g', { class: 'f2g-glint', display: 'none', ...corner }, pins);
      const star = svgEl('path', { class: 'f2g-star f2g-flash', d: spark }, node.glint);
      glints.push({ marker: node.glint, star, at: node.at, visible: false });
    }
    if (newest.has(id)) {
      const index = tips.length;
      // Stay inside the source group so spotlight dimming follows the paper.
      // Trace the printed outline, which can be narrower than the hit target.
      const outline = svgEl('path', {
        class: 'f2g-dec-outline', d: el.querySelector('path[stroke]').getAttribute('d')
      }, el);
      // A 3-layer node that is also a Dec work keeps its triad; the lit star sits beside it.
      const host = svgEl('g', {
        transform: node.pin ? translate(decX, n.y - 2) : translate(Math.min(WIDTH - 6, n.x + n.w + 1), n.y - 1)
      }, el);
      const star = svgEl('g', { class: 'lit-star f2g-dec-star', transform: 'scale(.72)' }, host);
      star.innerHTML = litStar;
      tips.push({ star, outline, phase: (index * GOLDEN) % 1 * PERIOD });
    }
    return node;
  });
  const flashes = junctions.map(j => {
    const el = svgEl('path', { class: 'f2g-star f2g-flash f2g-junction', d: spark }, svg);
    return { el, at: arrival(j.x), pos: translate(j.x, j.y) };
  });

  function spotlight(overlay, toolbar) {
    const filter = toolbar.querySelector('[data-pac][aria-pressed="true"]')?.dataset.pac;
    if (['planning', 'acting', 'controlling'].includes(filter)) svg.dataset.f2gPac = filter;
    else delete svg.dataset.f2gPac;
    for (const hit of overlay.querySelectorAll('.tl-node[data-node-idx]')) {
      const n = nodes[+hit.dataset.nodeIdx];
      if (!n || hit.dataset.paperId !== n.el.dataset.id) continue;
      n.hit = hit;
      hit.classList.toggle('tl-ungrown', !n.shown);
      for (const el of [n.el, n.pin?.marker || n.glint]) {
        if (!el) continue;
        el.classList.toggle('is-dimmed', hit.classList.contains('is-dimmed'));
        el.classList.toggle('is-active', hit.classList.contains('is-active'));
      }
    }
  }

  function drawPin(pin, age, idle) {
    const { star, ring, marker, phase } = pin;
    if (age < 0) {
      if (!pin.hidden) marker.setAttribute('display', 'none');
      pin.hidden = true;
      return;
    }
    if (pin.hidden) marker.removeAttribute('display');
    pin.hidden = false;
    if (age >= 640) {
      if (!pin.settled) {
        ring.setAttribute('opacity', 0);
        star.setAttribute('opacity', 1);
      }
      const breath = 1 + .04 * Math.sin(idle * Math.PI / 2200 + phase) * clamp(idle/400);
      if (pin.breath !== breath) star.setAttribute('transform', `scale(${TRIAD_SCALE * breath})`);
      pin.breath = breath;
      pin.settled = true;
      return;
    }
    pin.settled = false;
    pin.breath = null;
    const a = glint(age / 240), b = clamp((age - 240) / 400);
    // Same pop as before (settles at .78), rescaled so the triad lands on TRIAD_SCALE.
    const size = (.2 + 1.05*a - .47*pop(b)) * TRIAD_SCALE / .78;
    star.setAttribute('transform', `scale(${size})`);
    star.setAttribute('opacity', a);
    ring.setAttribute('r', 4 + 10 * pop(b));
    ring.setAttribute('opacity', .45 * a * (1-b));
  }

  function drawDecember(idle, reduced) {
    for (const tip of tips) {
      const age = (idle + PERIOD - tip.phase) % PERIOD;
      const u = age / TWINKLE;
      // Scintillation envelope; reduced motion holds a calm, steady star (§B13).
      const light = reduced ? .35 : u >= 1 ? 0 : Math.sin(Math.PI * u) ** 2;
      if (tip.light === light && tip.reduced === reduced) continue;
      tip.light = light;
      tip.reduced = reduced;
      tip.star.style.setProperty('--lit', light.toFixed(3));
      tip.outline.style.opacity = reduced ? 0 : `calc(var(--star-outline-op-peak) * ${light.toFixed(3)})`;
    }
  }

  function drawGlint(g, age) {
    // Leave a full four-point star for 900 ms between the rise and the fade.
    const visible = age > 0 && age < 1200;
    if (visible !== g.visible) {
      g.marker.setAttribute('display', visible ? 'inline' : 'none');
      g.visible = visible;
    }
    if (!visible) return;
    const rise = glint(age / 100), fade = clamp((age - 1000) / 200);
    g.star.setAttribute('opacity', .72 * rise * (1 - fade));
    g.star.setAttribute('transform', `scale(${.35 + .7 * rise - .4 * fade})`);
  }

  const legend = get('.tl-legend');
  let complete = false;
  function draw(t, settledThrough, reduced) {
    const x = frontAt(t), era = eraAt(x);
    const idle = Math.max(0, t-END);
    if (t <= END || !complete) {
      if (complete !== (t >= END)) {
        complete = t >= END;
        svg.classList.toggle('is-settled', complete);
        for (const tip of tips) tip.light = null;
      }
      if (t >= END) ink.removeAttribute('mask');
      else {
        ink.setAttribute('mask', 'url(#f2g-reveal)');
        // Clear the last feathered pixels during the cursor's fade.
        edge.setAttribute('transform', translate(Math.max(48, x-8) + 64*clamp((t-SWEEP)/400), 0));
      }
      const alpha = clamp(t/180) * clamp((END-t)/400);
      line.setAttribute('transform', translate(x, 0));
      // R12: the ruler steps back so the three trunk buds carry the growth.
      line.setAttribute('opacity', .45 * alpha);
      const budX = Math.max(48, x-8) - TIP_LAG;
      const swell = 1 + .14 * Math.sin(t / 150);
      for (const tip of growTips) {
        if (alpha <= 0 && tip.alpha === 0) continue;
        tip.alpha = alpha;
        tip.el.setAttribute('opacity', alpha);
        if (alpha <= 0) continue;
        const [bx, by] = budAt(tip, budX);
        tip.el.setAttribute('transform', translate(bx, by));
        tip.halo.setAttribute('transform', `scale(${swell})`);
      }
      badge.setAttribute('opacity', alpha);
      const w = era.length > 4 ? 96 : 56;
      if (text.textContent !== era) {
        text.textContent = era;
        card.setAttribute('width', w);
        text.setAttribute('x', w/2);
      }
      badge.setAttribute('transform', translate(Math.max(4, Math.min(x - w/2, WIDTH-w-4)), -6));
      legend.setAttribute('opacity', pop(t/260));
      for (const item of years) {
        const v = item.at <= settledThrough ? 1 : pop((t-item.at)/260);
        if (item.opacity !== v) item.el.setAttribute('opacity', item.opacity = v);
      }
      for (const g of glints) drawGlint(g, g.at <= settledThrough ? -1 : t - g.at);
      for (const flash of flashes) {
        const u = (t-flash.at) / 530;
        const active = u > 0 && u < 1 && flash.at > settledThrough;
        if (active) {
          const f = Math.sin(Math.PI * u);
          flash.el.setAttribute('opacity', .92*f);
          flash.el.setAttribute('transform', flash.pos + ` scale(${.32 + .52*f})`);
        } else if (flash.active !== false) flash.el.setAttribute('opacity', 0);
        flash.active = active;
      }
      for (const n of nodes) {
        const v = n.at <= settledThrough ? 1 : pop((t-n.at)/280);
        if (v === n.opacity) continue;
        n.opacity = v;
        n.el.style.setProperty('--pop', v);
        if (v > 0 && v < 1) {
          n.el.setAttribute('transform', translate(n.cx, n.cy) + ` scale(${.94+.06*v}) ` + translate(-n.cx,-n.cy));
        } else n.el.removeAttribute('transform');
        // Don't pause a barely visible label when it grows under the pointer.
        n.shown = v >= .85;
        n.hit?.classList.toggle('tl-ungrown', !n.shown);
      }
    }
    for (const n of nodes) {
      if (n.pin) drawPin(n.pin, n.at <= settledThrough ? 640 : t-n.at, idle);
    }
    if (complete) drawDecember(idle, reduced);
    const progress = (idle % 4500) / 3400;
    for (const trail of trails) {
      for (const {el, offset, opacity} of trail.beads) {
        const u = progress - offset;
        if (u > 0 && u < 1) {
          const [px, py] = trailAt(trail, u);
          el.setAttribute('transform', translate(px, py));
          el.setAttribute('opacity', opacity * Math.min(1, u*14, (1-u)*14));
        } else if (el.getAttribute('opacity') !== '0') el.setAttribute('opacity', 0);
      }
    }
    return { x, era };
  }
  return { draw, spotlight, cuts };
}

function controls(toolbar) {
  // The site's PAC and language handlers rewrite the live region's textContent.
  // Retain that announcement and restore our key after each update.
  const meta = toolbar.querySelector('.timeline-filter-meta');
  const key = document.createElement('span');
  key.className = 'f2g-key';
  key.setAttribute('role', 'img');
  key.innerHTML = `<svg viewBox="-9 -9 18 18" width="14" height="14" aria-hidden="true">${triad}</svg><span></span>`;
  const summary = document.createElement('span');
  summary.className = 'f2g-summary';
  const dec = key.cloneNode(true);
  dec.classList.add('f2g-dec-key');
  dec.querySelector('svg').outerHTML = `<svg viewBox="-12 -12 24 24" width="15" height="15" aria-hidden="true">
    <path class="star-rays" d="${rays}"/><circle class="star-core" r="2.1"/></svg>`;
  function restoreKey() {
    if (meta.contains(key)) return;
    summary.textContent = meta.textContent;
    meta.replaceChildren(key, dec, summary);
  }
  restoreKey();
  const changes = new MutationObserver(restoreKey);
  changes.observe(meta, { childList: true });
  const hint = document.createElement('span');
  hint.className = 'f2g-swipe';
  const group = document.createElement('div');
  group.className = 'ifig-group f2g-transport';
  group.innerHTML = `
    <label class="f2g-scrub"><span>1994</span>
      <input type="range" min="0" max="${WIDTH}" step="1" value="0">
      <span>2026</span>
    </label>
    <button type="button" class="ifig-btn f2g-toggle">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
        <path d="M3 2h3v12H3zM10 2h3v12h-3z"/><path d="M4 2l10 6-10 6z"/>
      </svg><span></span>
    </button>
    <button type="button" class="ifig-btn f2g-replay">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none"
        stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2.5 6a5.7 5.7 0 1 1 0 4M2.5 1.8V6h4.2"/>
      </svg><span></span>
    </button>`;
  toolbar.append(group, hint);
  return {
    key, dec, hint, slider: group.querySelector('input'), toggle: group.querySelector('.f2g-toggle'),
    restart: group.querySelector('.f2g-replay'),
    destroy() {
      changes.disconnect();
      if (meta.contains(summary)) meta.textContent = summary.textContent;
      hint.remove();
      group.remove();
    }
  };
}

export function mount(stage, opts = {}) {
  const root = stage.closest('figure');
  const overlay = stage.querySelector('.timeline-overlay');
  const toolbar = opts.toolbar || root.querySelector('.timeline-toolbar');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const controller = new AbortController();
  const { signal } = controller;
  const on = (el, event, handler) => el.addEventListener(event, handler, { signal });
  let lang = copy[opts.lang] || copy.en;
  let t = motion.matches ? END : 0, settledThrough = -1;
  let started = motion.matches, playing = opts.autoplay !== false;
  let active = false, hovered = false, focused = false, autoPan = true;
  let frame = 0, last = null, paneWidth = 0, artWidth = 0;
  let ui, svg, pane, art, intersection, size, changes;

  function update() {
    if (!ui) return;
    ui.toggle.hidden = motion.matches;
    ui.toggle.setAttribute('aria-pressed', String(playing && !motion.matches));
    ui.toggle.querySelector('span').textContent = playing ? lang.pause : lang.play;
    ui.restart.querySelector('span').textContent = motion.matches ? lang.reset : lang.replay;
    ui.slider.setAttribute('aria-label', lang.scrub);
    ui.hint.textContent = lang.swipe;
    if (ui.key.title !== lang.star) {
      ui.key.title = lang.star;
      ui.key.setAttribute('aria-label', lang.star);
      ui.key.querySelector('span').textContent = lang.key;
      ui.dec.setAttribute('aria-label', lang.dec);
      ui.dec.querySelector('span').textContent = lang.dec;
    }
  }

  function paint(seeking = false) {
    if (!art) return;
    const { x, era } = art.draw(t, settledThrough, motion.matches);
    if ((t >= END) !== (root.dataset.motion === 'done')) mark();
    if (ui.dec.hidden !== (t < END)) ui.dec.hidden = t < END;
    const value = Math.round(x);
    if (+ui.slider.value !== value || seeking) {
      ui.slider.value = value;
      ui.slider.style.setProperty('--filled', `${value/WIDTH*100}%`);
    }
    if (ui.slider.getAttribute('aria-valuetext') !== era) ui.slider.setAttribute('aria-valuetext', era);
    if (artWidth > paneWidth && (seeking || (t < END && autoPan && !motion.matches))) {
      pane.scrollLeft = Math.max(0, x / WIDTH * artWidth - paneWidth * .62);
    }
  }

  function tick(now) {
    // Resume from our local clock, never catch up after a hidden tab or pause.
    if (last !== null) t += Math.min(80, now - last);
    last = now;
    paint();
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    const run = active && started && playing && !document.hidden && !motion.matches
      && !signal.aborted && !hovered && !focused;
    if (run && !frame) frame = requestAnimationFrame(tick);
    if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      last = null;
    }
    mark();
  }

  // Exposed for the R9 in-view check: idle = frame 0, never started.
  function mark() {
    if (!root) return;
    root.dataset.motion = motion.matches ? 'static' : !started ? 'idle'
      : t >= END ? 'done' : frame ? 'run' : 'pause';
    root.dataset.motionT = Math.round(Math.min(t, END));
  }

  function play() {
    if (motion.matches) return;
    playing = started = true;
    update();
    sync();
  }

  function pause() {
    playing = false;
    update();
    sync();
  }

  function replay() {
    started = playing = autoPan = true;
    t = motion.matches ? END : 0;
    settledThrough = -1;
    last = null;
    paint();
    update();
    sync();
  }

  function scrub(x) {
    pause();
    started = true;
    t = x >= WIDTH ? END : arrival(x);
    settledThrough = t;
    paint(true);
  }

  function bind() {
    const toggle = () => playing ? pause() : play();
    on(ui.toggle, 'click', toggle);
    on(ui.restart, 'click', replay);
    on(ui.slider, 'pointerdown', pause);
    on(ui.slider, 'input', () => scrub(+ui.slider.value));
    on(ui.slider, 'keydown', e => {
      if (e.key === ' ' && !motion.matches) {
        e.preventDefault();
        if (!e.repeat) toggle();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        // Move between real era boundaries, never interpolate publication years.
        e.preventDefault();
        const x = +ui.slider.value;
        const stops = [...art.cuts.map(Math.ceil), WIDTH];
        scrub(e.key === 'ArrowLeft'
          ? stops.reverse().find(v => v < x) ?? 0
          : stops.find(v => v > x) ?? WIDTH);
      }
    });

    const paper = e => e.target.closest('.tl-node:not(.tl-ungrown)');
    on(overlay, 'pointerover', e => {
      if (fine.matches && e.pointerType !== 'touch' && paper(e)) {
        hovered = true;
        sync();
      }
    });
    on(overlay, 'pointerout', e => {
      if (hovered && !overlay.contains(e.relatedTarget?.closest?.('.tl-node'))) {
        hovered = false;
        sync();
      }
    });
    on(overlay, 'focusin', e => {
      focused = !!paper(e)?.matches(':focus-visible');
      sync();
    });
    on(overlay, 'focusout', () => { focused = false; sync(); });
    for (const event of ['pointerdown', 'wheel', 'keydown']) {
      on(pane, event, () => { autoPan = false; });
    }
    const fade = () => pane.classList.toggle('f2g-at-end', pane.scrollLeft >= artWidth - paneWidth - 1);
    on(pane, 'scroll', fade);
    size = new ResizeObserver(() => {
      paneWidth = pane.clientWidth;
      artWidth = stage.offsetWidth;
      fade();
    });
    size.observe(pane);
    size.observe(stage);

    // app.js owns all links, filters, focus states, tooltip and drawer handlers.
    const spotlight = () => art.spotlight(overlay, toolbar);
    spotlight();
    changes = new MutationObserver(spotlight);
    changes.observe(overlay, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    on(document, 'visibilitychange', sync);
    on(motion, 'change', () => {
      if (motion.matches) {
        t = END;
        settledThrough = -1;
        started = true;
        paint();
      }
      sync();
      update();
    });
    // §C: the sweep waits at frame 0 until the reader reaches the figure, pauses
    // off-screen, and resumes (never restarts) when it comes back.
    intersection = viewGate(pane, inView => {
      active = inView;
      if (inView && playing) started = true;
      sync();
    });
  }

  function destroy() {
    controller.abort();
    sync();
    intersection?.disconnect();
    size?.disconnect();
    changes?.disconnect();
    if (!pane) return;
    for (const hit of overlay.querySelectorAll('.tl-ungrown')) hit.classList.remove('tl-ungrown');
    svg.remove();
    ui.destroy();
    pane.replaceWith(stage);
    root.classList.remove('ifig-fig2grow');
    ui = pane = art = null;
  }

  async function load(url, type = 'json') {
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`${response.status} ${url}`);
    return response[type]();
  }

  async function enhance() {
    const [xml, geometry, papers] = await Promise.all([
      load(new URL('./timeline-anim.svg?v=20261222-r13', import.meta.url), 'text'),
      load(new URL('./timeline-anim.json?v=20261222-r13', import.meta.url)),
      load(new URL('data/timeline-nodes.json?v=20261222-r23', opts.siteRoot || document.baseURI))
    ]);
    if (signal.aborted) return;
    const vector = new DOMParser().parseFromString(xml, 'image/svg+xml').documentElement;
    if (vector.nodeName !== 'svg') throw new Error('Invalid timeline SVG');
    svg = document.importNode(vector, true);
    art = buildArt(svg, papers, geometry);
    pane = document.createElement('div');
    pane.className = 'f2g-pane';
    stage.before(pane);
    pane.append(stage);
    overlay.before(svg);
    ui = controls(toolbar);
    root.classList.add('ifig-fig2grow');
    if (motion.matches) { t = END; started = true; }
    update();
    paint();
    bind();
    mark();
  }

  enhance().catch(error => {
    if (!signal.aborted) {
      destroy();
      console.warn('Fig. 2 retained its static illustration.', error);
    }
  });
  return { setLang(value) { lang = copy[value] || copy.en; update(); }, play, pause, replay, destroy };
}

