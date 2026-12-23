<h1 align="center">移动操作中的全身协同<br><sub>何时需要&thinsp;·&thinsp;如何实现&thinsp;·&thinsp;带来什么？</sub></h1>

<p align="center">
  <a href="https://scholar.google.com/citations?user=Sb81AR0AAAAJ&amp;hl=en">Douyu&nbsp;Wu</a><sup>*</sup>,
  Yinghua&nbsp;Hong<sup>*</sup>,
  <a href="https://scholar.google.com/citations?user=udFTU40AAAAJ&amp;hl=zh-CN">Gengxiong&nbsp;Zhuang</a><sup>*</sup>,
  <a href="https://scholar.google.com/citations?user=ZJzCMnMAAAAJ&amp;hl=zh-CN">Zhixu&nbsp;Yue</a>,
  Zhiyuan&nbsp;Zhu,
  Hong-Wei&nbsp;Ding,
  <a href="https://scholar.google.com/citations?user=vbqIjH0AAAAJ&amp;hl=zh-CN">Ji&nbsp;Wu</a>,
  <a href="https://scholar.google.com/citations?user=VmIY_A8AAAAJ">Xirui&nbsp;Li</a>,
  <a href="https://scholar.google.com/citations?user=qZGkubsAAAAJ&amp;hl=zh-CN">Shu&nbsp;Han</a>,
  <a href="https://scholar.google.com/citations?user=1_rLusQAAAAJ&amp;hl=en">Fengyuan&nbsp;Yang</a>,
  Jinli&nbsp;Liao,
  <a href="https://scholar.google.com/citations?user=5XvGCr0AAAAJ&amp;hl=zh-CN">Luying&nbsp;Huang</a>,
  <a href="https://scholar.google.com/citations?user=RIfPt_MAAAAJ&amp;hl=en">Qingqiu&nbsp;Huang</a>,
  <a href="https://scholar.google.com/citations?user=cLUgV4YAAAAJ&amp;hl=zh-CN">Tong&nbsp;Wu</a>,
  <a href="https://scholar.google.com/citations?user=SAUCVsEAAAAJ&amp;hl=zh-CN">Gui-Song&nbsp;Xia</a>,
  <a href="https://scholar.google.com/citations?user=bmN_nycAAAAJ&amp;hl=zh-CN">Xiaoqing&nbsp;Ye</a><sup>†</sup><br>
  <sub>* 同等贡献 &nbsp;·&nbsp; † 通讯作者、项目负责人</sub>
</p>

<p align="center">
  <strong><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh">项目网站</a></strong>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="./README.md">English</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://arxiv.org/abs/2612.37522">arXiv</a>
  <br>
  <a href="#论文清单">论文清单</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#引用">{}bibTex</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#联系我们">联系我们</a>
</p>

<p align="center">
  <br>
  <a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#playground"><img src="assets/readme/coordination.gif" width="960" alt="三个并排的小游戏，展示机器人如何协调底盘和手臂来捡球、拉开冰箱门和擦长桌。"></a>
  <br><br>
  <strong><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#playground">▶ 试玩三个小游戏</a></strong>
</p>

## 握住把手后，底盘为何还要动？

