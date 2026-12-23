/* Source figures remain intact; SVG viewBoxes crop them for legible body annotations. */
(() => {
  const root = document.getElementById('appendixBAtlas');
  if (!root) return;

  const systems = [
    {
      id: 'π₀.₅', image: 'pi05-figure5.png', width: 2029, height: 1219,
      view: '1490 60 500 1100', maskLeft: 50, source: 'https://arxiv.org/html/2504.16054#S4.F5', figure: 'Fig. 5',
      total: '18 / 19',
      note: {
        en: 'The paper shows two platforms. Table B.1 uses the 1-D lift configuration (18-D); a 2-D lift yields 19-D. Cameras are observations, not actions.',
        zh: '原论文展示两种平台。表 B.1 采用单自由度升降配置（18 维）；双自由度升降配置为 19 维。相机属于观测，不计入动作。',
      },
      parts: [
        { key: 'camera', x: 1560, y: 125, value: '4', label: { en: 'Cameras · observation only', zh: '相机 · 仅观测' } },
        { key: 'arms', x: 1790, y: 320, value: '6×2', label: { en: 'Arm joint targets', zh: '双臂关节目标' } },
        { key: 'hand', x: 1555, y: 380, value: '1×2', label: { en: 'Gripper targets', zh: '双夹爪目标' } },
        { key: 'torso', x: 1690, y: 740, value: '1 / 2', label: { en: 'Lift target · 1-D in Table B.1', zh: '升降目标 · 表 B.1 为 1 维' } },
        { key: 'base', x: 1670, y: 1010, value: '3', label: { en: 'Holonomic base velocity', zh: '全向底盘速度' } },
      ],
    },
    {
      id: 'Mobile ALOHA', image: 'mobile-aloha-figure1.png', width: 2040, height: 510,
      view: '175 90 760 400', source: 'https://arxiv.org/html/2401.02117#S2.F1', figure: 'Fig. 1', total: '16',
      note: {
        en: 'The 14 arm values include one gripper command per side. The mobile base adds linear and angular velocity (2-D). Cameras are observations.',
        zh: '双臂的 14 个量已包含每侧 1 个夹爪指令；底盘另有线速度与角速度 2 个量。相机属于观测。',
      },
      parts: [
        { key: 'camera', x: 312, y: 239, value: '3', label: { en: 'Cameras · observation only', zh: '相机 · 仅观测' } },
        { key: 'arms', x: 824, y: 225, value: '6×2', label: { en: 'Arm joint targets', zh: '双臂关节目标' } },
        { key: 'hand', x: 735, y: 217, value: '1×2', label: { en: 'Gripper targets', zh: '双夹爪目标' } },
        { key: 'base', x: 832, y: 432, value: '2', label: { en: 'Linear + angular base velocity', zh: '底盘线速度 + 角速度' } },
      ],
    },
    {
      id: 'RT-1', image: 'rt1-figure2.png', width: 951, height: 494,
      view: '35 255 265 230', source: 'https://arxiv.org/html/2212.06817#S4.F2', figure: 'Fig. 2', total: '11',
      note: {
        en: 'The arm command is a 6-D end-effector pose, not six joint targets. The discrete mode selects arm, base, or termination and has no body location.',
        zh: '机械臂的 6 个量是末端位姿，不是 6 个关节目标。离散模式选择控制手臂、控制底盘或结束任务，不对应身体部位。',
      },
      parts: [
        { key: 'arms', x: 119, y: 350, value: '6', label: { en: 'End-effector pose', zh: '末端执行器位姿' } },
        { key: 'hand', x: 89, y: 301, value: '1', label: { en: 'Gripper opening', zh: '夹爪开度' } },
        { key: 'base', x: 106, y: 434, value: '3', label: { en: 'Base x, y, yaw', zh: '底盘 x、y、偏航' } },
        { key: 'mode', value: '1', label: { en: 'Discrete control mode · off body', zh: '离散控制模式 · 不在本体上' } },
      ],
    },
    {
      id: 'BSP', image: 'bsp-figure3.png', width: 2042, height: 722,
      view: '190 52 180 220', source: 'https://arxiv.org/html/2611.22713#S3.F3', figure: 'Fig. 3', total: '43',
      note: {
        en: 'The real Unitree G1 experiment commands all 29 body joints and both 7-D Dex3-1 hands. The head camera supplies observation only.',
        zh: '真实 Unitree G1 实验控制 29 个身体关节和两只各 7 维的 Dex3-1 手；头部相机仅提供观测。',
      },
      parts: [
        { key: 'camera', x: 278, y: 82, value: '1', label: { en: 'Head camera · observation only', zh: '头部相机 · 仅观测' } },
        { key: 'arms', x: 285, y: 137, value: '7×2', label: { en: 'Arm joint commands', zh: '双臂关节指令' } },
        { key: 'hand', x: 223, y: 151, value: '7×2', label: { en: 'Dexterous hand joints', zh: '双灵巧手关节' } },
        { key: 'torso', x: 279, y: 170, value: '3', label: { en: 'Waist joints', zh: '腰部关节' } },
        { key: 'base', x: 283, y: 223, value: '6×2', label: { en: 'Leg joints', zh: '双腿关节' } },
      ],
    },
    {
      id: 'HAF-VLA', image: 'haf-vla-figure3.png', width: 2026, height: 1544,
      view: '1450 85 560 1340', source: 'https://arxiv.org/html/2610.26584#S4.F3', figure: 'Fig. 3', total: '26 / 32',
      note: {
        en: '26 effective action values are embedded in a 32-D model vector with six zero-padded slots. TG2 uses only one of the two head slots.',
        zh: '26 个有效动作量置于 32 维模型向量中，余下 6 维为零填充。TG2 仅使用两个头部槽位中的一个。',
      },
      parts: [
        { key: 'head', x: 1746, y: 192, value: '2', label: { en: 'Head slots · 1 used on TG2', zh: '头部槽位 · TG2 使用 1 个' } },
        { key: 'arms', x: 1887, y: 520, value: '7×2', label: { en: 'Arm joint targets', zh: '双臂关节目标' } },
        { key: 'hand', x: 1930, y: 780, value: '1×2', label: { en: 'Hand commands', zh: '双手指令' } },
        { key: 'torso', x: 1740, y: 730, value: '4', label: { en: 'Waist pose commands', zh: '腰部姿态指令' } },
        { key: 'base', x: 1735, y: 1140, value: '3', label: { en: 'Locomotion velocity', zh: '移动速度' } },
        { key: 'mode', value: '1', label: { en: 'Skill mode · off body', zh: '技能模式 · 不在本体上' } },
        { key: 'padding', value: '6', label: { en: 'Zero padding · excluded from 26', zh: '零填充 · 不计入 26 维' } },
      ],
    },
  ];

  const words = {
    en: { heading: 'Action spaces on the robot', intro: 'Five source figures mapped to the configurations in Table B.1. Select a system or a numbered part to inspect its control interface.', source: 'Original figure', total: 'Action dimensions', noPin: 'Vector field' },
    zh: { heading: '在机器人本体上看动作空间', intro: '将五篇原论文中的机器人图片与表 B.1 的配置对应。选择系统或编号部位，查看它的控制接口。', source: '原论文图片', total: '动作维数', noPin: '向量字段' },
  };
  let selected = 'π₀.₅';
  let active = 'arms';
  let lang = window.MM_I18N_GET?.().lang === 'zh' ? 'zh' : 'en';
  const escape = value => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);

  function render() {
    const s = systems.find(item => item.id === selected);
    const w = words[lang];
    const radius = Number(s.view.split(' ')[2]) / 48;
    root.innerHTML = `
      <div class="embodiment-atlas-head"><div><p class="embodiment-kicker">APPENDIX B · ROBOT MAPS</p><h3>${escape(w.heading)}</h3><p>${escape(w.intro)}</p></div><span class="embodiment-count">05 / 05</span></div>
      <div class="embodiment-tabs" role="group" aria-label="${escape(w.heading)}">${systems.map(item => `<button type="button" class="embodiment-tab${item.id === selected ? ' is-selected' : ''}" data-system="${escape(item.id)}" aria-pressed="${item.id === selected}">${escape(item.id)}</button>`).join('')}</div>
      <div class="embodiment-panel">
        <div class="embodiment-figure">
          <svg class="embodiment-svg" viewBox="${s.view}" role="img" aria-label="${escape(s.id)}: ${escape(s.parts.filter(part => part.x != null).map(part => `${part.label[lang]} ${part.value}`).join(', '))}">
            <image href="assets/appendix-b/${escape(s.image)}" x="0" y="0" width="${s.width}" height="${s.height}" />
            ${s.maskLeft ? `<rect x="${s.view.split(' ')[0]}" y="${s.view.split(' ')[1]}" width="${s.maskLeft}" height="${s.view.split(' ')[3]}" fill="#fff" />` : ''}
            ${s.parts.filter(part => part.x != null).map((part, i) => `<g class="embodiment-pin${part.key === active ? ' is-active' : ''}" data-part="${escape(part.key)}" transform="translate(${part.x} ${part.y})"><circle r="${radius.toFixed(2)}"/><text text-anchor="middle" dominant-baseline="central" font-size="${(radius * 1.15).toFixed(2)}">${i + 1}</text></g>`).join('')}
          </svg>
          <span class="embodiment-photo-credit">${escape(s.id)} · ${escape(s.figure)}</span>
        </div>
        <div class="embodiment-details">
          <div class="embodiment-total"><span>${escape(w.total)}</span><strong>${escape(s.total)}</strong></div>
          <div class="embodiment-parts">${s.parts.map((part, i) => `<button type="button" class="embodiment-part${part.key === active ? ' is-active' : ''}${part.x == null ? ' is-offbody' : ''}" data-part="${escape(part.key)}" aria-pressed="${part.key === active}"><span class="embodiment-part-number">${part.x == null ? '·' : s.parts.slice(0, i + 1).filter(p => p.x != null).length}</span><span class="embodiment-part-label">${escape(part.label[lang])}${part.x == null ? `<small>${escape(w.noPin)}</small>` : ''}</span><strong>${escape(part.value)}</strong></button>`).join('')}</div>
          <p class="embodiment-note">${escape(s.note[lang])}</p>
          <a class="embodiment-source" href="${escape(s.source)}" target="_blank" rel="noopener noreferrer">${escape(w.source)} · ${escape(s.figure)} ↗</a>
        </div>
      </div>`;
  }

  root.addEventListener('click', event => {
    const tab = event.target.closest('button[data-system]');
    if (tab) { selected = tab.dataset.system; active = 'arms'; render(); root.querySelector('.embodiment-tab.is-selected')?.focus(); return; }
    const part = event.target.closest('button[data-part]');
    if (part) { active = part.dataset.part; render(); root.querySelector(`button[data-part="${CSS.escape(active)}"]`)?.focus(); }
  });
  root.addEventListener('pointerover', event => {
    const part = event.target.closest('button[data-part]');
    if (part && matchMedia('(hover: hover)').matches) {
      root.querySelectorAll('.embodiment-pin').forEach(pin => pin.classList.toggle('is-hovered', pin.dataset.part === part.dataset.part));
    }
  });
  root.addEventListener('pointerout', () => root.querySelectorAll('.embodiment-pin.is-hovered').forEach(pin => pin.classList.remove('is-hovered')));
  document.addEventListener('click', event => {
    const link = event.target.closest('button[data-embodiment]');
    if (!link) return;
    selected = link.dataset.embodiment; active = 'arms'; render();
    root.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    root.querySelector('.embodiment-tab.is-selected')?.focus({ preventScroll: true });
  });
  window.addEventListener('mm:langchange', event => { lang = event.detail.lang === 'zh' ? 'zh' : 'en'; render(); });
  render();
})();
