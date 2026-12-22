import { createScene } from './scene.js?v=20261222-r20';
import { limits, pose } from './pose.js';

const text = {
  en: {
    top: 'Top-down · Reach envelope', side: '3D perspective · Bento',
    poor: 'Unplanned stance', planned: 'Base fixed · Short pull', wider: 'Base stepping back',
    lost: n => `Reach lost at ${n}°`, play:'Play', pause:'Pause', replay:'↻ Replay 1→2→3',
  },
  zh: {
    top: '俯视 · 臂展包络', side: '三维视角 · 协同动作',
    poor: '站位不当', planned: '底盘固定 · 短程拉门', wider: '底盘协同后撤',
    lost: n => `${n}° 处脱离臂展`, play:'播放', pause:'暂停', replay:'↻ 重播 1→2→3',
  },
};

export function mount(container, opts = {}) {
  const bench = container.closest('.door-workbench');
  const get = selector => bench.querySelector(selector);
  const leaf = get('#simDoorGroup'), top = get('.door-canvas');
  const slider = get('#doorAngleSlider'), auto = get('#btnDoorCycle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const controls = new AbortController();
  const listen = (node,event,cb) => node.addEventListener(event,cb,{signal:controls.signal});
  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  let active = false, destroyed = false, view, last, size;
  let paused = opts.autoplay === false || motion.matches;

  const topLabel = document.createElement('span');
  topLabel.className = 'dv-heading';
  top.prepend(topLabel);
  container.hidden = false;
  container.classList.add('dv-perspective');
  container.innerHTML = `<span class="dv-heading"></span>
    <div class="dv-room"><canvas role="img"></canvas>
      <i class="dv-target" hidden></i>
      <span class="dv-status"></span>
    </div>`;
  const label = container.querySelector('.dv-heading');
  const canvas = container.querySelector('canvas');
  const ring = container.querySelector('.dv-target');
  const badge = container.querySelector('.dv-status');
  const transport = document.createElement('div');
  transport.className = 'dv-transport';
  transport.innerHTML = '<button type="button" class="ifig-btn"></button><button type="button" class="ifig-btn"></button>';
  const [toggle, again] = transport.children;
  get('.door-side-panel').append(transport);
  bench.classList.add('door-dual');

  function mode() { return get('.mode-pill.active')?.dataset.mode || 'poor'; }
  function setPaused(value) {
    paused = value;
    toggle.textContent = paused ? text[lang].play : text[lang].pause;
    toggle.setAttribute('aria-pressed', String(!paused));
  }
  // Use the site's own events to control its single running clock. The range
  // already holds the requested angle (which can exceed the actual angle).
  function pause() {
    slider.dispatchEvent(new Event('input',{bubbles:true}));
    setPaused(true);
  }
  function play() {
    if (!motion.matches) get('.mode-pill.active').click();
  }
  function replay() {
    if (motion.matches) return;
    if (auto.getAttribute('aria-pressed') === 'true') pause();
    auto.click();
  }
  function render(force = false) {
    if (!active || document.hidden || !size || destroyed) return;
    if (!view) {
      const styles = getComputedStyle(bench);
      view = createScene(canvas, key => styles.getPropertyValue(key).trim());
      if (!view) { destroy(); return; } // Keep the complete SVG demo on non-WebGL devices.
      view.resize(...size);
    }
    // SVG transform is updated in paintSim on every tick, unlike the integer
    // readout or the half-degree slider. Render in the same paint, with no rAF lag.
    const angle = parseFloat(leaf.getAttribute('transform')?.split('(')[1]) || 0;
    const stage = mode();
    const lost = stage === 'poor' && angle >= limits.poor ||
      stage === 'planned' && get('#simDoorGhost').getAttribute('opacity') !== '0';
    // The ghost and slider may still advance after physical motion stops.
    bench.style.setProperty('--dv-progress', slider.value/84*100 + '%');
    const key = stage + angle + lost + lang;
    if (!force && key === last) return;
    last = key;
    const p = pose(stage,angle,lost);
    const projected = view.draw(p,stage);
    const message = lost ? text[lang].lost(Math.round(angle)) : text[lang][stage];
    if (badge.textContent !== message) badge.textContent = message;
    if (bench.dataset.stance !== stage) bench.dataset.stance = stage;
    container.dataset.angle = String(angle);
    const desc = label.textContent + ' · ' + Math.round(angle) + '° · ' + message;
    if (canvas.getAttribute('aria-label') !== desc) canvas.setAttribute('aria-label',desc);
    if (ring.hidden === lost) ring.hidden = !lost;
    if (lost) {
      ring.style.left = (projected.x+1)*50 + '%';
      ring.style.top = (1-projected.y)*50 + '%';
    }
    // Finish the overview on the coordinated opening. Explicit replay uses
    // the same site button as the original 1→2→3 sequence.
    if (stage === 'wider' && angle === 84 && !paused && auto.getAttribute('aria-pressed') === 'true') pause();
  }
  function setLang(next) {
    lang = next === 'zh' ? 'zh' : 'en';
    topLabel.textContent = text[lang].top;
    label.textContent = text[lang].side;
    again.textContent = text[lang].replay;
    setPaused(paused);
    render();
  }
  listen(toggle,'click',() => paused ? play() : pause());
  listen(again,'click',replay);
  listen(slider,'input',() => setPaused(true));
  listen(bench,'click',e => {
    if (e.target.closest('.door-tick')) setPaused(true);
    if (e.target.closest('.mode-pill, #btnDoorCycle')) setPaused(motion.matches);
  });
  listen(window,'mm:langchange',e => setLang(e.detail.lang));
  // Studio walls, lights and materials are read from tokens at build time;
  // rebuild the scene when the site theme flips.
  listen(window,'mm:themechange',() => {
    view?.destroy();
    view = null;
    last = undefined;
    render(true);
  });
  listen(motion,'change',() => { if (motion.matches) pause(); });
  listen(document,'visibilitychange',() => render(true));

  const updates = new MutationObserver(() => render());
  updates.observe(leaf,{attributes:true,attributeFilter:['transform']});
  const resize = new ResizeObserver(([entry]) => {
    const {width,height} = entry.contentRect;
    if (!width || !height) return;
    size = [Math.round(width), Math.round(height)];
    view?.resize(...size);
    render(true);
  });
  resize.observe(canvas.parentElement);
  const visibility = new IntersectionObserver(([entry]) => {
    active = entry.intersectionRatio >= .05;
    bench.classList.toggle('dv-active', active);
    if (active) render(true);
  },{threshold:.05});
  visibility.observe(bench);
  setLang(lang);
  if (opts.autoplay === false) pause();

  function destroy() {
    destroyed = true;
    controls.abort();
    updates.disconnect();
    resize.disconnect();
    visibility.disconnect();
    view?.destroy();
    topLabel.remove();
    transport.remove();
    bench.classList.remove('door-dual', 'dv-active');
    delete bench.dataset.stance;
    bench.style.removeProperty('--dv-progress');
    container.classList.remove('dv-perspective');
    delete container.dataset.angle;
    container.replaceChildren();
    container.hidden = true;
  }
  return {setLang, play, pause, replay, destroy};
}
