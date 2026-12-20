/* ==========================================================================
   Mobile Manipulation Survey — Minimal Interactive Monograph Logic
   ========================================================================== */

const PAPERS_BY_ID = {};
let TABLES = { datasets: [], benchmarks: [], industry: [] };
let SURVEY_COUNTS = { papers: 0, benchmarks: 0, datasets: 0 };
let CURRENT_LANG = 'en';

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

const state = {
  savedIds: new Set(JSON.parse(localStorage.getItem('mm_survey_saved') || '[]')),
  activeStack: 'all',
  openChallenge: 'c1',
  simMode: 'poor',
  simAutoCycle: true,
  simManual: false,
  simT: 1.0,
  simAngle: 0,
  simAnimId: null,
  lbScale: 1,
  openDatasetSource: null,
  benchEmbFilter: 'ALL',
  metricGroup: 'metricOverview',
  benchMetricFocus: null,
  indSectorFilter: 'ALL',
  indEvFilter: 'ALL',
  openPaperId: null,
  timelinePacFilter: 'all',
  industryPacFilter: 'all',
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

const prefersReducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Question cards: style the "Q1 · " tag apart from the question itself.
// The text content stays exactly as written in the paper.
/* ---------- Interactive figures (assets/ifig/<name>/fig.js) ----------
   Each module mounts next to the original image, which stays in the page as
   the fallback and in the lightbox (caption "Inspect" button). */
const IFIG_INSTANCES = [];
function ifigGo(href, event) {
  const target = href && href.startsWith('#') ? document.getElementById(href.slice(1)) : null;
  if (!target) return;
  if (event && typeof event.preventDefault === 'function') event.preventDefault();
  // Open the tab that holds the target, if any, before scrolling to it.
  const panel = target.closest('.tab-panel');
  if (panel && !panel.classList.contains('active')) {
    const tab = document.querySelector(`[aria-controls="${panel.id}"]`);
    if (tab) tab.click();
  }
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (history.replaceState) history.replaceState(null, '', href);
}
const IFIG_VER = 'v=20261220-pi2';
function mountInteractiveFigure(fig) {
  const name = fig.dataset.ifig;
  const base = `assets/ifig/${name}/`;
  const ver = IFIG_VER;
  const frame = fig.querySelector('.clean-figure-frame');
  const img = frame ? frame.querySelector('img') : null;
  const cssReady = new Promise(resolve => {
    if (document.querySelector(`link[data-ifig-css="${name}"]`)) return resolve();
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `${base}fig.css?${ver}` });
    link.dataset.ifigCss = name;
    link.onload = link.onerror = () => resolve();
    document.head.appendChild(link);
  });
  Promise.all([cssReady, import(`./${base}fig.js?${ver}`)]).then(([, mod]) => {
    const host = document.createElement('div');
    host.className = 'ifig-host';
    fig.insertBefore(host, frame || fig.firstChild);
    const imageSrc = img ? img.getAttribute('src') : undefined;
    const instance = mod.mount(host, {
      lang: CURRENT_LANG,
      imageSrc,
      src: imageSrc,
      tablesUrl: 'data/tables.json',
      onTableLink: () => ifigGo('#datasets'),
      onApplicationsLink: detail => ifigGo('#applications', detail && detail.event),
      onNavigate: detail => ifigGo(detail && detail.href, detail && detail.event),
      siteRoot: new URL('./', document.baseURI).href,
      autoplay: true,
    });
    IFIG_INSTANCES.push(instance);
    fig.classList.add('ifig-ready');
  }).catch(err => console.warn('[ifig] could not load', name, err));
}
function mountTimelineGrowth() {
  const stage = document.getElementById('timelineStage');
  if (!stage || stage.dataset.grow) return;
  stage.dataset.grow = '1';
  const ver = IFIG_VER;
  const start = () => {
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `assets/ifig/fig2grow/fig.css?${ver}` });
    document.head.appendChild(link);
    import(`./assets/ifig/fig2grow/fig.js?${ver}`).then(mod => {
      const inst = mod.mount(stage, {
        lang: CURRENT_LANG,
        siteRoot: new URL('./', document.baseURI).href,
        toolbar: document.getElementById('timelineToolbar'),
        autoplay: true,
      });
      IFIG_INSTANCES.push(inst);
    }).catch(err => console.warn('[ifig] timeline growth unavailable', err));
  };
  if (!('IntersectionObserver' in window)) return start();
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); start(); }
  }, { rootMargin: '900px 0px' });
  io.observe(stage);
}
function initActs() {
  const secs = document.querySelectorAll('.article-section > .act-marker');
  if (!secs.length || !('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js-acts');
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('act-in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
  secs.forEach(m => io.observe(m.parentElement));
}
function initInteractiveFigures() {
  const figs = document.querySelectorAll('figure[data-ifig]');
  if (!figs.length) return;
  if (!('IntersectionObserver' in window)) { figs.forEach(mountInteractiveFigure); return; }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      mountInteractiveFigure(e.target);
    }
  }, { rootMargin: '900px 0px' });
  figs.forEach(f => io.observe(f));
}

