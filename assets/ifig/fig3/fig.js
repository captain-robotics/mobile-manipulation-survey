/**
 * Fig. 3 — Coordination Mechanisms Across Functional Layers
 * Pure ES module, zero dependencies, Ora palette via CSS variables only.
 *
 * API:
 *   export function mount(container, { lang = 'en', imageSrc } = {})
 *   -> { setLang(lang), destroy() }
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function defaultImageSrc() {
  try {
    const url = import.meta.url;
    if (url.includes('/interactive-figs/')) {
      return new URL(
        '../../../../ProjectPage-site/mobile-manipulation-survey/assets/figs/coordination-mechanisms.webp',
        url
      ).href;
    }
  } catch {
    // fallback below
  }
  return './assets/figs/coordination-mechanisms.webp';
}

const COPY = {
  en: {
    ariaRoot: 'Interactive diagram of coordination mechanisms across Planning, Acting, and Controlling layers',
    play: 'Play cascade',
    pause: 'Pause',
    replay: 'Replay path',
    hint: 'Click any family to compose a path and trace its signal flow',
    goalAndScene: 'Goal and scene',
    subtask: 'Subtask',
    action: 'Action',
    wholeBodyCmds: 'Whole-body commands',
    possibleFlow: 'Possible information flow',
    agentGroup: 'Agent-based methods',
    layers: {
      planning: {
        name: 'Planning',
        sub: 'Task reasoning & planning',
        vignetteNote: 'Select next subtask: approach handle',
        vignetteAlt: 'Robot planning checklist: move to cabinet, locate top drawer, approach handle'
      },
      acting: {
        name: 'Acting',
        sub: 'Action generation',
        vignetteNote: 'Generate coordinated trajectory (t … t + n)',
        vignetteAlt: 'Policy generating coordinated base and hand trajectory from t to t+n toward cabinet handle'
      },
      controlling: {
        name: 'Controlling',
        sub: 'Real-time control',
        vignetteNote: 'Track hand & base targets under feedback',
        vignetteAlt: 'Controller turning target motion and robot state into whole-body hand and base commands'
      }
    },
    families: {
      explicit: {
        title: 'Explicit planning',
        short: 'Explicit planning',
        desc: 'Searches or optimizes over skill sequences and spatial parameters using task goal and state to pick the next subtask.'
      },
      llm_planner: {
        title: 'LLM as Planner',
        short: 'LLM as Planner',
        desc: 'Uses an LLM to interpret the task goal and scene observation, deciding which navigation or manipulation subtask runs next.'
      },
      code_policy: {
        title: 'Code as Policy',
        short: 'Code as Policy',
        desc: 'Uses an LLM with callable tools to write an executable program encoding conditions that link movement to manipulation.'
      },
      visuomotor: {
        title: 'Visuomotor policies',
        short: 'Visuomotor',
        desc: 'Maps visual observations (and optionally a language instruction) directly to a coordinated base-and-arm action chunk.'
      },
      vla: {
        title: 'VLAs',
        short: 'VLAs',
        desc: 'Uses a vision-language backbone (VLM) conditioned on observation and instruction to guide an action expert producing an action chunk.'
      },
      wam: {
        title: 'WAMs',
        short: 'WAMs',
        desc: 'Pairs a world model predicting future frames with an action expert (optionally conditioned on the world model) to produce an action chunk.'
      },
      llm_act: {
        title: 'LLMs',
        short: 'LLMs',
        desc: 'Conditions an LLM directly on current observation and instruction to emit a motion target or short action chunk.'
      },
      mb_wbc: {
        title: 'Model-based WBC',
        short: 'Model-based WBC',
        desc: 'Solves whole-body commands from robot state and target motion using an explicit robot model, joint limits, and task priorities.'
      },
      learned_wbc: {
        title: 'Learned WBC',
        short: 'Learned WBC',
        desc: 'Maps robot state and target motion to whole-body commands via a unified learned policy or cooperative limb and base policies.'
      },
      hybrid_wbc: {
        title: 'Model-based alloc. + learned loco.',
        short: 'Hybrid WBC',
        desc: 'Combines MPC using a fitted locomotion response model with a learned locomotion policy to output coordinated whole-body commands.'
      }
    },
    nodes: {
      taskGoal: 'Task goal',
      state: 'State',
      obs: 'Observation',
      tools: 'Tools',
      planner: 'Planner',
      llm: 'LLM',
      nextSubtask: 'Next subtask',
      program: 'Program',
      instr: 'Instruction',
      visuomotorPolicy: 'Visuomotor policy',
      vlm: 'VLM',
      actionExpert: 'Action expert',
      worldModel: 'World model',
      futureFrames: 'Future frames',
      actionChunk: 'Action chunk',
      robotState: 'Robot state',
      targetMotion: 'Target motion',
      wbSolver: 'Whole-body solver',
      robotModel: 'Robot model',
      jointLimits: 'Joint limits',
      taskPriorities: 'Task priorities',
      wbPolicy: 'Whole-body policy',
      unifiedPolicy: 'Unified policy',
      orWord: 'or',
      coopPolicy: 'Cooperative policy',
      mpc: 'MPC',
      fittedResp1: 'Fitted locomotion',
      fittedResp2: 'response',
      cmdSpeed: 'Cmd. speed',
      locoSpeed: 'Loco-speed',
      locoPolicy: 'Loco policy',
      wbCmd: 'Whole-body cmd'
    }
  },
  zh: {
    ariaRoot: '移动操作各功能层协调机制交互图：规划、动作生成与实时控制',
    play: '播放级联',
    pause: '暂停',
    replay: '重播路径',
    hint: '点击任意方法族以组合跨层路径并追踪信号流',
    goalAndScene: '目标与场景',
    subtask: '子任务',
    action: '动作',
    wholeBodyCmds: '全身控制指令',
    possibleFlow: '可能的信息流',
    agentGroup: '基于智能体的方法',
    layers: {
      planning: {
        name: '规划',
        sub: '任务推理与规划',
        vignetteNote: '子任务规划：接近抽屉把手',
        vignetteAlt: '机器人规划任务清单：移动到柜子、定位顶层抽屉、接近把手'
      },
      acting: {
        name: '动作生成',
        sub: '动作生成',
        vignetteNote: '生成协调运动轨迹 (t … t + n)',
        vignetteAlt: '策略从 t 到 t+n 生成协调的底盘与手部运动轨迹'
      },
      controlling: {
        name: '实时控制',
        sub: '实时控制',
        vignetteNote: '在实时反馈下跟踪手部与底盘目标',
        vignetteAlt: '控制器根据目标运动和机器人状态输出全身指令'
      }
    },
    families: {
      explicit: {
        title: '显式规划',
        short: '显式规划',
        desc: '根据任务目标与环境状态进行搜索或优化，权衡移动与操作依赖并选择下一子任务。'
      },
      llm_planner: {
        title: '大模型作为规划器',
        short: '大模型规划器',
        desc: '由大模型结合任务目标与场景观测推理决策，调度下一步导航或操作子任务。'
      },
      code_policy: {
        title: '代码即策略',
        short: '代码即策略',
        desc: '大模型结合工具接口生成可执行程序，以显式条件连接移动与操作流程。'
      },
      visuomotor: {
        title: '视觉运动策略',
        short: '视觉运动策略',
        desc: '将视觉观测（及可选语言指令）直接映射为协调的底盘与机械臂动作块。'
      },
      vla: {
        title: 'VLA',
        short: 'VLA',
        desc: '由视觉语言主干（VLM）结合观测与指令引导动作专家，生成协调动作块。'
      },
      wam: {
        title: 'WAM',
        short: 'WAM',
        desc: '结合预测未来帧的世界模型与动作专家（世界模型可作为条件输入）生成动作块。'
      },
      llm_act: {
        title: '大模型',
        short: '大模型',
        desc: '直接以当前观测与指令驱动大模型输出运动目标或短时动作块。'
      },
      mb_wbc: {
        title: '基于模型的 WBC',
        short: '基于模型 WBC',
        desc: '结合机器人模型、关节限位与任务优先级，在全身求解器中计算全身控制指令。'
      },
      learned_wbc: {
        title: '学习式 WBC',
        short: '学习式 WBC',
        desc: '通过统一全身策略或协同策略，将机器人状态与目标运动映射为全身控制指令。'
      },
      hybrid_wbc: {
        title: '基于模型的分配 + 学习式移动',
        short: '混合式 WBC',
        desc: '在 MPC 中嵌入拟合的移动响应模型并与学习式移动策略配合，输出协调全身指令。'
      }
    },
    nodes: {
      taskGoal: '任务目标',
      state: '状态',
      obs: '观测',
      tools: '工具',
      planner: '规划器',
      llm: '大模型',
      nextSubtask: '下一子任务',
      program: '可执行程序',
      instr: '指令',
      visuomotorPolicy: '视觉运动策略',
      vlm: 'VLM',
      actionExpert: '动作专家',
      worldModel: '世界模型',
      futureFrames: '未来帧',
      actionChunk: '动作块',
      robotState: '机器人状态',
      targetMotion: '目标运动',
      wbSolver: '全身求解器',
      robotModel: '机器人模型',
      jointLimits: '关节限位',
      taskPriorities: '任务优先级',
      wbPolicy: '全身策略',
      unifiedPolicy: '统一策略',
      orWord: '或',
      coopPolicy: '协同策略',
      mpc: 'MPC',
      fittedResp1: '拟合的移动',
      fittedResp2: '响应曲线',
      cmdSpeed: '指令速度',
      locoSpeed: '移动速度',
      locoPolicy: '移动策略',
      wbCmd: '全身指令'
    }
  }
};

const LAYER_ORDER = ['planning', 'acting', 'controlling'];

const LAYER_FAMILIES = {
  planning: ['explicit', 'llm_planner', 'code_policy'],
  acting: ['visuomotor', 'vla', 'wam', 'llm_act'],
  controlling: ['mb_wbc', 'learned_wbc', 'hybrid_wbc']
};

const VIGNETTE_CROPS = {
  planning: { x: 15, y: 35 },
  acting: { x: 15, y: 555 },
  controlling: { x: 15, y: 1070 }
};

const CASCADE_PRESETS = [
  { planning: 'explicit', acting: 'visuomotor', controlling: 'mb_wbc' },
  { planning: 'llm_planner', acting: 'vla', controlling: 'learned_wbc' },
  { planning: 'code_policy', acting: 'wam', controlling: 'hybrid_wbc' },
  { planning: 'llm_planner', acting: 'llm_act', controlling: 'mb_wbc' }
];

function svgEl(tag, attrs = {}, text) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildMarkerDefs(uid) {
  const defs = svgEl('defs');
  const mk = (id, cls) => {
    const m = svgEl('marker', {
      id: `${uid}-${id}`,
      viewBox: '0 0 8 8',
      refX: '6.5',
      refY: '4',
      markerWidth: '5.5',
      markerHeight: '5.5',
      orient: 'auto-start-reverse'
    });
    m.appendChild(svgEl('path', { d: 'M1 1.5 L6.5 4 L1 6.5 Z', class: cls }));
    return m;
  };
  const mWire = mk('arr', '');
  mWire.firstChild.setAttribute('fill', 'currentColor');
  defs.appendChild(mWire);
  return defs;
}

function addArrowPath(svg, d, { dashed = false, markerId, flow = true } = {}) {
  const wire = svgEl('path', {
    d,
    class: dashed ? 'f3-wire f3-wire-dash' : 'f3-wire',
    'marker-end': markerId ? `url(#${markerId})` : ''
  });
  if (!markerId) wire.removeAttribute('marker-end');
  svg.appendChild(wire);
  if (flow) {
    svg.appendChild(svgEl('path', { d, class: 'f3-flow' }));
  }
}

function addBox(svg, { x, y, w, h, rx = 5, cls, labelKey, txtCls = 'f3-svg-txt', staticText }) {
  svg.appendChild(svgEl('rect', { x, y, width: w, height: h, rx, class: cls }));
  const t = svgEl('text', {
    x: x + w / 2,
    y: y + h / 2,
    class: txtCls
  });
  if (labelKey) t.dataset.nodeKey = labelKey;
  if (staticText !== undefined) t.textContent = staticText;
  svg.appendChild(t);
}

/** Build the faithful internal SVG block diagram for each of the 10 method families */
function buildFamilyDiagramSvg(familyId, uid) {
  const mid = `${uid}-arr`;

  if (familyId === 'explicit' || familyId === 'llm_planner' || familyId === 'code_policy') {
    const svg = svgEl('svg', { viewBox: '0 0 216 140', class: 'f3-card-svg', 'aria-hidden': 'true' });
    svg.style.color = 'var(--f3-wire)';
    svg.appendChild(buildMarkerDefs(uid));

    const in2Key = familyId === 'explicit' ? 'state' : familyId === 'llm_planner' ? 'obs' : 'tools';
    const modelKey = familyId === 'explicit' ? 'planner' : 'llm';
    const outKey = familyId === 'code_policy' ? 'program' : 'nextSubtask';

    addBox(svg, { x: 8, y: 8, w: 94, h: 26, cls: 'f3-svg-pill f3-node-in', labelKey: 'taskGoal' });
    addBox(svg, { x: 114, y: 8, w: 94, h: 26, cls: 'f3-svg-pill f3-node-in', labelKey: in2Key });

    // Converging input wires -> model
    addArrowPath(svg, 'M 55 34 L 55 46 L 108 46 L 108 58', { markerId: mid });
    addArrowPath(svg, 'M 161 34 L 161 46 L 108 46 L 108 58', { markerId: mid });

    addBox(svg, {
      x: 42, y: 60, w: 132, h: 30, rx: 6,
      cls: 'f3-svg-model f3-node-model',
      labelKey: modelKey,
      txtCls: 'f3-svg-txt f3-svg-txt-model'
    });

    // Model -> Output
    addArrowPath(svg, 'M 108 90 L 108 107', { markerId: mid });
    addBox(svg, { x: 46, y: 109, w: 124, h: 26, cls: 'f3-svg-pill f3-node-out', labelKey: outKey });
    return svg;
  }

  if (familyId === 'visuomotor' || familyId === 'llm_act') {
    const svg = svgEl('svg', { viewBox: '0 0 184 166', class: 'f3-card-svg', 'aria-hidden': 'true' });
    svg.style.color = 'var(--f3-wire)';
    svg.appendChild(buildMarkerDefs(uid));

    addBox(svg, { x: 4, y: 6, w: 85, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'obs', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 95, y: 6, w: 85, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'instr', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

    // Solid observation + dashed (visuomotor) or solid (llm_act) instruction into inner frame
    addArrowPath(svg, 'M 46 30 L 46 40 L 92 40 L 92 49', { markerId: mid });
    addArrowPath(svg, 'M 138 30 L 138 40 L 92 40 L 92 49', {
      dashed: familyId === 'visuomotor',
      markerId: mid
    });

    svg.appendChild(svgEl('rect', { x: 6, y: 51, width: 172, height: 68, rx: 7, class: 'f3-svg-frame' }));
    addBox(svg, {
      x: 20, y: 71, w: 144, h: 28, rx: 5,
      cls: 'f3-svg-model f3-node-model',
      labelKey: familyId === 'visuomotor' ? 'visuomotorPolicy' : 'llm',
      txtCls: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm'
    });

    addArrowPath(svg, 'M 92 99 L 92 134', { markerId: mid });
    addBox(svg, { x: 32, y: 136, w: 120, h: 24, cls: 'f3-svg-pill f3-node-out', labelKey: 'actionChunk', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    return svg;
  }

  if (familyId === 'vla') {
    const svg = svgEl('svg', { viewBox: '0 0 184 166', class: 'f3-card-svg', 'aria-hidden': 'true' });
    svg.style.color = 'var(--f3-wire)';
    svg.appendChild(buildMarkerDefs(uid));

    addBox(svg, { x: 4, y: 6, w: 85, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'obs', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 95, y: 6, w: 85, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'instr', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

    addArrowPath(svg, 'M 46 30 L 46 40 L 92 40 L 92 49', { markerId: mid });
    addArrowPath(svg, 'M 138 30 L 138 40 L 92 40 L 92 49', { markerId: mid });

    svg.appendChild(svgEl('rect', { x: 6, y: 51, width: 172, height: 68, rx: 7, class: 'f3-svg-frame' }));
    addBox(svg, {
      x: 24, y: 56, w: 136, h: 22, rx: 5,
      cls: 'f3-svg-model f3-node-model',
      labelKey: 'vlm',
      txtCls: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm'
    });
    addArrowPath(svg, 'M 92 78 L 92 90', { markerId: mid });
    addBox(svg, {
      x: 24, y: 92, w: 136, h: 22, rx: 5,
      cls: 'f3-svg-model f3-node-model',
      labelKey: 'actionExpert',
      txtCls: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm'
    });

    addArrowPath(svg, 'M 92 114 L 92 134', { markerId: mid });
    addBox(svg, { x: 32, y: 136, w: 120, h: 24, cls: 'f3-svg-pill f3-node-out', labelKey: 'actionChunk', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    return svg;
  }

  if (familyId === 'wam') {
    const svg = svgEl('svg', { viewBox: '0 0 184 166', class: 'f3-card-svg', 'aria-hidden': 'true' });
    svg.style.color = 'var(--f3-wire)';
    svg.appendChild(buildMarkerDefs(uid));

    addBox(svg, { x: 4, y: 6, w: 85, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'obs', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 95, y: 6, w: 85, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'instr', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

    addArrowPath(svg, 'M 46 30 L 46 40 L 92 40 L 92 49', { markerId: mid });
    addArrowPath(svg, 'M 138 30 L 138 40 L 92 40 L 92 49', { markerId: mid });

    svg.appendChild(svgEl('rect', { x: 6, y: 51, width: 172, height: 68, rx: 7, class: 'f3-svg-frame' }));

    // Dashed conditioning link: World model -> up -> over -> down -> Action expert (exact paper figure arrow)
    addArrowPath(svg, 'M 49 74 L 49 62 L 135 62 L 135 72', { dashed: true, markerId: mid });

    addBox(svg, {
      x: 11, y: 74, w: 77, h: 26, rx: 5,
      cls: 'f3-svg-model f3-node-model',
      labelKey: 'worldModel',
      txtCls: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm'
    });
    addBox(svg, {
      x: 96, y: 74, w: 77, h: 26, rx: 5,
      cls: 'f3-svg-model f3-node-model',
      labelKey: 'actionExpert',
      txtCls: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm'
    });

    addArrowPath(svg, 'M 49 100 L 49 134', { markerId: mid });
    addArrowPath(svg, 'M 135 100 L 135 134', { markerId: mid });

    addBox(svg, { x: 4, y: 136, w: 85, h: 24, cls: 'f3-svg-pill f3-node-out', labelKey: 'futureFrames', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 95, y: 136, w: 85, h: 24, cls: 'f3-svg-pill f3-node-out', labelKey: 'actionChunk', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    return svg;
  }

  if (familyId === 'mb_wbc') {
    const svg = svgEl('svg', { viewBox: '0 0 246 168', class: 'f3-card-svg', 'aria-hidden': 'true' });
    svg.style.color = 'var(--f3-wire)';
    svg.appendChild(buildMarkerDefs(uid));

    addBox(svg, { x: 4, y: 6, w: 84, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'robotState', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 94, y: 6, w: 92, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'targetMotion', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

    addArrowPath(svg, 'M 46 30 L 46 39 L 70 39 L 70 46', { markerId: mid });
    addArrowPath(svg, 'M 140 30 L 140 39 L 70 39 L 70 46', { markerId: mid });

    // Whole-body solver frame
    svg.appendChild(svgEl('rect', { x: 6, y: 48, width: 126, height: 114, rx: 7, class: 'f3-svg-frame f3-node-model' }));
    const head = svgEl('text', { x: 69, y: 61, class: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm' });
    head.dataset.nodeKey = 'wbSolver';
    svg.appendChild(head);

    addBox(svg, { x: 14, y: 72, w: 110, h: 21, rx: 4, cls: 'f3-svg-model', labelKey: 'robotModel', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 14, y: 97, w: 110, h: 21, rx: 4, cls: 'f3-svg-model', labelKey: 'jointLimits', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 14, y: 122, w: 110, h: 21, rx: 4, cls: 'f3-svg-model', labelKey: 'taskPriorities', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    svg.appendChild(svgEl('text', { x: 69, y: 152, class: 'f3-svg-txt f3-svg-txt-sm' }, '…'));

    // Output arrow & pill
    addArrowPath(svg, 'M 132 105 L 145 105', { markerId: mid });
    addBox(svg, { x: 147, y: 92, w: 95, h: 26, cls: 'f3-svg-pill f3-node-out', labelKey: 'wbCmd', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    return svg;
  }

  if (familyId === 'learned_wbc') {
    const svg = svgEl('svg', { viewBox: '0 0 246 168', class: 'f3-card-svg', 'aria-hidden': 'true' });
    svg.style.color = 'var(--f3-wire)';
    svg.appendChild(buildMarkerDefs(uid));

    addBox(svg, { x: 4, y: 6, w: 84, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'robotState', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 94, y: 6, w: 92, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'targetMotion', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

    addArrowPath(svg, 'M 46 30 L 46 39 L 70 39 L 70 46', { markerId: mid });
    addArrowPath(svg, 'M 140 30 L 140 39 L 70 39 L 70 46', { markerId: mid });

    // Whole-body policy frame
    svg.appendChild(svgEl('rect', { x: 6, y: 48, width: 126, height: 114, rx: 7, class: 'f3-svg-frame f3-node-model' }));
    const head = svgEl('text', { x: 69, y: 61, class: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm' });
    head.dataset.nodeKey = 'wbPolicy';
    svg.appendChild(head);

    addBox(svg, { x: 14, y: 76, w: 110, h: 24, rx: 4, cls: 'f3-svg-model', labelKey: 'unifiedPolicy', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    const orTxt = svgEl('text', { x: 69, y: 112, class: 'f3-svg-txt f3-svg-txt-muted' });
    orTxt.dataset.nodeKey = 'orWord';
    svg.appendChild(orTxt);
    addBox(svg, { x: 14, y: 124, w: 110, h: 24, rx: 4, cls: 'f3-svg-model', labelKey: 'coopPolicy', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

    addArrowPath(svg, 'M 132 105 L 145 105', { markerId: mid });
    addBox(svg, { x: 147, y: 92, w: 95, h: 26, cls: 'f3-svg-pill f3-node-out', labelKey: 'wbCmd', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    return svg;
  }

  // hybrid_wbc: Model-based alloc. + learned loco.
  const svg = svgEl('svg', { viewBox: '0 0 264 168', class: 'f3-card-svg', 'aria-hidden': 'true' });
  svg.style.color = 'var(--f3-wire)';
  svg.appendChild(buildMarkerDefs(uid));

  addBox(svg, { x: 4, y: 6, w: 86, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'robotState', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
  addBox(svg, { x: 96, y: 6, w: 94, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'targetMotion', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

  addArrowPath(svg, 'M 47 30 L 47 39 L 76 39 L 76 46', { markerId: mid });
  addArrowPath(svg, 'M 143 30 L 143 39 L 76 39 L 76 46', { markerId: mid });

  // MPC outer container
  svg.appendChild(svgEl('rect', { x: 6, y: 48, width: 138, height: 114, rx: 7, class: 'f3-svg-frame f3-node-model' }));
  const mpcHead = svgEl('text', { x: 75, y: 60, class: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm' });
  mpcHead.dataset.nodeKey = 'mpc';
  svg.appendChild(mpcHead);
  svg.appendChild(svgEl('line', { x1: 6, y1: 69, x2: 144, y2: 69, class: 'f3-wire', opacity: '0.45' }));

  // Inner fitted locomotion response chart box
  svg.appendChild(svgEl('rect', { x: 12, y: 73, width: 126, height: 84, rx: 5, class: 'f3-svg-model' }));
  const resp1 = svgEl('text', { x: 75, y: 82, class: 'f3-svg-txt f3-svg-txt-model', 'font-size': '8.8' });
  resp1.dataset.nodeKey = 'fittedResp1';
  svg.appendChild(resp1);
  const resp2 = svgEl('text', { x: 75, y: 92, class: 'f3-svg-txt f3-svg-txt-model', 'font-size': '8.8' });
  resp2.dataset.nodeKey = 'fittedResp2';
  svg.appendChild(resp2);

  // Step response plot
  svg.appendChild(svgEl('path', { d: 'M 20 102 L 20 126 L 130 126', class: 'f3-mpc-axis' }));
  svg.appendChild(svgEl('path', { d: 'M 22 123 L 44 123 L 44 106 L 124 106', class: 'f3-mpc-cmd' }));
  svg.appendChild(svgEl('path', { d: 'M 22 123 L 48 123 C 62 123 66 107 92 106 L 124 106', class: 'f3-mpc-loco' }));
  svg.appendChild(svgEl('text', { x: 126, y: 121, class: 'f3-svg-txt f3-svg-txt-muted', 'font-size': '8.5' }, 't'));

  // Plot legend
  svg.appendChild(svgEl('line', { x1: 22, y1: 137, x2: 42, y2: 137, class: 'f3-mpc-cmd' }));
  const legCmd = svgEl('text', { x: 47, y: 137, class: 'f3-svg-txt', 'text-anchor': 'start', 'font-size': '8.5' });
  legCmd.style.textAnchor = 'start';
  legCmd.dataset.nodeKey = 'cmdSpeed';
  svg.appendChild(legCmd);

  svg.appendChild(svgEl('line', { x1: 22, y1: 149, x2: 42, y2: 149, class: 'f3-mpc-loco' }));
  const legLoco = svgEl('text', { x: 47, y: 149, class: 'f3-svg-txt', 'text-anchor': 'start', 'font-size': '8.5' });
  legLoco.style.textAnchor = 'start';
  legLoco.dataset.nodeKey = 'locoSpeed';
  svg.appendChild(legLoco);

  // MPC -> Loco policy -> Whole-body cmd + MPC -> Whole-body cmd
  addArrowPath(svg, 'M 144 65 L 166 65', { markerId: mid });
  addBox(svg, {
    x: 168, y: 52, w: 90, h: 26, rx: 5,
    cls: 'f3-svg-model f3-node-model',
    labelKey: 'locoPolicy',
    txtCls: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm'
  });

  addArrowPath(svg, 'M 213 78 L 213 107', { markerId: mid });
  addArrowPath(svg, 'M 144 122 L 162 122', { markerId: mid });
  addBox(svg, { x: 164, y: 109, w: 96, h: 26, cls: 'f3-svg-pill f3-node-out', labelKey: 'wbCmd', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
  return svg;
}

function buildSpineArrowSvg(uid, { dashed = false } = {}) {
  const svg = svgEl('svg', { viewBox: '0 0 24 22', width: '24', height: '22', 'aria-hidden': 'true' });
  svg.style.color = 'var(--f3-wire)';
  svg.appendChild(buildMarkerDefs(uid));
  addArrowPath(svg, 'M 12 1 L 12 19', { dashed, markerId: `${uid}-arr` });
  return svg;
}

function buildBridgeSvg(uid) {
  const svg = svgEl('svg', { viewBox: '0 0 146 36', class: 'f3-bridge-svg', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  svg.style.color = 'var(--f3-wire)';
  svg.appendChild(buildMarkerDefs(uid));
  addArrowPath(svg, 'M 73 0 L 73 34', { dashed: true, markerId: `${uid}-arr` });
  return svg;
}

function buildVignetteSvg(layerId, imageSrc) {
  const crop = VIGNETTE_CROPS[layerId];
  const svg = svgEl('svg', {
    viewBox: '0 0 500 410',
    class: 'f3-vignette-svg',
    role: 'img'
  });
  const img = svgEl('image', {
    href: imageSrc,
    x: -crop.x,
    y: -crop.y,
    width: 2600,
    height: 1529,
    preserveAspectRatio: 'none'
  });
  svg.appendChild(img);
  return svg;
}

export function mount(container, { lang = 'en', imageSrc } = {}) {
  const resolvedImageSrc = imageSrc || defaultImageSrc();
  const uid = `f3-${Math.random().toString(36).slice(2, 8)}`;
  const reducedMotionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');

  const state = {
    lang: lang === 'zh' ? 'zh' : 'en',
    selected: { planning: 'llm_planner', acting: 'vla', controlling: 'mb_wbc' },
    focusedLayer: 'planning',
    focusedFamily: 'llm_planner',
    playing: !reducedMotionMq.matches,
    visible: true,
    presetIdx: 1,
    activeStage: null,
    activeBridge: null,
    hoverFamily: null
  };

  const timers = new Set();
  function schedule(fn, ms) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  }
  function clearTimers() {
    for (const id of timers) window.clearTimeout(id);
    timers.clear();
  }

  // Root container
  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'ifig-fig3';
  root.setAttribute('role', 'group');

  // Toolbar
  const toolbar = document.createElement('div');
  toolbar.className = 'f3-toolbar';

  const routeBar = document.createElement('div');
  routeBar.className = 'f3-route';
  routeBar.setAttribute('aria-live', 'polite');

  const routeChips = {};
  LAYER_ORDER.forEach((layerId, i) => {
    const chip = document.createElement('span');
    chip.className = 'f3-route-chip';
    chip.dataset.layer = layerId;
    const dot = document.createElement('span');
    dot.className = `f3-dot is-${layerId[0]}`;
    dot.setAttribute('aria-hidden', 'true');
    const txt = document.createElement('span');
    chip.append(dot, txt);
    routeChips[layerId] = { chip, txt };
    routeBar.appendChild(chip);
    if (i < LAYER_ORDER.length - 1) {
      const sep = document.createElement('span');
      sep.className = 'f3-route-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '→';
      routeBar.appendChild(sep);
    }
  });

  const controls = document.createElement('div');
  controls.className = 'f3-controls';

  const btnPlay = document.createElement('button');
  btnPlay.type = 'button';
  btnPlay.className = 'f3-ctrl-btn is-primary';
  btnPlay.innerHTML = `
    <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="6,4 20,12 6,20"/>
    </svg>
    <span></span>
  `;

  const btnReplay = document.createElement('button');
  btnReplay.type = 'button';
  btnReplay.className = 'f3-ctrl-btn icon-only';
  btnReplay.innerHTML = `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>
    </svg>
  `;

  controls.append(btnPlay, btnReplay);
  toolbar.append(routeBar, controls);
  root.appendChild(toolbar);

  // Main Diagram
  const diagram = document.createElement('div');
  diagram.className = 'f3-diagram';

  const bandEls = {};
  const familyEls = {};
  const mobTabEls = {};
  const vignetteSvgs = {};
  const vignetteNotes = {};
  const layerHeadEls = {};
  const layerSubEls = {};
  const bridgeEls = {};
  let goalSignalEl;
  let goalIoEl;
  let cmdSignalEl;
  let cmdIoEl;
  let legendTextEl;
  let agentGroupHeadEl;

  function createFamilyCard(layerId, familyId, { isSub = false } = {}) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = isSub ? 'f3-family is-sub' : 'f3-family';
    btn.dataset.layer = layerId;
    btn.dataset.family = familyId;

    const head = document.createElement('div');
    head.className = 'f3-fam-head';
    const pip = document.createElement('span');
    pip.className = 'f3-fam-pip';
    pip.setAttribute('aria-hidden', 'true');
    const titleSpan = document.createElement('span');
    head.append(pip, titleSpan);

    const body = document.createElement('div');
    body.className = 'f3-fam-body';
    const svg = buildFamilyDiagramSvg(familyId, `${uid}-${familyId}`);
    body.appendChild(svg);

    btn.append(head, body);

    btn.addEventListener('click', () => {
      state.playing = false;
      state.hoverFamily = null;
      state.selected[layerId] = familyId;
      state.focusedLayer = layerId;
      state.focusedFamily = familyId;
      updateUi();
      triggerCascadeFrom(layerId);
    });

    btn.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || !finePointerMq.matches) return;
      state.hoverFamily = { layerId, familyId };
      if (!reducedMotionMq.matches) {
        btn.classList.add('is-flowing', 'is-phase-in', 'is-phase-model', 'is-phase-out');
      }
      renderReadout(layerId, familyId);
    });

    btn.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (state.hoverFamily && state.hoverFamily.familyId === familyId) {
        state.hoverFamily = null;
        if (state.activeStage !== layerId || state.selected[layerId] !== familyId) {
          btn.classList.remove('is-flowing', 'is-phase-in', 'is-phase-model', 'is-phase-out');
        }
        renderReadout(state.focusedLayer, state.focusedFamily);
      }
    });

    familyEls[familyId] = { btn, titleSpan, svg, layerId };
    return btn;
  }

  LAYER_ORDER.forEach((layerId) => {
    const band = document.createElement('section');
    band.className = 'f3-band';
    band.dataset.layer = layerId;
    bandEls[layerId] = band;

    // 1. Left vignette
    const vig = document.createElement('div');
    vig.className = 'f3-vignette';
    const vigFrame = document.createElement('div');
    vigFrame.className = 'f3-vignette-frame';
    const vigSvg = buildVignetteSvg(layerId, resolvedImageSrc);
    vignetteSvgs[layerId] = vigSvg;
    vigFrame.appendChild(vigSvg);
    const vigNote = document.createElement('div');
    vigNote.className = 'f3-vignette-note';
    vignetteNotes[layerId] = vigNote;
    vig.append(vigFrame, vigNote);

    // 2. Center spine
    const spine = document.createElement('div');
    spine.className = 'f3-spine';

    if (layerId === 'planning') {
      goalIoEl = document.createElement('div');
      goalIoEl.className = 'f3-spine-io';
      goalSignalEl = document.createElement('div');
      goalSignalEl.className = 'f3-spine-signal';
      goalIoEl.append(goalSignalEl, buildSpineArrowSvg(`${uid}-goal`));
      spine.appendChild(goalIoEl);
    }

    const layerBox = document.createElement('div');
    layerBox.className = 'f3-layer-box';
    const lHead = document.createElement('div');
    lHead.className = 'f3-layer-head';
    const lSub = document.createElement('div');
    lSub.className = 'f3-layer-sub';
    layerHeadEls[layerId] = lHead;
    layerSubEls[layerId] = lSub;
    layerBox.append(lHead, lSub);
    spine.appendChild(layerBox);

    if (layerId === 'controlling') {
      cmdIoEl = document.createElement('div');
      cmdIoEl.className = 'f3-spine-io';
      cmdSignalEl = document.createElement('div');
      cmdSignalEl.className = 'f3-spine-signal';
      cmdIoEl.append(buildSpineArrowSvg(`${uid}-cmd`), cmdSignalEl);
      spine.appendChild(cmdIoEl);

      const legend = document.createElement('div');
      legend.className = 'f3-legend';
      const legSvg = svgEl('svg', { viewBox: '0 0 28 10', width: '24', height: '9', 'aria-hidden': 'true' });
      legSvg.style.color = 'var(--f3-wire)';
      legSvg.appendChild(buildMarkerDefs(`${uid}-leg`));
      addArrowPath(legSvg, 'M 1 5 L 24 5', { dashed: true, markerId: `${uid}-leg-arr`, flow: false });
      legendTextEl = document.createElement('span');
      legend.append(legSvg, legendTextEl);
      spine.appendChild(legend);
    }

    // 3. Right methods column
    const methodsWrap = document.createElement('div');
    methodsWrap.className = 'f3-methods-wrap';

    const rail = document.createElement('div');
    rail.className = 'f3-rail';
    rail.setAttribute('aria-hidden', 'true');
    methodsWrap.appendChild(rail);

    // Mobile family selector tabs
    const mobTabs = document.createElement('div');
    mobTabs.className = 'f3-mob-tabs';
    mobTabs.setAttribute('role', 'tablist');
    LAYER_FAMILIES[layerId].forEach((fid) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'f3-mob-tab';
      tab.setAttribute('role', 'tab');
      tab.dataset.layer = layerId;
      tab.dataset.family = fid;
      tab.addEventListener('click', () => {
        state.playing = false;
        state.selected[layerId] = fid;
        state.focusedLayer = layerId;
        state.focusedFamily = fid;
        updateUi();
        triggerCascadeFrom(layerId);
      });
      mobTabEls[fid] = tab;
      mobTabs.appendChild(tab);
    });
    methodsWrap.appendChild(mobTabs);

    if (layerId === 'planning') {
      const grid = document.createElement('div');
      grid.className = 'f3-grid-planning';
      grid.appendChild(createFamilyCard('planning', 'explicit'));

      const agentGroup = document.createElement('div');
      agentGroup.className = 'f3-agent-group';
      agentGroupHeadEl = document.createElement('div');
      agentGroupHeadEl.className = 'f3-agent-group-head';
      const agentCols = document.createElement('div');
      agentCols.className = 'f3-agent-cols';
      agentCols.append(
        createFamilyCard('planning', 'llm_planner', { isSub: true }),
        createFamilyCard('planning', 'code_policy', { isSub: true })
      );
      agentGroup.append(agentGroupHeadEl, agentCols);
      grid.appendChild(agentGroup);
      methodsWrap.appendChild(grid);
    } else if (layerId === 'acting') {
      const grid = document.createElement('div');
      grid.className = 'f3-grid-acting';
      LAYER_FAMILIES.acting.forEach((fid) => grid.appendChild(createFamilyCard('acting', fid)));
      methodsWrap.appendChild(grid);
    } else {
      const grid = document.createElement('div');
      grid.className = 'f3-grid-controlling';
      LAYER_FAMILIES.controlling.forEach((fid) => grid.appendChild(createFamilyCard('controlling', fid)));
      methodsWrap.appendChild(grid);
    }

    band.append(vig, spine, methodsWrap);
    diagram.appendChild(band);

    // Inter-layer bridge (Subtask / Action)
    if (layerId === 'planning' || layerId === 'acting') {
      const bridgeKey = layerId === 'planning' ? 'subtask' : 'action';
      const bridge = document.createElement('div');
      bridge.className = 'f3-bridge';
      bridge.dataset.bridge = bridgeKey;
      const cell = document.createElement('div');
      cell.className = 'f3-bridge-cell';
      const bSvg = buildBridgeSvg(`${uid}-br-${bridgeKey}`);
      const bLabel = document.createElement('span');
      bLabel.className = 'f3-bridge-label';
      cell.append(bSvg, bLabel);
      bridge.appendChild(cell);
      diagram.appendChild(bridge);
      bridgeEls[bridgeKey] = { bridge, label: bLabel };
    }
  });

  root.appendChild(diagram);

  // Editorial Readout Bar
  const readout = document.createElement('div');
  readout.className = 'f3-readout';
  readout.setAttribute('aria-live', 'polite');
  const readoutMain = document.createElement('div');
  readoutMain.className = 'f3-readout-main';
  const readoutKicker = document.createElement('span');
  readoutKicker.className = 'f3-readout-kicker';
  const readoutTitle = document.createElement('span');
  readoutTitle.className = 'f3-readout-title';
  const readoutDesc = document.createElement('span');
  readoutMain.append(readoutKicker, readoutTitle, readoutDesc);
  const readoutHint = document.createElement('span');
  readoutHint.className = 'f3-readout-hint';
  readout.append(readoutMain, readoutHint);
  root.appendChild(readout);

  container.appendChild(root);

  function renderReadout(layerId, familyId) {
    const t = COPY[state.lang];
    const fam = t.families[familyId];
    const lay = t.layers[layerId];
    readoutKicker.dataset.layer = layerId;
    readoutKicker.textContent = lay.name;
    readoutTitle.textContent = fam.title;
    readoutDesc.textContent = fam.desc;
    readoutHint.textContent = t.hint;
  }

  function applyTexts() {
    const t = COPY[state.lang];
    root.setAttribute('aria-label', t.ariaRoot);

    btnPlay.setAttribute('aria-pressed', String(state.playing));
    btnPlay.querySelector('span').textContent = state.playing ? t.pause : t.play;
    const playPoly = btnPlay.querySelector('svg');
    if (state.playing) {
      playPoly.innerHTML = '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>';
    } else {
      playPoly.innerHTML = '<polygon points="6,4 20,12 6,20"/>';
    }
    btnReplay.title = t.replay;
    btnReplay.setAttribute('aria-label', t.replay);

    goalSignalEl.textContent = t.goalAndScene;
    cmdSignalEl.textContent = t.wholeBodyCmds;
    legendTextEl.textContent = t.possibleFlow;
    agentGroupHeadEl.textContent = t.agentGroup;

    bridgeEls.subtask.label.textContent = t.subtask;
    bridgeEls.action.label.textContent = t.action;

    LAYER_ORDER.forEach((layerId) => {
      const l = t.layers[layerId];
      layerHeadEls[layerId].textContent = l.name;
      layerSubEls[layerId].textContent = l.sub;
      vignetteNotes[layerId].textContent = l.vignetteNote;
      vignetteSvgs[layerId].setAttribute('aria-label', l.vignetteAlt);
      routeChips[layerId].txt.textContent = t.families[state.selected[layerId]].short;
    });

    for (const [fid, entry] of Object.entries(familyEls)) {
      const f = t.families[fid];
      entry.titleSpan.textContent = f.title;
      mobTabEls[fid].textContent = f.short;
      entry.svg.querySelectorAll('[data-node-key]').forEach((node) => {
        const key = node.dataset.nodeKey;
        if (t.nodes[key]) node.textContent = t.nodes[key];
      });
    }

    const activeReadoutLayer = state.hoverFamily ? state.hoverFamily.layerId : state.focusedLayer;
    const activeReadoutFam = state.hoverFamily ? state.hoverFamily.familyId : state.focusedFamily;
    renderReadout(activeReadoutLayer, activeReadoutFam);
  }

  function clearFlowClasses() {
    Object.values(bandEls).forEach((b) => b.classList.remove('is-stage-active'));
    Object.values(routeChips).forEach(({ chip }) => chip.classList.remove('is-pulsing'));
    Object.values(bridgeEls).forEach(({ bridge }) => bridge.classList.remove('is-active', 'is-flowing'));
    goalIoEl.classList.remove('is-flowing');
    goalSignalEl.classList.remove('is-lit');
    cmdIoEl.classList.remove('is-flowing');
    cmdSignalEl.classList.remove('is-lit');
    for (const [fid, { btn }] of Object.entries(familyEls)) {
      if (state.hoverFamily && state.hoverFamily.familyId === fid) continue;
      btn.classList.remove('is-flowing', 'is-phase-in', 'is-phase-model', 'is-phase-out');
    }
  }

  function updateUi() {
    LAYER_ORDER.forEach((layerId) => {
      const selId = state.selected[layerId];
      LAYER_FAMILIES[layerId].forEach((fid) => {
        const isSel = fid === selId;
        const { btn } = familyEls[fid];
        btn.classList.toggle('is-selected', isSel);
        btn.classList.toggle('is-dim', !isSel);
        btn.classList.toggle('is-mob-hidden', !isSel);
        btn.setAttribute('aria-pressed', String(isSel));
        mobTabEls[fid].setAttribute('aria-selected', String(isSel));
      });
    });
    applyTexts();
  }

  /** Run a smooth downward signal cascade starting at startLayer */
  function triggerCascadeFrom(startLayer, { onComplete } = {}) {
    clearTimers();
    clearFlowClasses();

    if (reducedMotionMq.matches) {
      const fid = state.selected[startLayer];
      bandEls[startLayer].classList.add('is-stage-active');
      familyEls[fid].btn.classList.add('is-phase-in', 'is-phase-model', 'is-phase-out');
      return;
    }

    const startIdx = LAYER_ORDER.indexOf(startLayer);
    const stages = LAYER_ORDER.slice(startIdx);
    const stageDur = 1450;
    const bridgeDur = 420;

    let offset = 0;

    if (startLayer === 'planning') {
      goalIoEl.classList.add('is-flowing');
      goalSignalEl.classList.add('is-lit');
      offset = 240;
    }

    stages.forEach((layerId, i) => {
      const t0 = offset + i * (stageDur + bridgeDur);
      const fid = state.selected[layerId];

      schedule(() => {
        clearFlowClasses();
        state.activeStage = layerId;
        state.focusedLayer = layerId;
        state.focusedFamily = fid;
        if (layerId === 'planning') {
          goalIoEl.classList.add('is-flowing');
          goalSignalEl.classList.add('is-lit');
        }
        bandEls[layerId].classList.add('is-stage-active');
        routeChips[layerId].chip.classList.add('is-pulsing');
        const btn = familyEls[fid].btn;
        btn.classList.add('is-flowing', 'is-phase-in');
        if (!state.hoverFamily) renderReadout(layerId, fid);
      }, t0);

      schedule(() => {
        const btn = familyEls[fid].btn;
        btn.classList.add('is-phase-model');
      }, t0 + 440);

      schedule(() => {
        const btn = familyEls[fid].btn;
        btn.classList.add('is-phase-out');
      }, t0 + 960);

      if (layerId === 'planning' || layerId === 'acting') {
        const bridgeKey = layerId === 'planning' ? 'subtask' : 'action';
        schedule(() => {
          bridgeEls[bridgeKey].bridge.classList.add('is-active', 'is-flowing');
        }, t0 + stageDur - 120);
      } else {
        schedule(() => {
          cmdIoEl.classList.add('is-flowing');
          cmdSignalEl.classList.add('is-lit');
        }, t0 + stageDur - 120);
      }
    });

    const totalMs = offset + stages.length * (stageDur + bridgeDur) + 460;
    schedule(() => {
      state.activeStage = null;
      if (onComplete) onComplete();
    }, totalMs);
  }

  function runAutoplayCycle() {
    if (!state.playing || !state.visible || reducedMotionMq.matches) return;
    const preset = CASCADE_PRESETS[state.presetIdx % CASCADE_PRESETS.length];
    state.selected = { ...preset };
    state.focusedLayer = 'planning';
    state.focusedFamily = preset.planning;
    updateUi();
    triggerCascadeFrom('planning', {
      onComplete: () => {
        if (!state.playing || !state.visible || reducedMotionMq.matches) return;
        state.presetIdx = (state.presetIdx + 1) % CASCADE_PRESETS.length;
        schedule(runAutoplayCycle, 550);
      }
    });
  }

  btnPlay.addEventListener('click', () => {
    if (reducedMotionMq.matches) return;
    state.playing = !state.playing;
    applyTexts();
    if (state.playing) {
      runAutoplayCycle();
    } else {
      clearTimers();
      clearFlowClasses();
      state.activeStage = null;
    }
  });

  btnReplay.addEventListener('click', () => {
    state.playing = false;
    applyTexts();
    triggerCascadeFrom('planning');
  });

  // Pause autoplay when scrolled off screen
  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      state.visible = entry.isIntersecting;
      if (!state.visible) {
        clearTimers();
        clearFlowClasses();
      } else if (state.playing && !reducedMotionMq.matches) {
        runAutoplayCycle();
      }
    },
    { threshold: 0.15 }
  );
  io.observe(root);

  const onReducedMotionChange = (e) => {
    if (e.matches) {
      state.playing = false;
      clearTimers();
      clearFlowClasses();
      updateUi();
    }
  };
  reducedMotionMq.addEventListener('change', onReducedMotionChange);

  // Initial render
  updateUi();
  if (state.playing) {
    schedule(runAutoplayCycle, 350);
  } else {
    bandEls.planning.classList.add('is-stage-active');
    familyEls[state.selected.planning].btn.classList.add('is-phase-in', 'is-phase-model', 'is-phase-out');
  }

  return {
    setLang(nextLang) {
      state.lang = nextLang === 'zh' ? 'zh' : 'en';
      applyTexts();
    },
    destroy() {
      clearTimers();
      io.disconnect();
      reducedMotionMq.removeEventListener('change', onReducedMotionChange);
      container.innerHTML = '';
    }
  };
}
