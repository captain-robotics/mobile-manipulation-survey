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
  // Acts III and IV no longer hide parts behind tabs (R6), so every target is in the page.
  target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (history.replaceState) history.replaceState(null, '', href);
}
const IFIG_VER = 'v=20261222-r17';
function mountInteractiveFigure(fig) {
  // One mount per figure: the lazy observer and jump links (e.g. the evaluation
  // overview selecting a Fig. 13 band) may both ask for it.
  if (fig._ifigMount) return fig._ifigMount;
  fig._ifigMount = mountInteractiveFigureOnce(fig);
  return fig._ifigMount;
}
function mountInteractiveFigureOnce(fig) {
  const name = fig.dataset.ifig;
  const base = `assets/ifig/${name}/`;
  const ver = name === 'fig4expand' ? 'v=20261222-r17' : IFIG_VER;
  const frame = fig.querySelector('.clean-figure-frame');
  const img = frame ? frame.querySelector('img') : null;
  const cssReady = new Promise(resolve => {
    if (document.querySelector(`link[data-ifig-css="${name}"]`)) return resolve();
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `${base}fig.css?${ver}` });
    link.dataset.ifigCss = name;
    link.onload = link.onerror = () => resolve();
    document.head.appendChild(link);
  });
  return Promise.all([cssReady, import(`./${base}fig.js?${ver}`)]).then(([, mod]) => {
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
      onPaper: id => (typeof window.openPaperModal === 'function' ? window.openPaperModal(id) : null),
    });
    IFIG_INSTANCES.push(instance);
    fig.classList.add('ifig-ready');
    fig.dispatchEvent(new CustomEvent('mm:ifigready', { detail: { name, instance } }));
    return instance;
  }).catch(err => console.warn('[ifig] could not load', name, err));
}
function mountLazyEnhancer(anchorId, name, getHosts) {
  const anchor = document.getElementById(anchorId);
  if (!anchor || anchor.dataset.enhanced) return;
  anchor.dataset.enhanced = name;
  const start = () => {
    const { stage, toolbar } = getHosts();
    if (!stage) return;
    const link = Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `assets/ifig/${name}/fig.css?${IFIG_VER}` });
    document.head.appendChild(link);
    import(`./assets/ifig/${name}/fig.js?${IFIG_VER}`).then(mod => {
      IFIG_INSTANCES.push(mod.mount(stage, { lang: CURRENT_LANG, siteRoot: new URL('./', document.baseURI).href, toolbar, autoplay: true }));
    }).catch(err => console.warn('[ifig] enhancer unavailable', name, err));
  };
  if (!('IntersectionObserver' in window)) return start();
  const io = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { io.disconnect(); start(); }
  }, { rootMargin: '900px 0px' });
  io.observe(anchor);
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
function initDoorView() {
  if (document.getElementById('doorView3D')) mountLazyEnhancer('door-demo', 'doorview', () => ({ stage: document.getElementById('doorView3D'), toolbar: null }));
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
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { formatQuestionHeads(); initActs(); initInteractiveFigures(); initDoorView(); });
else { formatQuestionHeads(); initActs(); initInteractiveFigures(); initDoorView(); }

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
    coverIndex: 'Survey · 21 Dec 2026',
    coverMetaCounts: (papers, benchmarks, datasets) =>
      `Survey · 21 Dec 2026 · ${papers} papers · ${benchmarks} benchmarks · ${datasets} datasets`,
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
    heroCounts: (q, maxQ) => `Queue ${q}/${maxQ}`,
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
    abstractP1: 'We focus on whole-body coordination, a central problem in mobile manipulation. Body motion shapes what the hands can reach and exert, while physical interaction in turn constrains where and how the body can move. For example, a good position for reaching a door handle may leave little room to pull the door open, so the robot must either start farther to one side or move back as it pulls. Previous surveys have largely examined mobile manipulation by robot embodiment, planning method, or learning paradigm in isolation, rather than comparing how systems achieve coordination. That comparison has become pressing as traditional module boundaries blur, with robot-use agents issuing motion commands through tools or code, learned policies helping to plan tasks, and whole-body controllers handling more of the coordinated motion. In reviewing work on wheeled, legged, and hybrid robots, we therefore ask <em>how coordination responsibilities should be distributed across a robotic system</em>, distinguishing the functions of <strong>Planning, Acting, and Controlling (PAC)</strong> from the modules that perform them. How a system divides these responsibilities also shapes what a policy needs to learn. Depending on what the controller handles, a policy may predict base and arm motions jointly, or simply output hand targets for a whole-body controller to follow. We also examine how robots learn coordination across different embodiments from real and simulated sources, ranging from human videos to robot data. Across these settings, we compare how different observation representations and action spaces capture the coupling between body and hand, and between mobility and manipulation. To assess the benefits of these choices, however, we need to know more than whether a task succeeded. Task success alone rarely tells us whether a robot relied on a good starting stance, active body adjustment, or low-level control, nor whether it can recover from an unexpected disturbance. Comparing existing benchmarks with real-world applications, we look at when whole-body coordination is actually needed, what gains it brings in practice, and the open challenges that still make it hard to rely on. <strong>We hope this survey will encourage researchers across different areas of robotics to recognize the coordination problems they share and explore new ways of solving them.</strong>',
    btnCode: 'GitHub',
    plateTitle: 'FIG. 1 — OVERVIEW',
    plateHint: 'Click figure to inspect full resolution',
    modePoor: '1 · Poor Stance',
    modePlanned: '2 · Planned Stance',
    modeWider: '3 · Coordinated Step-Back',
    doorModesHead: 'How far each stance can pull the door open',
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
    s1P1: "Mobile manipulation extends robotic capabilities beyond fixed workspaces by integrating mobility with physical interaction across spatially distributed environments. Consider door opening (Fig. 1, left—try it below). As a hinged door swings open, its handle traces an arc that the robot can follow through different combinations of mobility and manipulation. From a poorly chosen stance, the robot grasps the handle but soon reaches the limit of its arm’s workspace; a better stance lets it pull the door partway open without moving its base; to open the door wider, it must move back while keeping its grasp, adjusting its arm as the door moves.",
    s1P2: "This example reveals a fundamental dependency in mobile manipulation: where a robot should stop depends on what it needs to do next, and how it should move depends on the interaction it needs to maintain. Even when navigation and manipulation are executed sequentially, they may need to be planned jointly. We use <strong>whole-body coordination</strong> to describe how a mobile manipulator resolves these spatial, temporal, and physical dependencies, from manipulation-aware positioning to continuous coordination during physical interaction.",
    q1Head: 'Q1 · When is whole-body coordination essential?',
    q1Body: 'When does the intended manipulation already require coordination at the planning stage, and when must coordination extend into action generation and real-time control as constraints evolve during interaction?',
    q2Head: 'Q2 · How should whole-body coordination be achieved?',
    q2Body: 'How are coordination responsibilities shared across planning, acting, and controlling, and how do data and representations shape what must be learned?',
    q3Head: 'Q3 · What benefits does whole-body coordination bring to real-world robotic systems?',
    qGo1: 'Door demo · Fig. 1 left',
    qKicker: 'Three guiding questions',
    qHint: 'Jump to section',
    qTag1: 'Q1',
    qTag2: 'Q2',
    qTag3: 'Q3',
    qGo2: 'Sections 3–5',
    qGo3: 'Sections 6–8',
    q3Body: 'If task success alone cannot isolate what coordination contributes, how can evaluation reveal benefits such as disturbance recovery and sustained operation?',
    s2Title: "Mechanisms of Coordination between Mobility and Manipulation",
    s2TimelineTitle: "Evolution of Mobile Manipulation",
    s2TimelineLead: 'Research on mobile manipulation has unfolded around three enduring physical problems—redundancy, placement, and contact. Early work treated the mobile base as extra degrees of freedom of a redundant arm, moving the platform to keep the arm in a high-manipulability region and controlling base and arm within a single formulation. Good motion control cannot make up for a poor stance, so later work learned base distributions weighted by grasp success and embedded base placement and obstacle clearing into task and motion planning. Geometry alone also fails once an object moves or pushes back: whole-body predictive and reactive control adapt base and arm motion during articulated-object interaction and grasping on the move, while legged and humanoid controllers regulate contact wrenches together with posture and balance, as when pushing a heavy cart. Learning and foundation models then expanded how these behaviors are acquired and specified, from Deep Whole-Body Control’s unified RL policy and Mobile ALOHA’s whole-body teleoperation to UMI-on-Legs, which leaves leg motion to a whole-body controller; foundation models and robot-use agents now let a robot be given a goal instead of a script. Yet knowing which drawer to open says little about where to stand and how to move while pulling it. Fig. 2 maps representative developments from 1994 to 2026 onto Planning, Acting, and Controlling: base placement and task and motion planning fall mainly under Planning; visuomotor, vision–language–action, and world–action policies under Acting; and whole-body controllers under Controlling, with a growing share spanning multiple functions. As the task has grown from following a prescribed end-effector path to carrying out a natural-language goal in an unfamiliar home, the early problems of redundancy, placement, and contact have moved into far less controlled settings.',
    s2Mechanisms: "Coordination Mechanisms at Each Functional Layer",
    s2StacksTitle: "One Module Can Span Multiple Functional Layers",
    s2StacksLead: 'Mobile manipulation requires Planning, Acting, and Controlling, yet these functions need not map one-to-one onto separate modules. Which module coordinates the base and arm depends on what each upstream interface specifies and leaves open: a planning agent can command motions directly, a learned policy can revise subtasks, and a whole-body controller can synthesize future body motion from hand targets alone.',
    bexpTabsAria: 'Module boundary expansion',
    bexpSvgTitle: 'Functional expansion across layers in mobile manipulation',
    bexpSvgDesc: 'Dashed lines mark conventional layer boundaries; solid arrows mark cross-layer roles. A planning agent can predict motion via tools or code, a learned policy can reason, plan, and revise via chain-of-thought, memory, or search, and a whole-body controller can predict motion via optimization, reinforcement learning policies, or motion priors.',
    bexpHitAgentAria: 'Focus Planning agent boundary expansion',
    bexpHitPolicyAria: 'Focus Learned policy boundary expansion',
    bexpHitCtrlAria: 'Focus Whole-body controller boundary expansion',
    bexpAgentHead: 'Planning agent',
    bexpAgentRole: 'Planning',
    bexpAgentTask1: 'Reason, plan, and revise',
    bexpAgentTask2: 'and plan subtasks',
    bexpPolicyHead: 'Learned policy',
    bexpPolicyRole: 'Acting',
    bexpPolicyTask: 'Predict motion',
    bexpCtrlHead: 'Whole-body controller',
    bexpCtrlRole: 'Controlling',
    bexpCtrlTask1: 'Track motion targets',
    bexpCtrlTask2: 'Maintain balance',
    bexpExpAgent1: 'Predict motion',
    bexpExpAgent2: 'via tools or code',
    bexpExpPolicy1: 'Reason, plan, and revise',
    bexpExpPolicy2: 'via CoT, memory, or search',
    bexpExpCtrl1: 'Predict motion',
    bexpExpCtrl2: 'via optimization, RL, or motion priors',
    generalTitle: 'Generalist Agents or Robotics Specialists?',
    generalLead: "When a mobile robot opens a door, its arm pulls as its base moves back. Should a generalist use tools to coordinate those motions, or should a specialist learn to predict them directly? The two are not opposites: a robot-trained model can still emit text commands, and a generalist can call a learned policy as a tool.",
    ledgerLead: "Figure 5 compares control approach, data and scaling, and real-time response.",
    ledgerGen: "A · Left of Fig. 5",
    ledgerSpec: "B · Right of Fig. 5",
    toolHead: "Tool-using generalists",
    toolBody: "Frontier LLMs can reason across tasks and use tools to turn plans into robot commands. Scaling laws are better established for LLMs than for robot data, making general-purpose models a promising foundation. Streaming inference and post-training are reducing response latency, with some robot agents now generating robot commands in under a second.",
    policyHead: "Action-native specialists",
    policyBody: "Treating actions as a native VLM modality combines open-world reasoning with direct control. Foundation models are getting better at 3D scene modeling and building simulations, so scalable simulated experience can supply more training data for action-native models. Coupled base–arm adjustments, such as matching wrist angle, pulling force, and base speed as contact changes, need fast sensorimotor reflexes that action policies can learn directly.",
    generalNote: "Which approach will work best for real-time, dexterous mobile manipulation remains an open question.",
    dataTitle: 'Data Acquisition and Processing',
    dataLead: "Learning mobility–manipulation coordination requires data that reveal not only whether a task succeeded, but how body and hand motion produced the outcome. A robot can reach the same object by moving its base, extending its arm, or both; when it carries a tray around a corner, similar tray paths can still leave a cup sliding. A trajectory alone may therefore hide both how motion was allocated across the body and what happened to the load. How a system divides responsibility between policy and controller (Act II) also determines which decisions need supervision. Collection must establish who generated the motion and which body, hand, contact, and object signals were measured rather than inferred; processing must align these signals in time and space while preserving their physical dependencies and their relation to success or failure. Part 01 compares four sources of supervision—robot teleoperation, sensorized human demonstrations, human videos, and simulation (Fig. 6); Part 02 follows one record through screening, alignment, reconstruction, adaptation, filtering, annotation, and curation (Fig. 9).",
    tabSources: 'Data Sources',
    tabPipeline: "Data Processing",
    sourcesBody: "Four sources supply supervision, and one method may combine several. Robot teleoperation ties the target robot’s motion to its physical consequences but costs operator time and hardware; sensorized human demonstrations record body or tool motion—and sometimes contact—without a robot on site; human videos cover diverse tasks at low cost but not forces; and simulation lets demonstration volume and scene diversity vary independently. Drawing on the data pyramid for embodied manipulation, Fig. 6 compares them along five dimensions.",
    processBody: "Before raw recordings can supervise robot learning, processing must preserve the spatial, temporal, and physical dependencies between mobility and manipulation and link coordinated behaviors to task outcomes. Fig. 9 illustrates the processing pipeline through a failed grasp and a subsequent recovery: the robot approaches a cup, misses it on the first attempt, repositions its base, and reaches again.",
    datasetsTitle: "Appendix A · Supplementary Dataset Catalog",
    applicationsTitle: "Appendix D · Supplementary Application Catalog",
    tableB1: "Table D.1",
    applicationsCaption: "Representative mobile manipulation demonstrations across application domains.",
    noApplications: "No records match these filters. Try another domain or status.",
    datasetCount: count => `${count} records`,
    datasetSources: {
      'Human Videos': { label: 'Human Videos', hint: 'Human–object interaction' },
      'Sensorized Demonstrations': { label: 'Sensorized Demonstrations', hint: 'Handheld sensors · Gripper & body pose' },
      'Robot Teleoperation': { label: 'Robot Teleoperation', hint: 'Joint state · Base commands' },
      'Simulation Data': { label: 'Simulation Data', hint: 'Simulated states · Expert trajectories' },
    },
    datasetsNote: 'Tables A.1–A.4 group 148 entries by source of supervision; one method can appear in several groups, and teleoperation in a virtual scene counts as simulation. Counts keep the original units and may include fixed-base tasks. Select a source to view its records and open a dataset name for the citation. ✓ available · ✗ absent · — not reported · † sum of parts · ∼ approximate value · * partial coverage · ˢ platform- or schema-dependent · ᵇ broader-scope total · ᵐ includes mirrored copies · ᵛ video hours summed across concurrent views.',
    s3Title: 'Observation and Action Representations',
    s3Lead: 'As a mobile manipulator approaches a workbench, a hole may come within reach just as the gripper obscures it. A head camera covers the approach, a wrist camera and force sensing resolve contact, reachability masks signal when to reposition, and memory recalls what the robot saw and what it already tried.',
    tabRepr: "Action Parameterization",
    tabFrames: 'Reference Frames',
    tabEncoding: 'Action Encoding',
    actionBody: 'Action parameterization determines what the policy commands for each body part and how it delegates coordination to a controller. For each body part, a policy specifies joint motion or a task-space target: to raise a peg to a hole, it can set lift height and arm joint angles or give only a gripper pose. For the whole robot, it commands body parts directly, supplies motion targets that a whole-body controller coordinates, or invokes skills and programs that coordinate both.',
    frameBody: 'The motion represented by a trajectory depends on the chosen reference frame and on whether that frame moves during execution. A suitable frame filters out motion that is incidental to the task and makes the important spatial relationships easier to see. A world frame links different starting positions to the same goal. A base frame shows how the arm compensates for changes in base orientation. A TCP frame removes motion shared by both hands during pouring. A hinge frame aligns the handle’s path before and after the cabinet moves. A camera frame gives human and robot reaches a shared visual reference.',
    frameExamples: 'The cup stays in the same place in the world frame. As the base moves, its position relative to the robot changes. A frame that moves with the base shows how the hand moves relative to the robot. A frame fixed at the start of the action also shows how far the base carries the hand. While pouring, using the cup-holding hand as a reference makes it easier to describe how the other hand moves the pitcher spout toward the cup. If the cabinet moves, the gripper’s path through the room changes, while its path around the hinge stays the same. When a person and a robot reach for the handle from opposite sides, each can describe the reach using the handle’s position in the initial camera view. Different tasks need different spatial relationships to stay fixed, so they call for different frames.',
    encodingBody: "Knowing what to command and in which frame still leaves the question of how to write the numbers down. A policy usually predicts a short chunk of future targets, and each target can be given directly (absolute), as an offset from the last measured state (chunk-relative), or as the change from the previous step (delta). <strong>That choice decides how errors spread.</strong> With deltas, the increments add up, so an early mistake shifts every later target; with chunk-relative targets, a mismeasured starting state shifts the whole chunk. Both UMI and Feng et al. found an advantage for referencing a common starting state. The values themselves can stay continuous, be quantized into discrete tokens, or be replaced by <strong>latent actions</strong> learned from video or motion data, which lets a model learn motion even where no robot commands were recorded.",
    s4Title: "Benchmarks and Evaluation",
    tabEvalDiag: 'Evaluation Dimensions',
    tabEvalAtlas: 'Benchmark Overview',
    tabEvalPerf: 'Performance Analysis',
    applicationsSectionTitle: 'Real-World Applications',
    s4LeadHtml: 'Two robots can both carry a tray to a table or open a door and pass through it: one stops, pivots, or clips the door frame along the way, while the other adjusts its base and arm together to keep the load steady. A binary success score treats both trials alike, hiding what coordination (Act II), data (Act III), and representations (Act IV) actually contribute in physical execution. Evaluating mobile manipulation therefore requires looking beyond whether a task finished to how it was executed across suites, embodiments, and capabilities. Part 01 contrasts binary success with five diagnostic dimensions across five side-by-side cases; Part 02 surveys 42 benchmarks and their metric coverage (Table 1); and Part 03 analyzes leading performance across seven core capabilities (Fig. 13).',
    s6DiagBody: 'Five dimensions capture what binary task success leaves out: completion tracks both final outcomes and intermediate stage progress; efficiency measures time, path length, and computational cost; safety monitors collisions and whole-body stability; accuracy separates decision errors from spatial pose errors; and adaptability tests generalization across scenes and robustness to disturbances. The five side-by-side cases below contrast baseline and coordinated executions under a binary lens versus a five-dimensional diagnostic view.',
    hS6Metrics: 'Metric Coverage Across 42 Benchmarks',
    s6AtlasLead: "How can we tell whether a mobile manipulator really coordinates its body well? We collected 42 benchmarks, in simulation and on real robots, across wheeled, bipedal, quadrupedal, and mixed platforms. Each one requires the robot both to move and to interact physically, and we sorted their metrics into 11 categories across five dimensions. Two things stand out. New benchmarks are arriving fast, with a sharp surge in 2026. Yet <strong>evaluation coverage remains clearly unbalanced</strong>: almost every benchmark asks whether the task succeeded (40 of 42), and 23 record stage progress, but few ask how the robot got there—only 7 check collisions and only 4 check stability. Of the 40 benchmarks that score success, <strong>29 measure neither safety metric</strong>. If only the final opening distance counts, a robot that opens a drawer while letting it hit its own base is still scored as a success.",
    hS6Perf: 'Capability Profile Across Seven Axes',
    performanceBodyHtml: 'Because the 42 benchmarks differ in task suites, embodiments, and control interfaces, reported scores cannot be ranked directly across suites. Fig. 13 therefore organizes the analysis around seven recurring capabilities, comparing the five leading systems in a representative simulated setting per axis alongside stage breakdowns and controlled ablations. Across six of the seven axes, leading task success stays at or below 60.8%—dropping to 24.2% in memory and 31.3% in fine manipulation—while the sole higher score (71.8% in Habitat 3.0) relies on oracle skills and falls to 21.4% once those skills are learned, pointing to low-level physical execution and whole-body coordination as the main bottlenecks.',
    s6PaperFig13: 'Paper Fig. 13',
    s4Lead: 'Two robots can both open a door and pass through it: one pushes the door from a stationary stance and then walks through, while the other keeps a hand on the door as it steps forward. Success is compatible with either strategy, so we examine where mobile manipulators are tested, how they are scored, and what evidence links coordination to better performance.',
    benchOverviewTitle: 'Benchmark Overview',
    benchOverviewP1: 'We select benchmarks with at least one task that involves both mobility and physical interaction with an object or the environment. This scope includes sequential navigation and manipulation as well as tasks that couple them during contact. A suite may also contain stationary manipulation or locomotion tasks, so its size alone says little about how often coordinated motion is required.',
    benchOverviewP2: 'In simulation, ManipulaTHOR, the TDW Transport Challenge, and the Home Assistant Benchmark of Habitat 2.0 chain navigation with grasping, carrying, and placing. BEHAVIOR-1K (1,000 everyday activities in 50 scenes) and HomeRobot OVMM test long-horizon execution; M³Bench and ManiSkill-HAB probe motion feasibility and contact; RoboCasa365, MobileManiBench, and EBench vary tasks, objects, or scenes to test generalization. Embodiment also changes the constraints on a solution: RoboColiseum includes a whole-body track, SIMPLE and HumanoidDojo test balance and object interaction in the same rollout, and in QLM-Bench a quadruped manipulates with a front leg that also serves as a support.',
    benchOverviewP3: 'Real-world evaluation adds sensor noise, uncertain object contacts, and execution delays. HomeRobot OVMM, ManipArena, CurrentDojo, and HumanoidDojo-Real run their tasks on physical robots, but their protocols and units of success differ: some score at the goal level and count retries, others evaluate skill executions and end-to-end episodes separately. Meaningful comparisons therefore require explicit reporting of robot embodiments, action interfaces, initial conditions, success criteria, retry and reset procedures, and human intervention.',
    performanceTitle: "Benchmark Performance Analysis",
    performanceBody: 'The survey compares task success in one simulated setting for each of seven capabilities: long-horizon planning, active perception, memory, whole-body coordination, fine manipulation, instruction generalization, and human–robot interaction. Only three settings report both agent-based and non-agent-based systems: agents lead on BEHAVIOR-1K 2026 (48.2% vs. 41.2%) and RoboCasa-Mem (24.2% vs. 16.2%) but trail on EBench paraphrased instructions (44.6% vs. 60.0%), and differences in data and control interfaces prevent attributing these gaps to agents alone.',
    coverageTitle: "Evaluation Metrics",
    coverageBody: 'Two robots may place a mug on the same shelf while one takes a longer route or knocks over a nearby glass. Of the 42 benchmarks, 40 cover task success and 23 partial progress, but only 7 assess collisions and 4 stability. Select a metric category to inspect individual metrics, and filter by embodiment to compare coverage.',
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
    benchNote: 'Table 1 covers 11 metric categories across five dimensions. A metric is marked when the benchmark defines or reports it; in the overview, a dimension is marked when at least one of its metrics is. S = simulation · R = physical trials · S+R = both · ᶠ = task or scene families · — = count not reported.',
    industryTitle: 'Representative Applications',
    industryBody: 'Industry has moved quickly into mobile manipulation, and most of the releases we collected appeared in 2026. The kind of whole-body coordination an application needs depends on what moving the body does for the work: sometimes the robot only needs to travel between work sites; often it must also choose where to stand so that its hands can finish the task; and when the hands stay in contact with an object or a person, or must meet a moving ball, the body has to keep moving with them. We group ten application areas into everyday services, professional operations, and dynamic interaction, and focus on the coordination demands that can be inferred from each task and the observed behavior. <a href="#applications">Appendix D</a> catalogs 41 representative systems (23 controlled demonstrations, 10 field trials, and 8 operational deployments).',
    thDomain: 'Application',
    thSystem: 'Robot / System',
    thDemoTask: 'Demonstrated Task',
    thReadiness: 'Status',
    industryEvidenceNote: 'Reported deployment status distinguishes demonstrations in controlled settings (Demo), trials or pilot operations in real-world operational environments (Field trial), and systems routinely used in operational settings (Deployed). It describes the reported context of operation rather than a standardized assessment of autonomy or coordination capability.',
    applicationRequirementsTitle: 'Emerging Application Requirements',
    requirementWorkflowTitle: 'Coordination across task stages',
    requirementWorkflowBody: 'In several deployments reviewed above, the workflow defines a handoff point, such as the conveyor in trailer unloading, so the robot can plan its approach and arm motion around this known endpoint. When a robot takes on successive stages of a job, it must also decide how to finish each stage so that it can begin the next: planning each stage in isolation can leave the robot with too little room to turn or extend its arm, even after a successful operation. When selecting a stance, grasp, or placement, Planning must therefore consider what the arm will need to reach later and how much space the body will need to move.',
    requirementContactTitle: 'Adaptation during physical interaction',
    requirementContactBody: 'In the surface-finishing and bedside examples above, the robot may need to change posture during contact. Moving the body to extend the arm’s reach can also alter the force exerted by the hand or tool, so the robot must coordinate body and arm motion to regulate that force while remaining stable. Acting can specify those motions jointly, or leave part of their coordination to Controlling through a whole-body controller that follows hand targets; when loads or contact differ from what was expected, the system must decide whether feedback can maintain the interaction or a new motion reference or approach is needed.',
    requirementOperationTitle: 'Recovery during sustained operation',
    requirementOperationBody: 'When an interruption changes the state of the task, repeating the last action may no longer work: an object dropped in transit may roll out of reach, and the robot must first find a position from which it can grasp it again. At the task level, Planning must determine which steps remain feasible from the new state and when to seek help. Over a full shift, repositioning, regrasping, and waiting for help add up even if every task eventually succeeds. Of the 42 benchmarks reviewed, 40 measure task success, 16 temporal efficiency, and 10 robustness; evaluating sustained operation also requires knowing how often work stops, how long recovery takes, and how often a person has to intervene.',
    s5Title: "Open Challenges and the Road Ahead",
    s5Lead: 'Two robots can follow the same tool path with equally small tracking errors, yet one can still correct a workpiece shift while the other has reached its arm’s limit and must break contact to reposition. In sustained operation, the value of coordination often lies in what a robot can still do after a successful action.',
    conclusionTitle: 'Conclusion',
    conclusionBody: 'Effective coordination in mobile manipulation depends not only on whether mobility and manipulation are modeled jointly, but on how their interdependencies are addressed across task reasoning and planning, action generation, and real-time control. Systems distribute these responsibilities according to task requirements, robotic embodiments, and available control interfaces—choices closely tied to the representations that capture spatial and temporal dependencies and to the data from which coordinated behaviors are learned. Translating individual capabilities into reliable, sustained autonomous operation calls for effective coordination across functional layers, efficient transfer across data sources and embodiments, consistent spatiotemporal representations throughout extended interactions, and evaluation that reveals the contributions of coordination beyond overall task success.',
    citationDraftNote: 'Draft citation. The publication identifier is pending.',
    citeContact: 'Contact',
    benchTableLbl: 'Table 1.',
    benchTableCap: 'Coverage of evaluation metrics across representative mobile manipulation benchmarks. Benchmarks are grouped by robot platform. For each benchmark, we summarize its evaluation setting, task and scene counts, and coverage of 11 metric categories across five dimensions. The bottom row counts benchmarks covering each metric category.',
    coverAuthorsLabel: 'Authors and affiliations',
    coverAff1: 'Wuhan University', coverAff2: 'Fudan University', coverAff3: 'The University of Hong Kong',
    coverAff4: 'University of Wisconsin–Madison', coverAff5: 'National University of Singapore',
    coverAff6: 'Tongji University', coverAff7: 'Tsinghua University',
    coverEqual: 'Equal Contribution', coverLead: 'Corresponding author and project lead.',
    fig1Lbl: 'Fig. 1.',
    fig1Cap: "Mobile manipulation from a coordination perspective. <strong>Left — When Is It Essential?</strong> In door opening, a poor stance loses reach, a planned stance enables a short pull, and coordinated body repositioning enables a wider pull. <strong>Center — How Should It Be Achieved?</strong> Section 3 organizes coordination into <em>Planning</em>, <em>Acting</em>, and <em>Controlling</em> (PAC), highlighting evolving functional boundaries and contrasting generalist agent and robotics specialist perspectives. Sections 4 and 5 examine data sources, processing, and representations across embodiments. <strong>Right — What Benefits Does It Bring?</strong> Section 6 summarizes agent-based and non-agent-based performance across seven capabilities, with paired results available for only three and line segments omitted where results are unavailable (see Fig. 13 for full results). These comparisons reflect setting-specific performance rather than isolated coordination gains.",
    fig2Cap: 'Temporal evolution of coordination in mobile manipulation. We include representative methods that address mobile manipulation in simulation or on physical robots, along with general-purpose whole-body controllers that support these tasks. The three trunks represent the complementary PAC functions. Planning (P) determines what to do and where to act through task decomposition, skill selection, and base placement. Acting (A) translates task goals and observations into motion targets, trajectories, or action sequences. Controlling (C) uses real-time feedback to track motion or force references, redistribute motion and effort across the body, maintain balance, and regulate contact forces. We assign a method to multiple functions only when it explicitly couples them during training or execution: shaded dual-function nodes (P+A, A+C) connect to both corresponding trunks, whereas dot-coded nodes (P+C, P+A+C) attach to the trunk of their primary contribution (see legend, top left). Time progresses from left to right; each branch covers the indicated period, with methods ordered chronologically from trunk to tip.',
    fig2Lbl: 'Fig. 2.',
    timelineOverlayAria: 'Interactive paper nodes on the PAC evolution timeline',
    timelineHint: 'Hover any paper to preview · click for details & BibTeX, or ⌘/Ctrl-click to open directly.',
    industryTimelineHint: "Hover a release to preview · click for details, or ⌘/Ctrl-click to open the source.",
    industrySwipeHint: "Swipe horizontally to explore · tap a release for details.",
    tlClickHintMac: "Click for details · ⌘-click to open source ↗",
    tlClickHintWin: "Click for details · Ctrl-click to open source ↗",
    tlZoom: 'Inspect full resolution',
    fig3Cap: 'Coordination mechanisms in mobile manipulation. Each row illustrates how mobility and manipulation are coordinated within a given function and compares typical architectures of representative methods. Dashed arrows between the three functions indicate possible information flow. (a) In Planning (top), explicit planners select the next subtask through search or optimization. Agent-based methods use a large language model (LLM) to select the next subtask or generate an executable program. (b) In the illustrated examples of Acting (middle), visuomotor policies map observations to action chunks, vision–language–action models (VLAs) use an action expert conditioned on vision and language, world–action models (WAMs) combine action generation with future frame prediction, and LLMs can generate action chunks directly from observations and instructions. (c) In Controlling (bottom), model-based, learned, and hybrid whole-body control (WBC) methods generate whole-body commands from the robot state and task references. The hybrid example combines model-based allocation with learned locomotion.',
    fig3Lbl: 'Fig. 3.',
    fig4Cap: 'Functional expansion across layers in mobile manipulation. Dashed lines mark conventional layer boundaries. A single module can perform functions from two adjacent layers. A planning agent (↓) can predict motion via tools or code. A learned policy (↑) can reason, plan, and revise via chain-of-thought (CoT), memory, or search. A whole-body controller (↑) can predict motion via optimization, reinforcement learning (RL) policies, or motion priors.',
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
    fig5Cap: 'Tool-Using Generalists vs. Action-Native Specialists. A generalist coordinates motion through tools or programs (left). A robotics specialist learns to predict actions natively alongside language (right). Both designs allow cross-layer capabilities: a specialist can reason across tasks, and a generalist can predict motion directly.',
    fig5Lbl: 'Fig. 5.',
    fig6Cap: 'Data sources and their trade-offs in mobile manipulation. Left: Data pyramid. Wider tiers indicate a greater potential volume of collected or generated data. Middle: Acquisition examples. Each row pairs representative acquisition methods with the corresponding dataset table in Appendix A. Right: Qualitative comparison. The radar chart compares scalability (ease of expanding data collection), diversity (coverage of tasks and environments), reusability (transfer of motion supervision across embodiments), robot alignment (compatibility with the target robot’s observations and actions), and physical fidelity (realism of the recorded or generated physical interactions). Ratings reflect typical acquisition settings. Markers with identical ratings are slightly offset for clarity.',
    fig6Lbl: 'Fig. 6.',
    fig7Cap: 'Sensing a human demonstration of turning with a tray. Wearable cameras capture the scene and hand–object interactions. We classify recordings used solely for their video content as human videos. Handheld grippers provide tool poses and gripper states as the hands move the tray. Hand interfaces measure finger motion, touch, or surface electromyographic signals. Whole-body sensing relates hand motion to posture, gait, and changes in support during the turn. Foot contact inferred from markers and directly measured contact forces provide different supervision.',
    durLead: "Fig. 6 compares what the four sources can provide and the trade-offs among them. Fig. 7 then adds the reported durations of the 82 datasets that state one, so the scale of these records can be compared.",
    simFilmTag: 'TABLE A.4 IN MOTION · 45 SIMULATION DATASETS · 166 FRAMES',
    simIntroTitle: "Why does simulation matter more in the era of foundation models?",
    simIntro1: "Simulation forms the broad base of the data pyramid. It can generate <strong>diverse scenes</strong>. Ask a robot to fetch a cup from the kitchen. Move the cabinets and the robot must rethink its route and where to stop. Hide the cup behind a kettle and it needs a new viewpoint. The instruction stays the same, but the challenge changes.",
    simIntro2: "Repeated demonstrations with a remotely controlled robot in the same kitchen often follow similar paths and use similar grasps. The cost of rearranging the space and collecting fresh demonstrations limits the <strong>diversity of both scenes and actions</strong>. Simulation can generate many layouts, vary the lighting, and introduce moving objects for the robot to interact with. The robot can try different trajectories in each setting. If the simulator captures the relevant physics and covers a wide enough range of conditions for the task, <strong>the scenes encountered in deployment could be a subset of the simulated scenes</strong>.",
    simIntro3: "Foundation models can learn what objects are for and how people handle them by watching videos. Once a model controls a robot, every action changes the scene it sees next. Moving the base a few centimeters changes both the camera view and what the arm can reach. The longer the task, the more likely the robot is to encounter a situation the demonstrations never covered. To handle these changes, the model needs <strong>feedback from its own actions</strong>.",
    simIntro4: "Replay a video as often as you like and the actions and outcomes stay the same. In simulation, the robot can start at the same instant and <strong>try different actions in parallel</strong>. Researchers can read out object positions, orientations, and contact states. If the cup slips, they can rewind to the instant before the slip and let the robot <strong>practice recovering</strong>. The resulting policy still needs <strong>testing on hardware</strong>. If the real cup consistently slips sooner, researchers can check their assumptions about friction and contact and use measurements to calibrate the simulation.",
    simIntro5: "The reel below brings together 45 simulation datasets for mobile manipulation. As you watch, consider <strong>where the scenes and actions come from</strong>. A room might be built by hand, generated by a model, or reconstructed from a real home. The robot’s movements might come from human teleoperation, demonstrations transferred from the real world, or trial and error in simulation.",
    simBenefit1: "Generate diverse scenes",
    simExample1: "Vary layouts, objects, lighting, and occlusion at scale so robots can practice in unfamiliar settings.",
    simBenefit2: "Run trials in parallel",
    simExample2: "Try routes and grasps concurrently, saving time on physical resets and reducing the risk of damage.",
    simBenefit3: "Capture labels automatically",
    simExample3: "A physics simulator can log object poses, joint states, and contact points without manual frame-by-frame labeling.",
    simBenefit4: "Isolate causes",
    simExample4: "Hold the grasp fixed and change only the weight or friction of a cup to see what makes it slip.",
    simBenefit5: "Practice recovery",
    simExample5: "Restart at the instant the cup begins to slip and practice adjusting grip force or grasping it again.",
    simBenefit6: "Compare policies fairly",
    simExample6: "Retest on the same scenes to see whether a new policy improves one skill at the expense of another.",
    simSummary: "Six advantages of simulation",
    simFilmLbl: "Film reel · Simulation datasets.",
    simFilmCap: "The 45 simulation datasets listed in Table A.4 of the paper’s appendix (the simulation-data catalog in Appendix A), each shown with frames from its official project page, paper, or video. Hover or tap a frame to pause and read its fields.",
    sensorDemoLead: 'Simulators can directly record the motion of robots and objects. In human demonstrations, the sensor setup determines what can be measured. Fig. 8 shows how different sensors capture hand movements, whole-body motion, and contact as a person turns while carrying a tray.',
    figDurLbl: 'Fig. 7.',
    figDurCap: 'Duration of mobile manipulation datasets. The chart includes entries with reported hours in Tabs. A.1–A.4 (the appendix dataset catalogs for robot teleoperation, sensorized human demonstrations, human videos, and simulation data; see <a href="#datasets">Appendix A</a>). Colors distinguish the data sources. Each outer sector represents a dataset entry. The darker fill shows duration on a logarithmic scale.',
    figDurAlt: 'Duration of mobile manipulation datasets: a sunburst of the 82 entries with reported hours in Tables A.1–A.4, one wedge per data source, with the darker fill showing duration on a logarithmic scale.',
    fig7Lbl: 'Fig. 8.',
    fig8Cap: 'End-to-end data processing and curation pipeline for heterogeneous mobile manipulation datasets. (1) Screening checks images, fields, units, and frames. (2) Alignment synchronizes streams while preserving response delays. (3) Reconstruction recovers motion from joint states, registered sensors, or images. (4) Adaptation retargets actions and adjusts viewpoints. (5) Filtering checks anomalies and pauses across signals. (6) Annotation links concurrent motions to events and outcomes. Here the cup is initially out of reach. Videos used only for semantics skip (2)–(5). (7) Curation validates actions and transitions, retains usable observations, and flags data for repair or quarantine.',
    fig8Lbl: 'Fig. 9.',
    fig9Cap: 'Action parameterization for mobile manipulation. (a) Joint-space (blue) and task-space (green) primitives by body part. DoF denotes physical degrees of freedom; D denotes the number of encoded scalars per step. (b) Direct body-part control specifies subsystem commands, whereas motion-target interfaces leave coordination to a whole-body controller. Examples cover end-effector targets, selected whole-body targets, and human skeletons.',
    fig9Lbl: 'Fig. 10.',
    fig10Cap: 'Reference frames for mobile manipulation. Each row identifies a reference frame (left), illustrates a task characteristic (middle), and shows what the selected frame reveals (right). (a) World. A fixed world frame relates different mug starting positions to a shared goal. (b) Base. Aligning the base poses isolates the tray’s rotation relative to the base. As the base pitches uphill by θ, the arms compensate with a relative rotation of −θ to keep the tray level in the world frame. (c) TCP. Using the moving tool center point (TCP) of the mug-holding gripper as the reference removes motion shared by both hands, retaining the pitcher’s relative motion. (d) Object. The two trials (1, solid; 2, dashed) differ by a cabinet translation Δx. Their circular handle paths coincide in the hinge frame. (e) Camera. Human and robot reaches approach from opposite sides but point toward the handle in their respective initial camera images. Red, green, and blue denote the x-, y-, and z-axes, respectively. Purple dashed lines connect frame origins to the points being described; arrows indicate schematic motion.',
    fig10Lbl: 'Fig. 11.',
    fig11Cap: 'Action encoding for mobile manipulation. (a) For targets p₁, p₂, …, the chunk-relative and delta encodings use the last observed position p₀ = p₀ᵒᵇˢ as their initial reference; absolute targets are expressed in the chosen frame. (b) Continuous values and discrete tokens are alternative encodings of an action chunk. Tokenization operates on raw controls, trajectory coefficients, or learned features, and tokens may be grouped across time and action dimensions, by body part, or by level of detail. (c) Latents learned from visual transitions or motion data support pretraining, action decoding, joint latent–action prediction, or latent-conditioned control.',
    fig11Lbl: 'Fig. 12.',
    fig12Cap: 'Task success rates across seven capabilities in simulated mobile manipulation. Filled circles show the task success rates of the five leading entries in each setting. Circle fill colors indicate method families. To reduce overlap, some circles are shifted along contours of equal success rate. Dashed and solid lines connect the best agent-based and non-agent-based results, respectively. The surrounding bars show the highest success rate for each group. Numbers inside the bars indicate each method’s rank among all entries compared within that setting. Where no result is reported for a group, its line is interrupted and its bar is left empty. Select a capability in the panel to see its ranking, evaluation setting, and score sources.',
    fig12Lbl: 'Fig. 13.',
    fig13Cap: 'Timeline of industry-led releases in mobile manipulation. Each entry demonstrates or evaluates how a robot combines mobility with manipulation, and a public paper, technical report, or engineering blog post details the methods or evaluation. We order the 63 entries by public release date and group them into three periods for this survey. The labels Early (2022–2024), Expansion (2025), and Surge (2026) reflect the number of releases in our collection, with 6, 15, and 42 entries, respectively.',
    fig13Lbl: 'Fig. 14.',
    fig14Cap: 'Representative real-world applications of mobile manipulation. Applications are categorized into everyday services (household, retail, and food and beverage), professional operations (logistics, manufacturing, maintenance, healthcare, and construction and field work), and dynamic interaction (sports and public spaces). Each example is marked as a demonstration, a field trial, or an operational deployment.',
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
    // R6 copy (Claude, 2026-12-21)
    actTheme1: "When coordination is essential",
    actTheme2: "Who in the system coordinates",
    actTheme3: "Where coordination is learned from",
    actTheme4: "What a policy sees and outputs",
    actTheme5: "How the benefits are measured",
    actTheme6: "What it brings in practice",
    actShort1: "When",
    actShort2: "How",
    actShort3: "Data",
    actShort4: "Repr.",
    actShort5: "Eval.",
    actShort6: "Impact",
    actQ1: "Q1",
    actQ2: "Q2",
    actQ3: "Q3",
    s1P3: "Advances in mobile manipulation have reshaped both the mechanisms of coordination and where its responsibilities sit. Model-based approaches explicitly account for geometric and physical constraints, while learning-based approaches acquire coordinated behaviors from demonstrations and interaction. More recently, the functional scope of individual components has expanded: robot-use agents increasingly generate actions directly, learned policies incorporate task reasoning, and whole-body controllers take on more of motion generation. The one-to-one mapping from planning, action generation, and real-time control to planner, policy, and controller has loosened, so the same coordination requirement can be met by different allocations of responsibility.",
    qBlockKicker: "The survey’s arc · three questions",
    introBridge: "Existing surveys mostly slice the field by embodiment, planning method, or learning paradigm (see <a href=\"#background-why\">Background</a>), which leaves a basic question open: <em>how should coordination responsibilities be distributed across a robotic system?</em> Answering it means first understanding what coordination a task requires, then how a system meets that requirement, and finally what its approach brings in practice. The three questions below extend the door example from a single task to when coordination is needed, how systems provide it, and what it changes in practice; each card jumps to its part of the page.",
    bgLead: "This section explains what we mean by coordination, traces how the problem has been approached over three decades, and positions this survey relative to existing reviews.",
    bgFoundTitle: "Foundations of Mobile Manipulation",
    bgFoundP1: "Mobility lets a robot choose the conditions under which it manipulates. To retrieve an object from a shelf, several base positions may bring it within reach, but only some leave enough clearance to pull it out after grasping, so where the robot stands depends on what it intends to do there. The same holds for perception: a short move can reveal a previously hidden grasp. How a robot uses this freedom depends on its embodiment. A wheeled robot mainly adjusts its base pose; a legged robot can also raise, lower, or tilt its torso and shift its support contacts; on some quadrupeds, the same leg alternates between supporting the body and handling objects. Hybrid wheeled-legged platforms combine rolling locomotion with articulated legs, pairing efficient base motion with active height and posture adjustment as well as transitions between rolling and stepping. What matters to whole-body coordination is therefore not which parts of the robot move, but how mobility and manipulation influence each other.",
    bgFoundP2: "This also sets the scope of the survey. A robot that drives to a predefined spot and then runs a fixed-base grasping skill completes a mobile manipulation task, yet nothing in the system coordinates where it stops with how it grasps. If the stopping point is chosen for the grasp that follows, coordination has already taken place before contact. If the robot must keep hold of an object while its base or support changes—as when pulling a door open—coordination must continue throughout execution. This survey is concerned with the last two cases.",
    bgWhyTitle: "Related Surveys",
    bgWhyP1: "Mobile manipulation requires more than combining navigation with an arm. Where a robot stops affects what it can reach, while contact, stability, and task forces constrain how its body should move—from opening a door to pushing a heavy cart—so reachability alone cannot capture these dependencies. Existing surveys offer complementary views of the problem (table below). What remains less explicit across them is how coordination responsibilities are distributed among a system’s components as tasks and architectures change: robots with different embodiments may adopt similar coordination mechanisms—the wheeled HoMeR and the quadrupedal UMI-on-Legs both delegate whole-body motion generation to a controller through an end-effector interface—while systems using similar learning approaches may allocate coordination responsibilities differently: Mobile ALOHA jointly predicts base and arm actions, whereas UMI-on-Legs leaves their coordination to a whole-body controller. A survey organized by embodiment or model architecture would group these systems for reasons unrelated to coordination; the PAC framework compares them on that basis instead.",
    scTitle: "How existing surveys organize the field, and what a coordination view adds",
    scTag: "4 lenses + ours",
    scColLens: "Lens",
    scColFocus: "Organizes the field by",
    scColGap: "Seen from coordination",
    scColMain: "Mobile manipulation is the main subject",
    scColSplit: "Compares how coordination is split across agents, policies, and controllers",
    sc4MainQual: "one application among many",
    scYes: "Yes",
    scNo: "No",
    // R17 item 8: three coordination dimensions as mark columns.
    scColWB: "Whole-body coordination",
    scColMM: "Mobility–manipulation",
    scColSys: "Cross-function (PAC)",
    scColWBTip: "Hands, torso, and legs or base moving together",
    scColMMTip: "Choosing where to stand and how to move for the manipulation",
    scColSysTip: "How coordination is divided among Planning, Acting, and Controlling",
    scPartial: "Partial",
    scLegYes: "Primary focus",
    scLegPartial: "Partial",
    scLegNo: "Not central",
    sc1Lens: "Motion planning · wheeled mobile manipulation",
    sc1Focus: "Motion feasibility and decision-making",
    sc1Gap: "Where to stand and how to move, studied for particular platforms",
    sc2Lens: "Legged and humanoid robots",
    sc2Focus: "Physical constraints of each embodiment",
    sc2Gap: "Similar coordination mechanisms can recur across different embodiments (e.g., HoMeR and UMI-on-Legs)",
    sc3Lens: "Knowledge representations",
    sc3Focus: "The knowledge a method represents and uses",
    sc3Gap: "What a system knows, rather than which component coordinates",
    sc4Lens: "Manipulation and foundation models",
    sc4Focus: "How robots acquire skills and generalize to new tasks",
    sc4Gap: "Similar learning approaches may allocate coordination responsibilities differently (e.g., Mobile ALOHA vs. UMI-on-Legs)",
    sc5Lens: "This survey",
    sc5Focus: "Coordination functions: Planning, Acting, and Controlling (PAC)",
    sc5Gap: "How systems meet the same coordination requirement, and how responsibility is split among agents, policies, and controllers",
    bgWhyKicker: "Why now",
    bgWhyP2: "This question has become pressing as traditional module boundaries blur: robot-use agents issue motion commands through tools or code, learned policies help plan tasks, and whole-body controllers handle more of the coordinated motion, so a system’s module types no longer tell us who coordinates the base and the arm. We therefore organize the survey around when mobility–manipulation coordination is needed, how Planning, Acting, and Controlling provide it, and what it implies for data, representations, and evaluation.",
    s2Lead: "Coordination arises when where and when the body moves changes what the hand can do, while the manipulation goal in turn constrains body motion and contact. We analyze this coupling by function rather than by module name: <strong>Planning</strong> selects tasks, skills, and where to act; <strong>Acting</strong> generates coordinated body and hand movements; and <strong>Controlling</strong> regulates them through state and contact feedback. Systems distribute these functions differently, and a single component may perform more than one. Fig. 3 compares how each function handles the coupling, Fig. 4 shows how responsibilities shift among agents, policies, and controllers, and Fig. 5 asks which kind of foundation model should hold them.",
    s2MechLead: "Each function faces a different coordination decision. In Planning, the intended manipulation constrains where the robot moves, while obstacles along the way may require it to manipulate other objects first. In Acting, the robot determines the relative timing and displacement of body and hand during a skill. In Controlling, feedback redistributes motion and effort across the body as its state or contacts change. Even after choosing a base pose that puts a drawer handle within reach, the robot still has to decide when to extend the arm relative to the base; if the base moves less than intended, the arm can extend farther to keep the hand on its path.",
    stacksWhyKicker: "Why the boundaries are moving now",
    stacksWhyBody: "Traditional pipelines gave the planner, the policy, and the controller fixed interfaces, and each interface implied one function. Foundation models have loosened this from three sides at once: multimodal LLMs that call fine-grained tools or write code reach down into motion, vision–language–action models that reason over subtasks reach up into planning, and controllers built on optimization, reinforcement learning, or motion priors generate future body motion that nobody specified upstream. A component therefore spans layers whenever it makes decisions normally attributed to more than one function: anticipating future stepping or synthesizing full-body references from sparse task-space targets counts as Acting, whereas tracking a supplied reference or resolving task-space redundancy instantaneously remains Controlling. <strong>What decides who coordinates the base and the arm is what each interface specifies and what it leaves open. The functional layers do not disappear; responsibilities move between components.</strong>",
    stacksIns1H: "Planning agent ↓ into Acting",
    stacksIns1B: "Finer tools and executable code move coordination out of fixed skills and into explicit reasoning; interface design governs how deeply an agent can control base–arm coupling (PEAR, Fast-RUA, OpenRUA, MobileRUA).",
    stacksIns2H: "Learned policy ↑ into Planning",
    stacksIns2B: "A hierarchy of decisions does not necessarily require a hierarchy of separate models: π0.5 infers subtasks and generates base–arm actions in one model, and π0.6-MEM recalls failures to adapt its strategy, while τ0-VLA keeps a multi-model hierarchy. How much reasoning belongs inside one policy remains open.",
    stacksIns3H: "Whole-body controller ↑ into Acting",
    stacksIns3B: "The less an upstream policy prescribes about body motion, the more coordination decisions shift downstream: UMI-on-Legs anticipates stepping from future hand trajectories, Whole-Body UMI expands hand-only trajectories into full-body references, and SuperSONIC decodes compact intention tokens into whole-body motion.",
    generalInsightKicker: "Three questions for Fig. 5",
    generalInsight: "How does the model <strong>turn a plan into action</strong>? How does it scale with training data? How quickly can it correct a movement?",
    evalArc: "This act answers three questions in turn: how performance is scored (five dimensions), which capabilities are tested (seven), and what the current evidence says.",
    coverTldr: 'Where a robot stands shapes what its hands can do, and what its hands must do often decides where and how its body should move. This survey calls this two-way dependency <strong>whole-body coordination</strong> and asks, across wheeled, legged, and hybrid robots, when it is essential, how it should be achieved, and what benefits it brings. Because the boundaries between planner, policy, and controller have blurred, we treat Planning, Acting, and Controlling as functions that different components can take on, rather than as fixed modules. How coordination is achieved also depends on how it is learned, so we compare the coordination information that different data sources provide and examine how representations shape what a policy must learn and what it can leave to the controller. Reviewing 42 benchmarks and real-world applications, we find that task success alone often hides what coordination contributes, and we identify six open challenges.',
    evalDimsKicker: "Part 1 · How we score",
    evalDimsTitle: "Five evaluation dimensions",
    evalDimsMeta: "42 benchmarks · 11 metric categories",
    evalDimsWhy: "Two robots may place a mug on the same shelf, yet one takes a longer route or knocks over a nearby glass; a success criterion based only on where the mug ends up scores both the same. We therefore sort the metrics of 42 benchmarks into 11 categories across five dimensions. A benchmark counts for a category if it defines or reports at least one matching metric, and the dimensions can overlap.",
    dimCompQ: "Did it finish, and how far did it get?",
    dimCompCats: "Task success · partial progress",
    dimEffQ: "At what cost in time, distance, and compute?",
    dimEffCats: "Time · distance · computation",
    dimSafeQ: "Did it avoid collisions and stay balanced?",
    dimSafeCats: "Collision · stability",
    dimAccQ: "Did it choose the right target and reach it precisely?",
    dimAccCats: "Decision · spatial",
    dimAdaptQ: "Does it hold up on new objects, scenes, and disturbances?",
    dimAdaptCats: "Generalization · robustness",
    evalCapsKicker: "Part 2 · What we test",
    evalCapsTitle: "Seven capabilities",
    evalCapsWhy: "Reported results cannot be compared across all 42 benchmarks, so we organize the analysis around seven capabilities drawn from task requirements that recur across them. For each, we pick one simulated setting whose tasks clearly demand it and where several methods report results on the same tasks.",
    capGroup1: "Multistage tasks across work areas",
    capGroup1Why: "The robot must sequence subgoals, seek out information, and use earlier observations after its viewpoint changes.",
    capGroup2: "Physical interaction",
    capGroup2Why: "Controlling fingertip contacts and object pose takes fine manipulation; positioning the base and adjusting body and limbs to maintain contact and balance takes whole-body coordination.",
    capGroup3: "People and new conditions",
    capGroup3Why: "The robot must adjust the division of labor to a partner’s actions and achieve the same goals when objects, backgrounds, and instruction wording change together.",
    capNoteA: "Subtask order changes physical difficulty: standing the bags in a box first means the robot need not hold each one.",
    capNoteB: "Without the map, all eight models lost success; some still fail after the target is in view.",
    capNoteC: "Explicitly recording object attributes, relations, and progress (HMAP) gave the best mean success.",
    capNoteD: "With the same five-fingered hand, no policy leads on every task.",
    capNoteE: "All policies share the SONIC controller; WB-WAM leads π0.5 by 15.7 points overall, yet on the four kneel-and-lift tasks it succeeded in 7 of 80 trials versus 8 for π0.5.",
    capNoteF: "With a mixed pool of familiar and unseen partners the ranking flips (Learn-Single 98.5% → 50.9%); replacing oracle skills with learned ones cuts Plan-Pop3 from 71.8% to 21.4%.",
    capNoteG: "With only the background varied, OpenWAM-α led GPT-6-Astra (61.5% vs. 50.8%); when object instances and wording also changed, OpenWAM-α dropped 16.9 points against 4.6 for GPT-6-Astra, so its advantage under single changes did not carry over to their combination.",
    capGapStat: "3 / 7",
    capGapHead: "head-to-head settings",
    capGapBody: "Only three settings report both agent-based and non-agent-based systems, and differences in data and control interfaces prevent attributing their gaps to agents alone.",
    evalTakeKicker: "Part 3 · Where things stand",
    evalTakeTitle: "A long way to go",
    evalTake1H: "Success hides how",
    evalTake1B: "40 of 42 benchmarks score task success, but only 7 check collisions and 4 stability, and 29 of those 40 cover neither. A robot that keeps balance and stable contact can score the same as one that finishes after repeated collisions or near falls.",
    evalTake2H: "Far from reliable",
    evalTake2B: "In Fig. 13, the leading success rate is at most 60% in six of the seven settings—24.2% for memory and 31.3% for fine manipulation.",
    evalTake3H: "Gains are hard to attribute",
    evalTake3B: "Agents lead on BEHAVIOR-1K (60.8% vs. 41.2%), RoboCasa-Mem (24.2% vs. 16.2%), and EBench Mix (46.2% vs. 44.6%). Rankings apply only within a setting, and entries differ in task sets, control interfaces, and data sources.",
    evalTake4H: "What would help",
    evalTake4B: "Evaluate base stability and manipulation accuracy throughout execution, together with recovery rates under perturbations of increasing magnitude—a more direct assessment of whole-body coordination.",
    // R6 same-pose copy (Claude)
    samePoseKicker: "Interactive · same gripper pose, different bodies",
    samePoseTitle: "One gripper pose, four whole-body postures",
    samePoseLead: "Put the gripper on the same handle, in exactly the same pose, and the robot still has more than one way to stand. The four whole-body postures below all reach the same grasp: the base stops in a different place, the lift rises to a different height, the waist leans forward by a different amount, and the arm bends differently. <strong>A task-space action only says where the gripper must end up</strong>, so which of the four to use is left to the whole-body controller. <strong>A joint-space action sets every joint angle itself</strong>, so the policy has already picked one of them.",
    samePoseCap: "Same gripper pose, different whole-body postures (illustrative simulation). Four inverse-kinematics solutions of the page’s mobile manipulator reach an identical gripper pose on the same object; readouts are computed from each solution. A task-space target leaves this redundancy to the whole-body controller, whereas joint-space actions specify one configuration directly (this section).",
  },
  zh: {
    pageTitle: '移动操作中的全身协同：何时需要、如何实现、带来什么？',
    act1: '第一幕 · 何时需要', act2: '第二幕 · 如何实现', act3: '第三幕 · 数据', act4: '第四幕 · 表示', act5: '第五幕 · 评测', act6: '第六幕 · 带来什么',
    metaDesc: '围绕规划、动作生成与实时控制（PAC）功能框架，系统梳理移动操作中的全身协同机制、训练数据与表示、评测基准、实际应用及开放挑战。',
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
    coverIndex: '研究综述 · 2026 年 12 月 21 日',
    coverMetaCounts: (papers, benchmarks, datasets) =>
      `研究综述 · 2026 年 12 月 21 日 · ${papers} 篇文献 · ${benchmarks} 个基准 · ${datasets} 个数据集`,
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
    heroCounts: (q, maxQ) => `排队 ${q}/${maxQ}`,
    heroPosterAlt: '移动操作机器人协同底盘、腰部与机械臂从地面拾取物体',
    heroCanvasAria: '移动操作机器人地面拾取三维交互演示。可通过键盘触发“放置物体”按钮开始拾取。',
    heroPosterCaption: '全身协同：底盘、腰部与机械臂协同配合，从地面拾取物体。',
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
    abstractP1: '本文聚焦移动操作中的一个核心问题——全身协同。机身运动决定了双手能够到哪里、能施加多大的力，而物理交互反过来又约束着机身可以在何处、以何种方式移动。例如，便于够到门把手的位置，可能没有留出足够空间把门拉开，机器人要么一开始就站得更偏向一侧，要么在拉门的同时后撤。以往综述大多分别从机器人本体、规划方法或学习范式孤立地考察移动操作，而较少比较不同系统如何实现协同。随着传统模块边界日益模糊——机器人使用智能体通过工具或代码下达运动指令，学习策略参与任务规划，全身控制器承担更多协同运动——这种比较愈发迫切。在梳理轮式、足式与混合构型机器人的研究时，我们因此追问<em>协同职责应在机器人系统中如何分配</em>，并将<strong>规划、动作生成与实时控制（PAC）</strong>这三项功能与承担它们的模块区分开来。系统如何划分这些职责，也决定了策略需要学什么：取决于控制器承担的部分，策略既可能需要联合预测底盘与机械臂运动，也可能只需输出手部目标，交由全身控制器跟踪。我们还考察机器人如何从真实与仿真来源（从人类视频到机器人数据）跨本体地学习协同，并比较不同的观测表示与动作空间如何刻画机身与手部之间、移动与操作之间的耦合。然而，要评估这些选择的收益，仅知道任务是否成功远远不够：任务成功率很少能说明机器人依靠的是良好的初始站位、主动的机身调整还是底层控制，也无法说明它能否从意外扰动中恢复。通过对比现有基准与真实应用，我们探讨全身协同何时真正必要、在实践中带来哪些收益，以及仍使其难以可靠依赖的开放挑战。<strong>我们希望本综述能促使机器人学不同方向的研究者认识到彼此面临的共性协同问题，并探索新的解决思路。</strong>',
    btnCode: 'GitHub',
    plateTitle: '图 1 —— 全文总览',
    plateHint: '点击插图全屏缩放查看',
    modePoor: '1 · 站位不当',
    modePlanned: '2 · 接触前规划站位',
    modeWider: '3 · 拉门中协同后撤',
    doorModesHead: '每种站位最多能把门拉开的角度',
    doorAutoCycle: '↻ 依次演示 1→2→3',
    doorPanelTitle: '站位可达包络',
    doorScrubLabel: '门板开角',
    doorScrubAria: '门板开启角度',
    doorTicksAria: '包络角度刻度',
    doorModesAria: '协同模式切换',
    doorSvgAria: '开门任务全身协同交互演示',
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
    covStripFocus: (metricLbl, m, n) => `${m} / ${n} 个基准报告“${metricLbl}”`,
    covStripShowAll: '显示全部',
    covStripBackOverview: '← 返回总览',
    s1Title: '引言',
    backgroundTitle: '研究背景',
    s1P1: '移动操作将移动能力与物理交互相结合，使机器人突破固定工作空间的限制，能在空间分散的环境中作业。以开门为例（见图 1 左，可在下方交互体验）：铰链门打开时，门把手沿圆弧运动，机器人可通过移动与操作的不同组合沿此轨迹跟随。若站位不当，机器人即便握住把手，也很快会触及机械臂的工作空间极限；站位得当，则无需移动底盘即可将门拉开一段；而要进一步拉开门扇，就必须在维持抓握的同时后撤机身，并随门体转动调整手臂姿态。',
    s1P2: '这一例子揭示了移动操作中的一项根本依赖：机器人该停在何处，取决于接下来要执行什么操作；它该如何移动，则取决于需要维持怎样的交互。即便导航与操作分步执行，二者也可能需要联合规划。本文以<strong>全身协同</strong>概括移动操作机器人化解这些空间、时间与物理依赖的方式——涵盖面向后续操作的站位选择，以及物理交互过程中的持续协同。',
    q1Head: '问题一 · 何时需要全身协同？',
    q1Body: '在哪些情形下，预期操作在规划阶段就已需要协同？又在哪些情形下，由于交互过程中约束不断变化，协同必须延伸至动作生成与实时控制？',
    q2Head: '问题二 · 如何实现全身协同？',
    q2Body: '协同职责如何在规划、动作生成与实时控制之间分配？数据与表示又如何影响策略需要学习的内容？',
    q3Head: '问题三 · 全身协同能为真实机器人系统带来哪些收益？',
    qGo1: '开门演示 · 图 1 左',
    qKicker: '核心三问 · 综述脉络',
    qHint: '点击跳转至对应章节',
    qTag1: '问题一',
    qTag2: '问题二',
    qTag3: '问题三',
    qGo2: '第 3–5 节',
    qGo3: '第 6–8 节',
    q3Body: '若仅凭任务成功率无法剥离协同的独立贡献，评测又该如何揭示抗扰恢复、持续作业等收益？',
    s2Title: '移动与操作的协同机制',
    s2TimelineTitle: "移动操作的演进",
    s2TimelineLead: '移动操作研究始终围绕三个持久的物理问题展开——冗余、落位与接触。早期工作把移动底盘视为冗余机械臂的额外自由度，通过移动平台让手臂保持在高可操作度区域，并在统一框架内控制底盘与手臂。然而，再好的运动控制也弥补不了糟糕的站位：后续工作学习按抓取成功率加权的底盘位置分布，并把底盘落位与清障纳入任务与运动规划。一旦物体会移动或产生反作用，仅靠几何也不够：全身预测控制与反应式架构在铰接物体交互和移动抓取中持续调整底盘与手臂运动，足式与人形控制器则在调节接触力的同时兼顾姿态与平衡，例如推动重车。学习方法与基础模型随后拓展了这些行为的习得与指定方式——从 Deep Whole-Body Control 的统一强化学习策略、Mobile ALOHA 的全身遥操作，到把腿部运动交给全身控制器的 UMI-on-Legs；基础模型与机器人使用智能体则让人们可以只给机器人一个目标，而不必编写脚本。可是，知道要开哪个抽屉，并不能说明该站在哪里、拉开时又该如何移动。图 2 将 1994 至 2026 年的代表性进展映射到规划、动作生成与实时控制三条主干上：底盘落位与任务和运动规划主要归入规划；视觉运动、视觉–语言–动作与世界–动作策略归入动作生成；全身控制器归入实时控制，横跨多项功能的方法比例日益增加。随着任务从沿既定路径移动末端执行器，发展为在陌生家庭中完成自然语言目标，冗余、落位与接触这些早期问题已进入远不受控的场景。',
    s2Mechanisms: '各功能层的协同机制',
    s2StacksTitle: '单模块可跨越多个功能层',
    s2StacksLead: '移动操作需要规划、动作生成与实时控制，但这些功能不必与独立模块一一对应。究竟由哪个模块协调底盘与手臂，取决于各上游接口界定了什么、又留出了哪些决策空间：规划智能体可直接下达运动指令，学习策略能够修正子任务，全身控制器也可仅凭手部目标合成未来的身体运动。',
    bexpTabsAria: '模块跨层边界扩展',
    bexpSvgTitle: '移动操作中的跨层功能扩展',
    bexpSvgDesc: '虚线标示传统层级边界，实线箭头标示跨层角色：规划智能体可借助工具或代码预测运动；学习策略可借助思维链、记忆或搜索完成推理、规划与修正；全身控制器则可借助优化、强化学习策略或运动先验预测运动。',
    bexpHitAgentAria: '聚焦规划智能体的跨层扩展',
    bexpHitPolicyAria: '聚焦学习策略的跨层扩展',
    bexpHitCtrlAria: '聚焦全身控制器的跨层扩展',
    bexpAgentHead: '规划智能体',
    bexpAgentRole: '规划',
    bexpAgentTask1: '推理、规划与修正',
    bexpAgentTask2: '并规划子任务序列',
    bexpPolicyHead: '学习策略',
    bexpPolicyRole: '动作生成',
    bexpPolicyTask: '预测运动',
    bexpCtrlHead: '全身控制器',
    bexpCtrlRole: '实时控制',
    bexpCtrlTask1: '跟踪运动目标',
    bexpCtrlTask2: '维持全身平衡',
    bexpExpAgent1: '预测运动',
    bexpExpAgent2: '借助工具或代码',
    bexpExpPolicy1: '推理、规划与修正',
    bexpExpPolicy2: '借助思维链、记忆或搜索',
    bexpExpCtrl1: '预测运动',
    bexpExpCtrl2: '借助优化、强化学习或运动先验',
    generalTitle: '通用智能体，还是机器人专用模型？',
    generalLead: "机器人拉开一扇门时，底盘要配合手臂的拉动向后退。这两个动作该由通用模型调用工具来协调，还是由专用模型直接学习和预测？二者并非截然对立：经过机器人数据训练的模型仍可输出结构化文本指令，通用模型也可把学习得到的策略当作工具调用。",
    ledgerLead: "图 5 从控制方式、数据与规模化、实时响应三个维度对比两条路线。",
    ledgerGen: "A · 图 5 左侧",
    ledgerSpec: "B · 图 5 右侧",
    toolHead: "调用工具的通用模型",
    toolBody: "前沿大语言模型能跨任务推理，并调用工具将计划转化为机器人指令。与机器人数据相比，大语言模型的规模化规律更明确，因此通用模型有望为机器人控制奠定基础。流式推理与模型后训练正在缩短智能体的响应延迟，部分机器人智能体已能在一秒内生成机器人指令。",
    policyHead: "原生输出动作的专用模型",
    policyBody: "将动作作为视觉语言模型的原生模态，可以把开放世界推理与直接控制结合起来。基础模型在三维场景建模与自动构建仿真方面不断增强，可扩展的仿真经验有望为原生动作模型提供更多训练数据。底盘与手臂的耦合调整（例如随接触变化协调腕部角度、拉力与底盘速度）需要快速的感觉运动反射，动作策略可以直接学会。",
    generalNote: "哪条路线更适合需要实时响应的灵巧移动操作，仍是一个开放问题。",
    dataTitle: '数据采集与处理',
    dataLead: '要学习移动与操作的协同，数据不仅需记录任务是否成功，更要揭示机身与手部运动如何共同促成这一结果。机器人既可移动底盘、也可伸展手臂，或二者配合来触及同一物体；端托盘转弯时，即便托盘轨迹相近，杯子仍可能发生滑动。因此，单靠一条轨迹可能既看不出运动在全身各部位的分配方式，也反映不出负载的状态变化。此外，系统在策略与控制器之间如何划分职责（第二幕），也决定了哪些决策需要监督信号。数据采集必须明确运动由谁产生，以及机身、手部、接触和物体的哪些信号来自直接测量而非推断；数据处理则需在时空上对齐这些信号，同时保留其间的物理依赖及与任务成败的关联。第 01 部分对比四类监督来源——机器人遥操作、传感器化人类示教、人类视频与仿真（图 6）；第 02 部分以一条数据记录为线索，依次呈现筛选、对齐、重建、适配、过滤、标注与治理全流程（图 9）。',
    tabSources: '数据来源',
    tabPipeline: "数据处理",
    sourcesBody: '监督信号来自四类数据源，单一方法也可将多类来源组合使用。机器人遥操作能够直接关联目标机器人的运动及其物理后果，但受限于操作员耗时与硬件成本；传感器化人类示教无需真机在场，即可记录人体或工具运动（有时也涵盖接触信息）；人类视频能以较低成本覆盖多样任务，却缺少力觉信息；仿真则允许示教数量与场景多样性彼此独立地调节。借鉴具身操作的数据金字塔，图 6 从五个维度对这四类来源展开对比。',
    processBody: '原始录制数据在用于监督机器人学习之前，处理过程必须保留移动与操作之间的空间、时间与物理依赖，并将协同行为与任务结果关联起来。图 9 以一次失败抓取及随后的恢复过程为例，展示整条处理流程：机器人靠近杯子，初次尝试未能抓到，调整底盘位置后再次伸手。',
    datasetsTitle: "附录 A · 补充数据集目录",
    applicationsTitle: "附录 D · 补充应用目录",
    tableB1: "表 D.1",
    applicationsCaption: "不同应用领域的代表性移动操作演示。",
    noApplications: "没有符合条件的记录，请切换应用领域或部署状态。",
    datasetCount: count => `${count} 条记录`,
    datasetSources: {
      'Human Videos': { label: '人类视频', hint: '人与物体的交互' },
      'Sensorized Demonstrations': { label: '传感器示教', hint: '手持传感器 · 夹爪与身体位姿' },
      'Robot Teleoperation': { label: '机器人遥操作', hint: '关节状态 · 底盘指令' },
      'Simulation Data': { label: '仿真数据', hint: '仿真状态 · 专家轨迹' },
    },
    datasetsNote: '表 A.1–A.4 按监督来源将 148 条记录分组；同一方法可出现在多个组中，虚拟场景中的遥操作归入仿真。数据规模保留原始单位，可能包含固定基座任务。选择来源可展开记录，点击数据集名称可查看文献与 BibTeX。✓ 提供 · ✗ 缺失 · — 未报告 · † 分项合计 · ∼ 约数 · * 部分覆盖 · ˢ 因平台或数据格式而异 · ᵇ 范围更广的总量 · ᵐ 含镜像副本 · ᵛ 多个同步视角的视频时长之和。',
    s3Title: '观测与动作表示',
    s3Lead: '移动操作机器人接近工作台时，孔位刚进入可达范围，就可能被夹爪遮挡。头部相机覆盖接近阶段，腕部相机与力觉感知解析接触细节，可达性掩码提示何时需重新站位，记忆则帮助机器人回想先前的观测与已尝试过的动作。',
    tabRepr: "动作参数化",
    tabFrames: '参考系',
    tabEncoding: '动作编码',
    actionBody: '动作参数化决定策略向各个身体部位下达什么指令，以及如何将协同交由控制器完成。就单个部位而言，策略可指定关节运动或任务空间目标：要把销钉抬到孔的高度，既可设定升降高度与手臂关节角，也可只给出夹爪位姿。就整台机器人而言，策略可直接控制各部位，可提供运动目标、由全身控制器负责协调，也可调用同时协调二者的技能与程序。',
    frameBody: '轨迹所刻画的运动，取决于参考系的选择，以及参考系在执行过程中是否移动。合适的参考系能滤去与任务无关的伴随运动，让任务中重要的位置关系更清楚。世界系把不同起点关联到同一目标；底盘系显示手臂如何补偿底盘姿态变化；TCP 系去掉倒水时双手的共同运动；铰链系让柜体移位前后的把手轨迹重合；相机系则为人手和机器人的伸手动作提供共同的视觉参照。',
    frameExamples: '桌上的杯子在世界系中的位置不变。底盘移动后，杯子相对机器人的位置会变。坐标系跟着底盘移动，可以看清手相对机器人怎么动；把坐标系固定在动作开始时的底盘位置，也能看到底盘带着手移动了多少。倒水时，以拿杯子的手为参照，更容易描述另一只手如何把壶嘴移向杯子。柜门挪了位置，抓手在房间里的路线会变，但以铰链为参照，开门弧线仍然相同。人和机器人从把手两侧伸手时，可以根据各自初始画面里的把手位置来描述动作。任务中需要保持的关系不同，适用的参考系也不同。',
    encodingBody: "知道了该下达什么指令、用哪个参考系，还要决定这些数字怎么写。策略通常一次预测未来一小段目标（动作块），每个目标可以直接给出（绝对值），也可以写成相对最后一次实测状态的偏移（块内相对），或写成相对上一步的变化量（增量）。<strong>这个选择决定了误差如何传播。</strong>用增量时，各步变化会层层累加，前面一步预测错了，后面的目标都会跟着偏；用块内相对时，起始状态一旦测不准，整个动作块都会整体偏移。UMI 与 Feng 等人都发现，以共同的起始状态为参照更有优势。至于数值本身，可以保持连续，也可以量化成离散词元，还可以换成从视频或运动数据中学到的<strong>潜在动作</strong>，这样即使没有记录机器人指令，模型也能学习运动。",
    s4Title: "基准与评测",
    tabEvalDiag: '评测维度',
    tabEvalAtlas: '基准概览',
    tabEvalPerf: '性能分析',
    applicationsSectionTitle: '实际应用',
    s4LeadHtml: '两台机器人都能端着托盘走到餐桌旁，或推开门并穿过门洞：一台途中频频停顿、转弯时让杯子滑落，甚至擦碰门框，另一台则同步调节底盘与手臂以保持负载平稳。单一的二值“任务成功率”给这两种执行打出相同分数，掩盖了协同机制（第二幕）、数据（第三幕）与表示（第四幕）在真实物理执行中的实际贡献。因此，评测移动操作不能只看任务最终是否完成，更需考察其在不同基准、本体与能力上的执行过程。第 01 部分通过五个双轨案例对照二值成功率与五个诊断维度；第 02 部分梳理 42 个基准的构成与指标覆盖（表 1）；第 03 部分围绕七项核心能力剖析现有方法的性能表现（图 13）。',
    s6DiagBody: '五个评测维度补齐了二值成功率所遗漏的过程信息：完成度同时记录最终成败与阶段进度；效率衡量耗时、移动距离与计算开销；安全性监测碰撞与全身稳定；准确性区分目标决策误差与空间位姿误差；适应性则考察跨场景泛化与抗扰恢复能力。下方五个双轨案例在二值成功率视角与五维诊断视角下，对照呈现基线与协同执行之间的差异。',
    hS6Metrics: '42 个基准的指标覆盖图谱',
    s6AtlasLead: "怎么判断一台移动操作机器人的全身协同到底好不好？我们梳理了 42 个基准，涵盖仿真与实机，以及轮式、双足、四足与多本体混合平台，它们都要求机器人既要移动、又要与环境发生物理交互；再把各自的评测指标归入五个维度、共 11 类。结果有两点很明显：一是新基准增长很快，2026 年迎来爆发；二是<strong>评测覆盖仍明显失衡</strong>。几乎所有基准都在问任务成没成功（42 个中有 40 个），23 个记录了阶段进度，却很少关心机器人是怎么完成的：评估碰撞的只有 7 个，评估稳定性的只有 4 个。在衡量成功率的 40 个基准里，<strong>多达 29 个两项安全指标都没有</strong>。如果只看抽屉最终拉开的距离，机器人哪怕让抽屉撞上了自己的底盘，也依然算作成功。",
    hS6Perf: '七维能力对比雷达',
    performanceBodyHtml: '由于 42 个基准在任务集合、本体构型与控制接口上差异显著，各项成绩无法直接跨基准横向排名。为此，图 13 围绕七项反复出现的核心能力组织分析，在每项能力的代表性仿真设置中对比前五名系统，并结合阶段拆解与对照消融定位瓶颈。七项能力中有六项的最高成功率不超过 60.8%（记忆为 24.2%、精细操作为 31.3%），唯一更高的 Habitat 3.0（71.8%）依赖理想底层技能，一旦替换为学习技能即降至 21.4%，表明底层物理执行与全身协同仍是当前的主要制约。',
    s6PaperFig13: '原论文图 13',
    s4Lead: '两台机器人都能开门并穿过门洞：一台先原地站定推开门再行通过，另一台则边迈步边扶门前行。两种策略都能完成任务，因此我们进一步考察移动操作机器人在何种环境下评测、依据何种指标评分，以及哪些证据将协同与性能提升联系起来。',
    benchOverviewTitle: '基准概览',
    benchOverviewP1: '本文收录的基准至少包含一项同时涉及移动与物理交互的任务，交互对象可以是物体，也可以是环境。这一范围既包括先导航、后操作的顺序任务，也包括二者在接触过程中相互耦合的任务。一个基准套件还可能包含固定底座的操作任务或纯运动任务，因此仅看套件规模，很难看出其中有多少任务需要协同运动。',
    benchOverviewP2: '在仿真中，ManipulaTHOR、TDW Transport Challenge 和 Habitat 2.0 的 Home Assistant Benchmark 把导航与抓取、搬运、放置串联成任务。BEHAVIOR-1K（50 个场景中的 1,000 项日常活动）与 HomeRobot OVMM 考察长时程执行；M³Bench 与 ManiSkill-HAB 关注运动可行性与接触；RoboCasa365、MobileManiBench 与 EBench 通过改变任务、物体或场景来测试泛化。本体也会改变求解约束：RoboColiseum 设有全身赛道，SIMPLE 与 HumanoidDojo 在同一次执行中同时考察平衡与物体交互；在 QLM-Bench 中，四足机器人用一条前腿操作，而这条腿同时也承担支撑。',
    benchOverviewP3: '真实环境评测还要面对传感器噪声、不确定的物体接触和执行延迟。HomeRobot OVMM、ManipArena、CurrentDojo 与 HumanoidDojo-Real 都在实体机器人上运行任务，但评测协议与成功的计量单位各不相同：有的在目标层面计分并计入重试，有的把技能执行与端到端回合分开评测。因此，有意义的比较需要明确报告机器人本体、动作接口、初始条件、成功标准、重试与重置流程，以及人工干预情况。',
    performanceTitle: "基准性能分析",
    performanceBody: '针对长程规划、主动感知、记忆、全身协同、精细操作、泛化与人机交互七项能力，本文各选取一项仿真评测设置以对比任务成功率。其中，仅有三项设置同时报告了基于智能体与非智能体系统的成绩：智能体方法在 BEHAVIOR-1K 2026（48.2% vs. 41.2%）与 RoboCasa-Mem（24.2% vs. 16.2%）上领先，但在 EBench 改述指令测试中落后（44.6% vs. 60.0%）。由于各方法的数据与控制接口存在差异，这些性能差距不能仅归因于智能体本身。',
    coverageTitle: "评测指标",
    coverageBody: '两台机器人可能都将杯子放上了同一层货架，但其中一台绕了远路，或碰倒了旁边的玻璃杯。在 42 个基准中，40 个涵盖任务成功率、23 个涵盖阶段性进度，而评估碰撞与稳定性的分别仅有 7 个和 4 个。选择指标类别可查看具体指标，也可按本体类型筛选以对比覆盖情况。',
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
    benchNote: '表 1 涵盖五个维度、共 11 类指标。只要基准定义或报告了某项指标，即标记为覆盖；在总览视图下，某维度只要涵盖其中至少一项指标，即标记为覆盖。S = 仿真 · R = 实机试验 · S+R = 二者兼有 · ᶠ = 任务或场景族 · — = 数量未报告。',
    industryTitle: '代表性应用',
    industryBody: '产业界正快速进入移动操作领域，我们收集到的发布大多出现在 2026 年。一项应用需要怎样的全身协同，取决于移动身体在作业中起什么作用：有时机器人只需在各作业地点之间移动；更常见的是，它还必须选择站位，让双手能够完成任务；当双手需要持续接触物体或人，或必须迎击运动中的球时，身体也必须随之持续移动。我们将十个应用领域归入日常服务、专业作业与动态交互三类，重点考察能够从各项任务与观察到的行为中推断出的协同需求。<a href="#applications">附录 D</a> 收录了 41 个代表性系统（23 项受控演示、10 项现场试验、8 项实际部署）。',
    thDomain: '应用场景',
    thSystem: '机器人 / 系统',
    thDemoTask: '演示任务',
    thReadiness: '部署状态',
    industryEvidenceNote: '公开报告的部署状态分为三类：受控环境中的演示（演示）、真实作业环境中的试验或试运行（现场试验），以及在作业场景中常态化运行的系统（已部署）。这一标注反映的是公开报告的运行情境，并非对自主程度或协同能力的标准化评估。',
    applicationRequirementsTitle: '新兴应用需求',
    requirementWorkflowTitle: '跨任务阶段的协同',
    requirementWorkflowBody: '在前文回顾的若干部署中，作业流程规定了交接点，例如拖车卸货中的传送带，机器人可以围绕这一已知终点规划接近方式与手臂运动。当机器人承担一项作业的多个连续阶段时，还必须决定如何结束每个阶段，以便顺利开始下一阶段：孤立地规划各阶段，即便单次操作成功，也可能让机器人没有足够空间转身或伸展手臂。因此，在选择站位、抓取或放置方式时，规划必须考虑手臂之后需要触及的位置，以及身体移动所需的空间。',
    requirementContactTitle: '物理交互中的调整',
    requirementContactBody: '在前文的表面处理与床旁护理示例中，机器人可能需要在接触过程中改变姿态。为扩展手臂可达范围而移动身体，也可能改变手部或工具施加的力，因此机器人必须协调身体与手臂的运动，在保持稳定的同时调节这一作用力。动作生成可以联合指定这些运动，也可以通过跟踪手部目标的全身控制器，将部分协同交由实时控制处理；当负载或接触偏离预期时，系统必须判断是依靠反馈维持交互，还是需要新的运动参考或接近方式。',
    requirementOperationTitle: '持续作业中的恢复',
    requirementOperationBody: '当中断改变了任务状态时，重复上一个动作可能不再奏效：搬运途中掉落的物体可能滚出可达范围，机器人必须先找到一个能再次抓取它的位置。在任务层面，规划必须判断从新状态出发哪些步骤仍然可行，以及何时请求协助。在整个班次里，即便每项任务最终成功，重新站位、再次抓取与等待协助的开销仍会不断累积。在所梳理的 42 个基准中，40 个衡量任务成功、16 个衡量时间效率、10 个评估鲁棒性；要评测持续作业，还需要考察作业中断的频率、恢复所需时长以及人工介入的频率。',
    s5Title: "开放挑战与未来方向",
    s5Lead: '两台机器人沿同一条工具轨迹运动，跟踪误差可能同样微小；但工件一旦发生偏移，一台仍能修正，另一台却已触及手臂极限，只能断开接触并重新站位。在持续作业中，协同的价值往往体现在一次动作成功后，机器人接下来还能做什么。',
    conclusionTitle: '结论',
    conclusionBody: '移动操作能否实现有效协同，不仅取决于是否联合建模移动与操作，更取决于系统如何在任务推理与规划、动作生成与实时控制之间处理二者的相互依赖。不同系统依据任务需求、机器人本体与可用控制接口分配协同职责；而这些选择又与刻画时空依赖的表示方式，以及支撑协同行为学习的数据紧密相连。要将单项能力转化为可靠、可持续的自主运行，需要实现跨功能层的有效协同、跨数据源与跨本体的高效迁移、长时程交互中始终一致的时空表示，并建立能够在总体任务成功率之外揭示协同贡献的评测方法。',
    citationDraftNote: '以下为草稿引用，正式发表标识待补。',
    citeContact: '联系方式',
    benchTableLbl: '表 1',
    benchTableCap: '代表性移动操作基准的评测指标覆盖情况。基准按机器人平台分组；对每个基准，汇总其评测设置、任务与场景数量，以及在五个维度、共 11 类指标上的覆盖情况。最后一行给出覆盖各类指标的基准数量。',
    coverAuthorsLabel: '作者与单位',
    coverAff1: '武汉大学', coverAff2: '复旦大学', coverAff3: '香港大学',
    coverAff4: '威斯康星大学麦迪逊分校', coverAff5: '新加坡国立大学',
    coverAff6: '同济大学', coverAff7: '清华大学',
    coverEqual: '同等贡献', coverLead: '通讯作者、项目负责人。',
    fig1Lbl: '图 1',
    fig1Cap: "协同视角下的移动操作。<strong>左——何时需要？</strong>以开门为例，站位不当会导致超出臂展，预先规划站位可完成短程拉门，协同调整机身位置则能把门拉得更开。<strong>中——如何实现？</strong>第 3 节将协同划分为<em>规划</em>、<em>动作生成</em>与<em>实时控制</em>（PAC），突出不断演变的功能边界，并对比通用智能体与机器人专用模型两种视角；第 4、5 节考察跨本体的数据来源、处理流程与表示方式。<strong>右——带来什么收益？</strong>第 6 节汇总基于智能体与非智能体方法在七项能力上的性能，其中仅三项有成对结果，无可用结果处省略相应连线（完整结果见图 13）。这些比较反映的是特定评测设置下的性能，而非协同带来的独立增益。",
    fig2Cap: '移动操作协同的时间演进。图中收录在仿真或实体机器人上处理移动操作的代表性方法，以及支撑此类任务的通用全身控制器。三条主干代表互补的 PAC 功能。规划（P）通过任务分解、技能选择与底盘落位，决定“做什么”以及“在何处操作”；动作生成（A）将任务目标与观测转化为运动目标、轨迹或动作序列；实时控制（C）利用实时反馈跟踪运动或力参考，在全身范围内重新分配运动与出力，维持平衡并调节接触力。仅当某方法在训练或执行中显式耦合多项功能时，才将其归入多项功能：带底色的双功能节点（P+A、A+C）同时连向两条对应主干，圆点标记的节点（P+C、P+A+C）则挂接于其主要贡献所在的主干（见左上角图例）。时间自左向右推进；每个分支覆盖所标示的时段，分支内方法由主干向末梢按时间排序。',
    fig2Lbl: '图 2',
    timelineOverlayAria: 'PAC 演进时间线上的交互论文节点',
    timelineHint: '悬停任意论文可预览，点击查看详情与 BibTeX，按住 ⌘/Ctrl 点击直达原文。',
    industryTimelineHint: "悬停预览，点击发布条目查看详情，按住 ⌘/Ctrl 点击直达原文。",
    industrySwipeHint: "左右滑动浏览时间线，轻点条目查看详情。",
    tlClickHintMac: "点击查看详情与 BibTeX · ⌘+点击直达原文 ↗",
    tlClickHintWin: "点击查看详情与 BibTeX · Ctrl+点击直达原文 ↗",
    tlZoom: '全屏缩放查看原图',
    fig3Cap: '移动操作中的协同机制。每行展示在单一功能内移动与操作如何协调，并对比代表性方法的典型架构；三项功能间的虚线箭头表示可能的信息流。（a）规划层（上）：显式规划器通过搜索或优化选择下一个子任务；基于智能体的方法则借助大语言模型（LLM）选择下一个子任务或生成可执行程序。（b）动作生成层示例（中）：视觉运动策略将观测映射为动作块；视觉–语言–动作模型（VLA）以视觉与语言为条件驱动动作专家；世界–动作模型（WAM）将动作生成与未来帧预测相结合；LLM 也可直接依据观测与指令生成动作块。（c）实时控制层（下）：基于模型、学习式与混合式全身控制（WBC）方法均依据机器人状态与任务参考生成全身指令，其中混合式示例结合了基于模型的分配与学习式移动控制。',
    fig3Lbl: '图 3',
    fig4Cap: '移动操作中的跨层功能扩展。虚线标示传统层级边界。一个模块可以同时承担相邻两层的任务。规划智能体（↓）可借助工具或代码预测运动；学习策略（↑）可借助思维链（CoT）、记忆或搜索完成推理、规划与修正；全身控制器（↑）则可借助优化、强化学习（RL）策略或运动先验预测运动。',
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
    fig5Cap: '调用工具的通用模型 vs. 原生输出动作的专用模型。通用模型借助工具或程序协调运动（左）；机器人专用模型则在学习语言的同时习得原生动作预测能力（右）。两种设计均支持跨层能力：专用模型可跨任务推理，通用模型也可直接预测运动。',
    fig5Lbl: '图 5',
    fig6Cap: '移动操作的数据来源与权衡。左：数据金字塔，层级越宽，代表可采集或生成数据的潜在规模越大。中：采集示例，每行将代表性采集方式与附录 A 中对应的数据集表格一一关联。右：定性对比，雷达图从五个维度比较四类数据来源——可扩展性（扩大数据采集的难易程度）、多样性（任务与环境的覆盖范围）、可复用性（运动监督信号跨本体迁移）、机器人对齐度（与目标机器人观测与动作的兼容程度）以及物理保真度（所记录或生成的物理交互的真实程度）。评级反映典型采集条件。评级相同的标记点略作错位，以便辨识。',
    fig6Lbl: '图 6',
    fig7Cap: '“端托盘转身”人类示教的传感测量。可穿戴相机捕捉场景与手物交互；凡仅利用其视频内容的录制数据，均归类为人类视频。手持夹爪在双手移动托盘时记录工具位姿与夹爪状态；手部接口测量手指运动、触觉或表面肌电信号；全身感知则将手部运动与转身过程中的姿态、步态及支撑变化关联起来。借助标记点推断的足部接触与直接测得的接触力，所提供的监督信号各不相同。',
    durLead: '图 6 比较了四类数据来源所能提供的信息及其各自权衡。图 7 在此基础上补充了其中 82 个已报告时长的数据集，以便比较各类数据的规模。',
    simFilmTag: '附录表 A.4 动态放映 · 45 个仿真数据集 · 166 帧真实画面',
    simIntroTitle: "为什么大模型时代更需要仿真？",
    simIntro1: "数据金字塔最宽的一层是仿真。它能生成<strong>多样的场景数据</strong>。比如，让机器人去厨房取一只杯子，换一套橱柜布局，机器人就得重新选择路线和停靠位置。把杯子藏到水壶后面，它还得换个角度才能看见。即使任务指令一字不变，机器人要解决的问题也会随场景而变。",
    simIntro2: "用真机遥操采集数据时，在同一套布局里反复示范，得到的往往是相似的行进和抓取轨迹。每换一套布局，都要重新布置现场、操控机器人采集数据。高昂的采集成本限制了<strong>场景和动作的多样性</strong>。而仿真可以批量生成不同的布局、光照、动态交互物等等，让机器人在不同场景下尝试多种动作轨迹。如果仿真足够逼真，覆盖的变化也足够广，那么对这项任务而言，<strong>真实部署中遇到的场景甚至可以是仿真场景的一个子集</strong>。",
    simIntro3: "大模型能从海量视频中学习物体的用途和人的操作方式。可一旦由模型自己控制机器人，它的每个动作都会改变下一步看到的场景。底盘多走了几厘米，相机的视角、手臂能触及的范围就都变了。任务越长，机器人越有可能遇到示范里没出现过的局面。要学会应对这些变化，模型需要<strong>从自己的行动中获得反馈</strong>。",
    simIntro4: "同一段视频看多少遍，里面的动作和结果都不会变。在仿真里，机器人可以从同一刻出发，<strong>并行尝试不同的动作</strong>。研究者还能直接读出物体的位置、姿态和接触状态。杯子从夹爪间滑落，就可以回到滑落前的一瞬，<strong>反复练习如何补救</strong>。练出的策略还要<strong>回到真机上验证</strong>。如果实物总比仿真里更早滑落，就要检查对摩擦和接触的估计，再用实测数据校准仿真。",
    simIntro5: "下面的胶片汇集了 45 个移动操作仿真数据集。看这些画面时，不妨留意<strong>场景和动作各自的来历</strong>。眼前的房间可能由人搭建、由模型生成，也可能从真实住宅重建而来。机器人的一举一动则可能来自人的遥操作、真实示范的迁移，或是它在仿真中的反复试错。",
    simBenefit1: "生成多样场景",
    simExample1: "批量改变房间布局、物体种类、光照和遮挡，让机器人在陌生环境中练习。",
    simBenefit2: "低成本并行试错",
    simExample2: "同时尝试不同路线和抓法，减少真机复位的时间和设备受损的风险。",
    simBenefit3: "自动获取标注",
    simExample3: "物理仿真器可同步记录物体位姿、关节状态和接触点，省去逐帧标注。",
    simBenefit4: "控制变量，定位原因",
    simExample4: "保持抓取动作不变，单独调整杯子的重量或摩擦系数，找出滑落的原因。",
    simBenefit5: "重现失误，练习补救",
    simExample5: "从杯子开始滑动的那一刻反复重试，练习调整握力或重新抓取。",
    simBenefit6: "重复评测，验证改进",
    simExample6: "用同一批场景比较新旧策略，检查新能力是否以牺牲原有表现为代价。",
    simSummary: "仿真的六项优势",
    simFilmLbl: "胶片 · 仿真数据集",
    simFilmCap: "论文附录 A 中的表 A.4（仿真数据集目录）收录了 45 个仿真数据集，这里逐一放映，画面均取自各自的官方项目页、论文或视频。悬停或轻点任意一帧即可暂停，查看各项字段。",
    sensorDemoLead: '仿真器可以直接记录机器人与物体的运动状态，而人类示教所能提供的信息则取决于传感器的配置。图 8 以端托盘转身为例，展示了不同传感设备如何记录手部动作、全身运动及接触信息。',
    figDurLbl: '图 7',
    figDurCap: '移动操作数据集的时长。图中纳入表 A.1–A.4（附录 A 的四张数据集目录，依次为机器人遥操作、传感器化人类示教、人类视频与仿真数据，见<a href="#datasets">附录 A</a>）中报告了时长的条目，颜色区分数据来源，每个外圈扇区对应一个数据集条目，深色填充以对数刻度表示时长。',
    figDurAlt: '移动操作数据集时长旭日图：汇总表 A.1–A.4 中 82 个报告了时长的条目，每类数据来源一个扇区，深色填充以对数刻度表示时长。',
    fig7Lbl: '图 8',
    fig8Cap: '异构移动操作数据集的端到端处理与治理流程。（1）筛选：核查图像、字段、单位与坐标系。（2）对齐：同步各数据流，同时保留响应延迟。（3）重建：从关节状态、配准传感器或图像中恢复运动。（4）适配：重定向动作并调整视角。（5）过滤：跨信号检测异常与停顿。（6）标注：将并发运动与事件及结果关联；图示中杯子起初位于可达范围之外。仅用于语义的视频跳过（2）–（5）。（7）治理：校验动作与状态转移，保留可用观测，并标记待修复或需隔离的数据。',
    fig8Lbl: '图 9',
    fig9Cap: '移动操作的动作参数化。（a）按身体部位划分的关节空间（蓝色）与任务空间（绿色）动作原语；其中 DoF 表示物理自由度，D 表示每步编码的标量数。（b）身体部位直接控制向各子系统下达指令，而运动目标接口则将协同交由全身控制器完成；示例涵盖末端执行器目标、选定的全身目标及人体骨架。',
    fig9Lbl: '图 10',
    fig10Cap: '移动操作中的参考系。每行依次展示参考系（左）、任务特征（中）及该参考系所揭示的信息（右）。（a）世界系：固定世界系将杯子的不同起始位置关联至同一目标。（b）底盘系：将各底盘位姿对齐，可单独呈现托盘相对底盘的转动；底盘上坡俯仰 θ 时，双臂以 −θ 的相对转角进行补偿，使托盘在世界系中保持水平。（c）TCP 系：以握杯夹爪的运动工具中心点（TCP）为参考，可消除双手的共同运动，保留水壶的相对运动。（d）物体系：两次试验（1 为实线，2 为虚线）的柜体相差平移 Δx，二者的圆弧把手轨迹在铰链系下重合。（e）相机系：人手与机器人虽从相反方向伸手，但在各自初始相机图像中均指向把手。红、绿、蓝分别表示 x、y、z 轴；紫色虚线连接坐标系原点与所描述的点，箭头示意运动方向。',
    fig10Lbl: '图 11',
    fig11Cap: '移动操作的动作编码。（a）对于目标 p₁, p₂, …，块内相对编码与增量编码都以最后一次观测到的位置 p₀ = p₀ᵒᵇˢ 作为初始参考；绝对目标则在所选参考系中表示。（b）连续值与离散词元是动作块的两种可选编码；词元化可作用于原始控制量、轨迹系数或学得特征，词元可跨时间与动作维度分组，也可按身体部位或细节层级分组。（c）从视觉变化或运动数据中学到的潜变量，可用于预训练、动作解码、潜变量与动作联合预测，或潜变量条件控制。',
    fig11Lbl: '图 12',
    fig12Cap: '仿真移动操作七项能力的任务成功率。实心圆代表各评测设置中排名前五条目的任务成功率，填充色区分方法类别；为避免重叠，部分圆点沿等成功率曲线略作偏移。虚线与实线分别连接基于智能体与非智能体方法的最优成绩。外围柱条展示各组最高成功率，柱内数字标示该方法在该评测设置全部参评条目中的排名；若某组未报告结果，则连线断开、柱条留空。在面板中选择任一能力，可查看其排名、评测设置与成绩来源。',
    fig12Lbl: '图 13',
    fig13Cap: '移动操作领域企业主导技术发布的时间线。每项收录条目都展示或评测了机器人如何结合移动与操作，并附有公开论文、技术报告或工程博客详述方法或评测。我们将 63 项条目按公开发布时间排序，并为本综述划分为三个时期。早期（2022—2024）、扩展期（2025）与爆发期（2026）这三个标签反映了收录条目的发布数量，分别为 6、15 与 42 项。',
    fig13Lbl: '图 14',
    fig14Cap: '移动操作的代表性实际应用，分为日常服务（家庭、零售、餐饮）、专业作业（物流、制造、维护、医疗、建筑与野外作业）和动态交互（运动、公共空间）三类。各示例分别标注为演示、现场试验或实际部署。',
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
    // R6 copy (Claude, 2026-12-21)
    actTheme1: "何时需要全身协同",
    actTheme2: "由谁来协同",
    actTheme3: "从哪里学会协同",
    actTheme4: "策略看到什么、输出什么",
    actTheme5: "收益如何衡量",
    actTheme6: "在实践中带来什么",
    actShort1: "何时",
    actShort2: "机制",
    actShort3: "数据",
    actShort4: "表示",
    actShort5: "评测",
    actShort6: "应用",
    actQ1: "问题一",
    actQ2: "问题二",
    actQ3: "问题三",
    s1P3: '移动操作领域的进展不仅重塑了协同的实现机制，也改变了协同职责在系统中的归属。基于模型的方法显式处理几何与物理约束，基于学习的方法则从示教与交互中习得协同行为。近来，单个组件的功能边界持续扩展：机器人使用智能体越来越多地直接生成动作，学习策略纳入了任务推理，全身控制器也承接了更多运动生成任务。由此，规划、动作生成、实时控制与规划器、策略、控制器之间原本一一对应的映射关系已经松动，同一协同需求可以通过不同的职责分配方案来满足。',
    qBlockKicker: "全文脉络 · 三个问题",
    introBridge: '已有综述大多按本体形态、规划方法或学习范式划分这一领域（见<a href="#background-why">研究背景</a>），却留下一个根本问题悬而未决：<em>协同职责应在机器人系统中如何分配？</em>要回答这一问题，需先厘清任务究竟需要怎样的协同，再考察系统如何满足这一需求，最后评估其方案在实践中带来了什么。下方三个问题将开门这一具体案例进一步拓展，分别追问何时需要协同、系统如何实现协同，以及协同在实践中带来了哪些改变；点击各卡片即可跳转至对应章节。',
    bgLead: '本节首先界定本文所指的“协同”，继而梳理三十年来该问题的研究脉络，最后阐明本综述相对既有综述的定位。',
    bgFoundTitle: "移动操作基础",
    bgFoundP1: '移动能力让机器人可以选择在什么条件下开展操作。以从货架取物为例，多个底盘位置或许都能让机械臂够到目标，但只有部分位置在抓取后仍留有足够空间将物品拉出——因此，机器人停在何处，取决于它打算在那里做什么。感知层面也是如此：机身稍作移动，便可能让原先被遮挡的抓取点显现出来。机器人如何运用这一自由，取决于其本体形态：轮式机器人主要调整底盘位姿；足式机器人还可升降或倾斜躯干，并切换支撑接触；部分四足机器人甚至能让同一条腿在支撑机身与操作物体之间交替切换。轮足混合平台将滚动行进与关节腿结合起来，在高效移动底盘的同时，还能主动调节高度与姿态，并在滚动与迈步之间切换。因此，全身协同关注的并非机器人哪些部位在动，而是移动与操作如何彼此影响。',
    bgFoundP2: '这也界定了本综述的讨论范围。若机器人仅驶至预设位置，再执行固定基座抓取技能，虽也完成了移动操作任务，但系统中并无任何环节协调“停在何处”与“如何抓取”。倘若停靠位置是为后续抓取专门选定的，那么协同在接触发生前便已展开；倘若机器人在底盘或支撑状态变化期间必须始终保持对物体的抓握——例如拉门——协同就必须贯穿执行全程。本综述探讨的正是后两种情形。',
    bgWhyTitle: "相关综述",
    bgWhyP1: '移动操作不只是将导航与机械臂组合在一起。机器人停在何处会影响可达范围，而接触、稳定性与任务受力又约束着机身的移动方式——无论是开门还是推重车，仅凭可达性都无法刻画这些依赖。已有综述为这一问题提供了互补视角（见下表），但较少明确讨论：当任务与架构变化时，协同职责如何在系统各组件之间分配。本体不同的机器人可能采用相似协同机制——轮式 HoMeR 与四足 UMI-on-Legs 都通过末端执行器接口，将全身运动生成交由控制器完成；而学习方法相近的系统，分配协同职责的方式却可能不同——Mobile ALOHA 联合预测底盘与手臂动作，UMI-on-Legs 则把二者的协同交给全身控制器。按本体或模型架构组织的综述，会因与协同无关的因素将这些系统归为一类；PAC 框架则以协同为依据来比较它们。',
    scTitle: '已有综述如何划分这一领域，协同视角又补充了什么',
    scTag: "4 种视角 + 本文",
    scColLens: "视角",
    scColFocus: "组织方式",
    scColGap: "从协同角度看",
    scColMain: "以移动操作为主线",
    scColSplit: "比较协同职责如何在智能体、策略与控制器间分配",
    sc4MainQual: "众多应用之一",
    scYes: "是",
    scNo: "否",
    scColWB: "全身协同",
    scColMM: "移动–操作协同",
    scColSys: "跨功能层协同（PAC）",
    scColWBTip: "手、躯干与腿或底盘之间的协同",
    scColMMTip: "为完成操作而选择站位、规划移动",
    scColSysTip: "协同职责如何在规划、动作生成与实时控制之间分配",
    scPartial: "部分",
    scLegYes: "重点覆盖",
    scLegPartial: "部分涉及",
    scLegNo: "未作主线",
    sc1Lens: "运动规划 · 轮式移动操作",
    sc1Focus: "运动可行性与决策",
    sc1Gap: '针对特定平台研究站位选择与运动方式',
    sc2Lens: "足式与人形机器人",
    sc2Focus: "各类本体的物理约束",
    sc2Gap: "不同本体可能采用相似的协同机制（如 HoMeR 与 UMI-on-Legs）",
    sc3Lens: "知识表示",
    sc3Focus: '方法表征与运用的知识',
    sc3Gap: '关注系统掌握何种知识，而非由哪个组件负责协同',
    sc4Lens: "操作与基础模型",
    sc4Focus: "机器人如何习得技能并泛化到新任务",
    sc4Gap: "学习方法相近的系统可能以不同方式分配协同职责（如 Mobile ALOHA 与 UMI-on-Legs）",
    sc5Lens: "本综述",
    sc5Focus: "协同功能：规划、动作生成与实时控制（PAC）",
    sc5Gap: "不同系统如何满足同一协同需求，职责又如何在智能体、策略与控制器之间分配",
    bgWhyKicker: "为何是现在",
    bgWhyP2: '随着传统模块边界日益模糊，这一问题愈发迫切：机器人使用智能体借助工具或代码下达运动指令，学习策略参与任务规划，全身控制器则承担了更多协同运动——仅凭系统包含哪些模块类型，已无法判断究竟由谁在协调底盘与手臂。为此，本综述围绕以下问题展开：何时需要移动与操作协同，规划、动作生成与实时控制如何实现协同，以及这对数据、表示与评测意味着什么。',
    s2Lead: '机身在何时、何处移动会改变手部能做什么，而操作目标反过来又制约着机身的运动与接触——协同正源于这种双向耦合。本文按功能而非模块名称剖析这一耦合：<strong>规划</strong>负责选择任务、技能与操作位置；<strong>动作生成</strong>输出机身与手部协同配合的运动；<strong>实时控制</strong>则依据状态与接触反馈动态调节这些运动。不同系统对这些功能的分配方式各异，单一组件也可能身兼多项功能。图 3 对比各功能层如何处理上述耦合，图 4 展示职责如何在智能体、策略与控制器之间迁移，图 5 则探讨应由哪类基础模型承载这些职责。',
    s2MechLead: '各项功能各自面临不同的协同决策。在规划层，预期操作约束着机器人的移动目标，而沿途障碍也可能要求其先操作其他物体；在动作生成层，系统需在技能执行期间确定机身与手部的相对时序与位移；在实时控制层，反馈机制随状态或接触变化在全身范围内重新分配运动与出力。即便已经选定可触及抽屉把手的底盘位姿，机器人仍需确定手臂相对底盘的伸出时机；若底盘实际位移不及预期，手臂便可进一步前伸，以使手部保持在预定轨迹上。',
    stacksWhyKicker: '功能边界为何此时迁移',
    stacksWhyBody: '传统流水线为规划器、策略与控制器划定了固定接口，每个接口各对应一项功能。基础模型则同时从三个方向松动了这一对应关系：可调用细粒度工具或编写代码的多模态大模型向下探入运动层；具备子任务推理能力的视觉–语言–动作模型向上探入规划层；基于优化、强化学习或运动先验的控制器，则能生成上游未指定的未来身体运动。因此，只要某个组件承担了通常分属多项功能的决策，便构成了跨层：预判未来迈步、或由稀疏任务空间目标合成全身参考轨迹属于动作生成，而跟踪既定参考轨迹、或即时求解任务空间冗余仍属于实时控制。<strong>究竟由谁协调底盘与手臂，取决于各接口明确指定了什么、又留出了什么决策空间。功能层并未消失，真正在组件之间迁移的是职责。</strong>',
    stacksIns1H: '规划智能体 ↓ 下探动作生成',
    stacksIns1B: '更细粒度的工具与可执行代码，将协同从固定技能移入显式推理；接口设计决定了智能体能在多大程度上掌控底盘—手臂耦合（PEAR、Fast-RUA、OpenRUA、MobileRUA）。',
    stacksIns2H: '学习策略 ↑ 上探规划',
    stacksIns2B: '决策分层未必需要模型分层：π0.5 在单一模型内同时完成子任务推断与底盘—手臂动作生成，π0.6-MEM 借助记忆回溯失败经历并调整策略，而 τ0-VLA 仍保留多模型分层架构。单个策略内部究竟应承载多少任务推理，仍是一个开放问题。',
    stacksIns3H: '全身控制器 ↑ 上探动作生成',
    stacksIns3B: '上游策略对身体运动规定得越少，协同决策就越向下游转移：UMI-on-Legs 依据未来的手部轨迹预判迈步，Whole-Body UMI 将纯手部轨迹扩展为全身参考轨迹，SuperSONIC 则将紧凑的意图 token 解码为全身运动。',
    generalInsightKicker: "图 5 的三个问题",
    generalInsight: "模型如何<strong>把计划转化为动作</strong>？增加训练数据能带来什么？机器人能否及时修正动作？",
    evalArc: "本幕依次回答三个问题：如何评分（五个维度）、测哪些能力（七项），以及现有证据说明了什么。",
    coverTldr: '机器人站在哪里，决定了双手能做什么；而双手要做的事，又常常决定身体该移到哪里、怎样移动。本综述把这种双向依赖称为<strong>全身协同</strong>，并围绕轮式、足式与混合构型机器人追问三个问题：何时需要全身协同，如何实现，又能带来哪些收益。如今，规划器、策略与控制器之间的分工边界已经模糊，因此我们不再把规划、动作生成与实时控制绑定在固定模块上，而是把它们看作不同组件都能承担的功能。全身协同如何实现，也取决于它如何被学会。因此我们比较不同数据来源能提供哪些协同信息，并分析表示方式如何影响策略需要自己学会什么、又能把什么交给控制器。梳理 42 个基准与真实应用后，我们发现仅凭任务成功率往往看不出协同的贡献，并归纳出六项开放挑战。',
    evalDimsKicker: "第一部分 · 如何评分",
    evalDimsTitle: "五个评测维度",
    evalDimsMeta: "42 个基准 · 11 类指标",
    evalDimsWhy: '两台机器人可能都将杯子放上了同一层货架，但其中一台绕了远路，或碰倒了旁边的玻璃杯；仅看杯子最终位置的成功判据，会给二者打出相同分数。为此，我们将 42 个基准的评测指标归入五个维度、共 11 个类别：只要基准定义或报告了某类中的至少一项指标，即计入该类；各维度之间允许存在重叠。',
    dimCompQ: '任务完成了吗？推进到哪一步？',
    dimCompCats: "任务成功 · 阶段进度",
    dimEffQ: "耗费了多少时间、路程与算力？",
    dimEffCats: "时间 · 距离 · 计算开销",
    dimSafeQ: '是否避开碰撞并保持了平衡？',
    dimSafeCats: "碰撞 · 稳定性",
    dimAccQ: '是否选对目标并精准到位？',
    dimAccCats: "决策 · 空间",
    dimAdaptQ: '面对新物体、新场景与扰动，能否保持表现？',
    dimAdaptCats: "泛化 · 鲁棒性",
    evalCapsKicker: "第二部分 · 测什么",
    evalCapsTitle: "七项能力",
    evalCapsWhy: '评测结果无法在全部 42 个基准之间横向比较，因此我们从反复出现的任务需求中提炼出七项能力展开分析。针对每项能力，各选取一项仿真评测设置——其任务明确考验该能力，且已有多种方法在同一组任务上报告了结果。',
    capGroup1: "跨区域的多阶段任务",
    capGroup1Why: '机器人需编排子目标、主动获取信息，并在视角变化后复用先前观测。',
    capGroup2: "物理交互",
    capGroup2Why: '控制指尖接触与物体位姿依赖精细操作；调整底盘位置、协调身体与四肢以维持接触和平衡，则依赖全身协同。',
    capGroup3: "人与新条件",
    capGroup3Why: '机器人需依据同伴的行为调整分工，并在物体、背景与指令措辞同时变化时达成同样的目标。',
    capNoteA: '子任务顺序会改变物理难度：先把纸袋立在箱子里，机器人就不必逐个扶着。',
    capNoteB: "去掉地图后，八个模型的成功率全部下降；有的即便目标已在视野中仍会失败。",
    capNoteC: "显式记录物体属性、空间关系与任务进度的 HMAP 平均成功率最高。",
    capNoteD: "在同一五指手配置下，没有哪个策略在所有任务上都领先。",
    capNoteE: '所有策略共用 SONIC 控制器；WB-WAM 总体比 π0.5 高 15.7 个百分点，但在四项跪地抬起任务上，WB-WAM 80 次试验成功 7 次，π0.5 成功 8 次。',
    capNoteF: '在熟悉与陌生同伴混合的组合下，排名发生反转（Learn-Single 从 98.5% 降至 50.9%）；将预言机技能替换为学得技能后，Plan-Pop3 从 71.8% 降至 21.4%。',
    capNoteG: '仅改变背景时，OpenWAM-α 领先 GPT-6-Astra（61.5% vs. 50.8%）；物体实例与指令措辞同时改变后，OpenWAM-α 的成功率下降 16.9 个百分点，GPT-6-Astra 仅下降 4.6 个百分点——单项变化下的优势并未延续到组合变化中。',
    capGapStat: "3 / 7",
    capGapHead: '项设置可正面对比',
    capGapBody: '仅有三项评测设置同时报告了基于智能体与非智能体系统的成绩；由于数据与控制接口存在差异，性能差距无法仅归因于智能体本身。',
    evalTakeKicker: "第三部分 · 现状与启示",
    evalTakeTitle: "任重道远",
    evalTake1H: "成功掩盖了过程",
    evalTake1B: '在 42 个基准中，40 个评测任务成功，但仅 7 个考察碰撞、4 个考察稳定性，且这 40 个基准里有 29 个对二者均未涉及。一台全程保持平衡与稳定接触的机器人，可能与一台反复碰撞、险些摔倒才完成任务的机器人获得相同分数。',
    evalTake2H: '离可靠尚远',
    evalTake2B: '如图 13 所示，七项评测设置中有六项的最高成功率不超过 60%——其中记忆仅为 24.2%，精细操作仅为 31.3%。',
    evalTake3H: "收益难以归因",
    evalTake3B: '智能体方法在 BEHAVIOR-1K（60.8% vs. 41.2%）、RoboCasa-Mem（24.2% vs. 16.2%）与 EBench Mix（46.2% vs. 44.6%）上均领先。排名只在同一评测设置内有效，且各条目在任务集、控制接口与数据来源上各不相同。',
    evalTake4H: "下一步",
    evalTake4B: '在执行全程评测底盘稳定性与操作精度，并测定逐级增强扰动下的恢复率——这样能更直接地衡量全身协同。',
    // R6 same-pose copy (Claude)
    samePoseKicker: '交互演示 · 同一夹爪位姿，不同身体构型',
    samePoseTitle: '同一夹爪位姿，四种全身姿态',
    samePoseLead: '让机器人把夹爪放到同一个把手上、摆成完全相同的姿态，它的站法也不止一种。下面四种全身姿态抓的都是同一处：底盘停的位置不同，升降柱抬到不同高度，腰部前倾的幅度不同，手臂弯曲的方式也不同。<strong>任务空间动作只规定夹爪最终要到哪里</strong>，四种站法选哪一种，交给全身控制器去定；<strong>关节空间动作则直接给出每个关节的角度</strong>，等于策略自己已经选定了其中一种。',
    samePoseCap: '同一夹爪位姿下的不同全身姿态（示意仿真）。针对本页移动操作机器人求得的四个逆运动学解，均在同一物体上达到完全相同的夹爪位姿，各项读数均由对应解计算得出。任务空间目标将这一冗余交由全身控制器处理，而关节空间动作则直接指定其中一种构型（见本节）。',
  }
};