function formatQuestionHeads() {
  document.querySelectorAll('.q-head').forEach(el => {
    const text = el.textContent, cut = text.indexOf(' · ');
    if (cut < 0) return;
    el.replaceChildren(
      Object.assign(document.createElement('span'), { className: 'q-tag', textContent: text.slice(0, cut) }),
      Object.assign(document.createElement('span'), { className: 'q-sep', textContent: ' · ' }),
      Object.assign(document.createElement('span'), { className: 'q-text', textContent: text.slice(cut + 3) }),
    );
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { formatQuestionHeads(); initActs(); initInteractiveFigures(); });
else { formatQuestionHeads(); initActs(); initInteractiveFigures(); }

/* ---------- Bilingual Copy ---------- */
const I18N = {
  en: {
    pageTitle: 'Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?',
    act1: 'Act I · When', act2: 'Act II · How', act3: 'Act III · Data', act4: 'Act IV · Representations', act5: 'Act V · Evaluation', act6: 'Act VI · To What End',
    metaDesc: 'Explore whole-body coordination in mobile manipulation through Planning, Acting, and Controlling (PAC), training data, representations, benchmarks, real-world applications, and open challenges.',
    brandTitle: 'Mobile Manipulation Survey',
    greetMorphi: 'Click to change Morphi’s expression.',
    morphiExpressions: ['Smiling', 'Winking', 'Starry-eyed', 'Surprised', 'Shy', 'Curious', 'Grumpy', 'Teary', 'Sleepy'],
    langSwitchAria: 'Language switch',
    tocAria: 'Table of contents',
    closeAria: 'Close',
    zoomInTitle: 'Zoom in',
    zoomOutTitle: 'Zoom out',
    removeTitle: 'Remove',
    bibHeading: 'BibTeX',
    coverIndex: 'Survey · 19 Dec 2026',
    coverMetaCounts: (papers, benchmarks, datasets) =>
      `Survey · 19 Dec 2026 · ${papers} papers · ${benchmarks} benchmarks · ${datasets} datasets`,
    coverTitleMain: 'Whole-Body Coordination in Mobile Manipulation',
    coverTitleSub: 'When, How, and to What End?',
    coverEmblems: 'University emblems',
    btnExplore: 'Read survey',
    btnInspect: 'Inspect',
    heroPacP: 'Planning',
    heroPacA: 'Acting',
    heroPacC: 'Controlling',
    heroIdle: 'Waiting for a drop',
    heroReset: 'Reset',
    heroHint: 'Click on the floor to drop an object',
    heroLegendBase: 'Base',
    heroLegendHand: 'Hand',
    heroDropObj: 'Drop object',
    heroCounts: (q, maxQ, stowed) => `Queue ${q}/${maxQ} · Stowed ${stowed}`,
    heroPosterAlt: 'Mobile manipulator coordinating base, waist, and arm to pick up objects from the floor',
    heroCanvasAria: 'Interactive 3D mobile manipulator floor pick-up demonstration. Use the Drop object button to trigger a pick via keyboard.',
    heroPosterCaption: 'Whole-body coordination: base, waist, and arm act together to pick objects from the floor.',
    heroReasonDefault: 'Cannot drop here',
    heroPhaseLabels: {
      'Choosing where to stand': 'Choosing where to stand',
      'Driving over': 'Driving over',
      'Bending while driving': 'Bending while driving',
      'Reaching down': 'Reaching down',
      'Grasping': 'Grasping',
      'Lifting': 'Lifting',
      'Stowing': 'Stowing',
      'Waiting for a drop': 'Waiting for a drop',
    },
    heroReasons: {
      outside: 'Outside floor area',
      furniture: 'Blocked by furniture',
      robot: 'Too close to the robot',
      crowded: 'Too close to another object',
      'no-stance': 'No room to stand',
      unreachable: 'Cannot reach that spot',
      'queue-full': 'Queue full (max 3)',
    },
    backToTop: 'Back to top',
    btnAbstract: 'Abstract',
    abstractP1: 'In mobile manipulation, the body’s position and motion shape what the hand can do, while the task of the hand, in turn, shapes where and how the body moves. To open a door, a robot may select a stance that keeps the handle within reach throughout the swing or reposition its body as it pulls, adapting its motion to changing contact forces. Prior surveys have examined mobile manipulation through the lenses of robotic embodiments, planning formulations, and knowledge representations, while broader surveys of robotic manipulation have emphasized learning paradigms and model architectures. Comparatively little attention has been devoted to how different systems address the same coordination requirements and how their architectural choices shape the learning and execution of coordinated behaviors. Meanwhile, robot-use agents increasingly generate actions directly, learned policies acquire reasoning capabilities, and whole-body controllers assume greater responsibility for motion generation. As the boundaries between reasoning, action generation, and control become increasingly blurred, a fundamental question arises: how should coordination responsibilities be distributed across a robotic system?',
    abstractP2: 'Motivated by this question, we revisit mobile manipulation from a coordination perspective across wheeled, legged, and hybrid robots. We introduce a functional taxonomy spanning task planning, action generation, and feedback control, and examine competing perspectives on how these functions are distributed and integrated across emerging architectures. We further investigate how data acquisition and processing, together with observation and action representations, capture the spatial and temporal dependencies between mobility and manipulation. By examining existing benchmarks alongside real-world applications, we identify gaps between demonstrated capabilities and the demands of sustained physical interaction. Open challenges include long-horizon autonomy, dynamic whole-body coordination, safe interaction under uncertainty, cross-embodiment transfer, data scaling and continual learning, and coordination-aware evaluation. Ultimately, this survey aims to advance our understanding of when whole-body coordination is essential, how it should be achieved, and what benefits it brings to real-world robotic systems.',
    btnCode: 'GitHub',
    plateTitle: 'FIG. 1 — OVERVIEW',
    plateHint: 'Click figure to inspect full resolution',
    modePoor: '1 · Poor Stance',
    modePlanned: '2 · Planned Stance',
    modeWider: '3 · Coordinated Step-Back',
    doorAutoCycle: '↻ Auto 1→2→3',
    doorPanelTitle: 'Stance envelopes',
    doorScrubLabel: 'Door angle',
    doorScrubAria: 'Door opening angle',
    doorTicksAria: 'Envelope angle landmarks',
    doorModesAria: 'Coordination modes',
    doorSvgAria: 'Interactive door-opening coordination demonstration',
    simWall: 'Wall',
    simDoorway: 'Doorway',
    simHandle: 'Handle',
    simReach: 'Reach',
    simDoorArc: 'Door arc',
    simLegendEnv1: '20° poor',
    simLegendEnv2: '42° planned',
    simLegendEnv3: '84° step-back',
    doorStatusReachOk: 'In reach',
    doorStatusReachLost: deg => `Reach lost at ${deg}°`,
    doorStatusStepBack: 'Stepping back',
    doorStatusCleared: 'Cleared',
    doorCanvasCleared: 'Full opening · 84°',
    tlFilterAria: 'Spotlight by PAC layer',
    tlFilterAll: 'All',
    tlFilterPlanning: 'Planning',
    tlFilterActing: 'Acting',
    tlFilterControlling: 'Controlling',
    tlFilterMulti: 'Multi-layer',
    tlFilterOther: 'System / other',
    tlMetaAll: (n, isInd) => (isInd ? `${n} releases` : `${n} papers`),
    tlMetaFiltered: (m, total, lbl, isInd) => (isInd ? `${m} of ${total} releases · ${lbl}` : `${m} of ${total} papers · ${lbl}`),
    covStripOverview: n => `Coverage across ${n} benchmarks · select a category to inspect`,
    covStripCategory: (cat, n) => `${cat} metrics across ${n} benchmarks · click a bar to highlight`,
    covStripFocus: (metricLbl, m, n) => `${m} of ${n} benchmarks report ${metricLbl}`,
    covStripShowAll: 'Show all',
    covStripBackOverview: '← All categories',
    s1Title: 'Introduction',
    backgroundTitle: 'Background',
    s1P1: 'As shown in Fig. 1 (left), door opening illustrates a progression from uncoordinated positioning to continuous whole-body coordination: (1) a poor stance loses reach partway through the pull; (2) a manipulation-aware planned stance enables a short opening from a fixed base; and (3) repositioning and rotating the body during the pull enables a wide opening.',
    s1P2: 'Across wheeled manipulators, quadrupeds, bipedal humanoids, and wheel-legged hybrids, deciding how coordination responsibilities should be distributed across a robotic system unfolds into three questions:',
    q1Head: 'Q1 · When is coordination essential?',
    q1Body: 'When does choosing a single stance before contact suffice, and when must the body and hand adjust together throughout interaction?',
    q2Head: 'Q2 · How should coordination be achieved?',
    q2Body: 'How are decisions shared across planning, acting, and controlling, and how do data and representations capture their coupling?',
    q3Head: 'Q3 · What benefits does coordination bring?',
    qGo1: 'Door demo · Fig. 1 left',
    qKicker: 'Three guiding questions',
    qHint: 'Jump to section',
    qTag1: 'Q1',
    qTag2: 'Q2',
    qTag3: 'Q3',
    qGo2: 'Sections 3–5',
    qGo3: 'Sections 6–8',
    q3Body: 'Beyond task success, how does coordination improve execution efficiency, contact safety, disturbance recovery, and sustained operation?',
    s2Title: "Mechanisms of Coordination between Mobility and Manipulation",
    s2TimelineTitle: "Advancements in Mobile Manipulation",
    s2TimelineLead: 'From 1994 to 2026, mobile manipulation has evolved across model-based control, robot learning, foundation models, and robot-use agents. From a coordination perspective, these methods span three logical functions: Planning determines task sequences and spatial goals, Acting generates coordinated body and hand motion targets, and Controlling regulates execution under real-time state and contact feedback. Because PAC describes functional roles rather than fixed modules, a single method can span multiple layers.',
    s2Mechanisms: "Coordination Mechanisms at Each Functional Layer",
    s2StacksTitle: "One Module Can Span Multiple Functional Layers",
    s2StacksLead: 'Planning, Acting, and Controlling need not map one-to-one onto separate modules. Which module coordinates the body and limbs depends on what each upstream interface specifies and leaves open: the less an upstream interface prescribes about body motion, the more coordination decisions shift downstream.',
    bexpTabsAria: 'Module boundary expansion',
    bexpSvgTitle: 'Functional expansion across layers in mobile manipulation',
    bexpSvgDesc: 'Dashed lines separate the conventional layers. Animated curves and arrows show how responsibilities expand across layers: the planning agent sets pose or velocity targets, the learned policy reasons about progress and revises the plan, and the whole-body controller generates arm and base motion given only a hand target.',
    bexpHitAgentAria: 'Focus Planning agent boundary expansion',
    bexpHitPolicyAria: 'Focus Learned policy boundary expansion',
    bexpHitCtrlAria: 'Focus Whole-body controller boundary expansion',
    bexpAgentHead: 'Planning agent',
    bexpAgentRole: 'Planning',
    bexpAgentTask1: 'Reason about the task',
    bexpAgentTask2: 'and plan subtasks',
    bexpPolicyHead: 'Learned policy',
    bexpPolicyRole: 'Acting',
    bexpPolicyTask: 'Predict arm and base motion',
    bexpCtrlHead: 'Whole-body controller',
    bexpCtrlRole: 'Controlling',
    bexpCtrlTask1: 'Track motion targets',
    bexpCtrlTask2: 'Maintain balance',
    bexpExpAgent1: 'Set pose or velocity targets',
    bexpExpAgent2: 'via an LLM or its code',
    bexpExpPolicy1: 'Reason about progress',
    bexpExpPolicy2: 'and revise the plan',
    bexpExpCtrl1: 'Generate arm and base motion',
    bexpExpCtrl2: 'given only a hand target',
    generalTitle: 'Generalist Agents or Robotics Specialists?',
    generalLead: 'When an upstream model must coordinate both body and limb motions, how does it acquire that expertise: can a generalist foundation model rely on tools, commands, and code, or must a model learn robot actions as a native modality alongside language? Robot training and native action output remain distinct—a robot-trained model can emit structured text commands, and a generalist can invoke a learned policy as a tool.',
    toolHead: 'The case for tool-using generalists',
    toolBody: 'Across 15 RoboCasa365 tasks (150 trials) in PLAMI, a tool-equipped agent achieved 68% success, and adding a learned policy tool raised success to 80%; keeping the policy while removing direct agent control dropped success to 52%. MobileRUA similarly pairs navigation primitives with direct base, torso, and hand commands.',
    policyHead: 'The case for action-native specialists',
    policyBody: 'Ora encodes a short bimanual action chunk in five tokens executed at 30 Hz alongside language reasoning. In π1, physical throughput reaches 30.6 successes/hr (vs. 4.6 and 2.3 for tool-using VLMs), and replacing action-native pretraining with a similarly sized Qwen3-VL backbone under matched downstream training lowers long-horizon throughput from 9.8 to 3.4 successes/hr.',
    generalNote: 'These end-to-end comparisons reflect action representation together with control interfaces, inference latency, and training data; how much of the gain comes specifically from native actions or base–arm coordination remains an open question.',
    dataTitle: 'Data Acquisition and Processing',
    dataLead: 'Carrying a tray with both hands around a corner couples turning path, wrist compensation, and tray stability. Which of those coordination signals a robot can learn from depends on what each source records and how processing aligns heterogeneous streams in time and space.',
    tabSources: 'Data Sources',
    tabPipeline: "Data Processing",
    sourcesBody: 'Training data come from four complementary sources: human videos offer broad scene and task scale; sensorized demonstrations add tracked hand, body, or contact measurements; robot teleoperation records embodiment-matched states and commands; and simulation provides controllable scene state and repeatable rare events.',
    processBody: 'Heterogeneous streams often run on separate clocks and moving body frames—and when wheels or feet slip, realized motion diverges from commanded actions. Screening, temporal alignment, 3D reconstruction, kinematic adaptation, and multi-track validation turn raw logs into supervision that preserves body–hand coordination.',
    datasetsTitle: "Appendix A · Supplementary Dataset Catalog",
    applicationsTitle: "Appendix B · Supplementary Application Catalog",
    tableB1: "Table B.1",
    applicationsCaption: "Representative mobile manipulation demonstrations across application domains.",
    noApplications: "No records match these filters. Try another domain or status.",
    datasetCount: count => `${count} records`,
    datasetSources: {
      'Human Videos': { label: 'Human Videos', hint: 'Human–object interaction' },
      'Sensorized Demonstrations': { label: 'Sensorized Demonstrations', hint: 'Handheld sensors · Gripper & body pose' },
      'Robot Teleoperation': { label: 'Robot Teleoperation', hint: 'Joint state · Base commands' },
      'Simulation Data': { label: 'Simulation Data', hint: 'Simulated states · Expert trajectories' },
    },
    datasetsNote: 'Select a source to view its records and open a dataset name for the citation. Counts cover the versions reported by the authors and may include stationary segments. ✓ available · ✗ absent · ? unverified · — unspecified or unverified · † sum of distinct parts · ≈ approximate.',
    s3Title: 'Observation and Action Representations',
    s3Lead: 'Turning or advancing the body changes both the onboard viewpoint and the arm’s reachable workspace. Head cameras capture broad scene context during approach, wrist cameras and tactile cues resolve fine alignment at contact, and spatial or task memory relates earlier observations to the robot’s current pose.',
    tabRepr: "Action Parameterization",
    tabFrames: 'Reference Frames',
    tabEncoding: 'Action Encoding',
    actionBody: 'An action parameterization defines what the policy commands and what the controller must infer. When turning with a tray, a policy can command base velocities and arm joints directly, or specify task-space gripper targets and delegate whole-body allocation to a controller.',
    frameBody: 'A reference frame determines which relative motions a policy must represent: a world frame preserves shared scene goals from different starts, a base frame highlights arm compensation on slopes, a gripper frame isolates bimanual relative motion during pouring, an object frame aligns articulated paths, and a camera frame couples reach direction to visual observations.',
    encodingBody: 'Action encoding specifies how targets are anchored over time and represented for learning. Within an action chunk, targets may be absolute poses, offsets from the chunk start, or stepwise increments—and advancing base commands by a lead time Δτ can offset slower base response so base and hand arrive together.',
    s4Title: "Benchmarks and Evaluation",
    applicationsSectionTitle: "Application Progress and Emerging Requirements",
    s4Lead: 'Two robots can both place a mug on the same shelf while one takes a longer route or knocks over a nearby glass. Task success alone cannot separate those runs—or tell us whether demonstrated skills carry over to sustained real-world workflows.',
    performanceTitle: "Performance on Mobile Manipulation Benchmarks",
    performanceBody: 'The survey compares reported task success across seven simulated capability dimensions: long-horizon planning, active perception, memory, whole-body coordination, fine manipulation, instruction generalization, and human–robot interaction. Only three settings report both agent-based and non-agent-based entries: in the 2026 BEHAVIOR-1K Challenge (long-horizon planning), top entries reached 48.2% and 41.2% full-task success, whereas on EBench Instruction the order reversed at 44.6% and 60.0%.',
    coverageTitle: "Evaluation Metrics",
    coverageBody: 'Across all 39 benchmarks, every suite reports task success and 21 track partial progress, whereas only 6 assess collisions and 4 assess stability. Select a metric category to inspect individual metrics, and filter by embodiment to compare coverage.',
    legExplicit: 'Covered',
    legNone: 'No report',
    thEmb: 'Embodiment',
    thBench: 'Benchmark',
    thSetting: 'Setting',
    thYear: 'Year',
    thBenchTasks: 'Tasks',
    thBenchScenes: 'Scenes',
    thComp: 'Completion',
    thEff: 'Efficiency',
    thSafe: 'Safety',
    thAcc: 'Accuracy',
    thAdapt: 'Adaptability',
    metricOverview: 'Overview',
    metricGroup: 'Metric category',
    benchNote: 'Table 1 covers 11 metrics in five categories. A category is covered when at least one of its metrics is defined or reported, even for a subset of tasks. S = simulation · R = real robot · S+R = both · ᶠ = families · — = unreported.',
    industryTitle: "Representative Applications and Demonstrations",
    industryBody: 'Enterprise releases have progressed from early exploration (2022–2024) and expansion (2025) to rapid acceleration (2026). <a href="#applications">Appendix B</a> catalogs 40 representative systems across everyday services, professional operations, and dynamic interaction—comprising 23 controlled demonstrations, 10 field trials, and 7 operational deployments.',
    thDomain: 'Application',
    thSystem: 'Robot / System',
    thDemoTask: 'Demonstrated Task',
    thReadiness: 'Status',
    industryEvidenceNote: 'A demo takes place in a controlled setting, a field trial tests the system on site, and deployment denotes routine operational use. Reported status describes operating setting rather than autonomy level or coordination skill.',
    applicationRequirementsTitle: 'Emerging Application Requirements',
    requirementWorkflowTitle: 'From bounded tasks to integrated workflows',
    requirementWorkflowBody: 'Reorganize movement and manipulation around an overarching work objective as objects, appliances, orders, and workspaces change—such as end-to-end laundry management or multi-stage warehouse fulfillment.',
    requirementContactTitle: 'From localized manipulation to context-dependent interaction',
    requirementContactBody: 'Adapt stance, body posture, and tool contact continuously to people, equipment geometry, and extended work surfaces—from bedside assistance and rack maintenance to wall and ceiling finishing.',
    requirementOperationTitle: 'From task completion to sustained operation',
    requirementOperationBody: 'Evaluate work throughput, operational continuity, safety boundaries, recovery from interruptions, and the frequency of human handoffs across ongoing workflows.',
    s5Title: "Open Challenges and Future Directions",
    s5Lead: 'Two robots can trace the same tool path with equally small tracking error while one retains room to absorb a workpiece shift and the other has already exhausted its reach. In sustained operation, the value of coordination often lies in the options a robot preserves after a successful action.',
    conclusionTitle: 'Conclusion',
    conclusionBody: 'Effective mobile manipulation depends not only on modeling mobility and manipulation jointly, but on how their spatial, temporal, and physical interdependencies are distributed across Planning, Acting, and Controlling. Those architectural choices—shaped by task constraints, robotic embodiments, and inter-module interfaces—directly govern what representations must express and what data must supply. Advancing from isolated demonstrations to reliable, generalizable, and sustained real-world operation calls for tighter cross-layer coordination, morphology-aware transfer across data sources and embodiments, consistent spatiotemporal state across extended interactions, and diagnostic evaluation that attributes coordination gains beyond aggregate task success.',
    citationDraftNote: 'Draft citation. The author list and publication identifier are pending.',
    fig1Lbl: 'Fig. 1.',
    fig1Cap: 'Mobile manipulation from a coordination perspective: door opening illustrates when whole-body coordination is essential (left); the PAC taxonomy, shifting module boundaries, data, and representations explain how it is achieved (center); benchmarks, real-world applications, and open challenges examine what benefits it brings (right).',
    fig2Cap: 'Temporal evolution of coordination in mobile manipulation (1994–2026). Time progresses from left to right and chronologically from each trunk toward its branch tips. Node colors and dots indicate whether a method addresses Planning (P), Acting (A), Controlling (C), or their combinations.',
    fig2Lbl: 'Fig. 2.',
    timelineOverlayAria: 'Interactive paper nodes on the PAC evolution timeline',
    timelineHint: 'Hover any paper to preview · click for details & BibTeX, or ⌘/Ctrl-click to open directly.',
    industryTimelineHint: "Hover a release to preview · click for details, or ⌘/Ctrl-click to open the source.",
    industrySwipeHint: "Swipe horizontally to explore · tap a release for details.",
    tlClickHintMac: "Click for details · ⌘-click to open source ↗",
    tlClickHintWin: "Click for details · Ctrl-click to open source ↗",
    tlZoom: 'Inspect full resolution',
    fig3Cap: 'Coordination mechanisms across functional layers: in Planning, explicit planners and LLM agents select subtasks or generate programs; in Acting, visuomotor policies, VLAs, WAMs, and LLMs generate coordinated motion targets; in Controlling, model-based, learned, and hybrid whole-body controllers realize targets under real-time feedback.',
    fig3Lbl: 'Fig. 3.',
    fig4Cap: 'Functional expansion across layers in mobile manipulation. Dashed lines mark conventional boundaries: a planning agent (↓) can generate motion targets directly or through code, a learned policy (↑) can assess task progress and revise its plan, and a whole-body controller (↑) can determine coordinated arm and base motion from an end-effector target alone.',
    fig4Lbl: 'Fig. 4.',
    bexpAll: 'Overview',
    bexpPause: 'Pause',
    bexpPlay: 'Play',
    bexpPlayAll: 'Play all',
    bexpReplay: 'Replay expansion animation',
    bexpZoom: 'Inspect static figure',
    bexpBackAll: '← All three',
    bexpPhaseBase: 'Conventional layer boundaries',
    bexpPhaseAgent: '1/3 · Planning ↓',
    bexpPhasePolicy: '2/3 · Policy ↑',
    bexpPhaseController: '3/3 · Controller ↑',
    bexpPhaseFull: 'All boundaries expanded',
    bexpClickHint: 'Inspect example',
    fig5Cap: 'Tool-Using Generalists vs. Action-Native Specialists. A generalist coordinates motion through tools, commands, or programs (left). A robotics specialist learns to predict actions natively alongside language (right). Both designs allow cross-layer capabilities: a specialist can reason across tasks, and a generalist can call a learned policy as a tool.',
    fig5Lbl: 'Fig. 5.',
    fig6Cap: 'Data sources and their trade-offs in mobile manipulation: collection-scale pyramid (left), representative acquisition setups linked to Appendix Tables A.1–A.4 (middle), and qualitative comparison across five coordination-relevant dimensions (right).',
    fig6Lbl: 'Fig. 6.',
    fig7Cap: 'Hardware and measurements for sensorized demonstrations. Wearable cameras supply visual observations (camera-only recordings belong to human videos), while handheld grippers, hand interfaces, and whole-body trackers capture tool poses, hand kinematics, tactile or force signals, and body motion.',
    simFilmLbl: 'Simulation film.',
    simFilmCap: 'The 45 simulation datasets of Table A.4, one scene after another, shown with frames from each dataset’s official project page, paper, or video.',
    figDurLbl: 'Fig. 7.',
    figDurCap: 'Reported dataset durations. Each outer sector represents one of the 80 entries with a duration in Tables A.1–A.4. The darker fill extends radially in proportion to log<sub>10</sub>(1&#8202;+&#8202;<i>h</i>) for <i>h</i> hours. Durations may include concurrent views, augmented trajectories, or tasks involving only locomotion or manipulation. Hours therefore do not directly measure the number of whole-body demonstrations.',
    figDurAlt: 'Reported dataset durations: a sunburst of the 80 entries with a reported duration in Tables A.1–A.4, grouped by data source and subgroup, with radial fill proportional to log10(1 + h).',
    fig7Lbl: 'Fig. 8.',
    fig8Cap: 'End-to-end data processing and curation pipeline for heterogeneous mobile manipulation datasets, spanning source-dependent screening, temporal alignment, 3D reconstruction, kinematic adaptation, signal filtering, hierarchical multi-track annotation, and final validation.',
    fig8Lbl: 'Fig. 9.',
    fig9Cap: 'Action parameterization for mobile manipulation: (a) joint-space and task-space primitives across head, torso, arms, hands, and base or legs; (b) direct subsystem commands versus task-space motion targets realized through a whole-body controller.',
    fig9Lbl: 'Fig. 10.',
    fig10Cap: 'Five reference frames for mobile manipulation—world, base, gripper, object or hinge, and camera—illustrating the task structure each frame exposes to a policy.',
    fig10Lbl: 'Fig. 11.',
    fig11Cap: 'Action encoding for mobile manipulation: (a) temporal target anchoring (absolute, start-offset, incremental) and base-command lead timing Δτ; (b) continuous trajectories, discrete tokens, and latent action codes.',
    fig11Lbl: 'Fig. 12.',
    fig12Cap: 'Task success rates across seven simulated mobile manipulation capability dimensions. Dots show the top five reported entries per setting; dashed and solid lines trace the leading agent-based and non-agent-based results. Open circles at zero or empty bars indicate unreported categories, and ranks are comparable only within each setting.',
    fig12Lbl: 'Fig. 13.',
    fig13Cap: 'Chronological timeline of enterprise technical releases in mobile manipulation (2022–2026), tracing publicly documented systems across early exploration (2022–2024), expansion (2025), and surge (2026). Release dates reflect public disclosure rather than deployment scale.',
    fig13Lbl: 'Fig. 14.',
    fig14Cap: 'Representative real-world applications across everyday services (household, retail, food and beverage), professional operations (logistics, manufacturing, maintenance, healthcare, construction), and dynamic interaction (sports and public-space services), corresponding to Appendix Table B.1.',
    fig14Lbl: 'Fig. 15.',
    citeTitle: 'Citation',
    copyBib: 'Copy BibTeX',
    footerTitle: 'Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?',
    footerNote: 'Synced from Overleaf LaTeX & BibTeX source',
    backTop: '↑ Top',
    lbFit: 'Fit',
    drawerTitle: 'Reading List',
    copySavedBib: 'Copy All BibTeX',
    downloadBib: '.bib',
    clearSaved: 'Clear',
  },
  zh: {
    pageTitle: '移动操作中的全身协同：何时需要、如何实现、带来什么？',
    act1: '第一幕 · 何时需要', act2: '第二幕 · 如何实现', act3: '第三幕 · 数据', act4: '第四幕 · 表示', act5: '第五幕 · 评测', act6: '第六幕 · 带来什么',
    metaDesc: '从规划、动作生成与实时控制（PAC）功能框架出发，系统梳理移动操作中的全身协调机制、数据与表示、评测基准、产业应用及开放问题。',
    brandTitle: '移动操作综述',
    greetMorphi: '点击切换墨奇的表情。',
    morphiExpressions: ['笑眯眯', '眨眼', '星星眼', '惊讶', '害羞', '好奇', '气鼓鼓', '泪汪汪', '打哈欠'],
    langSwitchAria: '语言切换',
    tocAria: '文章目录',
    closeAria: '关闭',
    zoomInTitle: '放大',
    zoomOutTitle: '缩小',
    removeTitle: '移除',
    bibHeading: 'BibTeX 引用',
    coverIndex: '研究综述 · 2026 年 12 月 19 日',
    coverMetaCounts: (papers, benchmarks, datasets) =>
      `研究综述 · 2026 年 12 月 19 日 · ${papers} 篇文献 · ${benchmarks} 个基准 · ${datasets} 个数据集`,
    coverTitleMain: '移动操作中的全身协同',
    coverTitleSub: '何时需要、如何实现、带来什么？',
    coverEmblems: '高校校徽',
    btnExplore: '开始阅读',
    btnInspect: '放大查看',
    heroPacP: '规划',
    heroPacA: '动作生成',
    heroPacC: '实时控制',
    heroIdle: '等待放置',
    heroReset: '重置',
    heroHint: '点击地面放置物体',
    heroLegendBase: '底盘',
    heroLegendHand: '末端',
    heroDropObj: '放置物体',
    heroCounts: (q, maxQ, stowed) => `排队 ${q}/${maxQ} · 已收纳 ${stowed}`,
    heroPosterAlt: '移动操作机器人协同底盘、腰部与机械臂从地面拾取物体',
    heroCanvasAria: '交互式三维移动操作机器人地面拾取演示。可使用“放置物体”按钮通过键盘触发拾取。',
    heroPosterCaption: '全身协调：底盘、腰部与机械臂协同动作，从地面拾取物体。',
    heroReasonDefault: '此处无法放置',
    heroPhaseLabels: {
      'Choosing where to stand': '选择站位',
      'Driving over': '开过去',
      'Bending while driving': '边开边弯腰',
      'Reaching down': '向下够',
      'Grasping': '抓取',
      'Lifting': '抬起',
      'Stowing': '放入托盘',
      'Waiting for a drop': '等待放置',
    },
    heroReasons: {
      outside: '不在地面上',
      furniture: '这是家具',
      robot: '离机器人太近',
      crowded: '和其他物体挤在一起',
      'no-stance': '没地方站',
      unreachable: '过不去',
      'queue-full': '最多排 3 个',
    },
    backToTop: '返回顶部',
    btnAbstract: '摘要',
    abstractP1: '在移动操作中，身体的位置与运动决定了手能完成什么动作；反过来，手部任务也决定了身体应当移动到何处、如何移动。以开门为例，机器人既可以选择在门板摆动全程都使把手处于臂展之内的起始站位，也可以在拉门的同时调整机身位置，以顺应不断变化的接触力。既有移动操作综述主要从机器人本体构型、运动规划形式或知识表示切入，更广泛的机器人操作综述则侧重学习范式与模型架构；相比之下，不同系统如何满足同一协调需求、架构选择又如何影响协调行为的学习与执行，仍缺乏系统梳理。与此同时，机器人使用智能体（RUA）日益直接生成动作，学习策略逐步融合任务推理能力，全身控制器也承担起更多运动生成职责。随着推理、动作生成与控制之间的边界日益模糊，一个核心问题随之浮现：协调职责应当如何在机器人系统中分配？',
    abstractP2: '围绕这一问题，本文从协调视角重新审视轮式、足式与混合构型机器人的移动操作研究。我们提出涵盖任务规划（Planning）、动作生成（Acting）与反馈控制（Controlling）的功能分类框架，剖析新兴架构中功能职责分配与整合的不同路线；进一步考察数据采集与处理、观测与动作表示如何刻画移动与操作之间的时空依赖关系；结合现有评测基准与实际应用，揭示既有演示能力与长期持续物理交互需求之间的差距，并归纳长程自主、动态全身协调、不确定性下的安全交互、跨本体迁移、数据扩展与持续学习以及协调感知评测等六大开放挑战。本文旨在厘清何时需要全身协调、如何实现全身协调，以及它能为真实机器人系统带来哪些实质收益。',
    btnCode: 'GitHub',
    plateTitle: '图 1 — 全文总览',
    plateHint: '点击插图全屏缩放查看',
    modePoor: '1 · 站位不当',
    modePlanned: '2 · 接触前规划站位',
    modeWider: '3 · 拉门中协同后撤',
    doorAutoCycle: '↻ 依次演示 1→2→3',
    doorPanelTitle: '站位可达包络',
    doorScrubLabel: '门板开角',
    doorScrubAria: '门板开启角度',
    doorTicksAria: '包络角度刻度',
    doorModesAria: '协调模式切换',
    doorSvgAria: '开门任务全身协调交互演示',
    simWall: '墙体',
    simDoorway: '门洞',
    simHandle: '门把手',
    simReach: '可达范围',
    simDoorArc: '门板轨迹',
    simLegendEnv1: '20° 站位不当',
    simLegendEnv2: '42° 规划站位',
    simLegendEnv3: '84° 协同后撤',
    doorStatusReachOk: '臂展内',
    doorStatusReachLost: deg => `${deg}° 超出臂展`,
    doorStatusStepBack: '底盘协同后撤',
    doorStatusCleared: '大幅拉开',
    doorCanvasCleared: '大幅拉开 · 84°',
    tlFilterAria: '按 PAC 功能层聚焦',
    tlFilterAll: '全部',
    tlFilterPlanning: '规划',
    tlFilterActing: '动作生成',
    tlFilterControlling: '实时控制',
    tlFilterMulti: '跨多层',
    tlFilterOther: '系统 / 其他',
    tlMetaAll: (n, isInd) => (isInd ? `共 ${n} 项发布` : `共 ${n} 篇文献`),
    tlMetaFiltered: (m, total, lbl, isInd) => (isInd ? `${m} / ${total} 项发布 · ${lbl}` : `${m} / ${total} 篇文献 · ${lbl}`),
    covStripOverview: n => `共 ${n} 个评测基准的指标覆盖 · 点击类别展开细项`,
    covStripCategory: (cat, n) => `共 ${n} 个基准中的${cat}细项 · 点击柱条高亮已覆盖行`,
    covStripFocus: (metricLbl, m, n) => `${m} / ${n} 个基准报告「${metricLbl}」`,
    covStripShowAll: '显示全部',
    covStripBackOverview: '← 返回总览',
    s1Title: '引言',
    backgroundTitle: '研究背景',
    s1P1: '如图 1（左）所示，开门任务清晰呈现了全身协调的三级递进：（1）站位不当时，拉门中途把手便会摆出固定臂展；（2）接触前规划合理站位，可在基座不动的情况下将门小幅拉开；（3）在拉门过程中持续协同后撤并转动机身，才能避开门板扫掠并将门大幅拉开。',
    s1P2: '无论是轮式移动操作机器人、四足机器人、双足人形机器人还是轮腿混合机器人，“如何在机器人系统中分配协调职责”都可展开为以下三个问题：',
    q1Head: '问题一 · 何时需要全身协调？',
    q1Body: '哪些任务只需在接触前选好单一站位，哪些任务又要求机身与末端在交互全程持续协同调整？',
    q2Head: '问题二 · 如何实现全身协调？',
    q2Body: '规划、动作生成与实时控制如何分担协调决策？数据与表示又如何刻画二者的时空耦合？',
    q3Head: '问题三 · 全身协调带来哪些收益？',
    qGo1: '开门演示 · 图 1 左',
    qKicker: '核心三问 · 综述脉络',
    qHint: '点击跳转至对应章节',
    qTag1: '问题一',
    qTag2: '问题二',
    qTag3: '问题三',
    qGo2: '第 3–5 节',
    qGo3: '第 6–8 节',
    q3Body: '除任务成功率外，全身协调如何提升执行效率、接触安全性、抗扰恢复与长期连续作业能力？',
    s2Title: "移动与操作之间的协调机制",
    s2TimelineTitle: "移动操作研究进展",
    s2TimelineLead: '从 1994 至 2026 年，移动操作经历了基于模型的控制、机器人学习、基础模型到机器人使用智能体（RUA）的演进。从协调视角看，这些方法覆盖三项逻辑功能：规划（Planning）确定任务序列与空间目标，动作生成（Acting）生成协调的机身与末端运动目标，实时控制（Controlling）依据实时状态与接触反馈调节全身执行。由于 PAC 划分的是功能角色而非固定模块，单一方法可以同时覆盖多个层级。',
    s2Mechanisms: "各功能层的协调机制",
    s2StacksTitle: "一个模块可以跨越多个功能层",
    s2StacksLead: '规划、动作生成与实时控制不必与独立模块一一对应。究竟由哪个模块来协调机身与肢体，取决于上游接口规定了什么、又留出了哪些自由度：上游接口对全身运动规定得越少，协调决策就越向下游转移。',
    bexpTabsAria: '模块跨层边界扩展',
    bexpSvgTitle: '移动操作中的跨层功能扩展',
    bexpSvgDesc: '虚线分隔传统三层边界。动态曲线与箭头展示职责如何跨层扩展：规划智能体可直接设定姿态或速度目标，学习策略可判断进展并调整计划，全身控制器仅凭手部末端目标即可协调生成手臂与底盘运动。',
    bexpHitAgentAria: '聚焦规划智能体的跨层扩展',
    bexpHitPolicyAria: '聚焦学习策略的跨层扩展',
    bexpHitCtrlAria: '聚焦全身控制器的跨层扩展',
    bexpAgentHead: '规划智能体',
    bexpAgentRole: '规划',
    bexpAgentTask1: '推理任务目标',
    bexpAgentTask2: '并规划子任务序列',
    bexpPolicyHead: '学习策略',
    bexpPolicyRole: '动作生成',
    bexpPolicyTask: '预测手臂与底盘运动',
    bexpCtrlHead: '全身控制器',
    bexpCtrlRole: '实时控制',
    bexpCtrlTask1: '跟踪运动目标',
    bexpCtrlTask2: '维持全身平衡',
    bexpExpAgent1: '设定姿态或速度目标',
    bexpExpAgent2: '经由大模型或所写程序',
    bexpExpPolicy1: '判断任务执行进展',
    bexpExpPolicy2: '并动态调整规划方案',
    bexpExpCtrl1: '协调生成手臂与底盘运动',
    bexpExpCtrl2: '仅需给定手部末端目标',
    generalTitle: '通用智能体还是机器人专用模型？',
    generalLead: '当上游模型需要同时协调机身与肢体运动时，这种能力从何而来：通用基础模型能否依靠工具调用、指令与程序完成协调，还是必须将机器人动作作为原生模态与语言一同学习？机器人领域训练与原生动作输出并不等同——经机器人训练的模型仍可输出结构化文本指令，通用智能体也可将学习策略作为工具调用。',
    toolHead: '工具调用型通用智能体的论据',
    toolBody: '在 PLAMI 的 15 项 RoboCasa365 任务（150 次试验）中，配备工具集的智能体成功率为 68%，引入学习策略工具后升至 80%；若保留该策略却移除智能体的直接控制，成功率则降至 52%。MobileRUA 同样将导航原语与底盘、躯干及手部的直接控制相结合。',
    policyHead: '动作原生型专用模型的论据',
    policyBody: 'Ora 在保留语言推理的同时，仅用 5 个词元即可编码一段以 30 Hz 执行的双臂动作块。在 π1 实验中，实机吞吐量达 30.6 次成功/小时（工具调用型视觉语言模型仅为 4.6 与 2.3 次）；在下游动作训练一致的长程任务子集上，将动作原生预训练替换为同规模 Qwen3-VL 骨干后，每小时成功次数从 9.8 降至 3.4。',
    generalNote: '上述端到端对比同时受动作表示、控制接口、推理延迟与训练数据影响；其中究竟有多少收益直接来自原生动作模态或底盘—手臂协调，仍是待解的开放问题。',
    dataTitle: '数据采集与处理',
    dataLead: '双手端托盘转过拐角的过程同时耦合了转向轨迹、手腕姿态补偿与托盘稳定性。机器人能从中学习到哪些协调信号，取决于各数据源记录了哪些物理量，以及处理流程如何在时空上对齐异构数据流。',
    tabSources: '数据来源',
    tabPipeline: "数据处理",
    sourcesBody: '训练数据来自四类互补来源：人类视频具备广泛的场景与任务规模；传感器示范补充追踪到的手部、全身或接触测量；机器人遥操作记录与本体匹配的状态及控制指令；仿真则提供可控的完整场景状态并能反复生成罕见情形。',
    processBody: '异构数据流往往运行在独立时钟与随动机身坐标系下；当车轮或足端打滑时，实际运动还会偏离控制指令。通过筛选、时序对齐、三维重建、运动学适配与多轨标注验证，可将原始记录转化为保留机身—手部协调关系的监督信号。',
    datasetsTitle: "附录 A · 补充数据集目录",
    applicationsTitle: "附录 B · 补充应用目录",
    tableB1: "表 B.1",
    applicationsCaption: "不同应用领域的代表性移动操作演示。",
    noApplications: "没有符合条件的记录，请切换应用领域或部署状态。",
    datasetCount: count => `${count} 条记录`,
    datasetSources: {
      'Human Videos': { label: '人类视频', hint: '人与物体的交互' },
      'Sensorized Demonstrations': { label: '传感器示范', hint: '手持传感器 · 夹爪与身体位姿' },
      'Robot Teleoperation': { label: '机器人遥操作', hint: '关节状态 · 底盘指令' },
      'Simulation Data': { label: '仿真数据', hint: '仿真状态 · 专家轨迹' },
    },
    datasetsNote: '选择来源展开记录，点击数据集名称查看文献与 BibTeX。数据规模按原作者报告的版本统计，可能包含静止片段。✓ 提供 · ✗ 缺失 · ? 待核实 · — 未报告或未核实 · † 分项相加 · ≈ 约数。',
    s3Title: '观测与动作表示',
    s3Lead: '机身的转向或推进会同时改变车载相机视角和机械臂可达工作空间。接近阶段由头部相机捕捉全局场景上下文，接触阶段由腕部相机与触觉线索完成精细对齐，空间或任务记忆则将早期观测与机器人当前位姿关联起来。',
    tabRepr: "动作参数化",
    tabFrames: '参考系',
    tabEncoding: '动作编码',
    actionBody: '动作参数化定义了策略直接指令哪些变量、又由控制器推断哪些运动。端托盘转向时，策略既可以直接指令底盘速度与双臂关节角，也可以只指定任务空间的双夹爪目标，将全身运动分配交给控制器。',
    frameBody: '参考系决定了策略需要表征哪些相对运动：世界系保留不同起点下的共同空间目标，底盘系凸显斜坡上的手臂姿态补偿，夹爪系分离倒水时的双手相对运动，物体（铰链）系对齐铰接轨迹，相机系则将伸手方向与视觉观测直接耦合。',
    encodingBody: '动作编码规定了目标在时间上的锚定方式与学习表示形式。在一个动作块内，目标可以表示为绝对位姿、相对块起点的偏移或单步增量；将底盘指令提前 Δτ 下发，可抵消底盘较慢的响应，使底盘与手部同时到位。',
    s4Title: "基准与评测",
    applicationsSectionTitle: "应用进展与新兴需求",
    s4Lead: '两台机器人都能把杯子放到同一层货架上，但其中一台可能绕了远路，或碰倒了旁边的玻璃杯。仅凭任务成功率无法区分这两次执行，也无法判断演示中的技能能否迁移到长期连续的实际工作流。',
    performanceTitle: "移动操作基准上的表现",
    performanceBody: '综述对比了七项仿真能力维度上的任务成功率：长程规划、主动感知、记忆、全身协调、精细操作、指令泛化与人机交互。其中仅三项设置同时报告了智能体与非智能体方法的结果：在 2026 年 BEHAVIOR-1K 挑战赛（长程规划）中，两组最佳完整任务成功率分别为 48.2% 与 41.2%；而在 EBench 指令泛化评测中，领先顺序反转为 44.6% 与 60.0%。',
    coverageTitle: "评测指标",
    coverageBody: '在全部 39 个评测基准中，所有套件均报告任务成功率，21 个追踪子阶段进度，但仅 6 个评估碰撞、4 个评估稳定性。选择指标类别可查看具体细项，并按本体类型筛选比较覆盖情况。',
    legExplicit: '已覆盖',
    legNone: '未报告',
    thEmb: '本体',
    thBench: '评测基准',
    thSetting: '环境',
    thYear: '年份',
    thBenchTasks: '任务数',
    thBenchScenes: '场景数',
    thComp: '完成度',
    thEff: '效率',
    thSafe: '安全',
    thAcc: '准确性',
    thAdapt: '适应性',
    metricOverview: '总览',
    metricGroup: '指标类别',
    benchNote: '表 1 涵盖五类共 11 项指标。只要某基准定义或报告了某类别中的至少一项指标（即使仅针对部分任务），即记为已覆盖。S = 仿真 · R = 实机 · S+R = 仿真与实机 · ᶠ = 任务族 · — = 未报告。',
    industryTitle: "代表性应用与演示",
    industryBody: '企业技术发布经历了早期探索（2022—2024）、扩展（2025）与加速推进（2026）三个阶段。<a href="#applications">附录 B</a> 收录了日常服务、专业作业与动态交互三大领域的 40 项代表性系统，包括 23 项受控演示、10 项现场试验与 7 项实际部署。',
    thDomain: '应用场景',
    thSystem: '机器人 / 系统',
    thDemoTask: '演示任务',
    thReadiness: '部署状态',
    industryEvidenceNote: '演示在受控环境中完成，现场试验在实际作业场地开展，已部署代表投入日常运行。所列状态描述的是运行场景，并不直接量化自主等级或协调能力。',
    applicationRequirementsTitle: '新兴应用需求',
    requirementWorkflowTitle: '从受限任务走向完整工作流',
    requirementWorkflowBody: '随着物品、设备、订单与工作空间状态变化，围绕整体作业目标动态重组移动与操作序列——如跨工位洗衣管理或多环节仓储履约。',
    requirementContactTitle: '从局部操作走向情境依赖交互',
    requirementContactBody: '在任务推进过程中根据人员姿态、设备几何与大范围作业表面持续调整站位、全身姿态与工具接触——如床旁护理、机柜维护与墙顶面施工。',
    requirementOperationTitle: '从单次完成走向持续稳定运行',
    requirementOperationBody: '在持续运行的业务流程中综合评估作业吞吐量、连续性、安全边界、中断恢复能力与人工接管频率。',
    s5Title: "开放挑战与未来方向",
    s5Lead: '两台机器人可以以同样微小的跟踪误差走完同一条工具轨迹：一台仍留有调整余地来吸收工件偏移，另一台却已伸展到极限，只能断开接触重新挪位。在持续作业中，协调的价值往往体现在一次成功动作之后机器人还保有哪些可行选择。',
    conclusionTitle: '结论',
    conclusionBody: '高效的移动操作不仅取决于是否对移动与操作进行联合建模，更取决于如何在规划、动作生成与实时控制三层之间分配并消解二者的空间、时间与物理耦合。这些受任务约束、机器人本体与模块接口共同塑造的架构选择，直接决定了表示需要刻画哪些依赖关系、数据又需要提供何种监督。要推动移动操作从孤立技能与受控演示走向可靠、可泛化、可持续的真实环境运行，未来仍需深化跨层协调、实现跨数据源与跨本体的形态感知迁移、在长程交互中维持一致的时空状态，并建立能在总体成功率之外归因协调收益的诊断式评测体系。',
    citationDraftNote: '以下为草稿引用，作者名单与正式发表标识待补。',
    fig1Lbl: '图 1',
    fig1Cap: '协调视角下的移动操作：以开门说明何时需要全身协调（左）；围绕 PAC 功能分类、跨层边界演化以及数据与表示阐述如何实现协调（中）；结合评测基准、实际应用与开放问题考察协调带来的收益（右）。',
    fig2Cap: '移动操作协调方法的时间演进（1994—2026）。时间从左向右推进，同一分支内由主干向末端按时间排列；节点底色与圆点标示该方法覆盖规划（P）、动作生成（A）、实时控制（C）或它们的多层组合。',
    fig2Lbl: '图 2',
    timelineOverlayAria: 'PAC 演进时间线上的交互论文节点',
    timelineHint: '悬停任意论文可预览，点击查看详情与 BibTeX，按住 ⌘/Ctrl 点击直达原文。',
    industryTimelineHint: "悬停预览，点击发布条目查看详情，按住 ⌘/Ctrl 点击直达原文。",
    industrySwipeHint: "左右滑动浏览时间线，轻点条目查看详情。",
    tlClickHintMac: "点击查看详情与 BibTeX · ⌘+点击直达原文 ↗",
    tlClickHintWin: "点击查看详情与 BibTeX · Ctrl+点击直达原文 ↗",
    tlZoom: '全屏缩放查看原图',
    fig3Cap: '各功能层的协调机制：规划层通过显式规划器或大模型智能体选择子任务、生成可执行程序；动作生成层通过视觉运动策略、VLA、WAM 或大模型生成协调的运动目标；实时控制层通过基于模型、学习式或混合式全身控制器利用实时反馈完成跟踪执行。',
    fig3Lbl: '图 3',
    fig4Cap: '移动操作中的跨层功能扩展。虚线标示传统层级边界：规划智能体（↓）可直接或通过程序生成运动目标，学习策略（↑）可评估任务进展并修正计划，全身控制器（↑）仅凭末端执行器目标即可协调生成手臂与底盘运动。',
    fig4Lbl: '图 4',
    bexpAll: '总览',
    bexpPause: '暂停',
    bexpPlay: '播放',
    bexpPlayAll: '播放总览',
    bexpReplay: '重播边界扩展动画',
    bexpZoom: '查看静态原图',
    bexpBackAll: '← 返回三层总览',
    bexpPhaseBase: '传统三层边界',
    bexpPhaseAgent: '1/3 · 规划层下探 ↓',
    bexpPhasePolicy: '2/3 · 策略层上探 ↑',
    bexpPhaseController: '3/3 · 控制层上探 ↑',
    bexpPhaseFull: '三层边界全部展开',
    bexpClickHint: '查看案例',
    fig5Cap: '使用工具的通才与动作原生的专才。通才通过工具、指令或程序来协调运动（左）；机器人专才则在语言之外学习原生地预测动作（右）。两种设计都允许跨层能力：专才可以跨任务推理，通才也可以把学习得到的策略当作工具调用。',
    fig5Lbl: '图 5',
    fig6Cap: '移动操作数据来源及其权衡：潜在采集规模金字塔（左）、对应论文附录表 A.1–A.4 的代表性采集设置（中），以及五个协调相关维度的定性对比雷达图（右）。',
    fig6Lbl: '图 6',
    fig7Cap: '传感器示范的硬件与测量信号。可穿戴相机提供视觉观测（仅含相机的记录归入人类视频），手持夹爪、手部接口与全身追踪设备则分别采集工具位姿、手部运动学、触觉或力信号以及全身运动。',
    simFilmLbl: '仿真影像',
    simFilmCap: '表 A.4 中的 45 个仿真数据集逐幕放映，画面取自各数据集官方项目页、论文或视频。',
    figDurLbl: '图 7',
    figDurCap: '报告的数据集时长。每个外圈扇区对应表 A.1–A.4 中报告了时长的 80 个条目之一。较深的填充沿径向延伸，长度与 log<sub>10</sub>(1&#8202;+&#8202;<i>h</i>) 成正比，<i>h</i> 为小时数。时长可能包含并发视角、增广轨迹，或仅涉及移动、仅涉及操作的任务，因此小时数并不能直接衡量全身示范的数量。',
    figDurAlt: '报告的数据集时长：表 A.1–A.4 中 80 个报告了时长的条目组成的旭日图，按数据来源与子类分组，径向填充与 log10(1 + h) 成正比。',
    fig7Lbl: '图 8',
    fig8Cap: '异构移动操作数据集的端到端处理与治理管线，涵盖按来源筛选、时序对齐、三维重建、运动学适配、信号过滤、分层多轨标注与最终验证。',
    fig8Lbl: '图 9',
    fig9Cap: '移动操作的动作参数化：（a）头部、躯干、手臂、手部及底盘或下肢在关节空间与任务空间中的动作原语；（b）直接控制子系统与经由全身控制器实现任务空间运动目标的对比。',
    fig9Lbl: '图 10',
    fig10Cap: '移动操作中的五种参考系——世界系、底盘系、夹爪系、物体或铰链系以及相机系——展示不同坐标系各自向策略突出的任务约束结构。',
    fig10Lbl: '图 11',
    fig11Cap: '移动操作的动作编码：（a）目标时序锚定方式（绝对目标、起点偏移、单步增量）及底盘指令提前量 Δτ；（b）连续轨迹、离散词元与潜在动作编码。',
    fig11Lbl: '图 12',
    fig12Cap: '七项移动操作仿真能力维度上的任务成功率。圆点表示各设置下排名前五的结果，虚线与实线分别追踪智能体与非智能体方法的领先表现；零点空心圆或空白柱表示该类别未报告结果，排名仅在同一设置内可比。',
    fig12Lbl: '图 13',
    fig13Cap: '移动操作企业技术发布时间线（2022—2026），梳理附有公开技术文档的系统在早期探索（2022—2024）、扩展（2025）与爆发（2026）三阶段的演进。发布时间仅代表公开披露节点，并不衡量实际部署规模。',
    fig13Lbl: '图 14',
    fig14Cap: '移动操作在日常服务（家庭、零售、餐饮）、专业作业（物流、制造、维护、医疗、建筑）与动态交互（运动、公共空间服务）中的代表性实际应用，对应论文附录表 B.1。',
    fig14Lbl: '图 15',
    citeTitle: '引用',
    copyBib: '复制 BibTeX',
    footerTitle: '移动操作中的全身协同：何时需要、如何实现、带来什么？',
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
const BOUNDARY_TRENDS = [
  {
    id: 'agent', tabEn: 'Planning agent', tabZh: '规划智能体',
    dirEn: 'Planning → Acting', dirZh: '规划 → 动作生成', arrow: '↓',
    titleEn: 'Agents command motion and synthesize feedback loops', titleZh: '智能体直接下发动作并编写闭环反馈',
    en: 'OpenRUA writes a Python loop for drawer opening that checks finger separation and hand displacement after each short pull, stopping if the grip slips or stalls without another model call. MobileRUA projects dual-arm reachability masks onto camera views to pair navigation primitives with direct base, torso, and hand commands.',
    zh: 'OpenRUA 为拉抽屉编写闭环程序，在每次短拉后检查夹爪开度与末端位移，一旦抓握滑脱或停滞即刻停机，无需再次调用模型；MobileRUA 则将双臂可达域掩码投影至相机画面，把导航原语与底盘、躯干及手部的直接运动指令结合起来。',
    papers: ['chu2026openrua', 'song2026mobilerua', 'tang2026pear']
  },
  {
    id: 'policy', tabEn: 'Learned policy', tabZh: '学习策略',
    dirEn: 'Acting → Planning', dirZh: '动作生成 → 规划', arrow: '↑',
    titleEn: 'Policies infer subtasks and revise strategies from memory', titleZh: '策略推断子任务并借助记忆调整方案',
    en: 'In π0.5, a single model infers semantic subtasks at a lower rate and outputs continuous base and arm actions at a higher rate. Augmented with short-term visual and long-term language memory, π0.6-MEM recalls unsuccessful attempts to adapt its strategy—such as reversing a refrigerator-door pull—while τ0-VLA pairs a low-level policy with high-level reasoning and world models.',
    zh: 'π0.5 用单一模型以较低频率推断语义子任务、以较高频率输出连续底盘与手臂动作；引入短期视觉与长期语言记忆后，π0.6-MEM 能回顾失败尝试并改变拉冰箱门的方向；τ0-VLA 则将底层策略与高层推理模型和世界模型协同起来。',
    papers: ['pi2025pi05', 'torne2026mem', 'cai2026tau0vla']
  },
  {
    id: 'controller', tabEn: 'Whole-body controller', tabZh: '全身控制器',
    dirEn: 'Controlling → Acting', dirZh: '实时控制 → 动作生成', arrow: '↑',
    titleEn: 'Controllers allocate whole-body motion from hand targets', titleZh: '控制器由手部目标自主分配全身运动',
    en: 'When upstream targets omit body references, coordination shifts downstream: HoMeR allocates base and arm motion from end-effector poses via constrained inverse kinematics, UMI-on-Legs learns via RL to anticipate leg stepping from future hand trajectories, PolyMorphWBC adapts base motion to arm morphology, and Whole-Body UMI expands hand-only trajectories into full-body references.',
    zh: '当上游接口省略机身参考时，协调职责便下移至控制器：HoMeR 通过带约束逆运动学由末端位姿分配底盘与手臂动作，UMI-on-Legs 用强化学习根据未来手部轨迹预判迈步与姿态，PolyMorphWBC 使底盘配合机械臂构型自适应运动，Whole-Body UMI 则将纯手部轨迹扩展为全身参考轨迹。',
    papers: ['sundaresan2026homer', 'ha2025umionlegs', 'li2026polymorphwbc', 'nai2026wholebodyumi']
  }
];

const CHALLENGES = [
  {
    id: 'c1',
    num: '01',
    titleEn: 'Long-horizon spatiotemporal coordination',
    titleZh: '长程时空协调',
    qEn: 'Will an action that succeeds now eliminate the last viable approach several steps later?',
    qZh: '当下顺利完成的动作，会不会堵死几步之后唯一可行的接近路线？',
    nowEn: 'Planners and memory modules can select a collision-free placement and track object locations across rooms.',
    nowZh: '现有规划器与记忆模块可以选择无碰撞的放置位置，并在跨房间移动中跟踪物体位置。',
    gapEn: 'Placing an object can block the only viable approach to a shelf steps later, or a localization pause can miss a moving target.',
    gapZh: '眼前的放置位置可能挡住几步之后接近货架的唯一通道，途中停顿定位也可能错过运动目标的拦截窗口。',
    dirEn: 'Compare equally easy placements that leave different numbers of viable downstream approaches under a fixed compute budget.',
    dirZh: '在固定计算预算下对比执行难度相同但留给后续步骤可行接近路线数不同的方案，检验规划器能否识别关键瓶颈。',
    papers: ['kaelbling2013integrated', 'sec4jauhri2024actpermoma', 'sec4liu2025dynamem']
  },
  {
    id: 'c2',
    num: '02',
    titleEn: 'Whole-body contact and dynamic coordination',
    titleZh: '全身接触与动态协调',
    qEn: 'While pulling a cart, can the robot sustain the required force as it takes a step?',
    qZh: '拉动推车时，机器人能否在迈步过渡中持续维持所需拉力？',
    nowEn: 'A robot may be able to sustain the required pulling or pushing force in both its initial and final stances.',
    nowZh: '机器人在起始站姿与结束站姿下，往往都能分别提供所需的推拉接触力。',
    gapEn: 'Unloading one foot shifts support and can destabilize a legged robot, while pushing harder on wheels can leave too little traction to steer.',
    gapZh: '足式机器人抬脚卸载会改变支撑条件并诱发失衡；轮式底盘增大推力时，也可能因牵引力不足而难以转向。',
    dirEn: 'At matched hand-tracking accuracy, vary the direction and onset of unexpected loads across support transitions to test when new contacts are required.',
    dirZh: '在末端跟踪精度一致的前提下，于支撑切换过程中改变突发载荷的方向与时刻，检验何时必须从力重分配转向改变接触点。',
    papers: ['sleiman2023versatile', 'ciebielski2025task', 'zou2026forpc']
  },
  {
    id: 'c3',
    num: '03',
    titleEn: 'Safe coordination under uncertainty',
    titleZh: '不确定性下的安全协调',
    qEn: 'When contact forces build, is there time to pause and replan—or must the controller act locally?',
    qZh: '接触力持续累积时，还来得及停下重规划，还是必须由底层就地响应？',
    nowEn: 'Before contact, a robot can pause to re-observe a fixture, or run a local loop that halts pulling if hand progress stalls.',
    nowZh: '接触发生前，机器人可以停下重新观察夹具，或运行局部反馈循环在拉动停滞时立即停机。',
    gapEn: 'Holding a spring-loaded door already consumes effort, leaving little disturbance margin—and body compensation can exhaust the space needed to withdraw a tool.',
    gapZh: '撑住带回弹力的门本就占用出力裕度，等待期间难以抵御扰动；靠移动机身维持工具轨迹，还可能耗尽安全退刀空间。',
    dirEn: 'Decouple target-update latency from retreat-margin estimates under varying contact loads to test what faster local loops can safely decide.',
    dirZh: '在不同接触负载下解耦测试目标更新延迟与剩余可退空间估计，界定高频局部回路可安全自主决策的范围。',
    papers: ['chu2026openrua', 'song2026mobilerua', 'mmencrtc']
  },
  {
    id: 'c4',
    num: '04',
    titleEn: 'Cross-embodiment representations of coordination',
    titleZh: '跨本体的协调表示',
    qEn: 'Which parts of a demonstration reflect task constraints, and which depend on the demonstrator’s body?',
    qZh: '示范中哪些部分由任务几何决定，哪些又取决于示范者自身的身体结构？',
    nowEn: 'A hinge constrains a lid’s path regardless of embodiment, while policies can transfer hand-and-gaze targets or share parameters across robots.',
    nowZh: '铰链对盖子轨迹的约束与本体无关；现有方法可迁移手眼目标，或在不同形态机器人之间共享策略参数。',
    gapEn: 'Prescribing full-body motion can rule out viable strategies for a new robot, yet omitting body contact hides whether a resting hand bore weight.',
    gapZh: '完整规定全身动作会排除新本体的可行策略，但完全删去机身接触又无法区分扶在台面上的手是在借力支撑还是仅作轻触。',
    dirEn: 'Hold object trajectories fixed while varying support needs across platforms to test whether pose, contact timing, and load cues prevent transfer errors.',
    dirZh: '固定物体运动轨迹并改变不同平台的支撑需求，检验位姿、接触时序与载荷信息能否同时避免漏掉必要支撑和照搬多余支撑。',
    papers: ['xu2026hommi', 'sec4doshi2025crossformer']
  },
  {
    id: 'c5',
    num: '05',
    titleEn: 'Data scaling and continual learning',
    titleZh: '数据扩展与持续学习',
    qEn: 'Can separate navigation and fixed-base logs replace synchronized experience—and who supplied each correction?',
    qZh: '分离的导航与固定基座日志能否替代同步全身经验？轨迹中的修正又由谁做出？',
    nowEn: 'Co-training with fixed-base demonstrations can improve mobile tasks, and downstream grasp outcomes can refine upstream approach choices.',
    nowZh: '联合固定基座示范训练有助于提升移动操作性能，下游抓取成败也能反哺上游接近与停靠决策。',
    gapEn: 'Separate logs omit wrist compensation during loaded turns, trajectories alone cannot separate operator, policy, and controller corrections, and updated approaches can shift grasp views.',
    gapZh: '分离数据缺少负重转弯时的手腕补偿；单凭轨迹无法区分修正来自操作员、策略还是控制器；更新接近策略还可能使抓取面对陌生视角。',
    dirEn: 'Record commands at every interface alongside measured motion, test held-out speed–load pairs under fixed budgets, and evaluate updated skills from shared states.',
    dirZh: '同步记录各层接口指令与实测运动，在固定预算下测试未见过的速度—负载组合，并从同一中间状态交叉评测更新前后的策略。',
    papers: ['fu2025mobilealoha', 'm4m', 'nav4manip']
  },
  {
    id: 'c6',
    num: '06',
    titleEn: 'Evaluating mobility–manipulation coordination',
    titleZh: '评测移动与操作的协调能力',
    qEn: 'Does task success actually require coordination—and which decision caused a failure, delay, or collision?',
    qZh: '任务成功是否真正考验了协调能力？失败、延迟或碰撞又源于哪一步决策？',
    nowEn: 'Benchmarks increasingly span multi-room tasks and diverse scenes, with several suites adding stage progress or stability metrics.',
    nowZh: '评测基准已拓展至跨房间任务与多样化场景，部分套件还引入了分阶段进度或稳定性指标。',
    gapEn: 'When almost any nearby stance permits a grasp, task success reveals little about approach planning—and aggregate scores leave repositioning delays and collisions unattributed.',
    gapZh: '当目标附近几乎任意站位都能抓取时，成功率难以反映接近规划水平；单一总分也无法归因反复挪位耗时与底盘碰撞的根源。',
    dirEn: 'Vary feasible approach margins within the same task while logging synchronized base, arm, object, and contact-force trajectories for counterfactual attribution.',
    dirZh: '在同一任务中系统收紧可行接近裕度，并全程同步记录底盘、手臂、物体轨迹与接触力，支持单变量反事实归因评测。',
    papers: ['sec5zhu2026locoman', 'yenamandra2023homerobot']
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
    () => showToast(CURRENT_LANG === 'zh' ? '复制失败' : 'Copy failed')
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

/* ---------- Runtime Hero Metadata Counts ---------- */
function updateCoverMeta() {
  const el = document.getElementById('coverMeta');
  if (!el) return;
  const dict = I18N[CURRENT_LANG];
  if (SURVEY_COUNTS.papers > 0 && typeof dict.coverMetaCounts === 'function') {
    el.textContent = dict.coverMetaCounts(
      SURVEY_COUNTS.papers,
      SURVEY_COUNTS.benchmarks,
      SURVEY_COUNTS.datasets
    );
  } else {
    el.textContent = dict.coverIndex;
  }
}

/* ---------- §1 Interactive Door-Opening Coordination Demo ---------- */
// Top-down door geometry (SVG px). The hinge is at (270, 44); the 150 px door
// swings toward the room, its handle 136 px out on the room-side face.
const DOOR_HINGE = { x: 270, y: 44 };
// Arm reach (68 + 63 px) is about 0.87 door widths, as on real mobile manipulators.
const DOOR_LEN = 150, DOOR_HALF_T = 5, DOOR_L1 = 68, DOOR_L2 = 63, DOOR_BASE_R = 28;

function doorHandleCoords(doorAngle) {
  const rad = (doorAngle * Math.PI) / 180;
  return {
    hx: 270 + 136 * Math.cos(rad) - 9 * Math.sin(rad),
    hy: 44 + 136 * Math.sin(rad) + 9 * Math.cos(rad),
    tipX: 270 + 150 * Math.cos(rad),
    tipY: 44 + 150 * Math.sin(rad),
  };
}

function doorPointSegDist(p, a, b) {
  const vx = b.x - a.x, vy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * vx + (p.y - a.y) * vy) / (vx * vx + vy * vy)));
  return Math.hypot(p.x - a.x - t * vx, p.y - a.y - t * vy);
}

// Closest distance between segments pq and ab (none of the links may cut the door).
function doorSegDist(p, q, a, b) {
  const cross = (o, s, t) => (s.x - o.x) * (t.y - o.y) - (s.y - o.y) * (t.x - o.x);
  const d1 = cross(a, b, p), d2 = cross(a, b, q), d3 = cross(p, q, a), d4 = cross(p, q, b);
  if (((d1 > 0) !== (d2 > 0)) && ((d3 > 0) !== (d4 > 0))) return 0;
  return Math.min(doorPointSegDist(p, a, b), doorPointSegDist(q, a, b), doorPointSegDist(a, p, q), doorPointSegDist(b, p, q));
}

// Two-link reach that respects the door: exact link lengths, the body clear of
// the swing and in front of the door (the side the handle faces), no link
// through the panel, and the hand arriving from the handle's side. Returns
// null when the handle cannot be held from this base pose.
function doorReach(bx, by, doorAngle) {
  const rad = (doorAngle * Math.PI) / 180;
  const n = { x: -Math.sin(rad), y: Math.cos(rad) };
  const { hx, hy, tipX, tipY } = doorHandleCoords(doorAngle);
  const B = { x: bx, y: by }, tip = { x: tipX, y: tipY }, G = { x: hx, y: hy };
  if (doorPointSegDist(B, DOOR_HINGE, tip) < DOOR_BASE_R + DOOR_HALF_T) return null;
  if ((bx - DOOR_HINGE.x) * n.x + (by - DOOR_HINGE.y) * n.y < DOOR_BASE_R * 0.5) return null;
  const dx = hx - bx, dy = hy - by, dist = Math.hypot(dx, dy);
  if (dist > DOOR_L1 + DOOR_L2 - 0.5 || dist < Math.abs(DOOR_L1 - DOOR_L2) + 1) return null;
  const heading = Math.atan2(dy, dx);
  const bend = Math.acos(Math.max(-1, Math.min(1, (DOOR_L1 ** 2 + dist ** 2 - DOOR_L2 ** 2) / (2 * DOOR_L1 * dist))));
  // Prefer the outboard elbow; it never flips along the three demonstrated motions.
  for (const side of [-1, 1]) {
    const E = { x: bx + DOOR_L1 * Math.cos(heading + side * bend), y: by + DOOR_L1 * Math.sin(heading + side * bend) };
    const frontSide = (E.x - hx) * n.x + (E.y - hy) * n.y > 2;
    if (frontSide && doorSegDist(B, E, DOOR_HINGE, tip) >= DOOR_HALF_T + 3
      && doorSegDist(E, G, DOOR_HINGE, tip) >= DOOR_HALF_T + 1.4) {
      return { ex: E.x, ey: E.y, gx: hx, gy: hy, clamped: false };
    }
  }
  return null;
}

const DOOR_MODES = ['poor', 'planned', 'wider'];
// Stances found by searching the reach model above. Standing close on the
// latch side, the door swings into the body at about 20 deg; standing back,
// a fixed base holds the handle to 42 deg; no fixed base gets past ~49 deg.
const DOOR_POOR_STANCE = { x: 479, y: 134, limit: 19.75 };
const DOOR_PLANNED_STANCE = { x: 400, y: 182, limit: 42.25 };
// Stage 3 steps back and swings round to the hinge side, ending behind the
// door and holding it open. Every degree of this path was checked for reach.
const DOOR_STEP_C1 = { x: 300, y: 200 };
const DOOR_STEP_C2 = { x: 260, y: 220 };
const DOOR_STEPBACK_END = { x: 160, y: 160 };

function doorHeadingTo(bx, by, doorAngle) {
  const { hx, hy } = doorHandleCoords(doorAngle);
  return (Math.atan2(hy - by, hx - bx) * 180) / Math.PI;
}

// Stage 3: step back along a smooth curve while turning toward the handle.
function doorStepBackPose(u) {
  const k = Math.max(0, Math.min(1, u));
  const t = k * k * (3 - 2 * k), w = 1 - t;
  const a = DOOR_PLANNED_STANCE, c1 = DOOR_STEP_C1, c2 = DOOR_STEP_C2, b = DOOR_STEPBACK_END;
  const bx = w * w * w * a.x + 3 * w * w * t * c1.x + 3 * w * t * t * c2.x + t * t * t * b.x;
  const by = w * w * w * a.y + 3 * w * w * t * c1.y + 3 * w * t * t * c2.y + t * t * t * b.y;
  return { bx, by, bAngle: doorHeadingTo(bx, by, 84 * u) };
}

function syncDoorPills() {
  document.querySelectorAll('.mode-pill').forEach(b => {
    const active = b.dataset.mode === state.simMode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  const cycleBtn = document.getElementById('btnDoorCycle');
  if (cycleBtn) cycleBtn.setAttribute('aria-pressed', String(Boolean(state.simAutoCycle)));
}

function renderDoorSim(t) {
  state.simT = t;
  const maxAngle = state.simMode === 'poor' ? 34 : (state.simMode === 'planned' ? 42 : 84);
  renderDoorAtAngle(maxAngle * t);
}

function renderDoorAtAngle(rawAngle) {
  const requested = Math.max(0, Math.min(84, Number(rawAngle) || 0));
  state.simAngle = requested;
  const mode = state.simMode;
  const dict = I18N[CURRENT_LANG];

  let trail = '';
  let prevGhost = null;
  let alertCfg = null;
  let statusText = dict.doorStatusReachOk;
  let statusState = mode === 'wider' ? 'good' : (mode === 'planned' ? 'planned' : 'ok');

  if (mode === 'poor' || mode === 'planned') {
    // A fixed base: once the handle leaves the reachable set the robot can no
    // longer pull, so the door stops there and a ghost shows the asked angle.
    const stance = mode === 'poor' ? DOOR_POOR_STANCE : DOOR_PLANNED_STANCE;
    const bx = stance.x, by = stance.y, bAngle = doorHeadingTo(bx, by, 0);
    const doorAngle = Math.min(requested, stance.limit);
    const ik = doorReach(bx, by, doorAngle) || doorReach(bx, by, stance.limit);
    let ghostAngle = null;
    if (requested > stance.limit + 0.25) {
      ghostAngle = requested;
      ik.clamped = true;
      const deg = mode === 'poor' ? 20 : 42;
      const { hx, hy } = doorHandleCoords(requested);
      statusText = dict.doorStatusReachLost(deg);
      statusState = 'fail';
      alertCfg = {
        tone: 'fail',
        text: dict.doorStatusReachLost(deg),
        gap: { x1: ik.gx, y1: ik.gy, x2: hx, y2: hy, mx: (ik.gx + hx) / 2, my: (ik.gy + hy) / 2 },
      };
    }
    if (mode === 'planned') {
      prevGhost = {
        bx: DOOR_POOR_STANCE.x,
        by: DOOR_POOR_STANCE.y,
        bAngle: doorHeadingTo(DOOR_POOR_STANCE.x, DOOR_POOR_STANCE.y, 0),
        arrowD: 'M 466 144 Q 440 164 414 176',
      };
    }
    paintSim({ bx, by, bAngle, doorAngle, requested, ghostAngle, pulledArcAngle: doorAngle, ik, trail, prevGhost, alertCfg, statusText, statusState });
    return;
  }

  // Stage 3: coordinated step-back, starting from the planned stance.
  const u = requested / 84;
  const pose = doorStepBackPose(u);
  if (u > 0.06) {
    prevGhost = {
      bx: DOOR_PLANNED_STANCE.x,
      by: DOOR_PLANNED_STANCE.y,
      bAngle: doorHeadingTo(DOOR_PLANNED_STANCE.x, DOOR_PLANNED_STANCE.y, 0),
      arrowD: '',
    };
  }
  if (u > 0.02) {
    const steps = Math.max(2, Math.round(u * 24));
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const p = doorStepBackPose((i / steps) * u);
      pts.push(`${i === 0 ? 'M' : 'L'} ${p.bx.toFixed(1)} ${p.by.toFixed(1)}`);
    }
    trail = pts.join(' ');
  }
  const ik = doorReach(pose.bx, pose.by, requested)
    || { ...doorHandleCoords(requested), ex: pose.bx, ey: pose.by, gx: doorHandleCoords(requested).hx, gy: doorHandleCoords(requested).hy, clamped: true };
  if (requested >= 78) statusText = dict.doorStatusCleared;
  else if (u > 0.12) statusText = dict.doorStatusStepBack;
  paintSim({ bx: pose.bx, by: pose.by, bAngle: pose.bAngle, doorAngle: requested, requested, ghostAngle: null, pulledArcAngle: requested, ik, trail, prevGhost, alertCfg, statusText, statusState });
}

function paintSim({ bx, by, bAngle, doorAngle, requested = doorAngle, ghostAngle = null, pulledArcAngle, ik, trail, prevGhost, alertCfg, statusText, statusState }) {
  const doorEl = document.getElementById('simDoorGroup');
  if (!doorEl) return;
  doorEl.setAttribute('transform', `rotate(${doorAngle.toFixed(2)} 270 44)`);
  const ghostEl = document.getElementById('simDoorGhost');
  if (ghostEl) {
    ghostEl.setAttribute('opacity', ghostAngle === null ? '0' : '0.9');
    if (ghostAngle !== null) ghostEl.setAttribute('transform', `rotate(${ghostAngle.toFixed(2)} 270 44)`);
  }
  document.getElementById('simRobotBase').setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)}) rotate(${bAngle.toFixed(1)})`);

  const clampedFail = Boolean(ik.clamped);
  const palette = state.simMode === 'wider'
    ? { stroke: cssVar('--controlling'), wsFill: cssVar('--sim-ws-good'), sectorFill: cssVar('--sim-sector-good'), dot: cssVar('--controlling'), ink: cssVar('--controlling-text') }
    : (state.simMode === 'poor'
      ? { stroke: cssVar('--accent'), wsFill: cssVar('--sim-ws-fail'), sectorFill: cssVar('--sim-sector-fail'), dot: cssVar('--accent'), ink: cssVar('--accent-text') }
      : {
          stroke: cssVar(clampedFail ? '--accent' : '--planning'),
          wsFill: cssVar(clampedFail ? '--sim-ws-fail' : '--sim-ws-info'),
          sectorFill: cssVar(clampedFail ? '--sim-sector-fail' : '--sim-sector-info'),
          dot: cssVar(clampedFail ? '--accent' : '--planning'),
          ink: cssVar(clampedFail ? '--accent-text' : '--planning'),
        });

  const ws = document.getElementById('simWorkspace');
  ws.setAttribute('cx', bx.toFixed(1));
  ws.setAttribute('cy', by.toFixed(1));
  ws.setAttribute('stroke', palette.stroke);
  ws.setAttribute('fill', palette.wsFill);

  // Active envelope is drawn by #simWorkspace; the other two remain 1 px faint solid outlines
  const envMap = [
    ['simEnvPoor', 'simMark20', 'poor', 20],
    ['simEnvPlanned', 'simMark42', 'planned', 42],
    ['simEnvWider', 'simMark84', 'wider', 84],
  ];
  envMap.forEach(([envId, markId, mKey, deg]) => {
    const isMode = state.simMode === mKey;
    const envEl = document.getElementById(envId);
    if (envEl) envEl.setAttribute('opacity', isMode ? '0' : '0.72');
    const markEl = document.getElementById(markId);
    if (markEl) {
      const reached = doorAngle >= deg - 1;
      markEl.setAttribute('opacity', isMode || reached ? '1' : '0.45');
    }
  });

  const prevGroup = document.getElementById('simPrevGhostGroup');
  if (prevGroup) {
    if (prevGhost) {
      prevGroup.setAttribute('opacity', '0.45');
      const prevBase = document.getElementById('simPrevBaseGhost');
      if (prevBase) prevBase.setAttribute('transform', `translate(${prevGhost.bx}, ${prevGhost.by}) rotate(${prevGhost.bAngle})`);
      const prevArrow = document.getElementById('simPrevShiftArrow');
      if (prevArrow) {
        prevArrow.setAttribute('d', prevGhost.arrowD || '');
        prevArrow.setAttribute('opacity', prevGhost.arrowD ? '0.85' : '0');
      }
    } else {
      prevGroup.setAttribute('opacity', '0');
    }
  }

  const sectorEl = document.getElementById('simSweepSector');
  if (sectorEl) {
    if (doorAngle > 0.5) {
      const { tipX, tipY } = doorHandleCoords(doorAngle);
      sectorEl.setAttribute('d', `M 270 44 L 420 44 A 150 150 0 0 1 ${tipX.toFixed(1)} ${tipY.toFixed(1)} Z`);
      sectorEl.setAttribute('fill', palette.sectorFill);
    } else {
      sectorEl.setAttribute('d', '');
    }
  }

  const arcEl = document.getElementById('simHandleArc');
  if (arcEl) {
    if (pulledArcAngle > 0.5) {
      const { hx, hy } = doorHandleCoords(pulledArcAngle);
      arcEl.setAttribute('d', `M 406 53 A 136.3 136.3 0 0 1 ${hx.toFixed(1)} ${hy.toFixed(1)}`);
      arcEl.setAttribute('stroke', palette.stroke);
    } else {
      arcEl.setAttribute('d', '');
    }
  }

  const tr = document.getElementById('simBaseTrail');
  tr.setAttribute('d', trail);
  tr.setAttribute('stroke', palette.stroke);

  const a1 = document.getElementById('simArm1');
  a1.setAttribute('x1', bx.toFixed(1)); a1.setAttribute('y1', by.toFixed(1));
  a1.setAttribute('x2', ik.ex.toFixed(1)); a1.setAttribute('y2', ik.ey.toFixed(1));
  const a2 = document.getElementById('simArm2');
  a2.setAttribute('x1', ik.ex.toFixed(1)); a2.setAttribute('y1', ik.ey.toFixed(1));
  a2.setAttribute('x2', ik.gx.toFixed(1)); a2.setAttribute('y2', ik.gy.toFixed(1));
  document.getElementById('simElbow').setAttribute('cx', ik.ex.toFixed(1));
  document.getElementById('simElbow').setAttribute('cy', ik.ey.toFixed(1));
  const grip = document.getElementById('simGripper');
  grip.setAttribute('cx', ik.gx.toFixed(1));
  grip.setAttribute('cy', ik.gy.toFixed(1));
  grip.setAttribute('fill', cssVar(ik.clamped ? '--accent' : '--acting'));

  const gapGroup = document.getElementById('simReachGapGroup');
  if (gapGroup) {
    if (alertCfg && alertCfg.gap) {
      const { x1, y1, x2, y2, mx, my } = alertCfg.gap;
      gapGroup.setAttribute('opacity', '1');
      const gl = document.getElementById('simReachGapLine');
      gl.setAttribute('x1', x1.toFixed(1)); gl.setAttribute('y1', y1.toFixed(1));
      gl.setAttribute('x2', x2.toFixed(1)); gl.setAttribute('y2', y2.toFixed(1));
      document.getElementById('simReachCross').setAttribute('transform', `translate(${mx.toFixed(1)}, ${my.toFixed(1)})`);
    } else {
      gapGroup.setAttribute('opacity', '0');
    }
  }

  const ag = document.getElementById('simAlert');
  if (ag) {
    ag.setAttribute('opacity', alertCfg ? '1' : '0');
    if (alertCfg) {
      const dot = document.getElementById('simAlertDot');
      const txt = document.getElementById('simAlertText');
      if (dot) dot.setAttribute('fill', palette.dot);
      if (txt) {
        txt.setAttribute('fill', palette.ink);
        txt.textContent = alertCfg.text;
      }
    }
  }

  // Sync scrub slider, live angle readout & landmark tick highlights
  const slider = document.getElementById('doorAngleSlider');
  if (slider && document.activeElement !== slider) {
    slider.value = requested.toFixed(1);
  }
  const readout = document.getElementById('doorAngleReadout');
  if (readout) readout.textContent = `${Math.round(doorAngle)}°`;
  const stEl = document.getElementById('doorReachStatus');
  if (stEl) {
    stEl.textContent = statusText || '';
    stEl.dataset.state = statusState || 'ok';
  }
  document.querySelectorAll('.door-tick').forEach(btn => {
    const a = Number(btn.dataset.angle);
    btn.classList.toggle('is-active', Math.abs(requested - a) <= 2.5);
  });
}

function updateSimCopy() {
  const el = document.getElementById('simTakeaway');
  if (!el) return;
  const isZh = CURRENT_LANG === 'zh';
  const map = {
    poor: isZh
      ? '固定于未规划站位时，把手在约 20° 处摆出臂展。'
      : 'An unplanned fixed stance loses the handle around 20°.',
    planned: isZh
      ? '接触前调整站位可在基座不动下安全拉开至 42°。'
      : 'A planned pre-contact stance reaches 42° from a fixed base.',
    wider: isZh
      ? '拉门中持续后撤并转向，将可达包络延展至 84°。'
      : 'Stepping back and rotating during the pull carries reach to 84°.',
  };
  el.textContent = map[state.simMode] || map.poor;
}

function startDoorLoop() {
  cancelAnimationFrame(state.simAnimId);
  if (prefersReducedMotion()) {
    state.simAutoCycle = false;
    syncDoorPills();
    const staticAngle = state.simMode === 'poor' ? 30 : (state.simMode === 'planned' ? 42 : 84);
    renderDoorAtAngle(staticAngle);
    return;
  }
  if (state.simManual && !state.simAutoCycle) {
    syncDoorPills();
    renderDoorAtAngle(state.simAngle);
    return;
  }
  const start = performance.now();
  const motionMs = 2200;
  const holdMs = 1150;
  const cycleMs = motionMs + holdMs;
  const baseIdx = Math.max(0, DOOR_MODES.indexOf(state.simMode));
  let lastStageIdx = 0;

  function tick(now) {
    const total = now - start;
    if (state.simAutoCycle) {
      const stageOffset = Math.floor(total / cycleMs);
      if (stageOffset !== lastStageIdx) {
        lastStageIdx = stageOffset;
        state.simMode = DOOR_MODES[(baseIdx + stageOffset) % DOOR_MODES.length];
        syncDoorPills();
        updateSimCopy();
      }
    }
    const elapsed = total % cycleMs;
    const t = Math.min(1, elapsed / motionMs);
    const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
    if (eased !== state.simT) renderDoorSim(eased);
    state.simAnimId = requestAnimationFrame(tick);
  }
  syncDoorPills();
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

/* ---------- §2 Animated Boundary Expansion Diagram (Fig. 4) ---------- */
const BEXP_CYCLE_MS = 5350;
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

  const dTop = `M4 ${yTop}H304 C345 ${yTop} 324 ${yA} 374 ${yA} H675 C727 ${yA} 703 ${yTop} 745 ${yTop} C785 ${yTop} 761 ${yP} 813 ${yP} H1078 C1133 ${yP} 1104 ${yTop} 1156 ${yTop}`;
  const dBot = `M4 ${yBot}H304 C345 ${yBot} 324 ${yC} 374 ${yC} H726 C778 ${yC} 754 ${yBot} 796 ${yBot} H1156`;

  document.getElementById('bexpFillTop').setAttribute('d', `${dTop}V4H4Z`);
  document.getElementById('bexpSeamTop').setAttribute('d', dTop);
  document.getElementById('bexpFillBot').setAttribute('d', `${dBot}V410H4Z`);
  document.getElementById('bexpSeamBot').setAttribute('d', dBot);

  const dashTop = document.getElementById('bexpDashTop');
  const dashBot = document.getElementById('bexpDashBot');
  if (dashTop) dashTop.setAttribute('d', `M266 ${yTop}H1152`);
  if (dashBot) dashBot.setAttribute('d', `M266 ${yBot}H1152`);

  const railTop = document.getElementById('bexpRailDivTop');
  const railBot = document.getElementById('bexpRailDivBot');
  if (railTop) { railTop.setAttribute('y1', yTop); railTop.setAttribute('y2', yTop); }
  if (railBot) { railBot.setAttribute('y1', yBot); railBot.setAttribute('y2', yBot); }

  const hitA = document.getElementById('bexpHitAgent');
  const hitP = document.getElementById('bexpHitPolicy');
  const hitC = document.getElementById('bexpHitCtrl');
  if (hitA) hitA.setAttribute('d', `${dTop} V4 H4 Z`);
  if (hitP) hitP.setAttribute('d', `${dTop} V${yBot} H796 C754 ${yBot} 778 ${yC} 726 ${yC} H374 C324 ${yC} 345 ${yBot} 304 ${yBot} H4 Z`);
  if (hitC) hitC.setAttribute('d', `${dBot} V410 H4 Z`);

  // Elastic reflow of left identity rail & conventional task blocks
  const topDy = (4 + yTopNum) / 2 - 56;
  const midDy = (yTopNum + yBotNum) / 2 - 207;
  const botDy = (yBotNum + 410) / 2 - 358;

  const headA = document.getElementById('bexpHeadAgent');
  const taskA = document.getElementById('bexpTaskAgent');
  if (headA) headA.setAttribute('transform', `translate(0 ${topDy.toFixed(2)})`);
  if (taskA) {
    const taskADx = 164 * (1 - easeOutCubic(q));
    taskA.setAttribute('transform', `translate(${taskADx.toFixed(2)} ${topDy.toFixed(2)})`);
  }

  const headP = document.getElementById('bexpHeadPolicy');
  const taskP = document.getElementById('bexpTaskPolicy');
  if (headP) headP.setAttribute('transform', `translate(0 ${midDy.toFixed(2)})`);
  if (taskP) {
    const invadeEase = easeOutCubic(midInvade);
    const qEase = easeOutCubic(q);
    const taskPDx = -256 * (1 - invadeEase) + 86 * qEase * (1 - invadeEase);
    const taskPDy = midDy - 4 * (1 - Math.max(invadeEase, qEase));
    taskP.setAttribute('transform', `translate(${taskPDx.toFixed(2)} ${taskPDy.toFixed(2)})`);
  }

  const headC = document.getElementById('bexpHeadCtrl');
  const taskC = document.getElementById('bexpTaskCtrl');
  if (headC) headC.setAttribute('transform', `translate(0 ${botDy.toFixed(2)})`);
  if (taskC) taskC.setAttribute('transform', `translate(0 ${botDy.toFixed(2)})`);

  const dA = `M304 ${yTop}C345 ${yTop} 324 ${yA} 374 ${yA}H675 C727 ${yA} 703 ${yTop} 745 ${yTop}`;
  const dP = `M745 ${yTop}C785 ${yTop} 761 ${yP} 813 ${yP}H1078 C1133 ${yP} 1104 ${yTop} 1156 ${yTop}`;
  const dC = `M304 ${yBot}C345 ${yBot} 324 ${yC} 374 ${yC}H726 C778 ${yC} 754 ${yBot} 796 ${yBot}`;

  const lA = document.getElementById('bexpLobeAgent');
  const lP = document.getElementById('bexpLobePolicy');
  const lC = document.getElementById('bexpLobeCtrl');
  if (lA) { lA.setAttribute('d', `${dA}Z`); lA.setAttribute('opacity', smoothstep(0.04, 0.3, p).toFixed(3)); }
  if (lP) { lP.setAttribute('d', `${dP}Z`); lP.setAttribute('opacity', smoothstep(0.04, 0.3, q).toFixed(3)); }
  if (lC) { lC.setAttribute('d', `${dC}Z`); lC.setAttribute('opacity', smoothstep(0.04, 0.3, r).toFixed(3)); }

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
  gA.setAttribute('opacity', (0.18 * Math.sin(Math.PI * p) + (focus === 'agent' ? 0.12 * p : 0)).toFixed(3));
  gP.setAttribute('d', dP);
  gP.setAttribute('opacity', (0.18 * Math.sin(Math.PI * q) + (focus === 'policy' ? 0.12 * q : 0)).toFixed(3));
  gC.setAttribute('d', dC);
  gC.setAttribute('opacity', (0.18 * Math.sin(Math.PI * r) + (focus === 'controller' ? 0.12 * r : 0)).toFixed(3));

  const arrA = document.getElementById('bexpArrowAgent');
  arrA.setAttribute('transform', `translate(362 ${yTop}) scale(1 ${(0.25 + 0.75 * p).toFixed(3)})`);
  arrA.setAttribute('opacity', smoothstep(0.06, 0.34, p).toFixed(3));

  const arrP = document.getElementById('bexpArrowPolicy');
  arrP.setAttribute('transform', `translate(804 ${yTop}) scale(1 ${(-(0.25 + 0.75 * q)).toFixed(3)})`);
  arrP.setAttribute('opacity', smoothstep(0.06, 0.34, q).toFixed(3));

  const arrC = document.getElementById('bexpArrowCtrl');
  arrC.setAttribute('transform', `translate(362 ${yBot}) scale(1 ${(-(0.25 + 0.75 * r)).toFixed(3)})`);
  arrC.setAttribute('opacity', smoothstep(0.06, 0.34, r).toFixed(3));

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
  const dot = document.getElementById('boundaryPhaseDot');
  let resolvedTone = tone || 'neutral';
  if (badge) {
    const isFocus = state.activeStack !== 'all';
    if (isFocus) {
      const tr = BOUNDARY_TRENDS.find(t => t.id === state.activeStack);
      badge.textContent = tr ? (CURRENT_LANG === 'zh' ? tr.dirZh : tr.dirEn) : '';
      resolvedTone = state.activeStack;
      badge.dataset.tone = resolvedTone;
    } else {
      const phaseMap = {
        base: dict.bexpPhaseBase,
        agent: dict.bexpPhaseAgent,
        policy: dict.bexpPhasePolicy,
        controller: dict.bexpPhaseController,
        full: dict.bexpPhaseFull,
      };
      badge.textContent = phaseMap[phase] || dict.bexpPhaseFull;
      badge.dataset.tone = resolvedTone;
    }
  }
  if (dot) dot.dataset.tone = resolvedTone;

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
    zoomBtn.dataset.altText = dict.fig4Cap;
    zoomBtn.title = dict.bexpZoom;
    zoomBtn.setAttribute('aria-label', dict.bexpZoom);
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
              <span class="boundary-mini-kicker"><span class="boundary-tab-dot dot-${tr.id}" aria-hidden="true"></span>${esc(isZh ? tr.tabZh : tr.tabEn)} ${tr.arrow}</span>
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
  contact: ['Contact', '接触'], sequences: ['Recordings', '记录'],
  arms: ['Arms', '机械臂'], motion: ['Motion', '运动记录'], episodes: ['Episodes', '回合'],
  tasks: ['Tasks', '任务'], observations: ['Observations', '观测'],
  generation: ['Action source', '动作来源'], labels: ['Labels', '标签'],
  trajectories: ['Trajectories', '轨迹']
};

const DATA_NOTES = {
  'Human Videos': [
    'A.3 · Ego / Exo = first-person / external view. Sem. and Geo. refer to semantic and geometric annotations. * covers some recordings only. Clip units follow the source.',
    '表 A.3 · 相机代号：E 第一人称、X 外部、W 腕部、H 头部、S 场景、C 胸前、P 全景；* 表示仅部分记录提供，片段单位沿用原数据集报告口径。'
  ],
  'Sensorized Demonstrations': [
    'A.2 · S / B = single hand / both hands. Sensors exclude scene cameras and contact channels. Contact denotes recorded tactile, pressure or force signals.',
    '表 A.2 · 传感器栏不含场景相机与接触通道；接触栏列出实际记录的触觉、压力、力或六维力/力矩信号。'
  ],
  'Robot Teleoperation': [
    'A.1 · S / B = single arm / both arms. EEF = end effector. Motion includes logged robot states or actions. For mixed collections (ᵐ), the fields describe the robot component.',
    '表 A.1 · 相机代号：H 头部、W 腕部、E 第一人称、X 外部、F 前视、R 后视、S 场景；运动记录含状态或动作日志，混合采集（ᵐ）仅描述机器人部分。'
  ],
  'Simulation Data': [
    'A.4 · ᶠ counts task families. PC = point cloud. RL = reinforcement learning. MPC = model predictive control.',
    '表 A.4 · ᶠ 按任务族计数。RL = 强化学习，MPC = 模型预测控制，VR = 虚拟现实。'
  ]
};

const DATASET_VALUES_ZH = {
  // View & annotations
  Ego: '第一人称', Exo: '外部视角', 'Ego+exo': '第一+外部', 'Ego/ovh.': '第一/俯视', Mixed: '混合视角',
  'Geo.': '几何', 'Geo., C.': '几何、接触', 'Sem.': '语义', 'Sem., Geo.': '语义、几何', 'Sem., Geo., C.': '语义、几何、接触',
  // Hands, arms, cameras, sensors, contact, motion
  S: '单侧', B: '双侧', 'S/B': '单/双侧',
  '1 or 5': '1 或 5', onboard: '车载', 'onboard top + 2 wrist': '车载顶视+双腕',
  'H+W+pano.': 'H+W+全景', 'H+hand': 'H+手部', 'H/held': '头戴/手持', 'Exo+W': '外部+W',
  'Exo.': '外骨骼', 'Glv., Trk.': '手套、追踪', 'IMU, Eye': 'IMU、眼动', 'IMU, Glv.': 'IMU、手套',
  'LiDAR, IMU': '激光雷达、IMU', MoCap: '动捕', 'MoCap, IMU': '动捕、IMU',
  'MoCap, IMU, EMG': '动捕、IMU、肌电', 'MoCap, IMU, EMG, Eye': '动捕、IMU、肌电、眼动',
  'MoCap, IMU, Eye': '动捕、IMU、眼动', 'Trk.': '位姿追踪', 'Trk., Glv.': '追踪、手套',
  'Trk., Glv., EMG, EEG, Eye': '追踪、手套、肌电、脑电、眼动',
  'F.': '力', 'F/T': '六维力/力矩', 'Pr.': '压力', 'Tac.': '触觉',
  'EEF+Base': '末端+底盘', 'Joint+Base': '关节+底盘', 'Joint+EEF+Base': '关节+末端+底盘',
  'Joint+EEF+Root': '关节+末端+根节点', 'Joint+Root': '关节+根节点',
  // Simulation observations
  '3 views, motion': '三视角图像、运动', 'Body/hand/obj. PC': '身体/手/物体点云',
  'Ego RGB, prop.': '第一人称 RGB、本体感知', 'Ego RGB, prop., sim. state': '第一人称 RGB、本体感知、仿真状态',
  'Ego RGB, robot state': '第一人称 RGB、机器人状态', 'Ego RGB, sim. state': '第一人称 RGB、仿真状态',
  'Ego RGB, state': '第一人称 RGB、状态', 'Ego RGB-D, masks, poses': '第一人称 RGB-D、掩码、位姿',
  'Geo., state': '几何、状态', 'H/W RGB, prop.': '头/腕 RGB、本体感知',
  'Images, joint state': '图像、关节状态', 'Images, state': '图像、状态',
  'Img., prop.': '图像、本体感知', 'Img., sim. state': '图像、仿真状态',
  'MV RGB, prop.': '多视角 RGB、本体感知', 'MV RGB, state': '多视角 RGB、状态',
  'MV images': '多视角图像', 'MV render, obj. state': '多视角渲染、物体状态',
  'RGB, prop.': 'RGB、本体感知', 'RGB, sim. state': 'RGB、仿真状态',
  'RGB-D, PC, state': 'RGB-D、点云、状态', 'RGB-D, proprio.': 'RGB-D、本体感知',
  'RGB-D, sim. state': 'RGB-D、仿真状态', 'Robot/obj. motion': '机器人/物体运动',
  // Simulation action generation
  'Demo adapt.': '示范适配', 'Demo adapt.+plan.': '示范适配+规划', 'Expert planner': '专家规划器',
  'Generated prog.': '生成程序', 'Human teleop.': '人工遥操作', 'Isaac Lab Mimic': 'Isaac Lab Mimic',
  'Keyboard teleop.': '键盘遥操作', 'Motion planning': '运动规划', 'Motion primitives': '运动原语',
  'Plan.+MPC+RL': '规划+MPC+RL', 'Plan.+base ctrl.': '规划+底盘控制', 'Policy rollouts': '策略采样轨迹',
  'Scripted controller': '脚本控制器', 'Skill plans and tracking': '技能规划与跟踪',
  'Skill scripts+plan.': '技能脚本+规划', 'Teleop.': '遥操作', 'Teleop. + planning': '遥操作+规划',
  'Teleop.+MimicGen': '遥操作+MimicGen', 'Traj. opt.': '轨迹优化', 'VR motion synth.': 'VR 运动合成',
  'VR teleop.': 'VR 遥操作', 'VR teleop.+aug.': 'VR 遥操作+增广', 'VR teleop.+plan.': 'VR 遥操作+规划',
  'Video retarget+track': '视频重定向+跟踪', 'Video-guided prog.': '视频引导程序',
  'Whole-body VR teleop.': '全身 VR 遥操作', 'Whole-body planning': '全身运动规划',
  // Simulation labels
  'Demo annotations': '示范标注', 'Hand contact': '手部接触', 'Handover goal': '交接目标',
  Language: '自然语言', 'Language, masks': '自然语言、掩码', 'Object name': '物体名称',
  'Reward, task IDs': '奖励、任务 ID', 'Reward/progress': '奖励/进度', 'Skill labels': '技能标签',
  'Subtask goals': '子任务目标', 'Subtask signals': '子任务信号', Success: '成功标记',
  'Task IDs': '任务 ID', 'Task IDs/stages': '任务 ID/阶段', 'Task goal': '任务目标',
  'Task predicates': '任务谓词', 'Task stages': '任务阶段', 'Task text': '任务文本',
  'Task text, goals': '任务文本、目标', 'Task text, success': '任务文本、成功标记',
  'Task/obj. IDs': '任务/物体 ID', Visibility: '可见性'
};

function localDatasetValue(key, val) {
  if (CURRENT_LANG !== 'zh' || !val) return val;
  if (key === 'hands') {
    if (val === 'S') return '单手';
    if (val === 'B') return '双手';
    if (val === 'S/B') return '单/双手';
  }
  if (key === 'arms') {
    if (val === 'S') return '单臂';
    if (val === 'B') return '双臂';
  }
  if (DATASET_VALUES_ZH[val]) return DATASET_VALUES_ZH[val];
  return val
    .replace(/ PA eps\.$/, ' 感知—动作回合')
    .replace(/ ep\.$/, ' 回合')
    .replace(/ seq\.$/, ' 序列')
    .replace(/ sess\.$/, ' 场次')
    .replace(/ rec\.$/, ' 条记录')
    .replace(/ clips$/, ' 片段')
    .replace(/ tks\.$/, ' 任务')
    .replace(/ acts\.$/, ' 动作片段');
}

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
    `<span>${DATA_FIELDS[key][lang]} <b>${esc(localDatasetValue(key, value))}</b></span>`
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
  container.addEventListener('click', event => {
    const card = event.target.closest('.dataset-card');
    if (!card) return;
    const { source } = card.dataset;
    state.openDatasetSource = state.openDatasetSource === source ? null : source;
    updateDatasetSelection(container);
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

const METRIC_GROUP_TONES = {
  thComp: 'comp',
  thEff: 'eff',
  thSafe: 'safe',
  thAcc: 'acc',
  thAdapt: 'adapt',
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
    state.benchMetricFocus = null;
    renderBenchmarksTable();
    controls.querySelector(`[data-group="${state.metricGroup}"]`).focus({ preventScroll: true });
  }));

  const selected = METRIC_GROUPS[state.metricGroup];
  const isOverview = !selected;
  const columns = selected
    ? Object.entries(selected).map(([key, label]) => ({
        id: key,
        tone: METRIC_GROUP_TONES[state.metricGroup] || 'acc',
        label: label[lang],
        keys: [key],
      }))
    : Object.entries(METRIC_GROUPS).map(([grpKey, group]) => ({
        id: grpKey,
        tone: METRIC_GROUP_TONES[grpKey] || 'acc',
        label: labels[grpKey],
        keys: Object.keys(group),
        subItems: Object.entries(group).map(([subKey, subLabel]) => ({
          key: subKey,
          label: subLabel[lang],
          count: rows.filter(row => row.metrics[subKey] === 'full').length,
        })),
      }));

  const covered = (row, column) => column.keys.some(key => row.metrics[key] === 'full');
  const header = document.querySelector('#panel-bench thead tr');
  header.querySelectorAll('[data-metric]').forEach(cell => cell.remove());

  const totalRows = rows.length;
  const stripEl = document.getElementById('metricCounts');
  const barCards = columns.map(column => {
    const count = rows.filter(row => covered(row, column)).length;
    const pct = totalRows ? Math.round((count / totalRows) * 100) : 0;
    const th = document.createElement('th');
    th.className = 'td-c';
    th.scope = 'col';
    th.dataset.metric = '';
    th.textContent = column.label;
    header.append(th);

    const isFocused = !isOverview && state.benchMetricFocus === column.id;
    const subLine = isOverview && column.subItems
      ? `<span class="cov-sub-line">${column.subItems.map(s => `<span class="cov-sub-item">${esc(s.label)} ${s.count}</span>`).join('')}</span>`
      : '';

    return `
      <button type="button" class="cov-bar-btn${isFocused ? ' active' : ''}" data-tone="${column.tone}" data-cov-id="${esc(column.id)}" aria-pressed="${isFocused}">
        <span class="cov-bar-top">
          <span class="cov-bar-name">${esc(column.label)}</span>
          <span class="cov-bar-stat">${count}/${totalRows}<span class="cov-bar-pct"> ${pct}%</span></span>
        </span>
        <span class="cov-bar-track" aria-hidden="true">
          <span class="cov-bar-fill" style="width:${pct}%"></span>
        </span>
        ${subLine}
      </button>`;
  }).join('');

  let headText = labels.covStripOverview(totalRows);
  let headAction = '';
  if (!isOverview) {
    if (state.benchMetricFocus && selected[state.benchMetricFocus]) {
      const mLbl = selected[state.benchMetricFocus][lang];
      const mCount = rows.filter(r => r.metrics[state.benchMetricFocus] === 'full').length;
      headText = labels.covStripFocus(mLbl, mCount, totalRows);
      headAction = `<button type="button" class="cov-strip-clear" id="btnCovClearFocus">${esc(labels.covStripShowAll)}</button>`;
    } else {
      headText = labels.covStripCategory(labels[state.metricGroup], totalRows);
      headAction = `<button type="button" class="cov-strip-clear" id="btnCovBackOverview">${esc(labels.covStripBackOverview)}</button>`;
    }
  }

  stripEl.innerHTML = `
    <div class="cov-strip-head">
      <span>${esc(headText)}</span>
      ${headAction}
    </div>
    <div class="cov-bars${isOverview ? '' : ' cov-bars-sub'}">${barCards}</div>
  `;

  stripEl.querySelectorAll('.cov-bar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cid = btn.dataset.covId;
      if (isOverview) {
        state.metricGroup = cid;
        state.benchMetricFocus = null;
      } else {
        state.benchMetricFocus = state.benchMetricFocus === cid ? null : cid;
      }
      renderBenchmarksTable();
    });
  });

  const clearBtn = document.getElementById('btnCovClearFocus');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.benchMetricFocus = null;
      renderBenchmarksTable();
    });
  }
  const backBtn = document.getElementById('btnCovBackOverview');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      state.metricGroup = 'metricOverview';
      state.benchMetricFocus = null;
      renderBenchmarksTable();
    });
  }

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
    `<button type="button" class="sel-btn ${state.benchEmbFilter === e ? 'active' : ''}" aria-pressed="${state.benchEmbFilter === e}" data-be="${esc(e)}">${esc(e === 'ALL' ? (isZh ? '全部本体' : 'All Embodiments') : localLabel(e))}</button>`
  ).join('');
  wrap.querySelectorAll('.sel-btn').forEach(b => b.addEventListener('click', () => {
    state.benchEmbFilter = b.dataset.be;
    renderBenchmarksTable();
    wrap.querySelector('.active').focus({ preventScroll: true });
  }));

  const labels = I18N[CURRENT_LANG];
  const baseRows = state.benchEmbFilter === 'ALL' ? TABLES.benchmarks : TABLES.benchmarks.filter(b => b.embodiment === state.benchEmbFilter);
  const metricCells = renderMetricColumns(baseRows);

  // When a specific sub-metric bar is focused, float covered rows to the top and softly dim uncovered rows
  const focusKey = state.metricGroup !== 'metricOverview' ? state.benchMetricFocus : null;
  const rows = focusKey
    ? [...baseRows].sort((a, b) => Number(b.metrics[focusKey] === 'full') - Number(a.metrics[focusKey] === 'full'))
    : baseRows;

  document.querySelector('#panel-bench .table-wrap').scrollTop = 0;
  document.getElementById('benchmarksTbody').innerHTML = rows.map(b => {
    const dimCls = focusKey && b.metrics[focusKey] !== 'full' ? ' class="bench-row-dim"' : '';
    return `
    <tr${dimCls}>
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
  `;
  }).join('');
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
    { k: 'Proto', l: isZh ? '原型' : 'Prototype' }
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

const SECTIONS_ZH = {
  '§1 Introduction': '§1 引言',
  '§2 Background': '§2 背景',
  '§3 Coordination': '§3 协调机制',
  '§4 Data': '§4 数据采集与处理',
  '§5 Representations': '§5 观测与动作表示',
  '§6 Benchmarks': '§6 评测基准',
  '§7 Applications': '§7 实际应用',
  '§8 Frontiers': '§8 开放问题',
  '§9 Conclusion': '§9 结论',
  'Appendix A · Datasets': '附录 A · 数据集目录',
  'Appendix B · Applications': '附录 B · 应用目录',
  'Fig. 2 (PAC Timeline)': '图 2（PAC 时间线）',
  'Fig. 2': '图 2',
  'Fig. 14': '图 14',
};

const VENUES_ZH = {
  'Industry / Report': '产业报告',
  'Industry case study': '产业案例',
  'Official dataset release': '官方数据集发布',
  'Project / Report': '项目 / 技术报告',
  'Project page': '项目主页',
  'Announcement': '发布公告',
  'Tech Report': '技术报告',
};

function localSection(sec) {
  return CURRENT_LANG === 'zh' ? SECTIONS_ZH[sec] ?? sec : sec;
}

function localVenue(venue) {
  return CURRENT_LANG === 'zh' ? VENUES_ZH[venue] ?? venue : venue;
}

function updateSavedUI() {
  const n = [...state.savedIds].filter(id => PAPERS_BY_ID[id]).length;
  const isZh = CURRENT_LANG === 'zh';
  const dict = I18N[CURRENT_LANG];
  const savedCountEl = document.getElementById('savedCountLabel');
  if (savedCountEl) savedCountEl.textContent = n;
  const navSavedCount = document.getElementById('navSavedCount');
  if (navSavedCount) {
    navSavedCount.textContent = n;
    navSavedCount.hidden = n === 0;
  }
  document.getElementById('drawerSubtitle').textContent = isZh ? `已收藏 ${n} 篇文献` : `${n} saved paper${n === 1 ? '' : 's'}`;

  const body = document.getElementById('drawerBody');
  if (n === 0) {
    body.innerHTML = `<p style="color:var(--muted);font-size:13.5px;padding:18px 0;">${isZh ? '点击正文中的论文名称，即可在详情页加入阅读清单。' : 'Open a paper cited in the survey to add it to your reading list.'}</p>`;
    return;
  }
  body.innerHTML = Array.from(state.savedIds).map(id => {
    const p = PAPERS_BY_ID[id];
    if (!p) return '';
    const layerText = formatTimelineLayerLabel((p.layers || []).slice(0, 2));
    return `
      <div class="saved-row">
        <div>
          <div style="font-weight:600;font-size:14px;"><button type="button" class="ref-link" style="color:var(--ink);text-decoration:none;" onclick="openPaperModal('${p.id}')">${esc(p.short)}</button></div>
          <div style="font-size:12px;color:var(--muted);">${esc(localVenue(p.venue))} ${p.year || ''}${layerText ? ` · ${esc(layerText)}` : ''}</div>
        </div>
        <button type="button" class="text-act" onclick="toggleSavePaper('${p.id}')" title="${esc(dict.removeTitle)}" aria-label="${esc(dict.removeTitle)}">×</button>
      </div>
    `;
  }).join('');
}

window.openPaperModal = function(id) {
  const p = PAPERS_BY_ID[id];
  if (!p) return;
  state.openPaperId = id;
  renderPaperDetails(p);
  document.getElementById('paperModal').classList.add('open');
};

function renderPaperDetails(p) {
  const isZh = CURRENT_LANG === 'zh';
  const layerMeta = formatTimelineLayerLabel(p.layers || []);
  const venueMeta = `${localVenue(p.venue)}${p.year ? ' ' + p.year : ''}`;
  document.getElementById('modalMetaTop').textContent = [layerMeta, venueMeta].filter(Boolean).join('  |  ');
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalAuthors').textContent = p.authors;

  const summary = isZh ? (p.summaryZh || p.summaryEn || '') : (p.summaryEn || '');
  const takeaway = document.getElementById('modalTakeawayBox');
  takeaway.textContent = summary;
  takeaway.hidden = !summary;

  const sections = (p.sections || []).length
    ? p.sections.map(localSection).join(isZh ? '、' : ', ')
    : localSection('Fig. 2');
  const embodiments = (p.embodiments || []).length
    ? p.embodiments.map(localLabel).join(isZh ? '、' : ', ')
    : (isZh ? '见原论文' : 'See paper');

  document.getElementById('modalMetaGrid').innerHTML = `
    <div><span style="font-family:var(--mono);font-size:11px;color:var(--muted);">${isZh ? '本体类型' : 'Embodiments'}</span><br/>${esc(embodiments)}</div>
    <div><span style="font-family:var(--mono);font-size:11px;color:var(--muted);">${isZh ? '引用章节' : 'Survey cross-ref'}</span><br/>${esc(sections)}</div>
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
  saveBtn.textContent = state.savedIds.has(p.id)
    ? (isZh ? '✓ 已加入阅读清单' : '✓ Saved in Reading List')
    : (isZh ? '+ 加入阅读清单' : '+ Save to Reading List');
  saveBtn.onclick = () => toggleSavePaper(p.id);
}

/* ---------- Morphi Avatar ---------- */
function updateMorphiLabel() {
  const button = document.getElementById('greetMorphi');
  if (!button) return;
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
  const fig = el.closest('figure');
  const capText = el.dataset.caption
    || fig?.querySelector('figcaption .fig-cap-body')?.innerText
    || fig?.querySelector('figcaption')?.innerText
    || image.alt;
  document.getElementById('lightboxCap').textContent = capText;
}

function applyLanguage(lang) {
  CURRENT_LANG = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  const langPill = document.getElementById('langPill');
  langPill.setAttribute('data-active', lang);
  document.querySelectorAll('#langPill button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

  const dict = I18N[lang];
  document.title = dict.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

  langPill.setAttribute('aria-label', dict.langSwitchAria);
  const tocAside = document.querySelector('.toc-aside');
  if (tocAside) tocAside.setAttribute('aria-label', dict.tocAria);

  const doorGroup = document.querySelector('#door-demo [role="group"]');
  if (doorGroup) doorGroup.setAttribute('aria-label', dict.doorModesAria);
  const doorSvg = document.getElementById('doorSimSvg');
  if (doorSvg) doorSvg.setAttribute('aria-label', dict.doorSvgAria);
  const doorSlider = document.getElementById('doorAngleSlider');
  if (doorSlider) doorSlider.setAttribute('aria-label', dict.doorScrubAria);
  const doorTicks = document.querySelector('#door-demo .door-ticks');
  if (doorTicks) doorTicks.setAttribute('aria-label', dict.doorTicksAria);

  const stackTabs = document.getElementById('stackTabs');
  if (stackTabs) stackTabs.setAttribute('aria-label', dict.bexpTabsAria);
  const hitA = document.querySelector('.bexp-hit[data-module="agent"]');
  const hitP = document.querySelector('.bexp-hit[data-module="policy"]');
  const hitC = document.querySelector('.bexp-hit[data-module="controller"]');
  if (hitA) hitA.setAttribute('aria-label', dict.bexpHitAgentAria);
  if (hitP) hitP.setAttribute('aria-label', dict.bexpHitPolicyAria);
  if (hitC) hitC.setAttribute('aria-label', dict.bexpHitCtrlAria);

  const tlOverlay = document.getElementById('timelineOverlay');
  if (tlOverlay) tlOverlay.setAttribute('aria-label', dict.timelineOverlayAria);
  const pickCanvas = document.getElementById('pickCanvas');
  if (pickCanvas && dict.heroCanvasAria) pickCanvas.setAttribute('aria-label', dict.heroCanvasAria);

  ['btnClosePaperModal', 'btnCloseDrawer', 'btnCloseLightbox'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.setAttribute('aria-label', dict.closeAria);
      el.title = dict.closeAria;
    }
  });
  const lbIn = document.getElementById('lbZoomIn');
  const lbOut = document.getElementById('lbZoomOut');
  if (lbIn) { lbIn.title = dict.zoomInTitle; lbIn.setAttribute('aria-label', dict.zoomInTitle); }
  if (lbOut) { lbOut.title = dict.zoomOutTitle; lbOut.setAttribute('aria-label', dict.zoomOutTitle); }

  updateMorphiLabel();
  const bZoom = document.getElementById('btnBoundaryZoom');
  if (bZoom) bZoom.dataset.altText = dict.fig4Cap;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml];
  });
  formatQuestionHeads();
  IFIG_INSTANCES.forEach(inst => { try { inst.setLang(lang); } catch (e) { /* keep going */ } });

  document.querySelectorAll('[data-alt]').forEach(img => { img.alt = dict[img.dataset.alt]; });
  updateCoverMeta();
  updateSimCopy();
  renderDoorAtAngle(state.simAngle);
  renderStacks();
  renderFrontiers();
  renderDatasetGroups();
  renderBenchmarksTable();
  renderIndustryTable();
  updateSavedUI();
  updateTimelineChrome();
  updateLightboxCaption();
  if (typeof syncMobileTocList === 'function') syncMobileTocList();
  const lastPaper = PAPERS_BY_ID[state.openPaperId || document.getElementById('btnModalToggleSave').dataset.pid];
  if (lastPaper) renderPaperDetails(lastPaper);
  window.dispatchEvent(new CustomEvent('mm:langchange', { detail: { lang, dict } }));
}

