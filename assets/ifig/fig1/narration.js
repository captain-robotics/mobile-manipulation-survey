// Fig. 1 step model, verbatim from ProjectPage-design/pi-round4/text/fig1-narration-r6.json (R6, 2026-12-21).
// Steps with kind "global" frame a whole column or section before its inner boxes.
export const chapters = [
  {
    "id": "q1",
    "title": {
      "en": "When is it essential?",
      "zh": "何时需要协同？"
    },
    "steps": [
      {
        "kind": "global",
        "region": "q1",
        "en": "Q1 · When is whole-body coordination essential? The left column answers with door opening.",
        "zh": "Q1 · 何时需要全身协同？左栏以开门为例作答。"
      },
      {
        "region": "q1.poor",
        "en": "From a poor stance, the robot grasps the handle but soon runs out of reach;",
        "zh": "站位不当：虽抓住了把手，但很快就超出臂展；"
      },
      {
        "region": "q1.planned",
        "en": "a planned stance allows a short pull without moving the base;",
        "zh": "站位规划得当：底盘不动，也能把门拉开一段；"
      },
      {
        "region": "q1.wider",
        "en": "to open wider, the robot moves back while keeping its grasp.",
        "zh": "要开得更大，机器人在保持抓握的同时后撤。"
      }
    ]
  },
  {
    "id": "q2",
    "title": {
      "en": "How should it be achieved?",
      "zh": "如何实现协同？"
    },
    "steps": [
      {
        "kind": "global",
        "region": "q2",
        "en": "Q2 · How should it be achieved? First a question of system design (Sec. 3), then of how coordination is learned (Secs. 4–5).",
        "zh": "Q2 · 如何实现？先讨论系统设计（第 3 节），再探讨协同如何习得（第 4–5 节）。"
      },
      {
        "kind": "global",
        "region": "q2.sec3",
        "en": "Section 3 · Mechanisms of coordination, organized into Planning, Acting, and Controlling (PAC).",
        "zh": "第 3 节 · 协同机制：围绕规划、动作生成与实时控制（PAC）梳理协同。"
      },
      {
        "region": "q2.pac",
        "en": "PAC separates functions from modules, and module boundaries keep shifting;",
        "zh": "PAC 将功能与模块区分开来，而模块边界仍在不断迁移；"
      },
      {
        "region": "q2.routes",
        "en": "two routes compete: tool-using generalists and action-native robotics specialists.",
        "zh": "图中对比两条路线，一条让通用模型调用工具，另一条让机器人专用模型直接输出动作。"
      },
      {
        "kind": "global",
        "region": "q2.sec45",
        "en": "Sections 4–5 · Data and representations across embodiments.",
        "zh": "第 4–5 节 · 跨本体的数据与表示。"
      },
      {
        "region": "q2.data",
        "en": "Four data sources: robot teleoperation, sensorized demonstrations, human videos, and simulation;",
        "zh": "四类数据来源：机器人遥操作、传感器示教、人类视频与仿真；"
      },
      {
        "region": "q2.processing",
        "en": "processing that preserves the dependencies they capture, and what observations expose;",
        "zh": "怎样处理数据才能保留机身与手部运动的关联？策略又能从观测中获得哪些信息？"
      },
      {
        "region": "q2.representation",
        "en": "and action representations — parameterization, frames, encoding — across wheeled, legged, humanoid, and hybrid bodies.",
        "zh": "再看轮式、足式、人形与混合构型机器人如何表示动作，包括如何参数化、选择参考系和编码。"
      }
    ]
  },
  {
    "id": "q3",
    "title": {
      "en": "What benefits does it bring?",
      "zh": "协同带来什么收益？"
    },
    "steps": [
      {
        "kind": "global",
        "region": "q3",
        "en": "Q3 · What benefits does it bring? Task success alone cannot isolate what coordination contributes.",
        "zh": "Q3 · 带来什么收益？仅凭任务成功率，无法剥离协同的独立贡献。"
      },
      {
        "region": "q3.benchmarks",
        "en": "Section 6 summarizes agent-based and non-agent-based systems across seven capabilities, with paired results for only three and line segments omitted where results are unavailable (full results in Fig. 13);",
        "zh": "第 6 节汇总基于智能体与非智能体系统在七项能力上的表现，其中仅三项有成对结果，无结果处省略连线（完整结果见图 13）；"
      },
      {
        "region": "q3.applications",
        "en": "Section 7 relates demonstrated capabilities to emerging application demands;",
        "zh": "第 7 节将已展示的能力与新兴应用需求相对照；"
      },
      {
        "region": "q3.challenges",
        "en": "Section 8 identifies six open challenges in realizing, learning, and evaluating coordination.",
        "zh": "第 8 节归纳实现、学习与评测协同的六项开放挑战。"
      }
    ]
  }
];
export const panels = {
  "q1": {
    "en": "When Is It Essential?",
    "zh": "何时需要？",
    "section": "1–2",
    "href": "#perspective"
  },
  "q2": {
    "en": "How Should It Be Achieved?",
    "zh": "如何实现？",
    "section": "3–5",
    "href": "#framework"
  },
  "q3": {
    "en": "What Benefits Does It Bring?",
    "zh": "带来什么收益？",
    "section": "6–8",
    "href": "#evaluation"
  },
  "q2.sec3": {
    "en": "§3 Mechanisms of Coordination",
    "zh": "§3 协同机制",
    "href": "#framework"
  },
  "q2.sec45": {
    "en": "§4–5 Data & Representations",
    "zh": "§4–5 数据与表示",
    "href": "#data"
  },
  "q3.benchmarks": {
    "en": "§6 Benchmarks & Evaluation",
    "zh": "§6 基准与评测",
    "href": "#evaluation"
  },
  "q3.applications": {
    "en": "§7 Applications",
    "zh": "§7 应用",
    "href": "#industry"
  },
  "q3.challenges": {
    "en": "§8 Open Challenges",
    "zh": "§8 开放挑战",
    "href": "#frontiers"
  }
};
export const challenges = [
  {
    "en": "Long-Horizon Spatiotemporal Coordination",
    "zh": "长时程时空协同"
  },
  {
    "en": "Whole-Body Contact and Dynamic Coordination",
    "zh": "全身接触与动态协同"
  },
  {
    "en": "Safe Coordination under Uncertainty",
    "zh": "不确定性下的安全协同"
  },
  {
    "en": "Cross-Embodiment Representations of Coordination",
    "zh": "跨本体的协同表示"
  },
  {
    "en": "Data Scaling and Continual Learning",
    "zh": "数据扩展与持续学习"
  },
  {
    "en": "Evaluating Mobility–Manipulation Coordination",
    "zh": "移动–操作协同的评测"
  }
];