/* ---------- Domain Knowledge Data ---------- */
const BOUNDARY_TRENDS = [
  {
    id: 'agent', tabEn: 'Planning agent', tabZh: '规划智能体',
    dirEn: 'Planning → Acting', dirZh: '规划 → 动作生成', arrow: '↓',
    titleEn: 'Finer tools and code move coordination into explicit reasoning', titleZh: '更细的工具与可执行代码把协调移入显式推理',
    en: 'A multimodal LLM can coordinate movement via tools or code: invoking pose or perception tools, as in PEAR and Fast-RUA, or synthesizing local control loops, as in OpenRUA’s Python feedback code after a missed grasp. MobileRUA projects dual-arm reachability masks onto the camera view to guide arm choice and base repositioning, falling back to direct base, torso, and hand commands when blocked.',
    zh: '多模态大模型可以借助工具或代码协调运动：既可调用位姿或感知工具（如 PEAR 与 Fast-RUA），也可合成局部控制回路，如 OpenRUA 在抓取失败后编写的 Python 反馈代码。MobileRUA 将双臂可达域掩码投影到相机画面上，以指导选臂与底盘重定位，受阻时则改用底盘、躯干与手部的直接指令。',
    papers: ['tang2026pear', 'guo2026fastrua', 'chu2026openrua', 'song2026mobilerua']
  },
  {
    id: 'policy', tabEn: 'Learned policy', tabZh: '学习策略',
    dirEn: 'Acting → Planning', dirZh: '动作生成 → 规划', arrow: '↑',
    titleEn: 'A hierarchy of decisions need not require separate models', titleZh: '决策分层不一定需要分层的独立模型',
    en: 'π0.5 uses one model to infer semantic subtasks at a lower frequency and generate continuous base and arm actions at a higher frequency. Fine-tuned on corrective demonstrations, π0.6-MEM uses short-term visual and long-term language memory to recall failures and adapt its strategy, such as reversing a refrigerator-door pull. τ0-VLA instead uses a multi-model hierarchy, pairing a low-level policy with separate reasoning models and a world model.',
    zh: 'π0.5 用同一个模型以较低频率推断语义子任务、以较高频率生成连续的底盘与手臂动作。π0.6-MEM 在纠错示教上微调后，借助短期视觉记忆与长期语言记忆回忆失败并调整策略，例如改变拉冰箱门的方向。τ0-VLA 则采用多模型层级，将底层策略与独立的推理模型和一个世界模型配合使用。',
    papers: ['pi2025pi05', 'torne2026mem', 'cai2026tau0vla']
  },
  {
    id: 'controller', tabEn: 'Whole-body controller', tabZh: '全身控制器',
    dirEn: 'Controlling → Acting', dirZh: '实时控制 → 动作生成', arrow: '↑',
    titleEn: 'The less upstream prescribes, the more coordination shifts downstream', titleZh: '上游规定越少，协调决策越向下游转移',
    en: 'Instantaneous task-space redundancy resolution, such as operational-space control, hierarchical QP, or HoMeR’s constrained inverse kinematics, remains Controlling; anticipating future stepping or synthesizing full-body references from sparse task-space targets is Acting. From future end-effector trajectories, UMI-on-Legs learns via RL to anticipate leg stepping and posture, and PolyMorphWBC plans base motion conditioned on the mounted arm’s morphology. Whole-Body UMI and SP-HLM place a motion generator ahead of the tracker to expand hand-only or sparse targets into full-body references.',
    zh: '即时求解任务空间冗余（如操作空间控制、分层 QP，或 HoMeR 的带约束逆运动学）仍属于实时控制；预判未来迈步、或由稀疏任务空间目标合成全身参考轨迹，则属于动作生成。UMI-on-Legs 通过强化学习依据未来末端轨迹预判迈步与姿态，PolyMorphWBC 则以所搭载机械臂的构型为条件规划底盘运动。Whole-Body UMI 与 SP-HLM 在跟踪器之前加入运动生成器，把纯手部轨迹或稀疏目标扩展为全身参考轨迹。',
    papers: ['sundaresan2026homer', 'ha2025umionlegs', 'li2026polymorphwbc', 'nai2026wholebodyumi', 'ch3v2ref170']
  }
];

