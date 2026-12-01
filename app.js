/* ==========================================================================
   Mobile Manipulation Survey — Minimal Interactive Monograph Logic
   ========================================================================== */

let ALL_PAPERS = [];
let PAPERS_BY_ID = {};
let TABLES = { datasets: [], benchmarks: [], industry: [] };
let CURRENT_LANG = 'en';

const state = {
  query: '',
  layer: 'ALL',
  embodiment: 'ALL',
  year: 'ALL',
  venueType: 'ALL',
  sort: 'year_desc',
  view: 'list',
  pageSize: 20,
  savedIds: new Set(JSON.parse(localStorage.getItem('mm_survey_saved') || '[]')),
  activeScenario: 'door',
  activeStack: 's2s1s0',
  openChallenge: 'c1',
  simMode: 'coordinated',
  simT: 1.0,
  simPlaying: false,
  simAnimId: null,
  lbScale: 1,
  dsFilter: 'ALL',
  benchEmbFilter: 'ALL',
  indSectorFilter: 'ALL',
  indEvFilter: 'ALL',
};

/* ---------- Bilingual Copy ---------- */
const I18N = {
  en: {
    brandTitle: 'Mobile Manipulation Survey',
    navExplorer: 'Literature Explorer',
    dossierLeft: 'SURVEY MONOGRAPH · 2026',
    dossierRight: 'MOBILITY × MANIPULATION',
    coverTitleMain: 'Mobile Manipulation',
    coverTitleSub: 'A Survey from a Coordination Perspective',
    coverAffil: 'Vision and Learning Laboratory',
    coverFootInline: '*Equal contribution · †Project lead',
    btnArxiv: 'Paper / arXiv',
    btnCode: 'GitHub',
    btnExplore: 'Literature Explorer',
    plateHint: 'Click figure to inspect full resolution',
    modeFixed: 'Fixed-Base',
    modeSeq: 'Move-then-Manipulate',
    modeCoord: 'Coordinated',
    tocPerspective: 'Why Coordination',
    tocFramework: 'System Framework',
    tocStacks: 'Architectural Trade-offs',
    tocTimeline: 'Evolution Timeline',
    tocRepr: 'Representations & Data',
    tocDatasets: 'Public Datasets',
    tocEval: 'Benchmarks & Progress',
    tocFrontiers: 'Shifts & Bottlenecks',
    tocExplorer: 'Literature Explorer',
    tocCite: 'Citation',
    s1Title: 'Why Coordination Is the Core Problem',
    s1P1: 'In fixed-base manipulation, the workspace is static; in “move-then-manipulate” pipelines, a locally valid base pose often becomes an obstruction the moment a door swings or a contact force shifts balance. Because mobility and manipulation share a single kinematic chain, every base displacement simultaneously alters <strong>camera viewpoints, arm reachability, and physical stability</strong>.',
    s1P2: 'Rather than fragmenting the field by hardware platform (wheeled vs. quadrupedal vs. humanoid), this survey organizes mobile manipulation around three interconnected guiding questions:',
    q1Head: '1. Where does coordination occur?',
    q1Body: 'Distinguishing task planning (S2), action generation (S1), and feedback control (S0)—and how four system stacks allocate decision authority.',
    q2Head: '2. How do frames & data support it?',
    q2Body: 'Aligning dynamic viewpoints, coordinate frames ({W}/{B}/{E}/{O}), heterogeneous action encodings, and multi-source robot/human datasets.',
    q3Head: '3. How is it evaluated & deployed?',
    q3Body: 'Looking past binary task success to isolate coordination quality across simulation benchmarks and real-world industry deployments.',
    fig1Lbl: 'Fig. 1.',
    fig1Cap: 'Overview of mobility–manipulation coordination across system architectures (§3), representations & data (§4–5), evaluation (§6), applications (§7), and open frontiers (§8). Click to inspect full resolution.',
    s2Title: 'System Framework: S2, S1, and S0',
    s2Mechanisms: 'Coordination Mechanisms',
    s2Lead: 'A manipulation requirement enters decision-making at three distinct timescales. Select an everyday task below to trace how <strong>S2</strong> (planning), <strong>S1</strong> (action generation), and <strong>S0</strong> (feedback control) divide responsibility.',
    s2StacksTitle: 'How Layers Share Coordination',
    s2StacksLead: 'When a handle is out of reach, S2 can choose another stance. S1 can adjust the hand path as the view changes, while S0 can shift the load across the body to keep contact stable. The four configurations below assign these decisions to different layers.',
    s2TimelineTitle: 'Evolution by Coordination Layer',
    s2TimelineLead: 'Rather than replacing one another, explicit optimization, learned policies, foundation models, and whole-body controllers address mobility–manipulation coupling through complementary mechanisms.',
    fig2Lbl: 'Fig. 2.',
    fig2Cap: 'Three parallel streams converging in modern mobile manipulation — browse in explorer:',
    fig3Lbl: 'Fig. 3.',
    fig3Cap: 'Three rows pair each coordination decision with methods that implement it. S2 can send a subtask to S1 or an action directly to S0. S1 can send S0 a motion reference.',
    fig4Lbl: 'Fig. 4.',
    fig4Cap: 'Left: what each layer can observe and control. Right: S2 checks progress and replans when a target is unreachable. A generalist S1 supplies motion or interaction targets to a robot-specific S0 controller that can serve several tasks.',
    s3Title: 'Representations and Data Foundations',
    s3Lead: 'When the robot base moves, onboard camera views shift, reference frames rotate, and fixed-arm datasets lose alignment. Explore the four core design layers that make coordinated learning physically consistent.',
    tabRepr: 'Obs & Action Interfaces',
    tabFrames: 'Reference Frames',
    tabSources: 'Data Sources',
    tabPipeline: 'Processing & Integration',
    r1Head: 'Multi-View & Active Memory',
    r1Body: 'Head cameras map workspaces while wrist views align contact. Because motion occludes past targets, spatial and process memory become essential.',
    r2Head: 'Unified, Factorized, or WBC',
    r2Body: 'Policies either emit one flat vector, exchange features across mobility/arm branches, or output task targets delegated to whole-body control.',
    r3Head: 'Timing & Action Encoding',
    r3Body: 'Chunking must compensate for slower base dynamics, while discrete tokenizers and latent actions connect human videos to physical execution.',
    fig5Lbl: 'Fig. 5.',
    fig5Cap: 'Observation views, action parameterization, reference frames, and action encoding illustrated on mobile peg-in-hole insertion.',
    fwTitle: 'Global Anchor',
    fwDesc: 'Static scenes stay fixed; suited to multi-room navigation but sensitive to localization drift.',
    fbTitle: 'Body-Centric',
    fbDesc: 'Separates arm reach from platform travel (Mobile UMI, Pixel pseudo-base, MoF).',
    feTitle: 'Translation-Invariant',
    feDesc: 'Targets expressed relative to current gripper pose (UMI, HoMMI) aid cross-embodiment transfer.',
    foTitle: 'Contact Geometry',
    foDesc: 'Aligns axes with hole or handle geometry to isolate lateral error from axial force.',
    fig6Lbl: 'Fig. 6.',
    fig6Cap: 'The exact same grasp-and-depart demonstration expressed in four coordinate frames—showing how frame choice governs trajectory invariance.',
    d1Head: 'Alignment vs. Scale',
    d1Body: 'Moving from teleoperation to simulation, sensorized capture, and human videos scales diversity while widening the morphology and action-label gap.',
    d2Head: 'Robot-Free Sensing',
    d2Body: 'Handheld grippers, head-hand rigs, tactile gloves, and wearable MoCap capture real-world kinematics and contact without teleoperating a robot.',
    d3Head: 'Commands ≠ States',
    d3Body: 'Wheel slip and latency separate commanded velocities from measured motion—recording both is critical for closed-loop coordination.',
    datasetsTitle: 'Public Datasets',
    thSource: 'Source',
    thDataset: 'Dataset',
    thEmbView: 'Embodiment / View',
    thTasks: 'Tasks',
    thSignals: 'Signals',
    thScale: 'Scale',
    s4Title: 'Benchmarks and Real-World Progress',
    s4Lead: 'High aggregate task success on “drive, stop, grasp” benchmarks does not isolate whether base–arm coordination actually helped. Compare benchmark evaluation coverage alongside real-world deployments across homes, logistics, manufacturing, and dynamic sports.',
    tabBench: 'Evaluation Benchmarks',
    tabIndustry: 'Real-World & Industry Progress',
    legExplicit: 'Explicit',
    legPartial: 'Partial',
    legNone: 'Not covered',
    thEmb: 'Embodiment',
    thBench: 'Benchmark',
    thComp: 'Completion',
    thEff: 'Efficiency',
    thSafe: 'Safety',
    thCoord: 'L–M Coord.',
    benchNote: '<strong>Observation:</strong> Almost every benchmark reports binary task completion, yet few quantify efficiency, safety, or <em>cross-layer target feasibility</em>—the fraction of high-level commands that downstream control can physically realize.',
    thDomain: 'Domain',
    thSystem: 'System',
    thDemoTask: 'Demonstrated / Deployed Task',
    thReadiness: 'Readiness',
    s5Title: 'Paradigm Shifts and Open Bottlenecks',
    s5Lead: 'Four trends trace changes in mobility, action models, training data and long-horizon autonomy. Six open challenges connect these developments to deployment.',
    s5BottlenecksTitle: 'Six Open Challenges',
    s6Title: 'Literature Explorer',
    s6Lead: 'Search and filter the surveyed literature by technical focus, robotic embodiment, year, and publication source. Supports both English and Chinese queries (⌘K).',
    resetFilters: 'Reset',
    facetLayer: 'Focus',
    facetEmb: 'Embodiment',
    facetYear: 'Year',
    facetVenue: 'Source',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    viewList: 'List',
    viewTable: 'Table',
    shareView: 'Share Link',
    exportBib: 'Export .bib',
    thWork: 'Work',
    thYear: 'Year',
    thVenue: 'Venue',
    thFocus: 'Focus',
    thActions: 'Actions',
    citeTitle: 'Citation',
    copyBib: 'Copy BibTeX',
    footerNote: 'Synced from Overleaf LaTeX & BibTeX source',
    backTop: '↑ Top',
    lbFit: 'Fit',
    drawerTitle: 'Reading List',
    copySavedBib: 'Copy All BibTeX',
    downloadBib: '.bib',
    clearSaved: 'Clear',
  },
  zh: {
    brandTitle: '移动操作综述',
    navExplorer: '文献检索',
    dossierLeft: '领域综述 · 2026',
    dossierRight: '移动 × 物理操作协调',
    coverTitleMain: '移动操作综述',
    coverTitleSub: '从“协调视角”统一任务规划、动作生成与全身控制',
    coverAffil: 'Vision and Learning Laboratory',
    coverFootInline: '*同等贡献 · †项目负责人',
    btnArxiv: '论文 / arXiv',
    btnCode: 'GitHub',
    btnExplore: '文献检索库',
    plateHint: '点击插图全屏缩放查看',
    modeFixed: '固定基座',
    modeSeq: '先走后抓',
    modeCoord: '车臂协同',
    tocPerspective: '为什么需要协调',
    tocFramework: '系统参考框架',
    tocStacks: '架构取舍与分工',
    tocTimeline: '技术演进脉络',
    tocRepr: '表征与数据基座',
    tocDatasets: '公开数据集',
    tocEval: '基准与产业进展',
    tocFrontiers: '迁移与开放瓶颈',
    tocExplorer: '文献检索库',
    tocCite: '引用',
    s1Title: '为什么“协调”是移动操作的核心问题',
    s1P1: '固定基座的工作空间是静态的；而在“先走后抓”的串行流水线中，停在门前的底盘往往在门板摆动或接触力变化时变成障碍。由于移动与操作共享同一运动学链，底盘每一次移动都会同时改变<strong>相机视角、手臂可达空间与物理稳定性</strong>。',
    s1P2: '本综述不按硬件本体把领域割裂成碎片，而是围绕三个彼此关联的核心问题建立统一框架：',
    q1Head: '1. 协调发生在哪一层？',
    q1Body: '区分任务规划 (S2)、动作生成 (S1) 与反馈控制 (S0)，对比四种跨层系统栈的决策权分配。',
    q2Head: '2. 表征与数据如何支撑？',
    q2Body: '对齐动态视角、参考坐标系（{W}/{B}/{E}/{O}）、异构动作编码，以及人/仿真/真机多源数据。',
    q3Head: '3. 如何科学评测与落地？',
    q3Body: '超越单一二值成功率，诊断跨层目标可行性，并梳理家庭、仓储、制造与动态场景的产业进展。',
    fig1Lbl: '图 1.',
    fig1Cap: '移动操作协调全景图：系统架构（§3）、表征与数据对齐（§4–5）、评测体系（§6）、真实应用（§7）与开放挑战（§8）。点击可全屏缩放查看。',
    s2Title: '系统框架：S2、S1 与 S0',
    s2Mechanisms: '分层协调机制',
    s2Lead: '操作约束在三个不同时间尺度上进入系统决策。点击下方日常任务，直观查看 <strong>S2</strong>（任务规划）、<strong>S1</strong>（动作生成）与 <strong>S0</strong>（反馈控制）如何分工。',
    s2StacksTitle: '各层如何分担协调任务',
    s2StacksLead: '开门时，如果够不到把手，S2 可以重新选站位；视角变化时，S1 可以修正手的轨迹；接触力变化时，S0 可以调整身体姿态以维持平衡。下面四种配置展示了这些决策如何分工。',
    s2TimelineTitle: '按协调层划分的演进脉络',
    s2TimelineLead: '显式优化、学习策略、基础模型与全身控制并非简单替代关系，而是分别在不同层级处理移动与操作的相互制约。',
    fig2Lbl: '图 2.',
    fig2Cap: '三条并行技术流在当代移动操作中加速合流——快速浏览对应文献：',
    fig3Lbl: '图 3.',
    fig3Cap: '图中三行分别列出各层的协调决策与代表方法。S2 可将子任务交给 S1，也可直接向 S0 下发动作。S1 则可向 S0 提供运动参考。',
    fig4Lbl: '图 4.',
    fig4Cap: '左图比较各层能观测什么、能控制什么。右图展示两种分工：S2 检查任务进度，目标不可达时重新规划；通用 S1 提供运动或交互目标，同一机器人的 S0 控制器可跨任务复用。',
    s3Title: '表征与数据基座',
    s3Lead: '一旦机器人开始移动，机载视角漂移、参考系旋转、固定臂示教无法直接复用。切换下方标签，依次查看支撑协调学习的四个关键设计层。',
    tabRepr: '观测与动作接口',
    tabFrames: '参考坐标系',
    tabSources: '数据来源',
    tabPipeline: '处理与多源融合',
    r1Head: '多视角与时空记忆',
    r1Body: '头部相机提供全局导航线索，腕部相机保证精细接触对准；自运动导致目标反复出画，必须依赖空间记忆与任务进度记忆。',
    r2Head: '统一、分支或 WBC 接口',
    r2Body: '策略既可以输出扁平联合向量，也可以在移动与手臂分支间交互特征，或仅输出任务空间目标交由全身控制器分配冗余自由度。',
    r3Head: '时序对齐与动作编码',
    r3Body: '动作块预测需补偿底盘与手臂的响应延迟差，离散分词与隐动作编码则打通人类视频与真机控制之间的语义鸿沟。',
    fig5Lbl: '图 5.',
    fig5Cap: '以移动插孔任务为例，展示观测视角、动作参数化、参考坐标系与动作编码四个耦合维度。',
    fwTitle: '全局锚点',
    fwDesc: '静止场景坐标不变，适合跨房间导航，但强依赖无漂移的全局定位。',
    fbTitle: '本体中心',
    fbDesc: '将手臂伸展与底盘行进解耦（Mobile UMI、Pixel 伪底盘系、MoF）。',
    feTitle: '平移不变',
    feDesc: '以当前夹爪位姿为原点预测相对轨迹（UMI、HoMMI），跨本体迁移性极强。',
    foTitle: '接触几何',
    foDesc: '将坐标轴对齐孔口或把手几何，清晰分离侧向偏移与轴向力控。',
    fig6Lbl: '图 6.',
    fig6Cap: '同一段抓取与转身轨迹在四个坐标系下的形态对比——参考系选择直接决定策略需要学习的轨迹不变性。',
    d1Head: '本体对齐 vs. 规模多样性',
    d1Body: '从真机遥操到仿真、穿戴传感示教与人类视频，数据规模呈数量级放大，但形态与动作标签鸿沟同步加深。',
    d2Head: '无真机传感采集',
    d2Body: '手持夹爪、头手同步套件、触觉手套与动捕服可在无真机条件下获取精准运动学与接触力信号。',
    d3Head: '下发指令 ≠ 实测状态',
    d3Body: '轮底盘打滑与响应延迟使下发速度指令不同于实测运动，同时记录两者是学习闭环协调的前提。',
    datasetsTitle: '公开数据集',
    thSource: '采集来源',
    thDataset: '数据集',
    thEmbView: '本体 / 视角',
    thTasks: '任务场景',
    thSignals: '观测与监督信号',
    thScale: '规模',
    s4Title: '基准评测与真实世界进展',
    s4Lead: '在“走过去、停下、再抓”任务上取得高成功率，并不能证明系统真正学会了车臂协调。下方对比现有评测基准的能力覆盖，以及真实世界落地进展。',
    tabBench: '评测基准覆盖',
    tabIndustry: '产业与真实场景进展',
    legExplicit: '明确覆盖',
    legPartial: '部分/间接',
    legNone: '未显式覆盖',
    thEmb: '本体',
    thBench: '基准',
    thComp: '完成度',
    thEff: '效率',
    thSafe: '安全',
    thCoord: '移动–操作协调',
    benchNote: '<strong>核心观察：</strong>几乎所有基准都汇报了二值任务完成率，但极少定量评测执行效率、物理安全，或<em>跨层目标可行性</em>——即高层下发的目标中究竟有多少能被底层控制器物理执行。',
    thDomain: '应用领域',
    thSystem: '系统 / 模型',
    thDemoTask: '演示或部署任务',
    thReadiness: '成熟度',
    s5Title: '范式迁移与开放瓶颈',
    s5Lead: '四条趋势分别涉及移动方式、动作建模、训练数据和长程自主。下方六个开放问题梳理了这些进展走向实际部署时面临的困难。',
    s5BottlenecksTitle: '六个开放问题',
    s6Title: '文献检索库',
    s6Lead: '按客观技术维度（技术焦点、机器人本体、年份、文献来源）即时检索与筛选综述文献，支持中英文混合查询（⌘K）。',
    resetFilters: '重置',
    facetLayer: '技术焦点',
    facetEmb: '机器人本体',
    facetYear: '发表年份',
    facetVenue: '文献来源',
    sortNewest: '最新',
    sortOldest: '最早',
    viewList: '列表',
    viewTable: '表格',
    shareView: '分享筛选',
    exportBib: '导出 .bib',
    thWork: '文献 / 系统',
    thYear: '年份',
    thVenue: '来源',
    thFocus: '焦点',
    thActions: '操作',
    citeTitle: '引用',
    copyBib: '复制 BibTeX',
    footerNote: '同步自 Overleaf LaTeX 与 BibTeX 源码',
    backTop: '↑ 顶部',
    lbFit: '适应窗口',
    drawerTitle: '阅读清单',
    copySavedBib: '复制全部 BibTeX',
    downloadBib: '下载 .bib',
    clearSaved: '清空',
  }
};

