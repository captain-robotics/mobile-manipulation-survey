// Table A.4 · one scene per entry, ordered exactly as in the appendix.
// The Chinese field vocabulary follows DATASET_VALUES_ZH in the site.
const ZH = {
  'Ego+exo RGB, prop.': '第一+外部视角 RGB、本体感知',
  'Retargeting+RL': '重定向+强化学习',
  'cuRobo planning': 'cuRobo 规划',
  'Task IDs, contact': '任务 ID、接触',
  'H+W RGB, prop.': '头/腕 RGB、本体感知',
  'E RGB, prop.': '第一人称 RGB、本体感知',
  'E RGB, robot state': '第一人称 RGB、机器人状态',
  'E RGB, state': '第一人称 RGB、状态',
  'E RGB, sim. state': '第一人称 RGB、仿真状态',
  'H+W RGB-D, prop.': '头/腕 RGB-D、本体感知',
  'RGB-D, PC, state': 'RGB-D、点云、状态',
  'Task/obj. IDs': '任务/物体 ID',
  'Plan.+MPC+RL': '规划+MPC+RL',
  'Img., sim. state': '图像、仿真状态',
  'Subtask signals': '子任务信号',
  'Demo adapt.': '示教适配',
  'RGB, prop.': 'RGB、本体感知',
  'Task text': '任务文本',
  'Teleop.+MimicGen': '遥操作+MimicGen',
  'Language': '自然语言',
  'Traj. opt.': '轨迹优化',
  'Keyboard teleop.': '键盘遥操作',
  'Body/hand/obj. PC': '身体/手/物体点云',
  'Handover goal': '交接目标',
  'Motion planning': '运动规划',
  'H/W RGB, prop.': '头/腕 RGB、本体感知',
  'Subtask goals': '子任务目标',
  'Demo adapt.+plan.': '示教适配+规划',
  'MV RGB, state': '多视角 RGB、状态',
  'Teleop. + planning': '遥操作+规划',
  'RGB-D, sim. state': 'RGB-D、仿真状态',
  'Language, masks': '自然语言、掩码',
  'MV RGB, prop.': '多视角 RGB、本体感知',
  'Visibility': '可见性',
  'Expert planner': '专家规划器',
  'Success': '成功标记',
  'Skill labels': '技能标签',
  'Teleop.': '遥操作',
  'Task text, goals': '任务文本、目标',
  'Images, state': '图像、状态',
  'Skill scripts+plan.': '技能脚本+规划',
  'Policy rollouts': '策略采样轨迹',
  'Task text, success': '任务文本、成功标记',
  'Plan.+base ctrl.': '规划+底盘控制',
  'Reward, task IDs': '奖励、任务 ID',
  'VR teleop.': 'VR 遥操作',
  'Task IDs': '任务 ID',
  'Isaac Lab Mimic': 'Isaac Lab Mimic',
  'Ego RGB, prop.': '第一人称 RGB、本体感知',
  'Whole-body planning': '全身运动规划',
  'Motion primitives': '运动原语',
  'Robot/obj. motion': '机器人/物体运动',
  'Video retarget+track': '视频重定向+跟踪',
  'Ego RGB, robot state': '第一人称 RGB、机器人状态',
  'VR teleop.+plan.': 'VR 遥操作+规划',
  'Ego RGB, state': '第一人称 RGB、状态',
  'Object name': '物体名称',
  'Scripted controller': '脚本控制器',
  'Task stages': '任务阶段',
  'VR teleop.+aug.': 'VR 遥操作+增广',
  'Ego RGB, sim. state': '第一人称 RGB、仿真状态',
  'Generated prog.': '生成程序',
  'Task IDs/stages': '任务 ID/阶段',
  'MV render, obj. state': '多视角渲染、物体状态',
  'Task predicates': '任务谓词',
  'Video-guided prog.': '视频引导程序',
  'RL': '强化学习',
  'Img., geo., state': '图像、几何、状态',
  'RGB-D, masks, pose': 'RGB-D、掩码、位姿',
  'Robot/obj. state': '机器人/物体状态',
  'Whole-body opt.': '全身优化',
  'RGB-D, prop.': 'RGB-D、本体感知',
  'Visual obs.': '视觉观测',
  'Policy actions': '策略动作',
  'MV img., state': '多视角图像、状态',
  'Action/obj. phases': '动作/物体阶段',
  'Task text, preference': '任务文本、偏好',
  'Autopilot+AI/human': '自动驾驶+AI/人工',
  'H/W RGB-D, prop.': '头/腕 RGB-D、本体感知',
  'Inferred contact': '推断接触',
  'MV img., prop.': '多视角图像、本体感知',
  'Task text, IDs': '任务文本、ID',
  'Bowl grasp': '碗的抓取',
  'Reward, discount': '奖励、折扣因子',
  'Demo adapt.+track': '示教适配+跟踪',
  'Skill plans+track.': '技能规划+跟踪',
  'MoCap+VR teleop.': '动捕+VR 遥操作',
  'Task text, targets': '任务文本、目标',
  'Motion adapt.+plan.': '运动适配+规划',
};