const CHALLENGES = [
  {
    id: 'c1',
    num: '01',
    titleEn: 'Long-horizon spatiotemporal coordination',
    titleZh: '长程时空协调',
    qEn: 'How far ahead must a robot preserve its options?',
    qZh: '机器人需要为后续步骤保留多远的余地？',
    nowEn: 'Planning under uncertainty, reachability-guided active perception, and memory of scenes and object states help anticipate downstream dependencies, but their value depends on the decision at stake.',
    nowZh: '不确定性下的规划、以可达性为导向的主动感知，以及对场景与物体状态的记忆，都有助于预判下游依赖，但其作用取决于当前面临的决策。',
    gapEn: 'A placement may block the only approach to a shelf several steps later, or a pause to localize may miss a moving object; the number of steps says little about when such a loss becomes irreversible.',
    gapZh: '一次放置可能堵死几步之后通往货架的唯一路线，途中为定位而停顿也可能错过运动物体；任务步数很难说明这种损失从何时起变得不可逆。',
    dirEn: 'At a fixed compute budget, compare equally easy placements that leave different numbers of viable approaches, and test whether selective verification beats a uniformly longer planning horizon.',
    dirZh: '在固定计算预算下，对比执行难度相同但留下可行接近路线数量不同的放置方案，检验选择性核验是否优于统一延长规划视野。',
    papers: ['kaelbling2013integrated', 'sec4jauhri2024actpermoma', 'sec4liu2025dynamem']
  },
  {
    id: 'c2',
    num: '02',
    titleEn: 'Whole-body contact and dynamic coordination',
    titleZh: '全身接触与动态协调',
    qEn: 'When does anticipating a load outweigh the flexibility of reacting to it?',
    qZh: '何时预先应对载荷的收益，会超过临场应变的灵活性？',
    nowEn: 'Mobile ALOHA predicts base and arm actions jointly, while HoMeR and UMI-on-Legs leave hand targets to a whole-body controller; multicontact planners, force-sensing policies such as MuSe, and force-adaptive controllers address contact and load.',
    nowZh: 'Mobile ALOHA 联合预测底盘与手臂动作，HoMeR 与 UMI-on-Legs 则将手部目标交给全身控制器；多接触规划器、MuSe 等力觉策略与力自适应控制器分别应对接触与载荷。',
    gapEn: 'A robot that can pull a cart in both its initial and final stances may lose balance as it unloads one foot, and pushing harder on wheels can leave too little traction to steer.',
    gapZh: '拉动推车时，机器人在起始与结束站姿下都能维持拉力，却可能在抬起一只脚时失去平衡；轮式平台加大推力，也可能因牵引力不足而难以转向。',
    dirEn: 'At matched hand-tracking accuracy, vary the direction and onset of unexpected loads across a support transition to find when the robot must change contacts rather than redistribute forces.',
    dirZh: '在手部跟踪精度一致的前提下，于支撑切换过程中改变突发载荷的方向与时刻，找出何时必须改变接触点，而非仅在现有接触间重新分配力。',
    papers: ['sleiman2023versatile', 'ciebielski2025task', 'zou2026forpc']
  },
  {
    id: 'c3',
    num: '03',
    titleEn: 'Safe coordination under uncertainty',
    titleZh: '不确定性下的安全协调',
    qEn: 'Once a tool engages a surface, who may revise the target, and how long can the robot wait?',
    qZh: '工具一旦接触作业面，应由谁来修正目标？机器人又能等待多久？',
    nowEn: 'In OpenRUA, an agent-written program stops pulling when hand progress stalls, without another model call; MobileRUA lets an agent command both base and hands; π0.5 and π1 reason and act at different rates.',
    nowZh: '在 OpenRUA 中，智能体编写的程序会在手部进展停滞时停止拉动，无需再次调用模型；MobileRUA 允许智能体同时指挥底盘与双手；π0.5 与 π1 以不同频率进行推理与动作生成。',
    gapEn: 'After contact, a small heading error can threaten balance or traction; holding a spring-loaded door takes sustained effort that leaves little capacity to resist a further disturbance; and preserving the tool path by moving the body can use up the space needed to withdraw.',
    gapZh: '接触发生后，微小的航向误差就可能威胁平衡或牵引；撑住带回弹力的门需要持续出力，几乎没有余力抵御新的扰动；靠移动机身维持工具轨迹，还可能耗尽撤回工具所需的空间。',
    dirEn: 'Vary access to an estimate of the directions in which the body can still retreat, independently of target-update delay, to test whether earlier warning compensates for slower decisions.',
    dirZh: '独立于目标更新延迟，改变“机身仍可向哪些方向后撤”这一估计是否可用，检验更早的预警能否弥补更慢的决策。',
    papers: ['chu2026openrua', 'song2026mobilerua', 'mmencrtc']
  },
  {
    id: 'c4',
    num: '04',
    titleEn: 'Cross-embodiment representations of coordination',
    titleZh: '跨本体的协调表示',
    qEn: 'Which parts of a demonstrated solution should another body preserve?',
    qZh: '示范中的解法，哪些部分应由另一种身体保留下来？',
    nowEn: 'HoMMI transfers hand and gaze targets and leaves the body to a robot-specific controller; CrossFormer shares policy parameters across robots with different observation and action spaces.',
    nowZh: 'HoMMI 迁移手部与注视目标，由机器人专属控制器协调全身；CrossFormer 则在观测与动作空间各异的机器人之间共享策略参数。',
    gapEn: 'Prescribing full-body motion can rule out feasible alternatives, yet removing it can hide a contact the demonstration relied on: a resting hand looks the same whether it bears weight or merely touches.',
    gapZh: '完整规定全身动作会排除可行的替代方案，完全去除身体运动又可能掩盖示范所依赖的接触：搭在台面上的手，无论是在承重还是仅仅轻触，看起来都几乎一样。',
    dirEn: 'Hold object trajectories fixed while varying support needs across platforms, and test whether pose, contact timing, and load cues prevent both omitting a needed brace and copying an unneeded one.',
    dirZh: '固定物体轨迹并改变不同平台的支撑需求，检验位姿、接触时序与载荷信息能否同时避免漏掉必要支撑和照搬多余支撑。',
    papers: ['xu2026hommi', 'sec4doshi2025crossformer']
  },
  {
    id: 'c5',
    num: '05',
    titleEn: 'Data scaling and continual learning',
    titleZh: '数据扩展与持续学习',
    qEn: 'Can a robot compose navigation and fixed-base skills when a familiar speed and a familiar load first occur together?',
    qZh: '熟悉的速度与熟悉的载荷首次同时出现时，机器人能否组合导航技能与固定基座技能？',
    nowEn: 'In Mobile ALOHA, co-training with fixed-base data improved Wipe Wine success where pretraining then fine-tuning did not; M4M and Nav4Manip use manipulation outcomes to improve mobility decisions.',
    nowZh: '在 Mobile ALOHA 的 Wipe Wine 任务中，与固定基座数据联合训练提升了成功率，先预训练再微调则没有；M4M 与 Nav4Manip 利用操作结果改进移动决策。',
    gapEn: 'Separate logs omit wrist motion as the base turns under load, trajectories cannot show whether operator, policy, or controller made a correction, and a revised approach can give the grasping policy an unfamiliar view.',
    gapZh: '分离的日志缺少底盘负重转弯时的手腕运动；仅凭轨迹无法判断修正来自操作员、策略还是控制器；改进后的接近方式还可能让抓取策略面对陌生视角。',
    dirEn: 'Vary the share of joint demonstrations under a fixed budget, record commands at every interface with measured motion, and test old and new grasping policies from the same saved states.',
    dirZh: '在固定预算下改变联合示范的占比，同步记录各层接口指令与实测运动，并从相同的保存状态出发交叉测试新旧抓取策略。',
    papers: ['fu2025mobilealoha', 'm4m', 'nav4manip']
  },
  {
    id: 'c6',
    num: '06',
    titleEn: 'Evaluating mobility–manipulation coordination',
    titleZh: '评测移动与操作的协调能力',
    qEn: 'Does task success actually require coordination—and which decision caused a failure, delay, or collision?',
    qZh: '任务成功是否真正考验了协调能力？失败、延迟或碰撞又源于哪一步决策？',
    nowEn: 'Of the 42 benchmarks, 16 include time metrics, 4 measure travel distance, 7 assess collisions, and 4 assess stability; OVMM’s stage scores show where a sequence broke down.',
    nowZh: '在 42 个评测基准中，16 个包含时间类指标，4 个衡量行驶距离，7 个评估碰撞，4 个评估稳定性；OVMM 的分阶段得分能显示任务在哪一环中断。',
    gapEn: 'When almost any nearby stance permits a grasp, success says little about approach planning; a failed pick may trace back to an earlier approach pose; and if the final drawer opening defines success, repositioning delays and base collisions go unpenalized.',
    gapZh: '当附近几乎任意站位都能完成抓取时，成功率难以反映接近规划；一次失败的拾取可能源于几步之前选定的接近位姿；若仅以抽屉最终开度判定成功，反复挪位的延迟与底盘碰撞都不会受罚。',
    dirEn: 'Vary how tightly mobility and manipulation constrain each other, such as the required drawer opening versus the available floor space, while logging synchronized base, arm, object, and contact-force trajectories and changing one decision at a time.',
    dirZh: '系统改变移动与操作相互约束的松紧程度（如抽屉所需开度与可用地面空间），同步记录底盘、手臂、物体轨迹与接触力，并每次只改变一项决策。',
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
  const text = (SURVEY_COUNTS.papers > 0 && typeof dict.coverMetaCounts === 'function')
    ? dict.coverMetaCounts(SURVEY_COUNTS.papers, SURVEY_COUNTS.benchmarks, SURVEY_COUNTS.datasets)
    : dict.coverIndex;
  // Wrap only at the " · " separators so "466 篇文献" never splits on phones (R7 polish).
  el.replaceChildren();
  text.split(' · ').forEach((part, i) => {
    if (i) el.append(' · ');
    const span = document.createElement('span');
    span.className = 'keep-group';
    span.textContent = part;
    el.append(span);
  });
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

// Door-sim local labels (R17): rim label on the active reach circle.
const DOOR_SIM_COPY = {
  en: { simReachLabel: 'Arm reach' },
  zh: { simReachLabel: '手臂可达范围' },
};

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
      ? { stroke: cssVar('--signal-fail'), wsFill: cssVar('--sim-ws-fail'), sectorFill: cssVar('--sim-sector-fail'), dot: cssVar('--signal-fail'), ink: cssVar('--signal-fail-text') }
      : {
          stroke: cssVar(clampedFail ? '--signal-fail' : '--planning'),
          wsFill: cssVar(clampedFail ? '--sim-ws-fail' : '--sim-ws-info'),
          sectorFill: cssVar(clampedFail ? '--sim-sector-fail' : '--sim-sector-info'),
          dot: cssVar(clampedFail ? '--signal-fail' : '--planning'),
          ink: cssVar(clampedFail ? '--signal-fail-text' : '--planning'),
        });

  const ws = document.getElementById('simWorkspace');
  ws.setAttribute('cx', bx.toFixed(1));
  ws.setAttribute('cy', by.toFixed(1));
  // R17: the reach circle belongs to the arm, so it wears the arm's teal (dashed)
  // in every stage and turns solid fail-red only once the handle is out of reach.
  const isDarkSim = document.documentElement.dataset.theme === 'dark';
  ws.style.stroke = clampedFail ? 'var(--signal-fail)' : 'var(--acting)';
  ws.style.strokeWidth = '1.6';
  ws.style.strokeDasharray = clampedFail ? 'none' : '6 4';
  ws.style.fill = clampedFail ? 'var(--sim-ws-fail)' : `color-mix(in srgb, var(--acting) ${isDarkSim ? 10 : 6}%, transparent)`;
  const reachLabel = document.querySelector('#simReachLabel text');
  if (reachLabel) {
    reachLabel.setAttribute('x', bx.toFixed(1));
    reachLabel.setAttribute('y', Math.min(by + 117, 304).toFixed(1));
    reachLabel.style.fill = clampedFail ? 'var(--signal-fail-text)' : 'var(--acting-text)';
    reachLabel.textContent = (DOOR_SIM_COPY[CURRENT_LANG] || DOOR_SIM_COPY.en).simReachLabel;
  }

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
  grip.setAttribute('fill', cssVar(ik.clamped ? '--signal-fail' : '--acting'));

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
      ? '站位不当时，拉门中途把手便会超出可达范围。'
      : 'A poor stance leaves the handle out of reach partway through the pull.',
    planned: isZh
      ? '选好站位后，基座不动也能把门拉开一段。'
      : 'A well-chosen stance permits a limited opening from a fixed base.',
    wider: isZh
      ? '在拉门过程中调整身体位置，可以把门拉得更开。'
      : 'Repositioning the body during the pull enables a wider opening.',
  };
  el.textContent = map[state.simMode] || map.poor;
}