/* ---------- Domain Knowledge Data ---------- */
const SCENARIOS = [
  {
    id: 'door',
    labelEn: 'Open a Door',
    labelZh: '打开柜门 / 房门',
    layers: {
      S2: {
        en: 'Chooses approach side so the open door does not block subsequent inner access, and replans stance if unreachable.',
        zh: '提前决定从哪一侧停靠（避免打开外门后挡住后续操作），若站位不可达则触发重规划。',
        mechEn: 'Explicit TAMP & lookahead · Stance feasibility scoring',
        mechZh: '显式 TAMP 与多步前瞻 · 可达停靠位姿打分',
        papers: ['jiao2025smmp', 'ch3ref02', 'ch3ref06', 'ch3v2ref186']
      },
      S1: {
        en: 'Outputs synchronized pulling and base-retreat actions (or a world-frame handle trajectory) adapting to door angle.',
        zh: '依据视觉观测联合输出“拉门 + 底盘后撤/转向”动作块，或预测世界系手柄轨迹。',
        mechEn: 'Joint base–arm policies · Trajectory world models',
        mechZh: '车臂联合策略 · 轨迹世界模型择优',
        papers: ['fu2025mobilealoha', 'yang2024harmonicmm', 'chen2026mopa', 'ch3ref21']
      },
      S0: {
        en: 'Tracks the handle under obstacles and contact forces—shifting motion between base and arm, or switching priority to hold the door.',
        zh: '在实时障碍与接触力下动态分配底盘与关节运动，必要时切换任务优先级用机身抵门。',
        mechEn: 'Operational-space control · Whole-body MPC',
        mechZh: '操作空间控制 · 全身 MPC 优先级切换',
        papers: ['khatib1999mobile', 'ch3ref29', 'ch3ref28']
      }
    }
  },
  {
    id: 'kitchen',
    labelEn: 'Tidy a Kitchen',
    labelZh: '跨房整理厨房',
    layers: {
      S2: {
        en: 'Sequences multi-room skills (clear table → load dishwasher), plans waypoint chains, and updates spatial/process memory.',
        zh: '将高层指令拆解为多房间技能链，联合优化多站点停靠并持续维护空间与过程记忆。',
        mechEn: 'VLM task agents · 3D interaction chains · Spatial memory',
        mechZh: 'VLM 任务智能体 · 3D 交互链 · 空间记忆',
        papers: ['ichter2023saycan', 'liu2024okrobot', 'ch3ref07', 'ch3ref08']
      },
      S1: {
        en: 'Executes visually guided clearing, crouching, and bimanual loading via mobile VLAs or world-action models.',
        zh: '基于多视角视觉与子目标，通过移动 VLA 或世界动作模型输出协调的躯干、双臂与底盘动作。',
        mechEn: 'Mobile VLAs · World-action models',
        mechZh: '移动 VLA · 世界动作模型',
        papers: ['pi2025pi05', 'figure2026helix02', 'jiang2026wholebodyvla', 'fan2026mobilewam']
      },
      S0: {
        en: 'Maintains bipedal balance or smooth wheeled tracking while realizing high-frequency joint commands from sparse hand/head targets.',
        zh: '在下蹲、转向与起身过程中保持平衡，高频跟踪稀疏头手目标并输出底层关节力矩。',
        mechEn: 'Whole-body IK · General motion trackers',
        mechZh: '全身逆解 · 通用全身运动跟踪器',
        papers: ['sundaresan2026homer', 'xu2026hommi', 'ha2025umionlegs']
      }
    }
  },
  {
    id: 'obstructed',
    labelEn: 'Obstructed Grasp',
    labelZh: '抓取遮挡物体',
    layers: {
      S2: {
        en: 'Detects blocking geometry, inserts an obstacle-clearing step, or switches to another reachable object satisfying the goal.',
        zh: '当几何约束回传当前目标无可行站位时，插入移障步骤或改选同类可达物体。',
        mechEn: 'Constraint-coupled TAMP · Feasible-stance revision',
        mechZh: '几何约束回传规划 · 可行站位修正',
        papers: ['ch3ref02', 'ch3ref08', 'ch3v2ref186', 'ch3v2ref181']
      },
      S1: {
        en: 'Actively adjusts gaze/head viewpoint to resolve occlusion while conditioning arm predictions on base motion.',
        zh: '主动调节头部视角消除遮挡，并让手臂动作预测显式条件化于底盘运动趋势。',
        mechEn: 'Active gaze · Cross-branch motion conditioning',
        mechZh: '主动视角控制 · 车臂双向条件化',
        papers: ['xu2026hommi', 'ch3ref13', 'sec4liu2026incom', 'chen2025acdit']
      },
      S0: {
        en: 'Exploits kinematic redundancy (torso pitch/yaw, leg posture) to reach around clutter without violating joint or collision limits.',
        zh: '利用躯干俯仰偏航与下肢姿态等冗余自由度绕开杂物，严格满足关节限位与无碰撞约束。',
        mechEn: 'Posture-aware WBC interfaces',
        mechZh: '姿态感知全身控制接口',
        papers: ['ch3v2ref183', 'ch3v2ref184', 'fu2023deepwholebody', 'ch3ref31']
      }
    }
  },
  {
    id: 'cart',
    labelEn: 'Push Heavy Load',
    labelZh: '推拉与搬运重物',
    layers: {
      S2: {
        en: 'Plans payload-aware corridors and selects keyframes or hand–body coupling modes (hand fixed in space vs. following torso).',
        zh: '按负载包络规划通行走廊，并选择关键帧或“手固定空间 / 手随躯干”等协同模式。',
        mechEn: 'Keyframe selection · Hand–body mode orchestration',
        mechZh: '关键帧调度 · 手身耦合模式选择',
        papers: ['ch3ref05', 'ch3v2ref183', 'dyna2026dyna21']
      },
      S1: {
        en: 'Generates synchronized locomotion velocity, torso posture, and contact-aware bimanual trajectories using force/tactile cues.',
        zh: '融合力与触觉历史观测，同步生成行进速度、躯干姿态与双臂接触轨迹。',
        mechEn: 'Contact-aware & multi-frame policies',
        mechZh: '接触感知与多坐标系策略',
        papers: ['sec4jang2026wtumi', 'sec4wang2026mof', 'dyna2026dyna21']
      },
      S0: {
        en: 'Estimates hand loading and gait disturbances online to regulate leg, waist, and arm forces without internal hand fighting or tipping.',
        zh: '在线估计双臂载荷与步态扰动，协调腰腿与双臂施力，避免双手内耗抵消或机身倾倒。',
        mechEn: 'Force-aware WBC · Closed-loop gait response MPC',
        mechZh: '力感知全身控制 · 闭环步态响应 MPC',
        papers: ['zou2026forpc', 'ch3ref34', 'ma2022combining']
      }
    }
  }
];

