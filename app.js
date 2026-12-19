/* ==========================================================================
   Mobile Manipulation Survey — Minimal Interactive Monograph Logic
   ========================================================================== */

const PAPERS_BY_ID = {};
let TABLES = { datasets: [], benchmarks: [], industry: [] };
let CURRENT_LANG = 'en';

const state = {
  savedIds: new Set(JSON.parse(localStorage.getItem('mm_survey_saved') || '[]')),
  activeScenario: 'door',
  activeStack: 'all',
  openChallenge: 'c1',
  simMode: 'coordinated',
  simT: 1.0,
  simAnimId: null,
  lbScale: 1,
  openDatasetSource: null,
  benchEmbFilter: 'ALL',
  metricGroup: 'metricOverview',
  indSectorFilter: 'ALL',
  indEvFilter: 'ALL',
};

const boundaryAnim = {
  p: 1,
  q: 1,
  r: 1,
  playing: false,
  userPaused: false,
  inView: false,
  cycleElapsed: 0,
  lastTs: null,
  rafId: null,
  focusAnim: null,
  livePhase: 'full',
};

/* ---------- Bilingual Copy ---------- */
const I18N = {
  en: {
    brandTitle: 'Mobile Manipulation Survey',
    greetMorphi: 'Click to change Morphi’s expression. Double-click or press Shift+Enter to greet Morphi.',
    morphiExpressions: ['Smiling', 'Winking', 'Starry-eyed', 'Surprised', 'Shy', 'Curious', 'Grumpy', 'Teary', 'Sleepy'],
    coverIndex: "RESEARCH SURVEY · 19 DEC 2026",
    coverArt: 'From left to right, a wheeled manipulator, a quadruped with an arm, a bipedal humanoid and a wheel-legged hybrid.',
    coverTitleMain: 'Mobile Manipulation',
    coverTitleSub: 'A Survey from a Coordination Perspective',
    coverAffil: "<span>Wuhan University</span> <span>Fudan University</span> <span>The University of Hong Kong</span> <span>University of Wisconsin–Madison</span> <span>National University of Singapore</span> <span>Tongji University</span> <span>Tsinghua University</span>",
    btnAbstract: 'Abstract',
    abstractBody: "Where a robot stands shapes what its hand can do. The motion of the hand, in turn, determines where the body needs to move. To open a door, a robot can plan a stance that keeps the handle within reach or step back as it pulls. Which part of the system makes that choice? We trace how planning agents, learned policies and whole-body controllers share responsibility for coordination across wheeled, legged and hybrid robots. We examine how data and representations capture the timing and geometry of those decisions, and what benchmarks and field deployments reveal about sustained physical interaction.",
    btnCode: 'GitHub',
    plateHint: 'Click figure to inspect full resolution',
    modeFixed: 'Fixed-Base',
    modeSeq: 'Move-then-Manipulate',
    modeCoord: 'Coordinated',
    s1Title: "Introduction",
    backgroundTitle: "Background",
    s1P1: "Try the three approaches below. A poor starting position puts the handle out of reach as the door swings. A better stance may suffice for a short pull. To open the door wide, the robot can retreat and turn while pulling, keeping the arm within reach and the base clear of the door.",
    s1P2: "The same three questions arise for wheeled manipulators, quadrupeds, bipedal humanoids and wheel-legged hybrids.",
    q1Head: "When is coordination essential?",
    q1Body: "Can one stance keep the target visible and within reach for the entire task?",
    q2Head: "How can the robot coordinate?",
    q2Body: "Who chooses where to stand, when to move and how to respond to contact?",
    q3Head: "What does coordination improve?",
    q3Body: "Can the robot finish faster, make fewer unsafe contacts or recover from a slip?",
    s2Title: "Mechanisms of Coordination between Mobility and Manipulation",
    s2Mechanisms: "Coordination Mechanisms at Each Functional Layer",
    s2Lead: "Choose a task to follow a decision from the first approach to the last correction at contact.",
    s2StacksTitle: "One Module Can Span Multiple Functional Layers",
    s2StacksLead: "A hand trajectory alone leaves the controller free to choose when to move the base. A policy that specifies both trajectories makes that choice itself. The interface tells us which module still has a decision to make.",
    s2TimelineTitle: "Advancements in Mobile Manipulation",
    s2TimelineLead: "Planning, acting and controlling (PAC) describe three functions that can work together in one model. Planning selects subtasks and feasible approaches. Acting generates motion targets for the body. Controlling uses feedback to realize those targets as the world changes.",
    datasetsTitle: "Appendix A · Supplementary Dataset Catalog",
    applicationsTitle: "Appendix B · Supplementary Application Catalog",
    tableB1: "Table B.1",
    applicationsCaption: "Representative mobile manipulation demonstrations across application domains.",
    noApplications: "No records match these filters. Try another domain or status.",
    datasetCount: count => `${count} records`,
    datasetSources: {
      'Human Videos': { hint: 'Human–object interaction' },
      'Sensorized Demonstrations': { hint: 'Handheld sensors · Gripper pose' },
      'Robot Teleoperation': { hint: 'Joint state · Base commands' },
      'Simulation Data': { hint: 'Simulated states · Expert trajectories' },
    },
    datasetsNote: "Select a source to view its records and open a dataset name for the citation. Counts cover the versions reported by the authors and may include stationary segments. ✓ available · ✗ absent · ? unverified · — unspecified or unverified · † sum of distinct parts · ≈ approximate.",
    s4Title: "Benchmarks and Evaluation",
    applicationsSectionTitle: "Application Progress and Emerging Requirements",
    s4Lead: "Two robots put a mug on the same shelf. One takes a longer route and knocks over a glass. Which benchmarks distinguish the two runs, and what would change if the shelf moved?",
    legExplicit: "Covered",
    legNone: "No report",
    thEmb: 'Embodiment',
    thBench: 'Benchmark',
    thBenchTasks: 'Tasks',
    thBenchScenes: 'Scenes',
    thComp: 'Completion',
    thEff: 'Efficiency',
    thSafe: 'Safety',
    benchNote: "Table 1 covers 11 metrics in five categories. A category is covered when at least one of its metrics is defined or reported, even for a subset of tasks. S = simulation · R = real robot · S+R = both · ᶠ = families · — = unreported.",
    industryEvidenceNote: "A demo takes place in a controlled setting, a field trial tests the system on site, and deployment means routine operational use. The reported status does not quantify autonomy or coordination skill.",
    applicationRequirementsTitle: 'Emerging Application Requirements',
    requirementWorkflowTitle: 'Integrated workflows',
    requirementWorkflowBody: 'Maintain a work objective as objects, resources, and workspaces change. Laundry management, for example, depends on which garments need processing and which appliances are available.',
    requirementContactTitle: 'Context-dependent interaction',
    requirementContactBody: 'Adjust the base, body, or hand as contact and geometry change. In surface finishing, tool contact must follow the shape and extent of the work surface.',
    requirementOperationTitle: 'Sustained operation',
    requirementOperationBody: 'Assess throughput, safety, recovery from interruptions, and how often people must intervene during ongoing work.',
    conclusionTitle: 'Conclusion',
    conclusionBody: "Opening a door shows how a decision made early can limit what happens later. Where the robot stops determines what it can reach, the pull changes its balance, and the next camera view may reveal a need to replan. Measuring each stage helps explain where coordination enables a robot to work reliably over time.",
    citationDraftNote: 'Draft citation. The author list and publication identifier are pending.',
    thDomain: 'Application',
    thSystem: 'Robot / System',
    thDemoTask: 'Demonstrated Task',
    thReadiness: 'Status',
    s5Title: "Open Challenges and Future Directions",
    plateTitle: "FIG. 01 — OVERVIEW",
    generalTitle: "Generalist Agents or Robotics Specialists?",
    generalLead: "If a model must coordinate the base and arms, can it rely on tools and code, or should it learn to predict actions alongside language? A robot-trained model can still emit text commands, and a generalist can call a learned policy.",
    toolHead: "How much do the tools contribute?",
    toolBody: "In the PLAMI simulation study, an agent using the full tool set succeeded in 68% of trials. Adding a learned policy raised success to 80%. Keeping the policy but removing direct agent control reduced it to 52%.",
    policyHead: "What does action pretraining change?",
    policyBody: "Ora can encode a short bimanual motion in five tokens for execution at 30 Hz. In a separate long-horizon study with matched downstream training, π1 completed 9.8 tasks per hour. With a similarly sized Qwen3-VL backbone in its place, throughput fell to 3.4.",
    generalNote: "These experiments ask different questions. Control interfaces, inference time and training data all influence the outcome, so these results cannot isolate the contribution of base–arm coordination.",
    dataTitle: "Data Acquisition and Processing",
    dataLead: "A recording of someone carrying a tray contains a route, a grip and the moment the person slows down. Which of those signals can a robot learn from? The answer depends on the recording equipment and on how the streams are aligned.",
    tabSources: "Data Sources",
    tabPipeline: "Data Processing",
    sourcesBody: "Human video covers a wide range of settings. Wearable sensors add hand, body and contact measurements. Teleoperation records the robot’s own commands and responses. Simulation can repeat rare events and expose the full scene state.",
    processBody: "When wheels slip, the base travels less than the command suggests. Align commands with measured motion before reconstructing and retargeting a trajectory. A clip with unreliable action labels may still teach the robot what a successful grasp looks like.",
    s3Title: "Observation and Action Representations",
    s3Lead: "The head camera can locate a cup across a room. The wrist camera can show whether the fingers have reached its rim. As the robot turns, it needs to remember where the cup was and relate those earlier views to its current pose.",
    tabRepr: "Action Parameterization",
    tabFrames: "Reference Frames",
    tabEncoding: "Action Encoding",
    actionBody: "A policy may specify joint targets directly or describe where a hand should go. With a hand target, the whole-body controller must decide how much to extend the arm, lean the torso or move the base.",
    frameBody: "Two cups can start in different places and still share a goal in the world frame. A tray stays level as the base tilts uphill. When pouring, the pitcher’s motion relative to the mug matters even if both hands move together. Choosing a frame determines which motion remains visible.",
    encodingBody: "An action sequence can specify absolute targets, offsets from the starting pose or changes at each step. Timing matters too. A slower base may need its command earlier so the hand and base reach their targets together.",
    performanceTitle: "Performance on Mobile Manipulation Benchmarks",
    performanceBody: "The survey compares seven capabilities in simulation. Only long-horizon planning, memory and instruction generalization report results for both agent-based and non-agent-based methods. In the 2026 BEHAVIOR-1K Challenge, the top entries in those two groups completed 48.2% and 41.2% of full tasks. On EBench Instruction the order reversed, at 44.6% and 60.0%.",
    coverageTitle: "Evaluation Metrics",
    coverageBody: "All 39 benchmarks measure success, 21 track partial progress and 4 measure stability. Choose a category to see its individual metrics, then filter by robot type to compare coverage.",
    thSetting: "Setting",
    thYear: "Year",
    paperVersion: "Paper figure",
    interactiveVersion: "Interactive comparison",
    thAdapt: "Adaptability",
    metricOverview: "Overview",
    metricGroup: "Metric category",
    thAcc: "Accuracy",
    industryTitle: "Representative Applications and Demonstrations",
    industryBody: '<a href="#applications">Appendix B</a> lists 40 application records across everyday services, professional operations and dynamic interaction. The reported settings include 23 demonstrations, 10 field trials and 7 deployments.',
    fig1Cap: "Three ways to open a door introduce the survey’s questions. When is coordination essential, how can a robot achieve it, and how do we measure the benefit?",
    fig2Cap: "Time runs from left to right and from each branch’s trunk to its tip. Colors and dots show which planning, acting and controlling functions each method addresses.",
    fig2Lbl: "Fig. 2.",
    timelineHint: "Hover any paper to preview · click for details, or ⌘/Ctrl-click to open directly.",
    industryTimelineHint: "Hover a release to preview · click for details, or ⌘/Ctrl-click to open the source.",
    industrySwipeHint: "Swipe horizontally to explore · tap a release for details.",
    tlClickHintMac: "Click for details · ⌘-click to open source ↗",
    tlClickHintWin: "Click for details · Ctrl-click to open source ↗",
    tlZoom: "Inspect full resolution",
    fig3Cap: "Planners and agents choose subtasks, policies produce motion targets, and model-based, learned or hybrid controllers use feedback to execute them.",
    fig3Lbl: "Fig. 3.",
    fig4Cap: "An agent can write motion code, a policy can reason about a subtask, and a controller can allocate motion across the body.",
    fig4Lbl: "Fig. 4.",
    bexpAll: "Overview",
    bexpPause: "Pause",
    bexpPlay: "Play",
    bexpPlayAll: "Play all",
    bexpReplay: "Replay expansion animation",
    bexpZoom: "Inspect static figure",
    bexpBackAll: "← All three",
    bexpPhaseBase: "Conventional layers",
    bexpPhaseAgent: "1/3 · Planning ↓",
    bexpPhasePolicy: "2/3 · Policy ↑",
    bexpPhaseController: "3/3 · Controller ↑",
    bexpPhaseFull: "All boundaries expanded",
    bexpClickHint: "Inspect example",
    fig5Cap: "A generalist can specify motion through tools or code. A specialist can generate actions directly and reason about tasks. Both can draw on learned skills.",
    fig5Lbl: "Fig. 5.",
    fig6Cap: "Pyramid width indicates potential collection scale. The radar chart compares five properties qualitatively. The four sources link to Tables A.1–A.4 in the paper.",
    fig6Lbl: "Fig. 6.",
    fig7Cap: "Cameras provide visual observations. Instrumented grippers, gloves and body trackers add motion and contact signals. Camera-only recordings belong to the human video category.",
    fig7Lbl: "Fig. 7.",
    fig8Cap: "Seven steps from filtering and synchronization to 3D reconstruction, motion adaptation, signal checks, annotation and final validation.",
    fig8Lbl: "Fig. 8.",
    fig9Cap: "Joint-space and task-space commands for the head, torso, arms, hands and base can be sent directly or through a whole-body controller.",
    fig9Lbl: "Fig. 9.",
    fig10Cap: "Five frames reveal different constraints. A world frame preserves the shared goal, a base frame shows compensation, a gripper frame isolates pouring, a hinge frame aligns door arcs and a camera frame reveals the direction of reach.",
    fig10Lbl: "Fig. 10.",
    fig11Cap: "The choice of target, command timing and continuous, discrete or latent encoding changes the sequence a policy learns.",
    fig11Lbl: "Fig. 11.",
    fig12Cap: "Dots show the top five entries per setting. Dashed and solid lines trace the leading agent and non-agent results. An open circle at zero or an empty bar means a result was unreported. Compare ranks within each setting.",
    fig12Lbl: "Fig. 12.",
    fig13Cap: "Selected industry releases from 2022 to 2026. Release dates alone give no measure of deployment scale.",
    fig13Lbl: "Fig. 13.",
    fig14Cap: "The examples span everyday services, professional operations and dynamic interaction. Table B.1 records the reported operating conditions for each system.",
    fig14Lbl: "Fig. 14.",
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
    greetMorphi: '单击切换墨奇的表情，双击或按 Shift+Enter 和墨奇打招呼。',
    morphiExpressions: ['笑眯眯', '眨眼', '星星眼', '惊讶', '害羞', '好奇', '气鼓鼓', '泪汪汪', '打哈欠'],
    coverIndex: "研究综述 · 2026 年 12 月 19 日",
    coverArt: '从左到右依次为轮式移动操作机器人、搭载机械臂的四足机器人、双足人形机器人和轮腿混合机器人。',
    coverTitleMain: '移动操作综述',
    coverTitleSub: '从全身协调看规划、动作生成与实时控制',
    coverAffil: "<span>武汉大学</span> <span>复旦大学</span> <span>香港大学</span> <span>威斯康星大学麦迪逊分校</span> <span>新加坡国立大学</span> <span>同济大学</span> <span>清华大学</span>",
    btnAbstract: '摘要',
    abstractBody: "机器人站在哪里，决定了手能做什么。反过来，手要完成的动作也会决定身体该怎么移动。开门时，机器人可以先选好站位，让把手始终在臂展之内，也可以边拉边退。这个选择由谁来做？我们以轮式、足式和混合构型机器人为例，讨论规划智能体、学习策略与全身控制器如何分担协调任务，分析数据与表示如何保留动作之间的时序和空间关系，再结合评测和部署案例，考察机器人能否长期稳定地与环境交互。",
    btnCode: 'GitHub',
    plateHint: '点击插图全屏缩放查看',
    modeFixed: '固定基座',
    modeSeq: '先走后抓',
    modeCoord: '车臂协同',
    s1Title: "引言",
    backgroundTitle: "研究背景",
    s1P1: "切换下方三种方式，观察门把手与机械臂可达范围的关系。起点没选好，门才开了一点，手就够不到了。换个站位，机器人可以原地把门拉开一条缝。要把门拉得更开，底盘可以一边后退一边转向，给门板让路，同时让手臂始终够得着把手。",
    s1P2: "轮式移动操作机器人、四足机器人、双足人形机器人和轮腿混合机器人都面临以下三个问题。",
    q1Head: "何时需要协调？",
    q1Body: "从开始到结束，机器人能否站在同一个位置看清目标、够到目标？",
    q2Head: "怎样实现协调？",
    q2Body: "站在哪里、何时移动、接触后如何调整，分别由谁决定？",
    q3Head: "协调带来哪些收益？",
    q3Body: "机器人能否更快完成任务，减少危险接触，或在打滑后恢复动作？",
    s2Title: "移动与操作之间的协调机制",
    s2Mechanisms: "各功能层的协调机制",
    s2Lead: "选择一个任务，看看机器人从接近目标到接触后调整动作，每一步都要做哪些决定。",
    s2StacksTitle: "一个模块可以跨越多个功能层",
    s2StacksLead: "如果策略只给出手部轨迹，控制器就要决定底盘何时移动。如果策略连底盘轨迹也给定了，这个决定就由策略做出。要判断谁在协调车和臂，可以先看上游模块指定了什么，又留下了哪些选择。",
    s2TimelineTitle: "移动操作研究进展",
    s2TimelineLead: "规划（Planning）、动作生成（Acting）与实时控制（Controlling）合称 PAC。规划选择子任务和可行的接近方式，动作生成为身体各部分给出运动目标，实时控制根据反馈调整运动。同一个模型可以承担其中多项功能。",
    datasetsTitle: "附录 A · 补充数据集目录",
    applicationsTitle: "附录 B · 补充应用目录",
    tableB1: "表 B.1",
    applicationsCaption: "不同应用领域的代表性移动操作演示。",
    noApplications: "没有符合条件的记录，请切换应用领域或部署状态。",
    datasetCount: count => `${count} 条记录`,
    datasetSources: {
      'Human Videos': { label: '人类视频', hint: '人与物体的交互' },
      'Sensorized Demonstrations': { label: '传感器示范', hint: '手持传感器 · 夹爪位姿' },
      'Robot Teleoperation': { label: '机器人遥操作', hint: '关节状态 · 底盘指令' },
      'Simulation Data': { label: '仿真数据', hint: '仿真状态 · 专家轨迹' },
    },
    datasetsNote: "选择来源展开记录，点击数据集名称查看出处。规模按原作者报告的版本统计，可能包括静止片段。✓ 表示提供，✗ 表示缺失，? 表示待核实，— 表示未报告或未核实，† 表示分项相加，≈ 表示约数。",
    s4Title: "基准与评测",
    applicationsSectionTitle: "应用进展与新兴需求",
    s4Lead: "两台机器人都把杯子放到了同一层架子上，其中一台却绕了远路，还碰倒了旁边的玻璃杯。哪些基准能区分这两次执行？如果换个架子，结果又会怎样？",
    legExplicit: "已覆盖",
    legNone: "未报告",
    thEmb: '本体',
    thBench: '基准',
    thBenchTasks: '任务数',
    thBenchScenes: '场景数',
    thComp: '完成度',
    thEff: '效率',
    thSafe: '安全',
    benchNote: "表 1 包含五类共 11 项指标。只要定义或报告了其中一项，就视为覆盖该类，部分指标只针对特定任务。S 表示仿真，R 表示实机，S+R 表示两者都有。ᶠ 按类别计数，— 表示未报告。",
    industryEvidenceNote: "演示在受控环境中进行，现场试验在实际作业环境中开展，已部署表示投入日常使用。这里的状态描述使用场景，无法直接衡量自主程度或协调能力。",
    applicationRequirementsTitle: '新兴应用需求',
    requirementWorkflowTitle: '组织完整工作流程',
    requirementWorkflowBody: '当物品、资源和工作空间变化时，机器人要持续围绕工作目标调整任务。以洗衣为例，它需要判断哪些衣物待处理、哪些设备可用。',
    requirementContactTitle: '适应具体场景的物理交互',
    requirementContactBody: '随着接触和几何条件变化，机器人需要调整底盘、机身或末端动作。例如做表面加工时，工具要沿着工件表面的形状与范围保持可行接触。',
    requirementOperationTitle: '维持连续运行',
    requirementOperationBody: '评估应覆盖持续作业的吞吐量、安全性、中断后的恢复能力，以及需要人工干预的频率。',
    conclusionTitle: '结论',
    conclusionBody: "回到开门的例子。最初的站位决定手臂能伸到哪里，拉门时的受力会改变身体平衡，新的视角又可能让机器人重新规划。把这些环节分开观察，才能解释全身协调在哪一步发挥了作用，以及怎样让机器人长期可靠地工作。",
    citationDraftNote: '以下为草稿引用，作者名单和正式发表编号待补。',
    thDomain: '应用场景',
    thSystem: '机器人 / 系统',
    thDemoTask: '演示任务',
    thReadiness: '部署状态',
    s5Title: "开放挑战与未来方向",
    plateTitle: "图 1　移动操作中的全身协调",
    generalTitle: "通用智能体还是机器人专用模型？",
    generalLead: "当模型需要同时协调底盘和手臂时，调用工具、编写程序是否足够？还是需要像学习语言一样，直接学习预测动作？用机器人数据训练过的模型也可以输出文本指令，通用智能体也可以调用学习得到的策略。",
    toolHead: "工具和智能体分别贡献了什么？",
    toolBody: "PLAMI 的仿真实验中，智能体使用完整工具集时成功率为 68%，加入学习策略后升至 80%。保留策略、移除智能体的直接控制后，成功率降至 52%。",
    policyHead: "动作预训练改变了什么？",
    policyBody: "Ora 用 5 个词元表示一小段双臂动作，以 30 Hz 执行。另一项针对 π1 的长程任务实验保持下游动作训练一致，采用动作原生预训练时每小时成功 9.8 次，换用规模相近的 Qwen3-VL 骨干后为 3.4 次。",
    generalNote: "两组实验回答的问题不同。控制接口、推理耗时和训练数据都会影响结果，因此这些数字无法单独说明底盘与手臂协调带来了多少收益。",
    dataTitle: "数据采集与处理",
    dataLead: "一段端托盘走路的视频记录了人走过的路线、握住托盘的姿势和放慢脚步的时刻。机器人能从中学到什么，取决于采集设备记录了哪些信号，以及这些信号能否在时间和空间上对齐。",
    tabSources: "数据来源",
    tabPipeline: "数据处理",
    sourcesBody: "人类视频覆盖的场景丰富。佩戴传感器可以进一步测量手部、身体和接触状态。遥操作能记录机器人收到的指令和实际响应。仿真则能反复生成罕见情形，并提供完整的场景状态。",
    processBody: "车轮打滑时，底盘的实际位移小于指令预期。重建和迁移动作轨迹前，需要先对齐控制指令与实测运动。即使一段视频的动作标签不够可靠，它仍可用来学习成功抓握时的视觉特征。",
    s3Title: "观测与动作表示",
    s3Lead: "头部相机能在房间另一端找到杯子，腕部相机能看清手指是否碰到了杯沿。机器人转身时，还需要记住杯子原来的位置，并把之前看到的画面与当前位姿对应起来。",
    tabRepr: "动作参数化",
    tabFrames: "参考系",
    tabEncoding: "动作编码",
    actionBody: "策略可以直接给出各关节的目标，也可以只指定手要到哪里。只给定手部目标时，全身控制器还得决定手臂要伸多远、躯干要前倾多少、底盘要不要向前移动。",
    frameBody: "两只杯子的起点不同，在世界坐标系中却能共享一个放置目标。上坡时底盘倾斜，托盘仍要保持水平。倒水时，两只手可能一起移动，此时更值得关注的是壶嘴相对杯口的运动。参考系的选择决定了哪些运动会保留下来。",
    encodingBody: "一段动作可以写成绝对目标、相对起始位姿的偏移，或相邻时刻的增量。时序也很重要。如果底盘响应慢，就需要提前发出指令，才能让底盘和手臂同时到位。",
    performanceTitle: "移动操作基准上的表现",
    performanceBody: "论文比较了七项仿真能力，其中只有长程规划、记忆和指令泛化同时报告了智能体与非智能体两组结果。2026 年 BEHAVIOR-1K 挑战赛中，两组最佳方法的完整任务成功率分别为 48.2% 和 41.2%。在 EBench 指令泛化评测中，领先顺序反转，两组分别为 44.6% 和 60.0%。",
    coverageTitle: "评测指标",
    coverageBody: "39 个基准都报告成功情况，21 个记录中间进度，只有 4 个衡量稳定性。选择指标类别可以查看细项，再按机器人类型筛选，比较各基准的覆盖范围。",
    thSetting: "环境",
    thYear: "年份",
    paperVersion: "论文原图",
    interactiveVersion: "互动对比",
    thAdapt: "适应性",
    metricOverview: "总览",
    metricGroup: "指标类别",
    thAcc: "准确性",
    industryTitle: "代表性应用与演示",
    industryBody: '<a href="#applications">附录 B</a> 收录了日常服务、专业作业和动态交互三个领域的 40 条应用记录，其中包括 23 条演示、10 条现场试验和 7 条实际部署。',
    fig1Cap: "从三种开门方式出发，讨论何时需要全身协调、怎样实现协调，以及如何衡量实际收益。",
    fig2Cap: "时间从左到右推进，每条分支内从主干向末端排列。底色与彩色圆点标出每种方法涉及的规划、动作生成与实时控制功能。",
    fig2Lbl: "图 2",
    timelineHint: "悬停任意论文卡片可高亮预览，点击查看详情，按住 ⌘/Ctrl 点击直达原文。",
    industryTimelineHint: "悬停预览，点击发布条目查看详情，按住 ⌘/Ctrl 点击直达原文。",
    industrySwipeHint: "左右滑动浏览时间线，轻点条目查看详情。",
    tlClickHintMac: "点击查看详情与 BibTeX · ⌘+点击直达原文 ↗",
    tlClickHintWin: "点击查看详情与 BibTeX · Ctrl+点击直达原文 ↗",
    tlZoom: "全屏缩放查看原图",
    fig3Cap: "规划器和智能体选择子任务，策略生成运动目标，基于模型、学习或两者结合的控制器利用反馈执行动作。",
    fig3Lbl: "图 3",
    fig4Cap: "智能体可以写程序生成动作，策略可以推理下一步子任务，控制器也可以决定身体各部分如何分担运动。",
    fig4Lbl: "图 4",
    bexpAll: "全览",
    bexpPause: "暂停",
    bexpPlay: "播放",
    bexpPlayAll: "播放全览",
    bexpReplay: "重播边界扩展动画",
    bexpZoom: "查看静态原图（全屏缩放）",
    bexpBackAll: "← 返回三向全览",
    bexpPhaseBase: "传统三层边界",
    bexpPhaseAgent: "1/3 · 规划层下探 ↓",
    bexpPhasePolicy: "2/3 · 策略层上探 ↑",
    bexpPhaseController: "3/3 · 控制层上探 ↑",
    bexpPhaseFull: "三向边界扩展",
    bexpClickHint: "点击查看案例",
    fig5Cap: "通用智能体通过工具或程序指定运动，专用模型可以直接生成动作并推理任务步骤。两种方案都可以利用学习得到的技能。",
    fig5Lbl: "图 5",
    fig6Cap: "金字塔宽度表示潜在采集规模，雷达图定性比较五项特征。四类来源对应论文附录表 A.1 至 A.4。",
    fig6Lbl: "图 6",
    fig7Cap: "相机提供视觉观测，手持夹爪、手套与身体追踪设备补充运动和接触信号。仅用相机拍摄的示范归入人类视频。",
    fig7Lbl: "图 7",
    fig8Cap: "从筛选、时序对齐、三维重建、动作适配到信号检查、标注和最终验证，七个步骤将原始记录转化为训练样本。",
    fig8Lbl: "图 8",
    fig9Cap: "头部、躯干、双臂、手和底盘的动作可以在关节空间或任务空间表示，再交给相应的执行器或全身控制器。",
    fig9Lbl: "图 9",
    fig10Cap: "五种参考系各自突出不同约束。世界系保留共同目标，底盘系显示手臂补偿，夹爪系突出倒水的相对运动，铰链系对齐门把手轨迹，相机系显示伸手方向。",
    fig10Lbl: "图 10",
    fig11Cap: "目标的定义、指令发送的时机，以及连续、离散或潜在编码的选择，共同决定策略要学习的动作序列。",
    fig11Lbl: "图 11",
    fig12Cap: "圆点表示每个设置下的前五名，虚线与实线分别连接智能体和非智能体的最佳结果。零点空心圆或空白柱表示该组未报告结果，排名只在同一设置内可比。",
    fig12Lbl: "图 12",
    fig13Cap: "2022 至 2026 年的代表性产业发布。仅凭发布时间无法判断实际部署规模。",
    fig13Lbl: "图 13",
    fig14Cap: "应用涵盖日常服务、专业作业与动态交互。附录表 B.1 逐项列出各系统公开报告的使用情况。",
    fig14Lbl: "图 14",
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
    labelZh: '开门',
    layers: {
      Planning: {
        en: 'Chooses approach side so the open door does not block subsequent inner access, and replans stance if unreachable.',
        zh: '提前决定从哪一侧停靠（避免打开外门后挡住后续操作），若站位不可达则触发重规划。',
        mechEn: 'Explicit TAMP & lookahead · Stance feasibility scoring',
        mechZh: '显式 TAMP 与多步前瞻 · 可达停靠位姿打分',
        papers: ['jiao2025smmp', 'ch3ref02', 'ch3ref06', 'ch3v2ref186']
      },
      Acting: {
        en: 'Outputs synchronized pulling and base-retreat actions (or a world-frame handle trajectory) adapting to door angle.',
        zh: '依据视觉观测联合输出“拉门 + 底盘后撤/转向”动作块，或预测世界系手柄轨迹。',
        mechEn: 'Joint base–arm policies · Trajectory world models',
        mechZh: '车臂联合策略 · 轨迹世界模型择优',
        papers: ['fu2025mobilealoha', 'yang2024harmonicmm', 'chen2026mopa', 'ch3ref21']
      },
      Controlling: {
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
    labelZh: '整理厨房',
    layers: {
      Planning: {
        en: 'Sequences multi-room skills (clear table → load dishwasher), plans waypoint chains, and updates spatial/process memory.',
        zh: '将高层指令拆解为多房间技能链，联合优化多站点停靠并持续维护空间与过程记忆。',
        mechEn: 'VLM task agents · 3D interaction chains · Spatial memory',
        mechZh: 'VLM 任务智能体 · 3D 交互链 · 空间记忆',
        papers: ['ichter2023saycan', 'liu2024okrobot', 'ch3ref07', 'ch3ref08']
      },
      Acting: {
        en: 'Executes visually guided clearing, crouching, and bimanual loading via mobile VLAs or world-action models.',
        zh: '基于多视角视觉与子目标，通过移动 VLA 或世界动作模型输出协调的躯干、双臂与底盘动作。',
        mechEn: 'Mobile VLAs · World-action models',
        mechZh: '移动 VLA · 世界动作模型',
        papers: ['pi2025pi05', 'figure2026helix02', 'jiang2026wholebodyvla', 'fan2026mobilewam']
      },
      Controlling: {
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
    labelZh: '抓取被遮挡的物体',
    layers: {
      Planning: {
        en: 'Detects blocking geometry, inserts an obstacle-clearing step, or switches to another reachable object satisfying the goal.',
        zh: '当几何约束回传当前目标无可行站位时，插入移障步骤或改选同类可达物体。',
        mechEn: 'Constraint-coupled TAMP · Feasible-stance revision',
        mechZh: '几何约束回传规划 · 可行站位修正',
        papers: ['ch3ref02', 'ch3ref08', 'ch3v2ref186', 'ch3v2ref181']
      },
      Acting: {
        en: 'Actively adjusts gaze/head viewpoint to resolve occlusion while conditioning arm predictions on base motion.',
        zh: '主动调节头部视角消除遮挡，并让手臂动作预测显式条件化于底盘运动趋势。',
        mechEn: 'Active gaze · Cross-branch motion conditioning',
        mechZh: '主动视角控制 · 车臂双向条件化',
        papers: ['xu2026hommi', 'ch3ref13', 'sec4liu2026incom', 'chen2025acdit']
      },
      Controlling: {
        en: 'Exploits kinematic redundancy (torso pitch/yaw, leg posture) to reach around clutter without violating joint or collision limits.',
        zh: '利用躯干俯仰偏航与下肢姿态等冗余自由度绕开杂物，严格满足关节限位与无碰撞约束。',
        mechEn: 'Posture-aware WBC interfaces',
        mechZh: '姿态感知全身控制接口',
        papers: ['ch3v2ref184', 'fu2023deepwholebody', 'ch3ref31']
      }
    }
  },
  {
    id: 'cart',
    labelEn: 'Push Heavy Load',
    labelZh: '推拉重物',
    layers: {
      Planning: {
        en: 'Plans payload-aware corridors and selects keyframes or hand–body coupling modes (hand fixed in space vs. following torso).',
        zh: '按负载包络规划通行走廊，并选择关键帧或“手固定空间 / 手随躯干”等协同模式。',
        mechEn: 'Keyframe selection · Hand–body mode orchestration',
        mechZh: '关键帧调度 · 手身耦合模式选择',
        papers: ['ch3ref08', 'dyna2026dyna21']
      },
      Acting: {
        en: 'Generates synchronized locomotion velocity, torso posture, and contact-aware bimanual trajectories using force/tactile cues.',
        zh: '融合力与触觉历史观测，同步生成行进速度、躯干姿态与双臂接触轨迹。',
        mechEn: 'Contact-aware & multi-frame policies',
        mechZh: '接触感知与多坐标系策略',
        papers: ['sec4jang2026wtumi', 'sec4wang2026mof', 'dyna2026dyna21']
      },
      Controlling: {
        en: 'Estimates hand loading and gait disturbances online to regulate leg, waist, and arm forces without internal hand fighting or tipping.',
        zh: '在线估计双臂载荷与步态扰动，协调腰腿与双臂施力，避免双手内耗抵消或机身倾倒。',
        mechEn: 'Force-aware WBC · Closed-loop gait response MPC',
        mechZh: '力感知全身控制 · 闭环步态响应 MPC',
        papers: ['zou2026forpc', 'ch3ref34', 'ma2022combining']
      }
    }
  }
];

const BOUNDARY_TRENDS = [
  {
    id: 'agent', tabEn: 'Planning agent', tabZh: '规划智能体',
    dirEn: 'Planning → Acting', dirZh: '规划 → 动作生成', arrow: '↓',
    titleEn: 'A program can close the loop', titleZh: '让程序根据反馈调整动作',
    en: 'In OpenRUA, an agent writes a feedback loop for opening a drawer. After each short pull the program checks finger separation and hand displacement. It stops if the grip slips or the hand stalls, without waiting for another model call.',
    zh: '在 OpenRUA 中，智能体编写一段拉抽屉的反馈程序。每拉一小段，程序就检查夹爪开度和手沿拉动方向的位移。一旦抓握松脱或手不再前进，程序就能直接停下，无需再次调用模型。',
    papers: ['chu2026openrua', 'song2026mobilerua', 'tang2026pear']
  },
  {
    id: 'policy', tabEn: 'Learned policy', tabZh: '学习策略',
    dirEn: 'Acting → Planning', dirZh: '动作生成 → 规划', arrow: '↑',
    titleEn: 'A policy can revise a plan', titleZh: '策略也能修改计划',
    en: 'In π0.5 one model selects subtasks at a slower rate and generates arm and base actions at a faster rate. With short-term visual memory, π0.6-MEM can recall an unsuccessful attempt and reverse the direction of a refrigerator-door pull.',
    zh: 'π0.5 用同一个模型以较低频率选择子任务，以较高频率生成车臂动作。π0.6-MEM 还能通过短期视觉记忆回顾失败的尝试，改变拉冰箱门的方向。',
    papers: ['pi2025pi05', 'torne2026mem', 'cai2026tau0vla']
  },
  {
    id: 'controller', tabEn: 'Whole-body controller', tabZh: '全身控制器',
    dirEn: 'Controlling → Acting', dirZh: '实时控制 → 动作生成', arrow: '↑',
    titleEn: 'One hand target leaves several ways to move', titleZh: '给定手部目标，身体仍有多种走法',
    en: 'The controller can extend an arm, lean the torso or take a step. HoMeR uses constrained inverse kinematics to coordinate the arm and base. UMI-on-Legs learns how to coordinate the arm and legs.',
    zh: '为了把手送到指定位置，控制器可以伸臂、前倾或迈步。HoMeR 用带约束的逆运动学协调手臂和底盘，UMI-on-Legs 则通过学习协调手臂和腿。',
    papers: ['sundaresan2026homer', 'ha2025umionlegs', 'li2026polymorphwbc', 'nai2026wholebodyumi']
  }
];

const CHALLENGES = [
  {
    id: "c1",
    num: "01",
    titleEn: "Long-horizon spatiotemporal coordination",
    titleZh: "长程时空协调",
    qEn: "Will this placement block a later approach?",
    qZh: "现在放下物品，会不会挡住下一步的路？",
    nowEn: "The robot can choose a collision-free place to set an object down.",
    nowZh: "机器人可以选择一个不会碰撞的地方放下物品。",
    gapEn: "The object may block the only path to a shelf several steps later.",
    gapZh: "这个位置却可能挡住几步之后接近货架的唯一路线。",
    dirEn: "Compare equally easy placements that leave different numbers of feasible approaches. Can the planner recognize when only one remains?",
    dirZh: "对比放置难度相同、后续可行路线数量不同的方案，检验规划器能否识别最后一条可行路线。",
    papers: ["kaelbling2013integrated", "sec4jauhri2024actpermoma", "sec4liu2025dynamem"]
  },
  {
    id: "c2",
    num: "02",
    titleEn: "Whole-body contact and dynamic coordination",
    titleZh: "全身接触与动态协调",
    qEn: "Can the robot keep pulling while it takes a step?",
    qZh: "迈步时，机器人还能持续拉动车吗？",
    nowEn: "A robot may be able to sustain the required force in both the starting and ending stances.",
    nowZh: "机器人在起始和结束站姿下都可能提供足够的拉力。",
    gapEn: "Unloading one foot changes the support available to resist the pull.",
    gapZh: "抬脚前的重心转移会改变支撑条件，机器人可能在迈步时失衡。",
    dirEn: "Track grip, contact forces and balance throughout the transition between stances.",
    dirZh: "在两种站姿的过渡过程中持续测量抓握、接触力和平衡状态。",
    papers: ["sleiman2023versatile", "ciebielski2025task", "zou2026forpc"]
  },
  {
    id: "c3",
    num: "03",
    titleEn: "Safe coordination under uncertainty",
    titleZh: "不确定条件下的安全协调",
    qEn: "Is there time to pause and look again?",
    qZh: "机器人来得及停下来重新观察吗？",
    nowEn: "A robot can pause to inspect a fixture before inserting a part.",
    nowZh: "插入零件之前，机器人可以先停下来检查夹具。",
    gapEn: "Holding a spring-loaded door open already requires force. Waiting can leave little capacity to resist a disturbance.",
    gapZh: "撑住带回弹力的门需要持续用力，等待期间机器人可能难以应对额外扰动。",
    dirEn: "Compare immediate feedback with slower replanning under varying contact loads and inference delays.",
    dirZh: "改变接触负载和推理延迟，比较即时反馈与重新规划各自适用的条件。",
    papers: ["chu2026openrua", "song2026mobilerua", "mmencrtc"]
  },
  {
    id: "c4",
    num: "04",
    titleEn: "Representing coordination across embodiments",
    titleZh: "跨本体的协调表示",
    qEn: "What should transfer to a robot with a different body?",
    qZh: "换一台机器人，示范中的什么信息应该保留？",
    nowEn: "A hinge constrains the motion of a lid regardless of the robot holding it.",
    nowZh: "无论哪种机器人开盖，铰链都会约束盖子的运动。",
    gapEn: "Copying the demonstrator’s posture may put the lid beyond the new robot’s reach.",
    gapZh: "照搬示范者的姿态，可能使新机器人的手够不到盖子。",
    dirEn: "Hold the task geometry fixed and test how different bodies choose their stance and arm motion.",
    dirZh: "固定任务几何约束，检验不同本体如何选择站位与手臂动作。",
    papers: ["xu2026hommi", "sec4doshi2025crossformer"]
  },
  {
    id: "c5",
    num: "05",
    titleEn: "Data scaling and continual learning",
    titleZh: "数据扩展与持续学习",
    qEn: "Who corrected the wrist as the base turned?",
    qZh: "底盘转弯时，谁修正了手腕姿态？",
    nowEn: "A recording can show the wrist adjusting as the robot moves.",
    nowZh: "记录可以显示机器人移动时手腕如何调整。",
    gapEn: "An operator, policy or controller may have supplied the correction. A trajectory alone cannot distinguish them.",
    gapZh: "操作者、策略或控制器都可能作出修正。单看轨迹无法判别修正的来源。",
    dirEn: "Log commands, measured motion and interventions together. Test whether added data reduces recurring errors.",
    dirZh: "同步记录控制指令、实测运动与人工干预，检验新增数据能否减少重复错误。",
    papers: ["fu2025mobilealoha", "m4m", "nav4manip"]
  },
  {
    id: "c6",
    num: "06",
    titleEn: "Evaluating mobility–manipulation coordination",
    titleZh: "评测移动与操作的协调能力",
    qEn: "Does this task actually require coordination?",
    qZh: "任务本身能否测出协调能力？",
    nowEn: "Many benchmarks require a robot to navigate and then grasp an object.",
    nowZh: "许多基准要求机器人先导航，再抓取物体。",
    gapEn: "If almost every nearby stance permits a grasp, success says little about how the robot chose its approach.",
    gapZh: "如果附近几乎所有站位都能抓取成功，就很难从结果判断机器人有没有提前考虑操作需求。",
    dirEn: "Change the range of feasible approaches while holding the robot and task goal fixed. Record where each attempt fails.",
    dirZh: "保持机器人和目标不变，逐步缩小可行的接近范围，记录每次尝试在哪一步失败。",
    papers: ["sec5zhu2026locoman", "yenamandra2023homerobot"]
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

function startDoorLoop() {
  cancelAnimationFrame(state.simAnimId);
  const start = performance.now();
  const motionMs = 2200;
  const holdMs = 800;
  function tick(now) {
    const elapsed = (now - start) % (motionMs + holdMs);
    const t = Math.min(1, elapsed / motionMs);
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    if (eased !== state.simT) renderDoorSim(eased);
    state.simAnimId = requestAnimationFrame(tick);
  }
  renderDoorSim(0);
  state.simAnimId = requestAnimationFrame(tick);
}

/* ---------- §3 Coordination mechanisms ---------- */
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
    `<button type="button" class="sel-btn ${sc.id === state.activeScenario ? 'active' : ''}" aria-pressed="${sc.id === state.activeScenario}" data-sc="${sc.id}">${esc(isZh ? sc.labelZh : sc.labelEn)}</button>`
  ).join('');
  tabs.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.activeScenario = b.dataset.sc;
    renderScenarios();
  }));

  const sc = SCENARIOS.find(s => s.id === state.activeScenario) || SCENARIOS[0];
  const meta = [
    { key: 'Planning', dot: 'dot-s2', nameEn: 'Planning', nameZh: '规划' },
    { key: 'Acting', dot: 'dot-s1', nameEn: 'Acting', nameZh: '动作生成' },
    { key: 'Controlling', dot: 'dot-s0', nameEn: 'Controlling', nameZh: '实时控制' }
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

/* ---------- §2 Animated Boundary Expansion Diagram (Fig. 4) ---------- */
const BEXP_CYCLE_MS = 5350;
const prefersReducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = v => Math.max(0, Math.min(1, v));
const easeInOutCubic = t => (t < 0.5 ? 4 * t * t * t : 1 - ((-2 * t + 2) ** 3) / 2);
const easeOutCubic = t => 1 - ((1 - clamp01(t)) ** 3);
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

function paintBoundaryExp(p, q, r, focus = 'all') {
  boundaryAnim.p = p;
  boundaryAnim.q = q;
  boundaryAnim.r = r;

  const svg = document.getElementById('boundaryExpSvg');
  if (!svg) return;
  svg.dataset.focus = focus;

  // Equal 3-band baseline (y=136, y=278) smoothly morphing into paper Fig. 4 proportions (y=108, y=306)
  const topShift = Math.max(p, q);
  const midInvade = Math.max(p, r);
  const yTopNum = 136 - 28 * topShift;
  const yBotNum = 278 + 28 * r;
  const yANum = yTopNum + 86 * p;
  const yPNum = yTopNum - 86 * q;
  const yCNum = yBotNum - 86 * r;

  const yTop = yTopNum.toFixed(2);
  const yBot = yBotNum.toFixed(2);
  const yA = yANum.toFixed(2);
  const yP = yPNum.toFixed(2);
  const yC = yCNum.toFixed(2);

  const dTop = `M5 ${yTop}H304 C345 ${yTop} 324 ${yA} 374 ${yA} H675 C727 ${yA} 703 ${yTop} 745 ${yTop} C785 ${yTop} 761 ${yP} 813 ${yP} H1078 C1133 ${yP} 1104 ${yTop} 1155 ${yTop}`;
  const dBot = `M5 ${yBot}H304 C345 ${yBot} 324 ${yC} 374 ${yC} H726 C778 ${yC} 754 ${yBot} 796 ${yBot} H1155`;

  document.getElementById('bexpFillTop').setAttribute('d', `${dTop}V0H5Z`);
  document.getElementById('bexpSeamTop').setAttribute('d', dTop);
  document.getElementById('bexpFillBot').setAttribute('d', `${dBot}V414H5Z`);
  document.getElementById('bexpSeamBot').setAttribute('d', dBot);

  const dashTop = document.getElementById('bexpDashTop');
  const dashBot = document.getElementById('bexpDashBot');
  if (dashTop) dashTop.setAttribute('d', `M8 ${yTop}H1152`);
  if (dashBot) dashBot.setAttribute('d', `M8 ${yBot}H1152`);

  const hitA = document.getElementById('bexpHitAgent');
  const hitP = document.getElementById('bexpHitPolicy');
  const hitC = document.getElementById('bexpHitCtrl');
  if (hitA) hitA.setAttribute('d', `${dTop} V5 H5 Z`);
  if (hitP) hitP.setAttribute('d', `${dTop} V${yBot} H796 C754 ${yBot} 778 ${yC} 726 ${yC} H374 C324 ${yC} 345 ${yBot} 304 ${yBot} H5 Z`);
  if (hitC) hitC.setAttribute('d', `${dBot} V409 H5 Z`);

  // Elastic reflow of core headers & conventional task blocks (zero awkward whitespace in baseline or focus!)
  const topDy = (5 + yTopNum) / 2 - 56.5;
  const midDy = (yTopNum + yBotNum) / 2 - 207;
  const botDy = (yBotNum + 409) / 2 - 357.5;

  const headA = document.getElementById('bexpHeadAgent');
  const taskA = document.getElementById('bexpTaskAgent');
  if (headA) headA.setAttribute('transform', `translate(0 ${topDy.toFixed(2)})`);
  if (taskA) {
    // Centered around x=702 when q=0; smoothly yields left to x=567 ahead of Policy's upward bulge
    const taskADx = 135 * (1 - easeOutCubic(q));
    taskA.setAttribute('transform', `translate(${taskADx.toFixed(2)} ${topDy.toFixed(2)})`);
  }

  const headP = document.getElementById('bexpHeadPolicy');
  const taskP = document.getElementById('bexpTaskPolicy');
  if (headP) headP.setAttribute('transform', `translate(0 ${midDy.toFixed(2)})`);
  if (taskP) {
    // Centered at x=700 when uninvaded; glides right ahead of Planning/Controller bulges to x=935 (exact Fig. 4)
    const invadeEase = easeOutCubic(midInvade);
    const qEase = easeOutCubic(q);
    const taskPDx = -235 * (1 - invadeEase) + 90 * qEase * (1 - invadeEase);
    const taskPDy = midDy - 10 * (1 - Math.max(invadeEase, qEase));
    taskP.setAttribute('transform', `translate(${taskPDx.toFixed(2)} ${taskPDy.toFixed(2)})`);
  }

  const headC = document.getElementById('bexpHeadCtrl');
  const taskC = document.getElementById('bexpTaskCtrl');
  if (headC) headC.setAttribute('transform', `translate(0 ${botDy.toFixed(2)})`);
  if (taskC) taskC.setAttribute('transform', `translate(0 ${botDy.toFixed(2)})`);

  const dA = `M304 ${yTop}C345 ${yTop} 324 ${yA} 374 ${yA}H675 C727 ${yA} 703 ${yTop} 745 ${yTop}`;
  const dP = `M745 ${yTop}C785 ${yTop} 761 ${yP} 813 ${yP}H1078 C1133 ${yP} 1104 ${yTop} 1155 ${yTop}`;
  const dC = `M304 ${yBot}C345 ${yBot} 324 ${yC} 374 ${yC}H726 C778 ${yC} 754 ${yBot} 796 ${yBot}`;

  const sA = document.getElementById('bexpStrokeAgent');
  const sP = document.getElementById('bexpStrokePolicy');
  const sC = document.getElementById('bexpStrokeCtrl');
  sA.setAttribute('d', dA);
  sA.setAttribute('opacity', smoothstep(0.02, 0.2, p).toFixed(3));
  sP.setAttribute('d', dP);
  sP.setAttribute('opacity', smoothstep(0.02, 0.2, q).toFixed(3));
  sC.setAttribute('d', dC);
  sC.setAttribute('opacity', smoothstep(0.02, 0.2, r).toFixed(3));

  const gA = document.getElementById('bexpGlowAgent');
  const gP = document.getElementById('bexpGlowPolicy');
  const gC = document.getElementById('bexpGlowCtrl');
  gA.setAttribute('d', dA);
  gA.setAttribute('opacity', (0.24 * Math.sin(Math.PI * p) + (focus === 'agent' ? 0.14 * p : 0)).toFixed(3));
  gP.setAttribute('d', dP);
  gP.setAttribute('opacity', (0.24 * Math.sin(Math.PI * q) + (focus === 'policy' ? 0.14 * q : 0)).toFixed(3));
  gC.setAttribute('d', dC);
  gC.setAttribute('opacity', (0.24 * Math.sin(Math.PI * r) + (focus === 'controller' ? 0.14 * r : 0)).toFixed(3));

  const arrA = document.getElementById('bexpArrowAgent');
  arrA.setAttribute('transform', `translate(378 ${(yTopNum - 24 * (1 - p)).toFixed(2)}) scale(1 ${(0.35 + 0.65 * p).toFixed(3)})`);
  arrA.setAttribute('opacity', smoothstep(0.04, 0.34, p).toFixed(3));

  const arrP = document.getElementById('bexpArrowPolicy');
  arrP.setAttribute('transform', `translate(812 ${(yTopNum + 24 * (1 - q)).toFixed(2)}) scale(1 ${(-(0.35 + 0.65 * q)).toFixed(3)})`);
  arrP.setAttribute('opacity', smoothstep(0.04, 0.34, q).toFixed(3));

  const arrC = document.getElementById('bexpArrowCtrl');
  arrC.setAttribute('transform', `translate(378 ${(yBotNum + 24 * (1 - r)).toFixed(2)}) scale(1 ${(-(0.35 + 0.65 * r)).toFixed(3)})`);
  arrC.setAttribute('opacity', smoothstep(0.04, 0.34, r).toFixed(3));

  const txtA = document.getElementById('bexpExpTextAgent');
  const txtADy = (yTopNum + yANum) / 2 - 151 - 10 * (1 - p);
  txtA.setAttribute('opacity', smoothstep(0.32, 0.85, p).toFixed(3));
  txtA.setAttribute('transform', `translate(0 ${txtADy.toFixed(2)})`);

  const txtP = document.getElementById('bexpExpTextPolicy');
  const txtPDy = (yTopNum + yPNum) / 2 - 65 + 10 * (1 - q);
  txtP.setAttribute('opacity', smoothstep(0.32, 0.85, q).toFixed(3));
  txtP.setAttribute('transform', `translate(0 ${txtPDy.toFixed(2)})`);

  const txtC = document.getElementById('bexpExpTextCtrl');
  const txtCDy = (yBotNum + yCNum) / 2 - 263 + 10 * (1 - r);
  txtC.setAttribute('opacity', smoothstep(0.32, 0.85, r).toFixed(3));
  txtC.setAttribute('transform', `translate(0 ${txtCDy.toFixed(2)})`);
}

function sampleOverviewCycle(elapsedMs) {
  const e = ((elapsedMs % BEXP_CYCLE_MS) + BEXP_CYCLE_MS) % BEXP_CYCLE_MS;
  let p = 0, q = 0, r = 0;
  let phase = 'base';
  let tone = 'neutral';

  if (e < 4750) {
    p = e < 450 ? 0 : (e < 1150 ? easeInOutCubic((e - 450) / 700) : 1);
    q = e < 950 ? 0 : (e < 1650 ? easeInOutCubic((e - 950) / 700) : 1);
    r = e < 1450 ? 0 : (e < 2150 ? easeInOutCubic((e - 1450) / 700) : 1);

    if (e < 450) {
      phase = 'base';
    } else if (e < 1000) {
      phase = 'agent';
      tone = 'agent';
    } else if (e < 1500) {
      phase = 'policy';
      tone = 'policy';
    } else if (e < 2150) {
      phase = 'controller';
      tone = 'controller';
    } else {
      phase = 'full';
    }
  } else {
    const k = 1 - easeInOutCubic((e - 4750) / 600);
    p = k; q = k; r = k;
    phase = 'base';
  }
  return { p, q, r, phase, tone, progress: e / BEXP_CYCLE_MS };
}

function updateBoundaryChrome(phase, tone, progress) {
  const dict = I18N[CURRENT_LANG];
  const badge = document.getElementById('boundaryPhaseBadge');
  if (badge) {
    const isFocus = state.activeStack !== 'all';
    if (isFocus) {
      const tr = BOUNDARY_TRENDS.find(t => t.id === state.activeStack);
      badge.textContent = tr ? (CURRENT_LANG === 'zh' ? tr.dirZh : tr.dirEn) : '';
      badge.dataset.tone = state.activeStack;
    } else {
      const phaseMap = {
        base: dict.bexpPhaseBase,
        agent: dict.bexpPhaseAgent,
        policy: dict.bexpPhasePolicy,
        controller: dict.bexpPhaseController,
        full: dict.bexpPhaseFull,
      };
      badge.textContent = phaseMap[phase] || dict.bexpPhaseFull;
      badge.dataset.tone = tone || 'neutral';
    }
  }

  const fill = document.getElementById('boundaryProgressFill');
  if (fill && typeof progress === 'number') {
    fill.style.width = `${(clamp01(progress) * 100).toFixed(1)}%`;
    fill.dataset.tone = tone || 'neutral';
  }

  const toggleBtn = document.getElementById('btnBoundaryToggle');
  const toggleLbl = document.getElementById('btnBoundaryToggleLabel');
  if (toggleBtn && toggleLbl) {
    const inOverview = state.activeStack === 'all';
    const isPlayingOverview = inOverview && boundaryAnim.playing;
    toggleBtn.setAttribute('aria-pressed', String(isPlayingOverview));
    toggleLbl.textContent = inOverview
      ? (isPlayingOverview ? dict.bexpPause : dict.bexpPlay)
      : dict.bexpPlayAll;
  }

  const replayBtn = document.getElementById('btnBoundaryReplay');
  if (replayBtn) {
    replayBtn.title = dict.bexpReplay;
    replayBtn.setAttribute('aria-label', dict.bexpReplay);
  }
  const zoomBtn = document.getElementById('btnBoundaryZoom');
  if (zoomBtn) {
    zoomBtn.title = dict.bexpZoom;
    zoomBtn.setAttribute('aria-label', dict.bexpZoom);
  }
  const debateZoomBtn = document.getElementById('btnDebateZoom');
  if (debateZoomBtn) {
    debateZoomBtn.dataset.altText = dict.fig5Cap;
    debateZoomBtn.title = dict.bexpZoom;
    debateZoomBtn.setAttribute('aria-label', dict.bexpZoom);
  }

  if (state.activeStack === 'all') {
    document.querySelectorAll('#stackDetailPanel .boundary-mini-card').forEach(card => {
      const live = phase === card.dataset.st || phase === 'full';
      card.dataset.live = String(live);
    });
  }
}

function stopBoundaryRaf() {
  if (boundaryAnim.rafId !== null) {
    cancelAnimationFrame(boundaryAnim.rafId);
    boundaryAnim.rafId = null;
  }
  boundaryAnim.lastTs = null;
}

function tickBoundaryOverview(ts) {
  if (state.activeStack !== 'all' || !boundaryAnim.playing) {
    stopBoundaryRaf();
    return;
  }
  if (boundaryAnim.lastTs !== null) {
    const dt = Math.min(80, Math.max(0, ts - boundaryAnim.lastTs));
    boundaryAnim.cycleElapsed = (boundaryAnim.cycleElapsed + dt) % BEXP_CYCLE_MS;
  }
  boundaryAnim.lastTs = ts;

  const s = sampleOverviewCycle(boundaryAnim.cycleElapsed);
  boundaryAnim.livePhase = s.phase;
  paintBoundaryExp(s.p, s.q, s.r, 'all');
  updateBoundaryChrome(s.phase, s.tone, s.progress);
  boundaryAnim.rafId = requestAnimationFrame(tickBoundaryOverview);
}

function startBoundaryOverview(resetToStart = false) {
  stopBoundaryRaf();
  boundaryAnim.focusAnim = null;
  if (resetToStart) boundaryAnim.cycleElapsed = 0;
  boundaryAnim.playing = true;
  boundaryAnim.userPaused = false;
  const s = sampleOverviewCycle(boundaryAnim.cycleElapsed);
  boundaryAnim.livePhase = s.phase;
  paintBoundaryExp(s.p, s.q, s.r, 'all');
  updateBoundaryChrome(s.phase, s.tone, s.progress);
  boundaryAnim.rafId = requestAnimationFrame(tickBoundaryOverview);
}

function pauseBoundaryOverview(byUser = true) {
  if (byUser) boundaryAnim.userPaused = true;
  boundaryAnim.playing = false;
  stopBoundaryRaf();
  const s = sampleOverviewCycle(boundaryAnim.cycleElapsed);
  updateBoundaryChrome(s.phase, s.tone, s.progress);
}

function startBoundaryFocus(moduleId, forceAnimate = false) {
  stopBoundaryRaf();
  boundaryAnim.playing = false;

  const target = {
    p: moduleId === 'agent' ? 1 : 0,
    q: moduleId === 'policy' ? 1 : 0,
    r: moduleId === 'controller' ? 1 : 0,
  };

  if (prefersReducedMotion() && !forceAnimate) {
    paintBoundaryExp(target.p, target.q, target.r, moduleId);
    updateBoundaryChrome(moduleId, moduleId, 1);
    return;
  }

  const from = { p: boundaryAnim.p, q: boundaryAnim.q, r: boundaryAnim.r };
  const targetStart = moduleId === 'agent' ? from.p : (moduleId === 'policy' ? from.q : from.r);
  const needsReset = forceAnimate || targetStart > 0.55;
  const resetMs = needsReset ? 160 : 0;
  const expandMs = 520;
  const totalMs = resetMs + expandMs;
  const startTs = performance.now();

  function stepFocus(now) {
    if (state.activeStack !== moduleId) {
      stopBoundaryRaf();
      return;
    }
    const elapsed = now - startTs;
    let p, q, r;
    if (needsReset) {
      if (elapsed < resetMs) {
        const k = 1 - easeInOutCubic(elapsed / resetMs);
        p = from.p * k; q = from.q * k; r = from.r * k;
      } else {
        const k = easeInOutCubic(clamp01((elapsed - resetMs) / expandMs));
        p = moduleId === 'agent' ? k : 0;
        q = moduleId === 'policy' ? k : 0;
        r = moduleId === 'controller' ? k : 0;
      }
    } else {
      const kRetract = 1 - easeInOutCubic(clamp01(elapsed / 240));
      const kExpand = easeInOutCubic(clamp01((elapsed - 20) / expandMs));
      p = moduleId === 'agent' ? from.p + (1 - from.p) * kExpand : from.p * kRetract;
      q = moduleId === 'policy' ? from.q + (1 - from.q) * kExpand : from.q * kRetract;
      r = moduleId === 'controller' ? from.r + (1 - from.r) * kExpand : from.r * kRetract;
    }

    paintBoundaryExp(p, q, r, moduleId);
    updateBoundaryChrome(moduleId, moduleId, clamp01(elapsed / totalMs));

    if (elapsed < totalMs) {
      boundaryAnim.rafId = requestAnimationFrame(stepFocus);
    } else {
      paintBoundaryExp(target.p, target.q, target.r, moduleId);
      updateBoundaryChrome(moduleId, moduleId, 1);
      stopBoundaryRaf();
    }
  }

  boundaryAnim.rafId = requestAnimationFrame(stepFocus);
}

function selectStackView(nextView, { replayIfSame = false, userAction = true } = {}) {
  const prevView = state.activeStack;
  state.activeStack = nextView;
  renderStacks();

  if (nextView === 'all') {
    if (prefersReducedMotion() && !replayIfSame) {
      stopBoundaryRaf();
      boundaryAnim.playing = false;
      boundaryAnim.userPaused = true;
      boundaryAnim.cycleElapsed = 3000;
      boundaryAnim.livePhase = 'full';
      paintBoundaryExp(1, 1, 1, 'all');
      updateBoundaryChrome('full', 'neutral', 1);
    } else {
      startBoundaryOverview(prevView !== 'all' || replayIfSame);
    }
    return;
  }

  if (userAction || replayIfSame) {
    startBoundaryFocus(nextView, replayIfSame || prevView === nextView);
  }
}

function initBoundaryFigure() {
  const fig = document.getElementById('boundary-squeeze');
  const svg = document.getElementById('boundaryExpSvg');
  if (!fig || !svg) return;

  const toggleBtn = document.getElementById('btnBoundaryToggle');
  const replayBtn = document.getElementById('btnBoundaryReplay');

  toggleBtn.addEventListener('click', () => {
    if (state.activeStack !== 'all') {
      selectStackView('all', { replayIfSame: true, userAction: true });
      return;
    }
    if (boundaryAnim.playing) pauseBoundaryOverview(true);
    else startBoundaryOverview(false);
  });

  replayBtn.addEventListener('click', () => {
    if (state.activeStack === 'all') {
      startBoundaryOverview(true);
    } else {
      startBoundaryFocus(state.activeStack, true);
    }
  });

  svg.querySelectorAll('.bexp-hit').forEach(hit => {
    const activate = () => {
      const mod = hit.dataset.module;
      if (mod) selectStackView(mod, { replayIfSame: true, userAction: true });
    };
    hit.addEventListener('click', activate);
    hit.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  if (prefersReducedMotion()) {
    boundaryAnim.cycleElapsed = 3000;
    boundaryAnim.userPaused = true;
    boundaryAnim.playing = false;
    boundaryAnim.livePhase = 'full';
    paintBoundaryExp(1, 1, 1, 'all');
    updateBoundaryChrome('full', 'neutral', 1);
  } else {
    boundaryAnim.cycleElapsed = 0;
    boundaryAnim.livePhase = 'base';
    paintBoundaryExp(0, 0, 0, 'all');
    updateBoundaryChrome('base', 'neutral', 0);
  }

  const observer = new IntersectionObserver(([entry]) => {
    boundaryAnim.inView = entry.isIntersecting;
    if (state.activeStack !== 'all') return;
    if (entry.isIntersecting) {
      if (!boundaryAnim.userPaused && !prefersReducedMotion()) {
        startBoundaryOverview(false);
      }
    } else if (boundaryAnim.playing) {
      pauseBoundaryOverview(false);
    }
  }, { threshold: 0.2 });
  observer.observe(fig);
}

function initDebateFigure() {
  const stage = document.getElementById('debateStage');
  if (!stage) return;

  const views = document.querySelectorAll('#debateViews button');
  views.forEach(button => button.addEventListener('click', () => {
    views.forEach(view => {
      const selected = view === button;
      view.classList.toggle('active', selected);
      view.setAttribute('aria-pressed', String(selected));
      document.getElementById(view.getAttribute('aria-controls')).hidden = !selected;
    });
    hoveredSide = pinnedSide = '';
    syncDebateState();
  }));

  const debaters = Array.from(stage.querySelectorAll('.debater[data-side]'));
  const cols = Array.from(document.querySelectorAll('.general-comparison .h-col[data-debate-col]'));
  let hoveredSide = '';
  let pinnedSide = '';

  function syncDebateState() {
    const active = hoveredSide || pinnedSide;
    stage.dataset.active = active;
    debaters.forEach(el => {
      el.setAttribute('aria-pressed', String(el.dataset.side === pinnedSide));
    });
    cols.forEach(col => {
      col.classList.toggle('is-highlighted', Boolean(active) && col.dataset.debateCol === active);
    });
  }

  debaters.forEach(el => {
    const side = el.dataset.side;
    el.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch') return;
      hoveredSide = side;
      syncDebateState();
    });
    el.addEventListener('pointerleave', e => {
      if (e.pointerType === 'touch') return;
      if (hoveredSide === side) {
        hoveredSide = '';
        syncDebateState();
      }
    });
    el.addEventListener('click', () => {
      pinnedSide = pinnedSide === side ? '' : side;
      if (!pinnedSide && hoveredSide === side) hoveredSide = '';
      syncDebateState();
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pinnedSide = pinnedSide === side ? '' : side;
        syncDebateState();
      } else if (e.key === 'Escape' && (pinnedSide || hoveredSide)) {
        pinnedSide = '';
        hoveredSide = '';
        syncDebateState();
      }
    });
    el.addEventListener('focus', () => {
      if (!hoveredSide) {
        hoveredSide = side;
        syncDebateState();
      }
    });
    el.addEventListener('blur', () => {
      if (hoveredSide === side) {
        hoveredSide = '';
        syncDebateState();
      }
    });
  });

  cols.forEach(col => {
    const side = col.dataset.debateCol;
    col.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch') return;
      hoveredSide = side;
      syncDebateState();
    });
    col.addEventListener('pointerleave', e => {
      if (e.pointerType === 'touch') return;
      if (hoveredSide === side) {
        hoveredSide = '';
        syncDebateState();
      }
    });
  });

  document.addEventListener('click', e => {
    if (!pinnedSide) return;
    if (!(e.target instanceof Element) || !e.target.closest('#generalist-specialist, .general-comparison')) {
      pinnedSide = '';
      syncDebateState();
    }
  });
}