// Door demo state for the R9 in-view check: idle = first frame, never started.
function markDoor(motion) {
  const demo = document.getElementById('door-demo');
  if (demo) demo.dataset.motion = motion;
}

// resume = true continues the paused pull (scrolling back, R9 §C); a pill or the
// auto-cycle button starts the chosen mode from its first frame.
function startDoorLoop(resume = false) {
  cancelAnimationFrame(state.simAnimId);
  state.simAnimId = null;
  if (prefersReducedMotion()) {
    markDoor('static');
    state.simAutoCycle = false;
    syncDoorPills();
    const staticAngle = state.simMode === 'poor' ? 30 : (state.simMode === 'planned' ? 42 : 84);
    renderDoorAtAngle(staticAngle);
    return;
  }
  if (state.simManual && !state.simAutoCycle) {
    markDoor('manual');
    syncDoorPills();
    renderDoorAtAngle(state.simAngle);
    return;
  }
  const motionMs = 2200;
  const holdMs = 1150;
  const cycleMs = motionMs + holdMs;
  if (!resume || !state.doorLoop) {
    state.doorLoop = { elapsed: 0, baseIdx: Math.max(0, DOOR_MODES.indexOf(state.simMode)), stage: 0 };
  }
  const loop = state.doorLoop;
  let last = null;

  function tick(now) {
    // Local clock: a hidden tab or an off-screen pause never skips ahead.
    if (last !== null) loop.elapsed += Math.min(80, now - last);
    last = now;
    const total = loop.elapsed;
    const baseIdx = loop.baseIdx;
    if (state.simAutoCycle) {
      const stageOffset = Math.floor(total / cycleMs);
      if (stageOffset !== loop.stage) {
        loop.stage = stageOffset;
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
  if (!resume || !loop.elapsed) renderDoorSim(0);
  markDoor('run');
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

  // The animated diagram now lives in assets/ifig/fig4expand; keep only the case cards here.
  const delegated = fig.dataset.ifig === 'fig4expand';
  if (delegated || prefersReducedMotion()) {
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
    if (state.activeStack !== 'all' || delegated) return;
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

// Appendix A table number per source (paper order: A.1 teleop, A.2 sensorized, A.3 human videos, A.4 simulation).
const DATASET_TABLE_NO = { 'Robot Teleoperation': 'A.1', 'Sensorized Demonstrations': 'A.2', 'Human Videos': 'A.3', 'Simulation Data': 'A.4' };

const DATA_NOTES = {
  'Human Videos': [
    'A.3 · E / X / O = egocentric / exocentric / overhead. Sem. and Geo. refer to semantic and geometric annotations. * covers some recordings only. Clip units follow the source.',
    '表 A.3 · 相机代号：E 第一人称、X 外部、W 腕部、H 头部、S 场景、C 胸前、P 全景；* 表示仅部分记录提供，片段单位沿用原数据集报告口径。'
  ],
  'Sensorized Demonstrations': [
    'A.2 · S / B = one hand or tool / both. Sensors exclude scene cameras and contact channels. Contact lists measured tactile, pressure, or force/torque signals; contact inferred from markers is excluded.',
    '表 A.2 · 传感器栏不含场景相机与接触通道；接触栏仅列出实测的触觉、压力或力/力矩信号，不含由标记点推断的接触。'
  ],
  'Robot Teleoperation': [
    'A.1 · S / B = single / dual arm. EEF = end effector. Motion fields may store commands, measurements, or derived targets. ᵇ = broader-scope total: may include stationary tasks, data from other platforms, or policy rollouts. ˢ = platform- or schema-dependent.',
    '表 A.1 · 相机代号：H 头部、W 腕部、E 第一人称、X 外部、F 前视、R 后视、S 场景；运动字段可能存储控制指令、实测量或推导目标；ᵇ 表示范围更广的总量，可能包含静止任务、其他平台或策略执行数据；ˢ 表示因平台或数据格式而异。'
  ],
  'Simulation Data': [
    'A.4 · ᶠ counts task families. ᵖ = task–robot pairs. ᵇ = broader-scope total. PC = point cloud. RL = reinforcement learning. MPC = model predictive control.',
    '表 A.4 · ᶠ 按任务族计数；ᵖ 为任务—机器人组合数；ᵇ 表示范围更广的总量。RL = 强化学习，MPC = 模型预测控制，VR = 虚拟现实。'
  ]
};

const DATASET_VALUES_ZH = {
  // View & annotations
  Ego: '第一人称', Exo: '外部视角', 'Ego+exo': '第一+外部', 'Ego/ovh.': '第一/俯视', Mixed: '混合视角',
  E: '第一人称', X: '外部视角', 'E+X': '第一+外部', 'E/O': '第一/俯视',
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
  'Geo., state': '几何、状态', 'Robot/obj. state': '机器人/物体状态', 'Ego+exo RGB, prop.': '第一+外部视角 RGB、本体感知',
  'Retargeting+RL': '重定向+强化学习', 'cuRobo planning': 'cuRobo 规划', 'Task IDs, contact': '任务 ID、接触', 'H/W RGB, prop.': '头/腕 RGB、本体感知', 'H+W RGB, prop.': '头/腕 RGB、本体感知', 'H+W RGB-D, prop.': '头/腕 RGB-D、本体感知',
  'E RGB, prop.': '第一人称 RGB、本体感知', 'E RGB, prop., sim. state': '第一人称 RGB、本体感知、仿真状态',
  'E RGB, robot state': '第一人称 RGB、机器人状态', 'E RGB, sim. state': '第一人称 RGB、仿真状态',
  'E RGB, state': '第一人称 RGB、状态', 'E RGB-D, masks, poses': '第一人称 RGB-D、掩码、位姿',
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
  'Multi-station ice cream preparation at DQ': '在 DQ 门店多工位制作冰淇淋',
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
  'Material handling and factory logistics': '物料搬运与工厂物流',
  'Material delivery and battery-module assembly': '物料配送与电池模组装配',
  'Autonomous door and elevator interaction': '自主开门与乘梯交互',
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
          <span class="dataset-card-name"><span class="dataset-card-tab">${CURRENT_LANG === 'zh' ? '表' : 'Table'} ${DATASET_TABLE_NO[source] ?? ''}</span>${esc(label)}</span>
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
  if (typeof window.__refreshSec6Benchmarks === 'function') {
    window.__refreshSec6Benchmarks(TABLES.benchmarks, PAPERS_BY_ID);
    return;
  }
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
  'Appendix B · Action spaces': '附录 B · 策略动作空间',
  'Appendix C · Benchmark results': '附录 C · 基准结果与来源',
  'Appendix D · Applications': '附录 D · 应用目录',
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

// These outer blocks survive translation, even when a figure rebuilds its contents.
// Use the same reading line as the TOC, below both the masthead and sticky part bar.
const READING_LINE = 220;
const READING_BLOCKS = `
  #coverHero h1, #coverTldr, .game-card,
  .article-main :is(.act-marker, h2, h3, h4, p[data-i18n], p[data-i18n-html], .prose,
    .part-opener, figure, #door-demo, #sec6DiagLab, .s6-atlas-shell,
    #sec6BenchPickerBox, .s6-table-toolbar, #benchmarksTbody tr[data-bidx],
    .application-filters, #applications .table-wrap, .dataset-card, .dataset-panel,
    pre):not(figure *, #door-demo *)`;

// The full-page benchmark table and the dataset catalog rebuild their children.
function translatedBlock(block) {
  if (block.isConnected) return block;
  if (block.dataset.bidx) {
    return document.querySelector(`#benchmarksTbody tr[data-bidx="${block.dataset.bidx}"]`);
  }
  return document.getElementById(block.id);
}

function captureReadingPosition() {
  if (window.scrollY <= 1) return () => 0;
  const pageEnd = () => document.documentElement.scrollHeight - window.innerHeight;
  if (pageEnd() - window.scrollY <= 1) return pageEnd;

  const line = Math.min(READING_LINE, window.innerHeight / 2);
  const navBottom = document.getElementById('masthead').getBoundingClientRect().bottom;
  let nearest = Infinity, position = null;
  for (const block of document.querySelectorAll(READING_BLOCKS)) {
    const rect = block.getBoundingClientRect();
    if (!rect.height || rect.bottom <= navBottom || rect.top >= window.innerHeight) continue;
    const distance = Math.max(rect.top - line, line - rect.bottom, 0);
    if (distance >= nearest) continue;
    nearest = distance;
    // Pin a visible start exactly. Partway through a long block, retain the
    // fraction already read so a shorter translation cannot scroll out of view.
    const fraction = rect.top < navBottom ? Math.min(1, (line - rect.top) / rect.height) : 0;
    const y = rect.top + fraction * rect.height;
    position = () => {
      const next = translatedBlock(block)?.getBoundingClientRect();
      if (!next) return window.scrollY;
      return window.scrollY + next.top + fraction * next.height - y;
    };
    if (!distance) break;
  }
  return position;
}

// Localizing tables replaces rows but keeps their filtered order. Save the first
// readable row rather than a pixel offset, since translated cells wrap differently.
function captureListPositions() {
  const restore = [];
  for (const box of document.querySelectorAll('.table-wrap, .dataset-panel:not([hidden])')) {
    const { scrollTop, scrollLeft } = box;
    if (!scrollTop && !scrollLeft) continue;
    const rowSelector = 'tbody tr, .dataset-list > li';
    const inset = el => el.querySelector('thead th')?.getBoundingClientRect().bottom
      ?? el.getBoundingClientRect().top;
    const top = inset(box);
    const rows = [...box.querySelectorAll(rowSelector)];
    const index = rows.findIndex(row => row.getBoundingClientRect().bottom > top);
    const rect = rows[index]?.getBoundingClientRect();
    const fraction = rect ? (top - rect.top) / rect.height : 0;
    restore.push(() => {
      const target = translatedBlock(box);
      if (!target) return;
      target.scrollLeft = scrollLeft;
      const row = target.querySelectorAll(rowSelector)[index];
      if (!row || !scrollTop) return;
      const next = row.getBoundingClientRect();
      target.scrollTop += next.top + fraction * next.height - inset(target);
    });
  }
  return () => restore.forEach(fn => fn());
}

function switchLanguage(lang) {
  if (lang === CURRENT_LANG) return;
  const position = captureReadingPosition();
  const restoreLists = captureListPositions();
  applyLanguage(lang);
  restoreLists();
  if (!position) return;

  // Correct synchronously before paint, then cover late font and lazy figure
  // layout changes. Never compete with a new navigation or a reader's gesture.
  let alignedY;
  const align = () => {
    const top = position();
    if (Math.abs(top - window.scrollY) > 0.5) window.scrollTo({ top, behavior: 'instant' });
    alignedY = window.scrollY;
  };
  align();
  if (!('ResizeObserver' in window)) return;
  const observer = new ResizeObserver(align);
  observer.observe(document.body);
  const controller = new AbortController();
  const stop = () => {
    observer.disconnect();
    controller.abort();
    clearTimeout(timeout);
  };
  const timeout = setTimeout(stop, 1800);
  const options = { passive: true, signal: controller.signal };
  // Also yield to scrollbar drags, assistive navigation and scripted jumps.
  window.addEventListener('scroll', () => {
    if (Math.abs(window.scrollY - alignedY) > 1) stop();
  }, options);
  for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'mm:langchange']) {
    window.addEventListener(type, stop, options);
  }
}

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
  document.querySelectorAll('[data-i18n-title]').forEach(el => { const v = dict[el.dataset.i18nTitle]; if (v) el.title = v; });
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

/* ---------- Act part switcher (Acts III and IV): compact sticky part bar + slim hand-off ----------
   Louie: the folio cards were too tall and too far from the figures. One slim bar now rides
   under the masthead for the whole act, so the switch always sits right above the figure. */
const ACT_FOLIOS = {
  data: {
    act: ['Act III', '第三幕'], next: '#representations', nextLabel: ['Continue to Act IV · Representations', '继续阅读第四幕 · 表示'],
    parts: [
      { tab: 'tab-sources', fig: ['Figs. 6–8 + film', '图 6–8 + 影片'], title: 'tabSources', short: ['Sources', '数据来源'] },
      { tab: 'tab-pipeline', fig: ['Fig. 9', '图 9'], title: 'tabPipeline', short: ['Processing', '数据处理'] },
    ],
  },
  repr: {
    act: ['Act IV', '第四幕'], next: '#evaluation', nextLabel: ['Continue to Act V · Evaluation', '继续阅读第五幕 · 评测'],
    parts: [
      { tab: 'tab-repr', fig: ['Fig. 10', '图 10'], title: 'tabRepr', short: ['Param.', '参数化'] },
      { tab: 'tab-frames', fig: ['Fig. 11', '图 11'], title: 'tabFrames', short: ['Frames', '参考系'] },
      { tab: 'tab-encoding', fig: ['Fig. 12', '图 12'], title: 'tabEncoding', short: ['Encoding', '编码'] },
    ],
  },
  eval: {
    act: ['Act V', '第五幕'], next: '#industry', nextLabel: ['Continue to Act VI · Applications', '继续阅读第六幕 · 实际应用'],
    parts: [
      { tab: 'tab-eval-diag', fig: ['5-Case 3DGS', '5 案例 3DGS'], title: 'tabEvalDiag', short: ['Dimensions', '评测维度'] },
      { tab: 'tab-eval-atlas', fig: ['Table 1 · 42 Suites', '表 1 · 42 基准'], title: 'tabEvalAtlas', short: ['Overview', '基准概览'] },
      { tab: 'tab-eval-perf', fig: ['Fig. 13', '图 13'], title: 'tabEvalPerf', short: ['Performance', '性能分析'] },
    ],
  },
};
const ACT_FOLIO_STATE = [];
/* R6: lazy interactive figures above the target mount while a smooth scroll is
   in flight and change the page height, so the browser's smooth scroll lands
   short of the target. Once it settles, re-align only if the page height has
   changed since the previous attempt; if the reader scrolls, stop at once. */
function r6ScrollTo(el, targetY, onTick) {
  if (!el) return;
  const place = () => Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - (typeof targetY === 'function' ? targetY() : targetY)));
  const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
  window.scrollTo({ top: place(), behavior });
  if (behavior === 'auto') { if (onTick) onTick(); return; }
  let cancel = false, left = 4, seenH = -1, timer = null, polling = null;
  const events = ['wheel', 'touchstart', 'keydown', 'mm:langchange'];
  const finish = () => { clearTimeout(timer); clearInterval(polling); events.forEach(t => window.removeEventListener(t, cancelNow)); window.removeEventListener('scrollend', step); };
  const cancelNow = () => { cancel = true; finish(); };
  events.forEach(t => window.addEventListener(t, cancelNow, { passive: true }));
  function step() {
    if (cancel) return;
    if (onTick) onTick();
    const h = document.documentElement.scrollHeight;
    const at = place();
    if (Math.abs(at - window.scrollY) <= 2 || left-- <= 0 || h === seenH) return finish();
    seenH = h;
    window.scrollTo({ top: at, behavior: 'instant' });
    // Another figure may mount right after; check again on the next frames.
    clearTimeout(timer);
    timer = setTimeout(step, 260);
  }
  window.addEventListener('scrollend', step);
  timer = setTimeout(step, 2200);
}
function folioText(pair) { return pair[CURRENT_LANG === 'zh' ? 1 : 0]; }
function folioIdx(i) { return String(i + 1).padStart(2, '0'); }

function initActFolios() {
  const reduce = prefersReducedMotion();
  // Louie chose the editorial chapter index (variant B); the CSS keys off data-bar.
  // R6 (PI #16, #17): every part stays in the page in reading order; the bar is a
  // scroll-spy that follows the reader and jumps to a part's opener on click.
  document.documentElement.dataset.bar = 'b';
  document.querySelectorAll('.act-partbar[data-folio]').forEach(host => {
    const cfg = ACT_FOLIOS[host.dataset.folio];
    if (!cfg) return;
    const section = host.closest('section');
    const panels = cfg.parts.map(p => document.getElementById(p.tab));
    const st = { host, cfg, section, panels, active: 0, lockUntil: 0 };
    ACT_FOLIO_STATE.push(st);
    panels.forEach(panel => {
      if (!panel) return;
      panel.removeAttribute('role');
      panel.removeAttribute('hidden');
      panel.removeAttribute('aria-labelledby');
      panel.classList.add('active');
    });

    host.insertAdjacentHTML('beforebegin', '<div class="act-partbar-sentinel" aria-hidden="true"></div>');
    host.innerHTML = `<nav class="partbar-inner">
        <span class="pb-act" aria-hidden="true"></span>
        <div class="partbar-tabs" style="--parts:${cfg.parts.length}">
          ${cfg.parts.map((p, i) => `<button type="button" class="partbar-tab" id="folio-${p.tab}" data-tab="${p.tab}" aria-controls="${p.tab}">
            <span class="pb-idx">${folioIdx(i)}</span><span class="pb-title"></span><span class="pb-short" aria-hidden="true"></span><span class="pb-fig"></span>
          </button>`).join('')}
        </div>
        <span class="partbar-count" aria-hidden="true"><span class="pb-count-text"></span><span class="pb-ticks">${cfg.parts.map(() => '<i></i>').join('')}</span></span>
      </nav>`;
    st.cards = [...host.querySelectorAll('.partbar-tab')];

    const go = i => {
      const panel = st.panels[i];
      if (!panel) return;
      activateFolio(st, i);
      // Hold the spy until the smooth scroll lands so the highlight does not flicker.
      st.lockUntil = performance.now() + 2300;
      r6ScrollTo(panel, () => partbarOffset(st), () => { st.lockUntil = Math.max(st.lockUntil, performance.now() + 600); });
      if (history.replaceState) history.replaceState(null, '', `#${panel.id}`);
    };
    st.cards.forEach((card, i) => {
      card.addEventListener('click', () => go(i));
      card.addEventListener('keydown', e => {
        const n = st.cards.length;
        let j = null;
        if (e.key === 'ArrowRight') j = Math.min(n - 1, i + 1);
        else if (e.key === 'ArrowLeft') j = Math.max(0, i - 1);
        if (j === null) return;
        e.preventDefault();
        st.cards[j].focus({ preventScroll: true });
      });
    });

    if (!reduce && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(entries => {
        if (!entries.some(en => en.intersectionRatio >= 0.4)) return;
        io.disconnect();
        host.dataset.seen = '1';
        host.classList.add('folio-sweep');
        setTimeout(() => host.classList.remove('folio-sweep'), 1400);
      }, { threshold: [0, 0.4] });
      io.observe(host);
    }
    renderActFolio(st);
    activateFolio(st, 0);
  });

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      let any = false;
      const now = performance.now();
      ACT_FOLIO_STATE.forEach(st => {
        const stuck = isPartbarStuck(st);
        st.host.classList.toggle('is-stuck', stuck);
        any = any || (stuck && st.section.getBoundingClientRect().bottom > partbarTop(st) + 48);
        if (now < st.lockUntil) return;
        // Active part = the last part whose top has crossed the reading line under the bar.
        const triggerY = partbarTop(st) + st.host.querySelector('.partbar-inner').offsetHeight + 92;
        let idx = 0;
        st.panels.forEach((panel, j) => { if (panel && panel.getBoundingClientRect().top <= triggerY) idx = j; });
        if (idx !== st.active) activateFolio(st, idx);
      });
      document.body.classList.toggle('has-stuck-partbar', any);
    });
  };
  // The bar is stuck once its sentinel passes under the masthead and the act is still on screen.
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('scrollend', () => { ACT_FOLIO_STATE.forEach(st => { if (performance.now() > st.lockUntil) st.lockUntil = 0; }); onScroll(); });
  window.addEventListener('mm:langchange', () => ACT_FOLIO_STATE.forEach(st => { renderActFolio(st); activateFolio(st, st.active); }));
  onScroll();
}