const STACKS = [
  {
    id: 's2s1s0',
    tabEn: 'S2 + S1 + S0 (Hierarchical)',
    tabZh: 'S2 + S1 + S0（三层分层）',
    nodes: ['S2', 'S1', 'S0'],
    leadEn: 'Combines long-horizon skill & stance planning (S2) with visuomotor execution (S1) and whole-body constraint tracking (S0).',
    leadZh: '兼顾长程技能/停靠规划 (S2)、视觉动作策略执行 (S1) 与全身物理约束跟踪 (S0)。',
    locusEn: 'S2 selects skills and visually/geometrically compatible stances (Mobi-π); S1 outputs continuous head/hand references (Pixel); S0 allocates body motion.',
    locusZh: 'S2 选择技能并确保停靠视角与下游兼容（Mobi-π）；S1 输出连续头手目标（Pixel）；S0 分配底盘与关节运动。',
    dataEn: 'Modular data reuse: VLM/TAMP priors at S2, human or robot demonstrations at S1, and simulation/IK controllers at S0.',
    dataZh: '可按层复用数据：S2 用 VLM 或几何模型，S1 用人手或遥操技能示教，S0 用仿真或运动学控制器。',
    pitfallEn: 'Transition mismatch: without stance checking and replanning, S2 can stop just outside S1’s training view distribution or reachability envelope.',
    pitfallZh: '衔接失配：若缺少停靠后校验与重规划，S2 可能停在超出 S1 视觉分布或手臂可达边界的位置。',
    papers: ['ch3ref04', 'ch3ref06', 'ch3v2ref181', 'figure2026helix02']
  },
  {
    id: 's2s0',
    tabEn: 'S2 + S0 (Plan-to-WBC)',
    tabZh: 'S2 + S0（规划直连全身控）',
    nodes: ['S2', 'S0'],
    leadEn: 'Bypasses a learned S1 visuomotor policy by commanding structured body–hand interfaces directly into a whole-body controller.',
    leadZh: '跳过独立 S1 视觉策略，由高层规划直接下发结构化手身接口指令给全身控制器执行。',
    locusEn: 'S2 chooses keyframes (KINO) or compact pelvis-relative wrist and torso commands (HANDOFF, HITCH); S0 generates feasible intermediate motion.',
    locusZh: 'S2 选取关键帧（KINO）或骨盆相对腕部/躯干指令（HANDOFF, HITCH），S0 补全并跟踪可行全身轨迹。',
    dataEn: 'Requires little or no S1 robot teleoperation—relies on VLM/TAMP reasoning plus a reusable simulation-trained WBC.',
    dataZh: '几乎不依赖 S1 端到端遥操作数据——核心依赖高层推理与可复用的仿真训练全身控制器。',
    pitfallEn: 'Interface expressiveness bottleneck: omitting key DoFs (such as torso pitch/yaw in HITCH) sharply degrades low reaches and box carrying.',
    pitfallZh: '接口表达力受限：一旦接口缺少关键自由度（如 HITCH 消融去掉躯干俯仰/偏航），低位抓取与搬箱表现骤降。',
    papers: ['ch3ref05', 'ch3v2ref184', 'ch3v2ref183']
  },
  {
    id: 's1s0',
    tabEn: 'S1 + S0 (Policy-to-WBC)',
    tabZh: 'S1 + S0（策略驱动全身控）',
    nodes: ['S1', 'S0'],
    leadEn: 'Given a skill goal, S1 learns reactive timing from observations while S0 tracks either joint commands or delegated hand targets.',
    leadZh: '给定技能目标后，S1 从实时观测学习动作时机，S0 负责跟踪联合指令或拆解末端目标。',
    locusEn: 'S1 either commands base and arms jointly (Mobile ALOHA, WholeBodyVLA) or supplies task-space hand/gaze trajectories for S0 allocation (HoMMI, UMI-on-Legs).',
    locusZh: 'S1 既可联合预测底盘与手臂动作（Mobile ALOHA, WholeBodyVLA），也可输出末端/视线目标由 S0 分配全身运动（HoMMI, UMI-on-Legs）。',
    dataEn: 'Joint-action S1 needs robot-aligned whole-body demos; hand-target S1 decouples human/UMI manipulation data from S0 locomotion learning.',
    dataZh: '联合输出 S1 依赖本体对齐的全身遥操；末端目标 S1 则允许人手/UMI 操作数据与 S0 行走控制解耦训练。',
    pitfallEn: 'Stopping-pose drift: WholeBodyVLA error analysis shows small stopping/heading errors leave targets unreachable even with flawless balance.',
    pitfallZh: '停步位姿偏差：WholeBodyVLA 失败分析表明，即便 S0 步态稳健，微小的停步位置或朝向误差仍会让物体落出可达范围。',
    papers: ['fu2025mobilealoha', 'xu2026hommi', 'ha2025umionlegs', 'jiang2026wholebodyvla']
  },
  {
    id: 'ext_s0',
    tabEn: 'External → S0 (Target-WBC)',
    tabZh: '外部目标 → S0',
    nodes: ['EXT', 'S0'],
    leadEn: 'An operator or external process supplies task & motion targets; S0 coordinates legs, torso, and arms under physical constraints.',
    leadZh: '操作员或外部模块提供任务与运动参考，S0 在物理约束下实时协调腿、躯干与手臂。',
    locusEn: 'S0 resolves leg–torso–arm redundancy, extends workspace via trunk motion, and regulates contact forces during sustained pushing or carrying.',
    locusZh: 'S0 负责腿–躯干–臂冗余分配、通过躯干姿态扩展可达域，并在持续推拉/搬运中调节接触力。',
    dataEn: 'Simulation RL with motion capture priors, domain randomization, and payload/force perturbations.',
    dataZh: '以仿真强化学习为主，结合人类动捕先验、域随机化与外力负载扰动。',
    pitfallEn: 'No task-level recovery: S0 can redistribute posture around a reference, but cannot pick a new object or approach once the reference is infeasible.',
    pitfallZh: '缺乏任务级恢复：S0 只能在当前参考附近重分配姿态，一旦目标本身不可达无法自主换目标或重规划。',
    papers: ['fu2023deepwholebody', 'ch3ref31', 'zou2026forpc', 'ch3ref34']
  }
];

const SHIFTS = [
  {
    fromEn: 'Collision-free arrival',
    fromZh: '仅追求无碰撞到达',
    toEn: 'Manipulation-aware stance & trajectory',
    toZh: '面向可见性与可达性的停靠与轨迹',
    papers: ['ch3ref06', 'wu2025moto', 'jiao2025smmp', 'jiang2026wholebodyvla']
  },
  {
    fromEn: 'Flat concatenated action vector',
    fromZh: '简单拼接的扁平动作向量',
    toEn: 'Phase- & expert-structured coordination',
    toZh: '分阶段坐标系与多专家解耦协同',
    papers: ['chen2026mopa', 'fan2026mobilewam', 'chen2026abotm05', 'chen2025acdit']
  },
  {
    fromEn: 'Per-robot whole-body teleoperation',
    fromZh: '逐机型从零全身遥操作采集',
    toEn: 'Cross-embodiment & human-video transfer',
    toZh: '复用固定臂 VLA、人手与跨本体先验',
    papers: ['wu2025momanipvla', 'ha2025umionlegs', 'xu2026hommi', 'fu2025mobilealoha']
  },
  {
    fromEn: 'Open-loop skill sequences',
    fromZh: '预先排定的技能序列',
    toEn: 'Long-horizon autonomy with memory and replanning',
    toZh: '用记忆追踪进度，遇到失败重新规划',
    papers: ['serf', 'most', 'owmmagent', 'emmoe']
  }
];

