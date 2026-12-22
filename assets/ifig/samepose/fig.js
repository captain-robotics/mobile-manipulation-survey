import { copy } from './copy.js?v=20261222-r17';
import { duration, solve, stops, targetAt, timeline } from './solve.js';
import { studio } from './studio.js';

const icons = {
  play:'<path fill="currentColor" d="M5 2 21 12 5 22Z"/>',
  pause:'<path fill="currentColor" d="M5 3h5v18H5zm9 0h5v18h-5z"/>',
  replay:'<path fill="none" stroke="currentColor" stroke-width="2" d="M4 3v7h7M4 10a8.5 8.5 0 1 1 1 7"/>'
};
const names = ['base','lift','waist','elbow'];
const set = (node,value) => { if (node.textContent!==value) node.textContent = value; };
const press = (node,v) => node.setAttribute('aria-pressed',String(v));
const language = lang => lang?.startsWith('zh') ? 'zh' : 'en';
const errorText = (mm,deg) => `${mm.toFixed(1)} mm / ${deg.toFixed(1)}°`;
const within = s => s.mm<5 && s.deg<1;

function panel(id,overlay) {
  const key = {A:['base','waist'],B:['base','waist'],C:['elbow'],D:['lift','elbow']}[id];
  const identity = `<span class="sp-letter">${id}</span><span class="sp-name"></span>`;
  const error = '<span class="sp-err"></span>';
  const metrics = `<span class="sp-metrics">${names.map(name =>
    `<span class="${key.includes(name)?'is-key':''}"><span></span> <b></b></span>`).join('')}</span>`;
  if (overlay) return `<button type="button" class="sp-ov-chip" data-posture="${id}">
    <span class="sp-panel-top">${identity}</span>${metrics}${error}</button>`;
  return `<div class="sp-panel" data-posture="${id}">
    <div class="sp-panel-head"><div class="sp-panel-top">${identity}${error}</div>${metrics}</div>
    <div class="sp-vp"><button type="button" class="sp-target"></button></div></div>`;
}