function partbarTop(st) {
  return parseFloat(getComputedStyle(st.host).top) || 66;
}
function partbarOffset(st) {
  // R16: below 768px the bar is static (styles.css), so only the masthead sits above the part.
  if (getComputedStyle(st.host).position !== 'sticky') return (parseFloat(cssVar('--nav-h')) || 56) + 16;
  // Measured against the stuck capsule, which is what sits above the part after the jump.
  const h = parseFloat(cssVar('--partbar-h')) || st.host.querySelector('.partbar-inner').offsetHeight;
  return partbarTop(st) + h + 18;
}
// The sentinel sits in flow just above the bar, so a bar that changes shape
// when it sticks cannot flip its own state back and forth.
function isPartbarStuck(st) {
  if (getComputedStyle(st.host).position !== 'sticky') return false; // R16: static on phones
  const sentinel = st.host.previousElementSibling;
  const top = sentinel ? sentinel.getBoundingClientRect().bottom : st.host.getBoundingClientRect().top;
  const sec = st.section.getBoundingClientRect();
  // Stay a slim capsule until the act has scrolled off entirely (Neon R6 review).
  return top < partbarTop(st) && sec.bottom > 0;
}

function renderActFolio(st) {
  const { cfg, host, cards } = st;
  const zh = CURRENT_LANG === 'zh';
  const dict = I18N[CURRENT_LANG];
  const n = cfg.parts.length;
  host.querySelector('.pb-act').textContent = zh ? `${cfg.act[1]} · ${n} 部分` : `${cfg.act[0]} · ${n} parts`;
  host.querySelector('.partbar-inner').setAttribute('aria-label', zh ? `${cfg.act[1]}的组成部分` : `${cfg.act[0]} parts`);
  cfg.parts.forEach((p, i) => {
    const c = cards[i];
    c.querySelector('.pb-title').textContent = dict[p.title];
    c.querySelector('.pb-short').textContent = folioText(p.short);
    c.querySelector('.pb-fig').textContent = folioText(p.fig);
    const opener = document.querySelector(`[data-part-fig="${p.tab}"]`);
    if (opener) opener.textContent = folioText(p.fig);
  });
}

