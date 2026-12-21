// ProjectPage-design/pi-round4/text/samepose-copy.json. Compact controls
// follow SAMEPOSE_SPEC.md. Full readout names are the accessible labels.
export const copy = {
  "en": {
    "kicker": "Interactive · same gripper pose, different bodies",
    "title": "One gripper pose, four whole-body postures",
    "lead": "A task-space action fixes only where the gripper should be. Here the same grasp on the same object is reached from four whole-body configurations—different base stances, lift heights, waist pitches, and arm postures. A policy that outputs this gripper pose leaves the choice among them to the whole-body controller; a joint-space policy has to commit to one of them itself.",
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
    "caption": "Same gripper pose, different whole-body postures (illustrative simulation). Four inverse-kinematics solutions of the page’s mobile manipulator reach an identical gripper pose on the same object; readouts are computed from each solution. A task-space target leaves this redundancy to the whole-body controller, whereas joint-space actions specify one configuration directly (Sec. 5.2).",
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
    "lead": "任务空间动作仅规定夹爪的目标位姿。此处，针对同一物体上的同一抓取位姿，机器人可通过四种全身构型实现——各自的底盘站位、升降高度、腰部前倾与手臂姿态均不相同。输出该夹爪位姿的策略，便将构型取舍交由全身控制器完成；而关节空间策略则必须自行选定其中一种。",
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
    "caption": "同一夹爪位姿下的不同全身姿态（示意仿真）。针对本页移动操作机器人求得的四个逆运动学解，均在同一物体上达到完全相同的夹爪位姿，各项读数均由对应解计算得出。任务空间目标将这一冗余交由全身控制器处理，而关节空间动作则直接指定其中一种构型（第 5.2 节）。",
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
