// §8 · Open challenges. The six illustrations are symbolic, never measured plots.
const QUESTIONS = { q1: '#door-demo', q2: '#framework', q3: '#evaluation' };
const STRINGS = {
  en: {
    heading: 'Open challenges', play: 'Play', pause: 'Pause', replay: 'Replay',
    expand: 'Expand frontier', collapse: 'Collapse frontier', close: 'Close',
    q1: 'When', q2: 'How', q3: 'Benefits',
    approach: 'Current approaches', difficulty: 'Main difficulty',
    direction: 'Research direction', systems: 'Cited systems',
  },
  zh: {
    heading: '开放挑战', play: '播放', pause: '暂停', replay: '重播',
    expand: '展开详情', collapse: '收起详情', close: '收起',
    q1: '何时需要', q2: '如何实现', q3: '有何收益',
    approach: '现有方法', difficulty: '主要难点', direction: '研究方向', systems: '相关工作',
  },
};

const GLYPHS = {
  '01': `
    <path d="M9 29 Q26 41 43 29" stroke="var(--faint)" stroke-dasharray="2 4" stroke-width="1.4"/>
    <rect x="24" y="24" width="7" height="7" rx="2" fill="var(--accent)" stroke="none"/>
    <path d="M9 29 C25 29 18 13 33 13 Q40 13 43 20"/>
    <path class="f6-path" d="M9 29 C25 29 18 13 33 13 Q40 13 43 20" pathLength="100" stroke-width="5.6"/>
    <circle cx="9" cy="29" r="3.6" fill="var(--box)"/>
    <circle cx="43" cy="20" r="3" fill="currentColor" stroke="none"/>`,
  '02': `
    <path d="M27 26 L21 37 H33 Z" fill="currentColor" stroke="none"/>
    <g class="f6-beam">
      <path d="M10 26 H44" stroke="var(--ink)" stroke-width="2.2"/>
      <circle cx="15" cy="20" r="4.5" fill="var(--accent)" stroke="none"/>
      <circle cx="39" cy="20" r="4.5" fill="currentColor" stroke="none"/>
    </g>`,
  '03': `
    <circle class="f6-ring" cx="27" cy="24" r="17.5" stroke-width="1"/>
    <path d="M27 8 L40 14 V23 Q40 33 27 40 Q14 33 14 23 V14 Z" fill="var(--box)"/>
    <path d="M21 23 L25 27 L33 19" stroke-width="2.3"/>`,
  '04': `
    <rect x="6" y="28" width="14" height="5" rx="2"/>
    <path d="M10 28 L7 19 L14 14 L17 17 M16 20 L19 17"/>
    <circle cx="7" cy="19" r="1.6" fill="var(--box)"/>
    <g stroke="var(--acting)">
      <circle cx="40" cy="13" r="3.2"/>
      <path d="M40 17 V26 M34 17 L37 20 H43 L47 25 M35 36 L37 28 L40 26 L44 29 L44 36"/>
    </g>
    <path class="f6-transfer" d="M21 17 H31" stroke-dasharray="2 4" stroke-width="1.5"/>
    <g fill="var(--ink)" stroke="none">
      <circle cx="9" cy="35" r="1.9"/><circle cx="17" cy="35" r="1.9"/>
    </g>`,
  '05': `
    <path d="M10 37 H44" stroke="var(--grid)" stroke-width="1.5"/>
    <path d="M14 33 V31 M22 33 V26 M30 33 V28 M38 33 V20" stroke-width="4" opacity=".28"/>
    <path d="M11 28 L21 18 L29 22 L42 10 M36 10 H42 V16" opacity=".5"/>
    <path class="f6-scaling" d="M11 28 L21 18 L29 22 L42 10 M36 10 H42 V16" pathLength="100" stroke-width="2.2"/>`,
  '06': `
    <circle cx="27" cy="24" r="15" stroke="var(--grid)"/>
    <path d="M27 9 A15 15 0 0 1 41 29" stroke-width="2.8"/>
    <path d="M15 24 H17 M19 16 L20 17 M27 12 V14 M35 16 L34 17 M37 24 H39" stroke-width="1.5"/>
    <path class="f6-needle" d="M27 24 L35 17" stroke="var(--ink)" stroke-width="2.3"/>
    <circle cx="27" cy="24" r="3" fill="var(--accent)" stroke="none"/>`,
};

function el(tag, cls, text) {
  const node = document.createElement(tag);
  node.className = cls;
  if (tag === 'button') node.type = 'button';
  if (text != null) node.textContent = text;
  return node;
}

