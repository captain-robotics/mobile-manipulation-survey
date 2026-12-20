/**
 * Fig. 3 — Coordination Mechanisms Across Functional Layers (R1)
 * Pure ES module, zero dependencies, Ora palette via CSS variables only.
 * No autoplay: opens in full un-dimmed state; clicking any family or Replay
 * triggers one ~1800 ms signal pulse down the composed route.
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
    replay: 'Replay pulse',
    hint: 'Click any family to compose a path and trace its signal pulse',
    goalAndScene: 'Goal and scene',
    subtask: 'Subtask',
    action: 'Action',
    wholeBodyCmds: 'Whole-body commands',
    possibleFlow: 'Possible information flow',
    agentGroup: 'Agent-based methods',
    layerTabsAria: 'Select functional layer',
    layers: {
      planning: {
        name: 'Planning',
        sub: 'Task reasoning & planning',
        flowNote: 'Goal and scene → Planning → Subtask',
        vignetteNote: 'Select next subtask: approach handle',
        vignetteAlt: 'Robot planning checklist: move to cabinet, locate top drawer, approach handle'
      },
      acting: {
        name: 'Acting',
        sub: 'Action generation',
        flowNote: 'Subtask → Acting → Action',
        vignetteNote: 'Generate coordinated trajectory (t … t + n)',
        vignetteAlt: 'Policy generating coordinated base and hand trajectory from t to t+n toward cabinet handle'
      },
      controlling: {
        name: 'Controlling',
        sub: 'Real-time control',
        flowNote: 'Action → Controlling → Whole-body commands',
        vignetteNote: 'Track hand & base targets under feedback',
        vignetteAlt: 'Controller turning target motion and robot state into whole-body hand and base commands'
      }
    },
    families: {
      explicit: {
        title: 'Explicit planning',
        short: 'Explicit',
        desc: 'Searches or optimizes over skill sequences and spatial parameters using task goal and state to pick the next subtask.'
      },
      llm_planner: {
        title: 'LLM as Planner',
        short: 'LLM Planner',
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
        short: 'Model WBC',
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
    replay: '重播脉冲',
    hint: '点击任意方法族以组合跨层路径并触发单次信号脉冲',
    goalAndScene: '目标与场景',
    subtask: '子任务',
    action: '动作',
    wholeBodyCmds: '全身控制指令',
    possibleFlow: '可能的信息流',
    agentGroup: '基于智能体的方法',
    layerTabsAria: '选择功能层',
    layers: {
      planning: {
        name: '规划',
        sub: '任务推理与规划',
        flowNote: '目标与场景 → 规划 → 子任务',
        vignetteNote: '子任务规划：接近抽屉把手',
        vignetteAlt: '机器人规划任务清单：移动到柜子、定位顶层抽屉、接近把手'
      },
      acting: {
        name: '动作生成',
        sub: '动作生成',
        flowNote: '子任务 → 动作生成 → 动作',
        vignetteNote: '生成协调运动轨迹 (t … t + n)',
        vignetteAlt: '策略从 t 到 t+n 生成协调的底盘与手部运动轨迹'
      },
      controlling: {
        name: '实时控制',
        sub: '实时控制',
        flowNote: '动作 → 实时控制 → 全身控制指令',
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
        short: '视觉运动',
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
        short: '模型 WBC',
        desc: '结合机器人模型、关节限位与任务优先级，在全身求解器中计算全身控制指令。'
      },
      learned_wbc: {
        title: '学习式 WBC',
        short: '学习 WBC',
        desc: '通过统一全身策略或协同策略，将机器人状态与目标运动映射为全身控制指令。'
      },
      hybrid_wbc: {
        title: '基于模型的分配 + 学习式移动',
        short: '混合 WBC',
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
  const m = svgEl('marker', {
    id: `${uid}-arr`,
    viewBox: '0 0 8 8',
    refX: '6.5',
    refY: '4',
    markerWidth: '5.5',
    markerHeight: '5.5',
    orient: 'auto-start-reverse'
  });
  const p = svgEl('path', { d: 'M1 1.5 L6.5 4 L1 6.5 Z' });
  p.setAttribute('fill', 'currentColor');
  m.appendChild(p);
  defs.appendChild(m);
  return defs;
}

function addArrowPath(svg, d, { dashed = false, markerId, flow = true } = {}) {
  const wire = svgEl('path', {
    d,
    class: dashed ? 'f3-wire f3-wire-dash' : 'f3-wire'
  });
  if (markerId) wire.setAttribute('marker-end', `url(#${markerId})`);
  svg.appendChild(wire);
  if (flow) svg.appendChild(svgEl('path', { d, class: 'f3-flow' }));
}

function addBox(svg, { x, y, w, h, rx = 5, cls, labelKey, txtCls = 'f3-svg-txt', staticText }) {
  svg.appendChild(svgEl('rect', { x, y, width: w, height: h, rx, class: cls }));
  const t = svgEl('text', { x: x + w / 2, y: y + h / 2, class: txtCls });
  if (labelKey) t.dataset.nodeKey = labelKey;
  if (staticText !== undefined) t.textContent = staticText;
  svg.appendChild(t);
}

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

    addArrowPath(svg, 'M 55 34 L 55 46 L 108 46 L 108 58', { markerId: mid });
    addArrowPath(svg, 'M 161 34 L 161 46 L 108 46 L 108 58', { markerId: mid });

    addBox(svg, {
      x: 42, y: 60, w: 132, h: 30, rx: 6,
      cls: 'f3-svg-model f3-node-model',
      labelKey: modelKey,
      txtCls: 'f3-svg-txt f3-svg-txt-model'
    });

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

    addArrowPath(svg, 'M 46 30 L 46 40 L 92 40 L 92 49', { markerId: mid });
    addArrowPath(svg, 'M 138 30 L 138 40 L 92 40 L 92 49', { dashed: familyId === 'visuomotor', markerId: mid });

    svg.appendChild(svgEl('rect', { x: 6, y: 51, width: 172, height: 68, rx: 6, class: 'f3-svg-frame' }));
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

    svg.appendChild(svgEl('rect', { x: 6, y: 51, width: 172, height: 68, rx: 6, class: 'f3-svg-frame' }));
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

    svg.appendChild(svgEl('rect', { x: 6, y: 51, width: 172, height: 68, rx: 6, class: 'f3-svg-frame' }));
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

    svg.appendChild(svgEl('rect', { x: 6, y: 48, width: 126, height: 114, rx: 6, class: 'f3-svg-frame f3-node-model' }));
    const head = svgEl('text', { x: 69, y: 61, class: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm' });
    head.dataset.nodeKey = 'wbSolver';
    svg.appendChild(head);

    addBox(svg, { x: 14, y: 72, w: 110, h: 21, rx: 4, cls: 'f3-svg-model', labelKey: 'robotModel', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 14, y: 97, w: 110, h: 21, rx: 4, cls: 'f3-svg-model', labelKey: 'jointLimits', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    addBox(svg, { x: 14, y: 122, w: 110, h: 21, rx: 4, cls: 'f3-svg-model', labelKey: 'taskPriorities', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
    svg.appendChild(svgEl('text', { x: 69, y: 152, class: 'f3-svg-txt f3-svg-txt-sm' }, '…'));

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

    svg.appendChild(svgEl('rect', { x: 6, y: 48, width: 126, height: 114, rx: 6, class: 'f3-svg-frame f3-node-model' }));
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

  // hybrid_wbc
  const svg = svgEl('svg', { viewBox: '0 0 264 168', class: 'f3-card-svg', 'aria-hidden': 'true' });
  svg.style.color = 'var(--f3-wire)';
  svg.appendChild(buildMarkerDefs(uid));

  addBox(svg, { x: 4, y: 6, w: 86, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'robotState', txtCls: 'f3-svg-txt f3-svg-txt-sm' });
  addBox(svg, { x: 96, y: 6, w: 94, h: 24, cls: 'f3-svg-pill f3-node-in', labelKey: 'targetMotion', txtCls: 'f3-svg-txt f3-svg-txt-sm' });

  addArrowPath(svg, 'M 47 30 L 47 39 L 76 39 L 76 46', { markerId: mid });
  addArrowPath(svg, 'M 143 30 L 143 39 L 76 39 L 76 46', { markerId: mid });

  svg.appendChild(svgEl('rect', { x: 6, y: 48, width: 138, height: 114, rx: 6, class: 'f3-svg-frame f3-node-model' }));
  const mpcHead = svgEl('text', { x: 75, y: 60, class: 'f3-svg-txt f3-svg-txt-model f3-svg-txt-sm' });
  mpcHead.dataset.nodeKey = 'mpc';
  svg.appendChild(mpcHead);
  svg.appendChild(svgEl('line', { x1: 6, y1: 69, x2: 144, y2: 69, class: 'f3-wire', opacity: '0.4' }));

  svg.appendChild(svgEl('rect', { x: 12, y: 73, width: 126, height: 84, rx: 5, class: 'f3-svg-model' }));
  const resp1 = svgEl('text', { x: 75, y: 82, class: 'f3-svg-txt f3-svg-txt-model', 'font-size': '8.8' });
  resp1.dataset.nodeKey = 'fittedResp1';
  svg.appendChild(resp1);
  const resp2 = svgEl('text', { x: 75, y: 92, class: 'f3-svg-txt f3-svg-txt-model', 'font-size': '8.8' });
  resp2.dataset.nodeKey = 'fittedResp2';
  svg.appendChild(resp2);

  svg.appendChild(svgEl('path', { d: 'M 20 102 L 20 126 L 130 126', class: 'f3-mpc-axis' }));
  svg.appendChild(svgEl('path', { d: 'M 22 123 L 44 123 L 44 106 L 124 106', class: 'f3-mpc-cmd' }));
  svg.appendChild(svgEl('path', { d: 'M 22 123 L 48 123 C 62 123 66 107 92 106 L 124 106', class: 'f3-mpc-loco' }));
  svg.appendChild(svgEl('text', { x: 126, y: 121, class: 'f3-svg-txt f3-svg-txt-muted', 'font-size': '8.5' }, 't'));

  svg.appendChild(svgEl('line', { x1: 22, y1: 137, x2: 42, y2: 137, class: 'f3-mpc-cmd' }));
  const legCmd = svgEl('text', { x: 47, y: 137, class: 'f3-svg-txt', 'font-size': '8.5' });
  legCmd.style.textAnchor = 'start';
  legCmd.dataset.nodeKey = 'cmdSpeed';
  svg.appendChild(legCmd);

  svg.appendChild(svgEl('line', { x1: 22, y1: 149, x2: 42, y2: 149, class: 'f3-mpc-loco' }));
  const legLoco = svgEl('text', { x: 47, y: 149, class: 'f3-svg-txt', 'font-size': '8.5' });
  legLoco.style.textAnchor = 'start';
  legLoco.dataset.nodeKey = 'locoSpeed';
  svg.appendChild(legLoco);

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

function buildSpineArrowSvg(uid) {
  const svg = svgEl('svg', { viewBox: '0 0 24 20', width: '24', height: '20', 'aria-hidden': 'true' });
  svg.style.color = 'var(--f3-wire)';
  svg.appendChild(buildMarkerDefs(uid));
  addArrowPath(svg, 'M 12 1 L 12 17', { markerId: `${uid}-arr` });
  return svg;
}

function buildBridgeSvg(uid) {
  const svg = svgEl('svg', { viewBox: '0 0 146 32', class: 'f3-bridge-svg', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
  svg.style.color = 'var(--f3-wire)';
  svg.appendChild(buildMarkerDefs(uid));
  addArrowPath(svg, 'M 73 0 L 73 30', { dashed: true, markerId: `${uid}-arr` });
  return svg;
}

function buildVignetteSvg(layerId, imageSrc) {
  const crop = VIGNETTE_CROPS[layerId];
  const svg = svgEl('svg', { viewBox: '0 0 500 410', class: 'f3-vignette-svg', role: 'img' });
  svg.appendChild(svgEl('image', {
    href: imageSrc,
    x: -crop.x,
    y: -crop.y,
    width: 2600,
    height: 1529,
    preserveAspectRatio: 'none'
  }));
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
    mobLayer: 'planning',
    focusedLayer: 'planning',
    focusedFamily: 'llm_planner',
    activeStage: null,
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

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = 'ifig-fig3';
  root.setAttribute('role', 'group');

  // ---------- Top Shared .ifig-bar: Composed Path + One-Shot Replay .ifig-btn ----------
  const bar = document.createElement('div');
  bar.className = 'ifig-bar';

  const pathWrap = document.createElement('div');
  pathWrap.className = 'f3-path';
  pathWrap.setAttribute('aria-live', 'polite');

  const pathNodes = {};
  LAYER_ORDER.forEach((layerId, i) => {
    const node = document.createElement('span');
    node.className = 'f3-path-node';
    node.dataset.layer = layerId;
    const dot = document.createElement('span');
    dot.className = `ifig-dot is-${layerId[0]}`;
    dot.setAttribute('aria-hidden', 'true');
    const txt = document.createElement('span');
    node.append(dot, txt);
    pathNodes[layerId] = { node, txt };
    pathWrap.appendChild(node);
    if (i < LAYER_ORDER.length - 1) {
      const sep = document.createElement('span');
      sep.className = 'f3-path-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '→';
      pathWrap.appendChild(sep);
    }
  });

  const btnReplay = document.createElement('button');
  btnReplay.type = 'button';
  btnReplay.className = 'ifig-btn f3-replay-btn';
  btnReplay.innerHTML = `
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>
    </svg>
    <span class="f3-replay-lbl"></span>
  `;

  bar.append(pathWrap, btnReplay);
  root.appendChild(bar);

  // ---------- Phone-only 3-tab .ifig-seg (Planning | Acting | Controlling) ----------
  const mobLayerSeg = document.createElement('div');
  mobLayerSeg.className = 'ifig-seg f3-mob-layer-seg';
  mobLayerSeg.setAttribute('role', 'tablist');
  const mobLayerBtns = {};
  LAYER_ORDER.forEach((layerId) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ifig-seg-btn';
    btn.setAttribute('role', 'tab');
    btn.dataset.layer = layerId;
    const dot = document.createElement('span');
    dot.className = `ifig-dot is-${layerId[0]}`;
    dot.setAttribute('aria-hidden', 'true');
    const lbl = document.createElement('span');
    btn.append(dot, lbl);
    btn.addEventListener('click', () => {
      state.mobLayer = layerId;
      state.focusedLayer = layerId;
      state.focusedFamily = state.selected[layerId];
      updateUi();
      triggerPulse(layerId);
    });
    mobLayerBtns[layerId] = { btn, lbl };
    mobLayerSeg.appendChild(btn);
  });
  root.appendChild(mobLayerSeg);

  // ---------- Diagram ----------
  const diagram = document.createElement('div');
  diagram.className = 'f3-diagram';

  const bandEls = {};
  const familyEls = {};
  const mobChipEls = {};
  const mobSignalNoteEls = {};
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

  function selectFamily(layerId, familyId) {
    state.hoverFamily = null;
    state.selected[layerId] = familyId;
    state.mobLayer = layerId;
    state.focusedLayer = layerId;
    state.focusedFamily = familyId;
    updateUi();
    triggerPulse(layerId);
  }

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

    btn.addEventListener('click', () => selectFamily(layerId, familyId));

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

    // 1. Vignette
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

    // 2. Center Spine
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

    // 3. Methods column
    const methodsWrap = document.createElement('div');
    methodsWrap.className = 'f3-methods-wrap';

    const rail = document.createElement('div');
    rail.className = 'f3-rail';
    rail.setAttribute('aria-hidden', 'true');
    methodsWrap.appendChild(rail);

    const mobSignalNote = document.createElement('div');
    mobSignalNote.className = 'f3-mob-signal-note';
    mobSignalNoteEls[layerId] = mobSignalNote;
    methodsWrap.appendChild(mobSignalNote);

    const mobChips = document.createElement('div');
    mobChips.className = 'f3-mob-chips';
    mobChips.setAttribute('role', 'group');
    LAYER_FAMILIES[layerId].forEach((fid) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'ifig-chip';
      chip.dataset.layer = layerId;
      chip.dataset.family = fid;
      chip.addEventListener('click', () => selectFamily(layerId, fid));
      mobChipEls[fid] = chip;
      mobChips.appendChild(chip);
    });
    methodsWrap.appendChild(mobChips);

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

  // ---------- Shared .ifig-readout Footer ----------
  const readout = document.createElement('div');
  readout.className = 'ifig-readout';
  readout.setAttribute('aria-live', 'polite');
  const readoutMain = document.createElement('div');
  const readoutKicker = document.createElement('span');
  readoutKicker.className = 'f3-readout-kicker';
  const readoutTitle = document.createElement('strong');
  const readoutDesc = document.createElement('span');
  readoutMain.append(readoutKicker, readoutTitle, ' ', readoutDesc);
  const readoutHint = document.createElement('span');
  readoutHint.className = 'f3-readout-hint';
  readout.append(readoutMain, readoutHint);
  root.appendChild(readout);

  container.appendChild(root);

  function renderReadout(layerId, familyId) {
    const t = COPY[state.lang];
    readoutKicker.dataset.layer = layerId;
    readoutKicker.textContent = t.layers[layerId].name;
    readoutTitle.textContent = t.families[familyId].title;
    readoutDesc.textContent = t.families[familyId].desc;
    readoutHint.textContent = t.hint;
  }

  function applyTexts() {
    const t = COPY[state.lang];
    root.setAttribute('aria-label', t.ariaRoot);
    mobLayerSeg.setAttribute('aria-label', t.layerTabsAria);

    btnReplay.title = t.replay;
    btnReplay.setAttribute('aria-label', t.replay);
    btnReplay.querySelector('.f3-replay-lbl').textContent = t.replay;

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
      mobLayerBtns[layerId].lbl.textContent = l.name;
      mobSignalNoteEls[layerId].textContent = l.flowNote;
      pathNodes[layerId].txt.textContent = t.families[state.selected[layerId]].short;
    });

    for (const [fid, entry] of Object.entries(familyEls)) {
      const f = t.families[fid];
      entry.titleSpan.textContent = f.title;
      mobChipEls[fid].textContent = f.short;
      entry.svg.querySelectorAll('[data-node-key]').forEach((node) => {
        const key = node.dataset.nodeKey;
        if (t.nodes[key]) node.textContent = t.nodes[key];
      });
    }

    const rLayer = state.hoverFamily ? state.hoverFamily.layerId : state.focusedLayer;
    const rFam = state.hoverFamily ? state.hoverFamily.familyId : state.focusedFamily;
    renderReadout(rLayer, rFam);
  }

  function clearFlowClasses() {
    Object.values(bandEls).forEach((b) => b.classList.remove('is-stage-active'));
    Object.values(pathNodes).forEach(({ node }) => node.classList.remove('is-pulsing'));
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
      const isMobActive = state.mobLayer === layerId;
      bandEls[layerId].classList.toggle('is-mob-layer-active', isMobActive);
      mobLayerBtns[layerId].btn.setAttribute('aria-selected', String(isMobActive));

      LAYER_FAMILIES[layerId].forEach((fid) => {
        const isSel = fid === selId;
        const { btn } = familyEls[fid];
        btn.classList.toggle('is-selected', isSel);
        btn.classList.toggle('is-mob-hidden', !isSel);
        btn.setAttribute('aria-pressed', String(isSel));
        mobChipEls[fid].setAttribute('aria-pressed', String(isSel));
      });
    });
    applyTexts();
  }

  /** One-shot ~1800 ms signal pulse down the composed route (only on user action) */
  function triggerPulse(startLayer) {
    clearTimers();
    clearFlowClasses();

    if (reducedMotionMq.matches) {
      return;
    }

    const startIdx = LAYER_ORDER.indexOf(startLayer);
    const stages = LAYER_ORDER.slice(startIdx);
    const stageDur = Math.round(1620 / Math.max(1, stages.length));
    const bridgeDur = 120;

    let offset = 0;
    if (startLayer === 'planning') {
      goalIoEl.classList.add('is-flowing');
      goalSignalEl.classList.add('is-lit');
      offset = 90;
    }

    stages.forEach((layerId, i) => {
      const t0 = offset + i * (stageDur + bridgeDur);
      const fid = state.selected[layerId];

      schedule(() => {
        clearFlowClasses();
        state.activeStage = layerId;
        if (layerId === 'planning') {
          goalIoEl.classList.add('is-flowing');
          goalSignalEl.classList.add('is-lit');
        }
        bandEls[layerId].classList.add('is-stage-active');
        pathNodes[layerId].node.classList.add('is-pulsing');
        familyEls[fid].btn.classList.add('is-flowing', 'is-phase-in');
      }, t0);

      schedule(() => {
        familyEls[fid].btn.classList.add('is-phase-model');
      }, t0 + Math.round(stageDur * 0.32));

      schedule(() => {
        familyEls[fid].btn.classList.add('is-phase-out');
      }, t0 + Math.round(stageDur * 0.66));

      if (layerId === 'planning' || layerId === 'acting') {
        const bridgeKey = layerId === 'planning' ? 'subtask' : 'action';
        schedule(() => {
          bridgeEls[bridgeKey].bridge.classList.add('is-active', 'is-flowing');
        }, t0 + stageDur - 60);
      } else {
        schedule(() => {
          cmdIoEl.classList.add('is-flowing');
          cmdSignalEl.classList.add('is-lit');
        }, t0 + stageDur - 60);
      }
    });

    const totalMs = offset + stages.length * (stageDur + bridgeDur) + 120;
    schedule(() => {
      state.activeStage = null;
      clearFlowClasses();
    }, totalMs);
  }

  btnReplay.addEventListener('click', () => {
    triggerPulse('planning');
  });

  // Initial render: full, calm, un-dimmed static overview (zero autoplay)
  updateUi();

  return {
    setLang(nextLang) {
      state.lang = nextLang === 'zh' ? 'zh' : 'en';
      applyTexts();
    },
    destroy() {
      clearTimers();
      container.innerHTML = '';
    }
  };
}