const GROUPS = [
  ['Wheeled and planar-base mobile manipulators', '轮式与平面基座移动操作机器人', 'Wheeled / planar', '轮式 / 平面基座'],
  ['Humanoids (including floating-base variants)', '人形机器人（含浮动基座）', 'Humanoid', '人形'],
  ['Mixed (wheeled and bipedal)', '混合形态（轮式与双足）', 'Mixed', '混合形态'],
];
const pad = n => String(n).padStart(2, '0');
const mod = (n, length) => ((n % length) + length) % length;
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function webUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (['https:', 'http:'].includes(url.protocol)) return url;
  } catch { /* No verified link. */ }
  return null;
}
function media(row, base) {
  const frames = row.simFrames?.filter(f => f.src).slice(0, 4) || [];
  if (!frames.length && row.thumb) frames.push({ ...row.thumbProvenance, src:row.thumb, size:row.thumbSize });
  return frames.flatMap(f => {
    const src = new URL(f.src, base);
    if (src.origin !== location.origin) return [];
    return [{ src:src.href, caption:f.caption, page:webUrl(f.pageUrl) || webUrl(f.imageUrl) || webUrl(row.officialUrl) }];
  });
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
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const controller = new AbortController();
  const { signal } = controller;
  const root = document.createElement('div');
  root.className = 'ifig-simfilm';
  root.setAttribute('role','group');
  root.setAttribute('aria-busy','true');
  container.replaceChildren(root);
  const $ = sel => root.querySelector(sel);
  const t = (en, cn) => zh ? cn : en;
  let zh = opts.lang === 'zh', reduced = motion.matches, forceReduce = false;
  let paused = opts.autoplay === false, entered = false, visible = false, ready = false, failed = false;
  let rows = [], items = [], cards = [], filter = 0;
  let viewport, track, detail, scrub, playBtn, nextBtn, prevBtn, position;
  let cardWidth = 0, width = 0, stride = 0, narrow = false, native = false;
  // Distances are measured in card strides. Velocity and coast use CSS pixels/s.
  let offset = 0, center = -1, selected = -1, hover = null, focus = null, pin = null;
  let velocity = 0, coast = 0, grace = 0, drag = null, slide = null, suppressClick = false;
  let raf = 0, last = 0, sceneTime = 0, frames = [], inspect = false, expanded = false;
  let rails, lastOffset = 0, railOffset = 0;
  const canPlay = () => loops() || items[0]?.media.length > 1;
  const wrap = i => mod(i, items.length);
  const loops = () => items.length >= 5;
  const running = () => entered && visible && !reduced && !document.hidden && !signal.aborted;
  const stop = () => paused || native || !canPlay() || !!drag || !!slide;
  const hold = () => hover !== null || focus !== null || inspect || grace > 0;
  const value = raw => {
    if (raw == null || raw === '–') return '—';
    const v = (zh && ZH[raw]) || raw;
    return esc(v).replace(/\^([a-z])/gi, (_, mark) =>
      `<sup title="${mark === 'f' ? t('Task families','任务族') : t('Table A.4','附录表 A.4')}">${mark}</sup>`);
  };
  const hours = d => d.hours == null ? '—' : `${value(d.hoursRaw)} ${t('h','小时')}`;
  const group = d => GROUPS.find(g => g[0] === d.group);
  function filmCaption(d) {
    return `<span class="number">#${pad(d.order)}</span><strong>${esc(d.name)}</strong>
      <span>${esc(d.year)}</span>${d.hours == null ? '' : `<span class="duration">${hours(d)}</span>`}`;
  }

  function card(d, i) {
    return `<div class="scene" data-index="${i}">
      <button type="button" class="plate" tabindex="-1" aria-expanded="false">
        <span class="frame">
          <span class="type" aria-hidden="true">
            <span>${t('SIM', '仿真')} · #${pad(d.order)} / ${rows.length} · ${esc(d.year)}</span>
            <strong>${esc(d.name)}</strong>
            <span><b>${t('OBS','观测')}</b> ${value(d.fields.obs)}</span>
            <span><b>${t('ACT','动作')}</b> ${value(d.fields.actionSource)}</span>
            <span>${t('Table A.4 · No preview media','附录表 A.4 · 暂无预览图')}</span>
          </span>
        </span>
        <span class="name">${filmCaption(d)}</span>
      </button>
    </div>`;
  }

  function setLink(anchor, url, caption) {
    anchor.hidden = !url;
    anchor.textContent = caption;
    if (url) anchor.href = url.href;
    else anchor.removeAttribute('href');
  }

  function credit() {
    const d = items[selected];
    const index = frames[selected], source = d.media[index]?.page;
    $('.media-nav').hidden = d.media.length <= 1;
    $('output').textContent = `${index+1} / ${d.media.length}`;
    setLink($('.credit'), source, `${t('Image','图源')} · ${source?.hostname || ''} ↗`);
  }

  function drawer(open) {
    if (!ready) return;
    expanded = open;
    detail.classList.toggle('open', open);
    detail.querySelector('[data-details]').setAttribute('aria-expanded',open);
    detail.querySelector('.drawer').inert = !open;
    cards[selected]?.querySelector('button').setAttribute('aria-expanded',open);
    if (!open) pin = null;
  }

  function inspectScene(i) {
    if (!items[i]) return;
    if (narrow && i !== center) seek(i);
    else pause();
    pin = i;
    show(i);
    drawer(true);
  }

  function show(i) {
    if (i === selected || !items[i]) return;
    if (cards[selected]) {
      cards[selected].classList.remove('current');
      cards[selected].querySelector('button').setAttribute('aria-expanded','false');
    }
    selected = i;
    cards[i].classList.add('current');
    cards[i].querySelector('button').setAttribute('aria-expanded',expanded);
    const d = items[i], g = group(d), f = d.fields;
    const pairs = [
      [t('Tasks','任务数'), value(f.tasks)], [t('Trajectories','轨迹数'), value(f.traj)],
      [t('Duration', '时长'), hours(d)], [t('Action source','动作来源'), value(f.actionSource)],
      [t('Observations','观测'), value(f.obs)], [t('Labels','标注'), value(f.labels)],
    ];
    const facts = [];
    if (f.tasks && f.tasks !== '–') {
      facts.push(`${value(f.tasks)} ${t(/^1(?:\^.|$)/.test(f.tasks) ? 'task' : 'tasks','项任务')}`);
    }
    if (f.traj && f.traj !== '–') facts.push(`${value(f.traj)} ${t('traj.','条轨迹')}`);
    $('.mobile-caption').innerHTML = filmCaption(d);
    $('.summary').innerHTML = `<span class="number">#${pad(d.order)} / ${rows.length}</span>
      <strong>${esc(d.name)}</strong> <span class="year">${esc(d.year)}</span>
      <span class="facts">${facts.join(' · ')}</span>${d.hours == null ? '' : `<span class="duration">${hours(d)}</span>`}`;
    $('.group').textContent = zh && g ? g[1] : d.group;
    $('dl').innerHTML = pairs.map(([k,v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    const url = webUrl(d.officialUrl) || d.media.find(m => m.page)?.page;
    setLink($('.official'), url, t('Official source ↗','官方来源 ↗'));
    credit();
  }

  // Keep one original under its replacement until the full dissolve completes.
  // Rapid manual steps can interrupt a dissolve without accumulating layers.
  function loadFrame(i) {
    const d = items[i], index = frames[i], m = d.media[index];
    if (!m || !visible) return;
    const box = cards[i].querySelector('.frame');
    if (box.lastElementChild?.src === m.src) return;
    box.querySelectorAll('img:not(.ready)').forEach(img => img.remove());
    const old = box.querySelector('img.ready:last-child');
    if (old) {
      old.classList.remove('dissolve');
      box.querySelectorAll('img').forEach(img => { if (img !== old) img.remove(); });
      if (old.src === m.src) return;
    }
    const img = new Image();
    img.alt = zh ? d.name + ' · 仿真图像 ' + (index + 1) : (m.caption || d.name);
    img.draggable = false;
    img.decoding = 'async';
    box.append(img);
    img.src = m.src;
    img.decode().then(() => {
      if (!img.isConnected || img !== box.lastElementChild) return;
      box.classList.add('loaded');
      if (old && running()) {
        // Starting at zero opacity is important even for a memory-cache hit.
        img.classList.add('dissolve');
        const finish = () => {
          old.remove();
          img.classList.remove('dissolve');
        };
        img.addEventListener('transitionend',finish,{once:true});
        img.addEventListener('transitioncancel',finish,{once:true});
      } else old?.remove();
      img.classList.add('ready');
    }).catch(() => {
      if (!img.isConnected) return;
      img.remove();
      d.media = d.media.filter(other => other !== m);
      frames[i] = 0;
      if (i === selected) credit();
      if (!d.media.length) box.classList.remove('loaded');
      else loadFrame(i);
    });
  }

  // Five nearby scenes (plus a pinned selection) × at most two images each.
  function loadImages() {
    if (!visible || center < 0) return;
    const near = new Set([selected]);
    for (let delta=-2; delta<=2; delta++) {
      const i = native ? center + delta : wrap(center+delta);
      if (cards[i]) near.add(i);
    }
    cards.forEach((el,i) => {
      if (near.has(i)) return;
      el.querySelectorAll('img').forEach(img => img.remove());
      el.querySelector('.frame').classList.remove('loaded');
    });
    for (const i of near) loadFrame(i);
  }

  function changeFrame(i, step) {
    const count = items[i].media.length;
    if (count <= 1) return;
    frames[i] = mod(frames[i] + step, count);
    if (selected === i) credit();
    loadFrame(i);
  }

  // Stagger the four phases by 700 ms, so every visible scene advances
  // every 2.8 seconds. Geometry is cached at resize, never read in a tick.
  function advanceImages(ms) {
    const beat = Math.floor(sceneTime / 700);
    sceneTime += ms;
    if (beat === Math.floor(sceneTime / 700)) return;
    const edge = (width + cardWidth) / (2 * stride);
    for (let index = Math.ceil(offset-edge); index <= Math.floor(offset+edge); index++) {
      const i = wrap(index);
      if (i % 4 === beat % 4 && (loops() || index === i)) changeFrame(i, 1);
    }
  }

  function draw() {
    if (!ready || !width || !stride) return;
    const n = items.length;
    if (!native) {
      offset = loops() ? wrap(offset + .5) - .5 : (n-1)/2;
      const x = (width-cardWidth)/2 - offset*stride;
      track.style.transform = `translate3d(${x}px,0,0)`;
    }
    let delta = offset - lastOffset;
    if (Math.abs(delta) > n/2) delta -= Math.sign(delta)*n;
    lastOffset = offset;
    railOffset = mod(railOffset + delta*stride,26);
    for (const rail of rails) rail.style.transform = `translateX(-${railOffset}px)`;
    const next = wrap(Math.round(offset));
    if (center === next) return;
    if (cards[center]) cards[center].querySelector('button').tabIndex = -1;
    center = next;
    cards[next].querySelector('button').tabIndex = 0;
    // Move only the out-of-view end of the reel across the join.
    if (!native && loops()) cards.forEach((el,i) => {
      const shift = Math.round((next-i)/n);
      el.style.translate = shift ? `${shift*n*stride}px 0` : '';
    });
    position.textContent = `${pad(next+1)} / ${n}`;
    scrub.value = next;
    scrub.setAttribute('aria-valuetext', `${items[next].name} · ${next+1} / ${n}`);
    show(pin ?? focus ?? hover ?? next);
    loadImages();
  }

  function layout() {
    if (!ready || signal.aborted) return;
    width = viewport.clientWidth;
    if (!width) return;
    narrow = width <= 640;
    cardWidth = cards[0].getBoundingClientRect().width;
    stride = cardWidth + parseFloat(getComputedStyle(track).columnGap);
    native = reduced || (narrow && paused);
    viewport.classList.toggle('native', native);
    track.style.transform = '';
    cards.forEach(el => el.style.translate = '');
    if (native) {
      track.style.paddingInline = `${Math.max(0,(width - cardWidth)/2)}px`;
      viewport.scrollLeft = offset * stride;
    } else {
      track.style.paddingInline = '';
      viewport.scrollLeft = 0;
    }
    cards.forEach(el => el.querySelector('button').tabIndex = -1);
    center = -1;
    draw();
    sync();
  }

  function populate(start = false, saved = null) {
    items = rows.filter(d => filter === 0 || (filter === 4 ? d.hours != null : group(d) === GROUPS[filter-1]));
    root.querySelectorAll('[data-filter]').forEach((el,i) => el.setAttribute('aria-pressed', i === filter));
    track.innerHTML = items.map(card).join('');
    cards = [...track.children];
    rails = root.querySelectorAll('.rail');
    frames = saved?.frames ?? items.map(() => 0);
    if (!saved) sceneTime = 0;
    // Keep Table A.4 order and row numbers. Enter the reel at a full kitchen scene.
    if (start) offset = Math.max(0, items.findIndex(d => d.name === 'RoboCasa365'));
    lastOffset = offset;
    scrub.max = items.length-1;
    scrub.disabled = nextBtn.disabled = prevBtn.disabled = items.length < 2;
    center = selected = -1;
    drawer(saved?.expanded ?? false);
    pin = saved?.pin ?? null;
    focus = hover = drag = slide = null;
    inspect = false;
    velocity = coast = grace = 0;
    layout();
  }

  function render(start = false) {
    root.lang = zh ? 'zh-CN' : 'en';
    root.setAttribute('aria-label', t('Simulation datasets','仿真数据集'));
    if (failed) {
      root.textContent = t('Dataset catalog unavailable.', '暂时无法读取数据集目录。');
      return;
    }
    if (!ready) return;
    const saved = track && { frames, pin, expanded };
    const links = `<a href="#datasets">${t('Table A.4 ↗','表 A.4 ↗')}</a>
      <a href="#dataset-durations">${t('Fig. 7 →','图 7 →')}</a>`;
    const labels = [t('All simulation','全部仿真'),...GROUPS.map(g=>g[zh?3:2]),t('Hours reported','已报告时长')];
    const counts = [rows.length, ...GROUPS.map(g=>rows.filter(d=>group(d)===g).length), rows.filter(d=>d.hours!=null).length];
    root.innerHTML = `<div class="ifig-bar">
      <div class="ifig-group filters">
        ${labels.map((label,i) => `<button type="button" class="ifig-chip" data-filter="${i}">${label} · ${counts[i]}</button>`).join('')}
      </div>
      <div class="ifig-group transport">
        <button class="ifig-btn" type="button" data-play></button>
        <button class="ifig-btn icon-only" type="button" data-dir="-1" aria-label="${t('Previous scene','上一幕')}">←</button>
        <button class="ifig-btn icon-only" type="button" data-dir="1" aria-label="${t('Next scene','下一幕')}">→</button>
        <button class="ifig-btn" type="button" data-replay>↻ ${t('Replay','重播')}</button>
      </div>
    </div>
    <div class="film">
      <div class="ribbon">
        <div class="rail" aria-hidden="true"></div>
        <div class="viewport"><div class="track"></div></div>
        <div class="mobile-caption name" aria-hidden="true"></div>
        <div class="rail" aria-hidden="true"></div>
      </div>
      <div class="inspector">
        <div class="screening" role="group" aria-label="${t('Now screening','正在放映')}">
          <div class="summary"></div>
          <div class="media-nav" hidden>
            <button type="button" class="ifig-btn icon-only" data-frame="-1" aria-label="${t('Previous image','上一帧')}">‹</button>
            <output></output>
            <button type="button" class="ifig-btn icon-only" data-frame="1" aria-label="${t('Next image','下一帧')}">›</button>
          </div>
          <button type="button" class="ifig-btn" aria-expanded="false" data-details>${t('Details','详情')}</button>
          <div class="links">${links}</div>
        </div>
        <div class="drawer" inert>
          <div><div class="metadata">
            <strong class="group"></strong>
            <dl></dl>
            <div class="sources">
              <a class="official" target="_blank" rel="noopener noreferrer"></a>
              <a class="credit" target="_blank" rel="noopener noreferrer"></a>
            </div>
            <div class="links">${links}</div>
          </div></div>
        </div>
      </div>
      <label class="slider"><span>${t('Film position','胶片位置')} · <b></b></span>
        <input type="range" min="0" step="1">
        <span>${t('Drag or use ← →','拖动胶片或使用 ← →')}</span>
      </label>
    </div>`;
    viewport = $('.viewport');
    track = $('.track');
    detail = $('.inspector');
    scrub = $('input');
    position = $('.slider b');
    playBtn = $('[data-play]');
    prevBtn = $('[data-dir="-1"]');
    nextBtn = $('[data-dir="1"]');
    scrub.oninput = () => seek(Number(scrub.value));
    viewport.onscroll = () => {
      if (!native || !stride || !viewport.clientWidth) return;
      offset = Math.max(0, Math.min(items.length-1, viewport.scrollLeft / stride));
      pin = null;
      if (focus !== null && Math.round(offset) !== focus) focus = null;
      draw();
    };
    viewport.onpointerdown = beginDrag;
    viewport.onpointermove = moveDrag;
    viewport.onpointercancel = viewport.onpointerup = endDrag;
    viewport.onpointerleave = () => {
      hover = null;
      grace = 600;
      sync();
    };
    detail.onpointerenter = e => {
      if (e.pointerType === 'mouse') { inspect = true; sync(); }
    };
    detail.onpointerleave = () => { inspect = false; grace = 600; sync(); };
    populate(start, saved);
  }

  function tick(time) {
    raf = 0;
    const ms = last ? Math.min(80, time-last) : 0;
    last = time;
    const waiting = grace > 0;
    grace = Math.max(0, grace-ms);
    if (waiting && !hold() && !stop() && pin === null) show(center);
    if (slide) {
      slide.elapsed += ms;
      const u = Math.min(1, slide.elapsed / 320);
      offset = slide.start + slide.delta * (1-(1-u)**3);
      if (u === 1) slide = null;
    } else if (coast) {
      offset += coast * ms / (1000*stride);
      coast *= .92 ** (ms/16.67);
      if (Math.abs(coast) < 3) coast = 0;
    } else if (!stop()) {
      const speed = hold() ? 0 : (narrow ? 34 : 58);
      velocity += (speed-velocity) * (1-Math.exp(-ms/(speed ? 130 : 46)));
      if (!speed && velocity < .2) velocity = 0;
      if (loops()) offset += velocity*ms/(1000*stride);
      if (speed) advanceImages(ms);
    }
    draw();
    if (slide || coast || (!stop() && (velocity || grace > 0 || !hold()))) raf = requestAnimationFrame(tick);
    else last = 0;
  }

  function sync() {
    if (!ready || signal.aborted) return;
    const active = running() && width > 0;
    root.classList.toggle('still', !active);
    root.classList.toggle('active', active && (!stop() || !!slide || !!coast));
    root.classList.toggle('reduced', reduced);
    playBtn.disabled = reduced || !canPlay();
    playBtn.setAttribute('aria-pressed', paused || playBtn.disabled);
    playBtn.textContent = paused || playBtn.disabled ? t('▶ Play','▶ 播放') : t('Ⅱ Pause','Ⅱ 暂停');
    if (!active || (!coast && !slide && stop())) {
      cancelAnimationFrame(raf);
      raf = last = 0;
    } else if (!raf) raf = requestAnimationFrame(tick);
    // Exposed for the R9 in-view check: idle = first frame, not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced ? 'static' : !entered ? 'idle' : raf ? 'run' : 'pause';
    host.dataset.motionT = Math.round(offset * 100) / 100;
  }
  function pause() {
    paused = true;
    slide = null;
    coast = velocity = 0;
    if (ready && narrow && !native) layout();
    sync();
  }
  function play() {
    entered = true;
    paused = false;
    drawer(false);
    pin = focus = hover = null;
    grace = 0;
    if (ready && !reduced && native) layout();
    if (ready) show(center);
    sync();
  }
  function replay() {
    offset = 0;
    paused = false;
    entered = true;
    if (ready) populate(true);
  }

  function seek(index, step = false) {
    if (!items.length) return;
    const i = wrap(index);
    pin = focus = hover = null;
    pause();
    if (step && !native && running()) {
      let delta = i - offset;
      if (Math.abs(delta) > items.length/2) delta -= Math.sign(delta)*items.length;
      slide = { start:offset, delta, elapsed:0, target:i };
    } else {
      offset = i;
      if (native) viewport.scrollLeft = i * stride;
      draw();
      show(i);
    }
    sync();
  }

  function beginDrag(e) {
    if (!e.isPrimary || e.button !== 0 || items.length < 2) return;
    suppressClick = false;
    if (native && e.pointerType === 'touch') return;
    coast = 0;
    slide = null;
    drag = { x:e.clientX, prev:e.clientX, start:offset, id:e.pointerId, time:e.timeStamp, speed:0 };
    sync();
  }
  function moveDrag(e) {
    if (!drag && suppressClick) suppressClick = false;
    if (!drag || e.pointerId !== drag.id) return;
    const dx = drag.x - e.clientX;
    if (!suppressClick && Math.abs(dx) < 5) return;
    if (!suppressClick) {
      suppressClick = true;
      viewport.setPointerCapture(e.pointerId);
      pin = focus = hover = null;
      paused = true;
      velocity = 0;
      sync();
    }
    drag.speed = (drag.prev - e.clientX) * 1000 / Math.max(8,e.timeStamp-drag.time);
    drag.prev = e.clientX;
    drag.time = e.timeStamp;
    if (native) viewport.scrollLeft = drag.start * stride + dx;
    else { offset = drag.start + dx/stride; draw(); }
  }
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    // The first touch starts over a compositor-driven track. Finish that
    // gesture here before handing subsequent swipes to the native scroller.
    if (suppressClick && narrow && !native) {
      const dx = drag.x - e.clientX;
      const step = Math.abs(dx) >= stride * .23 ? Math.sign(dx) : 0;
      offset = wrap(Math.round(drag.start) + step);
      drag = null;
      layout();
      return;
    }
    if (suppressClick && running() && !native && e.timeStamp-drag.time < 80) {
      coast = Math.max(-900, Math.min(900, drag.speed));
    }
    drag = null;
    sync();
  }
  function updateMotion() {
    reduced = motion.matches || forceReduce;
    coast = velocity = 0;
    slide = drag = null;
    if (ready) {
      offset = Math.max(0,center);
      root.getAnimations({ subtree:true }).forEach(a => a.cancel());
      layout();
    }
  }

  // Use Fig. 7's public controls after its lazy mount and any in-flight morph.
  // Match a simulation row by its full accessible name, never by an SVG index.
  let chartObserver;
  function locateInChart(name, timed) {
    const host = document.getElementById('dataset-durations');
    chartObserver?.disconnect();
    if (!host) return;
    function locate() {
      const chart = host.querySelector('.ifig-durations[data-view]');
      if (!chart) return;
      if (chart.dataset.view !== 'sun') {
        const button = chart.querySelector('[data-mode="chart"]');
        if (button?.getAttribute('aria-pressed') === 'false') button.click();
        return;
      }
      const selector = timed ? '.dur-wedge' : '.dur-row';
      const target = [...chart.querySelectorAll(selector)].find(el =>
        el.dataset.src === 'sim' && el.getAttribute('aria-label')?.startsWith(name + ' · '));
      if (!target) return;
      chartObserver.disconnect();
      chart.querySelector('.dur-key [aria-pressed="true"]:not([data-src="sim"])')?.click();
      if (!timed) chart.querySelector('.dur-tray-head[aria-expanded="false"]')?.click();
      target.dispatchEvent(new MouseEvent('click', { bubbles:true }));
    }
    chartObserver = new MutationObserver(locate);
    chartObserver.observe(host, { childList:true, subtree:true, attributeFilter:['data-view'] });
    locate();
  }

  root.addEventListener('pointerover', e => {
    if (expanded || !fine.matches || e.pointerType === 'touch' || drag || suppressClick || pin !== null || slide || coast) return;
    const scene = e.target.closest('.scene');
    if (!scene || scene.contains(e.relatedTarget)) return;
    hover = Number(scene.dataset.index);
    show(hover);
    sync();
  });
  root.addEventListener('focusin', e => {
    if (detail.contains(e.target)) {
      inspect = true;
      sync();
    }
    if (!e.target.matches('.plate:focus-visible')) return;
    focus = Number(e.target.closest('.scene').dataset.index);
    show(focus);
    sync();
  });
  root.addEventListener('focusout', e => {
    if (detail.contains(e.target)) inspect = false;
    focus = null;
    sync();
  });
  root.addEventListener('keydown', e => {
    if (e.key === 'Escape' && expanded) {
      drawer(false);
      $('[data-details]').focus({preventScroll:true});
      return;
    }
    if (!e.target.matches('.plate') || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    seek(selected + (e.key === 'ArrowLeft' ? -1 : 1));
    cards[center].querySelector('button').focus({ preventScroll:true });
  });
  root.addEventListener('click', e => {
    const b = e.target.closest('button,a');
    if (!b) return;
    if (b === playBtn) return paused ? play() : pause();
    if (b.hasAttribute('data-replay')) return replay();
    if (b.hasAttribute('data-dir')) return seek((slide?.target ?? selected) + Number(b.dataset.dir), true);
    if (b.hasAttribute('data-details')) {
      if (expanded) drawer(false);
      else inspectScene(selected);
      return;
    }
    if (b.hasAttribute('data-frame')) {
      pause();
      changeFrame(selected, Number(b.dataset.frame));
      return;
    }
    if (b.hasAttribute('data-filter')) {
      filter = Number(b.dataset.filter);
      offset = 0;
      populate();
      return;
    }
    if (b.matches('.plate')) {
      if (suppressClick && e.detail) return;
      const i = Number(b.parentElement.dataset.index);
      inspectScene(i);
      return;
    }
    if (b.matches('a[href^="#"]') && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) {
      const href = b.getAttribute('href');
      const { source, order, name, citeKeys, hours, tableNo } = items[selected];
      if (href === '#datasets') {
        const card = document.querySelector('#datasetGroups .dataset-card[data-source="Simulation Data"]');
        if (card?.getAttribute('aria-expanded') === 'false') card.click();
        const panel = card && document.getElementById(card.getAttribute('aria-controls'));
        const ref = [...(panel?.querySelectorAll('.ref-link') || [])].find(el => el.textContent.trim() === name);
        if (ref) {
          ref.focus({ preventScroll:true });
          panel.scrollTop = ref.getBoundingClientRect().top - panel.getBoundingClientRect().top + panel.scrollTop - 24;
          if (!reduced) ref.animate({background:['var(--accent-soft)','transparent']},{duration:1300});
        }
      }
      opts.onNavigate?.({ href, event:e, source, order, name, citeKeys, hours, table:tableNo });
      if (href === '#dataset-durations') locateInChart(name, hours != null);
    }
  });

  // Images load from 5% visible; the film only starts rolling once the §C gate has
  // fired (≥35% in view for 120 ms) and pauses again below 5%.
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .05;
    if (ready && visible) loadImages();
    sync();
  }, { threshold:[0,.05] });
  observer.observe(container);
  const gate = viewGate(container, inView => {
    if (inView) entered = true;
    sync();
  });
  const resize = new ResizeObserver(() => {
    if (ready && width !== viewport.clientWidth) layout();
  });
  resize.observe(root);
  document.addEventListener('visibilitychange', sync, { signal });
  motion.addEventListener('change', updateMotion, { signal });
  fetch(new URL('data/datasets-latest.json?v=20261222-r26',base), { signal })
    .then(res => res.json()).then(data => {
      if (signal.aborted) return;
      rows = data.filter(d => d.source === 'sim').sort((a,b) => a.order - b.order)
        .map(d => ({...d, media:media(d,base)}));
      if (!rows.length) throw new Error('Missing Table A.4');
      ready = true;
      render(true);
    }).catch(err => {
      if (signal.aborted) return;
      ready = false;
      failed = true;
      render();
      console.warn('Simulation film',err);
    }).finally(() => root.removeAttribute('aria-busy'));
  return {
    play, pause, replay,
    setLang(lang) { zh = lang === 'zh'; render(); },
    setReducedMotion(value) { forceReduce = value; updateMotion(); },
    destroy() {
      controller.abort();
      cancelAnimationFrame(raf);
      observer.disconnect();
      gate.disconnect();
      resize.disconnect();
      chartObserver?.disconnect();
      root.remove();
    },
  };
}