const CHALLENGES = [
  {
    id: 'c1',
    num: '01',
    titleEn: 'Architecture and Skill Composition',
    titleZh: '系统架构与技能组合',
    qEn: 'Who takes over when a high-level plan violates physical balance or reachability?',
    qZh: '高层规划违反平衡或可达约束时，如何闭环接管与修正？',
    nowEn: 'Isolated S2 planners, S1 policies, and S0 controllers each work reliably within fixed interfaces.',
    nowZh: 'S2 规划、S1 策略与 S0 控制器在各自固定接口内均已能稳定执行典型技能。',
    gapEn: 'One-way handoffs fail silently under contact loads, balance shifts, or unreachable stances.',
    gapZh: '单向层级接口僵硬：遭遇外力接触、失衡或站位不可达时缺少底层向高层的实时回传。',
    dirEn: 'Bidirectional feasibility feedback letting S0/S1 physical boundaries reshape S2 stances and subgoals online.',
    dirZh: '构建双向可行性反馈回路，让底层物理与视觉边界实时反哺高层站位与子目标修正。',
    filterLayer: 'S2',
    papers: ['ch3v2ref181', 'ch3ref08', 'chen2026mopa', 'jiang2026wholebodyvla']
  },
  {
    id: 'c3',
    num: '02',
    titleEn: 'Spatial Intelligence and Long-Horizon Autonomy',
    titleZh: '空间智能与长程自主',
    qEn: 'How should a moving robot remember occluded objects and completed subtasks?',
    qZh: '边移动边遮挡时，如何同时维持空间位置记忆与任务进度记忆？',
    nowEn: 'Short observation histories and wrist cameras handle single-station local manipulation well.',
    nowZh: '短时历史帧与局部腕部相机已足以支撑单一工位上的短程精细操作。',
    gapEn: 'Self-motion shifts camera extrinsics, accumulates localization drift, and makes identical views ambiguous across long horizons.',
    gapZh: '底盘自运动导致视角剧变与定位漂移，长程任务中“相同画面对应不同阶段”极易混淆。',
    dirEn: 'Unified spatial + process memory coupled with phase-adaptive coordinate frames.',
    dirZh: '融合环境空间记忆与任务进度记忆，并随交互阶段动态切换最优参考坐标系。',
    filterLayer: 'Representation',
    papers: ['serf', 'most', 'sec4wang2026mof']
  },
  {
    id: 'physical',
    num: '03',
    titleEn: 'Reliable Physical Interaction',
    titleZh: '可靠的物理交互',
    qEn: 'How does a robot keep its balance when a heavy door starts to move?',
    qZh: '沉重的门开始转动时，机器人怎样控制接触力并保持平衡？',
    nowEn: 'Whole-body controllers distribute forces across contacts and track a desired pose.',
    nowZh: '全身控制器可以在多个接触点间分配力，同时跟踪目标姿态。',
    gapEn: 'Unexpected friction or payload changes can disturb both the hand and the base.',
    gapZh: '摩擦或负载变化会同时扰动手部接触与底盘运动。',
    dirEn: 'Use force and tactile feedback to adapt contact and balance during execution.',
    dirZh: '结合力与触觉反馈，在执行中同时调节接触与平衡。',
    filterLayer: 'S0',
    papers: ['zou2026forpc']
  },
  {
    id: 'transfer',
    num: '04',
    titleEn: 'Data Scaling and Sim-to-Real Transfer',
    titleZh: '数据扩展与仿真到真机迁移',
    qEn: 'Which examples teach the robot to recover when an approach leaves the hand short of its target?',
    qZh: '底盘到位后手仍够不到目标，哪些训练样本能教会机器人恢复？',
    nowEn: 'Simulation can generate approach and manipulation trajectories across many scenes.',
    nowZh: '仿真可以在多种场景中生成接近目标与操作的轨迹。',
    gapEn: 'Demonstrations often omit transitions and recovery. Small localization errors can make a simulated grasp unreachable on hardware.',
    gapZh: '示教常常缺少阶段切换与失败恢复。微小的定位偏差就可能让仿真中可达的抓取在真机上落空。',
    dirEn: 'Record failures and corrections, and use grasp outcomes to evaluate the preceding approach.',
    dirZh: '记录失败与纠正过程，并用抓取结果检验此前的接近动作。',
    filterLayer: 'Data',
    papers: ['fu2025mobilealoha', 'robocasa365']
  },
  {
    id: 'c2',
    num: '05',
    titleEn: 'Cross-Embodiment Generalization',
    titleZh: '跨本体泛化',
    qEn: 'How can skills transfer cleanly across human hands, wheeled bases, and humanoids?',
    qZh: '如何在人手示教、轮式平台与人形机器人之间稳定复用技能？',
    nowEn: 'UMI grippers, human videos, and simulation cheaply scale task and scene diversity.',
    nowZh: '手持 UMI、人类视频与仿真已大幅降低场景与任务多样性的采集成本。',
    gapEn: 'Differences in kinematics, support dynamics, and missing base labels break direct deployment.',
    gapZh: '本体动力学差异与缺失底盘动作标签，导致跨形态直接部署时接触与轨迹失真。',
    dirEn: 'Shared task-space or latent motion interfaces paired with embodiment-specific S0 adapters.',
    dirZh: '以共享任务空间或隐动作接口对齐运动语义，配合本体专属 S0 适配器落地执行。',
    filterLayer: 'Data',
    papers: ['xu2026hommi', 'ha2025umionlegs', 'wu2025momanipvla', 'sec5nasiriany2026robocasa365']
  },
  {
    id: 'c4',
    num: '06',
    titleEn: 'Evaluation and Benchmarking',
    titleZh: '评测方法与基准',
    qEn: 'How do we prove gains come from coordination rather than more data or a better gripper?',
    qZh: '如何将“协调机制的真实增益”从数据规模、感知和硬件差异中剥离出来？',
    nowEn: 'Modern suites span hundreds of household activities and whole-body humanoid simulation.',
    nowZh: '最新基准已覆盖数百种家庭活动及双足/四足全身物理仿真环境。',
    gapEn: 'Binary task success conflates perception, data, and control, masking where coordination fails or helps.',
    gapZh: '单一二值成功率把感知、数据与控制混在一起，看不出协调机制究竟在哪个环节起作用。',
    dirEn: 'Matched-data controlled ablations measuring cross-layer target feasibility, efficiency, safety, and recovery.',
    dirZh: '固定本体与数据的受控对比协议，同步量化跨层目标可行性、效率、安全与失败恢复。',
    filterLayer: 'Benchmark',
    papers: ['yang2024harmonicmm', 'sec5zhang2025m3bench', 'sec5wei2026simple', 'sec5wang2026odyssey']
  }
];

/* ---------- Utilities ---------- */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function copyText(text, msg) {
  navigator.clipboard.writeText(text).then(
    () => showToast(msg || (CURRENT_LANG === 'zh' ? '已复制' : 'Copied')),
    () => showToast('Copy failed')
  );
}

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function downloadFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

/* ---------- §1 Interactive Door-Opening Coordination Demo ---------- */
function solve2LinkIK(bx, by, tx, ty, l1, l2) {
  let dx = tx - bx, dy = ty - by;
  let dist = Math.hypot(dx, dy);
  const maxR = l1 + l2 - 1;
  if (dist > maxR) {
    dx = (dx / dist) * maxR;
    dy = (dy / dist) * maxR;
    dist = maxR;
  }
  dist = Math.max(dist, Math.abs(l1 - l2) + 2);
  const baseA = Math.atan2(dy, dx);
  const cosA = Math.max(-1, Math.min(1, (l1 * l1 + dist * dist - l2 * l2) / (2 * l1 * dist)));
  const aA = Math.acos(cosA);
  return {
    ex: bx + l1 * Math.cos(baseA + aA * 0.85),
    ey: by + l1 * Math.sin(baseA + aA * 0.85),
    gx: bx + dx,
    gy: by + dy
  };
}

function renderDoorSim(t) {
  state.simT = t;
  const mode = state.simMode;
  const hingeX = 270, hingeY = 40, handleOffset = 136;
  const L1 = 54, L2 = 52;

  let bx = 420, by = 224, bAngle = -90, doorAngle = 0;
  let showAlert = false, alertText = '', alertX = 360, alertY = 115, trail = '';

  if (mode === 'fixed') {
    bx = 425; by = 232; bAngle = -95;
    const tx = hingeX + handleOffset, ty = hingeY + 9;
    const rx = bx - 6, ry = by - 44;
    const ik = solve2LinkIK(bx, by, rx + (tx - rx) * t, ry + (ty - ry) * t, L1, L2);
    if (t > 0.7) {
      showAlert = true;
      alertText = CURRENT_LANG === 'zh' ? '超出臂展（不可达）' : 'OUT OF REACH';
      alertX = (ik.gx + tx) / 2; alertY = (ik.gy + ty) / 2;
    }
    paintSim(bx, by, bAngle, 0, ik, showAlert, alertText, alertX, alertY, '');
    return;
  }

  if (mode === 'sequential') {
    if (t <= 0.45) {
      const p = t / 0.45;
      bx = 420 - 38 * p; by = 232 - 102 * p; bAngle = -90 - 10 * p;
    } else {
      bx = 382; by = 130; bAngle = -100;
      const p = (t - 0.45) / 0.55;
      doorAngle = Math.min(39, p * 44);
      if (doorAngle >= 33) {
        showAlert = true;
        alertText = CURRENT_LANG === 'zh' ? '门板撞击静止底盘' : 'DOOR HITS PARKED BASE';
        alertX = 374; alertY = 110;
      }
    }
    trail = 'M 420 232 L 382 130';
  } else {
    if (t <= 0.30) {
      const p = t / 0.30;
      bx = 420 - 16 * p; by = 224 - 88 * p; bAngle = -90 - 8 * p;
    } else {
      const p = (t - 0.30) / 0.70;
      doorAngle = p * 82;
      const rad = (doorAngle * Math.PI) / 180;
      bx = 404 - 52 * Math.sin(rad) + 12 * p;
      by = 136 + 68 * p;
      bAngle = -98 - 44 * p;
    }
    trail = 'M 420 224 L 404 136 Q 372 176 364 204';
  }

  const rad = (doorAngle * Math.PI) / 180;
  const hx = hingeX + handleOffset * Math.cos(rad) - 9 * Math.sin(rad);
  const hy = hingeY + handleOffset * Math.sin(rad) + 9 * Math.cos(rad);
  const reachF = Math.min(1, t / (mode === 'sequential' ? 0.45 : 0.30));
  const rx = bx - 8, ry = by - 36;
  const ik = solve2LinkIK(bx, by, rx + (hx - rx) * reachF, ry + (hy - ry) * reachF, L1, L2);
  paintSim(bx, by, bAngle, doorAngle, ik, showAlert, alertText, alertX, alertY, trail);
}