window.MM_I18N_GET = () => ({ lang: CURRENT_LANG, dict: I18N[CURRENT_LANG] });

/* ---------- Interactive timelines (Figs. 2 and 13) + PAC Spotlight ---------- */
const TIMELINE_BRANCH_TOKEN = {
  planning: '--pac-p',
  'planning-acting': '--pac-pa',
  acting: '--pac-a',
  'acting-controlling': '--pac-ac',
  controlling: '--pac-c',
  'planning-controlling': '--pac-pc',
  'all-three': '--pac-p',
  other: '--muted',
};

const TIMELINE_REGISTRIES = [];
let activeTimeline = null;

function resolveNodeLayers(node) {
  const p = PAPERS_BY_ID[node.paperId];
  return (node.layers && node.layers.length) ? node.layers : (p?.layers || []);
}

function resolveNodePacLayers(node) {
  return resolveNodeLayers(node).filter(l => l === 'Planning' || l === 'Acting' || l === 'Controlling');
}

function resolveNodeBranch(node) {
  if (node.branch) return node.branch;
  const pac = resolveNodePacLayers(node);
  if (pac.length === 3) return 'all-three';
  if (pac.includes('Planning') && pac.includes('Acting')) return 'planning-acting';
  if (pac.includes('Acting') && pac.includes('Controlling')) return 'acting-controlling';
  if (pac.includes('Planning') && pac.includes('Controlling')) return 'planning-controlling';
  if (pac.includes('Planning')) return 'planning';
  if (pac.includes('Acting')) return 'acting';
  if (pac.includes('Controlling')) return 'controlling';
  return 'other';
}