function renderStacks() {
  const isZh = CURRENT_LANG === 'zh';
  const dict = I18N[CURRENT_LANG];
  const tabs = document.getElementById('stackTabs');
  const allBtn = `<button type="button" class="sel-btn ${state.activeStack === 'all' ? 'active' : ''}" aria-pressed="${state.activeStack === 'all'}" data-st="all">${esc(dict.bexpAll)}</button>`;
  const modBtns = BOUNDARY_TRENDS.map(tr =>
    `<button type="button" class="sel-btn ${tr.id === state.activeStack ? 'active' : ''}" aria-pressed="${tr.id === state.activeStack}" data-st="${tr.id}"><span class="boundary-tab-dot dot-${tr.id}" aria-hidden="true"></span>${esc(isZh ? tr.tabZh : tr.tabEn)}</button>`
  ).join('');
  tabs.innerHTML = allBtn + modBtns;

  tabs.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    selectStackView(b.dataset.st, { replayIfSame: true, userAction: true });
  }));

  const panel = document.getElementById('stackDetailPanel');
  if (state.activeStack === 'all') {
    panel.innerHTML = `
      <div class="boundary-overview-grid">
        ${BOUNDARY_TRENDS.map(tr => {
          const live = boundaryAnim.livePhase === tr.id || boundaryAnim.livePhase === 'full';
          return `
            <button type="button" class="boundary-mini-card" data-st="${tr.id}" data-live="${live}">
              <span class="boundary-mini-kicker">${esc(isZh ? tr.tabZh : tr.tabEn)} ${tr.arrow}</span>
              <span class="boundary-mini-title">${esc(isZh ? tr.titleZh : tr.titleEn)}</span>
              <span class="boundary-mini-hint">${esc(isZh ? tr.dirZh : tr.dirEn)} · ${esc(dict.bexpClickHint)}</span>
            </button>
          `;
        }).join('')}
      </div>`;
    panel.querySelectorAll('.boundary-mini-card').forEach(card => {
      card.addEventListener('click', () => selectStackView(card.dataset.st, { replayIfSame: true, userAction: true }));
    });
  } else {
    const cur = BOUNDARY_TRENDS.find(t => t.id === state.activeStack) || BOUNDARY_TRENDS[0];
    panel.innerHTML = `
      <div class="layer-body-col">
        <div class="boundary-focus-head">
          <div class="boundary-focus-title">
            <span class="boundary-tab-dot dot-${cur.id}" aria-hidden="true"></span>
            <h4>${esc(isZh ? cur.titleZh : cur.titleEn)}</h4>
            <span class="boundary-dir-pill" data-st="${cur.id}">${esc(isZh ? cur.dirZh : cur.dirEn)}</span>
          </div>
          <button type="button" class="boundary-back-btn" id="btnBoundaryBackAll">${esc(dict.bexpBackAll)}</button>
        </div>
        <p>${esc(isZh ? cur.zh : cur.en)}</p>
        ${renderInlineRefs(cur.papers)}
      </div>`;
    document.getElementById('btnBoundaryBackAll').addEventListener('click', () => {
      selectStackView('all', { replayIfSame: false, userAction: true });
    });
  }

  const s = sampleOverviewCycle(boundaryAnim.cycleElapsed);
  updateBoundaryChrome(
    state.activeStack === 'all' ? boundaryAnim.livePhase : state.activeStack,
    state.activeStack === 'all' ? s.tone : state.activeStack,
    state.activeStack === 'all' ? s.progress : undefined
  );

  document.getElementById('toolRefs').innerHTML = renderInlineRefs(['pieri2026plami', 'song2026mobilerua']);
  document.getElementById('policyRefs').innerHTML = renderInlineRefs(['xue2026ora', 'pi2026pi1']);
}

