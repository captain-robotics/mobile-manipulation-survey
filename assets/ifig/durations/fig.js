// Tables A.1–A.4 → Fig. 7. The scene owns all state, including its animation clock.
const sources = ['teleop', 'sensorized', 'human', 'sim'];
const short = ['Teleop', 'Sensorized', 'Human', 'Simulation'];
const chinese = ['遥操作', '传感器示教', '人类视频', '仿真'];
const glyphs = ['○', '◇', '△', '□'];
const groups = {
  'Wheeled mobile manipulators': ['Wheeled', '轮式', '轮式移动操作机器人'],
  'Bipedal humanoids': ['Bipedal', '双足', '双足人形机器人'],
  'Handheld grippers': ['Grippers', '夹爪', '手持夹爪'],
  'Hand tracking': ['Hand tracking', '手部跟踪'],
  'Whole-body tracking': ['Whole-body tracking', '全身跟踪'],
  '': ['Video collections', '视频集'],
  'Wheeled and planar-base mobile manipulators': ['Wheeled / planar', '轮式 / 平面', '轮式及平面底盘移动操作机器人'],
  'Humanoids (including floating-base variants)': ['Humanoid', '人形', '人形机器人（含浮动基座）'],
  'Mixed (wheeled and bipedal)': ['Mixed', '混合', '混合（轮式与双足）']
};
const fieldNames = {
  episodes: ['episodes', '回合'], recordings: ['recordings', '记录'], count: ['', ''],
  videos: ['videos', '视频'], traj: ['traj.', '轨迹'], tasks: ['tasks', '任务'],
  view: ['View', '视角'], cameras: ['Cameras', '相机'], depth: ['Depth', '深度'],
  gaze: ['Gaze', '视线'], annotation: ['Annotation', '标注'], hand: ['Hand', '手部'],
  hands: ['Hands', '手部'], sensors: ['Sensors', '传感器'], body: ['Body', '身体'],
  contact: ['Contact', '接触'], arm: ['Arm', '机械臂'], motion: ['Motion', '运动'],
  obs: ['Observations', '观测'], actionSource: ['Action source', '动作来源'], labels: ['Labels', '标签']
};
const flagNames = {
  lowerBound: ['+ Lower bound', '+ 下界'], approx: ['~ Approximate', '~ 约计'],
  sumOfParts: ['† Sum of parts', '† 分项加和']
};
const tau = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const point = (r, a) => [r * Math.sin(a), -r * Math.cos(a)];
const strip = s => s.replace(/\^[a-z]/gi, '').replace(/\^\*/g, '*');
const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
function url(href, root) {
  if (!href) return '';
  try {
    const u = new URL(href, root);
    if (/^https?:$/.test(u.protocol) && (!root || u.origin === location.origin)) return u.href;
  } catch { /* Missing project or image URL. */ }
  return '';
}
function normalize(rows, siteRoot) {
  const all = rows.slice().sort((a, b) => sources.indexOf(a.source) - sources.indexOf(b.source) || a.order - b.order);
  const timed = [], rest = [];
  const counts = sources.map(() => [0, 0]);
  for (const [id, d] of all.entries()) {
    d.id = id;
    d.s = sources.indexOf(d.source);
    d.photo = url(d.thumb, siteRoot);
    d.credit = url(d.thumbProvenance?.pageUrl);
    d.link = url(d.officialUrl);
    d.title = d.name.replace(/^(HiFi-UMI|Awaken-Human) \(full\)$/, '$1');
    // The table extractor can parse "10K+" as 10. Use Fig. 7's expanded value.
    if (d.name === 'Genie Sim 3.0' && d.hoursRaw === '10K+') {
      d.hours = 10000;
      d.hoursRaw = '10,000+';
    }
    d.duration = d.hours == null ? '' : strip(d.hoursRaw) + ' h';
    const list = d.hours == null ? rest : timed;
    d.slot = list.push(d) - 1;
    counts[d.s][Number(d.hours == null)]++;
  }
  // Distribute the original rows in clockwise source bands on a Fibonacci lattice.
  const lattice = all.map((_, i) => {
    const y = 1 - (i + 0.5) * 2 / all.length;
    const r = Math.sqrt(1 - y*y), a = i * Math.PI * (3 - Math.sqrt(5));
    const x = r * Math.sin(a);
    return { x, y, z: r * Math.cos(a), angle: (Math.atan2(x, -y) + tau) % tau };
  }).sort((a, b) => a.angle - b.angle);
  // Interleave imagery and type on the visible hemisphere of each band.
  // The arrangement changes with coverage. Table order stays intact in Fig. 7.
  let begin = 0;
  for (const [yes,no] of counts) {
    const end = begin + yes + no;
    const band = all.slice(begin,end);
    const photos = band.filter(d => d.photo), type = band.filter(d => !d.photo);
    const slots = lattice.slice(begin,end).sort((a,b) => b.z-a.z);
    slots.forEach((pos,i) => {
      const takePhoto = photos.length && (!type.length || i%3 !== 1 || photos.length > type.length*2);
      (takePhoto ? photos : type).shift().pos = pos;
    });
    begin = end;
  }
  all.forEach(d => {
    d.angle = d.hours == null ? d.pos.angle : (d.slot + 0.5) * tau / timed.length;
  });
  return { all, counts, timed, rest, max: Math.max(...timed.map(d => d.hours)) };
}