function paintSim(bx, by, bAngle, doorAngle, ik, showAlert, alertText, alertX, alertY, trail) {
  const doorEl = document.getElementById('simDoorGroup');
  if (!doorEl) return;
  doorEl.setAttribute('transform', `rotate(${doorAngle} 270 40)`);
  document.getElementById('simRobotBase').setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${bAngle.toFixed(1)})`);
  const ws = document.getElementById('simWorkspace');
  ws.setAttribute('cx', bx.toFixed(1));
  ws.setAttribute('cy', by.toFixed(1));
  const col = state.simMode === 'coordinated' ? '#23765b' : (state.simMode === 'fixed' ? '#b83232' : '#b25626');
  ws.setAttribute('stroke', col);
  ws.setAttribute('fill', state.simMode === 'coordinated' ? 'rgba(35,118,91,0.05)' : 'rgba(59,91,219,0.04)');

  const tr = document.getElementById('simBaseTrail');
  tr.setAttribute('d', trail);
  tr.setAttribute('stroke', col);

  const a1 = document.getElementById('simArm1');
  a1.setAttribute('x1', bx.toFixed(1)); a1.setAttribute('y1', by.toFixed(1));
  a1.setAttribute('x2', ik.ex.toFixed(1)); a1.setAttribute('y2', ik.ey.toFixed(1));
  const a2 = document.getElementById('simArm2');
  a2.setAttribute('x1', ik.ex.toFixed(1)); a2.setAttribute('y1', ik.ey.toFixed(1));
  a2.setAttribute('x2', ik.gx.toFixed(1)); a2.setAttribute('y2', ik.gy.toFixed(1));
  document.getElementById('simElbow').setAttribute('cx', ik.ex.toFixed(1));
  document.getElementById('simElbow').setAttribute('cy', ik.ey.toFixed(1));
  document.getElementById('simGripper').setAttribute('cx', ik.gx.toFixed(1));
  document.getElementById('simGripper').setAttribute('cy', ik.gy.toFixed(1));

  const ag = document.getElementById('simAlert');
  ag.setAttribute('opacity', showAlert ? '1' : '0');
  if (showAlert) {
    document.getElementById('simAlertRing').setAttribute('cx', alertX.toFixed(1));
    document.getElementById('simAlertRing').setAttribute('cy', alertY.toFixed(1));
    const ln = document.getElementById('simAlertLine');
    ln.setAttribute('x1', (alertX - 12).toFixed(1));
    ln.setAttribute('y1', (alertY + 8).toFixed(1));
    ln.setAttribute('x2', '230');
    ln.setAttribute('y2', '168');
    document.getElementById('simAlertText').textContent = alertText;
  }

  document.getElementById('simScrubber').value = Math.round(state.simT * 100);
  document.getElementById('simPct').textContent = `${Math.round(state.simT * 100)}%`;
}

function updateSimCopy() {
  const el = document.getElementById('simTakeaway');
  if (!el) return;
  const isZh = CURRENT_LANG === 'zh';
  const map = {
    fixed: {
      cls: 'st-fail',
      tag: isZh ? '不可达' : 'Unreachable',
      txt: isZh ? '机械臂固定在静态工作空间内，无法触及门把手。' : 'Arm workspace is locked in place; the door handle lies out of reach.'
    },
    sequential: {
      cls: 'st-warn',
      tag: isZh ? '发生碰撞' : 'Obstructed',
      txt: isZh ? '先停在门前再拉门，摆动的门板会直接撞上静止底盘。' : 'A locally valid grasping stance becomes an obstacle as the door swings inward.'
    },
    coordinated: {
      cls: 'st-good',
      tag: isZh ? '流畅可行' : 'Feasible',
      txt: isZh ? '底盘随门板弧线平滑后撤与转向，始终保持安全净空与手臂可达。' : 'Base retreats and rotates continuously along the door arc to preserve clearance and reach.'
    }
  };
  const info = map[state.simMode];
  el.innerHTML = `<span class="bubble-status ${info.cls}">${info.tag}</span>${esc(info.txt)}`;
}

function syncPlayIcons() {
  document.getElementById('iconPlay').style.display = state.simPlaying ? 'none' : 'block';
  document.getElementById('iconPause').style.display = state.simPlaying ? 'block' : 'none';
}

function playDoorSim(fromZero = true) {
  cancelAnimationFrame(state.simAnimId);
  const startT = fromZero ? 0 : (state.simT >= 0.99 ? 0 : state.simT);
  const duration = 2200 * (1 - startT);
  const t0 = performance.now();
  state.simPlaying = true;
  syncPlayIcons();

  function tick(now) {
    if (!state.simPlaying) return;
    const raw = duration <= 1 ? 1 : Math.min(1, (now - t0) / duration);
    const eased = startT + (1 - startT) * (raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2);
    renderDoorSim(eased);
    if (raw < 1) {
      state.simAnimId = requestAnimationFrame(tick);
    } else {
      state.simPlaying = false;
      syncPlayIcons();
    }
  }
  state.simAnimId = requestAnimationFrame(tick);
}

/* ---------- §2 Framework Renderers ---------- */
function renderInlineRefs(ids) {
  return `<div class="inline-refs">${ids.map(pid => {
    const p = PAPERS_BY_ID[pid];
    return `<button type="button" class="ref-link" onclick="openPaperModal('${pid}')">${esc(p ? p.short : pid)}</button>`;
  }).join('')}</div>`;
}

function renderScenarios() {
  const isZh = CURRENT_LANG === 'zh';
  const tabs = document.getElementById('scenarioTabs');
  tabs.innerHTML = SCENARIOS.map(sc =>
    `<button type="button" class="sel-btn ${sc.id === state.activeScenario ? 'active' : ''}" data-sc="${sc.id}">${esc(isZh ? sc.labelZh : sc.labelEn)}</button>`
  ).join('');
  tabs.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.activeScenario = b.dataset.sc;
    renderScenarios();
  }));

  const sc = SCENARIOS.find(s => s.id === state.activeScenario) || SCENARIOS[0];
  const meta = [
    { key: 'S2', dot: 'dot-s2', nameEn: 'S2 · Task Planning', nameZh: 'S2 · 任务规划', freq: '0.1–1 Hz' },
    { key: 'S1', dot: 'dot-s1', nameEn: 'S1 · Action Generation', nameZh: 'S1 · 动作生成', freq: '5–30 Hz' },
    { key: 'S0', dot: 'dot-s0', nameEn: 'S0 · Feedback Control', nameZh: 'S0 · 反馈控制', freq: '50–500 Hz' }
  ];

  document.getElementById('layersStack').innerHTML = meta.map(m => {
    const d = sc.layers[m.key];
    return `
      <div class="layer-row">
        <div class="layer-id-col">
          <div class="layer-head-inline">
            <span class="layer-dot ${m.dot}"></span>
            <span class="layer-title-sm">${isZh ? m.nameZh : m.nameEn}</span>
          </div>
          <span class="layer-freq-sm">${m.freq}</span>
        </div>
        <div class="layer-body-col">
          <p>${esc(isZh ? d.zh : d.en)}</p>
          <div class="layer-mech-line">${esc(isZh ? d.mechZh : d.mechEn)}</div>
          ${renderInlineRefs(d.papers)}
        </div>
      </div>
    `;
  }).join('');
}

function renderStacks() {
  const isZh = CURRENT_LANG === 'zh';
  const tabs = document.getElementById('stackTabs');
  tabs.innerHTML = STACKS.map(st =>
    `<button type="button" class="sel-btn ${st.id === state.activeStack ? 'active' : ''}" data-st="${st.id}">${esc(isZh ? st.tabZh : st.tabEn)}</button>`
  ).join('');
  tabs.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.activeStack = b.dataset.st;
    renderStacks();
  }));

  const cur = STACKS.find(s => s.id === state.activeStack) || STACKS[0];
  const chain = cur.nodes.map((n, i) => {
    const cls = n === 'S2' ? 'n-s2' : n === 'S1' ? 'n-s1' : n === 'S0' ? 'n-s0' : 'n-ext';
    const lbl = n === 'EXT' ? (isZh ? '外部目标' : 'External') : n;
    return `<span class="chain-node ${cls}">${lbl}</span>${i < cur.nodes.length - 1 ? '<span class="chain-sep">→</span>' : ''}`;
  }).join('');

  document.getElementById('stackDetailPanel').innerHTML = `
    <div class="stack-panel-grid">
      <div class="stack-visual-col">
        <div class="stack-chain">${chain}</div>
        <h4 class="stack-heading">${esc(isZh ? cur.tabZh : cur.tabEn)}</h4>
        <p class="stack-lead">${esc(isZh ? cur.leadZh : cur.leadEn)}</p>
        ${renderInlineRefs(cur.papers)}
      </div>
      <div class="stack-points">
        <div class="stack-point">
          <div class="stack-point-label">${isZh ? '协调权归属' : 'Coordination Locus'}</div>
          <p>${esc(isZh ? cur.locusZh : cur.locusEn)}</p>
        </div>
        <div class="stack-point">
          <div class="stack-point-label">${isZh ? '数据与监督形态' : 'Supervision & Data'}</div>
          <p>${esc(isZh ? cur.dataZh : cur.dataEn)}</p>
        </div>
        <div class="stack-point">
          <div class="stack-point-label">${isZh ? '典型失效边界' : 'Key Failure Mode'}</div>
          <p>${esc(isZh ? cur.pitfallZh : cur.pitfallEn)}</p>
        </div>
      </div>
    </div>
  `;
}

/* ---------- §3 & §4 Tables ---------- */
function renderDatasetsTable() {
  const isZh = CURRENT_LANG === 'zh';
  const sources = ['ALL', ...Array.from(new Set(TABLES.datasets.map(d => d.source)))];
  const wrap = document.getElementById('datasetSourcePills');
  wrap.innerHTML = sources.map(s =>
    `<button type="button" class="sel-btn ${state.dsFilter === s ? 'active' : ''}" data-ds="${esc(s)}">${esc(s === 'ALL' ? (isZh ? '全部来源' : 'All') : s)}</button>`
  ).join('');
  wrap.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.dsFilter = b.dataset.ds;
    renderDatasetsTable();
  }));

  const rows = state.dsFilter === 'ALL' ? TABLES.datasets : TABLES.datasets.filter(d => d.source === state.dsFilter);
  document.getElementById('datasetsTbody').innerHTML = rows.map(d => `
    <tr>
      <td style="white-space:nowrap;color:var(--muted);font-size:12.5px;">${esc(d.source)}</td>
      <td style="white-space:nowrap;">${d.url ? `<a href="${esc(d.url)}" target="_blank" rel="noopener noreferrer" style="font-weight:600;">${esc(d.name)}&nbsp;↗</a>` : `<strong>${esc(d.name)}</strong>`}</td>
      <td>${esc(d.embodiment)}</td>
      <td>${esc(d.tasks)}</td>
      <td>${esc(d.signals)}</td>
      <td style="font-family:var(--mono);font-size:12px;">${esc(d.scale)}</td>
    </tr>
  `).join('');
}

function covDot(val) {
  const m = { full: ['cov-full', 'Explicit'], part: ['cov-part', 'Partial'], none: ['cov-none', 'Not covered'] };
  const [cls, t] = m[val] || m.none;
  return `<span class="cov-dot ${cls}" title="${t}"></span>`;
}

function renderBenchmarksTable() {
  const isZh = CURRENT_LANG === 'zh';
  const embs = ['ALL', ...Array.from(new Set(TABLES.benchmarks.map(b => b.embodiment)))];
  const wrap = document.getElementById('benchEmbPills');
  wrap.innerHTML = embs.map(e =>
    `<button type="button" class="sel-btn ${state.benchEmbFilter === e ? 'active' : ''}" data-be="${esc(e)}">${esc(e === 'ALL' ? (isZh ? '全部本体' : 'All') : e)}</button>`
  ).join('');
  wrap.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.benchEmbFilter = b.dataset.be;
    renderBenchmarksTable();
  }));

  const rows = state.benchEmbFilter === 'ALL' ? TABLES.benchmarks : TABLES.benchmarks.filter(b => b.embodiment === state.benchEmbFilter);
  document.getElementById('benchmarksTbody').innerHTML = rows.map(b => `
    <tr>
      <td style="color:var(--muted);font-size:12.5px;white-space:nowrap;">${esc(b.embodiment)}</td>
      <td style="white-space:nowrap;">${b.citeId && PAPERS_BY_ID[b.citeId]
        ? `<button type="button" class="ref-link" onclick="openPaperModal('${b.citeId}')">${esc(b.name)}</button>`
        : `<strong>${esc(b.name)}</strong>`}</td>
      <td class="td-c">${covDot(b.completion)}</td>
      <td class="td-c">${covDot(b.efficiency)}</td>
      <td class="td-c">${covDot(b.safety)}</td>
      <td class="td-c">${covDot(b.planning)}</td>
      <td class="td-c">${covDot(b.policy)}</td>
      <td class="td-c">${covDot(b.control)}</td>
      <td class="td-c">${covDot(b.coordination)}</td>
    </tr>
  `).join('');
}

function readinessCls(ev) {
  const l = (ev || '').toLowerCase();
  if (l.includes('deployed')) return 'r-dep';
  if (l.includes('trial') || l.includes('pilot')) return 'r-tri';
  if (l.includes('proto') || l.includes('poc')) return 'r-pro';
  return 'r-dem';
}

function renderIndustryTable() {
  const isZh = CURRENT_LANG === 'zh';
  const sectors = ['ALL', ...Array.from(new Set(TABLES.industry.map(x => x.sector)))];
  const sp = document.getElementById('indSectorPills');
  sp.innerHTML = sectors.map(s =>
    `<button type="button" class="sel-btn ${state.indSectorFilter === s ? 'active' : ''}" data-sec="${esc(s)}">${esc(s === 'ALL' ? (isZh ? '全部领域' : 'All Domains') : s)}</button>`
  ).join('');
  sp.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.indSectorFilter = b.dataset.sec;
    renderIndustryTable();
  }));

  const evs = [
    { k: 'ALL', l: isZh ? '全部阶段' : 'All Stages' },
    { k: 'Deployed', l: 'Deployed' },
    { k: 'Trial', l: 'Site Trial' },
    { k: 'Demo', l: 'Demo' },
    { k: 'Proto', l: 'Prototype' }
  ];
  const ep = document.getElementById('indEvidencePills');
  ep.innerHTML = evs.map(g =>
    `<button type="button" class="sel-btn ${state.indEvFilter === g.k ? 'active' : ''}" data-ev="${g.k}">${g.l}</button>`
  ).join('');
  ep.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.indEvFilter = b.dataset.ev;
    renderIndustryTable();
  }));

  const rows = TABLES.industry.filter(x => {
    if (state.indSectorFilter !== 'ALL' && x.sector !== state.indSectorFilter) return false;
    if (state.indEvFilter !== 'ALL') {
      const l = x.evidence.toLowerCase();
      if (state.indEvFilter === 'Deployed' && !l.includes('deployed')) return false;
      if (state.indEvFilter === 'Trial' && !(l.includes('trial') || l.includes('pilot'))) return false;
      if (state.indEvFilter === 'Demo' && l !== 'demo') return false;
      if (state.indEvFilter === 'Proto' && !(l.includes('proto') || l.includes('poc'))) return false;
    }
    return true;
  });

  document.getElementById('industryTbody').innerHTML = rows.map(x => `
    <tr>
      <td style="color:var(--muted);font-size:12.5px;">${esc(x.application)}</td>
      <td style="white-space:nowrap;">${x.citeId && PAPERS_BY_ID[x.citeId]
        ? `<button type="button" class="ref-link" onclick="openPaperModal('${x.citeId}')">${esc(x.system)}</button>`
        : `<strong>${esc(x.system)}</strong>`}</td>
      <td style="color:var(--muted);font-size:12.5px;white-space:nowrap;">${esc(x.embodiment)}</td>
      <td>${esc(x.task)}</td>
      <td><span class="readiness-txt ${readinessCls(x.evidence)}">${esc(x.evidence)}</span></td>
    </tr>
  `).join('');
}

/* ---------- §5 Paradigm Shifts & + Accordions ---------- */
function renderFrontiers() {
  const isZh = CURRENT_LANG === 'zh';

  document.getElementById('shiftsStrip').innerHTML = SHIFTS.map(s => `
    <div class="h-col">
      <div class="shift-from-txt">${esc(isZh ? s.fromZh : s.fromEn)}</div>
      <div class="shift-to-txt">${esc(isZh ? s.toZh : s.toEn)}</div>
      ${renderInlineRefs(s.papers)}
    </div>
  `).join('');

  const acc = document.getElementById('challengesAccordion');
  acc.innerHTML = CHALLENGES.map(c => {
    const isOpen = state.openChallenge === c.id;
    return `
      <div class="acc-item ${isOpen ? 'open' : ''}">
        <button type="button" class="acc-trigger" data-cid="${c.id}" aria-expanded="${isOpen}">
          <span class="acc-num">${c.num}</span>
          <span class="acc-title-wrap">
            <span class="acc-title">${esc(isZh ? c.titleZh : c.titleEn)}</span>
            <span class="acc-sub">${esc(isZh ? c.qZh : c.qEn)}</span>
          </span>
          <span class="acc-plus" aria-hidden="true">+</span>
        </button>
        <div class="acc-body">
          <div class="acc-contrast">
            <div>
              <div class="acc-col-label lbl-now">${isZh ? '现状已做到' : 'Works Today'}</div>
              <p>${esc(isZh ? c.nowZh : c.nowEn)}</p>
            </div>
            <div>
              <div class="acc-col-label lbl-gap">${isZh ? '仍卡在哪里' : 'Core Bottleneck'}</div>
              <p>${esc(isZh ? c.gapZh : c.gapEn)}</p>
            </div>
          </div>
          <div class="acc-dir">
            <strong>${isZh ? '破局方向' : 'Direction'}:</strong>
            ${esc(isZh ? c.dirZh : c.dirEn)}
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            ${renderInlineRefs(c.papers)}
            <button type="button" class="ref-link" onclick="jumpFilterLayer('${c.filterLayer}')">${isZh ? '在文献库中筛选 →' : 'Filter related works →'}</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  acc.querySelectorAll('.acc-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      state.openChallenge = state.openChallenge === btn.dataset.cid ? null : btn.dataset.cid;
      renderFrontiers();
    });
  });
}

