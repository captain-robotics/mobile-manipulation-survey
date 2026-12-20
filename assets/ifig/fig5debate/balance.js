// The fulcrum follows the current voice. Weight heights are normalized within
// each camp so the completed stacks match, irrespective of the turn split.
// Round cards and the moderator carry no weight: the beam settles level there.
const SIDES = ['generalist', 'specialist'];
const ARM = 155, CX = 230, CY = 86, PLATE = 121, STACK = 106;
const FALL_START = 180, FALL_MS = 320;
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = t => t * t * (3 - 2 * t);

function svg(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function scale(stage) {
  const container = stage.querySelector('.db-scale');
  container.innerHTML = `
    <svg viewBox="0 0 460 260" fill="none" stroke-linejoin="round" stroke-linecap="round">
      <path class="db-datum" d="M29 86H431" stroke-dasharray="4 6"/>
      <g class="db-stand">
        <path d="M226 99H234L238 224H222Z"/>
        <path d="M218 214H242V226H218Z"/>
        <path d="M187 241L204 225H256L273 241Z"/>
        <rect x="178" y="240" width="104" height="7" rx="3"/>
      </g>
      <g class="db-beam">
        <path d="M75 83.5L230 80L385 83.5V88.5L230 92L75 88.5Z"/>
        <path class="db-trim" d="M83 86H377"/>
        <circle cx="75" cy="86" r="6"/><circle cx="385" cy="86" r="6"/>
      </g>
      <g class="db-pans"></g>
      <g class="db-pivot" transform="translate(230 86)">
        <circle class="db-medal" r="30"/>
        <circle class="db-trim" r="25.5"/>
        <text class="db-vs" text-anchor="middle" y="7"></text>
      </g>
    </svg>
    <span class="db-equilibrium"></span>`;
  const beam = container.querySelector('.db-beam');
  const pans = SIDES.map(side => {
    const pan = svg('g', { class: 'db-pan', 'data-side': side });
    pan.innerHTML = `
      <path class="db-hanger" d="M-56 121L0 0L56 121"/>
      <circle class="db-pin" r="3.3"/>
      <path class="db-bowl" d="M-62 121H62Q0 149 -62 121Z"/>
      <path class="db-rim" d="M-62 121H62"/>`;
    container.querySelector('.db-pans').append(pan);
    return pan;
  });

  // Pans are siblings of the beam. Move only their attachment points on
  // the arc of the beam tips, leaving the stacks and plates upright.
  function tilt(angle) {
    const rad = angle * Math.PI / 180;
    const x = ARM * Math.cos(rad), y = ARM * Math.sin(rad);
    beam.setAttribute('transform', `rotate(${angle} ${CX} ${CY})`);
    pans[0].setAttribute('transform', `translate(${CX - x} ${CY - y})`);
    pans[1].setAttribute('transform', `translate(${CX + x} ${CY + y})`);
  }
  tilt(0);
  return { container, pans, tilt };
}

function makeWeight(pan, index, total, turn) {
  const h = STACK / total;
  const slot = svg('g', { transform: `translate(0 ${PLATE - (index + 1) * h})` });
  const block = svg('g', { class: 'db-weight', 'data-turn': turn });
  block.append(svg('title'),
    svg('rect', { x: -37, y: 0, width: 74, height: h - 1.6, rx: 4 }),
    svg('path', { d: `M-29 ${h / 2 - 1}h5m48 0h5` }),
    svg('text', { 'text-anchor': 'middle', y: h / 2 + 3.5 }));
  slot.append(block);
  pan.append(slot);
  return block;
}

function makePlacard(rack, i) {
  const sign = document.createElement('div');
  sign.className = 'db-placard';
  sign.dataset.line = i;
  sign.append(document.createElement('small'), document.createElement('b'));
  rack.append(sign);
  return sign;
}

export function createBalance(stage, lines) {
  const { container, pans, tilt } = scale(stage);
  const racks = SIDES.map(side => stage.querySelector(`.db-rack[data-side="${side}"]`));
  const spoken = line => line.kind === 'opening' || line.kind === 'turn';
  const counts = SIDES.map(side => lines.filter(l => l.kind === 'turn' && l.speaker === side).length);
  const heights = [0, 0];
  const items = lines.map((line, i) => {
    if (!spoken(line)) return null;
    const side = SIDES.indexOf(line.speaker);
    const sign = makePlacard(racks[side], i);
    const weight = line.kind === 'turn' ? makeWeight(pans[side], heights[side]++, counts[side], line.t) : null;
    return { side, sign, weight, line };
  });
  const closing = lines.at(-1);
  let maxLength, step, peak, duration, falling, animated, seated;

  // describe(i) -> { small, tag, title } for the placard and the weight.
  function setLang(lang, copy, describe) {
    const zh = lang === 'zh';
    const leadKey = zh ? 'leadZh' : 'lead';
    container.querySelector('.db-vs').textContent = copy.vs;
    const lead = closing[leadKey];
    container.querySelector('.db-equilibrium').textContent =
      (zh ? lead : lead[0].toUpperCase() + lead.slice(1)) + ' · 0°';
    maxLength = 1;
    items.forEach((item, i) => {
      if (!item) return;
      const { line, weight, sign } = item;
      const phrase = line[leadKey];
      const { small, tag, title } = describe(i);
      sign.querySelector('small').textContent = small;
      sign.querySelector('b').textContent = phrase;
      if (weight) {
        weight.querySelector('title').textContent = title + ' · ' + phrase;
        weight.querySelector('text').textContent = tag;
      }
      item.length = phrase.length;
      maxLength = Math.max(maxLength, item.length);
    });
  }

  function show(index, speaker, autoplay, time, length) {
    // When a paused reader resumes a manually selected turn, the weight
    // has already landed. Do not rewind the beam or drop it a second time.
    if (index !== step || !autoplay) seated = !autoplay;
    step = index;
    duration = length;
    animated = autoplay;
    const now = items[step];
    const current = speaker === 'moderator' ? null : now;
    const preview = !current && lines[step].kind === 'opening';
    peak = current ? (current.side ? 1 : -1) * (4 + 3 * current.length / maxLength) : 0;
    // Stepping to any turn reconstructs the exact history, including when
    // rewinding, replaying, changing language or jumping to another round.
    const depth = [0, 0];
    for (let i = items.length - 1; i >= 0; i--) {
      if (!items[i]) continue;
      const { sign, side, weight } = items[i];
      const seen = i <= step;
      const level = seen ? depth[side]++ : -1;
      const raised = (i === step && current) || preview;
      sign.dataset.state = !seen ? 'future' : level > 0 ? 'stored' : raised ? 'raised' : 'lowered';
      sign.style.setProperty('--depth', Math.min(3, Math.max(0, level)));
      if (weight) {
        weight.style.display = seen ? '' : 'none';
        weight.classList.toggle('db-latest', i === step);
        weight.removeAttribute('transform');
        weight.removeAttribute('opacity');
      }
    }
    falling = animated && !seated && time < FALL_START + FALL_MS ? now?.weight : null;
    if (!animated || !current) tilt(peak);
    else draw(time);
  }

  function draw(time) {
    if (!animated || !peak) return;
    if (falling) {
      const p = clamp((time - FALL_START) / FALL_MS);
      const dy = -54 * (1 - p * p);
      falling.setAttribute('transform', `translate(0 ${dy})`);
      falling.setAttribute('opacity', Math.min(1, p * 5));
      if (p === 1) falling = null;
    }
    // A damped response to contact, then a slow breathing motion as the
    // beam comes back to level. The next turn always starts from neutral.
    const contact = items[step]?.weight ? FALL_START + FALL_MS - 70 : 0;
    const u = clamp((time - contact) / 600);
    const spring = seated || u === 1 ? 1 :
      1 - Math.exp(-5.5 * u) * (Math.cos(4 * u) + 1.375 * Math.sin(4 * u));
    const progress = clamp(time / duration);
    const drift = smooth(clamp((progress - .34) / .46));
    const breath = 1.35 * Math.sin(Math.PI * 2 * clamp((progress - .56) / .44));
    const angle = peak * spring * (1 - drift) + Math.sign(peak) * breath;
    tilt(Math.max(-7, Math.min(7, angle)));
  }

  return { setLang, show, draw };
}
