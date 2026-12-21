import { Vector3 } from 'three';
import { gameCopy } from './games-i18n.js?v=20261221-r11b';

export function addHeroHint({ viewport, capacity, camera, preview }) {
  const hud = document.createElement('div');
  hud.className = 'game-hud';
  const slots = Array.from({length:capacity},() => document.createElement('i'));
  hud.append(...slots);
  const marker = document.createElement('div');
  marker.className = 'game-target';
  marker.setAttribute('aria-hidden','true');
  viewport.append(hud, marker);

  let count = 0, target;
  function localize() {
    const t = gameCopy();
    hud.setAttribute('aria-label',t.count+' '+count+' / '+capacity);
    hud.title = count === capacity ? t.full : hud.getAttribute('aria-label');
    slots.forEach((slot,i) => slot.classList.toggle('filled',i<count));
  }
  localize();
  window.addEventListener('mm:langchange',localize);
  function frame(state) {
    marker.hidden = state.phase !== 'idle' || viewport.classList.contains('floor-valid');
    if (marker.hidden) return;
    if (!target) {
      const spot = [[.52,.38],[1.62,-.32],[1.86,.15],[-1.16,.92]].find(([x,z]) => preview({x,z}).ok);
      if (!spot) { marker.hidden = true; return; }
      target = new Vector3(spot[0],.01,spot[1]);
    }
    const point = target.clone().project(camera);
    marker.style.left = (1+point.x)*50 + '%';
    marker.style.top = (1-point.y)*50 + '%';
  }
  return {
    frame,
    count(n) {
      if (count !== n) {
        count = n;
        target = null;
        localize();
      }
    },
  };
}