/* ---------- §6 Minimalist Literature Explorer ---------- */
function matchesVenueGroup(venueType, f) {
  if (f === 'ALL') return true;
  if (f === 'peer') return venueType === 'conference' || venueType === 'journal';
  if (f === 'preprint') return venueType === 'preprint' || venueType === 'other';
  if (f === 'industry') return venueType === 'industry';
  return venueType === f;
}

function getFilteredPapers() {
  const q = state.query.trim().toLowerCase();
  const terms = q ? q.split(/\s+/).filter(Boolean) : [];

  let res = ALL_PAPERS.filter(p => {
    if (state.layer !== 'ALL' && !p.layers.includes(state.layer)) return false;
    if (state.embodiment !== 'ALL' && !p.embodiments.includes(state.embodiment)) return false;
    if (!matchesVenueGroup(p.venueType, state.venueType)) return false;
    if (state.year !== 'ALL') {
      if (state.year === 'PRE2022') { if (!p.year || p.year > 2021) return false; }
      else if (String(p.year) !== state.year) return false;
    }
    if (terms.length > 0) {
      const hay = [
        p.short, p.title, p.authors, p.venue, String(p.year || ''),
        p.summaryEn, p.summaryZh, p.paradigmZh,
        p.layers.join(' '), p.embodiments.join(' '), (p.methods || []).join(' ')
      ].join(' ').toLowerCase();
      for (const t of terms) if (!hay.includes(t)) return false;
    }
    return true;
  });

  if (state.sort === 'year_desc') res.sort((a, b) => (b.year || 0) - (a.year || 0) || a.short.localeCompare(b.short));
  else if (state.sort === 'year_asc') res.sort((a, b) => (a.year || 9999) - (b.year || 9999) || a.short.localeCompare(b.short));
  else if (state.sort === 'alpha') res.sort((a, b) => a.short.localeCompare(b.short));
  return res;
}

function initExplorerControls() {
  const isZh = CURRENT_LANG === 'zh';

  const layerOpts = [
    { key: 'ALL', label: isZh ? '全部' : 'All' },
    { key: 'S2', label: isZh ? 'S2 任务规划' : 'S2 Planning' },
    { key: 'S1', label: isZh ? 'S1 动作生成' : 'S1 Policy' },
    { key: 'S0', label: isZh ? 'S0 反馈控制' : 'S0 Control' },
    { key: 'Representation', label: isZh ? '观测表征' : 'Representations' },
    { key: 'Data', label: isZh ? '数据采集' : 'Data' },
    { key: 'Benchmark', label: isZh ? '评测基准' : 'Benchmarks' },
    { key: 'Application', label: isZh ? '产业应用' : 'Applications' },
  ];
  const lw = document.getElementById('layerFilterPills');
  lw.innerHTML = layerOpts.map(o => {
    const cnt = o.key === 'ALL' ? ALL_PAPERS.length : ALL_PAPERS.filter(p => p.layers.includes(o.key)).length;
    return `<button type="button" class="fpill ${state.layer === o.key ? 'active' : ''}" data-layer="${o.key}">${o.label}<span class="cnt">${cnt}</span></button>`;
  }).join('');
  lw.querySelectorAll('.fpill').forEach(b => b.addEventListener('click', () => {
    state.layer = b.dataset.layer; state.pageSize = 20; renderExplorer();
  }));

  const embZh = { 'ALL': '全部', 'Wheeled': '轮式', 'Bipedal / Humanoid': '人形 / 双足', 'Quadruped': '四足', 'Bimanual': '双臂', 'Human / Cross-Emb.': '人类 / 跨本体' };
  const embs = ['ALL', 'Wheeled', 'Bipedal / Humanoid', 'Quadruped', 'Bimanual', 'Human / Cross-Emb.'];
  const ew = document.getElementById('embFilterPills');
  ew.innerHTML = embs.map(e => {
    const cnt = e === 'ALL' ? ALL_PAPERS.length : ALL_PAPERS.filter(p => p.embodiments.includes(e)).length;
    return `<button type="button" class="fpill ${state.embodiment === e ? 'active' : ''}" data-emb="${e}">${isZh ? embZh[e] : (e === 'ALL' ? 'All' : e)}<span class="cnt">${cnt}</span></button>`;
  }).join('');
  ew.querySelectorAll('.fpill').forEach(b => b.addEventListener('click', () => {
    state.embodiment = b.dataset.emb; state.pageSize = 20; renderExplorer();
  }));

  const yrs = [
    { key: 'ALL', label: isZh ? '全部' : 'All' },
    { key: '2026', label: '2026' },
    { key: '2025', label: '2025' },
    { key: '2024', label: '2024' },
    { key: '2023', label: '2023' },
    { key: '2022', label: '2022' },
    { key: 'PRE2022', label: '≤2021' },
  ];
  const yw = document.getElementById('yearFilterPills');
  yw.innerHTML = yrs.map(y =>
    `<button type="button" class="fpill ${state.year === y.key ? 'active' : ''}" data-year="${y.key}">${y.label}</button>`
  ).join('');
  yw.querySelectorAll('.fpill').forEach(b => b.addEventListener('click', () => {
    state.year = b.dataset.year; state.pageSize = 20; renderExplorer();
  }));

  const vens = [
    { key: 'ALL', label: isZh ? '全部' : 'All' },
    { key: 'peer', label: isZh ? '期刊与顶会' : 'Peer-Reviewed' },
    { key: 'preprint', label: isZh ? 'arXiv / 预印本' : 'Preprints' },
    { key: 'industry', label: isZh ? '产业与技术报告' : 'Industry / Reports' },
  ];
  const vw = document.getElementById('venueFilterPills');
  vw.innerHTML = vens.map(v =>
    `<button type="button" class="fpill ${state.venueType === v.key ? 'active' : ''}" data-vtype="${v.key}">${v.label}</button>`
  ).join('');
  vw.querySelectorAll('.fpill').forEach(b => b.addEventListener('click', () => {
    state.venueType = b.dataset.vtype; state.pageSize = 20; renderExplorer();
  }));
}

