// Shared by the R3 action and benchmark scenes. Sleep between reveals and
// keep the remaining time of both tweens and guided steps across scrolls.
export function scene(root, opts, { period, start, advance, transport }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reduce.matches || !!opts.reducedMotion;
  let playing = opts.autoplay !== false && !reduced;
  let entered = !playing, visible = false, destroyed = false;
  let frame, timer, last, next = period;
  const effects = new Set();

  function cancel() {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    last = null;
  }

  function schedule() {
    if (destroyed || reduced || !entered || !visible || document.hidden) return;
    if (last != null) return;
    if (effects.size) frame = requestAnimationFrame(tick);
    else if (playing) timer = setTimeout(tick, Math.ceil(next));
    else return;
    last = performance.now();
  }

  function tick() {
    const delta = Math.max(0, performance.now() - last);
    last = null;
    for (const e of effects) {
      e.t += delta;
      if (e.t < 0) continue;
      const p = Math.min(1, e.t / e.duration);
      e.draw(p);
      if (p === 1) effects.delete(e);
    }
    if (playing && (next -= delta) <= 0) {
      next = period;
      advance();
    }
    schedule();
  }

  function tween(duration, draw, delay = 0) {
    if (reduced) return draw(1);
    draw(0);
    effects.add({ duration, draw, t: -delay });
    schedule();
  }

  function sync() {
    if (last != null && playing && !effects.size) next = Math.max(0, next - (performance.now() - last));
    cancel();
    transport(playing, reduced);
    schedule();
  }

  // A deliberate selection takes over from playback. Finish current reveals
  // so the user never gets stuck inspecting a partially displayed number.
  function take() {
    playing = false;
    entered = true;
    next = period;
    for (const e of effects) e.draw(1);
    effects.clear();
    sync();
  }
  function pause() {
    // Never freeze an interpolated number and imply it is a paper value.
    const remaining = Math.max(0, next - (last == null ? 0 : performance.now() - last));
    take();
    next = remaining;
  }
  function play() {
    if (reduced || destroyed) return;
    playing = true;
    visibility();
  }
  function replay() {
    take();
    playing = !reduced;
    start();
    sync();
  }
  // R9 §C: start from step 1 once the scene has stayed above its start threshold
  // for 120 ms (>= 35 % visible; a tall scene needs 45 % of the viewport instead),
  // measured below the 56 px masthead. Pause below 5 %; resume, never restart.
  let arm = 0;
  function visibility() {
    if (destroyed) return;
    const ready = !document.hidden && !entered && playing && ratio >= need;
    if (!ready) { clearTimeout(arm); arm = 0; }
    else if (!arm) arm = setTimeout(() => {
      arm = 0;
      if (destroyed || entered || !playing || document.hidden || ratio < need) return;
      entered = true;
      start();
      sync();
    }, 120);
    visible = ratio >= .05;
    sync();
  }
  function preference() {
    reduced = reduce.matches || !!opts.reducedMotion;
    if (reduced) take();
    else sync();
  }

  let ratio = 0, need = .35;
  const observer = new IntersectionObserver(entries => {
    const entry = entries[entries.length - 1];
    const h = entry.boundingClientRect.height;
    ratio = entry.intersectionRatio;
    need = h > .85 * innerHeight ? Math.min(.35, .45 * innerHeight / h) : .35;
    visibility();
  }, { threshold: Array.from({ length: 11 }, (_, i) => i / 20), rootMargin: '-56px 0px -8% 0px' });
  observer.observe(root);
  document.addEventListener('visibilitychange', visibility);
  reduce.addEventListener('change', preference);
  function destroy() {
    destroyed = true;
    clearTimeout(arm);
    cancel();
    effects.clear();
    observer.disconnect();
    document.removeEventListener('visibilitychange', visibility);
    reduce.removeEventListener('change', preference);
  }
  return {
    tween, take, play, pause, replay, destroy, sync,
    get playing() { return playing; }, get reduced() { return reduced; },
    get waiting() { return playing && !entered; }
  };
}

// Invert the x component of cubic-bezier(.22, 1, .36, 1).
export function ease(p) {
  let x = p;
  for (let i=0; i<4; i++) {
    x -= (((.58*x-.24)*x+.66)*x-p)/((1.74*x-.48)*x+.66);
  }
  return 1 - (1-x)**3;
}
