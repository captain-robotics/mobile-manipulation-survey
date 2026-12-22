// Figure 5 — Tool-Using Generalists vs. Action-Native Specialists
// Paper text, emphasis, rounds and speaker order all come from debate-script.json:
// moderator question -> openings -> five rounds (one per dimension) -> closing.
import { createBalance } from './balance.js';

const SIDES = ['generalist', 'specialist'];
const POSES = ['listening', 'thinking', 'nod', 'talking-a', 'talking-b', 'emphatic'];
const CADENCE_MS = [130, 195, 145, 250, 125, 180, 240];
const CYCLE_MS = CADENCE_MS.reduce((sum, ms) => sum + ms, 0);
const COUNTER_MS = 350;
const REACT_IN = 0.18, REACT_OUT = 0.88;

// Read the mouth from the line clock. A listener cue between two phonemes
// must not advance the speaker's mouth or shorten the seventh, closed beat.
function mouthBeat(elapsed) {
  let into = elapsed % CYCLE_MS;
  for (const [index, ms] of CADENCE_MS.entries()) {
    if (into < ms) {
      const pose = index === 6 ? 'listening' : index % 2 ? 'talking-b' : 'talking-a';
      return { pose, remaining: ms - into };
    }
    into -= ms;
  }
}

const COPY = {
  en: {
    question: 'Open question', opening: 'Opening', closing: 'Closing · Remains open',
    transcript: 'Transcript', play: 'Play', pause: 'Pause', replay: 'Replay',
    previous: 'Previous turn', next: 'Next turn', rail: 'Debate rounds', vs: 'VS',
    roundOf: (n, total) => `Round ${n} of ${total}`, roundShort: n => `Round ${n}`,
    weight: n => `R${n}`, figure: 'Fig. 5',
    generalist: ['The Generalist', 'Tool-Using LLM', 'Call tools or write code', 'via tools / code'],
    specialist: ['The Robotics Specialist', 'Action-Native Policy', 'Reason and predict actions', 'native actions'],
    short: { generalist: 'Generalist', specialist: 'Specialist' },
    motion: 'Arm and Base Motion', unavailable: 'The debate transcript could not be loaded.'
  },
  zh: {
    question: '开放议题 · 译文', opening: '开场', closing: '结语 · 仍是开放问题',
    transcript: '完整实录', play: '播放', pause: '暂停', replay: '重播',
    previous: '上一条发言', next: '下一条发言', rail: '辩论回合', vs: 'VS',
    roundOf: (n, total) => `第 ${n} 轮 · 共 ${total} 轮`, roundShort: n => `第 ${n} 轮`,
    weight: n => `第${n}轮`, figure: '图 5',
    generalist: ['通用模型', '使用工具的 LLM', '调用工具或编写代码', '通过工具 / 代码'],
    specialist: ['机器人专用模型', '动作原生策略', '推理并预测动作', '原生动作'],
    short: { generalist: '通用模型', specialist: '专用模型' },
    motion: '手臂与底盘运动', unavailable: '未能加载辩论实录。'
  }
};

const icons = {
  generalist: `<rect x="3" y="5" width="34" height="29" rx="3" fill="currentColor" fill-opacity=".09"/>
    <path d="M3 12h34M8 8.5h.2m3.6 0h.2m3.6 0h.2M14 18l-5 5 5 5m12-10 5 5-5 5m-4-11-4 12"/>`,
  specialist: `<path d="M5 12l12-7 10 14-10 15L5 27l12-22M5 12l12 22M5 12l22 7-22 8m23-9 6-5 4 2m-10 6 6 5 4-2"/>
    <g fill="var(--fig-mat)"><circle cx="5" cy="12" r="3"/><circle cx="5" cy="27" r="3"/>
    <circle cx="17" cy="5" r="3"/><circle cx="17" cy="34" r="3"/><circle cx="27" cy="19" r="4"/></g>`,
  motion: `<path d="M8 32h24M12 26q0-6 5-6t6 6M13 21l-5-7m10 6-6-8M12 8l10-5m-9 10 10-5m4-4 7 7m-10-3 6 6m0 4q-2-7 5-7l3 3"/>
    <circle cx="10" cy="11" r="3.5"/><circle cx="25" cy="6" r="3.5"/>
    <rect x="4" y="26" width="31" height="8" rx="4" fill="var(--fig-mat)"/>
    <g fill="var(--fig-mat)"><circle cx="10" cy="33" r="3.5"/><circle cx="29" cy="33" r="3.5"/></g>`,
  previous: '<path d="M32 20H7m11-11L7 20l11 11"/>',
  next: '<path d="M8 20h25M22 9l11 11-11 11"/>',
  replay: '<path d="M8 18a13 13 0 1 1 3 12M8 7v11h11"/>',
  pause: '<path stroke-width="6" d="M13 9v22M27 9v22"/>',
  play: '<path fill="currentColor" d="M11 7l21 13-21 13z"/>',
  transcript: '<path d="M6 9h28M6 20h28M6 31h18"/>'
};

