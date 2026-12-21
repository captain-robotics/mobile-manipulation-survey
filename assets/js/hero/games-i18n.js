import { fixedLimit } from './game-motion.js';

const copy = {
  en: {
    tryGames:'Try 3 demos ↓', scroll:'Scroll to try all three games · Pick · Fridge · Wipe',
    kicker:'Try it yourself · three coordination scenes',
    heading:'See whole-body coordination in action',
    pick:'Pick from the floor', fridge:'Drag the fridge door', wipe:'Wipe the table',
    pickDesc:'Drop objects on the floor and watch the robot bend down as it approaches.',
    fridgeDesc:'Pull the door past ' + fixedLimit + '° to see the base step back while the gripper holds on.',
    wipeDesc:'Tap a stain or drag along the table. The base moves with the sponge.',
    pickHint:'Click the floor to drop an object', tap:'Tap the floor to drop an object',
    fridgeHint:'Drag the door ↔', wipeHint:'Tap a stain or drag to wipe',
    pickCanvas:'Use Drop to place an object on the floor.',
    fridgeCanvas:'Drag the door or adjust the angle with the arrow keys.',
    wipeCanvas:'Use Wipe all to clean the table.',
    reset:'Reset', drop:'+ Drop', wipeAll:'Wipe all', replay:'Wipe again',
    angle:'Door opening angle', door:'Door', table:'Cleaned', queue:'Queue',
    count:'Collected', full:'Basket full', turn:'Your turn',
    demo:'Demo · Try it', tryIt:'Interactive · Try it',
    pickSuccess:'✓ Picked up · base, waist and arm',
    fridgeSuccess:'✓ Opened {n}° · base stepped back',
    wipeSuccess:'✓ Wiped {n} m · base and arm together',
    plan:'Choosing a stance', approach:'Driving into position', reach:'Lowering the sponge',
    grasp:'Pressing down', pull:'Arm pulling · base fixed', step:'Base stepping back · grip held',
    wiping:'Driving and wiping', wiped:'Wipe complete',
    limit:'Arm at full reach', opened:'Base back · grip held',
    fallback:'Enable WebGL to try this demo.',
  },
  zh: {
    tryGames:'体验三个小游戏 ↓', scroll:'向下滚动，体验三个全身协同小游戏 · 捡起物体 · 拖开冰箱门 · 擦拭长桌',
    kicker:'亲手试试 · 三个协同场景', heading:'看全身协同如何运作',
    pick:'捡起地上物体', fridge:'拖开冰箱门', wipe:'擦拭长桌',
    pickDesc:'点击地面放置物体，看机器人如何边靠近边弯腰拾取。',
    fridgeDesc:'把门拉过 ' + fixedLimit + '°，看底盘如何后退，让夹爪始终握住把手。',
    wipeDesc:'点击污渍，或沿桌面拖选一段，看底盘如何跟着海绵移动。',
    pickHint:'点击地面放置物体', tap:'轻触地面放置物体',
    fridgeHint:'拖动冰箱门 ↔', wipeHint:'点击污渍或拖选一段',
    pickCanvas:'按“放置”在地面上放置物体。', fridgeCanvas:'拖动冰箱门，或用方向键调整开门角度。',
    wipeCanvas:'按“擦整桌”清洁长桌。',
    reset:'重置', drop:'＋ 放置', wipeAll:'擦整桌', replay:'再擦一次',
    angle:'开门角度', door:'开门', table:'擦拭进度', queue:'排队',
    count:'已拾取', full:'篮子已满', turn:'轮到你了',
    demo:'演示中 · 随时接管', tryIt:'轮到你了 · 试一试',
    pickSuccess:'✓ 已拾取 · 底盘、腰部与手臂协同',
    fridgeSuccess:'✓ 已拉开 {n}° · 底盘同步后退',
    wipeSuccess:'✓ 已擦净 {n} 米 · 底盘与手臂同步移动',
    plan:'选择站位', approach:'驶向站位', reach:'放下海绵', grasp:'压住海绵',
    pull:'底盘固定 · 手臂拉门', step:'底盘后退 · 保持抓握',
    wiping:'沿桌面移动擦拭', wiped:'擦拭完成',
    limit:'机械臂已伸到极限', opened:'底盘已后退 · 保持抓握',
    fallback:'请启用 WebGL 体验此演示。',
  },
};

export function gameCopy() {
  return document.documentElement.lang.startsWith('zh') ? copy.zh : copy.en;
}

export function gamePhase(state) {
  const t = gameCopy();
  if (state.phase === 'idle') return t.tryIt;
  if (state.phase === 'complete') return state.mode === 'fridge' ? t.opened : t.wiped;
  if (state.degrees === fixedLimit) return t.limit;
  return state.phase === 'wipe' ? t.wiping : t[state.phase];
}

// Wrap only at the " · " separators so short phrases never split across lines (R7 polish).
function setKeptGroups(el, text) {
  el.replaceChildren();
  String(text || '').split(' · ').forEach((part, i) => {
    if (i) el.append(' · ');
    const span = document.createElement('span');
    span.className = 'keep-group';
    span.textContent = part;
    el.append(span);
  });
}

export function localizeGames() {
  const t = gameCopy();
  for (const el of document.querySelectorAll('[data-game-text]')) {
    const text = t[el.dataset.gameText];
    if (el.hasAttribute('data-keep-groups')) setKeptGroups(el, text);
    else el.textContent = text;
  }
  for (const card of document.querySelectorAll('.game-card')) {
    const mode = card.dataset.game;
    card.querySelector('canvas').setAttribute('aria-label',t[mode+'Canvas']);
    card.querySelector('.game-reset-btn').setAttribute('aria-label',t.reset+' · '+t[mode]);
    card.querySelector('.game-angle')?.setAttribute('aria-label',t.angle);
    if (mode === 'pick' && matchMedia('(pointer: coarse)').matches) {
      card.querySelector('.game-cue').textContent = t.tap;
    }
  }
}