/* ---------- Data, benchmarks and applications ---------- */
const datasetSourceIcons = {
  'Human Videos': '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  'Sensorized Demonstrations': '<path d="M9 3v5l3 3 3-3V3M12 11v6m-5 4h10"/><path d="M5 4v4l2 2m12-6v4l-2 2"/>',
  'Robot Teleoperation': '<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M7 12.5h4m-2-2v4m6-3h.01m3 2h.01"/>',
  'Simulation Data': '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm-8 4.5 8 4.5 8-4.5M12 12v9"/>',
};

const DATA_FIELDS = {
  view: ['View', '视角'], cameras: ['Cameras', '相机'], depth: ['Depth', '深度'],
  gaze: ['Gaze', '视线'], annotation: ['Annotation', '标注'], hand: ['Hand', '手部'],
  videos: ['Videos', '视频'], clips: ['Clips', '片段'], hours: ['Hours', '小时'],
  hands: ['Hands', '手'], sensors: ['Sensors', '传感器'], body: ['Body', '身体'],
  contact: ['Contact', '接触'], sequences: ['Trials / sequences', '试次或序列'],
  arms: ['Arms', '机械臂'], motion: ['Motion', '运动记录'], episodes: ['Episodes', '回合'],
  tasks: ['Tasks', '任务'], observations: ['Observations', '观测'],
  generation: ['Action source', '动作来源'], labels: ['Labels', '标签'],
  trajectories: ['Trajectories', '轨迹']
};

