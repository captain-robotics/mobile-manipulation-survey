// Figure 13 · tab:benchmark-results. The ranking and display precision
// come from the appendix. A missing group has no numeric coordinate.
import { scene, ease } from '../fig10live/scene.js';

const groups = ['Agent-based','Non-agent-based'];
const family = {
  Agent: ['plum','智能体'], VLA: ['planning','VLA'], WAM: ['src-human','WAM'],
  'Other learned policy': ['highlight','其他学习策略'], 'Hybrid system': ['controlling','混合系统']
};
const namesZh = {
  a: ['长程规划','100 项任务，每项任务 20 个隐藏实例','完整任务成功率'],
  b: ['主动感知','30 项复合场景 × 3 回合，无鸟瞰图','任务成功率（代理指标）'],
  c: ['记忆','9 项任务 × 50 个保留随机种子','平均任务成功率'],
  d: ['精细操作','S01–S04，每项任务 20 回合，无触觉反馈','平均任务成功率'],
  e: ['全身协同','任务 71–85，每项任务 20 组配置','平均任务成功率'],
  f: ['人机交互','10 位仿真伙伴，3 组训练种子','团队成功率'],
  g: ['泛化','9 个参评系统，26 项任务（19 项移动，7 项桌面）× 5 回合','Mix 成功率']
};
const interfaceZh = {
  'Robot action vectors or action chunks':'机器人动作向量或动作块',
  'Discrete skills':'离散技能',
  '13-D actions at 20 Hz':'20 Hz 的 13 维动作',
  'SONIC and Wuji hand actions':'SONIC 与 Wuji 灵巧手动作',
  'SONIC tokens and hand-closure commands':'SONIC 词元与手部闭合指令',
  'Oracle skills':'理想技能', 'Policy actions':'策略动作',
  'EEF and base waypoints':'末端与底盘路径点'
};
function safe(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function leading(rows, group) {
  return rows.filter(r => r.group===group).reduce((best,r)=> !best || r.sr>best.sr ? r : best, null);
}
const pct = r => r.srText+'%';
const bestFor = b => groups.map(group=>leading(b.rows,group));
const tone = r => 'var(--'+family[r.family][0]+')';

// Seven spokes. Keep gaps in the curves wherever either neighbour has
// no reported result. Close ranking dots fan out tangentially to the axis.
function radar(bands, label, title) {
  const count = bands.length;
  function point(i, score, offset=0) {
    const angle = i * 2*Math.PI/count;
    const r = score * 1.54;
    return [210+r*Math.sin(angle)+offset*Math.cos(angle),210-r*Math.cos(angle)+offset*Math.sin(angle)];
  }
  const line = (a,b,cls) => `<line class="${cls}" x1="${a[0]}" x2="${b[0]}" y1="${a[1]}" y2="${b[1]}"/>`;
  const axis = bands.map((b,i)=>line([210,210],point(i,100),'bm-spoke')).join('');
  const grid = [25,50,75,100].map(n=>`<polygon points="${bands.map((b,i)=>point(i,n).join(',')).join(' ')}"/>
    <text class="bm-scale" text-anchor="end" x="205" y="${209-n*1.54}">${n}</text>`).join('');
  const paths = groups.map((group,k)=>bands.map((b,i)=>{
    const j = (i+1)%count;
    const a = leading(b.rows,group), c = leading(bands[j].rows,group);
    return a && c ? line(point(i,a.sr),point(j,c.sr),'bm-path bm-g'+k) : '';
  }).join('')).join('');
  const marks = bands.map((b,i)=>{
    const shifts = [];
    const dots = b.rows.map((row,n)=>{
      const offset = [0,-9,9,-18,18].find(x=>!shifts.some((y,j)=>Math.abs(x-y)<9 && Math.abs(row.sr-b.rows[j].sr)<6));
      shifts.push(offset);
      const [x,y] = point(i,row.sr,offset);
      return `<circle cx="${x}" cy="${y}" r="4" style="stroke:var(--card)" stroke-width="1" fill="${tone(row)}"><title>#${row.rank} ${safe(row.method)} · ${pct(row)}</title></circle>`;
    }).join('');
    const [x,y] = point(i,121);
    return `<g data-band="${i}" role="button" tabindex="0" aria-label="${safe(label(b))}">
      ${line([210,210],point(i,100),'bm-hit')}${dots}
      <circle class="bm-letter" cx="${x}" cy="${y}" r="18"/>
      <text x="${x}" y="${y+5}" text-anchor="middle">${b.id}</text></g>`;
  }).join('');
  return `<svg viewBox="0 0 420 420" role="group" aria-label="${title}">${grid}${axis}${paths}${marks}</svg>`;
}

export function mount(container, opts={}) {
  const root = document.createElement('section');
  root.className = 'ifig-fig13bars';
  container.append(root);
  let zh = opts.lang==='zh', selected = 0, mode='matrix', expanded=false;
  let data, motion, destroyed=false, error=false, autoplay=opts.autoplay!==false;
  const abort = new AbortController();
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const t = (en,cn) => zh ? cn : en;
  const label = b => t(b.capability,namesZh[b.id][0]);
  const missing = () => t('Not reported','未报告');
  const groupLabel = i => t(groups[i], i ? '非智能体方法' : '智能体方法');
  const groupShort = i => t(i ? 'Non-agent' : 'Agent',i ? '非智能体' : '智能体');
  const find = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];

  function comparison(b,i) {
    const tracks = bestFor(b).map((row,j)=>{
      const text = row ? pct(row) : 'N/R';
      const entries = b.rows.filter(r=>r.group===groups[j]);
      const rankDots = entries.map(r=>{
        // Offset very close scores vertically, keeping exact horizontal SR.
        const near = entries.filter(other=>Math.abs(other.sr-r.sr)<2.5);
        const shift = (near.indexOf(r)-(near.length-1)/2)*5;
        return `<i class="bm-dot" style="left:${r.sr}%;margin-top:${shift}px" title="#${r.rank} ${safe(r.method)} · ${pct(r)}"></i>`;
      }).join('');
      return `<span class="bm-trackrow bm-g${j}">
        <span>${groupShort(j)}</span>
        ${row ? `<span class="bm-track"><span class="bm-fill" style="width:${row.sr}%"></span>${rankDots}</span>`
          : `<span class="bm-track bm-nr" title="${missing()}"></span>`}
        <strong>${text}</strong></span>`;
    }).join('');
    const desc = bestFor(b).map((r,j)=>groupLabel(j)+' '+(r?pct(r):missing())).join(', ');
    return `<button type="button" data-band="${i}" class="bm-card" aria-label="${safe(label(b))}, ${desc}">
      <span class="bm-topic"><b><span>${b.id}</span> ${safe(label(b))}</b><small>${safe(b.benchmark)}</small></span>${tracks}
    </button>`;
  }

  function ranked(row) {
    const url = new URL(row.scoreUrl);
    if (url.protocol!=='https:') throw Error('Invalid benchmark source');
    const name = safe(row.method);
    const iface = t(row.controlInterface,interfaceZh[row.controlInterface] || row.controlInterface);
    const source = t('Score source','成绩来源');
    const badge = t(row.family,family[row.family][1]);
    return `<li class="bm-result" style="--tone:${tone(row)}">
      <div class="bm-method"><span class="bm-rank">#${row.rank}</span>
        <a target="_blank" rel="noopener noreferrer" title="${source}" href="${safe(url.href)}" aria-label="${name} · ${source}">${name} <span aria-hidden="true">↗</span></a>
        <strong>${pct(row)}</strong></div>
      <div class="bm-track"><span class="bm-fill" style="width:${row.sr}%"></span></div>
      <div class="bm-meta"><span class="bm-family">${badge}</span><span>${groupLabel(groups.indexOf(row.group))}</span>
        <span class="bm-interface">${safe(iface)}</span></div>
    </li>`;
  }

  function transport(playing,reduced) {
    find('.bm-motion').hidden = reduced;
    const button = find('[data-action=toggle]');
    button.textContent = playing ? t('Ⅱ Pause','Ⅱ 暂停') : t('▷ Play','▷ 播放');
    button.setAttribute('aria-pressed',playing);
    // Exposed for the R9 in-view check (the §C gate itself lives in fig10live/scene.js).
    const host = root.closest('figure') || root;
    const box = host.getBoundingClientRect(), onScreen = box.bottom > 56 && box.top < innerHeight;
    host.dataset.motion = reduced ? 'static' : motion?.waiting !== false ? 'idle' : playing && onScreen ? 'run' : 'pause';
    host.dataset.motionT = selected;
  }

  function grow(track,row,duration,delay) {
    const fill = track.querySelector('.bm-fill');
    const value = track.querySelector('strong');
    const dots = track.querySelectorAll('.bm-dot');
    const digits = row.srText.toString().split('.')[1]?.length || 0;
    motion.tween(duration,p=>{
      const k = ease(p);
      fill.style.transform = 'scaleX('+k+')';
      const number = p===1 ? pct(row) : (row.sr*k).toFixed(digits)+'%';
      if (number!==value.textContent) value.textContent = number;
      dots.forEach(dot=>dot.style.opacity = k*row.sr>=parseFloat(dot.style.left) ? 1 : 0);
    },delay);
  }

  function showBand(index,animate=true,delay=0) {
    selected=index;
    const b = data.bands[index];
    all('[data-band]').forEach(el=>el.setAttribute('aria-pressed', +el.dataset.band===index));
    const panel = find('.bm-detail');
    const [name,protocol,metric] = zh ? namesZh[b.id] : [b.capability,b.protocol,b.metric];
    panel.innerHTML = `<div class="bm-summary">
      <div class="bm-kicker">${t('Top 5','前五名')} · ${index+1} / ${data.bands.length} <span>${safe(metric)}</span></div>
      <div class="bm-title">${safe(name)}</div><div class="bm-scope"><b>${safe(b.benchmark)}</b> · ${safe(protocol)}</div>
    </div>
    <ol>${b.rows.map(ranked).join('')}</ol>
    <div class="bm-axis" aria-hidden="true">${[0,25,50,75,100].map(n=>`<span>${n}%</span>`).join('')}</div>`;
    if (animate) all('.bm-result').forEach((item,i)=>grow(item,b.rows[i],520,delay+65*i));
  }

  function start() {
    all('.bm-card').forEach((el,i)=>{
      const best = bestFor(data.bands[i]);
      el.querySelectorAll('.bm-trackrow').forEach((track,j)=>{
        if (best[j]) grow(track,best[j],700,90*i+40*j);
      });
    });
    showBand(0,true,mode==='matrix' ? 1100 : 0);
  }

  function layout() {
    root.dataset.mode = mode;
    root.dataset.expanded = String(expanded);
    all('[data-mode-btn]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.modeBtn===mode));
    find('.bm-expand').setAttribute('aria-expanded',expanded);
    find('.bm-expand').textContent = t('Compare all 7 capabilities','对比全部七项能力') + (expanded?' ▴':' ▾');
    const radarPanel = find('.bm-radar');
    radarPanel.hidden = mode!=='radar';
    if (mode==='radar' && !radarPanel.hasChildNodes()) {
      radarPanel.innerHTML = radar(data.bands,label,t('Success rate (%)','成功率（%）')) +
        `<div class="bm-families">${Object.entries(family).map(([name,[color,cn]])=>`<span style="--tone:var(--${color})">${t(name,cn)}</span>`).join('')}</div>` +
        `<div class="bm-key">${data.bands.map((b,i)=>`<button type="button" data-band="${i}"><b>${b.id}</b> ${safe(label(b))}
          ${bestFor(b).map((r,j)=>`<strong class="bm-g${j}">${r?pct(r):'N/R'}</strong>`).join('')}</button>`).join('')}</div>`;
      all('.bm-radar [data-band]').forEach(el=>el.setAttribute('aria-pressed', +el.dataset.band===selected));
    }
  }

  function render() {
    root.lang = zh ? 'zh-CN' : 'en';
    root.setAttribute('aria-label',t('Task success rates across seven simulated capabilities','七项仿真能力的任务成功率'));
    if (!data) {
      root.textContent = error ? t('Benchmark results unavailable.','无法加载基准结果。') : t('Loading benchmarks…','正在加载基准结果…');
      return;
    }
    const count = data.bands.reduce((sum,b)=>sum+b.rows.length,0);
    root.innerHTML = `<div class="ifig-bar">
      <div class="ifig-seg">
        <button type="button" class="ifig-seg-btn" data-mode-btn="matrix">${t('Bar matrix','条形矩阵')}</button>
        <button type="button" class="ifig-seg-btn" data-mode-btn="radar">${t('Radar','雷达图')}</button>
      </div>
      <div class="ifig-legend">
        <span class="bm-g0">${t('Best Agent','最佳智能体')}</span><span class="bm-g1">${t('Best Non-agent','最佳非智能体')}</span>
        <span><i class="bm-nr"></i> N/R · ${missing()}</span>
      </div>
      <div class="ifig-group bm-motion">
        <span class="bm-total">${t(count+' results','共 '+count+' 项结果')}</span>
        <button type="button" class="ifig-btn" data-action="toggle"></button>
        <button type="button" class="ifig-btn" data-action="replay">↻ ${t('Replay','重播')}</button>
      </div>
    </div>
    <div class="bm-body">
      <div class="bm-switch">${data.bands.map((b,i)=>`<button type="button" class="ifig-chip is-accent" data-band="${i}" title="${safe(label(b))}" aria-label="${safe(label(b))}">${b.id}</button>`).join('')}</div>
      <button type="button" class="bm-expand ifig-btn"></button>
      <div class="bm-matrix">${data.bands.map(comparison).join('')}</div>
      <div class="bm-radar"></div>
      <div class="bm-detail"></div>
    </div>
    <div class="bm-foot">
      <span>${t('Ranks are comparable only within each setting.','排名仅在同一设置内可比。')}</span>
      <span>${t(safe(data.note),'排行榜结果反映了 2026 年 12 月 17 日的排名。')}</span>
    </div>`;
    find('.bm-matrix').setAttribute('aria-label',t(count+' results','共 '+count+' 项结果'));
    layout();
    showBand(selected,false);
    motion.sync();
  }

  function choose(el) {
    const index = +el.dataset.band;
    if (!motion.playing && selected===index) return;
    motion.take();
    if (selected!==index) showBand(index);
  }
  root.addEventListener('click',event=>{
    const el = event.target.closest('button,[data-band],a');
    if (!el) return;
    const d = el.dataset;
    if (d.action==='toggle') return motion.playing ? motion.pause() : motion.play();
    if (d.action==='replay') return motion.replay();
    if ('band' in d) return choose(el);
    motion.take();
    if ('modeBtn' in d) mode = d.modeBtn;
    if (el.matches('.bm-expand')) expanded=!expanded;
    layout();
  });
  root.addEventListener('keydown',event=>{
    const axis = event.target.closest('g[data-band]');
    if (axis && (event.key==='Enter' || event.key===' ')) {
      event.preventDefault();
      choose(axis);
    }
  });
  root.addEventListener('pointermove',event=>{
    if (event.pointerType!=='mouse'||!fine.matches) return;
    const el = event.target.closest('[data-band],.bm-detail');
    if (!el) return;
    if (el.matches('.bm-detail')) {
      if (motion.playing) motion.take();
    }
    else choose(el);
  });
  root.addEventListener('focusin',event=>{
    if (!event.target.matches(':focus-visible')) return;
    if (event.target.matches('[data-band]')) choose(event.target);
    if (event.target.closest('.bm-detail')) motion.take();
  });

  // Mount is synchronous for app.js. Return transport immediately, including
  // while the same-origin JSON request is pending.
  render();
  const url = opts.dataUrl ? new URL(opts.dataUrl,opts.siteRoot || document.baseURI) : new URL('benchmark-topn.json?v=20261221-sync',import.meta.url);
  const ready = fetch(url,{signal:abort.signal}).then(response=>{
    if (!response.ok) throw Error('Missing benchmark data');
    return response.json();
  }).then(result=>{
    if (destroyed) return;
    data = result;
    motion = scene(root,{...opts,autoplay},{
      period:4000, start, transport, advance:()=>showBand((selected+1)%data.bands.length)
    });
    render();
  }).catch(err=>{
    if (destroyed) return;
    motion?.destroy();
    motion = data = null;
    error=true;
    console.warn('[fig13bars]',err);
    render();
  });

  return {
    ready,
    setLang(lang) {
      if (zh===(lang==='zh')) return;
      const running = motion?.playing;
      motion?.take();
      zh = lang==='zh';
      render();
      if (running) motion.play();
    },
    play() { autoplay=true; motion?.play(); },
    pause() { autoplay=false; motion?.pause(); },
    replay() { autoplay=true; motion?.replay(); },
    destroy() { destroyed=true; abort.abort(); motion?.destroy(); root.remove(); }
  };
}