function activateFolio(st, i) {
  const { cfg, host, cards } = st;
  const n = cfg.parts.length;
  st.active = i;
  cards.forEach((c, j) => {
    const on = j === i;
    c.classList.toggle('is-active', on);
    if (on) c.setAttribute('aria-current', 'location');
    else c.removeAttribute('aria-current');
  });
  host.querySelector('.pb-count-text').textContent = `${i + 1} / ${n}`;
  host.querySelectorAll('.pb-ticks i').forEach((t, j) => t.classList.toggle('on', j === i));
}

/* ---------- R6 page chrome: act rail + act openers (PI #9) ----------
   The masthead carries a six-act rail (dropdown below 1080 px); the current act
   follows the scroll and every pill jumps to its act opener. */
const R6_LOCAL = {
  en: {
    actsTour: 'Acts',
    actRailAria: 'Survey acts',
    benchMeta: (n, m) => `${n} benchmarks · ${m} metric categories`,
    toTable: 'Table 1',
    toFig: 'Fig. 13',
    agent: 'Agent',
    nonAgent: 'Non-agent',
    nr: 'N/R',
    notReported: 'not reported',
    capLegendAgent: 'Best agent-based',
    capLegendNon: 'Best non-agent-based',
    overviewAria: 'Evaluation overview: five dimensions, seven capabilities, and where things stand',
    capNames: null,
  },
  zh: {
    actsTour: '导览',
    actRailAria: '综述六幕',
    benchMeta: (n, m) => `${n} 个基准 · ${m} 类指标`,
    toTable: '表 1',
    toFig: '图 13',
    agent: '智能体',
    nonAgent: '非智能体',
    nr: '未报告',
    notReported: '未报告',
    capLegendAgent: '最佳智能体方法',
    capLegendNon: '最佳非智能体方法',
    overviewAria: '评测总览：五个维度、七项能力与现状',
    // Same names as the Fig. 13 module (assets/ifig/fig13bars) so the two read alike.
    capNames: { a: '长程规划', b: '主动感知', c: '记忆', d: '精细操作', e: '全身协调', f: '人机交互', g: '泛化' },
  },
};
function r6t() { return R6_LOCAL[CURRENT_LANG === 'zh' ? 'zh' : 'en']; }
const ACT_SECTION_IDS = ['perspective', 'framework', 'data', 'representations', 'evaluation', 'industry'];