const DATA_NOTES = {
  'Human Videos': [
    'A.1 · Ego / Exo = first-person / external view. Sem. and Geo. refer to semantic and geometric annotations. * covers some recordings only. Clip units follow the source.',
    '表 A.1 · Ego 和 Exo 分别表示第一人称与外部视角，Sem. 和 Geo. 表示语义与几何标注。* 表示仅部分记录提供，片段按原始数据集的单位统计。'
  ],
  'Sensorized Demonstrations': [
    'A.2 · S / B = single hand / both hands. Sensors exclude scene cameras and contact channels. Contact denotes recorded tactile, pressure or force signals.',
    '表 A.2 · S 和 B 分别表示单手与双手。传感器栏不含场景相机与接触通道，接触栏列出实际记录的触觉、压力或力信号。'
  ],
  'Robot Teleoperation': [
    'A.3 · S / B = single arm / both arms. EEF = end effector. Motion includes logged robot states or actions. For mixed collections (ᵐ), the fields describe the robot component.',
    '表 A.3 · S 和 B 分别表示单臂与双臂，EEF 表示末端执行器。运动记录包括机器人状态或动作。混合采集（ᵐ）中的这些字段仅描述机器人部分。'
  ],
  'Simulation Data': [
    'A.4 · ᶠ counts task families. PC = point cloud. RL = reinforcement learning. MPC = model predictive control.',
    '表 A.4 · ᶠ 按任务类别计数。PC 表示点云，RL 表示强化学习，MPC 表示模型预测控制。'
  ]
};

