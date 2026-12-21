import * as THREE from 'three';
import { FRIDGE, TABLE, handleAt, makeDoor, makeWipe } from './game-motion.js';
import { buildGameProps } from './game-props.js';
import { gameCopy } from './games-i18n.js?v=20261221-r11b';

const clampX = x => THREE.MathUtils.clamp(x,-TABLE.limit,TABLE.limit);
const all = [-TABLE.limit,TABLE.limit];
const tabletop = new THREE.Plane(new THREE.Vector3(0,1,0),-TABLE.height);

export function addGame({ card, viewport, scene, studio, css, camera, render, takeOver }) {
  const mode = card.dataset.game;
  const door = mode === 'fridge';
  const props = buildGameProps(mode,studio.parts,css);
  scene.add(props.root);
  studio.table.visible = studio.plant.visible = false;
  if (!door) studio.root.scale.z = -1;

  const counts = card.querySelector('.game-metric');
  const button = card.querySelector('.game-cta-btn');
  const slider = card.querySelector('.game-angle');
  const cue = card.querySelector('.game-cue');
  const marker = card.querySelector('.game-target');
  // Only the projected door and handle intercept a vertical touch gesture.
  // The rest of the viewport remains a normal page-scrolling surface.
  const panel = document.createElement('div');
  const bounds = new THREE.Box3();
  if (door) {
    panel.className = 'game-panel-hit';
    marker.before(panel);
  }
  const ray = new THREE.Raycaster(), point = new THREE.Vector3();
  let controller, phase, drag;
  const active = () => !door && phase !== 'idle' && phase !== 'complete';

  function cancel() {
    drag = null;
    viewport.classList.remove('task-valid','is-dragging');
    props.highlight?.(null);
  }
  function reset() {
    cancel();
    phase = 'idle';
    controller = door ? makeDoor() : makeWipe();
    props.soil?.();
  }
  reset();

  function startWipe(range = all) {
    if (active()) return;
    // A second spot continues from the last stroke. Replay restores the dirt.
    if (phase === 'complete' && range === all) reset();
    props.highlight(null);
    controller.start(range);
    phase = 'plan';
  }

  function update(dt) {
    const state = controller.update(dt);
    phase = state.phase;
    props.sync(state);
    return state;
  }

  function positionTarget(state, demo) {
    const t = gameCopy();
    const value = door ? Math.round(state.degrees) : Math.round(state.progress*100);
    const counter = door ? t.door + ' ' + (+state.degrees.toFixed(1)) + '°' : t.table + ' ' + value + '%';
    if (counts.textContent !== counter) counts.textContent = counter;
    if (door) {
      if (+slider.value !== value) slider.value = value;
      if (slider.getAttribute('aria-valuetext') !== counter) slider.setAttribute('aria-valuetext',counter);
      marker.hidden = !!drag;
      if (!drag) {
        bounds.setFromObject(props.door).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
        panel.style.inset = [(1-bounds.max.y),(1-bounds.max.x),(1+bounds.min.y),(1+bounds.min.x)]
          .map(n => n*50+'%').join(' ');
      }
      marker.classList.toggle('engaged',value > 0);
      point.copy(handleAt(state.angle));
    } else {
      const label = phase === 'complete' ? t.replay : t.wipeAll;
      if (button.textContent !== label) button.textContent = label;
      button.setAttribute('aria-disabled',String(!demo && active()));
      marker.hidden = phase !== 'idle' || !!drag;
      point.set(-.97,TABLE.height,TABLE.z);
    }
    cue.classList.toggle('hidden',!demo && (door ? !!drag || value > 0 : active()));
    if (marker.hidden) return;
    point.project(camera);
    marker.style.left = (1+point.x)*50 + '%';
    marker.style.top = (1-point.y)*50 + '%';
  }

  function hit(e, extend = false) {
    const r = viewport.getBoundingClientRect();
    const x = e.clientX-r.left, y = e.clientY-r.top;
    ray.setFromCamera({x:2*x/r.width-1,y:1-2*y/r.height},camera);
    if (door) {
      if (e.target === marker || ray.intersectObject(props.door,true).length) return controller.degrees;
      return null;
    }
    if (!ray.ray.intersectPlane(tabletop,point)) return null;
    const slop = e.pointerType === 'touch' ? .14 : .04;
    if (!extend && (Math.abs(point.x)>TABLE.half+slop || Math.abs(point.z-TABLE.z)>TABLE.depth/2+slop)) return null;
    return clampX(point.x);
  }

  // Project the hinge arc onto a down-right diagonal. Its coordinate is
  // monotone even as the handle turns nearly edge-on. Invert by bisection
  // and preserve the initial offset for grabs anywhere on the panel.
  function alongArc(degrees) {
    point.copy(handleAt(degrees*Math.PI/180)).project(camera);
    return point.x - .85*point.y*camera.top/camera.right;
  }
  function pull(e) {
    const delta = (e.clientX-drag.clientX) + .85*(e.clientY-drag.clientY);
    const x = alongArc(drag.x) + 2*delta/viewport.clientWidth;
    let lo = 0, hi = FRIDGE.max;
    for (let i=0;i<13;i++) {
      const mid = (lo+hi)/2;
      if (alongArc(mid) < x) lo = mid;
      else hi = mid;
    }
    controller.setAngle(Math.round((lo+hi)*5)/10);
    render();
  }

  function rangeAt(x) {
    const a = drag?.x ?? x;
    if (Math.abs(a-x) >= .2) return [a,x];
    const mid = THREE.MathUtils.clamp(a,-TABLE.limit+.5,TABLE.limit-.5);
    return [mid-.5,mid+.5];
  }

  viewport.addEventListener('pointerdown',e => {
    if (!e.isPrimary || e.button !== 0 || active()) return;
    const x = hit(e);
    if (x === null) return;
    drag = {x,id:e.pointerId,clientX:e.clientX,clientY:e.clientY};
    viewport.setPointerCapture(e.pointerId);
    viewport.classList.add('is-dragging');
    render();
  });
  viewport.addEventListener('pointermove',e => {
    if (!e.isPrimary || active()) return;
    if (door && drag) return pull(e);
    const x = hit(e,!!drag);
    viewport.classList.toggle('task-valid',x !== null);
    if (!door) {
      props.highlight(x === null ? null : rangeAt(x));
      render();
    }
  });
  viewport.addEventListener('pointerup',e => {
    if (!drag || drag.id !== e.pointerId) return;
    if (door) pull(e);
    else {
      const x = hit(e,true);
      if (x !== null) startWipe(rangeAt(x));
    }
    cancel();
    render();
  });
  viewport.addEventListener('pointercancel',() => { cancel(); render(); });
  viewport.addEventListener('lostpointercapture',() => { if (drag) { cancel(); render(); } });
  viewport.addEventListener('pointerleave',() => { if (!drag) { cancel(); render(); } });

  if (door) {
    slider.max = FRIDGE.max;
    slider.addEventListener('input',() => {
      const value = +slider.value;
      takeOver();
      controller.setAngle(value);
      render();
    });
  } else {
    button.addEventListener('click',() => {
      takeOver();
      startWipe();
      render();
    });
  }
  return {
    reset, update, positionTarget, recolor:props.recolor, active,
    setAngle:value => controller.setAngle(value),
    sweep:() => startWipe(),
  };
}
