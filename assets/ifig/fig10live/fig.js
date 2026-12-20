// Figure 10 · mobile_action_spaces_editable_2seg_v1.pdf
import { scene, ease } from './scene.js';

// Coordinates in the PDF's 322.64 × 448.10 pt robot image, local to its origin.
const rings = [[147,45,88], [210,126,57], [167,202,48], [146,289,90], [144,398,92]];
const parts = [
  ['Head', '头部'], ['Arms', '手臂'], ['Gripper / Hands', '夹爪 / 手部'],
  ['Torso', '躯干'], ['Base', '底盘 / 下肢']
];
const controls = [
  ['Mobile ALOHA', [['Arms',12],['Grippers',2],['Base',2]]],
  ['RT-1', [['Arm',6],['Gripper',1],['Base',3],['Mode',1]]],
  ['RDT-1B', [['Arms',40],['Grippers',20],['EEF',30],['Base',3],['Reserved',35]]],
  ['GR00T N1.7 (G1)', [['Arms',14],['Hands',14],['Waist',3],['Height',1],['Navigation',3]]]
];
const labels = {
  Arms: ['双臂','planning'], Arm: ['手臂','planning'], Grippers: ['双夹爪','acting'],
  Gripper: ['夹爪','acting'], Base: ['底盘','controlling'], Mode: ['模式','faint'],
  EEF: ['末端 EEF','accent'], Reserved: ['预留','faint'], Hands: ['双手','acting'],
  Waist: ['腰部','accent'], Height: ['高度','highlight'], Navigation: ['导航','controlling']
};
// The miniatures depict representative configurations only. Pulse the paper's
// own target markers, without inventing spatial coordinates for other counts.
const cards = [
  ['End effectors only','仅末端执行器',[1,2],[[86,15]]],
  ['Whole body (wheeled)','全身（轮式）',[2,3,6],[[25,62],[69,62],[91,14]]],
  ['Whole body (bipedal)','全身（双足）',[1,2,3,4,5,6,7,14],[[51,47],[18,55],[84,55],[30,87],[72,87]]],
  ['Human skeleton','人体骨架',[22,24,52,55],[[53,11],[53,51],[13,52],[92,52],[37,93],[67,93]]]
];

function primitives(t) {
  // [label, optional detail, value]. Retain D (dimension) vs DoF verbatim.
  return [
    [
      [[t('Head joints','头部关节'),t('Yaw + pitch (+ roll)','偏航 + 俯仰（+ 滚转）'),'2 / 3 DoF']],
      [[t('Head pose','头部姿态'),'R / (p, R)','3 / 6 DoF'],[t('Gaze point','注视点'),t('Direction','视线方向'),'2 DoF']]
    ], [
      [[t('Arm joints','机械臂关节'),t('Position / velocity','位置 / 速度'),'6 / 7 DoF']],
      [[t('End effector (TCP / flange)','末端执行器（TCP / 法兰）'),t('Pose','位姿'),'6D / 7D / 9D'],[t('Velocity','速度'),'','6D']]
    ], [
      [[t('Gripper','夹爪'),t('Width / state','开合宽度 / 状态'),'1 DoF'],[t('Finger joints','手指关节'),'','6–22 DoF']],
      [[t('Hand keypoints','手部关键点'),t('5 fingertips / 21 points','5 指尖 / 21 关键点'),'15D / 63D']]
    ], [
      [[t('Torso lift','升降躯干'),'','1 DoF'],[t('Waist joints','腰部关节'),'','1 / 3 DoF'],[t('3-fold torso','三折躯干'),'','3 / 4 DoF']],
      [[t('Torso pose','躯干位姿'),'R / (z, R) / (p, R)','3 / 4 / 6 DoF']]
    ], [
      [[t('Quadruped','四足'),'',t('4 legs × 3 DoF','4 腿 × 3 DoF')],[t('Biped','双足'),'',t('2 legs × 6 DoF','2 腿 × 6 DoF')],[t('Wheel','轮式'),'',t('wheel × 1 DoF','每轮 × 1 DoF')]],
      [[t('Differential','差速底盘'),'(v<sub>x</sub>, ω<sub>z</sub>)','2D'],
       [t('Omnidirectional','全向底盘'),'(v<sub>x</sub>, v<sub>y</sub>, ω<sub>z</sub>)','3D'],
       [t('Legged','足式运动'),'(v<sub>x</sub>, v<sub>y</sub>, ω<sub>z</sub>) [+z]','3D / 4D']]
    ]
  ];
}