function nodeMatchesPacFilter(node, filter) {
  if (filter === 'all') return true;
  const pac = resolveNodePacLayers(node);
  if (filter === 'planning') return pac.includes('Planning');
  if (filter === 'acting') return pac.includes('Acting');
  if (filter === 'controlling') return pac.includes('Controlling');
  if (filter === 'multi') return pac.length >= 2;
  if (filter === 'other') return pac.length === 0;
  return true;
}

function formatTimelineLayerLabel(layers) {
  const isZh = CURRENT_LANG === 'zh';
  const map = isZh
    ? {
        Planning: '规划',
        Acting: '动作生成',
        Controlling: '实时控制',
        Data: '数据',
        Representation: '表示',
        Benchmark: '评测基准',
        Application: '实际应用',
        Industry: '产业发布',
      }
    : {
        Planning: 'Planning',
        Acting: 'Acting',
        Controlling: 'Controlling',
        Data: 'Data',
        Representation: 'Representation',
        Benchmark: 'Benchmark',
        Application: 'Application',
        Industry: 'Industry',
      };
  return (layers || []).map(l => map[l] || l).join(' · ');
}

function renderTimelineSpotlightToolbar(reg) {
  const pillsEl = document.getElementById(reg.pillsId);
  const metaEl = document.getElementById(reg.metaId);
  if (!pillsEl) return;
  const dict = I18N[CURRENT_LANG];
  const curFilter = state[reg.stateKey] || 'all';
  const validNodes = reg.nodes.filter(n => Boolean(PAPERS_BY_ID[n.paperId]));
  const total = validNodes.length;

  const opts = [
    { key: 'all', label: dict.tlFilterAll, dot: '' },
    { key: 'planning', label: dict.tlFilterPlanning, dot: 'planning' },
    { key: 'acting', label: dict.tlFilterActing, dot: 'acting' },
    { key: 'controlling', label: dict.tlFilterControlling, dot: 'controlling' },
    { key: 'multi', label: dict.tlFilterMulti, dot: 'multi' },
  ];
  const otherCount = validNodes.filter(n => nodeMatchesPacFilter(n, 'other')).length;
  if (otherCount > 0) {
    opts.push({ key: 'other', label: dict.tlFilterOther, dot: 'other' });
  }

  pillsEl.setAttribute('aria-label', dict.tlFilterAria);
  pillsEl.innerHTML = opts.map(opt => {
    const cnt = validNodes.filter(n => nodeMatchesPacFilter(n, opt.key)).length;
    const dotHtml = opt.dot === 'multi'
      ? '<span class="tl-pill-triad" aria-hidden="true"><i></i><i></i><i></i></span>'
      : (opt.dot ? `<span class="tl-pill-dot dot-${opt.dot}" aria-hidden="true"></span>` : '');
    const active = curFilter === opt.key;
    return `<button type="button" class="sel-btn${active ? ' active' : ''}" data-pac="${opt.key}" aria-pressed="${active}">${dotHtml}${esc(opt.label)}<span class="cnt">${cnt}</span></button>`;
  }).join('');

  pillsEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.pac;
      state[reg.stateKey] = (state[reg.stateKey] === next && next !== 'all') ? 'all' : next;
      hideTimelineTooltip();
      renderTimelineSpotlightToolbar(reg);
      applyTimelineSpotlight(reg);
    });
  });

  if (metaEl) {
    if (curFilter === 'all') {
      metaEl.textContent = dict.tlMetaAll(total, reg.isIndustry);
    } else {
      const optObj = opts.find(o => o.key === curFilter);
      const matched = validNodes.filter(n => nodeMatchesPacFilter(n, curFilter)).length;
      metaEl.textContent = dict.tlMetaFiltered(matched, total, optObj ? optObj.label : curFilter, reg.isIndustry);
    }
  }
}