export function mount(container,{lang,autoplay=true}={}) {
  const root = document.createElement('div');
  root.className = 'ifig-samepose';
  const ids = copy.en.postures.map(p => p.id);
  root.innerHTML = `
    <div class="sp-head"><div class="sp-kicker"></div><div class="sp-title"></div><p class="sp-lead"></p></div>
    <div class="ifig-bar">
      <div class="ifig-group"><div class="ifig-seg">
        <button class="ifig-seg-btn" type="button"></button><button class="ifig-seg-btn" type="button"></button>
      </div><span class="sp-phase"></span></div>
      <div class="ifig-group sp-controls"><span class="sp-err-pill"></span>
        <button type="button" class="ifig-btn sp-play"></button><button type="button" class="ifig-btn sp-replay"></button>
      </div>
    </div>
    <div class="sp-mobile-tabs">${ids.map(id=>`<button class="sp-mob-tab" type="button" data-posture="${id}">${id}</button>`).join('')}</div>
    <div class="sp-stage">
      <canvas class="sp-canvas" aria-hidden="true"></canvas>
      <div class="sp-grid">${ids.map(id=>panel(id,false)).join('')}</div>
      <div class="sp-overlay-wrap">
        <div class="sp-overlay-vp"><button type="button" class="sp-target"></button></div>
        <div class="sp-overlay-chips">${ids.map(id=>panel(id,true)).join('')}</div>
      </div>
      <div class="sp-hint"></div>
    </div>
    <div class="sp-foot"><div class="sp-stops">${stops.map(({time})=>
      `<button type="button" style="left:${time/duration*100}%"></button>`).join('')}</div>
      <input class="sp-scrub" type="range" min="0" max="100" step=".01" value="0">
    </div>`;
  container.append(root);
  const find = selector => root.querySelector(selector);
  const all = selector => [...root.querySelectorAll(selector)];
  const stage = find('.sp-stage'), slider = find('.sp-scrub'), hint = find('.sp-hint');
  const mode = all('.ifig-seg-btn'), panels = all('.sp-panel'), tabs = all('.sp-mob-tab');
  const chips = all('.sp-ov-chip'), jumps = all('.sp-stops button'), targets = all('.sp-target');
  const status = find('.sp-phase'), worst = find('.sp-err-pill');
  const transport = find('.sp-play'), restart = find('.sp-replay');
  const readouts = [...panels,...chips].map(node=>({
    name:node.querySelector('.sp-name'), error:node.querySelector('.sp-err'),
    labels:[...node.querySelectorAll('.sp-metrics > span')], values:[...node.querySelectorAll('b')]
  }));
  const views = all('.sp-vp'), single = find('.sp-overlay-vp');
  let scene;
  try { scene = studio(root,find('canvas')); }
  catch (err) { root.remove(); throw err; } // Let the site's lazy loader keep the poster.
  const events = new AbortController();
  const on = (el,event,fn) => el.addEventListener(event,fn,{signal:events.signal});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let text = copy[language(lang || document.documentElement.lang)];
  let overlay = false, active = 0, focus = -1, hover = false, drag = null;
  let playing = autoplay && !reduced.matches, userPaused = !autoplay, hovering = false, inView = false;
  let t = playing ? 0 : stops[1].time, raf = 0, last = null;
  const visible = ids.map(()=>true);
  let target = targetAt(0,0), solutions = ids.map((_,i)=>solve(target,i));

  function update(sample,readout) {
    const {base,lift,waist,elbow,mm,deg,reachable} = sample;
    const values = [(base*100).toFixed(1)+' cm',(lift*100).toFixed(1)+' cm',
      waist.toFixed(1)+'°',elbow.toFixed(1)+'°'];
    readout.values.forEach((node,i)=> set(node,reachable ? values[i] : '—'));
    set(readout.error,reachable ? 'Δ '+errorText(mm,deg) : text.unreachable);
    readout.error.classList.toggle('is-locked',reachable && within(sample));
    readout.error.classList.toggle('is-lost',!reachable);
  }
  function draw() {
    const clock = timeline(t);
    const samples = scene.draw({solutions,target,clock,overlay,visible,focus,hover});
    if (!samples) return;
    const valid = samples.every(s=>s.reachable);
    const locked = valid && samples.every(within) && clock.aligned;
    const max = k => Math.max(...samples.map(s=>s[k]));
    set(worst,valid ? 'ΔTCP '+errorText(max('mm'),max('deg')) : text.unreachable);
    worst.classList.toggle('is-locked',locked);
    const phase = clock.phase;
    set(status,valid ? text.phases[phase] || '' : text.unreachable);
    const next = valid ? phase || '' : 'lost';
    if (status.dataset.phase!==next) status.dataset.phase = next;
    jumps.forEach((node,i)=>node.classList.toggle('is-now',stops[i].phase===phase));
    for (const [i,s] of samples.entries()) update(s,readouts[(overlay?4:0)+i]);
    slider.value = t/duration*100;
    slider.setAttribute('aria-valuetext',t.toFixed(2)+' s'+(status.textContent ? ' · '+status.textContent : ''));
  }
  function layout() {
    root.dataset.mode = overlay ? 'overlay' : 'grid';
    const hintParent = overlay ? single : stage;
    if (hint.parentNode!==hintParent) hintParent.append(hint);
    mode.forEach((el,i)=>press(el,overlay===!!i));
    tabs.forEach((el,i)=>{
      press(el,active===i);
      panels[i].classList.toggle('is-mob-active',active===i);
      press(chips[i],visible[i]);
      chips[i].classList.toggle('is-dim',!visible[i]);
    });
    scene.resize(overlay ? [single] : views,overlay);
    position();
    draw();
  }
  function position() {
    const [x,y] = scene.project(target);
    for (const button of targets) {
      button.style.left = x+'%';
      button.style.top = y+'%';
      button.setAttribute('aria-label',text.controls.drag+' '+text.keys+' X '+Math.round(target.x*100)+' cm, Z '+Math.round(target.z*100)+' cm');
    }
  }
  function label(node,icon,word) {
    node.title = word;
    node.setAttribute('aria-label',word);
    node.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[icon]}</svg><span class="sp-label">${word}</span>`;
  }
  function setLang(next) {
    text = copy[language(next || document.documentElement.lang)];
    for (const field of ['kicker','title']) set(find('.sp-'+field),text[field]);
    // R17: the lead carries <strong> highlights (same style as the simulation intro).
    const lead = find('.sp-lead'); if (lead.innerHTML !== text.lead) lead.innerHTML = text.lead;
    set(mode[0],text.controls.grid);
    set(mode[1],text.controls.overlay);
    set(hint,text.controls.drag);
    label(restart,'replay',text.controls.replay);
    jumps.forEach((el,i)=>set(el,text.stops[i]));
    slider.setAttribute('aria-label',text.title);
    worst.title = text.readouts.err;
    readouts.forEach(({name,error,labels},idx)=>{
      const i = idx%4;
      set(name,text.postures[i].name);
      tabs[i].setAttribute('aria-label',ids[i]+' · '+text.postures[i].name);
      error.title = text.readouts.err;
      labels.forEach((node,j)=>{
        node.title = text.readouts[names[j]];
        set(node.firstElementChild,text.short[j]);
      });
    });
    const fig = container.closest('figure');
    for (const [key,value] of [['samePoseKicker',text.kicker],['samePoseCap',text.caption]]) {
      const node = fig?.querySelector('[data-i18n="'+key+'"]');
      if (node) set(node,value);
    }
    layout();
    sync();
  }
  function tick(now) {
    if (last!==null) t = (t+Math.min(.08,(now-last)/1000))%duration;
    last = now;
    draw();
    raf = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(raf);
    last = null;
    label(transport,playing?'pause':'play',playing?text.pause:text.play);
    if (playing && !hovering && !drag && inView && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function play() { playing = true; userPaused = false; hovering = false; observe(); sync(); }
  function pause() { playing = false; userPaused = true; sync(); }
  function replay() { t = 0; draw(); play(); }
  function seek(time) { pause(); t = time; draw(); }
  function move(x,z) {
    target = targetAt(x,z);
    solutions = ids.map((_,i)=>solve(target,i));
    hint.classList.add('is-done');
    position();
    draw();
  }
  on(transport,'click',()=>playing ? pause() : play());
  on(restart,'click',replay);
  on(slider,'input',()=>seek(+slider.value*duration/100));
  jumps.forEach((node,i)=>on(node,'click',()=>seek(stops[i].time)));
  mode.forEach((node,i)=>on(node,'click',()=>{ overlay = !!i; focus = -1; layout(); }));
  tabs.forEach((node,i)=>on(node,'click',()=>{ active = i; layout(); }));
  chips.forEach((node,i)=>{
    on(node,'click',()=>{
      if (visible[i] && visible.filter(Boolean).length===1) return;
      visible[i] = !visible[i];
      focus = -1;
      layout();
    });
    on(node,'pointerenter',e=>{ if (e.pointerType==='mouse' && visible[i]) { focus=i; draw(); } });
    on(node,'pointerleave',()=>{ focus=-1; draw(); });
  });
  // A stationary mouse can enter the stage on scroll. Pause for real hovering only.
  on(stage,'pointermove',e=>{
    if (!hovering && !drag && e.pointerType==='mouse' && (e.movementX || e.movementY)) {
      hovering = true;
      sync();
    }
  });
  on(stage,'pointerleave',()=>{ hovering = false; sync(); });
  for (const node of targets) {
    on(node,'pointerenter',()=>{ hover=true; draw(); });
    on(node,'pointerleave',()=>{ if (!drag) { hover=false; draw(); } });
    on(node,'pointerdown',e=>{
      if (!e.isPrimary || e.button!==0) return;
      node.setPointerCapture(e.pointerId);
      drag = {id:e.pointerId,x:e.clientX,y:e.clientY,origin:target,rect:node.parentElement.getBoundingClientRect()};
      hover = true;
      sync();
      draw();
    });
    on(node,'pointermove',e=>{
      if (drag?.id!==e.pointerId) return;
      const delta = scene.dragDelta(e.clientX-drag.x,e.clientY-drag.y,drag.rect);
      move(drag.origin.x+delta.x,drag.origin.z+delta.z);
    });
    on(node,'lostpointercapture',()=>{ drag = null; hover = false; sync(); draw(); });
    on(node,'keydown',e=>{
      const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if (!delta) return;
      e.preventDefault();
      e.stopPropagation();
      move(target.x+.01*delta[0],target.z+.01*delta[1]);
    });
  }
  // Wait for a deliberate viewport entry, then allow a partial scroll without
  // losing the current frame. Playback intent is independent of visibility.
  let io, startAt, ratio = 0, timer = 0;
  function visibility() {
    if (document.hidden || ratio < (inView ? .05 : startAt)) {
      clearTimeout(timer);
      timer = 0;
      if (inView) { inView = false; sync(); }
    } else if (!inView && !timer && playing) {
      timer = setTimeout(()=>{
        timer = 0;
        inView = true;
        sync();
      },120);
    }
  }
  function observe() {
    if (!playing) return;
    const h = stage.getBoundingClientRect().height;
    const threshold = h>.85*innerHeight ? Math.min(.35,.45*innerHeight/h) : .35;
    if (io && startAt===threshold) return visibility();
    io?.disconnect();
    startAt = threshold;
    io = new IntersectionObserver(entries=>{
      for (const entry of entries) {
        ratio = entry.intersectionRatio;
        visibility();
      }
    },{rootMargin:'-56px 0px -8% 0px',threshold:[0,.05,.15,.25,.35,.5,...(startAt<.35 ? [startAt] : [])]});
    io.observe(stage);
  }
  on(document,'visibilitychange',visibility);
  on(window,'resize',observe);
  on(window,'mm:themechange',()=>{ scene.recolor(); draw(); });
  on(window,'mm:langchange',()=>setLang(document.documentElement.lang));
  on(reduced,'change',()=>{
    if (userPaused) return;
    playing = !reduced.matches;
    t = playing ? 0 : stops[1].time;
    if (playing) observe();
    draw();
    sync();
  });
  const ro = new ResizeObserver(()=>{ layout(); observe(); });
  ro.observe(stage);
  setLang(lang);
  return {setLang,play,pause,replay,destroy() {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    io?.disconnect();
    ro.disconnect();
    events.abort();
    scene.dispose();
    root.remove();
  }};
}