export function mount(container, opts = {}) {
  const root = document.createElement('section');
  root.className = 'ifig-fig10live';
  container.append(root);
  const find = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  let zh = opts.lang === 'zh', active = 0, norm = false;
  const t = (en, cn) => zh ? cn : en;
  const asset = file => new URL(file, import.meta.url).href;
  const selected = [0,0,0,0];
  const columns = () => [t('Joint Space','关节空间'), t('Task Space','任务空间')];
  const total = segments => segments.reduce((n,[,v]) => n+v,0);
  const largest = Math.max(...controls.map(([,segments]) => total(segments)));

  function row(cells,i) {
    return `<button type="button" class="ac-row" data-part="${i}">
      <span class="ac-part">${t(...parts[i])}</span>
      ${cells.map((metrics,j)=>`<span class="ac-cell ac-col${j} ac-m${metrics.length}">
        <span class="ac-key">${columns()[j]}</span>
        ${metrics.map(([label,sub,value])=>`<span class="ac-entry">
          <span><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</span>
          <strong aria-label="${value}">${value}</strong></span>`).join('')}
      </span>`).join('')}
    </button>`;
  }

  function stack([name,segments],i) {
    const dimension = total(segments);
    const describe = ([label,value]) => `${t(label,labels[label][0])} ${value}D`;
    return `${i%2 === 0 ? `<div class="ac-group">${i===0 ? t('Single-embodiment','单一本体') : t('Cross-embodiment','跨本体')}</div>` : ''}
      <div class="ac-system">
        <div class="ac-name"><b>${name}</b><strong>${dimension}D</strong></div>
        <div class="ac-track"><div class="ac-stack" data-total="${dimension}">
          ${segments.map(s=>`<span style="--tone:var(--${labels[s[0]][1]});flex:${s[1]}" title="${describe(s)}" aria-hidden="true"></span>`).join('')}
        </div></div>
        <div class="ac-detail">${segments.map(s=>`<span style="--tone:var(--${labels[s[0]][1]})">${describe(s)}</span>`).join('')}</div>
      </div>`;
  }

  function target([en,cn,counts,marks],i) {
    return `<div class="ac-card" role="group" aria-label="${t(en,cn)}">
      <span class="ac-mini"><img src="${asset('targets-'+i+'.webp')}" alt="">
        ${marks.map(([x,y])=>`<i style="left:${x}%;top:${y}%"></i>`).join('')}
      </span>
      <div class="ac-pick"><b>${t(en,cn)}</b>
        <span class="ac-unit"></span>
        <div class="ac-counts">${counts.map((n,j)=>`<button type="button" data-card="${i}" data-count="${j}" aria-label="${n} ${i===3 ? t('joints','个关节') : t(n===1?'target':'targets','个目标')}">${n}</button>`).join('')}</div>
      </div>
    </div>`;
  }

  function render() {
    root.lang = zh ? 'zh-CN' : 'en';
    root.setAttribute('aria-label',t('Body-Part Action Primitives and Whole-Body Control Interfaces','身体部位动作原语与全身控制接口'));
    root.innerHTML = `<div class="ifig-bar">
      <div class="ifig-group ac-tabs">${parts.map((p,i)=>`<button type="button" class="ifig-chip is-accent" data-part="${i}">${i===2 ? t('Gripper/Hands','夹爪/手部') : i===4 ? t('Base','底盘') : t(...p)}</button>`).join('')}</div>
      <div class="ifig-group ac-motion">
        <button type="button" class="ifig-btn" data-action="toggle"></button>
        <button type="button" class="ifig-btn" data-action="replay">↻ ${t('Replay','重播')}</button>
      </div>
    </div>
    <div class="ac-heading"><span>(a)</span> ${t('Body-Part Action Primitives','身体部位动作原语')}<small>DoF · ${t('Degrees of freedom','自由度')}</small></div>
    <div class="ac-body">
      <div class="ac-portrait">
        <div class="ac-robot"><img src="${asset('robot.webp')}" alt=""><span class="ac-ring"></span>
        ${rings.map(([x,y],i)=>`<button type="button" data-part="${i}" aria-label="${t(...parts[i])}" style="left:${100*x/322.64}%;top:${100*y/448.10}%"></button>`).join('')}</div>
        <div class="ac-readout"></div>
      </div>
      <div class="ac-table">
        <div class="ac-head"><span>${t('Body part','身体部位')}</span>${columns().map((c,i)=>`<span class="ac-col${i}">${c}</span>`).join('')}</div>
        ${primitives(t).map(row).join('')}
      </div>
    </div>
    <div class="ac-heading"><span>(b)</span> ${t('Whole-Body Control Interfaces','全身控制接口')}<small>D · ${t('Scalars per step','每步标量数')}</small></div>
    <div class="ac-controls">
      <div class="ac-direct">
        <div class="ac-label">${t('Direct body-part control','直接身体部位控制')}
          <div class="ifig-seg"><button type="button" class="ifig-seg-btn" data-scale="0">${t('vs. 128D','按 128D 比例')}</button>
            <button type="button" class="ifig-seg-btn" data-scale="1">${t('100% normalized','100% 占比')}</button></div>
        </div>
        ${controls.map(stack).join('')}
      </div>
      <div class="ac-targets"><div class="ac-label">${t('Motion Targets → Whole-Body Controller','运动目标 → 全身控制器')}</div>
        <div class="ac-grid">${cards.map(target).join('')}</div>
      </div>
    </div>`;
    // The production caption owns Inspect. Provide a native dialog only
    // when mounted without that caption, as in the standalone preview.
    if (opts.imageSrc && !root.closest('figure')?.querySelector('.fig-inspect-btn')) {
      const inspect = t('Inspect','查看原图');
      root.insertAdjacentHTML('beforeend',`<button type="button" class="ifig-btn ac-inspect" data-action="inspect">${inspect} ↗</button>
        <dialog aria-label="${inspect}"><form method="dialog"><button class="ifig-btn">${t('Close','关闭')}</button></form>
        <img alt="${inspect}"></dialog>`);
    }
    highlight(active, false);
    grow(false);
    selected.forEach((n,i) => pick(i,n,false));
    motion.sync();
  }

  function highlight(index, animate = true) {
    const from = rings[active], to = rings[index];
    active = index;
    all('[data-part]').forEach(el => el.setAttribute('aria-pressed', +el.dataset.part===active));
    const row = find('.ac-row[data-part="'+index+'"]');
    const ring = find('.ac-ring');
    const summary = ['2 / 3 DoF','6 / 7 DoF','1 / 6–22 DoF','1 / 3 / 4 DoF','2D / 3D / 4D'];
    find('.ac-readout').innerHTML = `<span>${t(...parts[index])}</span><span>${summary[index]}</span>`;
    const task = row.querySelector('.ac-col1');
    const numbers = [...row.querySelectorAll('strong')].map(el => [el,el.getAttribute('aria-label')]);
    function draw(p) {
      const amount = p*p*(3-2*p);
      const [x,y,w] = to.map((v,k)=>from[k] + (v-from[k])*amount);
      ring.style.cssText = `left:${x/322.64*100}%;top:${y/448.1*100}%;width:${w/322.64*100}%;--halo:${4 + 5*Math.sin(p*Math.PI)}px`;
      task.style.transform = p===1 ? '' : `translateX(${(1-amount)*-7}px)`;
      task.style.opacity = .55 + amount*.45;
      for (const [el,label] of numbers) {
        const value = label.replace(/\d+(?=D|\s*(?:DoF|\/|–))/g, n => Math.max(1,Math.round(+n*ease(p))));
        if (value !== el.textContent) el.textContent = value;
      }
    }
    if (animate) motion.tween(540,draw);
    else draw(1);
  }

  function grow(animate, fromScale = null) {
    all('[data-scale]').forEach(el => el.setAttribute('aria-pressed',Boolean(+el.dataset.scale)===norm));
    all('.ac-stack').forEach((bar,i) => {
      const proportion = +bar.dataset.total / largest;
      const from = fromScale===null ? 0 : fromScale ? 1 : proportion;
      const to = norm ? 1 : proportion;
      const draw = p => bar.style.width = (100 * (from + (to-from)*ease(p)))+'%';
      if (animate) motion.tween(650, draw, i*90);
      else draw(1);
    });
  }

  function pick(i,j,animate = true) {
    selected[i] = j;
    const card = all('.ac-card')[i];
    card.querySelectorAll('button').forEach((button,k) => button.setAttribute('aria-pressed', k===j));
    card.querySelector('.ac-unit').textContent = card.querySelector('[aria-pressed=true]').getAttribute('aria-label');
    const dots = card.querySelector('.ac-mini');
    if (animate) motion.tween(540, p => dots.style.setProperty('--pulse', Math.sin(p*Math.PI)));
  }

  function transport(playing,reduced) {
    find('.ac-motion').hidden = reduced;
    const button = find('[data-action="toggle"]');
    button.setAttribute('aria-pressed',playing);
    button.textContent = playing ? t('Ⅱ Pause','Ⅱ 暂停') : t('▷ Play','▷ 播放');
  }
  const motion = scene(root,opts,{
    period:2600, transport,
    start() {
      highlight(0);
      grow(true);
      cards.forEach((_,i) => pick(i,0));
    },
    advance() {
      highlight((active+1)%parts.length);
      cards.forEach((card,i)=>pick(i,(selected[i]+1)%card[2].length));
    }
  });

  function focusPart(el) {
    if (!motion.playing && active===+el.dataset.part) return;
    motion.take();
    if (active!==+el.dataset.part) highlight(+el.dataset.part);
  }
  root.addEventListener('pointermove',event=>{
    if (event.pointerType!=='mouse' || !hover.matches) return;
    const part = event.target.closest('[data-part]');
    if (part) focusPart(part);
  });
  root.addEventListener('focusin',event=>{
    if (event.target.matches('[data-part]:focus-visible')) focusPart(event.target);
  });
  root.addEventListener('click',event=>{
    const el = event.target.closest('button');
    if (!el) return;
    const data = el.dataset;
    if (data.action==='toggle') return motion.playing ? motion.pause() : motion.play();
    if (data.action==='replay') return motion.replay();
    if ('part' in data) return focusPart(el);
    motion.take();
    if (data.action==='inspect') {
      find('dialog img').src = new URL(opts.imageSrc,opts.siteRoot || document.baseURI).href;
      find('dialog').showModal();
    } else if ('scale' in data) {
      const old = norm;
      norm = Boolean(+data.scale);
      if (old!==norm) grow(true,old);
    } else if ('card' in data) pick(+data.card,+data.count);
  });

  render();
  return {
    setLang(lang) {
      if (zh === (lang==='zh')) return;
      const running = motion.playing;
      motion.take();
      zh = lang==='zh';
      render();
      if (running) motion.play();
    },
    play: motion.play, pause: motion.pause, replay: motion.replay,
    destroy() { motion.destroy(); root.remove(); }
  };
}
