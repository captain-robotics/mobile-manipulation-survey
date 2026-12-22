// ProjectPage-design/pi-round4/text/samepose-copy.json. Compact controls
// follow SAMEPOSE_SPEC.md. Full readout names are the accessible labels.
export const copy = {
  "en": {
    "kicker": "Interactive · same gripper pose, different bodies",
    "title": "One gripper pose, four whole-body postures",
    "lead": "Put the gripper on the same handle, in exactly the same pose, and the robot still has more than one way to stand. The four whole-body postures below all reach the same grasp: the base stops in a different place, the lift rises to a different height, the waist leans forward by a different amount, and the arm bends differently. <strong>A task-space action only says where the gripper must end up</strong>, so which of the four to use is left to the whole-body controller. <strong>A joint-space action sets every joint angle itself</strong>, so the policy has already picked one of them.",
    "postures": [
      {
        "id": "A",
        "name": "Near stance · upright"
      },
      {
        "id": "B",
        "name": "Far stance · lean in"
      },
      {
        "id": "C",
        "name": "Side stance · elbow out"
      },
      {
        "id": "D",
        "name": "Low lift · arm extended"
      }
    ],
    "readouts": {
      "base": "Base to target",
      "lift": "Lift height",
      "waist": "Waist pitch",
      "elbow": "Elbow angle",
      "err": "Gripper error"
    },
    "phases": {
      "approach": "Approaching",
      "align": "Gripper aligned · same pose in all four",
      "close": "Grasp closes at the same moment"
    },
    "controls": {
      "grid": "Side by side",
      "overlay": "Overlay",
      "drag": "Drag the object to move the target—all four bodies re-solve",
      "replay": "Replay"
    },
    "caption": "Same gripper pose, different whole-body postures (illustrative simulation). Four inverse-kinematics solutions of the page’s mobile manipulator reach an identical gripper pose on the same object; readouts are computed from each solution. A task-space target leaves this redundancy to the whole-body controller, whereas joint-space actions specify one configuration directly (this section).",
    "short": [
      "Base",
      "Lift",
      "Waist",
      "Elbow"
    ],
    "play": "Play",
    "pause": "Pause",
    "stops": [
      "Approach",
      "Aligned",
      "Close"
    ],
    "unreachable": "Unreachable",
    "keys": "Use the arrow keys to move the object."
  },
  "zh": {
    "kicker": "交互演示 · 同一夹爪位姿，不同身体构型",
    "title": "同一夹爪位姿，四种全身姿态",
    "lead": "让机器人把夹爪放到同一个把手上、摆成完全相同的姿态，它的站法也不止一种。下面四种全身姿态抓的都是同一处：底盘停的位置不同，升降柱抬到不同高度，腰部前倾的幅度不同，手臂弯曲的方式也不同。<strong>任务空间动作只规定夹爪最终要到哪里</strong>，四种站法选哪一种，交给全身控制器去定；<strong>关节空间动作则直接给出每个关节的角度</strong>，等于策略自己已经选定了其中一种。",
    "postures": [
      {
        "id": "A",
        "name": "近站位 · 少弯腰"
      },
      {
        "id": "B",
        "name": "远站位 · 前倾够取"
      },
      {
        "id": "C",
        "name": "侧站位 · 屈肘侧伸"
      },
      {
        "id": "D",
        "name": "降低升降 · 手臂前伸"
      }
    ],
    "readouts": {
      "base": "底盘距目标",
      "lift": "升降高度",
      "waist": "腰部前倾",
      "elbow": "肘关节角",
      "err": "夹爪误差"
    },
    "phases": {
      "approach": "接近目标",
      "align": "夹爪对齐 · 四者位姿相同",
      "close": "同一时刻闭合夹爪"
    },
    "controls": {
      "grid": "四格对比",
      "overlay": "叠加对比",
      "drag": "拖动物体改变目标——四种姿态随之重新求解",
      "replay": "重播"
    },
    "caption": "同一夹爪位姿下的不同全身姿态（示意仿真）。针对本页移动操作机器人求得的四个逆运动学解，均在同一物体上达到完全相同的夹爪位姿，各项读数均由对应解计算得出。任务空间目标将这一冗余交由全身控制器处理，而关节空间动作则直接指定其中一种构型（见本节）。",
    "short": [
      "距离",
      "升降",
      "前倾",
      "肘角"
    ],
    "play": "播放",
    "pause": "暂停",
    "stops": [
      "接近",
      "对齐",
      "闭合"
    ],
    "unreachable": "无法到达",
    "keys": "使用方向键移动物体。"
  }
};