function initActRail() {
  const center = document.getElementById('mastheadCenter');
  if (!center) return;
  const pills = [...center.querySelectorAll('.act-nav-pill')];
  const btn = document.getElementById('mastheadActBtn');
  const menu = document.getElementById('mastheadActMenu');
  const items = [...menu.querySelectorAll('.act-menu-item')];
  const secs = ACT_SECTION_IDS.map(id => document.getElementById(id));
  let current = -1;

  const paintBtn = () => {
    const dict = I18N[CURRENT_LANG];
    const num = btn.querySelector('.mab-num');
    const lbl = btn.querySelector('.mab-lbl');
    if (current < 0) { num.textContent = '01–06'; lbl.textContent = r6t().actsTour; }
    else { num.textContent = `${folioIdx(current)}/06`; lbl.textContent = dict[`actShort${current + 1}`]; }
    document.getElementById('mastheadActs').setAttribute('aria-label', r6t().actRailAria);
    btn.setAttribute('aria-label', `${r6t().actRailAria}: ${current < 0 ? r6t().actsTour : dict[`act${current + 1}`]}`);
  };
  const setCurrent = i => {
    if (i === current) return;
    current = i;
    pills.forEach((p, j) => {
      p.classList.toggle('is-current', j === i);
      p.classList.toggle('is-past', j < i);
      if (j === i) p.setAttribute('aria-current', 'location'); else p.removeAttribute('aria-current');
    });
    items.forEach((p, j) => p.classList.toggle('is-current', j === i));
    center.dataset.current = String(i + 1);
    paintBtn();
  };
  let lockUntil = 0;
  const compute = () => {
    if (performance.now() < lockUntil) return;
    const line = (parseFloat(cssVar('--nav-h')) || 56) + Math.min(260, window.innerHeight * 0.3);
    let idx = -1;
    secs.forEach((sec, j) => { if (sec && sec.getBoundingClientRect().top <= line) idx = j; });
    setCurrent(idx);
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; compute(); });
  }, { passive: true });
  window.addEventListener('resize', compute, { passive: true });
  window.addEventListener('scrollend', () => { if (performance.now() > lockUntil) lockUntil = 0; compute(); });
  window.addEventListener('mm:langchange', paintBtn);

  const closeMenu = () => { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  const jump = (e, i) => {
    const sec = secs[i];
    if (!sec) return;
    e.preventDefault();
    closeMenu();
    setCurrent(i);
    lockUntil = performance.now() + 2300;
    const marker = sec.querySelector(':scope > .act-marker') || sec;
    r6ScrollTo(marker, (parseFloat(cssVar('--nav-h')) || 56) + 10, () => { lockUntil = Math.max(lockUntil, performance.now() + 600); });
    if (history.replaceState) history.replaceState(null, '', `#${sec.id}`);
  };
  pills.forEach((p, i) => p.addEventListener('click', e => jump(e, i)));
  items.forEach((p, i) => p.addEventListener('click', e => jump(e, i)));
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    if (open) (items[Math.max(0, current)] || items[0]).focus({ preventScroll: true });
  });
  document.addEventListener('click', e => { if (!menu.hidden && !center.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { closeMenu(); btn.focus({ preventScroll: true }); }
  });
  compute();
  paintBtn();
}

