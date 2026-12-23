// Fig. 9 · Sec4-data.tex §4.2 and data-processing-revised.pdf
// Localized copy embedded from pi-round3/text/fig9-copy.json.
const copy = {
  "header": {
    "sources": {"en": "Data Sources", "zh": "数据来源"},
    "robot": {"en": "Robot data", "zh": "机器人数据"},
    "human": {"en": "Human data", "zh": "人类数据"},
    "teleop": {"en": "Robot Teleoperation", "zh": "机器人遥操作"},
    "sim": {"en": "Simulation", "zh": "仿真"},
    "sensorized": {"en": "Sensorized Human Demonstrations", "zh": "传感器示教"},
    "video": {"en": "Human Videos", "zh": "人类视频"}
  },
  "episode": {
    "task": {"en": "“Pick up the cup”", "zh": "“拿起杯子”"},
    "premise": {"en": "Here the cup is initially out of reach.", "zh": "图中杯子起初位于可达范围之外。"}
  },
  "bypass": {
    "label": {"en": "semantic-only human videos", "zh": "仅用于语义的人类视频"},
    "cap": {"en": "Videos used only for semantics skip (2)–(5).", "zh": "仅用于语义的视频跳过（2）–（5）。"}
  },
  "stages": [
    {
      "num": 1,
      "id": "screening",
      "title": {"en": "Visual & Schema Screening", "zh": "视觉与格式筛选"},
      "short": {"en": "Screening", "zh": "筛选"},
      "scope": {"en": "All sources", "zh": "全部来源"},
      "cap": {"en": "Screening checks images, fields, units, and frames.", "zh": "筛选：检查图像、字段、单位与坐标系。"},
      "paper": {"en": "Identifying when mobility and manipulation overlap requires distinguishing commands from measured motion and checking for gaps in the recording. … A dropped frame or a frozen view near that instant can make the order of events ambiguous.", "zh": "要判断移动和操作在什么时候重叠，得把控制指令与实测运动分开看，还要检查记录是否完整。……如果恰好在移动和操作重叠时丢帧或画面卡住，就很难判断事件的先后顺序。"},
      "labels": {
        "clean": ["Clean", "清晰"],
        "blur": ["Blur", "模糊"],
        "missing": ["Missing", "缺失"],
        "corrupted": ["Corrupted", "损坏"],
        "frozen": ["Frozen", "冻结"]
      }
    },
    {
      "num": 2,
      "id": "alignment",
      "title": {"en": "Temporal Alignment", "zh": "时序对齐"},
      "short": {"en": "Alignment", "zh": "对齐"},
      "scope": {"en": "All motion data", "zh": "全部运动数据"},
      "cap": {"en": "Alignment synchronizes streams while preserving response delays.", "zh": "对齐：同步各数据流，同时保留响应延迟。"},
      "paper": {"en": "The apparent lag between a command and the resulting motion can include both a clock offset and an actuator response delay. Correcting the offset should preserve the physical delay. … Once the streams share a clock, continuous states can be interpolated at image timestamps, with discrete events such as gripper closure retained at their recorded times.", "zh": "记录中，发出指令与机器人开始移动之间的时间差，可能既包含设备间的时钟偏差，也包含执行器实际的响应延迟。校正时只消除时钟偏差。……统一时钟后，可以用插值估计拍下每帧图像时的关节角度等连续量。夹爪闭合这样的离散事件，仍按换算后的发生时刻标注，不移到最近一帧。"},
      "labels": {
        "command": ["Command", "指令"],
        "state": ["State", "状态"],
        "raw": ["Raw state", "原始状态"],
        "offset": ["clock offset", "时钟偏移"],
        "delay": ["physical delay", "物理延迟"],
        "corrected": ["clock offset corrected", "时钟偏移已校正"],
        "preserved": ["preserved", "保留"],
        "before": ["Before: own clocks", "对齐前：各自时钟"],
        "after": ["After: shared clock", "对齐后：共享时钟"],
        "align": ["align", "对齐"],
        "interpolate": ["interpolate", "插值"],
        "camera": ["Camera", "相机"],
        "base": ["Base", "底盘"],
        "arm": ["Arm", "机械臂"],
        "gripper": ["Gripper", "夹爪"]
      }
    },
    {
      "num": 3,
      "id": "reconstruction",
      "title": {"en": "Kinematic & 3D Reconstruction", "zh": "运动学与三维重建"},
      "short": {"en": "Reconstruction", "zh": "重建"},
      "scope": {"en": "By source", "zh": "按来源"},
      "cap": {"en": "Reconstruction recovers motion from joint states, registered sensors, or images.", "zh": "重建：从关节状态、已配准传感器或图像中恢复运动。"},
      "paper": {"en": "For robot demonstrations, odometry supplies the base motion and forward kinematics gives the end-effector pose relative to the base. These signals show when the arm retracts to offset base motion while the gripper stays nearly still in the room. Egocentric video alone leaves this decomposition ambiguous.", "zh": "在机器人示教中，里程计提供底盘运动，正运动学给出末端执行器相对底盘的位姿。这些信号能显示：夹爪在房间中几乎不动时，手臂何时通过回缩来抵消底盘运动；而仅凭第一人称视频，这种分解仍存在歧义。"},
      "labels": {
        "teleop": ["Teleoperation", "遥操作"],
        "simStates": ["Sim. with states", "带状态的仿真"],
        "fk": ["Forward kinematics & transforms", "正运动学与坐标变换"],
        "sensorized": ["Sensorized Human Demonstrations", "传感器示教"],
        "sensing": ["Motion sensing & registration", "运动感知与配准"],
        "video": ["Human Videos", "人类视频"],
        "poses": ["Camera, body, hand & object poses", "相机、人体、手部与物体位姿"]
      }
    },
    {
      "num": 4,
      "id": "adaptation",
      "title": {"en": "Embodiment & Observation Adaptation", "zh": "本体与观测适配"},
      "short": {"en": "Adaptation", "zh": "适配"},
      "scope": {"en": "By embodiment", "zh": "按本体"},
      "cap": {"en": "Adaptation retargets actions and adjusts viewpoints.", "zh": "适配：重定向动作并调整视角。"},
      "paper": {"en": "Retargeting adapts a demonstration to the robot's kinematics while preserving task constraints such as the path of the hand relative to the object. Where a person bends forward to reach an object, a wheeled robot may lower its torso and extend its arm or move its base closer. … A robot may reproduce the gripper path yet fail to reproduce the demonstrator's viewpoint.", "zh": "怎样把人的示范用到机器人身上？人弯腰去够一件东西，轮式机器人可以降低机身、伸出手臂，也可以把底盘开近一些。只要保留任务要求的关系，例如手相对物体的路径，就可以按机器人的身体结构调整动作。这个过程叫重定向。……即使夹爪走过相同的路径，机器人看到的画面也未必和示教者一样。"},
      "labels": {
        "robotData": ["Robot data", "机器人数据"],
        "alignRates": ["Align frames & rates", "对齐坐标系与采样率"],
        "unify": ["Unify action spaces", "统一动作空间"],
        "humanData": ["Human data", "人类数据"],
        "retarget": ["Retarget actions", "动作重定向"],
        "andOr": ["and/or", "和/或"],
        "adaptObs": ["Adapt observations", "观测适配"],
        "human": ["Human", "人"],
        "robot": ["Robot", "机器人"],
        "humanView": ["Human view", "人的视角"],
        "robotView": ["Robot view", "机器人视角"],
        "se3": ["SE(3)", "SE(3)"],
        "se2": ["SE(2)", "SE(2)"]
      }
    },
    {
      "num": 5,
      "id": "filtering",
      "title": {"en": "Signal & Cross-Modal Filtering", "zh": "信号与跨模态过滤"},
      "short": {"en": "Filtering", "zh": "过滤"},
      "scope": {"en": "All motion data", "zh": "全部运动数据"},
      "cap": {"en": "Filtering checks anomalies and pauses across signals.", "zh": "过滤：跨信号检查异常与停顿。"},
      "paper": {"en": "A jump in the estimated base pose propagates to the computed end-effector path, so the two remain consistent despite the error. Disagreement need not imply a recording error. Spinning wheels on an apparently stationary chassis may indicate slip. Small movements can carry useful supervision.", "zh": "假如夹爪的位置是根据底盘位置算出来的，底盘定位一跳，两条轨迹就会一起跳。它们彼此吻合，也可能同样有误。反过来，车轮转了而机身没动，可能恰好记录了一次打滑。过滤异常时要查清信号从哪里来，也要留意幅度很小的真实动作。"},
      "labels": {
        "jumps": ["Jumps & dropouts", "跳变与丢帧"],
        "jump": ["jump", "跳变"],
        "gap": ["gap", "缺口"],
        "consistency": ["Cross-modal consistency", "跨模态一致性"],
        "commanded": ["commanded", "指令"],
        "encoders": ["encoders", "编码器"],
        "vision": ["vision", "视觉"],
        "fault": ["fault versus slip / compliance", "故障，还是打滑 / 柔顺"],
        "idle": ["Check idle intervals", "检查静止区间"],
        "base": ["Base", "底盘"],
        "arm": ["Arm", "机械臂"],
        "speed": ["speed", "速度"],
        "keep": ["keep", "保留"],
        "overlap": ["overlap", "重叠"],
        "progress": ["Check task progress", "检查任务进展"]
      }
    },
    {
      "num": 6,
      "id": "annotation",
      "title": {"en": "Hierarchical & Multi-Track Annotation", "zh": "分层多轨标注"},
      "short": {"en": "Annotation", "zh": "标注"},
      "scope": {"en": "All sources", "zh": "全部来源"},
      "cap": {"en": "Annotation links concurrent motions to events and outcomes. Here the cup is initially out of reach.", "zh": "标注：将并发运动与事件及结果关联；图中杯子起初位于可达范围之外。"},
      "paper": {"en": "Splitting an entire demonstration when the base stops can divide a single reach in two. … Within a task and subtask hierarchy, separate mobility and manipulation tracks show how long the approach overlaps the reach and distinguish the two attempts on either side of repositioning.", "zh": "底盘停下时，手臂可能还在往前伸。如果在这里把记录切开，一次伸手就被分成了两段。……在任务和子任务下分别标注移动与操作，就能看出接近和伸手重叠了多久，也能分清调整站位前后的两次尝试。"},
      "labels": {
        "keyframes": ["Keyframes", "关键帧"],
        "task": ["Task", "任务"],
        "subtask": ["Subtask", "子任务"],
        "mobility": ["Mobility", "移动"],
        "manipulation": ["Manipulation", "操作"],
        "events": ["Events", "事件"],
        "outcome": ["Outcome", "结果"],
        "initial": ["Initial reach attempt", "首次伸手尝试"],
        "repositionGrasp": ["Reposition, grasp & lift", "重新站位、抓取并抬起"],
        "approach": ["Approach", "接近"],
        "reposition": ["Reposition", "重新站位"],
        "reach": ["Reach", "伸手"],
        "grasp": ["Grasp", "抓取"],
        "lift": ["Lift", "抬起"],
        "contact": ["Contact", "接触"],
        "closure": ["Closure", "闭合"],
        "liftoff": ["Lift-off", "离桌"],
        "loss": ["reachability loss", "可达性丧失"],
        "recovery": ["recovery", "恢复"],
        "success": ["success", "成功"]
      }
    },
    {
      "num": 7,
      "id": "curation",
      "title": {"en": "Validation & Curation", "zh": "验证与治理"},
      "short": {"en": "Curation", "zh": "治理"},
      "scope": {"en": "All sources", "zh": "全部来源"},
      "cap": {"en": "Curation validates actions and transitions, retains usable observations, and flags data for repair or quarantine.", "zh": "治理：校验动作与状态转移，保留可用观测，并标记待修复或需隔离的数据。"},
      "paper": {"en": "An accurate reconstruction of human motion may still be infeasible for the target robot. … A failed attempt can teach a policy about the consequences of an action even when the action is a poor target for imitation. … Even a successful demonstration may yield unreliable action labels when retargeted to another robot. EgoCraft uses retargeting error to decide which recordings can supervise action prediction. Recordings with larger errors may still support prediction of future images, while failed reconstructions are discarded.", "zh": "即使准确还原了人的动作，机器人也未必做得到。……一次失败的尝试不适合照着学，却能让策略学到这样做会有什么后果。……成功的示范换到另一台机器人上，动作标签也可能失准。EgoCraft 根据重定向误差挑选训练动作预测模型的记录。误差较大的记录仍可用来预测后续画面，重建失败的记录则会被舍弃。"},
      "labels": {
        "validIn": ["Valid actions or transitions, including failures", "有效的动作或状态转移（含失败）"],
        "validOut": ["Action / Transition Data", "动作 / 状态转移数据"],
        "obsIn": ["Observations only (including semantic videos)", "仅观测（含语义视频）"],
        "obsOut": ["Visual / Semantic Supervision", "视觉 / 语义监督"],
        "badIn": ["Corrupted or infeasible records", "损坏或不可行的记录"],
        "badOut": ["Repair / Quarantine", "修复 / 隔离"]
      }
    }
  ]
};
const records = [
  ['Cup episode · missed reach → recovery', '取杯片段 · 伸手未及 → 恢复'],
  ['Semantic-only human video', '仅语义人类视频'],
  ['Blurred or infeasible record', '模糊或不可行记录']
];
const outputs = [
  ['Recovery demo + offline-RL transitions', '恢复示教 + 离线 RL 转移'],
  ['Future-image prediction only', '仅用于未来图像预测'],
  ['Discard failed reconstructions', '丢弃重建失败的记录']
];
const dwell = [4600,5400,4800,5000,5400,6200,4800];
const beats = ['t₁','t₂','t₃','t₄'];
const sourceKeys = ['teleop','sim','sensorized','video'];
const num = n => String(n).padStart(2,'0');
const clamp = p => Math.max(0, Math.min(1,p));
const ramp = (t,a,b) => clamp((t-a)/(b-a));
const mix = (a,b,p) => a+(b-a)*p;