function applyTimelineSpotlight(reg) {
  const svg = document.getElementById(reg.svgId);
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const curFilter = state[reg.stateKey] || 'all';
  const scrim = svg.querySelector('.tl-scrim');
  const mask = svg.querySelector('mask');
  const vb = (svg.getAttribute('viewBox') || '0 0 1440 838.8').split(/\s+/).map(Number);
  const vbW = vb[2] || 1440;
  const vbH = vb[3] || 838.8;

  if (curFilter === 'all') {
    if (scrim) scrim.setAttribute('opacity', '0');
    svg.querySelectorAll('.tl-node').forEach(a => {
      a.classList.remove('is-spotlight', 'is-dimmed');
    });
    return;
  }

  if (mask) {
    mask.replaceChildren();
    const bg = document.createElementNS(NS, 'rect');
    bg.setAttribute('x', '0');
    bg.setAttribute('y', '0');
    bg.setAttribute('width', String(vbW));
    bg.setAttribute('height', String(vbH));
    bg.setAttribute('fill', 'white');
    mask.appendChild(bg);
  }

  const nodeMap = new Map(reg.nodes.map((n, i) => [String(i), n]));
  svg.querySelectorAll('.tl-node').forEach(a => {
    const node = nodeMap.get(a.dataset.nodeIdx);
    if (!node) return;
    const matches = nodeMatchesPacFilter(node, curFilter);
    a.classList.toggle('is-spotlight', matches);
    a.classList.toggle('is-dimmed', !matches);
    if (matches && mask) {
      const hole = document.createElementNS(NS, 'rect');
      const pad = reg.isIndustry ? 4 : 2.5;
      hole.setAttribute('x', (node.x - pad).toFixed(1));
      hole.setAttribute('y', (node.y - pad).toFixed(1));
      hole.setAttribute('width', (node.w + pad * 2).toFixed(1));
      hole.setAttribute('height', (node.h + pad * 2).toFixed(1));
      hole.setAttribute('rx', reg.isIndustry ? '10' : '8.5');
      hole.setAttribute('fill', 'black');
      mask.appendChild(hole);
    }
  });

  if (scrim) scrim.setAttribute('opacity', '1');
}

