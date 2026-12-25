<h1 align="center">移动操作中的全身协同<br><sub>何时需要&thinsp;·&thinsp;如何实现&thinsp;·&thinsp;带来什么？</sub></h1>

<!-- Keywords: Whole-Body Coordination; Awesome Survey; Loco-manipulation; RUA; Humanoid; Benchmark; Whole-body Control; robotics; UMI; Ego; human-to-robot -->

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
  <strong><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh" title="项目网站">官网</a></strong>&#8196;·&#8196;<a href="./README.md" title="English">EN</a>&#8196;·&#8196;<a href="https://arxiv.org/abs/2612.37522">arXiv</a>&#8196;·&#8196;<a href="#论文清单" title="论文清单">文献</a>&#8196;·&#8196;<a href="#引用">Citation</a>&#8196;·&#8196;<a href="#联系我们" title="联系我们">联系</a>
</p>

<p align="center">
  <br>
  <a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#playground"><img src="assets/readme/coordination.gif" width="960" alt="三个并排的小游戏，展示机器人如何协调底盘和手臂来捡球、拉开冰箱门和擦长桌。"></a>
  <br><br>
  <strong><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#playground">▶ 试玩三个小游戏</a></strong>
</p>

<br>

## 全身移动操作协同

> <p align="justify"><strong>TL;DR</strong> &nbsp; <strong>全身协同是移动操作的核心问题之一。</strong> 机器人站在哪儿、身体怎么动，决定了手能伸到哪儿、能用上多大的力。反过来，手与环境的接触也会限制身体的运动。比如，站在最容易够到门把手的位置，未必有足够的空间把门拉开。机器人可以一开始就站得偏一些，也可以边拉边后退。以往的综述大多按机器人本体、规划方法或学习范式梳理研究进展，较少比较不同系统如何实现协同。我们把轮式、足式和混合式机器人的研究放在一起，想弄清楚系统内部该如何分工。为此，我们先看规划、动作生成和实时控制（PAC）各自要做什么，再看每个系统把这些工作交给了哪些模块。从真实和仿真数据中学到的协同经验，怎样才能从一种机器人迁移到另一种机器人上？我们梳理了相关研究，也比较了不同的观测表示和动作空间，看它们如何刻画机身与手、移动与操作之间的相互影响。希望这篇综述能帮助不同方向的研究者看到，机器人形态各异，面对的全身协同问题却往往相通。</p>

<br>

