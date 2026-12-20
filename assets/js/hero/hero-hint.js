// The hint shares the hero's clock and camera. Only triggerDropAt can enqueue a pick.
import { Vector3 } from 'three';

const copy = {
  en: {
    count: 'Collected', turn: 'Your turn', click: 'Click the floor', tap: 'Tap the floor',
    full: 'Basket full', next: 'Reset or keep dropping',
    coach: 'Click anywhere on the floor', touch: 'Tap anywhere on the floor', fetch: 'Bento will fetch it',
  },
  zh: {
    count: '已拾取', turn: '轮到你了', click: '点击地面', tap: '轻触地面',
    full: '托盘已满', next: '重置或继续放置',
    coach: '点击地面任意位置', touch: '轻触地面任意位置', fetch: 'Bento 会过去拾取',
  },
};

function seen(key) {
  try { return localStorage.getItem(key) === '1'; } catch { return false; }
}
function remember(key) {
  try { localStorage.setItem(key, '1'); } catch { /* Private browsing: keep the in-memory state. */ }
}

export function addHeroHint({ card, viewport, capacity, camera, preview, drop, motion }) {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = new URL('./hero-hint.css', import.meta.url);
  document.head.append(css);

  card.classList.add('has-pick-game');
  const hud = document.createElement('div');
  hud.className = 'game-hud';
  hud.setAttribute('role', 'status');
  hud.setAttribute('aria-atomic', 'true');
  hud.innerHTML = '<span class="game-slots" aria-hidden="true"></span><b></b><span class="game-turn"></span>';
  const slots = hud.firstChild;
  for (let i = 0; i < capacity; i++) slots.append(document.createElement('i'));
  const counter = hud.querySelector('b');
  const prompt = hud.lastChild;
  viewport.querySelector('.pick-hud-top').prepend(hud);
  card.querySelector('.pick-rail-right').append(card.querySelector('#btnReset'));

  const layer = document.createElement('div');
  layer.className = 'game-guide';
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `
    <div class="game-spot"><i></i><i></i></div>
    <div class="game-coach"><strong></strong> <span></span></div>
    <svg class="game-pointer" viewBox="0 0 26 26" width="26" height="26">
      <path d="M2 2 22.6 15.2 13.4 16.1 8.7 24Z" fill="var(--page)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  viewport.append(layer);
  const cursor = layer.querySelector('svg');
  const coach = layer.querySelector('.game-coach');
  const spot = layer.firstElementChild;
  const small = matchMedia('(max-width: 640px), (pointer: coarse)');
  const point = new Vector3();
  let count = 0;
  let discovered = seen('heroDiscovered');
  let phase = discovered ? 'done' : motion.matches || seen('heroDemoShown') ? 'coach' : 'wait';
  let elapsed = 0, entered = false;
  let target = null, needsPlacement = true;

  function localize() {
    const t = document.documentElement.lang.startsWith('zh') ? copy.zh : copy.en;
    const full = count >= capacity;
    hud.classList.toggle('is-full', full);
    counter.textContent = `${t.count} ${count} / ${capacity}`;
    prompt.textContent = full ? t.full : t.turn;
    const detail = document.createElement('span');
    detail.textContent = ' · ' + (full ? t.next : small.matches ? t.tap : t.click);
    prompt.append(detail);
    coach.firstElementChild.textContent = small.matches ? t.touch : t.coach;
    coach.lastElementChild.textContent = t.fetch;
    for (let i = 0; i < capacity; i++) slots.children[i].classList.toggle('filled', i < count);
    needsPlacement = true;
  }
  localize();
  window.addEventListener('mm:langchange', localize);
  small.addEventListener('change', localize);


  function showCoach() {
    if (discovered) return;
    phase = 'coach';
    target = null;
    needsPlacement = true;
    for (const ring of spot.children) ring.removeAttribute('style');
  }
  function interrupt() {
    if (phase === 'wait' || phase === 'glide') showCoach();
  }
  card.addEventListener('pointerdown', interrupt, { capture: true });
  card.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) interrupt();
  });
  card.addEventListener('keydown', interrupt);

  function dismiss() {
    if (discovered) return;
    discovered = true;
    phase = 'done';
    layer.dataset.phase = phase;
    remember('heroDiscovered');
  }

  // Both marks live on the real floor. Project again as the lens settles after a pick.
  function place(isCoach) {
    if (!target) {
      const choices = !isCoach ? [[1.08,-.32],[.95,.22]]
        : count ? [[1.72,1.17],[1.6,.83],[1.86,.15]]
        : [[1.62,-.32],[1.74,.66],[1.86,.15]];
      const hit = choices.find(([x,z]) => preview({x,z}).ok);
      if (!hit) return false;
      target = hit;
    }
    point.set(target[0], 0, target[1]).project(camera);
    const x = (point.x + 1) * 50, y = (1 - point.y) * 50;
    layer.style.setProperty('--x', x + '%');
    layer.style.setProperty('--y', y + '%');
    needsPlacement = false;
    return true;
  }

  function frame(dt, state, inFocus) {
    if (phase === 'done') return;
    if (motion.matches && phase !== 'coach') showCoach();
    if (phase === 'coach') {
      if (needsPlacement && place(true) && layer.dataset.phase !== phase) layer.dataset.phase = phase;
      if (!motion.matches && dt) {
        elapsed += dt;
        const wave = Math.cos(elapsed * 2.4);
        spot.lastElementChild.style.transform = `scale(${.86 + .06 * wave})`;
        spot.lastElementChild.style.opacity = String(.34 - .08 * wave);
      }
      return;
    }
    if (phase === 'stowing') {
      if (state.phase === 'idle') {
        showCoach();
        if (place(true)) layer.dataset.phase = phase;
      }
      return;
    }
    if (phase === 'wait' && !entered) entered = inFocus;
    if (!entered) return;
    elapsed += dt;
    if (elapsed < 1.2) return;
    if (phase === 'wait') {
      if (!place(false)) return showCoach();
      phase = 'glide';
      layer.dataset.phase = phase;
    }
    if (phase === 'glide' && elapsed >= 1.85) {
      if (!drop(...target)) return showCoach();
      remember('heroDemoShown');
      phase = 'press';
      layer.dataset.phase = phase;
    }
    const t = elapsed - 1.85;
    if (t > .8) {
      phase = 'stowing';
      layer.dataset.phase = phase;
      return;
    }
    if (needsPlacement || t >= 0) place(false);
    // Ease out from the lower-right. Both ripple rings use visible scene time.
    const remaining = Math.max(0, -t / .65) ** 4;
    const press = Math.max(0, 1 - Math.abs(t - .11) / .11);
    cursor.style.transform = `translate(${remaining * 30}cqw,${remaining * 11}cqw) scale(${1 - press * .14})`;
    cursor.style.opacity = String(Math.min(1, (t + .65) * 9, Math.max(0, (.58 - t) * 5)));
    if (t >= 0) {
      for (let i = 0; i < 2; i++) {
        const age = (t - .14 * i) / .62;
        const ring = spot.children[i];
        ring.style.transform = `scale(${.23 + .77 * Math.max(0, age)})`;
        ring.style.opacity = String(age < 0 ? 0 : Math.max(0, .65 * (1 - age)));
      }
    }
  }

  return {
    frame, dismiss,
    reset() { if (!discovered) showCoach(); },
    markMoved() { needsPlacement = true; },
    count(n) {
      if (count !== n) { count = n; localize(); }
    },
  };
}