const NS = 'http://www.w3.org/2000/svg';
function svg(parent, name, attrs, text) {
  const el = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  if (text != null) el.textContent = text;
  parent.append(el);
  return el;
}
function arc(inner, outer, from, to) {
  const large = Number(to - from > Math.PI);
  return `M${point(inner, from)}L${point(outer, from)}A${outer} ${outer} 0 ${large} 1 ${point(outer, to)}L${point(inner, to)}A${inner} ${inner} 0 ${large} 0 ${point(inner, from)}Z`;
}
let chartUid = 0;
// Radii and bar scale measured in the original 1536-unit vector figure.
const base = 398, radius = 751;
const scale = (value, max) => Math.log10(1 + value) / Math.log10(1 + max);
function makeChart(chart, model, zh, compact, describe, selected) {
  const {timed, counts, max} = model;
  const step = tau / timed.length, lang = +zh;
  const uid = 'dur-' + (++chartUid) + '-';
  const entries = n => zh ? n + ' 条' : n + ' entries';
  chart.replaceChildren();
  chart.setAttribute('aria-label', (zh ? '数据集时长' : 'Dataset durations') + ' · ' + entries(timed.length));
  const inner = svg(chart, 'g', {class: 'dur-inner'});
  const outer = svg(chart, 'g', {class: 'dur-outer'});
  const labels = svg(chart, 'g', {class: 'dur-labels', 'aria-hidden': true});
  svg(inner, 'circle', {r:148, fill:'var(--box)'});
  function lines(parent, x, y, label, sub, size, gap, subSize) {
    label.forEach((s, i) => svg(parent, 'text', {
      x, y: y + (i - label.length / 2) * gap, 'font-size':size, 'font-weight':590
    }, s));
    svg(parent, 'text', {x, y:y + label.length / 2 * gap + 5, 'font-size':subSize}, sub);
  }
  const hub = svg(inner, 'g', {fill:'var(--dur-ink)', 'aria-hidden':true});
  lines(hub, 0, 0, zh ? ['数据集时长'] : ['Dataset', 'durations'], entries(timed.length),
    compact ? 44 : 34, compact ? 51 : 41, compact ? 39 : 26);
  let first = 0;
  for (const [s, [n]] of counts.entries()) {
    if (!n) continue;
    const last = first + n;
    const sourceName = zh ? chinese[s] : timed[first].sourceLabel;
    const sector = svg(inner, 'g', {
      class:'dur-source', 'data-src':sources[s], role:'button', tabindex:0,
      'aria-label':sourceName + ' · ' + entries(n), 'aria-pressed':false
    });
    svg(sector, 'path', {d:arc(148, 337, first*step, last*step), fill:'var(--dur-sector)', 'stroke-width':5});
    const [x, y] = point(244, (first + n / 2) * step);
    const names = zh ? [chinese[s]] : compact ? [short[s]] : [
      ['Robot', 'teleoperation'], ['Sensorized', 'human', 'demonstrations'], ['Human', 'videos'], ['Simulation']
    ][s];
    lines(sector, x, y, names, compact ? String(n) : entries(n),
      compact ? (s === 1 || s === 3 ? 34 : 41) : (s === 1 && !zh ? 19.5 : 24),
      compact ? 45 : 29, compact ? 40 : 22);
    for (let i = first; i < last;) {
      const g = timed[i].group;
      let end = i + 1;
      while (end < last && timed[end].group === g) end++;
      const a = i * step, b = end * step, mid = (a + b) / 2;
      svg(sector, 'path', {d:arc(337, base, a, b), fill:'var(--dur-pale)', 'stroke-width':3});
      // The single-entry Mixed arc has no room for a legible label.
      // Its full group is available on the RoboHome wedge and card.
      if (!compact && end - i > 1) {
        const label = (groups[g]?.[lang] ?? g) + ` (${end-i})`;
        const flip = Math.cos(mid) < 0;
        const id = uid + i, r = flip ? 362 : 374;
        svg(sector, 'path', {id, stroke:'none', fill:'none',
          d:`M${point(r, flip ? b : a)} A${r} ${r} 0 0 ${flip ? 0 : 1} ${point(r, flip ? a : b)}`});
        const text = svg(sector, 'text', {'font-size':end-i < 7 ? 18 : 20, 'font-weight':580});
        svg(text, 'textPath', {href:'#'+id, startOffset:'50%'}, label);
      }
      i = end;
    }
    first = last;
  }
  // Fit radial label pairs without changing their anchor points or the duration scale.
  const meter = document.createElement('canvas').getContext('2d');
  const font = getComputedStyle(chart).getPropertyValue('--font-sans');
  for (const [i, d] of timed.entries()) {
    const a = i * step, b = a + step;
    const group = svg(outer, 'g', {
      'data-src':d.source, 'data-id':d.id, class:'dur-wedge', role:'button',
      'aria-label':describe(d), tabindex:i === selected ? 0 : -1
    });
    const track = arc(base, radius, a, b);
    svg(group, 'path', {fill:'var(--dur-pale)', d:track});
    d.extent = (radius - base) * scale(d.hours, max);
    d.bar = svg(group, 'path', {fill:'var(--dur-bar)'});
    d.wedge = group;
    svg(group, 'path', {class:'dur-edge', d:track, fill:'transparent'});
    const flip = d.angle > Math.PI;
    const deg = d.angle * 360 / tau + (flip ? 90 : -90);
    const anchor = flip ? 'end' : 'start';
    if (compact && i % 4 !== 1) continue;
    const pair = svg(labels, 'g', {transform:`rotate(${deg})`, 'data-src':d.source, 'data-id':d.id});
    const sign = flip ? -1 : 1;
    if (!compact) {
      meter.font = '630 19.5px ' + font;
      const room = radius - base - 44 - meter.measureText(d.duration).width;
      const available = room - 9 - 10; // Insets at the inner and outer anchors.
      meter.font = '480 18.5px ' + font;
      let title = d.title;
      if (meter.measureText(title).width > available) {
        const chars = Array.from(title);
        do {
          chars.pop();
          title = chars.join('').trimEnd() + '…';
        } while (chars.length && meter.measureText(title).width > available);
      }
      svg(pair, 'text', {x:sign*(base+9), 'text-anchor':anchor, fill:'var(--dur-ink)',
        'font-size':18.5, 'font-weight':480}, title);
    }
    const hour = svg(pair, 'text', {x:sign*(radius-10), 'text-anchor':flip?'start':'end',
      'font-size':compact?43:19.5, 'font-weight':630, fill:'var(--dur-dark)'}, d.duration);
    if (compact && hour.textContent.length > 9) hour.setAttribute('font-size', 39);
  }
  for (const h of [100, 1000]) {
    const r = base + (radius-base) * scale(h, max);
    svg(outer, 'circle', {class:'dur-tick', r, 'stroke-dasharray':`${r*0.48} ${r*(tau-0.48)}`});
  }
  return {inner, outer, labels};
}

// Evaluate the two editorial cubic Béziers once. Animation frames use table lookups.
function curve(a, b, c, d) {
  const bez = (p, q, t) => 3*t*(1-t)*(p*(1-t)+q*t) + t*t*t;
  const values = Array.from({length:1001}, (_, i) => {
    if (!i || i === 1000) return i/1000;
    let low = 0, high = 1;
    for (let j=0; j<15; j++) {
      const t = (low+high)/2;
      if (bez(a,c,t) < i/1000) low = t;
      else high = t;
    }
    return bez(b,d,(low+high)/2);
  });
  return x => values[Math.round(clamp(x)*1000)];
}
const morph = curve(.4, 0, .2, 1), editorial = curve(.22, 1, .36, 1);