[![图 1。三种开门方式说明何时需要全身协同。全图梳理了协同机制、训练数据、评测方法和实际应用之间的关系。](https://captain-robotics.github.io/mobile-manipulation-survey/assets/figs/intro-latest.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#fig-overview)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#fig-overview">图 1 · 综述全景图</a> &nbsp;·&nbsp; 什么时候需要全身协同？怎样实现？又能带来哪些收益？</sub></p>

<p align="justify">机器人握住冰箱门把手，往外一拉，门才开了一条缝，手臂就到了活动极限。开门时，把手沿着圆弧移动。机器人停在哪儿，决定了手臂能跟着把手走多远。<a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#door-demo">换个站位试试</a>。只要一开始往侧面挪一点，机器人就能在底盘不动的情况下把门拉开一段。想把门开得更大，还可以边拉边后退，给手臂腾出活动空间。</p>

<p align="justify">无论机器人靠轮子移动、用腿行走，还是轮足并用，开门时都得协调机身和手臂的动作。我们从<strong>规划、动作生成和实时控制（PAC）</strong>三个方面来分析这种协同。</p>

- **规划（Planning）**　停在哪儿，手臂才能跟着把手多走一段？
- **动作生成（Acting）**　夹爪沿什么轨迹移动？底盘什么时候开始后退，退多远？
- **实时控制（Controlling）**　拉门时，机器人如何根据手上感受到的阻力，随时调整拉力和后退速度？

<p align="justify">同样是拉开一扇门，有的策略要同时给出底盘和手臂的动作，有的只需给出夹爪的轨迹，剩下的交给全身控制器。分工不同，策略需要从示范中学到的内容也就不同。</p>

<br>

## 移动操作的演进

<p align="justify">早期研究关注的是，怎样移动底盘，才能让手臂始终留有活动余地。后来，机器人学会了在伸手前选好站位，接触物体后再根据受力变化调整底盘和手臂的动作。今天，一句“拉开最上面的抽屉”就能交代清楚任务。至于站在哪儿、拉动时何时后退，机器人仍得自己判断。图 2 沿着规划、动作生成和实时控制三条主线，梳理了 1994 至 2026 年的代表性工作。</p>

[![图 2。技术演进图以规划、动作生成和实时控制为三条主线，展示了同时涉及多项功能的方法。](assets/figs/timeline.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#timeline)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#timeline">图 2 · 探索 150 种方法</a> &nbsp;·&nbsp; 按功能筛选，点击方法名称可查阅对应论文。</sub></p>

<br>

## 探索综述

<p align="justify">在<a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh">项目网站</a>阅读时，点击页面顶部的 <strong>EN</strong> 或 <strong>中文</strong> 即可切换语言。</p>

### 网站目录

[摘要](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#abstract)

**Q1 · 何时需要**<br>
[1&nbsp;引言](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#perspective) · [2&nbsp;研究背景](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#background)

**Q2 · 如何实现**<br>
[3&nbsp;移动与操作的协同机制](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#framework)<br>
[4&nbsp;数据采集与处理](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#data)<br>
[5&nbsp;观测与动作表示](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#representations)

**Q3 · 带来什么**<br>
[6&nbsp;基准与评测](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#evaluation)<br>
[7&nbsp;实际应用](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry)<br>
[8&nbsp;开放挑战与未来方向](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#frontiers)<br>
[9&nbsp;结论](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#conclusion) · [引用](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#cite)

**附录**<br>
[A · 补充数据集目录](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#datasets)<br>
[B · 策略动作空间](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#action-catalog)<br>
[C · 基准结果与来源](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#benchmark-sources)<br>
[D · 补充应用目录](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#applications)

<details>
<summary>展开完整小节目录（2.1 至 6.3）</summary>

**[2&nbsp;研究背景](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#background)**<br>
[2.1&nbsp;移动操作基础](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#background-foundations)<br>
[2.2&nbsp;移动操作的演进](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#framework-timeline)<br>
[2.3&nbsp;相关综述](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#background-why)

**[3&nbsp;移动与操作的协同机制](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#framework)**<br>
[3.1&nbsp;各功能层的协同机制](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#framework-mechanisms)<br>
[3.2&nbsp;单模块可跨越多个功能层](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#framework-stacks)<br>
[3.3&nbsp;通用智能体，还是机器人专用模型？](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#framework-generalists)

**[4&nbsp;数据采集与处理](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#data)**<br>
[4.1&nbsp;数据来源](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-sources)<br>
[4.2&nbsp;数据处理](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-pipeline)

**[5&nbsp;观测与动作表示](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#representations)**<br>
[5.1&nbsp;动作参数化](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-repr)<br>
[5.2&nbsp;参考系](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-frames)<br>
[5.3&nbsp;动作编码](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-encoding)

**[6&nbsp;基准与评测](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#evaluation)**<br>
[6.1&nbsp;评测维度](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-eval-diag)<br>
[6.2&nbsp;基准概览](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-eval-atlas)<br>
[6.3&nbsp;性能分析](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-eval-perf)

</details>

<br>

## 互动图表

### Q & A

#### ***Q1. 机器人的训练数据从哪儿来？***

<p align="justify">我们按来源把 <a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#datasets">148 条数据集记录</a>分为真机遥操作、传感器示教、人类视频和仿真四类。想看看机器人在仿真里练些什么，可以点开 <a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#sim-film">45 个仿真数据集的影像集锦</a>。</p>

#### ***Q2. 夹爪的位置和朝向不变，机器人还能换姿势吗？***

<p align="justify">可以。在<a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#same-pose">这组仿真演示</a>中，机器人用四种不同的全身姿态，让夹爪以相同的朝向到达同一位置。</p>

#### ***Q3. 同一个动作，换个参考系，轨迹会怎么变？***

<p align="justify">机器人端着托盘上坡时，从房间里看，托盘一直保持水平。从底盘上看，托盘却在反向转动，正好抵消底盘的上仰。<a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#reference-frames">切换五种参考系</a>，看看哪些运动会显现出来。</p>

#### ***Q4. 哪些基准会检查碰撞或失去平衡？***

<p align="justify">在我们整理的 <a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#tab-eval-atlas">42 个基准</a>中，Habitat 3.0 等 7 个基准检查碰撞，BiGym 2.0 等 4 个基准考察稳定性。</p>

#### ***Q5. 产业界如何实现全身协同？***

<p align="justify">有些任务只需机器人在工位之间移动。要从货架上取物，机器人还得选好站位。要迎击飞来的球，脚步就得跟着击球时机调整。可以沿着<a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry-timeline">这 63 项产业成果的时间线</a>查看不同系统的做法。</p>

<br>

## 七项能力的评测结果

<p align="justify">去取杯子时，机器人凭<strong>记忆</strong>回到上次见过杯子的架子前。如果水壶挡住了杯把，它还得判断往哪边挪才能看清，这就考验了它的<strong>主动感知</strong>能力。图 13 按七项能力梳理了 31 个基准中的 34 种评测设置。</p>

[![图 13。雷达图和各基准的成绩涵盖长程规划、主动感知、记忆、精细操作、全身协同、人机交互和泛化七项能力。](assets/figs/benchmark-results.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#benchmark-results)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#benchmark-results">图 13 · 按能力或机器人类型筛选</a> &nbsp;·&nbsp; 每条线连接同一类方法在各项能力上的最高分，这些成绩可能来自不同系统。</sub></p>

<br>

## 行业渐进线

<p align="justify">同样在厨房里做事，机器人既要想好先做什么、后做什么，也要在动手时协调好全身。2022 年，<a href="https://say-can.github.io/">SayCan</a> 展示了机器人如何根据人的要求和自己能执行的技能，一步步安排任务。四年后，在 <a href="https://www.figure.ai/news/helix-02">Helix 02</a> 的演示中，机器人从洗碗机里取出餐具，端到橱柜前放好。走动和伸手时，它得协调脚步和手臂的动作，才能保持平衡。</p>

[![图 14。按发布时间排列的 63 项移动操作研究与产业成果，涵盖 2022 至 2026 年。](https://captain-robotics.github.io/mobile-manipulation-survey/assets/figs/industry-timeline.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry-timeline)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/?lang=zh#industry-timeline">图 14 · 产业界的 63 项成果</a> &nbsp;·&nbsp; 点击任一项成果，查看方法介绍和原始资料。</sub></p>

<br>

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

<br>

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

<br>

## 联系我们

如有问题、勘误或论文推荐，欢迎联系 **[Xiaoqing Ye](https://shuluoshu.github.io/)**（[yxq@whu.edu.cn](mailto:yxq@whu.edu.cn)）。