function updateTimelineChrome() {
  document.querySelectorAll('.timeline-zoom-btn').forEach(zoomBtn => {
    const lbl = I18N[CURRENT_LANG].tlZoom;
    zoomBtn.title = lbl;
    zoomBtn.setAttribute('aria-label', lbl);
    zoomBtn.dataset.altText = zoomBtn.closest('figure').querySelector('img').alt;
  });
  TIMELINE_REGISTRIES.forEach(reg => renderTimelineSpotlightToolbar(reg));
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

  const nodeLayers = resolveNodeLayers(node);
  const pacLayers = resolveNodePacLayers(node);
  const branch = resolveNodeBranch(node);
  const accent = cssVar(TIMELINE_BRANCH_TOKEN[branch] || '--pac-a');
  const dotsHtml = pacLayers.map(l =>
    `<span class="tl-tip-dot d-${l.toLowerCase()}" aria-hidden="true"></span>`
  ).join('');
  const venueParts = [node.released || p.year, localVenue(p.venue)].filter(Boolean).join(' · ');
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const dict = I18N[CURRENT_LANG];
  let hint = isMac ? dict.tlClickHintMac : dict.tlClickHintWin;
  if (CURRENT_LANG === 'en' && p.projectLang === 'zh') hint += ' (Chinese)';

  tip.style.setProperty('--tl-tip-accent', accent);
  tip.innerHTML = `
    <div class="tl-tip-meta">
      <span class="tl-tip-layers"><span class="tl-tip-dots">${dotsHtml}</span>${esc(formatTimelineLayerLabel(nodeLayers) || node.label)}</span>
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

function renderTimelineOverlay(svgId, nodes, opts = {}) {
  const svg = document.getElementById(svgId);
  if (!svg || !nodes?.length) return;

  const NS = 'http://www.w3.org/2000/svg';
  svg.replaceChildren();
  const frag = document.createDocumentFragment();

  const vb = (svg.getAttribute('viewBox') || '0 0 1440 838.8').split(/\s+/).map(Number);
  const vbW = vb[2] || 1440;
  const vbH = vb[3] || 838.8;
  const maskId = `${svgId}SpotlightMask`;

  const defs = document.createElementNS(NS, 'defs');
  const mask = document.createElementNS(NS, 'mask');
  mask.setAttribute('id', maskId);
  defs.appendChild(mask);
  frag.appendChild(defs);

  const scrim = document.createElementNS(NS, 'rect');
  scrim.setAttribute('class', 'tl-scrim');
  scrim.setAttribute('x', '0');
  scrim.setAttribute('y', '0');
  scrim.setAttribute('width', String(vbW));
  scrim.setAttribute('height', String(vbH));
  scrim.setAttribute('mask', `url(#${maskId})`);
  scrim.setAttribute('opacity', '0');
  frag.appendChild(scrim);

  nodes.forEach((node, idx) => {
    const p = PAPERS_BY_ID[node.paperId];
    if (!p) return;

    const branch = resolveNodeBranch(node);
    const a = document.createElementNS(NS, 'a');
    a.setAttribute('class', `tl-node tl-branch-${branch}`);
    a.setAttribute('href', p.projectUrl || p.url || '#' + svg.closest('figure').id);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
    a.dataset.paperId = node.paperId;
    a.dataset.nodeIdx = String(idx);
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

  if (opts.pillsId) {
    const reg = {
      svgId,
      pillsId: opts.pillsId,
      metaId: opts.metaId,
      stateKey: opts.stateKey,
      isIndustry: Boolean(opts.isIndustry),
      nodes,
    };
    const existingIdx = TIMELINE_REGISTRIES.findIndex(r => r.svgId === svgId);
    if (existingIdx >= 0) TIMELINE_REGISTRIES[existingIdx] = reg;
    else TIMELINE_REGISTRIES.push(reg);
    renderTimelineSpotlightToolbar(reg);
    applyTimelineSpotlight(reg);
  }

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
    SURVEY_COUNTS = {
      papers: Array.isArray(pData.papers) ? pData.papers.length : 0,
      benchmarks: Array.isArray(TABLES.benchmarks) ? TABLES.benchmarks.length : 0,
      datasets: Array.isArray(TABLES.datasets) ? TABLES.datasets.length : 0,
    };
    updateCoverMeta();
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
        paper.sections = [...(paper.sections || []), 'Fig. 14'];
        paper.projectUrl = node.projectUrl || paper.url;
        paper.projectLang = node.projectLang;
        paper.projectType = node.projectType;
        // A null citation suppresses duplicate links to translated or redirected pages.
        const { citationUrl = paper.url } = node;
        paper.citationUrl = citationUrl !== paper.projectUrl ? citationUrl : null;
      }
      renderTimelineOverlay('timelineOverlay', tlData.nodes, {
        pillsId: 'timelinePacPills',
        metaId: 'timelineFilterMeta',
        stateKey: 'timelinePacFilter',
        isIndustry: false,
      });
      mountTimelineGrowth();
      renderTimelineOverlay('industryTimelineOverlay', tlData.industryNodes, {
        pillsId: 'industryTimelinePacPills',
        metaId: 'industryTimelineFilterMeta',
        stateKey: 'industryPacFilter',
        isIndustry: true,
      });
    }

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

let syncMobileTocList = () => {};

document.addEventListener('DOMContentLoaded', () => {
  initDatasetCards();
  const greetButton = document.getElementById('greetMorphi');
  let faceIndex = 0;
  updateMorphiLabel();

  if (greetButton) {
    greetButton.addEventListener('click', () => {
      faceIndex = (faceIndex + 1) % I18N[CURRENT_LANG].morphiExpressions.length;
      greetButton.dataset.expression = faceIndex;
      greetButton.style.setProperty('--morphi-face-x', `${(faceIndex % 3) * 50}%`);
      greetButton.style.setProperty('--morphi-face-y', `${Math.floor(faceIndex / 3) * 50}%`);
      updateMorphiLabel();
    });
  }

  // Ensure light-only palette even if an older visit stored "dark"
  document.documentElement.removeAttribute('data-theme');
  try { localStorage.removeItem('mm_survey_theme'); } catch {}

  // Language switcher (also respects ?lang=zh URL param!)
  document.querySelectorAll('#langPill button').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // §1 Interactive Door Stance-Envelope Diagram + Scrub Slider
  const demo = document.getElementById('door-demo');
  renderDoorSim(0);
  updateSimCopy();
  const autoplay = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) startDoorLoop();
    else cancelAnimationFrame(state.simAnimId);
  });
  autoplay.observe(demo);
  initBoundaryFigure();
  document.querySelectorAll('.mode-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.simAutoCycle = false;
      state.simManual = false;
      state.simMode = btn.dataset.mode;
      syncDoorPills();
      updateSimCopy();
      startDoorLoop();
    });
  });
  const doorCycleBtn = document.getElementById('btnDoorCycle');
  if (doorCycleBtn) {
    doorCycleBtn.addEventListener('click', () => {
      state.simAutoCycle = !state.simAutoCycle;
      if (state.simAutoCycle) {
        state.simManual = false;
        state.simMode = 'poor';
      }
      syncDoorPills();
      updateSimCopy();
      startDoorLoop();
    });
  }
  const doorSlider = document.getElementById('doorAngleSlider');
  if (doorSlider) {
    doorSlider.addEventListener('input', () => {
      state.simAutoCycle = false;
      state.simManual = true;
      cancelAnimationFrame(state.simAnimId);
      syncDoorPills();
      renderDoorAtAngle(Number(doorSlider.value));
    });
  }
  document.querySelectorAll('#door-demo .door-tick').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetDeg = Number(btn.dataset.angle);
      state.simAutoCycle = false;
      state.simManual = true;
      cancelAnimationFrame(state.simAnimId);
      syncDoorPills();
      renderDoorAtAngle(targetDeg);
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
      state.openPaperId = null;
      document.getElementById('lightboxModal').classList.remove('open');
      document.getElementById('readingDrawer').classList.remove('open');
      closeMobileToc();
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
  document.getElementById('btnClosePaperModal').addEventListener('click', () => {
    document.getElementById('paperModal').classList.remove('open');
    state.openPaperId = null;
  });
  document.getElementById('paperModal').addEventListener('click', e => {
    if (e.target.id === 'paperModal') {
      document.getElementById('paperModal').classList.remove('open');
      state.openPaperId = null;
    }
  });

  const drawer = document.getElementById('readingDrawer');
  document.getElementById('btnOpenDrawer').addEventListener('click', () => drawer.classList.add('open'));
  const navDrawerBtn = document.getElementById('btnNavDrawer');
  if (navDrawerBtn) navDrawerBtn.addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('btnCloseDrawer').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.addEventListener('click', e => { if (e.target.id === 'readingDrawer') drawer.classList.remove('open'); });

  document.getElementById('btnCopySavedBib').addEventListener('click', () => {
    const isZh = CURRENT_LANG === 'zh';
    const bibs = Array.from(state.savedIds).map(id => PAPERS_BY_ID[id]?.bibtex).filter(Boolean).join('\n\n');
    if (!bibs) return showToast(isZh ? '阅读清单为空' : 'Reading list is empty');
    copyText(bibs, isZh ? `已复制 ${state.savedIds.size} 条 BibTeX` : `Copied ${state.savedIds.size} BibTeX entries`);
  });
  document.getElementById('btnDownloadSavedBib').addEventListener('click', () => {
    const isZh = CURRENT_LANG === 'zh';
    const bibs = Array.from(state.savedIds).map(id => PAPERS_BY_ID[id]?.bibtex).filter(Boolean).join('\n\n');
    if (!bibs) return showToast(isZh ? '阅读清单为空' : 'Reading list is empty');
    downloadFile(`reading_list_${state.savedIds.size}.bib`, bibs);
    showToast(isZh ? `已下载 ${state.savedIds.size} 条 BibTeX` : `Downloaded ${state.savedIds.size} entries`);
  });
  document.getElementById('btnClearSaved').addEventListener('click', () => {
    state.savedIds.clear();
    localStorage.setItem('mm_survey_saved', '[]');
    updateSavedUI();
  });

  // Deterministic Sticky TOC Scrollspy + Auto-Yield + Mobile Bottom Sheet
  const masthead = document.getElementById('masthead');
  const tocAside = document.getElementById('tocAside');
  const tocLinks = Array.from(document.querySelectorAll('#tocList a'));
  const tocIds = tocLinks.map(link => link.hash.slice(1));
  const tocEls = tocIds.map(id => document.getElementById(id)).filter(Boolean);
  // Anything that breaks out of the 680 px column can collide with the TOC.
  const wideStages = Array.from(document.querySelectorAll('.article-main .stage-wide, .article-main .hairline-3col'));

  const progBar = document.getElementById('tocProgressBar');
  const mobileTocBar = document.getElementById('mobileTocBar');
  const mobileTocBtn = document.getElementById('btnMobileToc');
  const mobileTocBackdrop = document.getElementById('mobileTocBackdrop');
  const mobileTocList = document.getElementById('mobileTocList');
  const mobileTocCurrent = document.getElementById('mobileTocCurrent');
  const mobileTocPct = document.getElementById('mobileTocPct');
  const mobileTocProgress = document.getElementById('mobileTocProgress');
  const btnCloseMobileToc = document.getElementById('btnCloseMobileToc');
  const btnMobileBackTop = document.getElementById('btnMobileBackTop');

  function openMobileToc() {
    if (!mobileTocBackdrop) return;
    mobileTocBackdrop.hidden = false;
    if (mobileTocBtn) mobileTocBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileToc() {
    if (!mobileTocBackdrop) return;
    mobileTocBackdrop.hidden = true;
    if (mobileTocBtn) mobileTocBtn.setAttribute('aria-expanded', 'false');
  }

  syncMobileTocList = function() {
    if (!mobileTocList) return;
    mobileTocList.replaceChildren();
    tocLinks.forEach(src => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = src.getAttribute('href');
      if (src.dataset.section) a.dataset.section = src.dataset.section;
      a.textContent = src.textContent;
      if (src.classList.contains('active')) a.classList.add('active');
      a.addEventListener('click', () => closeMobileToc());
      li.appendChild(a);
      mobileTocList.appendChild(li);
    });
    const activeLink = tocLinks.find(a => a.classList.contains('active')) || tocLinks[0];
    if (activeLink && mobileTocCurrent) {
      mobileTocCurrent.textContent = activeLink.dataset.section
        ? `${activeLink.dataset.section} · ${activeLink.textContent}`
        : activeLink.textContent;
    }
  };

  if (mobileTocBtn) mobileTocBtn.addEventListener('click', openMobileToc);
  if (btnCloseMobileToc) btnCloseMobileToc.addEventListener('click', closeMobileToc);
  if (mobileTocBackdrop) {
    mobileTocBackdrop.addEventListener('click', e => {
      if (e.target === mobileTocBackdrop) closeMobileToc();
    });
  }
  if (btnMobileBackTop) {
    btnMobileBackTop.addEventListener('click', () => {
      closeMobileToc();
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  syncMobileTocList();

  function updateScrollUI() {
    const y = window.scrollY;
    if (masthead) masthead.classList.toggle('scrolled', y > 16);
    if (mobileTocBar) mobileTocBar.classList.toggle('visible', y > 80);

    const h = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = h > 0 ? Math.max(0, Math.min(1, y / h)) : 0;
    if (progBar) progBar.style.transform = `scaleY(${ratio.toFixed(4)})`;
    if (mobileTocProgress) mobileTocProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (mobileTocPct) mobileTocPct.textContent = `${Math.round(ratio * 100)}%`;

    // Pick the deepest heading that has crossed the top reading offset
    let activeId = tocIds[0];
    const threshold = y + 220;
    for (const el of tocEls) {
      const top = el.getBoundingClientRect().top + y;
      if (top <= threshold) activeId = el.id;
    }
    if (y + window.innerHeight >= document.documentElement.scrollHeight - 24) {
      activeId = tocIds[tocIds.length - 1];
    }

    let activeLink = null;
    tocLinks.forEach(a => {
      const active = a.hash === '#' + activeId;
      if (active) activeLink = a;
      if (active === a.classList.contains('active')) return;
      a.classList.toggle('active', active);
      if (!active) {
        a.removeAttribute('aria-current');
        return;
      }
      a.setAttribute('aria-current', 'location');
      const sidebar = a.closest('.toc-aside');
      if (sidebar) {
        const bounds = sidebar.getBoundingClientRect();
        const link = a.getBoundingClientRect();
        if (link.bottom > bounds.bottom) sidebar.scrollTop += link.bottom - bounds.bottom + 12;
        if (link.top < bounds.top) sidebar.scrollTop -= bounds.top - link.top + 12;
      }
    });

    if (activeLink && mobileTocCurrent) {
      mobileTocCurrent.textContent = activeLink.dataset.section
        ? `${activeLink.dataset.section} · ${activeLink.textContent}`
        : activeLink.textContent;
    }
    if (mobileTocList) {
      mobileTocList.querySelectorAll('a').forEach(a => {
        a.classList.toggle('active', a.hash === '#' + activeId);
      });
    }

    // Desktop TOC auto-yield when a wide 1160px stage intersects its vertical band
    if (tocAside && window.innerWidth >= 1200) {
      const tocRect = tocAside.getBoundingClientRect();
      let overlaps = false;
      for (const stage of wideStages) {
        if (stage.offsetParent === null) continue;
        const r = stage.getBoundingClientRect();
        if (r.left < tocRect.right + 8 && r.bottom > tocRect.top + 8 && r.top < tocRect.bottom - 8) {
          overlaps = true;
          break;
        }
      }
      tocAside.classList.toggle('toc-yielded', overlaps);
    } else if (tocAside) {
      tocAside.classList.remove('toc-yielded');
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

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