function syncFacetStates() {
  document.querySelectorAll('#layerFilterPills .fpill').forEach(b => b.classList.toggle('active', b.dataset.layer === state.layer));
  document.querySelectorAll('#embFilterPills .fpill').forEach(b => b.classList.toggle('active', b.dataset.emb === state.embodiment));
  document.querySelectorAll('#yearFilterPills .fpill').forEach(b => b.classList.toggle('active', b.dataset.year === state.year));
  document.querySelectorAll('#venueFilterPills .fpill').forEach(b => b.classList.toggle('active', b.dataset.vtype === state.venueType));
  document.querySelectorAll('#sortSwitch button').forEach(b => b.classList.toggle('active', b.dataset.sort === state.sort));
  document.querySelectorAll('#viewSwitch button').forEach(b => b.classList.toggle('active', b.dataset.view === state.view));
  document.getElementById('btnClearSearch').classList.toggle('visible', state.query.length > 0);
}

function getLayerDot(l) {
  if (l === 'S2') return '<span class="layer-dot dot-s2"></span>';
  if (l === 'S1') return '<span class="layer-dot dot-s1"></span>';
  if (l === 'S0') return '<span class="layer-dot dot-s0"></span>';
  return '';
}

function getPaperTakeaway(p) {
  if (CURRENT_LANG === 'zh' && p.summaryZh) return p.summaryZh;
  return p.summaryEn || p.summaryZh || '';
}