// Solve x(t) for the two editorial cubic-beziers, then evaluate y(t).
function ease(x, out = false) {
  if (x <= 0 || x >= 1) return clamp(x);
  const a = out ? .22 : .4, b = out ? .36 : .2;
  let lo = 0, hi = 1, t;
  for (let i=0; i<13; i++) {
    t=(lo+hi)/2;
    const u = 1-t;
    if (3*u*u*t*a + 3*u*t*t*b + t*t*t < x) lo=t;
    else hi=t;
  }
  return out ? 1-(1-t)**3 : t*t*(3-2*t);
}

const glyph = key => `<i class="f9-glyph f9-${key}" aria-hidden="true"></i>`;
const svg = (w,h,markup,attrs='') => `<svg viewBox="0 0 ${w} ${h}" ${attrs}>${markup}</svg>`;
const path = (d,color='ink',width=2,attrs='') =>
  `<path d="${d}" stroke="var(--${color})" stroke-width="${width}" fill="none" ${attrs}/>`;
const dot = (x,y,r,color,attrs='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${color})" ${attrs}/>`;
const label = (x,y,s,color='ink',anchor='middle',attrs='') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="var(--${color})" ${attrs}>${s}</text>`;
const trace = (start,duration) => `pathLength="1" stroke-dasharray="1" data-trace="${start},${duration}"`;
const fade = (start,duration) => `data-fade="${start},${duration}"`;
const attr = (el,key,value) => el.setAttribute(key,value);
const show = (el,p) => { el.style.opacity = p; };
const move = (el,x,y) => attr(el,'transform',`translate(${x} ${y})`);

// The flattened WebP cuts lettering through the cup rims and includes white
// vector halos. For stages 3 and 4 use the identical underlying raster layers
// from data-processing-revised.pdf (JPEG streams 15–17 and 19–22, downscaled to 760 px).
// All windows below are in the native pixels of their respective source.
const crops = {
  clean: [258,357,384,212], blur: [953,357,384,212],
  missing: [1650,357,58,212], corrupted: [2344,357,384,212],
  frozen: [3044,391,320,176],
  fk: [0,0,1000,563], sensor: [0,0,1000,563], video: [0,0,1000,563],
  human: [0,0,1000,563], robot: [0,0,1000,563],
  humanView: [0,45,1000,450], robotView: [0,45,1000,450],
  t1: [557,2854,551,295], t2: [1306,2854,551,295],
  t3: [2053,2854,551,295], t4: [2802,2854,551,295]
};
const photoLayers = new Set(['fk','sensor','video','human','robot','humanView','robotView']);
function renderPhoto(src,key,overlay='',base) {
  const [x,y,w,h] = crops[key];
  if (photoLayers.has(key)) {
    const href = new URL(`photos/${key}.jpg`,base || new URL('../ifig/fig9flow/',src)).href;
    return `<svg class="f9-photo" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
      <image href="${href}" width="1000" height="563"/>${overlay}</svg>`;
  }
  const frame = (a,b,c,d,left=0) =>
    `<svg x="${left}" width="${c}" height="${d}" viewBox="${a} ${b} ${c} ${d}" overflow="hidden"><image href="${src}" width="3601" height="4079"/></svg>`;
  let width=w, content=frame(x,y,w,h);
  if (key==='missing') {
    width=384;
    content += frame(1973,y,57,h,327) +
      '<rect x="76" y="3" width="232" height="206" rx="16" fill="var(--f9-alert-soft)" stroke="var(--f9-alert)" stroke-dasharray="11 9" stroke-width="4"/>' +
      '<path d="M172 86l40 40m0-40l-40 40" stroke="var(--f9-alert)" stroke-width="6" stroke-linecap="round"/>';
  }
  if (key==='frozen') {
    content += '<circle cx="43" cy="44" r="37" fill="var(--box)"/><path d="M34 30v28m18-28v28" stroke="var(--f9-alert)" stroke-width="8"/>';
  }
  // Re-ink the paper's in-frame directional arrows.
  const arrows = {t1:[[178,277,115]],t3:[[42,277,115]]};
  for (const [a,b,length] of arrows[key] || []) {
    content += `<path fill="var(--f9-ink)" transform="translate(${a} ${b})" d="M0 -5H${length-30}V-15L${length} 0L${length-30} 15V5H0Z"/>`;
  }
  return svg(width,h,content+overlay,`class="f9-photo" width="${width}" height="${h}" aria-hidden="true"`);
}
// End photos

let serial = 0;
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

export function mount(container, opts={}) {
  const src = new URL(opts.imageSrc || 'assets/figs/data-processing.webp',opts.siteRoot || document.baseURI).href.replaceAll('&','&amp;').replaceAll('"','&quot;');
  const uid = 'f9-' + (++serial);
  const root = document.createElement('div');
  root.className='ifig-fig9flow';
  container.appendChild(root);
  const get = s => root.querySelector(s);
  const all = s => [...root.querySelectorAll(s)];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let lang = opts.lang==='zh'?'zh':'en', stage=1, bypass=false;
  let reduced = motion.matches, tour = opts.autoplay!==false, pinned=false;
  let visible=false, entered=false, destroyed=false, width=0, raf=0, last=null;
  let elapsed = reduced || !tour ? dwell[0] : 0, time=0, progress, paintScene;
  let retrace=null, drag=null, route, bead, railLength, measureScene;
  const t = (en,zh) => lang==='zh'?zh:en;
  const word = pair => pair[lang];
  const s = (i=stage) => copy.stages[i-1];
  const l = (key,i=stage) => t(...s(i).labels[key]);
  const photo = (key,overlay) => renderPhoto(src,key,overlay,import.meta.url);
  const order = () => bypass ? [1,6,7] : [1,2,3,4,5,6,7];
  const next = delta => {
    const list=order();
    return list[(list.indexOf(stage)+delta+list.length)%list.length];
  };

  // Stage 1. The caption above the strip supplies the four schema checks.
  function screening() {
    const target=bypass?6:2;
    return `<div class="f9-screen">
      ${Object.keys(s().labels).map((key,i)=>`<div class="f9-sample" data-photo="${key}">
        <div class="f9-window">${photo(key)}<i class="f9-scan"></i></div>
        <strong>${i?'✕':'✓'} ${l(key)}</strong>
      </div>`).join('')}
      <i class="f9-scan"></i>
    </div>
    <div class="f9-results">
      <span ${fade(3050,550)}>✓ ${l('clean')} <b>→</b> ${num(target)} · ${word(s(target).short)}</span>
      <span ${fade(3400,550)}>✕ <b>→</b> ${num(7)} · ${l('badOut',7)}</span>
    </div>`;
  }
  function screenMotion() {
    const gate=get('.f9-screen > i');
    const cards=all('.f9-sample').map(box=>({box,tag:box.querySelector('strong'),scan:box.querySelector('i')}));
    return ms=>{
      const x=ramp(ms,550,2950);
      gate.style.left=x*100+'%';
      show(gate,x>0 && x<1?1:0);
      cards.forEach(({box,tag,scan},i)=>{
        const enter=ease(ramp(ms,65*i,65*i+190),true);
        const a=550+i*480, p=ramp(ms,a,a+480);
        const stamp=ease(ramp(ms,a+235,a+415),true);
        box.style.transform=`translateY(${8*(1-enter)}px)`;
        show(box,enter*(i?1-.32*stamp:1));
        box.classList.toggle('f9-checked',stamp>.1);
        tag.style.transform=`scale(${1.18-.18*stamp})`;
        show(tag,stamp);
        scan.style.left=p*100+'%';
        show(scan,p>0 && p<1?1:0);
      });
    };
  }

  // Stage 2. Clock correction moves the raw response, not the command.
  // A fixed faint comparison and a before/after pair remain at rest.
  function alignment() {
    const curve='M26 173H160C204 173 209 76 283 76H418';
    const markers = (after) => {
      const times = [[0,40,89,123,166],[0,24,50,76,102,132,157],[15,67,119,171],[30,82,149]];
      const common=[0,41,82,123,164];
      const samples = after?[common,common,common,times[3]]:times;
      const offsets = [[0,0,0,0,0], [0,-4,-6,-5,-1,3,3], [2,-3,-4,2],[0,0,0]];
      const aligned = [[0,0,0,0,0],[0,-5,-4,1,3],[2,-3,-5,-3,2],offsets[3]];
      return samples.map((lane,i)=>{
        const y=69+i*39;
        const coords=after && i<3 ? [[0,40,89,123,166],[0,24,76,102,157],[15,46,67,119,171]][i] : lane;
        const points=lane.map((x,j)=>{
          const dy=after?aligned[i][j]:offsets[i][j];
          const shape=[
            '<rect x="-10" y="-7" width="20" height="14" rx="3" fill="var(--box)" stroke="var(--muted)" stroke-width="1.6"/>',
            dot(0,0,4.5,'planning','stroke="var(--box)" stroke-width="1.2"'),
            dot(0,0,4,'box','stroke="var(--ink)" stroke-width="1.8"'),
            '<path d="M0 -6L6 0 0 6 -6 0Z" fill="var(--f9-alert)"/>'
          ][i];
          return `<g transform="translate(${x} ${dy})" ${after && i<3?`data-align="${coords[j]},${x},${dy}"`:''}>${shape}</g>`;
        }).join('');
        let line='';
        if (i===1 || i===2) {
          const d=i===1?'M-9 2Q43 -10 93 -3T175 2':'M-9 5Q80 -13 175 3';
          line=path(d,i===1?'planning':'ink',2,after?trace(3600,700):'');
        } else if (i===3) line=path('M-8 0H175','grid',1.5);
        return `<g transform="translate(0 ${y})">${line}${points}</g>`;
      }).join('');
    };
    return `<div class="f9-grid f9-duo">
      <div class="f9-chart">
        <div class="f9-chart-key">${['command','state','raw'].map(k=>`<span class="f9-line-${k}">${l(k)}</span>`).join('')}</div>
        ${svg(490,230,`${path('M26 36H465M26 80H465M26 124H465M26 168H465','rail',1)}
          ${path('M26 19V183H469','muted',1.3)}
          <path d="M70 37V173H160V37Z" fill="var(--pac-p-soft)"/>
          ${path('M26 173H70V37H465','ink',2.4,trace(0,350))}
          ${path(curve+'H465','planning',2.5,'class="f9-state"')}
          <g class="f9-shift">
            ${path('M-62 173H160C204 173 209 76 283 76H377','f9-alert',2.3,'stroke-dasharray="5 4" class="f9-raw"')}
          </g>
          <!-- The bracket measures State → Raw state at the curves' half height
               (x = 210.4 on State); its right end and label ride on Raw state. -->
          <g class="f9-offset">${path('M210.4 124.5h88m-88 -6v12m88 -12v12','f9-alert',2,'class="f9-bracket"')}
            <g class="f9-offset-label">${label(0,0,l('offset'),'f9-alert-text','start','dy=".35em"')}</g>
          </g>
          <g class="f9-corrected">${label(300,124.5,l('corrected'),'f9-alert-text','start','dy=".35em"')}</g>
          <g class="f9-delay">
            ${path('M70 151H160M70 144V158M160 144V158M78 146L70 151L78 156M152 146L160 151L152 156','planning',1.7)}
            ${label(70,208,l('delay')+`<tspan class="f9-preserved" fill-opacity="0"> · ${l('preserved')}</tspan>`,'planning','start')}
          </g>`)}
      </div>
      <div class="f9-chart">
        ${svg(535,236,`
          ${label(161,24,l('before'))}${label(409,24,l('after'),'acting')}
          ${['camera','base','arm','gripper'].map((key,i)=>label(61,74+i*39,l(key),'muted','end')).join('')}
          <g transform="translate(80 0)">${markers(false)}</g>
          ${label(285,110,l('align'),'acting')}
          ${path('M264 123H305m-7 -6l7 6 -7 6','acting',1.8)}
          <g transform="translate(327 0)">
            <g ${fade(2450,350)}>${[0,41,82,123,164].map(x=>path(`M${x} 55V169`,'acting',1,'opacity=".55" stroke-dasharray="4 4"')).join('')}</g>
            ${markers(true)}
          </g>
          ${path('M508 98h7v60h-7','acting',1.8,trace(3600,700))}
          <g ${fade(3770,450)}>${label(409,223,l('interpolate'),'acting')}</g>`)}
      </div>
    </div>`;
  }
  function alignMotion() {
    const state=get('.f9-state'), raw=get('.f9-raw'), offset=get('.f9-offset');
    const bracket=get('.f9-bracket'), delay=get('.f9-delay'), tag=get('.f9-offset-label');
    const corrected=get('.f9-corrected'), preserved=get('.f9-preserved');
    const samples=all('[data-align]').map(el=>[el,...el.dataset.align.split(',').map(Number)]);
    return ms=>{
      const p=ease(ramp(ms,1050,2000)), d=88*(1-p);
      attr(raw,'d',`M26 173H${160+d}C${204+d} 173 ${209+d} 76 ${283+d} 76H465`);
      // Once corrected, the dashed raw state stays laid over State.
      show(raw,ramp(ms,350,700)*(1-.35*ramp(ms,2000,2300)));
      show(state,.24+.76*p);
      show(offset,ramp(ms,700,1050)*(1-ramp(ms,1750,2000)));
      attr(bracket,'d',`M210.4 124.5h${d}m-${d} -6v12m${d} -12v12`);
      move(tag,210.4+d+10,124.5);
      show(corrected,ramp(ms,2000,2350));
      attr(preserved,'fill-opacity',ramp(ms,2150,2500));
      attr(delay,'stroke-width',1+Math.sin(Math.PI*ramp(ms,1850,2300)));
      delay.style.fontWeight=String(520+180*Math.sin(Math.PI*ramp(ms,1850,2300)));
      show(delay,ramp(ms,400,850));
      const q=ease(ramp(ms,2800,3600));
      samples.forEach(([el,from,to,y])=>move(el,mix(from,to,q),y));
    };
  }

  // Stage 3. The paper's links and keypoints in a 375-unit photo frame.
  function reconstruction() {
    const groups = [
      ['fk','fk','controlling','M161 204L171 135 167 75 219 96 259 108 284 114',
        [[161,204],[171,135],[167,75],[219,96],[259,108],[284,114]]],
      ['sensor','sensing','f9-purple','M342 33L312 48 278 68 240 97 139 123',
        [[45,178],[240,97],[342,33],[312,48],[278,68],[139,123]]],
      ['video','poses','acting','M83 22H215L225 91 209 164H93L73 91 83 22 93 130H206L215 22M73 91H225M283 167L267 98 254 85 237 82 214 46 184 39 168 36M283 167L213 137 173 126 147 119',
        [[283,167],[267,98],[254,85],[237,82],[214,46],[184,39],[168,36],[147,119],[173,126],[213,137]]]
    ];
    const axes = [
      ['M45 178V126m-4 6 4-6 4 6M240 97V43m-4 6 4-6 4 6','planning'],
      ['M45 178L83 156m-7 0h7l-3 7M240 97L197 80m4 6-4-6 7-1','controlling'],
      ['M45 178L95 192m-5-6 5 6-7 2M240 97L293 112m-5-6 5 6-7 2','f9-alert']
    ];
    const link=(d,color)=>{
      const stroke='pathLength="1" stroke-dasharray="1" vector-effect="non-scaling-stroke"';
      return path(d,'box',3.4,stroke+' stroke-opacity=".84"')+path(d,color,2.2,stroke);
    };
    const tag=(key,name)=>`<span>${glyph(key)}${l(name)}</span>`;
    const sources=[tag('teleop','teleop')+tag('sim','simStates'),tag('sensorized','sensorized'),tag('video','video')];
    return `<div class="f9-grid">${groups.map(([key,title,color,d,points],i)=>
      `<button type="button" class="f9-card f9-recon" data-recon="${i}" style="--tone:var(--${color})">
        <span class="f9-source">${sources[i]}</span>
        ${photo(key,`<g class="f9-overlay" transform="scale(${1000/375})" stroke-linecap="round" stroke-linejoin="round">
          ${key==='sensor'?axes.map(([line,tone])=>link(line,tone)).join(''):''}
          ${link(d,color)}
          <g stroke="var(--box)" stroke-width="1.2" stroke-opacity=".84">${points.map(([x,y])=>dot(x,y,4.5,color)).join('')}</g>
        </g>`)}
        <strong>${l(title)}</strong>
      </button>`).join('')}</div>`;
  }
  function reconstructMotion() {
    const cards=all('.f9-recon').map(el=>[el,el.querySelectorAll('.f9-overlay path'),el.querySelector('.f9-overlay g')]);
    return ms=>cards.forEach(([el,lines,points],i)=>{
      const local=retrace?.index===i ? retrace.ms : ms-i*1200;
      const p=ease(ramp(local,0,550),true);
      const pulse=Math.sin(Math.PI*ramp(local,450,900));
      lines.forEach(line=>attr(line,'stroke-dashoffset',1-p));
      el.style.setProperty('--detail',.55+.45*p);
      show(points,p*(.84+.16*pulse));
      el.style.setProperty('--focus',ramp(local,0,130)*(1-ramp(local,900,1190)));
    });
  }

  // Stage 4. Keep robot normalization and the two human-data choices separate.
  function adaptation() {
    // Standard RGB frame (review R9 item 17, design spec §B11). No axis letters are drawn, so the
    // paper convention applies: z up, x toward the viewer (lower left), y to the right.
    function triad(cls='') {
      return `<g class="${cls}">
        ${path('M0 0V-30m-4 5l4 -5 4 5','f9-axis-z',2.5)}
        ${path('M0 0L-24 16m1 -6l-1 6h6','f9-axis-x',2.5)}
        ${path('M0 0L29 9m-5 -5l5 5 -7 2','f9-axis-y',2.5)}
        ${dot(0,0,3,'ink')}</g>`;
    }
    const axes = svg(148,66,`<g transform="translate(37 39)">${triad('f9-spin')}</g>
      ${path('M66 33H84m-5 -5l5 5 -5 5','muted',1.5)}
      <g transform="translate(113 39)">${triad()}</g>`);
    const grid = svg(148,66,[0,1].map(i=>`<g transform="translate(9 ${i?38:14})" fill="var(--${i?'planning':'acting'})">
      ${[0,1,2,3,4,5].map(j=>`<rect width="18" height="14" rx="2.5" x="${22*j}" opacity="${j%2?.6:1}" />`).join('')}
    </g>`).join(''));
    const shot = (key,target=false)=>{
      const retarget=key==='human' || key==='robot';
      const arrows=key==='human'
        ? 'M457 101L560 164m-32 1 32-1-13-29M47 450H209m-22-22 22 22-22 22'
        : 'M604 121L735 174m-30 9 30-9-16-27M76 450H245m-22-22 22 22-22 22';
      return `<div class="f9-shot">
        <div class="f9-photo-head">${l(key)}</div>
        <div class="f9-picture${target?' f9-target':''}">
          ${photo(key,retarget?path(arrows,'f9-ink',6,'stroke-linecap="round" stroke-linejoin="round"'):'')}
          ${retarget?`<span class="f9-se3">${l('se3')}</span><span class="f9-se2">${l('se2')}</span>`:''}
        </div>
      </div>`;
    };
    const pair = (first,second,color,title,start) =>
      `<div class="f9-transfer">
        <strong>${l(title)}</strong>
        <div class="f9-pair">
          ${shot(first)}
          ${svg(100,100,`${path('M3 48C23 18 72 18 96 48M75 46L96 48 94 27',color,5,trace(start,650))}
          ${title==='retarget'?path('M3 72C23 98 72 98 96 72M75 74L96 72 94 93',color,5,trace(start+500,700)):''}`)}
          ${shot(second,true)}
        </div>
      </div>`;
    return `<div class="f9-grid f9-adapt">
      <div class="f9-card" style="--tone:var(--controlling)">
        <div class="f9-source">${glyph('teleop')}${glyph('sim')}${l('robotData')}</div>
        <div class="f9-rule">${axes}<strong>${l('alignRates')}</strong></div>
        <div class="f9-rule">${grid}<strong>${l('unify')}</strong></div>
      </div>
      <div class="f9-card" style="--tone:var(--f9-purple)">
        <div class="f9-source">${glyph('sensorized')}${glyph('video')}${l('humanData')}</div>
        <div class="f9-pairs">
          ${pair('human','robot','acting','retarget',1200)}
          <span>${l('andOr')}</span>
          ${pair('humanView','robotView','f9-alert','adaptObs',2850)}
        </div>
      </div>
    </div>`;
  }
  function adaptMotion() {
    const triad=get('.f9-spin'), bars=all('.f9-rule rect'), [robot,view]=all('.f9-target');
    return ms=>{
      attr(triad,'transform',`rotate(${-53*(1-ease(ramp(ms,0,830)))})`);
      const p=ease(ramp(ms,310,1100));
      bars.forEach((bar,i)=>{
        const w=i<6?10:14;
        attr(bar,'width',mix(w,18,p));
        attr(bar,'x',mix((i%6)*(w+4),22*(i%6),p));
      });
      show(robot,mix(.34,1,ease(ramp(ms,1700,2700))));
      show(view,mix(.34,1,ease(ramp(ms,2850,4200))));
    };
  }

  // Stage 5. Qualitative paths follow the paper's drawn examples. None of
  // the diagrams represents measured samples or a quantitative time axis.
  function filtering() {
    const grid = path('M17 60H307M17 100H307M17 140H307','rail',1)+path('M17 31V180H309','muted',1.2);
    const command='M26 158C96 107 166 63 289 60';
    const encoders='M26 158C95 109 167 78 273 83';
    const vision='M26 158Q137 111 283 116';
    const points=[[26,158],[87,137],[150,124],[213,117],[283,116]];
    const card=(key,content)=>`<div class="f9-chart"><strong>${l(key)}</strong>${svg(326,226,content)}</div>`;
    return `<div class="f9-grid f9-diagnostics">
      ${card('jumps',`${grid}
        ${path('M17 108H306','faint',1.4,'stroke-dasharray="5 5"')}
        ${path('M26 163L45 174 65 155 88 169 109 150 134 50 158 173 179 155 201 171','ink',2.2,trace(0,750))}
        <g ${fade(670,220)}>
          ${dot(134,50,12,'f9-alert','opacity=".15"')}${dot(134,50,6,'box','stroke="var(--f9-alert)" stroke-width="2"')}
          ${label(134,26,l('jump'),'f9-alert-text')}
        </g><g ${fade(870,340)}>
          <rect x="201" y="40" width="58" height="139" fill="var(--f9-alert-soft)"/>
          ${label(230,64,l('gap'),'f9-alert-text')}
          ${[201,259].map((x,i)=>dot(x,i?159:171,5,'box','stroke="var(--f9-alert)" stroke-width="1.8"')).join('')}
        </g>${path('M264 161L280 174 304 161','ink',2.2,trace(1100,330))}`)}
      ${card('consistency',`${grid}
        <g ${fade(2350,440)}><path d="${encoders}L273 116Q137 111 26 158Z" fill="var(--f9-alert-soft)"/></g>
        <g class="f9-modes">
          ${path(command,'ink',2,'stroke-dasharray="7 5"')}
          ${path(encoders,'planning',2.2)}${path(vision,'acting',2)}
          ${points.map(([x,y])=>dot(x,y,4.1,'box','stroke="var(--acting)" stroke-width="2"')).join('')}
          ${dot(289,60,3.7,'ink')}${dot(273,83,3.7,'planning')}
        </g>
        ${[['commanded','ink'],['encoders','planning'],['vision','acting']].map(([key,color],i)=>
          path(`M35 ${27+i*24}h24`,color,2,i===0?'stroke-dasharray="5 4"':'')+label(67,32+i*24,l(key),color,'start')).join('')}
        <g ${fade(2450,350)}>${label(163,206,l('fault'),'muted')}
          ${path('M51 213H275','f9-alert',1.3,trace(2560,440))}
        </g>`)}
      ${card('idle',`${grid}
        ${label(17,20,l('speed'),'muted','start')}
        ${path('M173 16h19','ink')+label(197,21,l('base'),'ink','start')}
        ${path('M249 16h19','planning')+label(273,21,l('arm'),'planning','start')}
        <g ${fade(3900,300)}>
          <rect x="84" y="72" width="74" height="107" fill="var(--pac-a-soft)"/>
          ${path('M84 78V68H158V78','acting',1.5)}
          ${label(121,58,l('keep'),'acting')+label(121,164,l('overlap'),'acting')}
        </g>
        ${path('M17 171C28 155 28 90 43 89C82 86 97 113 133 92C156 80 149 91 161 176H231','ink',2.3,trace(3100,900))}
        ${path('M17 176H80C88 176 88 117 100 115C144 104 162 131 190 117S210 144 231 176','planning',2.1,trace(3100,900))}
        <g ${fade(4240,460)}>
          <rect x="231" y="38" width="76" height="141" fill="var(--signal-warn-bg)"/>
          ${path('M231 38V180','f9-alert',1.5,'stroke-dasharray="5 4"')}
          ${path('M231 180V196H252','f9-alert',1.2)}
          ${label(300,214,l('progress'),'f9-alert-text','end')}
        </g>`)}
    </div>`;
  }

  // Stage 6. The 450 ms hold at the failed reach has no timeline width.
  const posAt = ms => clamp((ms-clamp((ms-2496)/450)*450)/4800);
  const timeAt = p => p*4800 + (p>.52?450:0);
  const beatAt = p => p<.25?0:p<=.52?1:p<.75?2:3;
  function annotation() {
    const bar = (key,left,right,tone='neutral',sign='',compact='') =>
      `<span data-interval="${left},${right}" data-compact="${compact}" class="f9-segment f9-${tone}" style="--start:${left}%;--end:${100-right}%"><b>${sign}${l(key)}</b></span>`;
    const row = (key,items) => `<div class="f9-row f9-${key}"><span class="f9-axis">${l(key)}</span>
      <div class="f9-track">${items}</div></div>`;
    return `<div class="f9-timeline" role="slider" tabindex="0" aria-label="${word(copy.episode.task)}" aria-valuemin="0" aria-valuemax="100">
      ${row('keyframes',beats.map((beat,i)=>`<div data-beat="${i}">${photo('t'+(i+1))}<b>${beat}</b></div>`).join(''))}
      ${row('task',word(copy.episode.task))}
      ${row('subtask',bar('initial',0,51)+bar('repositionGrasp',53,100))}
      ${row('mobility',bar('approach',0,44,'blue')+bar('reposition',53,66,'blue'))}
      ${row('manipulation',bar('reach',18,51,'teal')+bar('reach',67,78,'teal','','64,75')+bar('grasp',79,91,'teal','','76,87.5')+bar('lift',92,100,'teal','','88.5,100'))}
      ${row('events',['contact','closure','liftoff'].map((key,i)=>{
        const x=79+i*7, compact=69+i*12;
        return `<span class="f9-event" data-interval="${x},${x+6}" data-compact="${compact},${compact+6}" style="left:${x}%"><i></i><b>${l(key)}</b></span>`;
      }).join(''))}
      ${row('outcome',bar('loss',24,51,'loss','✕ ')+bar('recovery',53,66,'blue')+bar('success',90,100,'success','✓ '))}
      <div class="f9-cursor"><i></i></div>
    </div>`;
  }
  function annotationMotion() {
    const slider=get('.f9-timeline'), head=get('.f9-cursor i'), frames=all('[data-beat]');
    let segments;
    const actions=['approach','loss','reposition','lift'];
    let previous=-1;
    // Match both the geometry and the active intervals when switching widths.
    measureScene=()=>{
      segments=all('[data-interval]').map(el=>{
        const interval=width>=2 && width<=560 && el.dataset.compact ? el.dataset.compact : el.dataset.interval;
        const [a,b]=interval.split(',').map(Number);
        if (el.classList.contains('f9-event')) el.style.left=a+'%';
        else {
          el.style.setProperty('--start',a+'%');
          el.style.setProperty('--end',(100-b)+'%');
        }
        return [el,a,b];
      });
      previous=-1;
    };
    measureScene();
    return ms=>{
      const p=posAt(ms), value=Math.round(100*p), index=beatAt(p);
      head.style.left=Math.min(98.5,100*p)+'%';
      if (previous!==value) {
        attr(slider,'aria-valuenow',value);
        attr(slider,'aria-valuetext',beats[index]+' · '+l(actions[index]));
        segments.forEach(([el,a,b])=>{
          el.classList.toggle('f9-future',p*100<a);
          el.classList.toggle('f9-live',p*100>=a && p*100<=b);
        });
        frames.forEach((el,i)=>el.classList.toggle('f9-now',i===index));
        frames[3].classList.toggle('f9-lifted',index===3);
        previous=value;
      }
    };
  }

  // Stage 7. Separate the incoming record from its use after validation.
  function curation() {
    return `<div class="f9-grid f9-routes">${['valid','obs','bad'].map((id,i)=>{
      const color=['controlling','planning','f9-alert'][i];
      const track='M 80 4 V 58';
      return `<div class="f9-route" style="--tone:var(--${color})">
        <div class="f9-intake"><span>${t(...records[i])}</span></div>
        ${svg(160,64,`<path d="${track}" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <path d="M75 52l5 6 5-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          <circle r="4.25" fill="currentColor"/>`)}
        <div class="f9-bin">
          <span>${l(id+'In')}</span><strong>→ ${l(id+'Out')}</strong>
          <div class="f9-dock"><em>${t(...outputs[i])}</em><b>+1</b></div>
        </div>
      </div>`;
    }).join('')}</div>`;
  }
  function curationMotion() {
    const routes=all('.f9-route').map(el=>{
      const line=el.querySelector('path');
      return {el,line,dist:line.getTotalLength(),bead:el.querySelector('circle'),dock:el.querySelector('.f9-dock'),chip:el.querySelector('em')};
    });
    // Measure untransformed anchors only on resize or stage entry.
    measureScene=()=>{
      if (width<2) return;
      for (const r of routes) {
        const rail=r.line.ownerSVGElement.getBoundingClientRect();
        const dock=r.dock.getBoundingClientRect();
        r.scale=rail.height/64;
        r.dx=rail.left+rail.width/2-dock.left-r.chip.offsetWidth/2;
        r.dy=rail.top-dock.top-r.chip.offsetTop-r.chip.offsetHeight/2;
      }
    };
    measureScene();
    return ms=>routes.forEach(({el,line,dist,bead,dock,chip,dx=0,dy=0,scale=1},i)=>{
      const local=ms-800*i-200;
      const p=ease(ramp(local,0,540));
      const point=line.getPointAtLength(p*dist);
      move(bead,point.x,point.y);
      show(bead,p>0 && p<1?1:0);
      const arrive=ease(ramp(local,490,680),true);
      dock.lastElementChild.style.opacity=arrive;
      el.style.setProperty('--bump',Math.sin(Math.PI*ramp(local,620,960)));
      show(dock,ramp(local,0,160));
      const x=(dx+(point.x-80)*scale)*(1-arrive);
      const y=(dy+point.y*scale)*(1-arrive);
      chip.style.transform=`translate(${x}px,${y}px) scale(${.81+.19*arrive})`;
    });
  }

  function shell() {
    root.lang=t('en','zh-CN');
    root.innerHTML=`<div class="ifig-bar f9-bar">
      <div class="f9-key" aria-label="${word(copy.header.sources)}">
        ${sourceKeys.map(k=>`<span>${glyph(k)}${word(copy.header[k])}</span>`).join('')}
      </div>
      <button class="f9-switch" type="button" data-act="bypass" title="${word(copy.bypass.cap)}">${word(copy.bypass.label)} · 1 → 6</button>
      <div class="f9-episode">${word(copy.episode.task)}</div>
      <div class="ifig-group f9-transport">
        <button type="button" data-act="replay" class="ifig-btn">↻ ${t('Replay','重播')}</button>
        <button type="button" data-act="toggle" class="ifig-btn"></button>
      </div>
    </div>
    <div class="f9-rail" role="tablist" aria-label="${word(copy.episode.task)}">
      ${copy.stages.map(({num:n,title,scope,short})=>
        `<button type="button" id="${uid}-tab-${n}" role="tab" aria-controls="${uid}-panel" data-stage="${n}" title="${word(title)}">
          <i></i><span><b>${num(n)}</b><small>${word(scope)}</small></span>
          <strong>${word(short)}</strong>
        </button>`).join('')}
    </div>
    <div class="f9-bypass">
      <svg height="26" width="100%" aria-hidden="true"><path/><path/><circle r="2.6"/><circle r="3.5"/></svg>
      <span>${word(copy.bypass.cap)}</span>
      <button type="button" data-act="bypass" class="f9-switch">${word(copy.bypass.label)} · 1 → 6</button>
    </div>
    <div class="f9-canvas" role="tabpanel" id="${uid}-panel">
      <div class="f9-heading"><span class="f9-index"></span><strong></strong>
        <span class="f9-scope"></span>
        <button type="button" class="ifig-btn icon-only" data-act="prev">←</button>
        <button type="button" class="ifig-btn icon-only" data-act="next">→</button>
        <div class="f9-cap"></div>
      </div>
      <div class="f9-scene"></div>
    </div>
    <div class="f9-footer">
      <div class="f9-paper"><b>§4.2</b> <span></span></div>
    </div>`;
    const rail = get('.f9-bypass svg');
    route=rail.firstElementChild;
    bead=rail.lastElementChild;
    layout();
  }
  function layout() {
    if (width<2 || !route) return;
    const x=(width+8)/14-4, end=width-x-(width+8)/7;
    attr(route,'d',`M${x} 2V8Q${x} 15 ${x+7} 15H${end-7}Q${end} 15 ${end} 8V2`);
    attr(route.nextElementSibling,'d',`M${end-5} 7l5-5 5 5`);
    move(bead.previousElementSibling,x,2);
    railLength=route.getTotalLength();
  }
  function transport() {
    const btn=get('[data-act="toggle"]');
    get('.f9-transport').hidden=reduced;
    btn.textContent=tour?t('Ⅱ Pause','Ⅱ 暂停'):t('▷ Play','▷ 播放');
    attr(btn,'aria-pressed',tour);
  }
  function render() {
    const panel=get('.f9-canvas'), scene=get('.f9-scene');
    root.dataset.stage=stage;
    root.classList.toggle('f9-skipping',bypass);
    all('[data-act="bypass"]').forEach(btn=>attr(btn,'aria-pressed',bypass));
    all('[data-stage]').forEach((tab,i)=>{
      const n=i+1, active=n===stage;
      const skipped=bypass && n>1 && n<6;
      attr(tab,'aria-selected',active);
      tab.tabIndex=active?0:-1;
      tab.classList.toggle('f9-skipped',skipped);
      tab.classList.toggle('f9-done',!skipped && n<stage);
      if (active) progress=tab.firstElementChild;
    });
    attr(panel,'aria-labelledby',uid+'-tab-'+stage);
    get('.f9-index').textContent=`${t('STAGE','阶段')} ${num(stage)} / 07`;
    get('.f9-heading strong').textContent=word(s().title);
    get('.f9-scope').textContent=word(s().scope);
    get('.f9-cap').textContent=word(s().cap);
    get('.f9-paper span').textContent=word(s().paper);
    for (const [action,direction] of [['prev',-1],['next',1]]) {
      attr(get(`[data-act="${action}"]`),'aria-label',word(s(next(direction)).title));
    }
    measureScene=null;
    scene.innerHTML=[screening,alignment,reconstruction,adaptation,filtering,annotation,curation][stage-1]();
    const effects=all('[data-trace],[data-fade]').map(el=>{
      const drawing=el.hasAttribute('data-trace');
      const [a,d]=(drawing?el.dataset.trace:el.dataset.fade).split(',').map(Number);
      return ms=>{
        const p=ramp(ms,a,a+d);
        if (drawing) attr(el,'stroke-dashoffset',1-ease(p,true));
        else show(el,p);
      };
    });
    const filterMotion=()=>{
      const modes=get('.f9-modes');
      return ms=>{modes.style.clipPath=`inset(0 ${100*(1-ramp(ms,1550,2400))}% 0 0)`;};
    };
    const draw=[screenMotion,alignMotion,reconstructMotion,adaptMotion,filterMotion,annotationMotion,curationMotion][stage-1]();
    paintScene=ms=>{
      draw(ms);
      effects.forEach(fn=>fn(ms));
    };
    transport();
    paint();
  }

  function paint() {
    const duration=dwell[stage-1];
    progress.style.transform=`scaleX(${clamp(elapsed/duration)})`;
    paintScene(Math.min(elapsed,duration));
    if (width>=2 && bypass && railLength) {
      const point=route.getPointAtLength(railLength*(reduced?1:ease((time%1200)/1200)));
      move(bead,point.x,point.y);
    }
  }
  // A manually selected tab plays its own entrance once, then stays pinned.
  // The transport can stop that entrance at any point via pause().
  function select(n,automatic=false) {
    if (!automatic) {
      entered=true;
      tour=false;
      pinned=!reduced;
      if (n>1 && n<6) bypass=false;
    }
    stage=n;
    elapsed=reduced?dwell[n-1]:0;
    last=null;
    drag=null;
    retrace=null;
    render();
    sync();
  }
  function tick(now) {
    raf=0;
    const dt=last===null?0:now-last;
    last=now;
    time+=dt;
    if (tour || pinned) elapsed+=dt;
    if (retrace) {
      retrace.ms+=dt;
      if (retrace.ms>=1200) retrace=null;
    }
    const duration=dwell[stage-1];
    if (tour && elapsed>=duration+(stage===7?2200:0)) {
      select(next(1),true);
      return;
    }
    paint();
    if (pinned && elapsed>=duration) pinned=false;
    sync();
  }
  function sync() {
    const playing=!destroyed && entered && visible && !document.hidden && width>=2 && !reduced && (tour || pinned || retrace);
    if (playing && !raf) raf=requestAnimationFrame(tick);
    if (!playing) {
      cancelAnimationFrame(raf);
      raf=0;
      last=null;
    }
    // Exposed for the R9 in-view check: idle = stage 01 at rest, not started.
    const host = root.closest('figure') || root;
    host.dataset.motion = reduced ? 'static' : !entered ? 'idle' : raf ? 'run' : 'pause';
    host.dataset.motionT = `${stage}:${Math.round(elapsed)}`;
  }
  function play() {
    if (reduced || destroyed) return;
    tour=true;
    pinned=false;
    entered=true;
    if (elapsed>=dwell[stage-1]) select(next(1),true);
    else { transport(); sync(); }
  }
  function pause() {
    if (destroyed) return;
    tour=pinned=false;
    retrace=null;
    transport();
    sync();
  }
  function replay() {
    if (destroyed) return;
    time=0;
    tour=!reduced;
    pinned=false;
    entered=true;
    select(1,true);
  }
  function switchRoute() {
    bypass=!bypass;
    entered=true;
    time=0;
    if (bypass && stage>1 && stage<6) select(1,tour);
    else { render(); sync(); }
  }
  function scrub(p) {
    if (stage!==6) return;
    entered=true;
    pause();
    elapsed=timeAt(clamp(p));
    paint();
  }
  function scrubAt(event) {
    const track=get('.f9-keyframes .f9-track').getBoundingClientRect();
    if (track.width>=2) scrub((event.clientX-track.left)/track.width);
  }
  function highlight(button) {
    if (reduced) return;
    entered=true;
    retrace={index:+button.dataset.recon,ms:0};
    sync();
  }
  root.addEventListener('pointerdown',e=>{
    const track=e.target.closest('.f9-timeline');
    if (!track || !e.isPrimary || e.button!==0) return;
    track.setPointerCapture(e.pointerId);
    track.focus({preventScroll:true});
    drag=e.pointerId;
    const shot=e.target.closest('[data-beat]');
    if (shot) scrub([.17,.49,.59,.95][+shot.dataset.beat]);
    else scrubAt(e);
  });
  root.addEventListener('pointermove',e=>{
    if (e.pointerId===drag) scrubAt(e);
  });
  root.addEventListener('lostpointercapture',()=>{drag=null;});
  root.addEventListener('pointerover',e=>{
    const button=e.target.closest('[data-recon]');
    if (button && fine.matches && !button.contains(e.relatedTarget)) highlight(button);
  });
  root.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.stage) select(+btn.dataset.stage);
    else if (btn.dataset.recon) highlight(btn);
    else {
      const act=btn.dataset.act;
      if (act==='bypass') switchRoute();
      if (act==='toggle') tour?pause():play();
      if (act==='replay') replay();
      if (act==='prev' || act==='next') select(next(act==='prev'?-1:1));
    }
  });
  root.addEventListener('keydown',e=>{
    const tab=e.target.closest('[role=tab]');
    const slider=e.target.closest('[role=slider]');
    if (!tab && !slider) return;
    const dir={ArrowLeft:-1,ArrowRight:1,ArrowUp:slider?1:-1,ArrowDown:slider?-1:1}[e.key];
    const home=e.key==='Home', end=e.key==='End';
    if (!dir && !home && !end) return;
    e.preventDefault();
    e.stopPropagation();
    if (tab) {
      select(home?1:end?7:((+tab.dataset.stage-1+dir+7)%7)+1);
      get('[aria-selected=true]').focus({preventScroll:true});
    } else scrub(home?0:end?1:posAt(elapsed)+dir*(e.shiftKey ? .1 : .01));
  });

  function setLang(value) {
    if (destroyed || lang===value) return;
    lang=value==='zh'?'zh':'en';
    shell();
    render();
  }
  function changeMotion() {
    reduced=motion.matches;
    pinned=false;
    retrace=null;
    if (reduced) elapsed=dwell[stage-1];
    else if (tour) elapsed=0;
    render();
    sync();
  }
  shell();
  render();
  // §C: the tour starts at stage 01 once ≥35% has been in view for 120 ms, pauses
  // below 5%, and resumes the same stage on the way back.
  let observer = null;
  const resize=new ResizeObserver(entries=>{
    width=entries.at(-1).contentRect.width;
    if (width>=2) {
      layout();
      measureScene?.();
      paint();
    }
    sync();
  });
  observer = viewGate(root, inView => {
    visible = inView;
    if (inView) entered = true;
    sync();
  });
  resize.observe(root);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',changeMotion);
  function destroy() {
    destroyed=true;
    sync();
    observer?.disconnect();
    resize.disconnect();
    document.removeEventListener('visibilitychange',sync);
    motion.removeEventListener('change',changeMotion);
    root.remove();
  }
  return {setLang,play,pause,replay,destroy};
}