机器人握住冰箱门把手，往外一拉，门才开了一条缝，手臂就到了活动极限。开门时，把手沿着圆弧移动。机器人停在哪儿，决定了手臂能跟着把手走多远。[换个站位试试](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#door-demo)。只要一开始往侧面挪一点，机器人就能在底盘不动的情况下把门拉开一段。想把门开得更大，还可以边拉边后退，给手臂腾出活动空间。

[![图 1。三种开门方式说明何时需要全身协同。全图梳理了协同机制、训练数据、评测方法和实际应用之间的关系。](https://captain-robotics.github.io/mobile-manipulation-survey/assets/figs/intro-latest.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#fig-overview)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#fig-overview">图 1 · 综述全景图</a> &nbsp;·&nbsp; 什么时候需要全身协同？怎样实现？又能带来哪些收益？</sub></p>

无论机器人靠轮子移动、用腿行走，还是轮足并用，开门时都得协调机身和手臂的动作。我们从**规划、动作生成和实时控制（PAC）**三个方面来分析这种协同。

- **规划（Planning）**　停在哪儿，手臂才能跟着把手多走一段？
- **动作生成（Acting）**　夹爪沿什么轨迹移动？底盘什么时候开始后退，退多远？
- **实时控制（Controlling）**　拉门时，机器人如何根据手上感受到的阻力，随时调整拉力和后退速度？

同样是拉开一扇门，有的策略要同时给出底盘和手臂的动作，有的只需给出夹爪的轨迹，剩下的交给全身控制器。分工不同，策略需要从示范中学到的内容也就不同。

[![图 2。技术演进图以规划、动作生成和实时控制为三条主线，展示了同时涉及多项功能的方法。](assets/figs/timeline.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#timeline)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#timeline">图 2 · 探索 150 种方法</a> &nbsp;·&nbsp; 按功能筛选，点击方法名称可查阅对应论文。</sub></p>

## 门打开了，底盘和手臂就配合好了吗？

假设冰箱门在打开时蹭到了机器人的底盘，最后还是开到了指定角度。只看开门角度，这次操作照样算成功。我们梳理了 [42 个评测基准](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-eval-atlas)，其中 40 个统计任务成功率。**这 40 个基准里，有 29 个既不检查碰撞，也不考察稳定性。**

## 互动图表

在[项目网站](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh)阅读时，点击页面顶部的 **EN** 或 **中文** 即可切换语言。

| 想了解的问题 | 互动图表与数据 |
| --- | --- |
| 机器人的训练数据从哪儿来？ | [148 条数据集记录](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#datasets) · [45 个仿真数据集集锦](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#sim-film) |
| 夹爪的位置和朝向不变，身体能摆出几种姿势？ | [同一夹爪位姿，四种全身姿态](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#same-pose) |
| 同一个动作，换个参考系，轨迹会怎么变？ | [五种参考系](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#reference-frames) |
| 哪些评测会检查机器人有没有碰撞或失去平衡？ | [对照 42 个基准的评测指标](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-eval-atlas) |
| 产业界如何实现全身协同？ | [2022 至 2026 年的 63 项成果](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry-timeline) |

[![图 14。按发布时间排列的 63 项移动操作研究与产业成果，涵盖 2022 至 2026 年。](https://captain-robotics.github.io/mobile-manipulation-survey/assets/figs/industry-timeline.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry-timeline)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry-timeline">图 14 · 产业发展时间线</a> &nbsp;·&nbsp; 点击任一项成果，查看方法介绍和原始资料。</sub></p>

## 论文清单

[**全部 575 条参考文献**](https://github.com/captain-robotics/mobile-manipulation-survey/tree/main/collection) · [按综述章节查阅](https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#contents)

| 主题 | 阅读清单 |
| --- | --- |
| **协同机制** | [规划][planning] · [动作生成][acting] · [实时控制][controlling] · [跨层协同][cross-layer] |
| **智能体与模型** | [规划智能体][agents] · [视觉语言动作模型][vla] · [世界动作模型][wam] |
| **训练数据集** | [机器人遥操作][teleoperation] · [传感器示教][demonstrations] · [人类视频][videos] · [仿真][simulation] |
| **观测与动作表示** | [观测表示][observations] · [动作空间][actions] · [参考系][frames] |
| **基准与评测** | [评测基准][benchmarks] · [评测指标][metrics] · [性能分析][performance] |
| **研究与应用** | [相关综述][surveys] · [实际应用][applications] · [开放问题][challenges] |

[planning]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#planning
[acting]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#acting
[controlling]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#controlling
[cross-layer]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s3-2
[agents]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#planning-agents
[vla]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#vla
[wam]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#wam
[teleoperation]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s4-1-1
[demonstrations]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s4-1-2
[videos]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s4-1-3
[simulation]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s4-1-4
[observations]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s5-1
[actions]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#policy-action-spaces
[frames]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s5-3
[benchmarks]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s6
[metrics]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#benchmarks
[performance]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s6-3
[surveys]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#surveys
[applications]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s7-1
[challenges]: https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#s8

## 引用

如果这篇综述对你的研究有所帮助，欢迎引用[原论文](https://arxiv.org/abs/2612.37522)。

```bibtex
@misc{wu2026wholebodycoordinationmobilemanipulation,
  title={Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?},
  author={Douyu Wu and Yinghua Hong and Gengxiong Zhuang and Zhixu Yue and Zhiyuan Zhu and Hong-Wei Ding and Ji Wu and Xirui Li and Shu Han and Fengyuan Yang and Jinli Liao and Luying Huang and Qingqiu Huang and Tong Wu and Gui-Song Xia and Xiaoqing Ye},
  year={2026},
  eprint={2612.37522},
  archivePrefix={arXiv},
  primaryClass={cs.RO},
  url={https://arxiv.org/abs/2612.37522}
}
```

## 联系我们

如有问题、勘误或论文推荐，欢迎联系 **[Xiaoqing Ye](https://shuluoshu.github.io/)**（[yxq@whu.edu.cn](mailto:yxq@whu.edu.cn)）。