const LABELS_ZH = {
  'Bipedal / Humanoid': '双足或人形', Quadruped: '四足', Bimanual: '双臂',
  'Human / Cross-Emb.': '人类或跨本体', 'General / Multi': '通用或多种本体',
  Wheeled: '轮式', Bipedal: '双足', Quadrupedal: '四足', Mixed: '混合',
  'Handheld grippers': '手持夹爪', 'Hand tracking': '手部追踪', 'Whole-body tracking': '全身追踪',
  'Wheeled mobile manipulators': '轮式移动操作机器人', 'Bipedal humanoids': '双足人形机器人',
  'Mixed (wheeled and bipedal)': '轮式与双足混合', 'Everyday Services': '日常服务',
  'Professional Operations': '专业作业', 'Dynamic Interaction': '动态交互',
  'Repositioning and braced retrieval': '调整站位并借力支撑取物',
  'Shelf picking, bagging, and order handoff': '货架拣选、装袋和订单交接',
  'Order picking, packing, and dispatch': '订单拣选、打包与发货',
  'Coffee preparation and hot food service': '制作咖啡并供应热食',
  'Heavy-load lifting and shelf transfer': '举升重物并转移至货架',
  'Multi-robot transport and stationary sorting': '多机器人运输与定点分拣',
  'Autonomous server hard-drive replacement': '自主更换服务器硬盘',
  'Construction & field': '建筑与野外作业', 'Food & beverage': '餐饮', 'Retail & convenience': '零售与便利店',
  Healthcare: '医疗', Logistics: '物流', Maintenance: '维护', Manufacturing: '制造',
  Deployed: '已部署', 'Field trial': '现场试验', Demo: '演示', Sports: '运动',
  'Construction and field operations': '建筑与野外作业', 'Healthcare and clinical assistance': '医疗与临床辅助',
  'Retail and convenience stores': '零售与便利店', 'Infrastructure and equipment maintenance': '基础设施与设备维护',
  'Public-space services': '公共空间服务', 'Household services': '家庭服务',
  'Industrial manufacturing': '工业制造', 'Warehousing and logistics': '仓储与物流', 'Food and beverage': '餐饮',
  'Wheeled single-arm': '轮式单臂', Humanoid: '人形', 'Wheeled manipulator': '轮式操作机器人',
  'Mixed platforms': '多种平台', 'Wheeled dual-arm': '轮式双臂', 'Wheeled humanoid': '轮式人形',
  'Mobile dual-arm': '移动双臂', 'Bipedal humanoid': '双足人形', 'Mobile manipulators': '移动操作机器人',
  'Mobile manipulator': '移动操作机器人', 'Quadruped + arm': '四足与机械臂',
  'Kitchen cleanup and dish handling': '清理厨房和收拾餐具',
  'Table clearing and dishwasher loading': '收拾餐桌并把餐具放入洗碗机',
  'Household tasks in unseen homes': '在陌生家庭环境中完成家务',
  'Tidying, folding, and bed-making': '收纳、叠衣和铺床',
  'Multi-station laundry workflow': '在多个工位间完成洗衣流程',
  'Laundry sorting and appliance interaction': '衣物分类和操作洗衣设备',
  'Object retrieval with repositioning and bracing': '调整站位、借力支撑并取物',
  'Litter collection and cleaning': '捡拾垃圾和清洁',
  'Shelf picking, bagging, and delivery': '货架拣货、装袋与配送',
  'Merchandise handling and packing': '商品搬运与包装',
  'Replenishment and store operations': '货架补货与门店作业',
  'Coffee preparation': '制作咖啡',
  'Trailer unloading and conveyor transfer': '卸载拖车货物并转移至传送带',
  'Box unloading from trailers and containers': '从拖车和集装箱中卸箱',
  'In-aisle order picking': '在货架通道内按订单拣货',
  'Tote transfer between equipment': '在设备间转运周转箱',
  'Tote transfer from stacks to conveyor': '从堆垛搬运周转箱至传送带',
  'Load carrying and navigation': '负载搬运与导航',
  'Mobile transport and stationary sorting': '移动运输和定点分拣',
  'Cart handling and part placement': '操作推车并放置零件',
  'Part sequencing and fixture interaction': '按顺序排列零件并操作夹具',
  'Material handling and assembly trials': '物料搬运与装配试验',
  'Multi-station part handling and inspection': '跨工位搬运和检查零件',
  'Door, switch, and facility interactions': '开关门、操作开关和使用设施',
  'Teleoperated optical module replacement': '遥操作更换光模块',
  'Server hard-drive replacement': '更换服务器硬盘',
  'Hospital supplies and facility access': '运送医院物资和进出院内设施',
  'Medical supply retrieval and delivery': '取送医疗用品',
  'Operating-room supply management': '管理手术室物资',
  'Sterile supply opening and handoff': '打开无菌物资包装并递交',
  'Teleoperated nursing assistance': '遥操作辅助护理',
  'Ceiling-board and raised-floor installation': '安装天花板和架空地板',
  'Wall and ceiling surface treatment': '墙面与天花板表面处理',
  'Greenhouse tomato harvesting': '温室番茄采摘',
  'Footwork and racket control': '步法与球拍控制',
  'Ball interception and whole-body striking': '拦截来球并全身协同击球',
  'Court repositioning and tennis strokes': '网球场上移动与挥拍',
  'Multi-floor parcel retrieval': '跨楼层取件',
  'Elevator and access-control interaction': '使用电梯与门禁'
};

