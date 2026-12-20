// Figure 5 — Tool-Using Generalists vs. Action-Native Specialists
// Paper text, emphasis and speaker order all come from debate-script.json.
import { createBalance } from './balance.js';

const SIDES = ['generalist', 'specialist'];
const POSES = ['listening', 'thinking', 'nod', 'talking-a', 'talking-b', 'emphatic'];
const CADENCE_MS = [130, 195, 145, 250, 125, 180, 240];
const CYCLE_MS = CADENCE_MS.reduce((sum, ms) => sum + ms, 0);
const COUNTER_MS = 350;
const REACT_IN = 0.18, REACT_OUT = 0.88;
const NOD_TURNS = [5, 8, 9];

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
    turn: 'Turn', transcript: 'Transcript', play: 'Play', pause: 'Pause', replay: 'Replay',
    previous: 'Previous turn', next: 'Next turn', rail: 'Debate turns', vs: 'VS',
    generalist: ['The Generalist', 'Tool-Using LLM', 'Call tools or write code', 'via tools / code'],
    specialist: ['The Robotics Specialist', 'Action-Native Policy', 'Reason and predict actions', 'native actions'],
    short: { generalist: 'Generalist', specialist: 'Specialist' },
    motion: 'Arm and Base Motion', unavailable: 'The debate transcript could not be loaded.'
  },
  zh: {
    question: '开放议题 · 译文', opening: '开场', closing: '结语 · 仍是开放问题',
    turn: '第', transcript: '完整实录', play: '播放', pause: '暂停', replay: '重播',
    previous: '上一轮', next: '下一轮', rail: '辩论轮次', vs: 'VS',
    generalist: ['通才', '使用工具的 LLM', '调用工具或编写代码', '通过工具 / 代码'],
    specialist: ['机器人专才', '动作原生策略', '推理并预测动作', '原生动作'],
    short: { generalist: '通才', specialist: '机器人专才' },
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

let serial = 0;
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
  // 0 = moderator, 1..first-1 = opening lines, first..end-1 = turns, end = closing.
  let lines, first, end, step = 0;
  let stage, speech, cards, list, pips, bar, transport, balance, frame;
  const actors = {};
  const find = selector => root.querySelector(selector);
  const job = key => find(`[data-job="${key}"]`);
  const copy = () => COPY[lang];
  const current = () => lines[step];
  const openingStart = () => compact ? 1 : first - 1;
  const millis = () => step === 0 ? 1150 : step === end ? 1200 :
    Math.min(9000, Math.max(2600, current()[lang].length * (lang === 'zh' ? 120 : 55)));

  function label(i) {
    const c = copy();
    if (!i) return c.question;
    if (i === end) return c.closing;
    const n = i - first + 1;
    const count = `${String(n).padStart(2, '0')} / ${data.turns.length}`;
    const phase = n <= 0 ? c.opening : `${c.turn} ${count}${lang === 'zh' ? ' 轮' : ''}`;
    return `${c.short[lines[i].speaker]} · ${phase}`;
  }

  function init(script) {
    data = script;
    lines = [data.question, ...data.openings, ...data.turns, data.closing];
    first = data.openings.length + 1;
    end = lines.length - 1;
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
        <span class="db-position" aria-hidden="true"></span>
        ${button('transcript')}
      </div>
      <ol class="db-transcript" hidden></ol>`;
    stage = find('.db-stage');
    balance = createBalance(stage, lines, first, end);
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
    pips = lines.slice(first).map(({ speaker }, k) => {
      const pip = element('button', 'db-pip');
      pip.type = 'button';
      pip.dataset.side = speaker;
      pip.append(element('span', ''));
      pip.addEventListener('click', () => seek(first + k), events);
      bar.append(pip);
      return pip;
    });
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
      if (event.target.closest('.db-pip') && step >= first) pips[step - first].focus();
    }, events);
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

    observer = new IntersectionObserver(entries => {
      const ratio = entries.at(-1).intersectionRatio;
      visible = ratio >= 0.05;
      if (pending && ratio >= 0.28 && !document.hidden) replay();
      else sync();
    }, { threshold: [0, 0.05, 0.28], rootMargin: '0px 0px -8% 0px' });
    observer.observe(root);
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
      if (!document.hidden && pending) {
        observer.unobserve(root);
        observer.observe(root);
      } else sync();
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
    balance.setLang(lang, c);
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
    pips.forEach((pip, k) => {
      const title = label(first + k);
      pip.title = title;
      pip.setAttribute('aria-label', title);
    });
    // The cards share one grid cell. Its intrinsic height follows the longest
    // real line, so the pips stay under the reader's finger as the speaker changes.
    cards = lines.map((_, i) => i ? card(i) : null);
    const openings = element('div', 'db-openings');
    openings.append(...cards.slice(1, first));
    speech.replaceChildren(openings, ...cards.slice(first));
    list.setAttribute('aria-label', c.transcript);
    list.replaceChildren(...lines.map((line, i) => {
      const item = element('li', 'db-entry');
      item.dataset.side = line.speaker;
      item.append(element('div', 'db-kicker', label(i)), sentence(line, lang));
      return item;
    }));
    render();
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
    const opening = step < first;
    const active = preview && !compact ? 'moderator' : current().speaker;
    root.classList.toggle('db-reduced', reduced);
    root.classList.toggle('db-intro', !step);
    root.classList.toggle('db-ending', step === end);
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
    find('.db-position').textContent = opening ? copy().opening : label(step);
    pips.forEach((pip, k) => {
      const i = first + k;
      pip.classList.toggle('db-done', i < step);
      if (i === step) pip.setAttribute('aria-current', 'step');
      else pip.removeAttribute('aria-current');
    });
    for (const [i, item] of [...list.children].entries()) {
      if (i === step || (!compact && preview && i > 0 && i < step)) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    }
    paintPoses();
    sync();
  }

  function paintPoses() {
    const line = current();
    const portion = elapsed / millis();
    if (step >= first && step < end) {
      pips[step - first].style.setProperty('--read', Math.min(100, portion * 100) + '%');
    }
    for (const side of SIDES) {
      const subject = actors[side];
      let pose = 'listening', mouth = '';
      if (step === end) {
        if (playing && portion < 1) pose = 'nod';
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
      } else if (step === 2 && (elapsed >= COUNTER_MS || (preview && compact))) {
        pose = 'thinking';
      } else if (step >= first && (!playing || (portion > REACT_IN && portion < REACT_OUT))) {
        pose = NOD_TURNS.includes(step - first + 1) ? 'nod' : 'thinking';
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
    if (step > 0 && step < end) {
      delay = Math.min(delay, mouthBeat(elapsed).remaining);
      const cues = step === 2 ? [COUNTER_MS] :
        step >= first ? [Math.floor(duration * REACT_IN) + 1, duration * REACT_OUT] : [];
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
    transport.hidden = reduced;
    transport.setAttribute('aria-pressed', String(playing));
    const action = playing ? 'pause' : 'play';
    if (transport.dataset.action !== action) {
      transport.dataset.action = action;
      transport.querySelector('svg').outerHTML = icon(action, 3);
    }
    transport.querySelector('span').textContent = copy()[action];
    if (running) {
      lastTick = performance.now();
      schedule();
      if (step && step < end) frame = requestAnimationFrame(moveBeam);
    }
  }
  // Use the dialogue clock for the brief weight drop and beam response.
  // At closing there is no frame loop and the pivot stays exactly level.
  function moveBeam(now) {
    balance.draw(elapsed + Math.max(0, now - lastTick));
    frame = requestAnimationFrame(moveBeam);
  }
  function unhold() {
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

  fetch(new URL('data/debate-script.json', site), { signal: signal.signal })
    .then(response => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json();
    }).then(script => {
      if (!signal.signal.aborted) init(script);
    }).catch(() => {
      if (signal.signal.aborted) return;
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