// A single canvas is composited over the SVG during flight. Cache the faces in
// an in-memory atlas so spinning never measures fonts or crops photos per frame.
function makeSphere(canvas, model) {
  const ctx = canvas.getContext('2d');
  const styles = getComputedStyle(canvas);
  let palette = {};
  const color = k => palette[k] ??= styles.getPropertyValue('--'+k).trim();
  let inks = sources.map(k => color('src-'+k));
  let lastLayout = null;
  // Theme flip: drop cached token colours, then the caller repaints faces.
  function retheme() {
    palette = {};
    inks = sources.map(k => color('src-'+k));
    if (lastLayout) resize(lastLayout);
  }
  const w = 156, h = 118, cols = 16;
  const atlas = document.createElement('canvas');
  atlas.width = cols * (w + 4);
  atlas.height = Math.ceil(model.all.length / cols) * (h + 4);
  const pen = atlas.getContext('2d');
  const sans = color('font-sans'), mono = color('font-mono');
  function paint(d) {
    d.ax = d.id % cols * (w+4);
    d.ay = Math.floor(d.id/cols) * (h+4);
    pen.save();
    pen.translate(d.ax, d.ay);
    pen.beginPath();
    pen.roundRect(1, 1, w-2, h-2, 10);
    pen.clip();
    pen.fillStyle = color('box');
    pen.fillRect(0, 0, w, h);
    if (d.image) {
      const im = d.image, ratio = Math.max(w / im.naturalWidth, h / im.naturalHeight);
      const iw = im.naturalWidth*ratio, ih = im.naturalHeight*ratio;
      pen.drawImage(im, (w-iw)/2, (h-ih)/2, iw, ih);
    } else {
      pen.fillStyle = color('ink');
      pen.font = `600 21px ${sans}`;
      const name = d.title, limit = w-20;
      if (pen.measureText(name).width <= limit) pen.fillText(name, 10, 55);
      else {
        let split = 1;
        while (split < name.length && pen.measureText(name.slice(0,split+1)).width <= limit) split++;
        const last = Math.max(name.lastIndexOf('-', split-1), name.lastIndexOf(' ', split));
        if (last > 1) split = last+1;
        else if (name.length <= 15) {
          const camel = [...name].findIndex((c,i) => i > 3 && i < split && /[a-z]/.test(name[i-1]) && /[A-Z]/.test(c));
          if (camel !== -1) split = camel;
        }
        pen.fillText(name.slice(0,split).trim(), 10, 38);
        let tail = name.slice(split).trim();
        while (pen.measureText(tail).width > limit) tail = tail.slice(0,-2) + '…';
        pen.fillText(tail, 10, 63);
      }
      pen.font = `450 19px ${mono}`;
      pen.fillStyle = color('muted');
      pen.fillText(d.year, 10, 99);
      pen.fillStyle = inks[d.s];
      pen.fillText(glyphs[d.s], w-32, 99);
    }
    pen.strokeStyle = inks[d.s];
    pen.globalAlpha = .56;
    pen.lineWidth = 5;
    pen.stroke();
    pen.globalAlpha = 1;
    pen.fillStyle = inks[d.s];
    pen.fillRect(0, 0, w, 7);
    pen.restore();
  }
  const drawOrder = model.all.slice();
  let width, height, chartX, chartY, stacked, globe, zoom, dpr, bg, shade;
  function resize(layout) {
    lastLayout = layout;
    width = layout.width;
    stacked = layout.stacked;
    height = layout.height;
    chartX = layout.cx;
    chartY = layout.cy;
    globe = Math.min(height, width) * (width < 580 ? .43 : .375);
    zoom = layout.size / 1536;
    dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width*dpr);
    canvas.height = Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.imageSmoothingQuality = 'medium';
    bg = ctx.createRadialGradient(-globe*.25,-globe*.27,0,0,0,globe);
    bg.addColorStop(0, color('box'));
    bg.addColorStop(.72, color('page'));
    bg.addColorStop(1, color('rail'));
    shade = ctx.createRadialGradient(0,0,0,0,0,globe*.72);
    shade.addColorStop(0, color('faint'));
    shade.addColorStop(1, 'transparent');
  }
  // Latitude and longitude under the same yaw and pitch as the faces.
  function wireframe(yaw, pitch, x, y, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x,y);
    ctx.save();
    ctx.translate(0,globe*1.1);
    ctx.scale(1,.095);
    ctx.globalAlpha *= .36;
    ctx.fillStyle = shade;
    ctx.fillRect(-globe,-globe,2*globe,2*globe);
    ctx.restore();
    ctx.beginPath();
    ctx.arc(0,0,globe,0,tau);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = color('stroke');
    ctx.stroke();
    ctx.globalAlpha *= .52;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    ctx.beginPath();
    for (let i=-4; i<=4; i++) {
      const r = globe * Math.cos(i*tau/20);
      const dy = globe * Math.sin(i*tau/20) * cp;
      ctx.moveTo(r,dy);
      ctx.ellipse(0,dy,r,r*Math.abs(sp),0,0,tau);
    }
    for (let i=0; i<10; i++) {
      const a = i*tau/20 + yaw, sa = Math.sin(a), ca = Math.cos(a);
      ctx.moveTo(globe*sa,-globe*ca*sp);
      for (let j=1; j<=64; j++) {
        const b = j*tau/64;
        ctx.lineTo(globe*sa*Math.cos(b),globe*(Math.sin(b)*cp-ca*Math.cos(b)*sp));
      }
    }
    ctx.stroke();
    ctx.restore();
  }
  function draw(yaw, pitch, ms, focus, filter) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    ctx.clearRect(0,0,width,height);
    const cx = width/2, mid = height*.477;
    if (ms < 730) {
      const pan = morph(ms/700);
      wireframe(yaw,pitch,mix(cx,chartX,pan),mix(mid,chartY,pan),1-morph(ms/730));
    }
    for (const d of drawOrder) {
      const {x,y,z} = d.pos, t = z*cy - x*sy;
      d.x = x*cy + z*sy;
      d.y = y*cp - t*sp;
      d.z = y*sp + t*cp;
    }
    drawOrder.sort((a,b) => a.z-b.z);
    const side = globe * (width < 580 ? .257 : .25);
    for (const d of drawOrder) {
      const {x,y,z,angle:a} = d, depth = (z+1)/2;
      const untimed = d.hours == null;
      // Louie prefers the first flight (before the R1 review): timed faces
      // dock at the inner ring while untimed faces fly into their tray cards.
      const spread = morph((ms - 120*a/tau)/700);
      const flight = (ms - 500 - 350*a/tau)/1200;
      const t = morph(flight);
      let opacity = mix(.22 + .78*Math.pow(depth,1.3),1,spread);
      let size = side * mix(.62 + .38*depth,.76,spread);
      if (filter && filter !== d.source) opacity *= .23;
      // On phones the tray is a closed summary below the chart, so untimed
      // faces fade at the perimeter instead of crowding the hub.
      const toTray = untimed && !stacked;
      const orbit = (untimed ? (toTray ? 745 : 700 + 38*morph((ms-360)/600)) : 643)*zoom;
      let px = mix(cx+x*globe, chartX+orbit*Math.sin(a),spread);
      let py = mix(mid+y*globe, chartY-orbit*Math.cos(a),spread);
      if (t && toTray) {
        const {tx,ty} = d;
        // Keep each arc's apex below the tray header (Neon R5a).
        const lift = (a < Math.PI ? 58 : 88)*zoom*2;
        const bx = mix(px,tx,.55), by = Math.max(d.minBy ?? -Infinity, mix(py,ty,.5) - lift);
        // Draw only the leading portion of the curve from the moving tile.
        // There is no phantom endpoint for a card below the scroll window.
        px = mix(mix(px,bx,t),mix(bx,tx,t),t);
        py = mix(mix(py,by,t),mix(by,ty,t),t);
        if (flight < .92 && flight > .2 && !d.offscreen) {
          ctx.save();
          ctx.globalAlpha = .28*Math.sin(Math.PI*t);
          ctx.strokeStyle = color('faint');
          ctx.setLineDash([3,5]);
          ctx.beginPath();
          ctx.moveTo(px,py);
          ctx.quadraticCurveTo(mix(bx,tx,t),mix(by,ty,t),tx,ty);
          ctx.stroke();
          ctx.restore();
        }
        // Cards below the visible list dissolve early instead of piling on the last row.
        opacity *= 1 - morph((flight - (d.offscreen ? .16 : .64))/(d.offscreen ? .30 : .32));
        size *= 1 - t*.52;
      } else if (untimed) {
        const fade = morph((ms-360)/600);
        size *= 1 - .45*fade;
        opacity *= 1 - fade;
      } else if (t) {
        px = mix(px,chartX+base*zoom*Math.sin(a),t);
        py = mix(py,chartY-base*zoom*Math.cos(a),t);
        size *= 1 - t*.65;
        opacity *= 1 - morph((flight - .36)/.53);
      }
      if (opacity < .009) continue;
      // Project a plane tangent to the sphere. Its apparent area approaches
      // zero at the silhouette, then recovers as the tile turns face-on.
      const k = (1-spread)/(1+Math.abs(z));
      const xx = 1-k*x*x, xy = -k*x*y, yy = 1-k*y*y;
      const hh = size*h/w;
      if (!ms) d.hit = {xx,xy,yy,px,py,size,hh};
      ctx.save();
      ctx.globalAlpha = opacity;
      ctx.transform(xx,xy,xy,yy,px,py);
      ctx.drawImage(atlas,d.ax,d.ay,w,h,-size/2,-hh/2,size,hh);
      if (focus === d) {
        ctx.strokeStyle = inks[d.s];
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-size/2-2,-hh/2-2,size+4,hh+4,6);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
  function hit(x,y) {
    return drawOrder.findLast(d => {
      if (!d.hit || d.z < .06) return false;
      const {xx,xy,yy,px,py,size,hh} = d.hit;
      const det = xx*yy - xy*xy;
      return Math.abs((x-px)*yy-(y-py)*xy) < det*size/2 &&
             Math.abs((y-py)*xx-(x-px)*xy) < det*hh/2;
    });
  }
  return {paint, resize, draw, hit, retheme};
}