function localLabel(label) {
  return CURRENT_LANG === 'zh' ? LABELS_ZH[label] ?? label : label;
}

function datasetRow(dataset) {
  const { citeId, name, year, group, fields } = dataset;
  const lang = CURRENT_LANG === 'zh' ? 1 : 0;
  const details = Object.entries(fields).map(([key, value]) =>
    `<span>${DATA_FIELDS[key][lang]} <b>${esc(value)}</b></span>`
  );
  return `<li>
    <div class="dataset-row-heading">
      <button type="button" class="ref-link" onclick="openPaperModal('${citeId}')">${esc(name)}</button>
      <span class="dataset-scale">${[localLabel(group), year].filter(Boolean).map(esc).join(' · ')}</span>
    </div>
    <p class="dataset-meta dataset-fields">${details.join('')}</p>
  </li>`;
}

function renderDatasetGroups() {
  const { datasetCount, datasetSources } = I18N[CURRENT_LANG];
  const container = document.getElementById('datasetGroups');
  const groups = new Map();
  for (const dataset of TABLES.datasets) {
    if (!groups.has(dataset.source)) groups.set(dataset.source, []);
    groups.get(dataset.source).push(dataset);
  }

  document.getElementById('datasetCount').textContent = TABLES.datasets.length ? datasetCount(TABLES.datasets.length) : '';
  const entries = [...groups];
  const cards = entries.map(([source, datasets], index) => {
    const { label = source, hint } = datasetSources[source] ?? {};
    const icon = datasetSourceIcons[source] ?? datasetSourceIcons['Simulation Data'];
    return `
      <button id="dataset-card-${index}" class="dataset-card" type="button" data-source="${esc(source)}"
              aria-expanded="false" aria-controls="dataset-panel-${index}">
        <span class="dataset-card-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>
        </span>
        <span class="dataset-card-copy">
          <span class="dataset-card-name">${esc(label)}</span>
          ${hint ? `<span class="dataset-card-hint">${esc(hint)}</span>` : ''}
        </span>
        <span class="dataset-group-count">${datasets.length}</span>
        <span class="dataset-card-chevron" aria-hidden="true"></span>
        <span class="dataset-card-ripple" aria-hidden="true"></span>
      </button>`;
  }).join('');
  const panels = entries.map(([, datasets], index) => `
    <div id="dataset-panel-${index}" class="dataset-panel" tabindex="0" role="region" aria-labelledby="dataset-card-${index}" hidden>
      <p class="dataset-meta dataset-key">${esc(DATA_NOTES[datasets[0].source][CURRENT_LANG === 'zh' ? 1 : 0])}</p>
      <ul class="dataset-list" role="list">${datasets.map(datasetRow).join('')}
      </ul>
    </div>
  `).join('');
  container.innerHTML = `<div class="dataset-card-grid">${cards}</div>${panels}`;
  updateDatasetSelection(container);
}

function updateDatasetSelection(container) {
  container.querySelectorAll('.dataset-card').forEach(card => {
    const expanded = card.dataset.source === state.openDatasetSource;
    card.setAttribute('aria-expanded', String(expanded));
    document.getElementById(card.getAttribute('aria-controls')).hidden = !expanded;
  });
}