let serial = 0;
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
  const uid = `frontiers6-${++serial}`;
  const life = new AbortController();
  const { signal } = life;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedMotion = () => media.matches || opts.reducedMotion === true;
  const root = el('div', 'ifig-frontiers6');
  const bar = el('div', 'ifig-bar');
  const controls = el('div', 'ifig-group');
  const toggle = el('button', 'ifig-btn');
  const restart = el('button', 'ifig-btn');
  const grid = el('div', 'f6-grid');
  const shelf = el('div', 'f6-shelf');
  const closing = el('div', 'f6-closing');
  const cards = [];
  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  let data, observer, resize, selected = null;
  let entered = false, inView = false, paused = opts.autoplay === false;

  function syncMotion() {
    const reduced = reducedMotion();
    root.classList.toggle('f6-reduced', reduced);
    root.classList.toggle('f6-waiting', !entered && !paused && !reduced);
    root.classList.toggle('f6-started', entered && !reduced);
    root.classList.toggle('f6-running', entered && !reduced && inView && !document.hidden && !paused);
    toggle.textContent = paused ? STRINGS[lang].play : STRINGS[lang].pause;
    toggle.setAttribute('aria-pressed', String(paused));
    restart.textContent = '↻ ' + STRINGS[lang].replay;
    // Exposed for the R9 in-view check: idle = frame 0, not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced ? 'static' : root.classList.contains('f6-settled') ? 'done'
      : !entered ? 'idle' : root.classList.contains('f6-running') ? 'run' : 'pause';
    if (reduced) {
      root.classList.add('f6-settled');
      if (resize?.playState === 'running') resize.finish();
    }
  }

  function pause() { paused = true; syncMotion(); }
  function play() { paused = false; entered = true; syncMotion(); }
  function replay() {
    if (reducedMotion()) return;
    // Finished entrance animations no longer appear in getAnimations().
    root.classList.remove('f6-settled', 'f6-started');
    void grid.offsetWidth;
    play();
  }

  function jump(q, compact = false) {
    const link = el('a', 'f6-jump', '↑ ' + q.toUpperCase());
    link.append(el('span', 'f6-topic', (compact ? ' ' : ' · ') + STRINGS[lang][q]));
    link.setAttribute('aria-label', link.textContent);
    link.href = QUESTIONS[q];
    link.onclick = event => {
      if (!opts.onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opts.onNavigate({ href: QUESTIONS[q], event });
    };
    return link;
  }

  function paperChip(paper) {
    const modal = Boolean(opts.onPaper && paper.id);
    const link = /^https?:\/\//i.test(paper.url);
    const chip = el(modal ? 'button' : link ? 'a' : 'span', 'f6-chip', paper.short);
    if (modal) {
      chip.onclick = () => opts.onPaper(paper.id);
    } else if (link) {
      chip.href = paper.url;
      chip.target = '_blank';
      chip.rel = 'noopener noreferrer';
    }
    return chip;
  }

  function createCard(item, i) {
    const card = el('article', 'f6-card');
    card.dataset.num = item.num;
    card.style.setProperty('--f6-i', i);
    const top = el('div', 'f6-top');
    const icon = el('span', 'f6-icon');
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = `<svg viewBox="0 0 54 48" fill="none" stroke="currentColor"
      stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${GLYPHS[item.num] || ''}</svg>`;
    const num = el('span', 'f6-num', item.num);
    const title = el('h3', 'f6-title');
    const question = el('p', 'f6-question');
    const button = el('button', 'f6-open');
    title.id = `${uid}-title-${i}`;
    question.id = `${uid}-question-${i}`;
    button.id = `${uid}-toggle-${i}`;
    button.setAttribute('aria-controls', shelf.id);
    button.setAttribute('aria-labelledby', button.id + ' ' + title.id);
    button.setAttribute('aria-describedby', question.id);
    button.onclick = () => select(selected === record ? null : record);
    const record = { card, top, icon, num, title, question, button, item };
    cards.push(record);
    card.append(top, title, question, button);
    grid.append(card);
  }

  function updateButtons() {
    for (const record of cards) {
      const open = selected === record;
      record.card.classList.toggle('f6-active', open);
      record.button.setAttribute('aria-expanded', String(open));
      record.button.textContent = open ? STRINGS[lang].collapse + ' ↑' : STRINGS[lang].expand + ' →';
    }
  }

  function showDetails({ item }) {
    const labels = data.labels?.[lang] || STRINGS[lang];
    const body = el('div', 'f6-body');
    const head = el('div', 'f6-head');
    const title = el('h3', 'f6-title', item[lang].title);
    title.id = uid + '-detail';
    const close = el('button', 'ifig-btn', STRINGS[lang].close + ' ×');
    close.onclick = () => select(null, true);
    head.append(el('span', 'f6-num', item.num), title, close);
    const fields = el('div', 'f6-fields');
    for (const key of ['approach', 'difficulty', 'direction']) {
      const col = el('div', 'f6-field');
      col.append(el('h4', 'f6-label', labels[key]), el('p', 'f6-copy', item[lang][key]));
      fields.append(col);
    }
    body.append(head, fields);
    if (item.papers?.length) {
      const papers = el('div', 'f6-papers');
      papers.append(el('h4', 'f6-label', labels.systems), ...item.papers.map(paperChip));
      body.append(papers);
    }
    shelf.dataset.num = item.num;
    shelf.replaceChildren(body);
    shelf.setAttribute('aria-labelledby', title.id);
  }

  // Keep the six cards in place. Only the shared shelf changes height.
  function select(next, returnFocus = false) {
    const previous = selected;
    const from = shelf.getBoundingClientRect().height;
    resize?.cancel();
    selected = next;
    updateButtons();
    if (next) showDetails(next);
    shelf.inert = !next;
    const to = shelf.getBoundingClientRect().height;
    const animate = !reducedMotion() && !paused && inView;
    if (animate && from !== to) {
      resize = shelf.animate([{ height: from + 'px' }, { height: to + 'px' }],
        { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }
    const reveal = () => {
      if (!next || selected !== next || signal.aborted) return;
      const rect = shelf.getBoundingClientRect();
      if (rect.bottom > innerHeight || rect.top < 0) {
        shelf.scrollIntoView({ block: rect.height > innerHeight - 110 ? 'start' : 'nearest',
          behavior: animate && !reducedMotion() ? 'smooth' : 'instant' });
      }
    };
    if (next) {
      shelf.focus({ preventScroll: true });
      if (resize?.playState === 'running') resize.onfinish = reveal;
      else reveal();
    } else if (returnFocus && previous) {
      previous.button.focus({ preventScroll: true });
      previous.card.scrollIntoView({ block: 'nearest', behavior: animate ? 'smooth' : 'instant' });
    }
  }

  function setLang(value) {
    lang = value === 'zh' ? 'zh' : 'en';
    if (!data) return;
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    bar.replaceChildren(el('span', 'f6-kicker', '§8 · ' + STRINGS[lang].heading), controls);
    for (const { top, icon, num, title, question, item } of cards) {
      top.replaceChildren(icon, num);
      if (Object.hasOwn(QUESTIONS, item.q)) top.append(jump(item.q));
      title.textContent = item[lang].title;
      question.textContent = item[lang].question;
    }
    updateButtons();
    resize?.cancel();
    if (selected) showDetails(selected);
    const line = opts.closing ?? data.closing;
    const links = el('div', 'f6-links');
    links.append(...Object.keys(QUESTIONS).map(q => jump(q, true)));
    closing.replaceChildren(el('p', 'f6-copy', typeof line === 'string' ? line : line?.[lang]), links);
    syncMotion();
  }

  function init(payload) {
    if (signal.aborted || !payload?.items?.length) return;
    data = payload;
    controls.append(toggle, restart);
    toggle.onclick = () => paused ? play() : pause();
    restart.onclick = replay;
    shelf.id = uid + '-shelf';
    shelf.tabIndex = -1;
    shelf.inert = true;
    shelf.setAttribute('role', 'region');
    root.onkeydown = event => {
      if (event.key === 'Escape' && selected) {
        event.preventDefault();
        select(null, true);
      }
    };
    const settle = () => root.classList.add('f6-settled');
    grid.addEventListener('pointerdown', settle, { signal });
    grid.addEventListener('focusin', settle, { signal });
    data.items.forEach(createCard);
    root.append(bar, grid, shelf, closing);
    setLang(lang);
    container.append(root);
    media.addEventListener('change', syncMotion, { signal });
    document.addEventListener('visibilitychange', syncMotion, { signal });
    // §C: the cards wait at frame 0 until ≥35% of the grid (45% of the viewport for a
    // tall phone grid) has been in view for 120 ms; pause below 5%, resume on return.
    observer = viewGate(grid, v => {
      inView = v;
      if (v && !paused) entered = true;
      syncMotion();
    });
    syncMotion();
  }

  if (opts.items) init(opts);
  else {
    const siteRoot = new URL(opts.siteRoot || './', document.baseURI);
    const url = new URL(opts.dataUrl || 'data/frontiers.json?v=20261221-r12', siteRoot);
    fetch(url, { signal, mode: 'same-origin' })
      .then(response => response.ok ? response.json() : null)
      .then(init)
      .catch(error => { if (!signal.aborted) console.warn('[frontiers6]', error); });
  }

  return {
    setLang, play, pause, replay,
    destroy() {
      life.abort();
      observer?.disconnect();
      resize?.cancel();
      root.remove();
    },
  };
}