const dwell = 3200, flightMs = 2200;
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
  const root = document.createElement('div');
  root.className = 'ifig-durations';
  root.innerHTML = `
    <div class="ifig-bar" role="group">
      <div class="ifig-seg">
        <button type="button" class="ifig-seg-btn" data-mode="orb"></button>
        <button type="button" class="ifig-seg-btn" data-mode="chart"></button>
      </div>
      <div class="ifig-group dur-key"></div>
      <span class="dur-status" role="status"></span>
      <div class="ifig-group dur-transport">
        <button type="button" class="ifig-btn dur-play"></button>
        <button type="button" class="ifig-btn dur-replay"></button>
      </div>
    </div>
    <div class="dur-stage">
      <div class="dur-plot">
        <svg class="dur-chart" role="group" viewBox="-768 -768 1536 1536"></svg>
        <div class="dur-step">
          <button type="button" class="ifig-btn icon-only" data-dir="-1">←</button>
          <button type="button" class="dur-current" aria-live="polite"></button>
          <button type="button" class="ifig-btn icon-only" data-dir="1">→</button>
        </div>
        <div class="dur-foot">
          <div class="dur-scale"></div>
          <div class="ifig-legend"></div>
        </div>
      </div>
      <div class="dur-tray">
        <button type="button" class="dur-tray-head" aria-expanded="false"></button>
        <div class="dur-counts"></div>
        <div class="dur-list"></div>
      </div>
      <canvas class="dur-globe" tabindex="0" role="button"></canvas>
      <div class="dur-hint"></div>
      <div class="dur-card" hidden></div>
    </div>`;
  container.append(root);
  const $ = q => root.querySelector(q);
  const chart = $('.dur-chart'), canvas = $('canvas'), stage = $('.dur-stage');
  const plot = $('.dur-plot'), tray = $('.dur-tray'), list = $('.dur-list');
  const btnPlay = $('.dur-play'), btnReplay = $('.dur-replay'), card = $('.dur-card');
  const key = $('.dur-key'), status = $('.dur-status'), foot = $('.dur-foot');
  const trayHead = $('.dur-tray-head'), counts = $('.dur-counts');
  const orbBtn = $('[data-mode=orb]'), sunBtn = $('[data-mode=chart]');
  const siteRoot = opts.siteRoot || new URL('.', document.baseURI).href;
  const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverQuery = matchMedia('(hover: hover) and (pointer: fine)');
  const abort = new AbortController();
  const listen = (el, type, cb) => el.addEventListener(type, cb, {signal:abort.signal});
  let zh = opts.lang === 'zh', reduced = reduceQuery.matches || opts.reducedMotion === true;
  let model, sphere, layers, layout, filter = '', selected = 0, cursor = 0;
  let failed = false, busy = false, loaded = false, pending = [];
  let active = false, entered = false, paused = opts.autoplay === false;
  let frame = 0, last = 0, ms = reduced ? flightMs : 0, direction = 0;
  let wait = reduced ? 0 : dwell, yaw = -.21, pitch = .12, vx = 0, vy = 0, drag;
  let focus = null, pinned = false, trigger = null, drawer = null;
  const t = (en,cn) => zh ? cn : en;
  const src = d => zh ? chinese[d.s] : d.sourceLabel;
  const srcShort = i => (zh ? chinese : short)[i];
  const noHours = () => t('No reported duration','未报告时长');
  const meaning = d => Object.entries(flagNames).filter(([id]) => d.hoursFlags?.[id]).map(([,names]) => names[+zh]).join(' · ');
  const groupName = d => {
    const g = groups[d.group];
    return zh ? (g?.[2] || g?.[1] || d.group) : (d.group || g[0]);
  };
  const describe = d => [d.name,d.year,src(d),groupName(d),d.duration || noHours(),meaning(d)].filter(Boolean).join(' · ');
  const visible = () => active && !document.hidden && !abort.signal.aborted;
  const inChart = () => ms === flightMs && !direction;
  const canSpin = () => visible() && entered && !paused && !reduced && !drag && !focus;
  const sourceDot = '<span class="ifig-dot" aria-hidden="true"></span>';

  function quantity(d) {
    const field = ['episodes','recordings','videos','count','traj','tasks'].find(k => d.fields[k] && d.fields[k] !== '–');
    if (!field) return '';
    const value = strip(d.fields[field]);
    const units = {'seq.':'序列','fr.':'帧','clips':'片段','rec.':'记录','sess.':'场次','cl.':'片段','act.':'动作','ep.':'回合'};
    const unit = Object.keys(units).find(u => value.endsWith(' '+u));
    if (unit) return zh ? value.slice(0,-unit.length)+units[unit] : value;
    return (value + ' ' + fieldNames[field][+zh]).trim();
  }
  function details(d, expanded) {
    const tab = t('Table ','表 ') + d.tableNo;
    const group = groupName(d);
    const image = d.image ? `<img alt="" src="${esc(d.photo)}">` : '';
    const credit = image && d.credit ? `<a target="_blank" rel="noopener noreferrer" href="${esc(d.credit)}">${t('Image','图片')} · ${esc(new URL(d.credit).hostname)}</a>` : '';
    const official = d.link ? `<a target="_blank" rel="noopener noreferrer" href="${esc(d.link)}">${t('Official source','官方来源')} ↗</a>` : '';
    const attributes = expanded ? '<dl>'+Object.entries(d.fields).filter(([k]) => k !== 'hours').map(([k,v]) =>
      `<div><dt>${esc(fieldNames[k]?.[+zh] || (k==='count' ? t('Count','数量') : k))}</dt><dd>${esc(strip(v))}</dd></div>`
    ).join('')+'</dl>' : '';
    return `<button type="button" data-close aria-label="${t('Close','关闭')}">×</button>
      <div class="dur-title">${esc(d.name)}</div>
      <div class="dur-meta">${esc(d.year)} · <a data-table href="#datasets">${tab} ↗</a></div>
      ${image}
      <div class="dur-kind">${sourceDot} ${esc(src(d))} · ${esc(group)}</div>
      <div class="dur-value">${esc(d.duration || noHours())}${meaning(d) ? ' · ' + meaning(d) : ''}</div>
      ${expanded ? '' : `<div>${esc(quantity(d))}</div>`}
      ${official||credit ? `<div class="dur-links">${official}${credit}</div>` : ''}
      ${attributes}`;
  }
  function applyHighlight() {
    chart.classList.toggle('dur-inspecting', !!focus && focus.hours != null);
    for (const el of chart.querySelectorAll('[data-id]')) {
      const d = model.all[el.dataset.id];
      el.classList.toggle('dur-focus', d === focus);
      el.classList.toggle('dur-dim', !!filter && filter !== d.source && d !== focus);
      el.classList.toggle('dur-selected', d.slot === selected);
      if (el.hasAttribute('tabindex')) el.setAttribute('tabindex', d.slot === selected ? 0 : -1);
    }
    const d = model.timed[selected];
    $('.dur-current').textContent = d.title + ' · ' + d.duration;
    $('.dur-step').dataset.src = d.source;
  }
  function clear(restore = false) {
    if (!focus) return;
    const origin = trigger;
    focus = null;
    trigger = null;
    pinned = false;
    card.hidden = true;
    card.replaceChildren();
    if (drawer) {
      drawer.remove();
      drawer = null;
      origin?.setAttribute('aria-expanded','false');
    }
    applyHighlight();
    if (restore) origin?.focus({preventScroll:true});
    if (!ms) paint();
    syncClock();
  }
  function positionCard(d) {
    const {width, cx, cy, stacked} = layout;
    const isRow = d.hours == null && inChart();
    const x = !ms ? d.hit.px : isRow ? width : cx + .37*layout.size*Math.sin(d.angle);
    const y = !ms ? d.hit.py : isRow ? cy : cy - .37*layout.size*Math.cos(d.angle);
    const mobile = width < 600;
    const cardW = card.offsetWidth, cardH = card.offsetHeight;
    const gap = ms ? 26 : 45;
    let left = mobile ? (width-cardW)/2 : x > width/2 ? Math.min(x-gap, isRow ? 2*cx : width)-cardW-10 : x+gap;
    if (inChart() && !isRow && !mobile) {
      const tip = cx + .49*layout.size*Math.sin(d.angle);
      const rootX = cx + .26*layout.size*Math.sin(d.angle);
      const right = Math.max(tip,rootX) + 22;
      left = right + cardW < width - 6 ? right : Math.min(tip,rootX) - cardW - 22;
    }
    const top = mobile ? (y < cy ? layout.size-cardH+30 : 6) : y - cardH*.55;
    card.style.left = clamp(left, 6, width-cardW-6) + 'px';
    card.style.top = clamp(top, 6, (stacked ? layout.size + 30 : layout.height) - cardH - 6) + 'px';
  }
  function inspect(d, origin, pin, keyboard = false) {
    if (direction || drag || (!pin && (pinned || d === focus))) return;
    if (!d || (pin && pinned && d === focus && !keyboard)) { clear(); return; }
    clear();
    trigger = origin;
    focus = d;
    pinned = pin;
    if (ms && d.hours != null) selected = d.slot;
    cursor = d.id;
    applyHighlight();
    if (!ms) paint();
    syncClock();
    if (pin && inChart() && d.hours == null) {
      drawer = document.createElement('div');
      drawer.className = 'dur-drawer';
      drawer.dataset.src = d.source;
      drawer.innerHTML = details(d,true);
      const neighbor = origin.nextElementSibling;
      const end = neighbor && neighbor.offsetTop === origin.offsetTop ? neighbor : origin;
      end.after(drawer);
      origin.setAttribute('aria-expanded','true');
      list.scrollTop = origin.offsetTop - 4;
      if (keyboard) drawer.querySelector('button').focus({preventScroll:true});
    } else {
      card.dataset.src = d.source;
      card.innerHTML = details(d,false);
      card.hidden = false;
      card.classList.toggle('dur-pinned', pin);
      positionCard(d);
      if (keyboard) card.querySelector('button').focus({preventScroll:true});
    }
  }
  function applyFilter() {
    for (const el of root.querySelectorAll('[data-src][aria-pressed]')) {
      el.setAttribute('aria-pressed',String(el.dataset.src === filter));
    }
    for (const d of model.rest) d.row.hidden = !!filter && d.source !== filter;
    list.scrollTop = 0;
    applyHighlight();
  }
  function toggleSource(source) {
    clear();
    filter = filter === source ? '' : source;
    if (!ms) wait = 0;
    selected = filter ? model.timed.findIndex(d => d.source === filter) : 0;
    applyFilter();
    paint();
  }
  function rebuildChart() {
    layers = makeChart(chart,model,zh,layout.size < 590,describe,selected);
    applyFilter();
  }
  function localize() {
    root.lang = t('en','zh-CN');
    if (!model) {
      status.textContent = failed ? t('Dataset table unavailable','无法加载数据集表格') : t('Loading datasets…','正在加载数据集…');
      return;
    }
    const {all,timed,rest} = model;
    orbBtn.textContent = `${t('Universe','数据集全景')} (${all.length})`;
    sunBtn.textContent = `${t('Sunburst','时长旭日图')} (${timed.length} + ${rest.length})`;
    btnReplay.textContent = t('↻ Replay','↻ 重播');
    $('.dur-hint').textContent = t('Drag to rotate · Select a dataset for details','拖动旋转 · 选择数据集查看详情');
    canvas.setAttribute('aria-label',t('Dataset universe. Use arrow keys to explore, Enter for details.','数据集全景。按方向键浏览，回车键查看详情。'));
    for (const [i, b] of root.querySelectorAll('[data-dir]').entries()) b.setAttribute('aria-label',
      i ? t('Next dataset','下一个数据集') : t('Previous dataset','上一个数据集'));
    trayHead.innerHTML = t(`<b class="dur-th-main">The other ${rest.length} entries <span>report no duration</span></b><small>Not in the sunburst · listed by source</small>`,`<b class="dur-th-main">其余 ${rest.length} 条<span>未报告时长</span></b><small>未纳入旭日图 · 按来源列出</small>`);
    key.replaceChildren();
    counts.replaceChildren();
    for (const [s, [yes,no]] of model.counts.entries()) {
      for (const dest of [key, counts]) {
        const b = document.createElement('button');
        b.type = 'button';
        if (dest === key) b.className = 'ifig-chip';
        b.setAttribute('aria-pressed','false');
        b.dataset.src = sources[s];
        const name = !zh && dest === counts && s===3 ? 'Sim' : srcShort(s);
        b.innerHTML = `${sourceDot}${name} <span>${dest===key ? yes+no : no}</span>`;
        dest.append(b);
      }
    }
    $('.ifig-legend').innerHTML = Object.values(flagNames).map(f=>`<span>${f[+zh]}</span>`).join('');
    $('.dur-scale').innerHTML = `<span>${t('Duration (h)','时长（小时）')}</span><div>${[1,10,100,1000,10000,100000].map(h=>
      `<span style="left:${100*scale(h,model.max)}%">${h>=1000?h/1000+'K':h}</span>`).join('')}</div>`;
    list.replaceChildren();
    for (const d of rest) {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'dur-row';
      row.dataset.id = d.id;
      row.dataset.src = d.source;
      row.setAttribute('aria-label',describe(d)+' · '+quantity(d));
      row.setAttribute('aria-expanded','false');
      row.innerHTML = `<span class="dur-row-body">
        <span class="dur-year">${sourceDot} ${esc(d.year)}</span>
        <span class="dur-name">${esc(d.name)}</span>
        <span class="dur-q">${esc(quantity(d))}</span>
        </span><span class="dur-mini" aria-hidden="true"><span>${esc(d.title)}</span><small>${esc(d.year)} ${glyphs[d.s]}</small></span>`;
      d.row = row;
      if (d.image) showPhoto(d);
      list.append(row);
    }
    if (layout) rebuildChart();
    updateUI();
  }
  function showPhoto(d) {
    if (d.row) d.row.querySelector('.dur-mini').innerHTML = `<img src="${esc(d.photo)}" alt="">`;
    if (focus === d) {
      (drawer || card).innerHTML = details(d,!!drawer);
      if (!drawer) positionCard(d);
    }
  }
  async function loadPhotos() {
    if (!model || busy || loaded || !visible()) return;
    busy = true;
    const next = async () => {
      while (visible() && pending.length) {
        const d = pending.shift(), image = new Image();
        image.decoding = 'async';
        image.src = d.photo;
        try { await image.decode(); } catch { continue; }
        if (abort.signal.aborted) return;
        d.image = image;
        sphere.paint(d);
        showPhoto(d);
      }
    };
    await Promise.all(Array.from({length:6},next));
    loaded = !pending.length;
    busy = false;
    if (!inChart() && !frame) paint();
  }

  function updateUI() {
    if (!model) return;
    root.dataset.view = direction ? 'moving' : ms ? 'sun' : 'orb';
    const sun = inChart(), orb = !ms && !direction;
    canvas.hidden = sun;
    canvas.tabIndex = orb ? 0 : -1;
    plot.inert = tray.inert = !sun;
    orbBtn.setAttribute('aria-pressed', String(orb || direction === -1));
    sunBtn.setAttribute('aria-pressed', String(sun || direction === 1));
    btnPlay.textContent = paused ? t('▶ Play','▶ 播放') : t('Ⅱ Pause','Ⅱ 暂停');
    btnPlay.disabled = btnReplay.disabled = reduced;
    const a = model.all.length, n = model.timed.length, m = model.rest.length;
    status.textContent = orb ? t(`${a} datasets across ${sources.length} sources`,`${sources.length} 类来源 · ${a} 个数据集`) :
      sun ? t(`${n} timed · ${m} without reported duration`,`${n} 条已报告时长 · ${m} 条未报告`) :
      direction > 0 ? t(`Morphing ${n} timed datasets → Fig. 7`,`${n} 个有时长的数据集 → 图 7`) :
      t(`Universe · ${a} datasets`,`数据集全景 · ${a} 个数据集`);
    syncClock();
  }
  function measure() {
    if (!model || abort.signal.aborted) return;
    const width = stage.clientWidth, height = stage.clientHeight;
    const size = chart.getBoundingClientRect().width;
    if (!size || !width || !height) return;
    const stacked = tray.offsetTop > 0;
    const old = layout;
    layout = {width,height,size,cx:plot.clientWidth/2,cy:size/2,stacked};
    if (old?.stacked !== stacked) {
      trayHead.disabled = !stacked;
      trayHead.setAttribute('aria-expanded', String(!stacked));
    }
    if (!layers || (old.size < 590) !== (size < 590)) rebuildChart();
    if (direction) destinations();
    sphere.resize(layout);
    paint();
    if (focus && !drawer) positionCard(focus);
    syncClock();
  }
  // Read slots in one batch before flight. Offscreen items join the bottom
  // of their list column. On phones the destination is the closed summary.
  function destinations() {
    const bounds = stage.getBoundingClientRect(), box = trayHead.getBoundingClientRect();
    const listTop = list.getBoundingClientRect().top - bounds.top;
    for (const d of model.rest) {
      const b = d.row.getBoundingClientRect();
      d.offscreen = layout.stacked ? d.slot%5!==0 : b.bottom > bounds.bottom;
      d.minBy = layout.stacked ? -Infinity : listTop + 8;
      d.tx = layout.stacked ? layout.width*(.22+.56*d.s/3) : b.right-bounds.left-31;
      d.ty = layout.stacked ? box.top-bounds.top+20 :
        d.offscreen ? layout.height + 24 : b.top-bounds.top+b.height*.5;
    }
  }
  function paint() {
    if (!layers || !layout) return;
    if (!inChart()) sphere.draw(yaw,pitch,ms,focus,filter);
    if (!ms && !direction && root.dataset.view === 'orb') return;
    layers.inner.style.opacity = editorial(ms/790);
    layers.outer.style.opacity = morph((ms-315)/685);
    const finish = editorial((ms-1600)/600);
    layers.labels.style.opacity = foot.style.opacity = finish;
    tray.style.opacity = morph((ms-400)/800);
    for (const d of model.timed) {
      const grow = editorial((ms - 940 - 350*d.angle/tau)/905);
      if (grow === d.grow && d.bar.hasAttribute('d')) continue;
      const half = Math.PI / model.timed.length;
      d.grow = grow;
      d.bar.setAttribute('d',arc(base, base+d.extent*grow, d.angle-half, d.angle+half));
    }
    for (const d of model.rest) {
      const f = morph((ms-1210-350*d.angle/tau)/455);
      d.row.style.setProperty('--dur-arrived',f);
    }
  }
  function move(toChart, auto = false) {
    if (!model || (!direction && toChart === inChart())) return;
    clear();
    if (!auto) { entered = true; paused = false; }
    wait = 0;
    drag = null;
    vx = vy = 0;
    filter = '';
    applyFilter();
    if (reduced) {
      direction = 0;
      ms = toChart ? flightMs : 0;
    } else direction = toChart ? 1 : -1;
    if (layout?.stacked) trayHead.setAttribute('aria-expanded','false');
    updateUI();
    if (layout && direction) destinations();
    paint();
  }
  function tick(now) {
    frame = 0;
    if (!canSpin()) return;
    const dt = last ? Math.min(80, now-last) : 0;
    last = now;
    if (direction) {
      ms = clamp(ms + dt*(direction===1 ? 1 : -flightMs/1400), 0, flightMs);
      if (direction === 1 ? ms === flightMs : ms === 0) {
        direction = 0;
        updateUI();
      }
    } else if (!ms) {
      const factor = Math.pow(.94,dt/16.67);
      vx *= factor;
      vy *= factor;
      yaw += (.000105+vx)*dt;
      pitch = clamp(pitch + vy*dt,-Math.PI/2,Math.PI/2);
      if (wait && (wait -= dt) <= 0) move(true,true);
    }
    paint();
    syncClock();
  }
  function syncClock() {
    const running = canSpin() && !!layout;
    root.classList.toggle('dur-idle', running && inChart());
    if (running && !inChart()) {
      if (!frame) frame = requestAnimationFrame(tick);
    } else {
      if (frame) cancelAnimationFrame(frame);
      last = frame = 0;
    }
    // Exposed for the R9 in-view check: idle = frame 0, not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced ? 'static' : !entered ? 'idle' : inChart() ? 'done' : frame ? 'run' : 'pause';
    host.dataset.motionT = Math.round(ms);
  }
  function pause() { paused = true; updateUI(); }
  function play() {
    if (reduced) return;
    if (!pinned) clear();
    paused = false;
    entered = true;
    updateUI();
  }
  function replay() {
    if (!model || reduced) return;
    clear();
    entered = true;
    paused = false;
    wait = dwell;
    ms = direction = vx = vy = 0;
    drag = null;
    yaw = -.21;
    pitch = .12;
    filter = '';
    selected = cursor = 0;
    if (layout?.stacked) trayHead.setAttribute('aria-expanded','false');
    applyFilter();
    updateUI();
    paint();
  }
  function changeMotion() {
    reduced = reduceQuery.matches || opts.reducedMotion === true;
    if (reduced) {
      clear();
      wait = vx = vy = direction = 0;
      ms = flightMs;
      drag = null;
    }
    updateUI();
    paint();
  }
  function setLang(lang) {
    if (zh === (lang === 'zh')) return;
    clear();
    zh = lang === 'zh';
    localize();
    if (layout && direction) destinations();
    paint();
  }
  function step(delta, keyboard) {
    const rows = inChart() ? model.timed : model.all;
    let i = inChart() ? selected : cursor;
    do { i = (i + delta + rows.length) % rows.length; } while (filter && rows[i].source !== filter);
    const d = rows[i];
    if (inChart()) {
      selected = i;
      if (keyboard) {
        d.wedge.focus({preventScroll:true});
        inspect(d,d.wedge,false);
      } else { clear(); applyHighlight(); }
    } else {
      wait = vx = vy = 0;
      yaw = Math.atan2(-d.pos.x,d.pos.z);
      pitch = Math.asin(d.pos.y);
      cursor = i;
      clear();
      inspect(d,canvas,false);
    }
  }
  listen(root,'click',e => {
    const target = e.target.closest('button,a,[role="button"]');
    if (!target || !model || target === canvas) return;
    if (target === btnPlay) return paused ? play() : pause();
    if (target === btnReplay) return replay();
    if (target === orbBtn || target === sunBtn) return move(target === sunBtn);
    if (target.hasAttribute('data-close')) return clear(!e.detail);
    if (target.hasAttribute('data-table') && opts.onNavigate && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      opts.onNavigate({href:'#datasets',event:e});
      return;
    }
    if (target === trayHead) {
      clear();
      trayHead.setAttribute('aria-expanded', String(trayHead.getAttribute('aria-expanded') !== 'true'));
    } else if (target.dataset.dir) step(Number(target.dataset.dir),false);
    else if (target.matches('.dur-current')) inspect(model.timed[selected],target,true,!e.detail);
    else if (target.dataset.id != null) inspect(model.all[target.dataset.id],target,true,!e.detail);
    else if (target.dataset.src) toggleSource(target.dataset.src);
  });
  listen(root,'keydown',e => {
    if (!model) return;
    const el = e.target;
    if (e.key === 'Escape') return clear(true);
    if (direction || !el.matches('.dur-wedge,.dur-source,canvas')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (el === canvas) inspect(model.all[cursor],canvas,true,true);
      else el.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    } else if (e.key.startsWith('Arrow') && !el.matches('.dur-source')) {
      e.preventDefault();
      if (pinned) clear();
      step(e.key==='ArrowLeft' || e.key==='ArrowUp' ? -1 : 1, true);
    }
  });
  listen(document,'pointerdown', e => {
    if (pinned && !card.contains(e.target) && !drawer?.contains(e.target) && !trigger?.contains(e.target)) clear();
  });
  listen(root,'focusout', e => {
    if (focus && e.relatedTarget && !root.contains(e.relatedTarget)) clear();
  });
  listen(stage,'pointermove', e => {
    if (!model || direction || !layout || pinned || drag || !hoverQuery.matches || e.pointerType === 'touch') return;
    if (e.target === canvas) {
      const hit = sphere.hit(e.offsetX,e.offsetY);
      canvas.classList.toggle('dur-hit',!!hit);
      inspect(hit,canvas,false);
    } else {
      const el = e.target.closest('.dur-wedge,.dur-row');
      inspect(el ? model.all[el.dataset.id] : null,el,false);
    }
  });
  listen(stage,'pointerleave',() => { if (!pinned && !drag) clear(); });
  listen(list,'scroll',() => { if (focus && !pinned) clear(); });
  listen(canvas,'pointerdown', e => {
    if (!layout || direction || !e.isPrimary || e.button !== 0) return;
    const hit = sphere.hit(e.offsetX,e.offsetY);
    clear();
    drag = {id:e.pointerId, hit, x:e.clientX, y:e.clientY, stamp:e.timeStamp, moved:false};
    canvas.setPointerCapture(e.pointerId);
    vx = vy = 0;
    syncClock();
  });
  listen(canvas,'pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX-drag.x, dy = e.clientY-drag.y;
    if (!drag.moved && Math.hypot(dx,dy)<4) return;
    drag.moved = true;
    wait = 0;
    const k = 2.65 / Math.min(layout.width,layout.height);
    const dt = Math.max(8,e.timeStamp-drag.stamp);
    vx = clamp(k*dx/dt,-.004,.004);
    vy = clamp(-k*dy/dt,-.004,.004);
    yaw += dx*k;
    pitch = clamp(pitch-dy*k,-Math.PI/2,Math.PI/2);
    Object.assign(drag,{x:e.clientX,y:e.clientY,stamp:e.timeStamp});
    paint();
  });
  function release(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const {moved,hit,stamp} = drag;
    drag = null;
    if (e.timeStamp-stamp > 70 || reduced || paused) vx = vy = 0;
    if (!moved && hit && e.type === 'pointerup') inspect(hit,canvas,true);
    syncClock();
  }
  for (const event of ['pointerup','pointercancel','lostpointercapture']) listen(canvas,event,release);
  listen(reduceQuery,'change',changeMotion);
  listen(window,'mm:themechange',() => {
    if (!sphere) return;
    sphere.retheme();
    for (const d of model.all) sphere.paint(d);
    paint();
  });
  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  // Photos load and the clock may run while ≥5% is visible; the globe only starts
  // spinning once the §C gate has fired (≥35% in view for 120 ms).
  const gate = viewGate(root, inView => {
    if (inView) entered = true;
    syncClock();
  });
  const io = new IntersectionObserver(([entry]) => {
    active = entry.intersectionRatio >= .05;
    if (!active && !pinned) clear();
    loadPhotos();
    syncClock();
  }, {threshold:[0,.05,.28]});
  io.observe(root);
  listen(document,'visibilitychange',() => { loadPhotos(); syncClock(); });
  function destroy() {
    abort.abort();
    resize.disconnect();
    io.disconnect();
    gate.disconnect();
    cancelAnimationFrame(frame);
    root.remove();
  }
  localize();
  fetch(new URL('data/datasets-latest.json?v=20261221-sync',siteRoot),{signal:abort.signal}).then(r => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }).then(rows => {
    if (abort.signal.aborted) return;
    model = normalize(rows,siteRoot);
    sphere = makeSphere(canvas,model);
    for (const d of model.all) sphere.paint(d);
    pending = model.all.filter(d => d.photo);
    localize();
    measure();
    loadPhotos();
    document.fonts.ready.then(() => {
      if (abort.signal.aborted) return;
      for (const d of model.all) if (!d.image) sphere.paint(d);
      if (layout) rebuildChart();
      paint();
    });
  },() => {
    if (abort.signal.aborted) return;
    failed = true;
    localize();
  });
  return {setLang, play, pause, replay, destroy};
}