function initDatasetCards() {
  const container = document.getElementById('datasetGroups');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  container.addEventListener('pointermove', event => {
    const card = event.target.closest('.dataset-card');
    if (!card || event.pointerType === 'touch' || reduceMotion.matches) return;
    const { left, top } = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - top}px`);
  });

  container.addEventListener('click', event => {
    const card = event.target.closest('.dataset-card');
    if (!card) return;
    const { source } = card.dataset;
    state.openDatasetSource = state.openDatasetSource === source ? null : source;
    updateDatasetSelection(container);

    if (reduceMotion.matches) return;
    const ripple = card.querySelector('.dataset-card-ripple');
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = event.detail ? event.clientX - left : width / 2;
    const y = event.detail ? event.clientY - top : height / 2;
    const diameter = 2 * Math.hypot(Math.max(x, width - x), Math.max(y, height - y));
    ripple.style.setProperty('--ripple-x', `${x}px`);
    ripple.style.setProperty('--ripple-y', `${y}px`);
    ripple.style.setProperty('--ripple-size', `${diameter}px`);
    for (const animation of ripple.getAnimations()) animation.cancel();
    ripple.animate([
      { opacity: .5, scale: .05 },
      { opacity: 0, scale: 1 },
    ], { duration: 480, easing: 'cubic-bezier(.18,.72,.25,1)' });
  });
}

function covDot(val) {
  const { legExplicit, legNone } = I18N[CURRENT_LANG];
  const label = val === 'full' ? legExplicit : legNone;
  return `<span class="cov-dot cov-${val}" role="img" aria-label="${label}" title="${label}"></span>`;
}

// Table 1 groups the eleven reported metrics by the question each one answers.
const METRIC_GROUPS = {
  thComp: { success: ['Success', '成功'], progress: ['Progress', '进度'] },
  thEff: { time: ['Time', '时间'], distance: ['Distance', '距离'], cost: ['Cost', '成本'] },
  thSafe: { collision: ['Collision', '碰撞'], stability: ['Stability', '稳定性'] },
  thAcc: { position: ['Position', '位置'], decision: ['Decision', '决策'] },
  thAdapt: { generalization: ['Generalization', '泛化'], robustness: ['Robustness', '鲁棒性'] }
};

function renderMetricColumns(rows) {
  const labels = I18N[CURRENT_LANG];
  const lang = CURRENT_LANG === 'zh' ? 1 : 0;
  const controls = document.getElementById('benchMetricPills');
  const options = ['metricOverview', ...Object.keys(METRIC_GROUPS)];
  controls.setAttribute('aria-label', labels.metricGroup);
  controls.innerHTML = options.map(key =>
    `<button class="sel-btn${key === state.metricGroup ? ' active' : ''}" type="button" data-group="${key}"
      aria-pressed="${key === state.metricGroup}">${esc(labels[key])}</button>`
  ).join('');
  controls.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    state.metricGroup = button.dataset.group;
    renderBenchmarksTable();
    controls.querySelector(`[data-group="${state.metricGroup}"]`).focus({ preventScroll: true });
  }));

  const selected = METRIC_GROUPS[state.metricGroup];
  const columns = selected
    ? Object.entries(selected).map(([key, label]) => ({ label: label[lang], keys: [key] }))
    : Object.entries(METRIC_GROUPS).map(([key, group]) => ({ label: labels[key], keys: Object.keys(group) }));
  const covered = (row, column) => column.keys.some(key => row.metrics[key] === 'full');
  const header = document.querySelector('#panel-bench thead tr');
  header.querySelectorAll('[data-metric]').forEach(cell => cell.remove());
  const counts = columns.map(column => {
    const total = rows.filter(row => covered(row, column)).length;
    const th = document.createElement('th');
    th.className = 'td-c';
    th.scope = 'col';
    th.dataset.metric = '';
    th.textContent = column.label;
    header.append(th);
    return `<span>${esc(column.label)} <b>${total}/${rows.length}</b></span>`;
  });
  document.getElementById('metricCounts').innerHTML = counts.join('');
  document.getElementById('benchmarksTbody').dataset.columns = columns.length;
  return row => columns.map(column =>
    `<td class="td-c" data-label="${esc(column.label)}">${covDot(covered(row, column) ? 'full' : 'none')}</td>`
  ).join('');
}

function renderBenchmarksTable() {
  const isZh = CURRENT_LANG === 'zh';
  const embs = ['ALL', ...Array.from(new Set(TABLES.benchmarks.map(b => b.embodiment)))];
  const wrap = document.getElementById('benchEmbPills');
  wrap.innerHTML = embs.map(e =>
    `<button type="button" class="sel-btn ${state.benchEmbFilter === e ? 'active' : ''}" aria-pressed="${state.benchEmbFilter === e}" data-be="${esc(e)}">${esc(e === 'ALL' ? (isZh ? '全部本体' : 'All') : localLabel(e))}</button>`
  ).join('');
  wrap.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.benchEmbFilter = b.dataset.be;
    renderBenchmarksTable();
    wrap.querySelector('.active').focus({ preventScroll: true });
  }));

  const labels = I18N[CURRENT_LANG];
  const rows = state.benchEmbFilter === 'ALL' ? TABLES.benchmarks : TABLES.benchmarks.filter(b => b.embodiment === state.benchEmbFilter);
  const metricCells = renderMetricColumns(rows);
  document.querySelector('#panel-bench .table-wrap').scrollTop = 0;
  document.getElementById('benchmarksTbody').innerHTML = rows.map(b => `
    <tr>
      <td style="color:var(--muted);font-size:12.5px;white-space:nowrap;">${esc(localLabel(b.embodiment))}</td>
      <td style="white-space:nowrap;">${b.citeId && PAPERS_BY_ID[b.citeId]
        ? `<button type="button" class="ref-link" onclick="openPaperModal('${b.citeId}')">${esc(b.name)}</button>`
        : `<strong>${esc(b.name)}</strong>`}</td>
      <td class="td-c table-number">${esc(b.year)}</td>
      <td class="td-c table-number">${esc(b.setting)}</td>
      <td class="td-c table-number" data-label="${labels.thBenchTasks}">${esc(b.tasks)}</td>
      <td class="td-c table-number" data-label="${labels.thBenchScenes}">${esc(b.scenes)}</td>
      ${metricCells(b)}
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
    `<button type="button" class="sel-btn ${state.indSectorFilter === s ? 'active' : ''}" aria-pressed="${state.indSectorFilter === s}" data-sec="${esc(s)}">${esc(s === 'ALL' ? (isZh ? '全部领域' : 'All Domains') : localLabel(s))}</button>`
  ).join('');
  sp.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.indSectorFilter = b.dataset.sec;
    renderIndustryTable();
  }));

  const reportedStages = new Set(TABLES.industry.map(x => x.evidence));
  const evs = [
    { k: 'ALL', l: isZh ? '全部状态' : 'All Statuses' },
    { k: 'Deployed', l: localLabel('Deployed') },
    { k: 'Field trial', l: localLabel('Field trial') },
    { k: 'Demo', l: localLabel('Demo') },
    { k: 'Proto', l: 'Prototype' }
  ].filter(stage => stage.k === 'ALL' || reportedStages.has(stage.k));
  const ep = document.getElementById('indEvidencePills');
  ep.innerHTML = evs.map(g =>
    `<button type="button" class="sel-btn ${state.indEvFilter === g.k ? 'active' : ''}" aria-pressed="${state.indEvFilter === g.k}" data-ev="${g.k}">${g.l}</button>`
  ).join('');
  ep.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.indEvFilter = b.dataset.ev;
    renderIndustryTable();
  }));

  const rows = TABLES.industry.filter(x => {
    if (state.indSectorFilter !== 'ALL' && x.sector !== state.indSectorFilter) return false;
    return state.indEvFilter === 'ALL' || x.evidence === state.indEvFilter;
  });

  const dict = I18N[CURRENT_LANG];
  const body = document.getElementById('industryTbody');
  body.closest('.table-wrap').scrollTop = 0;
  document.getElementById('applicationCount').textContent = dict.datasetCount(rows.length);
  body.innerHTML = rows.map((x, i) => `
    ${x.sector !== rows[i - 1]?.sector
      ? `<tr class="application-sector"><th colspan="5">${esc(localLabel(x.sector))}</th></tr>`
      : ''}
    <tr>
      <td style="color:var(--muted);font-size:12.5px;">${esc(localLabel(x.application))}</td>
      <td style="white-space:nowrap;">${x.citeId && PAPERS_BY_ID[x.citeId]
        ? `<button type="button" class="ref-link" onclick="openPaperModal('${x.citeId}')">${esc(x.system)}</button>`
        : `<strong>${esc(x.system)}</strong>`}</td>
      <td style="color:var(--muted);font-size:12.5px;white-space:nowrap;">${esc(localLabel(x.embodiment))}</td>
      <td>${esc(localLabel(x.task))}</td>
      <td><span class="readiness-txt ${readinessCls(x.evidence)}">${esc(localLabel(x.evidence))}</span></td>
    </tr>
  `).join('') || `<tr class="application-empty"><td colspan="5">${esc(dict.noApplications)}</td></tr>`;
}

/* ---------- Open challenges ---------- */
function renderFrontiers() {
  const isZh = CURRENT_LANG === 'zh';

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
              <div class="acc-col-label lbl-now">${isZh ? '现有方法' : 'Works Today'}</div>
              <p>${esc(isZh ? c.nowZh : c.nowEn)}</p>
            </div>
            <div>
              <div class="acc-col-label lbl-gap">${isZh ? '主要难点' : 'Core Bottleneck'}</div>
              <p>${esc(isZh ? c.gapZh : c.gapEn)}</p>
            </div>
          </div>
          <div class="acc-dir">
            <strong>${isZh ? '研究方向' : 'Direction'}</strong>
            ${esc(isZh ? c.dirZh : c.dirEn)}
          </div>
          ${renderInlineRefs(c.papers)}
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

window.copyPaperBib = function(id) {
  const p = PAPERS_BY_ID[id];
  if (p) copyText(p.bibtex, CURRENT_LANG === 'zh' ? `已复制 ${p.short} BibTeX` : `Copied BibTeX for ${p.short}`);
};

window.toggleSavePaper = function(id) {
  if (state.savedIds.has(id)) state.savedIds.delete(id);
  else state.savedIds.add(id);
  localStorage.setItem('mm_survey_saved', JSON.stringify(Array.from(state.savedIds)));
  updateSavedUI();
  const mBtn = document.getElementById('btnModalToggleSave');
  if (mBtn && mBtn.dataset.pid === id) {
    mBtn.textContent = state.savedIds.has(id) ? (CURRENT_LANG === 'zh' ? '✓ 已加入阅读清单' : '✓ Saved in Reading List') : (CURRENT_LANG === 'zh' ? '+ 加入阅读清单' : '+ Save to Reading List');
  }
};

function updateSavedUI() {
  const n = [...state.savedIds].filter(id => PAPERS_BY_ID[id]).length;
  const isZh = CURRENT_LANG === 'zh';
  document.getElementById('savedCountLabel').textContent = n;
  document.getElementById('drawerSubtitle').textContent = isZh ? `已收藏 ${n} 篇文献` : `${n} saved paper${n === 1 ? '' : 's'}`;

  const body = document.getElementById('drawerBody');
  if (n === 0) {
    body.innerHTML = `<p style="color:var(--muted);font-size:13.5px;padding:18px 0;">${isZh ? '点击正文中的论文名称，即可在详情页加入阅读清单。' : 'Open a paper cited in the survey to add it to your reading list.'}</p>`;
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
  renderPaperDetails(p);
  document.getElementById('paperModal').classList.add('open');
};

function renderPaperDetails(p) {
  document.getElementById('modalMetaTop').textContent = `${p.layers.join(' · ')}  |  ${p.venue}${p.year ? ' ' + p.year : ''}`;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalAuthors').textContent = p.authors;

  const isZh = CURRENT_LANG === 'zh';
  const takeaway = document.getElementById('modalTakeawayBox');
  const summary = isZh ? p.summaryZh || p.summaryEn : p.summaryEn;
  takeaway.textContent = summary || '';
  takeaway.hidden = !summary;

  document.getElementById('modalMetaGrid').innerHTML = `
    <div><span style="font-family:var(--mono);font-size:11px;color:var(--faint);">${isZh ? '本体类型' : 'EMBODIMENTS'}</span><br/>${esc((p.embodiments || []).length ? p.embodiments.map(localLabel).join(', ') : (isZh ? '见原论文' : 'See paper'))}</div>
    <div><span style="font-family:var(--mono);font-size:11px;color:var(--faint);">${isZh ? '引用章节' : 'SURVEY CROSS-REF'}</span><br/>${esc((p.sections || []).join(', ') || 'Fig. 2')}</div>
  `;

  document.getElementById('modalBibtex').textContent = p.bibtex;
  document.getElementById('btnModalCopyBib').onclick = () => copyPaperBib(p.id);

  const linkEl = document.getElementById('modalUrlLink');
  const primaryUrl = p.projectUrl || p.url;
  linkEl.style.display = primaryUrl ? 'inline-flex' : 'none';
  if (primaryUrl) linkEl.href = primaryUrl;
  let linkLabel = isZh ? '打开原论文' : 'Open Paper';
  if (p.projectUrl) linkLabel = isZh ? '项目主页' : 'Project page';
  if (p.projectType === 'video') linkLabel = isZh ? '官方演示' : 'Official demo';
  if (!isZh && p.projectLang === 'zh') linkLabel += ' (Chinese)';
  linkEl.textContent = linkLabel + ' ↗';
  const paperLink = document.getElementById('modalPaperLink');
  paperLink.style.display = p.citationUrl ? 'inline-flex' : 'none';
  if (p.citationUrl) paperLink.href = p.citationUrl;
  else paperLink.removeAttribute('href');
  paperLink.textContent = isZh ? '引用来源 ↗' : 'Citation source ↗';

  document.getElementById('btnModalCopyBib').textContent = isZh ? '复制 BibTeX' : 'Copy BibTeX';
  const saveBtn = document.getElementById('btnModalToggleSave');
  saveBtn.dataset.pid = p.id;
  saveBtn.textContent = state.savedIds.has(p.id) ? (CURRENT_LANG === 'zh' ? '✓ 已加入阅读清单' : '✓ Saved in Reading List') : (CURRENT_LANG === 'zh' ? '+ 加入阅读清单' : '+ Save to Reading List');
  saveBtn.onclick = () => toggleSavePaper(p.id);
}

/* ---------- Morphi Avatar ---------- */
function initMorphiHint(button) {
  const hint = button.querySelector('.morphi-hint');
  const firstDelay = 6000;
  const visibleDuration = 3000;
  const pauseDuration = 14000;
  let timer = null;

  function scheduleHint(delay) {
    window.clearTimeout(timer);
    hint.hidden = true;
    if (document.hidden) return;

    timer = window.setTimeout(() => {
      if (document.hidden) return;
      hint.hidden = false;
      timer = window.setTimeout(() => scheduleHint(pauseDuration), visibleDuration);
    }, delay);
  }

  button.addEventListener('click', () => {
    if (!hint.hidden) scheduleHint(pauseDuration);
  });
  document.addEventListener('visibilitychange', () => scheduleHint(firstDelay));
  scheduleHint(firstDelay);
}

function updateMorphiLabel() {
  const button = document.getElementById('greetMorphi');
  const dict = I18N[CURRENT_LANG];
  const expression = dict.morphiExpressions[Number(button.dataset.expression)];
  const instruction = dict.greetMorphi;
  button.title = instruction;
  button.setAttribute('aria-label', `${expression} · ${instruction}`);
}

/* ---------- Bilingual & Theme Switching ---------- */
let lightboxTrigger = null;

function updateLightboxCaption() {
  const el = lightboxTrigger;
  if (!el) return;
  const image = document.getElementById('lightboxImg');
  image.alt = el.querySelector('img')?.alt || el.dataset.altText || '';
  document.getElementById('lightboxCap').textContent =
    el.dataset.caption || el.closest('figure')?.querySelector('figcaption')?.innerText || image.alt;
}

function applyLanguage(lang) {
  CURRENT_LANG = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.getElementById('langPill').setAttribute('data-active', lang);
  document.querySelectorAll('#langPill button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

  const dict = I18N[lang];
  updateMorphiLabel();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml];
  });

  document.querySelectorAll('[data-alt]').forEach(img => { img.alt = dict[img.dataset.alt]; });
  updateSimCopy();
  renderDoorSim(state.simT);
  renderScenarios();
  renderStacks();
  renderFrontiers();
  renderDatasetGroups();
  renderBenchmarksTable();
  renderIndustryTable();
  updateSavedUI();
  updateTimelineChrome();
  updateLightboxCaption();
  const lastPaper = PAPERS_BY_ID[document.getElementById('btnModalToggleSave').dataset.pid];
  if (lastPaper) renderPaperDetails(lastPaper);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('mm_survey_theme', theme);
  document.getElementById('iconMoon').style.display = theme === 'dark' ? 'none' : 'block';
  document.getElementById('iconSun').style.display = theme === 'dark' ? 'block' : 'none';
}