function icon(key, weight = 1.9) {
  return `<svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor"
    stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
}

function podium(side) {
  return `<div class="db-rack" data-side="${side}" aria-hidden="true"></div>
    <div class="db-slot" data-side="${side}" aria-hidden="true">
      <div class="db-actor" data-side="${side}"><div class="db-portrait"></div></div>
    </div>
    <div class="db-podium" data-side="${side}">
      <div class="db-name"></div>
      <div class="db-chain">
        <div class="db-model">${icon(side)}<div><b></b><span></span></div></div>
        <div class="db-path"><i aria-hidden="true"></i><span></span></div>
        <div class="db-motion">${icon('motion')}<b></b></div>
      </div>
    </div>`;
}

function button(key, arrow = false) {
  return `<button type="button" class="ifig-btn${arrow ? ' icon-only' : ''}" data-job="${key}">
    ${icon(key, 3)}${arrow ? '' : '<span></span>'}</button>`;
}

function element(tag, cls, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  return el;
}

// Preserve the complete sentence, including punctuation and whitespace on either side of the lead.
function sentence(line, lang) {
  const el = element('div', 'db-line');
  const text = line[lang], lead = lang === 'zh' ? line.leadZh : line.lead;
  const at = lead ? text.indexOf(lead) : -1;
  if (at < 0) el.textContent = text;
  else el.append(element('span', '', text.slice(0, at)), element('strong', '', lead),
    element('span', '', text.slice(at + lead.length)));
  return el;
}

// "Sec3-3 + Sec3-2" -> §3.3 · §3.2; "Sec3-system §3.1 VLAs" -> §3.1.
function sections(src = '') {
  const found = [...src.matchAll(/§(\d+\.\d+)|Sec(\d+)-(\d+)\b/g)]
    .map(([, s, a, b]) => '§' + (s || `${a}.${b}`));
  return [...new Set(found)];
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
  const site = opts.siteRoot || new URL('../../../', import.meta.url);
  const signal = new AbortController();
  const events = { signal: signal.signal };
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const root = element('div', 'ifig-fig5debate');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-busy', 'true');
  container.append(root);

  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  let reduced = motion.matches || !!opts.reducedMotion;
  let data, observer, sizeObserver, navigation, error;
  let compact = false;
  let pending = opts.autoplay !== false && !reduced;
  let preview = !pending, visible = false, playing = false, hovering = false;
  let timer, leaveTimer, lastTick = 0, elapsed = 0;
  // lines: 0 = moderator question, 1..first-1 = openings, then for every round
  // one round card followed by its turns, and end = closing.
  let lines, rounds, first, end, step = 0;
  let stage, speech, cards, list, entries, bar, segs, pipAt, endPip, transport, balance, frame;
  const actors = {};
  const find = selector => root.querySelector(selector);
  const job = key => find(`[data-job="${key}"]`);
  const copy = () => COPY[lang];
  const current = () => lines[step];
  const speaking = line => line.kind === 'opening' || line.kind === 'turn';
  const openingStart = () => compact ? 1 : first - 1;
  const counter = () => first > 2 && step === first - 1;
  function millis() {
    const line = current(), length = line[lang].length;
    if (line.kind === 'question') return 1150;
    if (line.kind === 'closing') return 1200;
    if (line.kind === 'round') return 2300 + length * (lang === 'zh' ? 75 : 24);
    return Math.min(13000, Math.max(2600, length * (lang === 'zh' ? 120 : 55)));
  }
  const roundTitle = line => rounds[line.round].title[lang];

  function label(i) {
    const c = copy(), line = lines[i];
    switch (line.kind) {
      case 'question': return c.question;
      case 'closing': return c.closing;
      case 'opening': return `${c.short[line.speaker]} · ${c.opening}`;
      case 'round': return `${c.roundOf(line.round + 1, rounds.length)} · ${roundTitle(line)}`;
      default: return `${c.short[line.speaker]} · ${roundTitle(line)} · ${line.n}/${line.count}`;
    }
  }

  function build(script) {
    lines = [{ ...script.question, kind: 'question' }];
    for (const line of script.openings) lines.push({ ...line, kind: 'opening' });
    first = lines.length;
    let t = 0;
    rounds = script.rounds.map((round, r) => {
      const start = lines.length;
      lines.push({ kind: 'round', speaker: 'moderator', round: r, en: round.kicker.en, zh: round.kicker.zh });
      round.turns.forEach((turn, k) => lines.push({
        ...turn, kind: 'turn', round: r, n: k + 1, count: round.turns.length, t: ++t
      }));
      return { ...round, start, stop: lines.length - 1 };
    });
    lines.push({ ...script.closing, kind: 'closing' });
    end = lines.length - 1;
  }

  function init(script) {
    data = script;
    build(script);
    compact = root.getBoundingClientRect().width <= 640;
    step = pending ? 0 : openingStart();
    root.innerHTML = `
      <div class="db-head ifig-bar">
        <div class="db-question"><div class="db-kicker"></div><div class="db-prompt"></div></div>
        <div class="db-controls ifig-group">
          ${button('play')}${button('previous', true)}${button('next', true)}${button('replay')}
        </div>
      </div>
      <div class="db-stage">
        ${podium('generalist')}
        <div class="db-speech" aria-live="polite" aria-atomic="true"></div>
        <div class="db-scale" aria-hidden="true"></div>
        ${podium('specialist')}
      </div>
      <div class="db-foot ifig-bar">
        <div class="db-rail" role="group"></div>
        ${button('transcript')}
      </div>
      <div class="db-transcript" role="region" hidden></div>`;
    stage = find('.db-stage');
    balance = createBalance(stage, lines);
    speech = find('.db-speech');
    list = find('.db-transcript');
    bar = find('.db-rail');
    transport = job('play');
    list.id = `debate-transcript-${++serial}`;
    job('transcript').setAttribute('aria-controls', list.id);
    job('transcript').setAttribute('aria-expanded', 'false');
    for (const side of SIDES) {
      const portrait = find(`.db-actor[data-side="${side}"] .db-portrait`);
      actors[side] = portrait;
      // The full frames change gesture much more than lip shape. Keep the arms
      // on a phrase beat and use a small feathered mouth crop on a syllable beat.
      for (const pose of POSES) {
        const img = new Image(720, 720);
        img.alt = '';
        img.src = new URL(`assets/debate/${side}-${pose}.webp`, site);
        img.dataset.pose = pose;
        portrait.append(img);
        if (['talking-a', 'talking-b', 'listening'].includes(pose)) {
          const mouth = img.cloneNode();
          mouth.className = 'db-mouth';
          portrait.append(mouth);
        }
      }
    }
    // One segment per round: a labelled head that jumps to the round card,
    // then one pip per turn. A final pip marks the open-question closing.
    pipAt = [];
    segs = rounds.map((round, r) => {
      const seg = element('div', 'db-seg');
      seg.dataset.round = round.id;
      const head = element('button', 'db-seg-head');
      head.type = 'button';
      head.append(element('b', '', String(r + 1)), element('span', ''));
      head.addEventListener('click', () => seek(round.start), events);
      const track = element('div', 'db-seg-pips');
      for (let i = round.start + 1; i <= round.stop; i++) {
        const pip = element('button', 'db-pip');
        pip.type = 'button';
        pip.dataset.side = lines[i].speaker;
        pip.append(element('span', ''));
        pip.addEventListener('click', (k => () => seek(k))(i), events);
        track.append(pip);
        pipAt[i] = pip;
      }
      seg.append(head, track);
      bar.append(seg);
      return { seg, head, track, round };
    });
    endPip = element('button', 'db-pip db-endpip');
    endPip.type = 'button';
    endPip.dataset.side = 'moderator';
    endPip.append(element('span', ''));
    endPip.addEventListener('click', () => seek(end), events);
    bar.append(endPip);
    pipAt[end] = endPip;

    localize();
    root.setAttribute('aria-busy', 'false');
    transport.addEventListener('click', () => playing ? pause() : play(), events);
    job('previous').addEventListener('click', () => seek(Math.max(openingStart(), step - 1)), events);
    job('next').addEventListener('click', () => seek(Math.min(end, compact ? step + 1 : Math.max(first, step + 1))), events);
    job('replay').addEventListener('click', replay, events);
    job('transcript').addEventListener('click', () => {
      list.hidden = !list.hidden;
      job('transcript').setAttribute('aria-expanded', String(!list.hidden));
      if (!list.hidden) pause();
    }, events);
    root.addEventListener('keydown', event => {
      if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      job(event.key === 'ArrowLeft' ? 'previous' : 'next').click();
      if (event.target.closest('.db-rail')) {
        const line = current();
        (line.kind === 'round' ? segs[line.round].head : pipAt[step])?.focus();
      }
    }, events);
    // Hovering the spoken card holds the line for reading; leaving the card or
    // the figure resumes it. Only a real mouse resting on the card can hold.
    speech.addEventListener('pointerover', event => {
      if (!fine.matches || event.pointerType !== 'mouse' || !playing || step === end ||
          !event.target.closest('.db-card')) return;
      clearTimeout(leaveTimer);
      if (!hovering) {
        hovering = true;
        sync();
      }
    }, events);
    speech.addEventListener('pointerout', event => {
      if (!hovering || !visible || document.hidden || event.relatedTarget?.closest?.('.db-card')) return;
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(unhold, 500);
    }, events);
    root.addEventListener('pointerleave', () => { if (hovering) unhold(); }, events);
    window.addEventListener('blur', () => { if (hovering) unhold(); }, events);

    // §C: the debate opens on its first line once ≥35% has been in view for 120 ms,
    // pauses below 5%, and resumes the same line when the reader returns.
    observer = viewGate(root, inView => {
      visible = inView;
      if (pending && inView && !document.hidden) replay();
      else sync();
    });
    // Keep manual navigation and transcript highlights aligned with the single
    // opening slot in the 640 px container query, including on orientation changes.
    sizeObserver = new ResizeObserver(([entry]) => {
      const narrow = entry.contentRect.width <= 640;
      if (narrow === compact) return;
      compact = narrow;
      if (preview) step = openingStart();
      if (step < first) render();
    });
    sizeObserver.observe(root);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && pending && visible) replay();
      else sync();
    }, events);
    motion.addEventListener('change', () => {
      reduced = motion.matches || !!opts.reducedMotion;
      if (reduced) seek(openingStart());
      else render();
    }, events);
    if (navigation) navigation();
  }

  function localize() {
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const c = copy();
    if (error) { root.textContent = c.unavailable; return; }
    if (!data) return;
    root.setAttribute('aria-label', data.question[lang]);
    find('.db-question .db-kicker').textContent = c.question;
    find('.db-prompt').textContent = data.question[lang];
    balance.setLang(lang, c, i => {
      const line = lines[i];
      if (line.kind === 'opening') return { small: c.opening, tag: '', title: c.opening };
      return {
        small: `${roundTitle(line)} · ${line.n}/${line.count}`,
        tag: c.weight(line.round + 1),
        title: `${c.roundShort(line.round + 1)} · ${roundTitle(line)}`
      };
    });
    for (const key of ['previous', 'next', 'replay', 'transcript']) {
      const btn = job(key);
      btn.setAttribute('aria-label', c[key]);
      btn.title = c[key];
      const span = btn.querySelector('span');
      if (span) span.textContent = c[key];
    }
    for (const side of SIDES) {
      const pane = find(`.db-podium[data-side="${side}"]`);
      const [name, model, detail, path] = c[side];
      for (const [selector, text] of [['.db-name', name], ['.db-model b', model],
        ['.db-model span', detail], ['.db-path span', path], ['.db-motion b', c.motion]]) {
        pane.querySelector(selector).textContent = text;
      }
    }
    bar.setAttribute('aria-label', c.rail);
    for (const { head, round } of segs) {
      const title = label(round.start);
      head.querySelector('span').textContent = round.title[lang];
      head.title = `${title} — ${round.kicker[lang]}`;
      head.setAttribute('aria-label', head.title);
    }
    pipAt.forEach((pip, i) => {
      if (!pip) return;
      const title = label(i);
      pip.title = title;
      pip.setAttribute('aria-label', title);
    });
    // The cards share one grid cell. Its intrinsic height follows the longest
    // real line, so the rail stays under the reader's finger as the speaker changes.
    cards = lines.map((line, i) => !i ? null : line.kind === 'round' ? roundCard(i) : card(i));
    const openings = element('div', 'db-openings');
    openings.append(...cards.slice(1, first));
    speech.replaceChildren(openings, ...cards.slice(first));
    transcript();
    render();
  }

  // Rounds become headed groups; every line keeps its section and cite keys.
  function transcript() {
    const c = copy();
    list.setAttribute('aria-label', c.transcript);
    entries = [];
    const entry = (i, kicker) => {
      const line = lines[i], item = element('li', 'db-entry');
      item.dataset.side = line.speaker;
      const body = element('div', 'db-body');
      body.append(sentence(line, lang));
      const refs = line.from ? [c.figure] : [];
      if (refs.length || line.cite?.length) {
        const meta = element('div', 'db-cite');
        if (refs.length) meta.append(element('span', '', refs.join(' · ')));
        if (line.cite?.length) {
          const names = line.cite.map(k => shortNames[k]).filter(Boolean);
          const keys = element('span', 'db-keys', names.length ? names.join(' · ') : '');
          meta.append(keys);
        }
        item.dataset.cite = (line.cite || []).join(' ');
        body.append(meta);
      }
      item.append(element('div', 'db-kicker', kicker), body);
      entries[i] = item;
      return item;
    };
    const lead = element('ol', 'db-tgroup');
    for (let i = 0; i < first; i++) lead.append(entry(i, label(i)));
    const groups = rounds.map((round, r) => {
      const group = element('section', 'db-tround');
      const head = element('div', 'db-thead');
      head.dataset.side = 'moderator';
      head.append(element('span', 'db-kicker', c.roundOf(r + 1, rounds.length)),
        element('b', '', round.title[lang]), element('span', 'db-tq', round.kicker[lang]));
      entries[round.start] = head;
      const turns = element('ol', 'db-tgroup');
      for (let i = round.start + 1; i <= round.stop; i++) {
        turns.append(entry(i, `${c.short[lines[i].speaker]} · ${lines[i].n}/${lines[i].count}`));
      }
      group.append(head, turns);
      return group;
    });
    const tail = element('ol', 'db-tgroup');
    tail.append(entry(end, label(end)));
    list.replaceChildren(lead, ...groups, tail);
  }

  function roundCard(i) {
    const line = lines[i], round = rounds[line.round];
    const bubble = element('div', 'db-card db-round');
    bubble.dataset.side = 'moderator';
    const dots = element('div', 'db-round-dots');
    dots.setAttribute('aria-hidden', 'true');
    dots.append(...rounds.map((_, r) => {
      const dot = element('i', r < line.round ? 'db-past' : r === line.round ? 'db-now' : '');
      return dot;
    }));
    bubble.append(dots, element('div', 'db-kicker', copy().roundOf(line.round + 1, rounds.length)),
      element('div', 'db-round-title', round.title[lang]), element('div', 'db-round-q', line[lang]));
    return bubble;
  }

  function card(i) {
    const line = lines[i], bubble = element('div', 'db-card');
    bubble.dataset.side = line.speaker;
    const heading = element('div', 'db-kicker', label(i));
    if (i < end) {
      const ribbon = element('div', 'db-ribbon', lang === 'zh' ? line.leadZh : line.lead);
      ribbon.setAttribute('aria-hidden', 'true');
      bubble.append(ribbon);
      const cadence = element('span', 'db-cadence');
      cadence.setAttribute('aria-hidden', 'true');
      cadence.append(...Array.from({length: 3}, () => element('i', '')));
      heading.append(cadence);
    }
    bubble.append(heading, sentence(line, lang));
    const length = line[lang].length;
    if (length > (lang === 'zh' ? 125 : 315)) bubble.classList.add('db-long');
    if (i >= first && length < (lang === 'zh' ? 76 : 195)) bubble.classList.add('db-short');
    return bubble;
  }

  function render() {
    const line = current();
    const opening = step < first;
    const active = preview && !compact ? 'moderator' : line.speaker;
    root.classList.toggle('db-reduced', reduced);
    root.classList.toggle('db-intro', !step);
    root.classList.toggle('db-ending', step === end);
    root.classList.toggle('db-roundcard', line.kind === 'round');
    root.classList.toggle('db-animated', playing);
    stage.dataset.active = active;
    balance.show(step, active, playing && !reduced, elapsed, millis());
    cards.forEach((bubble, i) => {
      if (!bubble) return;
      const shown = i === step || (!compact && opening && i < step);
      bubble.classList.toggle('db-current', i === step);
      bubble.classList.toggle('db-shown', shown);
      bubble.setAttribute('aria-hidden', String(!shown));
    });
    job('previous').disabled = step <= openingStart();
    job('next').disabled = step === end;
    // The round in focus: the one being argued, or round 1 while the openings run.
    const focus = step === end ? -1 : opening ? 0 : line.round;
    for (const { seg, head, round } of segs) {
      const r = rounds.indexOf(round);
      const inside = step >= round.start && step <= round.stop;
      seg.classList.toggle('db-on', inside);
      seg.classList.toggle('db-focus', r === focus);
      seg.classList.toggle('db-past', step > round.stop);
      const count = round.stop - round.start;
      const k = inside ? step - round.start : step > round.stop ? count + 1 : 0;
      seg.style.setProperty('--fill', k ? `${Math.min(100, (k - .5) / count * 100)}%` : '0%');
      if (step === round.start) head.setAttribute('aria-current', 'step');
      else head.removeAttribute('aria-current');
    }
    pipAt.forEach((pip, i) => {
      if (!pip) return;
      pip.classList.toggle('db-done', i < step);
      if (i === step) pip.setAttribute('aria-current', 'step');
      else pip.removeAttribute('aria-current');
    });
    entries.forEach((item, i) => {
      if (!item) return;
      if (i === step || (!compact && preview && i > 0 && i < step)) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    paintPoses();
    sync();
  }

  function paintPoses() {
    const line = current();
    const portion = elapsed / millis();
    if (line.kind === 'turn') pipAt[step].style.setProperty('--read', Math.min(100, portion * 100) + '%');
    for (const side of SIDES) {
      const subject = actors[side];
      let pose = 'listening', mouth = '';
      if (line.kind === 'closing') {
        if (playing && portion < 1) pose = 'nod';
      } else if (line.kind === 'round') {
        // Both weigh the new question before the first reply.
        pose = 'thinking';
      } else if (side === line.speaker && (!preview || compact)) {
        pose = 'talking-a';
        if (playing) {
          const text = line[lang], lead = lang === 'zh' ? line.leadZh : line.lead;
          const offset = Math.max(0, text.indexOf(lead)) / text.length;
          const emphasis = elapsed - offset * millis();
          if (emphasis >= -100 && emphasis < Math.min(1400, millis() * 0.33)) pose = 'emphatic';
          else if (Math.floor(elapsed / 1540) % 2) pose = 'talking-b';
          mouth = mouthBeat(elapsed).pose;
        }
      } else if (counter() && (elapsed >= COUNTER_MS || (preview && compact))) {
        pose = 'thinking';
      } else if (line.kind === 'turn' && (!playing || (portion > REACT_IN && portion < REACT_OUT))) {
        // The listener weighs each point and acknowledges the one that closes a round.
        pose = line.n === line.count ? 'nod' : 'thinking';
      }
      if (subject.dataset.pose !== pose) subject.dataset.pose = pose;
      if (subject.dataset.mouth !== mouth) subject.dataset.mouth = mouth;
    }
  }

  // Only schedule the next phoneme or beat. CSS handles continuous motion.
  function tick() {
    const now = performance.now();
    elapsed += now - lastTick;
    lastTick = now;
    if (elapsed >= millis() - 1 && step < end) {
      step++;
      elapsed = 0;
      render();
    } else {
      paintPoses();
      schedule();
    }
  }
  function schedule() {
    const duration = millis(), left = duration - elapsed;
    if (step === end && left <= 0) return; // Leave just the visible, pausable idle breath.
    let delay = left;
    const line = current();
    if (speaking(line)) {
      delay = Math.min(delay, mouthBeat(elapsed).remaining);
      const cues = counter() ? [COUNTER_MS] :
        line.kind === 'turn' ? [Math.floor(duration * REACT_IN) + 1, duration * REACT_OUT] : [];
      for (const cue of cues) {
        if (cue > elapsed) delay = Math.min(delay, cue - elapsed);
      }
    }
    timer = setTimeout(tick, Math.max(1, Math.ceil(delay)));
  }
  function sync() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    if (!visible || document.hidden || !playing) {
      clearTimeout(leaveTimer);
      hovering = false;
    }
    const running = playing && visible && !document.hidden && !hovering && !reduced;
    // Preserve the fraction of a mouth beat already spent in a weight drop
    // when leaving the viewport, hovering the text or pressing Pause.
    if (!running && root.classList.contains('db-running') && root.classList.contains('db-animated')) {
      elapsed = Math.min(millis(), elapsed + Math.max(0, performance.now() - lastTick));
    }
    root.classList.toggle('db-running', running);
    root.classList.toggle('db-reading', hovering || !playing);
    root.classList.toggle('db-holding', hovering && playing);
    transport.hidden = reduced;
    transport.setAttribute('aria-pressed', String(playing));
    const action = playing ? 'pause' : 'play';
    if (transport.dataset.action !== action) {
      transport.dataset.action = action;
      transport.querySelector('svg').outerHTML = icon(action, 3);
    }
    transport.querySelector('span').textContent = copy()[action];
    // Exposed for the R9 in-view check: idle = first line, not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced ? 'static' : pending ? 'idle' : running ? 'run' : 'pause';
    host.dataset.motionT = step;
    if (running) {
      lastTick = performance.now();
      schedule();
      if (speaking(current())) frame = requestAnimationFrame(moveBeam);
    }
  }
  // Use the dialogue clock for the brief weight drop and beam response.
  // On round cards and at closing there is no frame loop and the beam rests level.
  function moveBeam(now) {
    balance.draw(elapsed + Math.max(0, now - lastTick));
    frame = requestAnimationFrame(moveBeam);
  }
  function unhold() {
    clearTimeout(leaveTimer);
    hovering = false;
    sync();
  }
  function seek(i) {
    pending = playing = hovering = false;
    preview = i < first;
    elapsed = 0;
    step = i;
    render();
  }
  function pause() {
    if (!data) { navigation = pause; return; }
    if (pending) return seek(openingStart());
    playing = false;
    sync();
  }
  function play() {
    if (!data) { navigation = play; return; }
    if (reduced || playing) return;
    if (pending || (preview && step === openingStart())) return replay();
    preview = false;
    playing = true;
    if (root.classList.contains('db-animated')) sync();
    else render();
  }
  function replay() {
    if (!data) { navigation = replay; return; }
    if (reduced) return seek(openingStart());
    clearTimeout(leaveTimer);
    pending = hovering = preview = false;
    playing = true;
    step = elapsed = 0;
    render();
  }

  // Show paper short names instead of raw BibTeX keys in the transcript.
  const shortNames = {};
  const namesReady = fetch(new URL('data/papers.json?v=20261222-r23', site), { signal: signal.signal })
    .then(r => r.ok ? r.json() : null)
    .then(d => { for (const q of d?.papers || []) shortNames[q.id] = q.short; })
    .catch(() => {});
  fetch(new URL('data/debate-script.json?v=20261222-r23-inference', site), { signal: signal.signal })
    .then(response => namesReady.then(() => response))
    .then(response => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    }).then(script => {
      if (!signal.signal.aborted) init(script);
    }).catch(err => {
      if (signal.signal.aborted) return;
      console.warn('[fig5debate]', err);
      error = true;
      root.setAttribute('aria-busy', 'false');
      root.setAttribute('role', 'alert');
      localize();
    });

  return {
    setLang(next) {
      const chosen = next === 'zh' ? 'zh' : 'en';
      if (lang === chosen) return;
      if (data) {
        const fraction = elapsed / millis();
        lang = chosen;
        elapsed = fraction * millis();
      } else lang = chosen;
      localize();
    },
    play, pause, replay,
    destroy() {
      signal.abort();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      clearTimeout(leaveTimer);
      observer?.disconnect();
      sizeObserver?.disconnect();
      root.remove();
    }
  };
}