function renderExplorer() {
  syncFacetStates();
  const isZh = CURRENT_LANG === 'zh';
  const matches = getFilteredPapers();
  const visible = matches.slice(0, state.pageSize);

  document.getElementById('resultSummary').innerHTML = isZh
    ? `匹配 <strong>${matches.length}</strong> 篇文献（显示前 ${visible.length} 篇）`
    : `<strong>${matches.length}</strong> matching works (showing ${visible.length})`;

  const listWrap = document.getElementById('papersListContainer');
  const tableWrap = document.getElementById('papersTableContainer');
  const tbody = document.getElementById('papersTableBody');

  if (matches.length === 0) {
    listWrap.style.display = 'block';
    tableWrap.style.display = 'none';
    listWrap.innerHTML = `<p style="padding:32px 0;color:var(--muted);text-align:center;">${isZh ? '没有匹配的文献，请尝试放宽筛选条件。' : 'No matching works. Try clearing a filter or broadening your query.'}</p>`;
    document.getElementById('loadMoreWrap').style.display = 'none';
    return;
  }

  if (state.view === 'list') {
    listWrap.style.display = 'flex';
    tableWrap.style.display = 'none';
    listWrap.innerHTML = visible.map(p => {
      const saved = state.savedIds.has(p.id);
      const takeaway = getPaperTakeaway(p);
      const layersHtml = p.layers.slice(0, 3).map(l => `<span class="meta-tag-dot">${getLayerDot(l)}${esc(l)}</span>`).join('<span class="meta-sep">·</span>');
      const embsHtml = p.embodiments.slice(0, 2).join(', ');
      return `
        <article class="paper-row">
          <div class="pr-top">
            <h4 class="pr-short">${esc(p.short)}</h4>
            <span class="pr-venue">${esc(p.venue)}${p.year ? ' ' + p.year : ''}</span>
          </div>
          <p class="pr-title">${esc(p.title)}</p>
          <p class="pr-authors">${esc(p.authors)}</p>
          ${takeaway ? `<p class="pr-takeaway">${esc(takeaway)}</p>` : ''}
          <div class="pr-bottom">
            <div class="pr-meta-tags">
              ${layersHtml}
              <span class="meta-sep">/</span>
              <span>${esc(embsHtml)}</span>
            </div>
            <div class="pr-actions">
              ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="text-act primary">${isZh ? '原文 ↗' : 'Paper ↗'}</a>` : ''}
              <button type="button" class="text-act" onclick="openPaperModal('${p.id}')">${isZh ? '详情' : 'Details'}</button>
              <button type="button" class="text-act" onclick="copyPaperBib('${p.id}')">BibTeX</button>
              <button type="button" class="text-act ${saved ? 'saved' : ''}" onclick="toggleSavePaper('${p.id}')">${saved ? (isZh ? '✓ 已藏' : '✓ Saved') : (isZh ? '+ 收藏' : '+ Save')}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  } else {
    listWrap.style.display = 'none';
    tableWrap.style.display = 'block';
    tbody.innerHTML = visible.map(p => {
      const saved = state.savedIds.has(p.id);
      return `
        <tr>
          <td>
            <div style="font-weight:600;color:var(--ink);">${esc(p.short)}</div>
            <div style="font-size:12px;color:var(--muted);max-width:300px;">${esc(p.title)}</div>
          </td>
          <td style="font-family:var(--mono);white-space:nowrap;">${p.year || '—'}</td>
          <td style="white-space:nowrap;color:var(--muted);">${esc(p.venue)}</td>
          <td style="font-size:12.5px;">${esc(p.layers.slice(0, 3).join(', '))}</td>
          <td style="font-size:12.5px;color:var(--muted);">${esc(p.embodiments.slice(0, 2).join(', '))}</td>
          <td style="white-space:nowrap;">
            ${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="text-act primary" style="margin-right:8px;">↗</a>` : ''}
            <button type="button" class="text-act" style="margin-right:8px;" onclick="copyPaperBib('${p.id}')">Bib</button>
            <button type="button" class="text-act ${saved ? 'saved' : ''}" onclick="toggleSavePaper('${p.id}')">${saved ? '✓' : '+'}</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  const lm = document.getElementById('loadMoreWrap');
  if (matches.length > visible.length) {
    lm.style.display = 'flex';
    document.getElementById('btnLoadMore').textContent = isZh
      ? `继续加载 20 篇（剩余 ${matches.length - visible.length}）`
      : `Load 20 More (${matches.length - visible.length} remaining)`;
    document.getElementById('btnShowAll').textContent = isZh ? `展开全部 ${matches.length} 篇` : `Show All ${matches.length}`;
  } else {
    lm.style.display = 'none';
  }
}

window.jumpFilterLayer = function(layer) {
  state.layer = layer;
  state.pageSize = 20;
  renderExplorer();
  document.getElementById('explorer').scrollIntoView({ behavior: 'smooth' });
};

window.copyPaperBib = function(id) {
  const p = PAPERS_BY_ID[id];
  if (p) copyText(p.bibtex, CURRENT_LANG === 'zh' ? `已复制 ${p.short} BibTeX` : `Copied BibTeX for ${p.short}`);
};

window.toggleSavePaper = function(id) {
  if (state.savedIds.has(id)) state.savedIds.delete(id);
  else state.savedIds.add(id);
  localStorage.setItem('mm_survey_saved', JSON.stringify(Array.from(state.savedIds)));
  updateSavedUI();
  renderExplorer();
  const mBtn = document.getElementById('btnModalToggleSave');
  if (mBtn && mBtn.dataset.pid === id) {
    mBtn.textContent = state.savedIds.has(id) ? '✓ Saved in Reading List' : '+ Save to Reading List';
  }
};

function updateSavedUI() {
  const n = state.savedIds.size;
  const isZh = CURRENT_LANG === 'zh';
  document.getElementById('savedCountLabel').textContent = n;
  document.getElementById('btnOpenDrawer').classList.toggle('has-items', n > 0);
  document.getElementById('drawerSubtitle').textContent = isZh ? `已收藏 ${n} 篇文献` : `${n} saved paper${n === 1 ? '' : 's'}`;

  const body = document.getElementById('drawerBody');
  if (n === 0) {
    body.innerHTML = `<p style="color:var(--muted);font-size:13.5px;padding:18px 0;">${isZh ? '在文献列表中点击「+ 收藏」，即可汇总个人阅读清单并批量导出 BibTeX。' : 'Click “+ Save” on any paper to build a custom reading list and export combined BibTeX.'}</p>`;
    return;
  }
  body.innerHTML = Array.from(state.savedIds).map(id => {
    const p = PAPERS_BY_ID[id];
    if (!p) return '';
    return `
      <div class="saved-row">
        <div>
          <div style="font-weight:600;font-size:14px;"><button type="button" class="ref-link" style="color:var(--ink);text-decoration:none;" onclick="openPaperModal('${p.id}')">${esc(p.short)}</button></div>
          <div style="font-size:12px;color:var(--muted);">${esc(p.venue)} ${p.year || ''} · ${esc(p.layers.slice(0, 2).join(', '))}</div>
        </div>
        <button type="button" class="text-act" onclick="toggleSavePaper('${p.id}')" title="Remove">×</button>
      </div>
    `;
  }).join('');
}

window.openPaperModal = function(id) {
  const p = PAPERS_BY_ID[id];
  if (!p) return;
  document.getElementById('modalMetaTop').textContent = `${p.layers.join(' · ')}  |  ${p.venue}${p.year ? ' ' + p.year : ''}`;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalAuthors').textContent = p.authors;

  let tk = '';
  if (p.summaryEn) tk += `<div style="margin-bottom:${p.summaryZh ? '8px' : '0'};">${esc(p.summaryEn)}</div>`;
  if (p.summaryZh) tk += `<div style="color:var(--muted);">${esc(p.summaryZh)}</div>`;
  document.getElementById('modalTakeawayBox').innerHTML = tk || `<span style="color:var(--muted);">Cited in ${esc(p.sections.join(', '))}</span>`;

  document.getElementById('modalMetaGrid').innerHTML = `
    <div><span style="font-family:var(--mono);font-size:11px;color:var(--faint);">EMBODIMENTS</span><br/>${esc(p.embodiments.join(', '))}</div>
    <div><span style="font-family:var(--mono);font-size:11px;color:var(--faint);">SURVEY CROSS-REF</span><br/>${esc(p.sections.join(', '))}</div>
  `;

  document.getElementById('modalBibtex').textContent = p.bibtex;
  document.getElementById('btnModalCopyBib').onclick = () => copyPaperBib(p.id);

  const linkEl = document.getElementById('modalUrlLink');
  if (p.url) { linkEl.href = p.url; linkEl.style.display = 'inline-flex'; }
  else linkEl.style.display = 'none';

  const saveBtn = document.getElementById('btnModalToggleSave');
  saveBtn.dataset.pid = p.id;
  saveBtn.textContent = state.savedIds.has(p.id) ? '✓ Saved in Reading List' : '+ Save to Reading List';
  saveBtn.onclick = () => toggleSavePaper(p.id);

  document.getElementById('paperModal').classList.add('open');
};

/* ---------- Bilingual & Theme Switching ---------- */
function applyLanguage(lang) {
  CURRENT_LANG = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langPill').setAttribute('data-active', lang);
  document.querySelectorAll('#langPill button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml];
  });

  document.getElementById('paperSearchInput').placeholder = lang === 'zh'
    ? '支持中英文检索：标题、简称、作者、来源或关键词（如 Mobile ALOHA, VLA, door, 双臂）...'
    : 'Search title, method, author, venue, or Chinese keywords (e.g. Mobile ALOHA, VLA, door, 双臂)...';

  updateSimCopy();
  renderDoorSim(state.simT);
  initExplorerControls();
  renderScenarios();
  renderStacks();
  renderFrontiers();
  renderDatasetsTable();
  renderBenchmarksTable();
  renderIndustryTable();
  renderExplorer();
  updateSavedUI();
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('mm_survey_theme', theme);
  document.getElementById('iconMoon').style.display = theme === 'dark' ? 'none' : 'block';
  document.getElementById('iconSun').style.display = theme === 'dark' ? 'block' : 'none';
}

function applyHashFilters() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#explorer?')) return;
  const p = new URLSearchParams(hash.slice('#explorer?'.length));
  if (p.get('q')) { state.query = p.get('q'); document.getElementById('paperSearchInput').value = state.query; }
  if (p.get('layer')) state.layer = p.get('layer');
  if (p.get('emb')) state.embodiment = p.get('emb');
  if (p.get('year')) state.year = p.get('year');
  if (p.get('vtype')) state.venueType = p.get('vtype');
}

/* ---------- Bootstrapping ---------- */
async function init() {
  try {
    const [pRes, tRes] = await Promise.all([fetch('data/papers.json'), fetch('data/tables.json')]);
    const pData = await pRes.json();
    TABLES = await tRes.json();
    ALL_PAPERS = pData.papers || [];
    ALL_PAPERS.forEach(p => { PAPERS_BY_ID[p.id] = p; });

    applyHashFilters();
    initExplorerControls();
    renderScenarios();
    renderStacks();
    renderFrontiers();
    renderDatasetsTable();
    renderBenchmarksTable();
    renderIndustryTable();
    renderExplorer();
    updateSavedUI();
    updateSimCopy();
    playDoorSim(true);
  } catch (err) {
    console.error(err);
    document.getElementById('resultSummary').textContent = 'Failed to load data/papers.json.';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Restore saved theme
  const savedTheme = localStorage.getItem('mm_survey_theme') || 'light';
  applyTheme(savedTheme);
  document.getElementById('btnTheme').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  // Language switcher (also respects ?lang=zh URL param!)
  document.querySelectorAll('#langPill button').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // §1 Interactive Door Demo controls
  document.querySelectorAll('.mode-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.simMode = btn.dataset.mode;
      updateSimCopy();
      playDoorSim(true);
    });
  });
  document.getElementById('btnPlayPause').addEventListener('click', () => {
    if (state.simPlaying) {
      state.simPlaying = false;
      cancelAnimationFrame(state.simAnimId);
      syncPlayIcons();
    } else {
      playDoorSim(false);
    }
  });
  document.getElementById('btnReplaySim').addEventListener('click', () => playDoorSim(true));
  document.getElementById('simScrubber').addEventListener('input', e => {
    state.simPlaying = false;
    cancelAnimationFrame(state.simAnimId);
    syncPlayIcons();
    renderDoorSim(Number(e.target.value) / 100);
  });

  // Pill Tabs (Representations & Evaluation)
  ['reprTabs', 'evalTabs'].forEach(id => {
    const wrap = document.getElementById(id);
    const btns = wrap.querySelectorAll('.sel-btn');
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const sec = wrap.closest('section');
      sec.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === btn.dataset.tab));
    }));
  });

  // Explorer inputs
  const searchInput = document.getElementById('paperSearchInput');
  searchInput.addEventListener('input', e => { state.query = e.target.value; state.pageSize = 20; renderExplorer(); });
  document.getElementById('btnClearSearch').addEventListener('click', () => {
    state.query = ''; searchInput.value = ''; renderExplorer(); searchInput.focus();
  });
  document.getElementById('btnResetFilters').addEventListener('click', () => {
    state.query = ''; state.layer = 'ALL'; state.embodiment = 'ALL';
    state.year = 'ALL'; state.venueType = 'ALL'; state.sort = 'year_desc'; state.pageSize = 20;
    searchInput.value = ''; renderExplorer();
  });

  document.querySelectorAll('#sortSwitch button').forEach(b => b.addEventListener('click', () => {
    state.sort = b.dataset.sort; renderExplorer();
  }));
  document.querySelectorAll('#viewSwitch button').forEach(b => b.addEventListener('click', () => {
    state.view = b.dataset.view; renderExplorer();
  }));
  document.getElementById('btnLoadMore').addEventListener('click', () => { state.pageSize += 20; renderExplorer(); });
  document.getElementById('btnShowAll').addEventListener('click', () => { state.pageSize = ALL_PAPERS.length; renderExplorer(); });

  document.getElementById('btnShareUrl').addEventListener('click', () => {
    const p = new URLSearchParams();
    if (state.query) p.set('q', state.query);
    if (state.layer !== 'ALL') p.set('layer', state.layer);
    if (state.embodiment !== 'ALL') p.set('emb', state.embodiment);
    if (state.year !== 'ALL') p.set('year', state.year);
    if (state.venueType !== 'ALL') p.set('vtype', state.venueType);
    const url = `${location.origin}${location.pathname}#explorer${p.toString() ? '?' + p.toString() : ''}`;
    copyText(url, CURRENT_LANG === 'zh' ? '已复制筛选链接' : 'Copied shareable filter URL');
  });
  document.getElementById('btnExportFilteredBib').addEventListener('click', () => {
    const matches = getFilteredPapers();
    downloadFile(`mobile_manipulation_${matches.length}.bib`, matches.map(p => p.bibtex).join('\n\n'));
    showToast(`Exported ${matches.length} BibTeX entries`);
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('explorer').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => searchInput.focus(), 300);
    } else if (e.key === 'Escape') {
      document.getElementById('paperModal').classList.remove('open');
      document.getElementById('lightboxModal').classList.remove('open');
      document.getElementById('readingDrawer').classList.remove('open');
    }
  });

  // Citation copy
  document.getElementById('btnCopySurveyBib').addEventListener('click', () => {
    copyText(document.getElementById('surveyBibtex').textContent, CURRENT_LANG === 'zh' ? '已复制 BibTeX' : 'Copied survey BibTeX');
  });

  // Figure Lightbox with zoom controls
  const lbImg = document.getElementById('lightboxImg');
  const setLbScale = s => {
    state.lbScale = Math.max(0.5, Math.min(2.6, s));
    lbImg.style.transform = `scale(${state.lbScale})`;
  };
  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      lbImg.src = el.dataset.lightbox;
      document.getElementById('lightboxCap').textContent = el.dataset.caption || el.closest('figure')?.querySelector('figcaption')?.innerText || '';
      setLbScale(1);
      document.getElementById('lightboxModal').classList.add('open');
    });
  });
  document.getElementById('lbZoomIn').addEventListener('click', () => setLbScale(state.lbScale + 0.3));
  document.getElementById('lbZoomOut').addEventListener('click', () => setLbScale(state.lbScale - 0.3));
  document.getElementById('lbZoomFit').addEventListener('click', () => setLbScale(1));
  document.getElementById('btnCloseLightbox').addEventListener('click', () => document.getElementById('lightboxModal').classList.remove('open'));
  document.getElementById('lightboxModal').addEventListener('click', e => { if (e.target.id === 'lightboxModal') document.getElementById('lightboxModal').classList.remove('open'); });

  // Paper Modal & Reading Drawer
  document.getElementById('btnClosePaperModal').addEventListener('click', () => document.getElementById('paperModal').classList.remove('open'));
  document.getElementById('paperModal').addEventListener('click', e => { if (e.target.id === 'paperModal') document.getElementById('paperModal').classList.remove('open'); });

  const drawer = document.getElementById('readingDrawer');
  document.getElementById('btnOpenDrawer').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('btnCloseDrawer').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.addEventListener('click', e => { if (e.target.id === 'readingDrawer') drawer.classList.remove('open'); });

  document.getElementById('btnCopySavedBib').addEventListener('click', () => {
    const bibs = Array.from(state.savedIds).map(id => PAPERS_BY_ID[id]?.bibtex).filter(Boolean).join('\n\n');
    if (!bibs) return showToast('Reading list is empty');
    copyText(bibs, `Copied ${state.savedIds.size} BibTeX entries`);
  });
  document.getElementById('btnDownloadSavedBib').addEventListener('click', () => {
    const bibs = Array.from(state.savedIds).map(id => PAPERS_BY_ID[id]?.bibtex).filter(Boolean).join('\n\n');
    if (!bibs) return showToast('Reading list is empty');
    downloadFile(`reading_list_${state.savedIds.size}.bib`, bibs);
    showToast(`Downloaded ${state.savedIds.size} entries`);
  });
  document.getElementById('btnClearSaved').addEventListener('click', () => {
    state.savedIds.clear();
    localStorage.setItem('mm_survey_saved', '[]');
    updateSavedUI();
    renderExplorer();
  });

  // Deterministic Sticky TOC Scrollspy + Reading Progress + Back-to-top
  const tocLinks = Array.from(document.querySelectorAll('#tocList a'));
  const tocIds = tocLinks.map(link => link.hash.slice(1));
  const tocEls = tocIds.map(id => document.getElementById(id)).filter(Boolean);

  const backTop = document.getElementById('btnBackTop');
  const progBar = document.getElementById('tocProgressBar');

  function updateScrollUI() {
    const y = window.scrollY;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progBar && h > 0) progBar.style.width = `${Math.min(100, Math.round((y / h) * 100))}%`;
    backTop.classList.toggle('visible', y > 480);

    // Pick the deepest heading that has crossed the top reading offset
    let activeId = tocIds[0];
    const threshold = y + 140;
    for (const el of tocEls) {
      const top = el.getBoundingClientRect().top + y;
      if (top <= threshold) activeId = el.id;
    }
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 24) {
      activeId = 'cite';
    }
    tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + activeId));
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  init().then(() => {
    const qp = new URLSearchParams(window.location.search);
    if (qp.get('lang') === 'zh') applyLanguage('zh');
  });
});