/* ---------- Interactive timelines (Figs. 2 and 13) ---------- */
const TIMELINE_BRANCH_ACCENT = {
  planning: '#2f5ce0',
  'planning-acting': '#2a6db8',
  acting: '#0c8ea6',
  'acting-controlling': '#0c8982',
  controlling: '#148b5b',
  'planning-controlling': '#1d7a84',
  'all-three': '#2667a8',
};

let activeTimeline = null;

function formatTimelineLayerLabel(layers) {
  const isZh = CURRENT_LANG === 'zh';
  const map = isZh
    ? { Planning: '规划', Acting: '动作生成', Controlling: '实时控制' }
    : { Planning: 'Planning', Acting: 'Acting', Controlling: 'Controlling' };
  return (layers || []).map(l => map[l] || l).join(' · ');
}

function updateTimelineChrome() {
  document.querySelectorAll('.timeline-zoom-btn').forEach(zoomBtn => {
    const lbl = I18N[CURRENT_LANG].tlZoom;
    zoomBtn.title = lbl;
    zoomBtn.setAttribute('aria-label', lbl);
    zoomBtn.dataset.altText = zoomBtn.closest('figure').querySelector('img').alt;
  });
  if (activeTimeline) showTimelineTooltip(activeTimeline.anchor, activeTimeline.node);
}

function hideTimelineTooltip() {
  if (!activeTimeline) return;
  activeTimeline.tip.hidden = true;
  activeTimeline.tip.replaceChildren();
  activeTimeline.anchor.classList.remove('is-active');
  activeTimeline = null;
}

function showTimelineTooltip(anchorEl, node) {
  const frame = anchorEl.closest('.timeline-frame');
  const tip = frame?.querySelector('.timeline-tooltip');
  if (!frame || !tip) return;

  const p = PAPERS_BY_ID[node.paperId];
  if (!p) return;

  if (activeTimeline?.anchor !== anchorEl) hideTimelineTooltip();
  activeTimeline = { anchor: anchorEl, node, tip };
  anchorEl.classList.add('is-active');

  const accent = TIMELINE_BRANCH_ACCENT[node.branch] || '#0c8ea6';
  const dotsHtml = (node.layers || []).map(l =>
    `<span class="tl-tip-dot d-${l.toLowerCase()}" aria-hidden="true"></span>`
  ).join('');
  const venueParts = [node.released || p.year, p.venue].filter(Boolean).join(' · ');
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const dict = I18N[CURRENT_LANG];
  let hint = isMac ? dict.tlClickHintMac : dict.tlClickHintWin;
  if (CURRENT_LANG === 'en' && p.projectLang === 'zh') hint += ' (Chinese)';

  tip.style.setProperty('--tl-tip-accent', accent);
  tip.innerHTML = `
    <div class="tl-tip-meta">
      <span class="tl-tip-layers"><span class="tl-tip-dots">${dotsHtml}</span>${esc(formatTimelineLayerLabel(node.layers) || node.label)}</span>
      <span class="tl-tip-venue">${esc(venueParts)}</span>
    </div>
    <div class="tl-tip-title">${esc(p.title)}</div>
    ${p.authors ? `<div class="tl-tip-authors">${esc(p.authors)}</div>` : ''}
    <div class="tl-tip-foot"><span>${esc(hint)}</span></div>
  `;

  tip.hidden = false;
  const fRect = frame.getBoundingClientRect();
  const nRect = anchorEl.getBoundingClientRect();
  const tRect = tip.getBoundingClientRect();

  const pillCx = nRect.left - fRect.left + nRect.width / 2;
  const pillTop = nRect.top - fRect.top;
  const pillBot = nRect.bottom - fRect.top;

  const pad = 10;
  const left = Math.max(pad, Math.min(fRect.width - tRect.width - pad, pillCx - tRect.width / 2));
  const place = pillTop >= tRect.height + 14 ? 'top' : 'bottom';
  const top = place === 'top' ? pillTop - tRect.height - 10 : pillBot + 10;
  const arrowX = Math.max(16, Math.min(tRect.width - 16, pillCx - left));

  tip.dataset.place = place;
  tip.style.left = `${left.toFixed(1)}px`;
  tip.style.top = `${top.toFixed(1)}px`;
  tip.style.setProperty('--tl-arrow-x', `${arrowX.toFixed(1)}px`);
}

function renderTimelineOverlay(svgId, nodes) {
  const svg = document.getElementById(svgId);
  if (!svg || !nodes?.length) return;

  const NS = 'http://www.w3.org/2000/svg';
  svg.replaceChildren();
  const frag = document.createDocumentFragment();

  nodes.forEach(node => {
    const p = PAPERS_BY_ID[node.paperId];
    if (!p) return;

    const a = document.createElementNS(NS, 'a');
    a.setAttribute('class', node.branch ? `tl-node tl-branch-${node.branch}` : 'tl-node');
    a.setAttribute('href', p.projectUrl || p.url || '#' + svg.closest('figure').id);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
    a.dataset.paperId = node.paperId;
    a.setAttribute('aria-label', `${node.label}: ${p.title}`);

    const halo = document.createElementNS(NS, 'rect');
    halo.setAttribute('class', 'tl-halo');
    halo.setAttribute('x', (node.x - 2.6).toFixed(1));
    halo.setAttribute('y', (node.y - 2.6).toFixed(1));
    halo.setAttribute('width', (node.w + 5.2).toFixed(1));
    halo.setAttribute('height', (node.h + 5.2).toFixed(1));
    halo.setAttribute('rx', '9.6');

    const pill = document.createElementNS(NS, 'rect');
    pill.setAttribute('class', 'tl-pill');
    pill.setAttribute('x', node.x.toFixed(1));
    pill.setAttribute('y', node.y.toFixed(1));
    pill.setAttribute('width', node.w.toFixed(1));
    pill.setAttribute('height', node.h.toFixed(1));
    pill.setAttribute('rx', '7.2');

    a.append(halo, pill);

    a.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch') return;
      showTimelineTooltip(a, node);
    });
    a.addEventListener('pointerleave', e => {
      if (e.pointerType === 'touch') return;
      if (activeTimeline?.anchor === a) hideTimelineTooltip();
    });
    a.addEventListener('focus', () => showTimelineTooltip(a, node));
    a.addEventListener('blur', () => {
      if (activeTimeline?.anchor === a) hideTimelineTooltip();
    });
    a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        hideTimelineTooltip();
        return;
      }
      e.preventDefault();
      hideTimelineTooltip();
      openPaperModal(node.paperId);
    });

    frag.appendChild(a);
  });

  svg.appendChild(frag);
  svg.addEventListener('pointerleave', hideTimelineTooltip);
  updateTimelineChrome();
}

/* ---------- Bootstrapping ---------- */
async function init() {
  try {
    const [pRes, tRes, tlRes] = await Promise.all([
      fetch('data/papers.json?v=20261219-3'),
      fetch('data/tables.json?v=20261219'),
      fetch('data/timeline-nodes.json?v=20261219-3')
    ]);
    const pData = await pRes.json();
    TABLES = await tRes.json();
    const tlData = tlRes.ok ? await tlRes.json() : null;
    for (const paper of pData.papers) PAPERS_BY_ID[paper.id] = paper;

    if (tlData) {
      for (const [pid, url] of Object.entries(tlData.urlOverrides || {})) {
        if (PAPERS_BY_ID[pid] && !PAPERS_BY_ID[pid].url) PAPERS_BY_ID[pid].url = url;
      }
      for (const [pid, paper] of Object.entries(tlData.extraPapers || {})) {
        if (!PAPERS_BY_ID[pid]) PAPERS_BY_ID[pid] = paper;
      }
      for (const node of tlData.industryNodes || []) {
        const paper = PAPERS_BY_ID[node.paperId];
        if (!paper) continue;
        paper.sections = [...(paper.sections || []), 'Fig. 13'];
        paper.projectUrl = node.projectUrl || paper.url;
        paper.projectLang = node.projectLang;
        paper.projectType = node.projectType;
        // A null citation suppresses duplicate links to translated or redirected pages.
        const { citationUrl = paper.url } = node;
        paper.citationUrl = citationUrl !== paper.projectUrl ? citationUrl : null;
      }
      renderTimelineOverlay('timelineOverlay', tlData.nodes);
      renderTimelineOverlay('industryTimelineOverlay', tlData.industryNodes);
    }

    renderScenarios();
    renderStacks();
    renderFrontiers();
    renderDatasetGroups();
    renderBenchmarksTable();
    renderIndustryTable();
    updateSavedUI();
  } catch (err) {
    console.error(err);
    showToast(CURRENT_LANG === 'zh' ? '文献与表格数据加载失败，请刷新页面。' : 'Could not load references and tables. Please refresh the page.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initDatasetCards();
  const mascot = document.querySelector('.morphi-peek');
  const greetButton = document.getElementById('greetMorphi');
  initMorphiHint(greetButton);
  const otherControls = 'a, button, input, select, textarea, label, summary, [contenteditable], [data-lightbox], #door-demo, .timeline-figure, #boundary-squeeze, #generalist-specialist, .modal-backdrop, .drawer-backdrop';
  const entrances = ['left', 'right', 'bottom'];
  const lastPositions = new Map();
  const clickWindow = 400;
  let entranceIndex = 0;
  let faceIndex = 0;
  let singleClickTimer = null;
  let previousFace = null;
  let lastTap = null;

  updateMorphiLabel();

  function showFace(index) {
    faceIndex = index;
    greetButton.dataset.expression = index;
    greetButton.style.setProperty('--morphi-face-x', `${(index % 3) * 50}%`);
    greetButton.style.setProperty('--morphi-face-y', `${Math.floor(index / 3) * 50}%`);
    updateMorphiLabel();
  }

  function nextFace() {
    showFace((faceIndex + 1) % I18N[CURRENT_LANG].morphiExpressions.length);
  }

  function cancelSingleClick() {
    window.clearTimeout(singleClickTimer);
    singleClickTimer = null;
  }

  function finishSingleClick() {
    cancelSingleClick();
    nextFace();
  }

  function playGreeting() {
    const entrance = entrances[entranceIndex];
    entranceIndex = (entranceIndex + 1) % entrances.length;
    const previousPosition = lastPositions.get(entrance);
    // Leave at least a fifth of the edge between visits to the same side.
    const position = previousPosition === undefined
      ? Math.random()
      : (previousPosition + 0.2 + Math.random() * 0.6) % 1;
    lastPositions.set(entrance, position);
    mascot.dataset.entrance = entrance;
    mascot.style.setProperty('--peek-position', position);
    mascot.hidden = false;
    for (const animation of mascot.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
      animation.play();
    }
  }

  greetButton.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      if (!event.repeat) playGreeting();
    }
  });
  document.addEventListener('click', event => {
    const onMascot = greetButton.contains(event.target);
    if (!(event.target instanceof Element) || (!onMascot && event.target.closest(otherControls))) {
      lastTap = null;
      return;
    }

    const touch = event.pointerType === 'touch' || event.sourceCapabilities?.firesTouchEvents;
    if (onMascot && !touch && event.detail === 0) {
      cancelSingleClick();
      previousFace = null;
      lastTap = null;
      nextFace();
      return;
    }

    // Native desktop click counts respect the user's double-click speed.
    // Touch browsers may report both taps as single clicks.
    const doubleTap = touch && lastTap && lastTap.onMascot === onMascot && event.timeStamp - lastTap.time < clickWindow
      && Math.hypot(event.pageX - lastTap.x, event.pageY - lastTap.y) <= 24;
    if (touch ? doubleTap : event.detail === 2) {
      lastTap = null;
      if (onMascot && previousFace !== null) {
        cancelSingleClick();
        // A slow double-click can arrive after the expression already changed.
        if (previousFace !== faceIndex) showFace(previousFace);
        previousFace = null;
      }
      playGreeting();
      return;
    }

    lastTap = touch ? { time: event.timeStamp, x: event.pageX, y: event.pageY, onMascot } : null;
    if (onMascot && (touch || event.detail === 1)) {
      if (singleClickTimer !== null) finishSingleClick();
      previousFace = faceIndex;
      singleClickTimer = window.setTimeout(finishSingleClick, clickWindow);
    }
  }, { capture: true });
  mascot.addEventListener('animationend', event => {
    if (event.target === mascot && !event.pseudoElement) mascot.hidden = true;
  });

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
  const demo = document.getElementById('door-demo');
  renderDoorSim(0);
  updateSimCopy();
  const autoplay = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) startDoorLoop();
    else cancelAnimationFrame(state.simAnimId);
  });
  autoplay.observe(demo);
  initBoundaryFigure();
  initDebateFigure();
  document.querySelectorAll('.mode-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.simMode = btn.dataset.mode;
      updateSimCopy();
      startDoorLoop();
    });
  });
  // Only data and representations use tab panels.
  ['dataTabs', 'reprTabs'].forEach(id => {
    const wrap = document.getElementById(id);
    const btns = wrap.querySelectorAll('.sel-btn');
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const sec = wrap.closest('section');
      sec.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === btn.dataset.tab));
    }));
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      hideTimelineTooltip();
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
      lightboxTrigger = el;
      updateLightboxCaption();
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
      activeId = tocIds[tocIds.length - 1];
    }
    tocLinks.forEach(a => {
      const active = a.hash === '#' + activeId;
      if (active === a.classList.contains('active')) return;
      a.classList.toggle('active', active);
      if (!active) {
        a.removeAttribute('aria-current');
        return;
      }
      a.setAttribute('aria-current', 'location');
      const sidebar = a.closest('.toc-aside');
      const bounds = sidebar.getBoundingClientRect();
      const link = a.getBoundingClientRect();
      if (link.bottom > bounds.bottom) sidebar.scrollTop += link.bottom - bounds.bottom + 12;
      if (link.top < bounds.top) sidebar.scrollTop -= bounds.top - link.top + 12;
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  init().then(() => {
    const qp = new URLSearchParams(window.location.search);
    if (qp.get('lang') === 'zh') applyLanguage('zh');
    // Dynamic tables and translations can shift the initial fragment target.
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest('.article-main')) {
      target.scrollIntoView({ block: target.id === 'industry-timeline' ? 'center' : 'start', behavior: 'instant' });
      updateScrollUI();
    }
  });
});