/* ---------- R6 evaluation overview (PI #18, #19) ----------
   Five dimensions (counts from Table 1 data), seven capabilities in the three
   clusters the paper argues for (best results from the Fig. 13 data), and the
   take-aways. Cards jump to Table 1 / Fig. 13 and select the matching view. */
const EVAL_DIMS = [
  { id: 'completion', group: 'thComp', copy: 'dimComp', cats: ['success', 'progress'] },
  { id: 'efficiency', group: 'thEff', copy: 'dimEff', cats: ['time', 'distance', 'cost'] },
  { id: 'safety', group: 'thSafe', copy: 'dimSafe', cats: ['collision', 'stability'] },
  { id: 'accuracy', group: 'thAcc', copy: 'dimAcc', cats: ['decision', 'position'] },
  { id: 'adaptability', group: 'thAdapt', copy: 'dimAdapt', cats: ['generalization', 'robustness'] },
];
const EVAL_CAP_CLUSTERS = [
  { key: 'capGroup1', tone: 'planning', bands: ['a', 'b', 'c'] },
  { key: 'capGroup2', tone: 'controlling', bands: ['d', 'e'] },
  { key: 'capGroup3', tone: 'acting', bands: ['f', 'g'] },
];
const EVAL_FIG13_URL = 'assets/ifig/fig13bars/benchmark-topn.json?v=20261221-r12';
let EVAL_FIG13 = null;
let EVAL_FIG13_PROMISE = null;
function loadEvalFig13() {
  if (!EVAL_FIG13_PROMISE) {
    EVAL_FIG13_PROMISE = fetch(EVAL_FIG13_URL).then(r => {
      if (!r.ok) throw Error('fig13 data');
      return r.json();
    }).then(d => { EVAL_FIG13 = d; return d; });
  }
  return EVAL_FIG13_PROMISE;
}
function evalBest(band, group) {
  return band.rows.filter(r => r.group === group).reduce((best, r) => (!best || r.sr > best.sr ? r : best), null);
}
function capitalizeFirst(text) {
  return CURRENT_LANG === 'zh' || !text ? text : text.charAt(0).toUpperCase() + text.slice(1);
}

function renderEvalOverview() {
  const host = document.getElementById('evalOverview');
  if (!host || !TABLES.benchmarks || !TABLES.benchmarks.length) return;
  const d = I18N[CURRENT_LANG];
  const L = r6t();
  const lang = CURRENT_LANG === 'zh' ? 1 : 0;
  const rows = TABLES.benchmarks;
  const total = rows.length;
  const catCount = Object.values(METRIC_GROUPS).reduce((n, g) => n + Object.keys(g).length, 0);
  const has = (row, key) => row.metrics && row.metrics[key] === 'full';
  host.setAttribute('aria-label', L.overviewAria);

  const dimCards = EVAL_DIMS.map((dim, i) => {
    const covered = rows.filter(r => dim.cats.some(k => has(r, k))).length;
    const pct = total ? Math.round((covered / total) * 100) : 0;
    const catNames = String(d[`${dim.copy}Cats`] || '').split(' · ');
    const cats = dim.cats.map((k, j) => {
      const name = capitalizeFirst(catNames[j] || METRIC_GROUPS[dim.group][k][lang]);
      return `<span class="edc-cat"><span>${esc(name)}</span><b>${rows.filter(r => has(r, k)).length}</b></span>`;
    }).join('');
    return `<button type="button" class="eval-dim-card" data-dim="${dim.id}" data-group="${dim.group}" aria-label="${esc(`${d[dim.group]} · ${covered}/${total} · ${L.toTable}`)}">
        <span class="edc-top"><span class="edc-idx">D${i + 1}</span><span class="edc-name">${esc(d[dim.group])}</span></span>
        <span class="edc-stat"><b>${covered}</b><span>/${total}</span><em>${pct}%</em></span>
        <span class="edc-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>
        <span class="edc-q">${esc(d[`${dim.copy}Q`])}</span>
        <span class="edc-cats">${cats}</span>
        <span class="edc-go" aria-hidden="true">${esc(L.toTable)} <i>→</i></span>
      </button>`;
  }).join('');

  let capsHtml = '';
  const bands = EVAL_FIG13 && Array.isArray(EVAL_FIG13.bands) ? EVAL_FIG13.bands : null;
  if (bands) {
    const byId = Object.fromEntries(bands.map((b, i) => [b.id, { ...b, index: i }]));
    const both = bands.filter(b => evalBest(b, 'Agent-based') && evalBest(b, 'Non-agent-based'));
    const capItem = id => {
      const b = byId[id];
      if (!b) return '';
      const name = (L.capNames && L.capNames[id]) || b.capability;
      const track = (group, cls, label) => {
        const r = evalBest(b, group);
        return `<span class="ecap-row ${cls}"><span class="ecap-who">${esc(label)}</span>${r
          ? `<span class="ecap-track"><i style="width:${r.sr}%"></i></span><b>${esc(r.srText)}%</b><span class="ecap-method">${esc(r.method)}</span>`
          : `<span class="ecap-track is-nr" title="${esc(L.notReported)}"></span><b class="is-nr">${esc(L.nr)}</b><span class="ecap-method"></span>`}</span>`;
      };
      const noteKey = `capNote${id.toUpperCase()}`;
      return `<button type="button" class="eval-cap-item" data-band="${esc(id)}" data-band-index="${b.index}">
          <span class="ecap-head"><span class="ecap-id">${esc(id)}</span><span class="ecap-name">${esc(name)}</span><span class="ecap-bench">${esc(b.benchmark)}</span></span>
          ${track('Agent-based', 'is-agent', L.agent)}
          ${track('Non-agent-based', 'is-non', L.nonAgent)}
          ${d[noteKey] ? `<span class="ecap-note">${esc(d[noteKey])}</span>` : ''}
        </button>`;
    };
    const clusters = EVAL_CAP_CLUSTERS.map((c, i) => `<div class="eval-cap-cluster" data-cluster="${i + 1}" data-tone="${c.tone}" style="--cluster-n:${c.bands.length}">
        <div class="ecl-head"><span class="ecl-num">${i + 1}</span><div><h4 class="ecl-title">${esc(d[c.key])}</h4><p class="ecl-why">${esc(d[`${c.key}Why`])}</p></div></div>
        <div class="ecl-items">${c.bands.map(capItem).join('')}</div>
      </div>`);
    const gap = `<div class="eval-gap-card">
        <span class="egc-stat">${both.length} / ${bands.length}</span>
        <span class="egc-head">${esc(d.capGapHead)}</span>
        <p class="egc-body">${esc(d.capGapBody)}</p>
        <table class="egc-matrix">
          <thead><tr><th scope="col"></th><th scope="col"><span class="is-agent">${esc(L.agent)}</span></th><th scope="col"><span class="is-non">${esc(L.nonAgent)}</span></th></tr></thead>
          <tbody>${bands.map(b => {
            const a = evalBest(b, 'Agent-based');
            const n = evalBest(b, 'Non-agent-based');
            const cell = (r, cls) => `<td class="${cls}${r ? ' is-on' : ''}"><i aria-hidden="true"></i><span>${r ? esc(r.srText) + '%' : esc(L.nr)}</span></td>`;
            return `<tr class="${a && n ? 'is-both' : ''}"><th scope="row"><b>${esc(b.id)}</b> ${esc((L.capNames && L.capNames[b.id]) || b.capability)}</th>${cell(a, 'is-agent')}${cell(n, 'is-non')}</tr>`;
          }).join('')}</tbody>
        </table>
      </div>`;
    capsHtml = `<section class="eval-band eval-caps-band">
        <header class="eval-band-head">
          <div><span class="eval-kicker">${esc(d.evalCapsKicker)}</span><h3 class="eval-band-title">${esc(d.evalCapsTitle)}</h3></div>
          <span class="eval-cap-legend"><span class="is-agent">${esc(L.capLegendAgent)}</span><span class="is-non">${esc(L.capLegendNon)}</span><span class="is-nr">${esc(L.nr)}</span></span>
        </header>
        <p class="eval-band-why">${esc(d.evalCapsWhy)}</p>
        <div class="eval-caps-grid">
          ${clusters[0]}
          <div class="eval-caps-row">${clusters[1]}${clusters[2]}${gap}</div>
        </div>
      </section>`;
  }

  const takes = [1, 2, 3, 4].map(i => `<div class="eval-takeaway-item"><h4 class="eval-takeaway-stat">${esc(d[`evalTake${i}H`])}</h4><p class="eval-takeaway-body">${esc(d[`evalTake${i}B`])}</p></div>`).join('');

  host.innerHTML = `<section class="eval-band eval-dims-band">
      <header class="eval-band-head">
        <div><span class="eval-kicker">${esc(d.evalDimsKicker)}</span><h3 class="eval-band-title">${esc(d.evalDimsTitle)}</h3></div>
        <span class="eval-band-meta">${esc(L.benchMeta(total, catCount))}</span>
      </header>
      <div class="eval-dims-grid">${dimCards}</div>
      <p class="eval-why-bar">${esc(d.evalDimsWhy)}</p>
    </section>
    ${capsHtml}
    <section class="eval-takeaway">
      <span class="eval-takeaway-kicker">${esc(d.evalTakeKicker)}</span>
      <h3 class="eval-takeaway-title">${esc(d.evalTakeTitle)}</h3>
      <div class="eval-takeaway-grid">${takes}</div>
    </section>`;

  if (!host.dataset.wired) {
    host.dataset.wired = '1';
    host.addEventListener('click', e => {
      const dim = e.target.closest('.eval-dim-card');
      if (dim) return evalJumpToTable(dim.dataset.group);
      const cap = e.target.closest('.eval-cap-item');
      if (cap) evalJumpToFig13(Number(cap.dataset.bandIndex));
    });
  }
  if (!bands && !EVAL_FIG13_PROMISE) loadEvalFig13().then(renderEvalOverview).catch(err => console.warn('[eval overview]', err));
}

function evalScrollTo(el) {
  r6ScrollTo(el, (parseFloat(cssVar('--nav-h')) || 56) + 12);
}
function evalJumpToTable(group) {
  if (!METRIC_GROUPS[group]) return;
  state.metricGroup = group;
  state.benchMetricFocus = null;
  renderBenchmarksTable();
  const target = document.querySelector('#panel-bench .table-stage') || document.getElementById('panel-bench');
  evalScrollTo(target);
  const pill = document.querySelector(`#benchMetricPills [data-group="${group}"]`);
  if (pill) {
    pill.classList.add('r6-flash');
    setTimeout(() => pill.classList.remove('r6-flash'), 1600);
  }
}
// Fig. 13 (assets/ifig/fig13bars) has no selection API; selecting a band uses the
// module's own band chip, exactly as a reader would. Mount it first if needed.
function evalJumpToFig13(index) {
  const fig = document.getElementById('benchmark-results');
  if (!fig) return;
  evalScrollTo(fig);
  const pick = () => {
    const chip = fig.querySelector(`.bm-switch [data-band="${index}"]`);
    if (!chip) return false;
    if (chip.getAttribute('aria-pressed') !== 'true') chip.click();
    return true;
  };
  if (pick()) return;
  Promise.resolve(fig.dataset.ifig ? mountInteractiveFigure(fig) : null).then(() => {
    let tries = 0;
    const wait = () => { if (!pick() && ++tries < 60) setTimeout(wait, 100); };
    wait();
  });
}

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
      fetch('data/papers.json?v=20261222-r13'),
      fetch('data/tables.json?v=20261222-r13b'),
      fetch('data/timeline-nodes.json?v=20261222-r13')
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
      mountLazyEnhancer('industry-timeline', 'fig14grow', () => ({ stage: document.querySelector('#industry-timeline .timeline-stage'), toolbar: document.getElementById('industryTimelineToolbar') }));
    }

    renderStacks();
    renderFrontiers();
    renderDatasetGroups();
    renderBenchmarksTable();
    renderEvalOverview();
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
  if (typeof window.initSection6Studio === 'function') window.initSection6Studio();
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

  // Theme is owned by assets/js/theme.js (light default, opt-in dark). Repaint the door SVG on toggle.
  window.addEventListener('mm:themechange', () => renderDoorSim(state.simT || 0));

  // Language switcher (also respects ?lang=zh URL param!)
  document.querySelectorAll('#langPill button').forEach(btn => {
    btn.addEventListener('click', () => {
      switchLanguage(btn.dataset.lang);
      updateScrollUI();
    });
  });

  // §1 Interactive Door Stance-Envelope Diagram + Scrub Slider
  const demo = document.getElementById('door-demo');
  renderDoorSim(0);
  updateSimCopy();
  // R9 §C: the door cycle starts from its first frame once ≥35% of the demo (45% of
  // the viewport when the demo is taller than 85% of it) has stayed in view for
  // 120 ms below the 56 px masthead; it pauses below 5% and resumes the same pull.
  let doorArm = 0, doorInView = false;
  markDoor(prefersReducedMotion() ? 'static' : 'idle');
  const autoplay = new IntersectionObserver(([entry]) => {
    const h = entry.boundingClientRect.height, vh = window.innerHeight;
    const need = h > .85 * vh ? Math.min(.35, .45 * vh / h) : .35;
    if (entry.intersectionRatio >= need - 1e-3) {
      if (!doorInView && !doorArm) {
        doorArm = setTimeout(() => {
          doorArm = 0;
          // Re-measure: a late callback during a layout shift must not start the demo.
          const r = demo.getBoundingClientRect();
          const shown = Math.max(0, Math.min(window.innerHeight * .92, r.bottom) - Math.max(56, r.top)) / Math.max(1, r.height);
          if (shown < need - 1e-3) return;
          doorInView = true;
          startDoorLoop(true);
        }, 120);
      }
      return;
    }
    clearTimeout(doorArm);
    doorArm = 0;
    if (doorInView && entry.intersectionRatio < .05) {
      doorInView = false;
      cancelAnimationFrame(state.simAnimId);
      state.simAnimId = null;
      if (demo.dataset.motion === 'run') markDoor('pause');
    }
  }, { rootMargin: '-56px 0px -8% 0px', threshold: [0, .05, .1, .15, .2, .25, .3, .35, .5] });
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
  // Only data and representations use tab panels (Acts III and IV).
  initActFolios();
  initActRail();
  window.addEventListener('mm:langchange', renderEvalOverview);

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

  // Sticky TOC scrollspy (always visible ≥ 960 px, R6b §C.2) + mobile bottom sheet.
  // Section links sit at the top level; Acts III/IV parts sit in .toc-sublist.
  const masthead = document.getElementById('masthead');
  const tocAside = document.getElementById('tocAside');
  const tocLinks = Array.from(document.querySelectorAll('#tocList > li > a'));
  const tocSubLinks = Array.from(document.querySelectorAll('#tocList .toc-sublist a'));
  const tocGroupLabels = Array.from(document.querySelectorAll('#tocList > li.toc-group-label'));
  const tocIds = tocLinks.map(link => link.hash.slice(1));
  const tocEls = tocIds.map(id => document.getElementById(id)).filter(Boolean);

  const progBar = document.getElementById('tocProgressBar');
  const progPct = document.getElementById('tocProgressPct');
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
    // Same act grouping as the desktop TOC.
    document.querySelectorAll('#tocList > li').forEach(srcLi => {
      const li = document.createElement('li');
      if (srcLi.classList.contains('toc-group-label')) {
        li.className = 'mobile-toc-group';
        li.textContent = srcLi.textContent;
        mobileTocList.appendChild(li);
        return;
      }
      const src = srcLi.querySelector(':scope > a');
      if (!src) return;
      if (srcLi.classList.contains('toc-divider')) li.className = 'mobile-toc-divider';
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

  // TOC jumps: the same settle-and-realign scroll as the act rail and part bars, so lazy
  // figures mounting mid-flight cannot leave the reader short of the target; parts of
  // Acts III/IV land below the stuck part bar.
  const tocJump = e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    const el = document.getElementById(a.hash.slice(1));
    if (!el) return;
    e.preventDefault();
    const st = ACT_FOLIO_STATE.find(s => s.panels.includes(el));
    const offset = st ? () => partbarOffset(st) : () => (parseFloat(cssVar('--nav-h')) || 56) + 28;
    r6ScrollTo(el, offset);
    if (history.replaceState) history.replaceState(null, '', a.hash);
  };
  document.getElementById('tocList')?.addEventListener('click', tocJump);
  if (mobileTocList) mobileTocList.addEventListener('click', tocJump);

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

  let lastTocFocus = null;
  function updateScrollUI() {
    const y = window.scrollY;
    if (masthead) masthead.classList.toggle('scrolled', y > 16);
    if (mobileTocBar) mobileTocBar.classList.toggle('visible', y > 80);

    const h = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = h > 0 ? Math.max(0, Math.min(1, y / h)) : 0;
    if (progBar) progBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (progPct) progPct.textContent = `${Math.round(ratio * 100)}%`;
    if (mobileTocProgress) mobileTocProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    if (mobileTocPct) mobileTocPct.textContent = `${Math.round(ratio * 100)}%`;

    // Pick the deepest heading that has crossed the top reading offset
    let activeId = tocIds[0];
    const threshold = y + READING_LINE;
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
    });

    // Act group label + open sublist for the current act; part highlight inside it.
    const activeAct = activeLink ? activeLink.dataset.act : null;
    tocGroupLabels.forEach(lbl => lbl.classList.toggle('is-act-active', !!activeAct && lbl.dataset.act === activeAct));
    tocLinks.forEach(a => {
      const li = a.parentElement;
      if (li.classList.contains('has-sub')) li.classList.toggle('is-open', a === activeLink);
    });
    let activeSub = null;
    if (activeLink && activeLink.parentElement.classList.contains('has-sub')) {
      activeLink.parentElement.querySelectorAll('.toc-sublist a').forEach(sa => {
        const el = document.getElementById(sa.hash.slice(1));
        if (el && el.getBoundingClientRect().top + y <= threshold) activeSub = sa;
      });
    }
    tocSubLinks.forEach(sa => {
      const on = sa === activeSub;
      if (on === sa.classList.contains('active')) return;
      sa.classList.toggle('active', on);
      if (on) sa.setAttribute('aria-current', 'location');
      else sa.removeAttribute('aria-current');
    });
    // Keep the highlighted entry inside the TOC's own scroll box.
    const focusLink = activeSub || activeLink;
    if (tocAside && focusLink && focusLink !== lastTocFocus) {
      lastTocFocus = focusLink;
      const bounds = tocAside.getBoundingClientRect();
      const link = focusLink.getBoundingClientRect();
      if (bounds.height > 0) {
        if (link.bottom > bounds.bottom - 8) tocAside.scrollTop += link.bottom - bounds.bottom + 40;
        else if (link.top < bounds.top + 8) tocAside.scrollTop -= bounds.top - link.top + 40;
      }
    }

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
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  init().then(() => {
    const qp = new URLSearchParams(window.location.search);
    // Always apply: several R6 copy keys have no inline English fallback in index.html.
    applyLanguage(qp.get('lang') === 'zh' ? 'zh' : 'en');
    // Dynamic tables and translations can shift the initial fragment target.
    const target = document.getElementById(location.hash.slice(1));
    if (target?.closest('.article-main')) {
      target.scrollIntoView({ block: target.id === 'industry-timeline' ? 'center' : 'start', behavior: 'instant' });
      updateScrollUI();
    }
  });
});
