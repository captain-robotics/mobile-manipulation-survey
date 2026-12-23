<h1 align="center">Whole-Body Coordination in Mobile Manipulation<br><sub>When, How, and to What End?</sub></h1>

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
  <sub>* Equal contribution &nbsp;·&nbsp; † Corresponding author and project lead</sub>
</p>

<p align="center">
  <strong><a href="https://captain-robotics.github.io/mobile-manipulation-survey/">Project&nbsp;website</a></strong>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="./README-zh.md">中文版</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="https://arxiv.org/abs/2612.37522">arXiv</a>
  &emsp;
  <a href="#paper-list">Paper&nbsp;list</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#citation">Citation</a>&nbsp;&nbsp;·&nbsp;&nbsp;<a href="#contact">Contact</a>
</p>

<p align="center">
  <br>
  <a href="https://captain-robotics.github.io/mobile-manipulation-survey/#playground"><img src="assets/readme/coordination.gif" width="960" alt="A mobile manipulator coordinates its base and arm to pick up a ball, open a refrigerator and wipe a long table."></a>
  <br><br>
  <strong><a href="https://captain-robotics.github.io/mobile-manipulation-survey/#playground">▶ Play all three mini-games</a></strong>
</p>

## Mobile manipulation from a coordination perspective

> **TL;DR** &nbsp; We focus on **whole-body coordination, a central problem in mobile manipulation**. Body motion shapes what the hands can reach and exert, while physical interaction constrains how the body can move. For example, a good position for reaching a door handle may leave little room to pull it open, so the robot must start off to one side or move back as it pulls. Prior surveys largely study mobile manipulation by embodiment, planning method, or learning paradigm in isolation rather than comparing how systems coordinate. Reviewing wheeled, legged, and hybrid robots, we ask how coordination responsibilities should be distributed across a system, distinguishing the functions of Planning, Acting, and Controlling (PAC) from the modules performing them. We also examine how robots learn coordination across embodiments from real and simulated data sources, and compare how observation representations and action spaces capture body-hand and mobility-manipulation coupling. We hope this survey encourages researchers across robotics to recognize shared whole-body coordination problems.

<br>

[![Fig. 1. Three ways to open a door illustrate when coordination matters. The survey connects coordination mechanisms and training data to evaluation and applications.](https://captain-robotics.github.io/mobile-manipulation-survey/assets/figs/intro-latest.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/#fig-overview)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/#fig-overview">Fig. 1 · Survey overview</a> &nbsp;·&nbsp; When does coordination matter, how do robots achieve it, and what does it make possible?</sub></p>

A robot grasps a refrigerator handle and starts to pull. The handle traces an arc, and the arm soon reaches its limit. [Shift the starting position to one side](https://captain-robotics.github.io/mobile-manipulation-survey/#door-demo) and the robot can open the door partway without moving its base. To open it wider, the robot can roll back as it pulls.

The survey compares how wheeled, legged, and hybrid robots coordinate these movements. We distinguish three functions, **Planning, Acting, and Controlling (PAC)**.

- **Planning** selects a starting position that keeps the handle within reach for more of the swing.
- **Acting** generates the gripper’s path and determines when and how far the base rolls back.
- **Controlling** uses feedback to adjust the pulling force and base speed as the door moves.

A policy can predict both base and arm motions, or it can specify just the gripper’s path and let a whole-body controller work out how to move the rest of the robot. That choice changes what the policy has to learn from demonstrations.

<br>

## Evolution of Mobile Manipulation

Early controllers moved the base to keep the arm away from its limits. Later systems planned where to stop before reaching and adjusted both base and arm as contact forces changed. Today, “Open the top drawer” can be the entire instruction. The robot still has to decide where to stand and when to back away. Figure 2 traces how researchers have tackled these problems across Planning, Acting, and Controlling from 1994 to 2026.

[![Research timeline with branches for Planning, Acting, and Controlling. Some methods connect multiple branches.](assets/figs/timeline.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/#timeline)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/#timeline">Fig. 2 · Explore 150 methods</a> &nbsp;·&nbsp; Filter by function or select a method to find its paper.</sub></p>

## Explore the survey

Read the interactive survey at [captain-robotics.github.io/mobile-manipulation-survey](https://captain-robotics.github.io/mobile-manipulation-survey/). Use **EN** or **中文** in the site header to switch languages as you read.

### Table of contents

[Abstract](https://captain-robotics.github.io/mobile-manipulation-survey/#abstract)

**Q1 · When**<br>
[1.&nbsp;Introduction](https://captain-robotics.github.io/mobile-manipulation-survey/#perspective) · [2.&nbsp;Background](https://captain-robotics.github.io/mobile-manipulation-survey/#background)

**Q2 · How**<br>
[3.&nbsp;Mechanisms of Coordination between Mobility and Manipulation](https://captain-robotics.github.io/mobile-manipulation-survey/#framework)<br>
[4.&nbsp;Data Acquisition and Processing](https://captain-robotics.github.io/mobile-manipulation-survey/#data)<br>
[5.&nbsp;Observation and Action Representations](https://captain-robotics.github.io/mobile-manipulation-survey/#representations)

**Q3 · To What End**<br>
[6.&nbsp;Benchmarks and Evaluation](https://captain-robotics.github.io/mobile-manipulation-survey/#evaluation)<br>
[7.&nbsp;Real-World Applications](https://captain-robotics.github.io/mobile-manipulation-survey/#industry)<br>
[8.&nbsp;Open Challenges and the Road Ahead](https://captain-robotics.github.io/mobile-manipulation-survey/#frontiers)<br>
[9.&nbsp;Conclusion](https://captain-robotics.github.io/mobile-manipulation-survey/#conclusion) · [Citation](https://captain-robotics.github.io/mobile-manipulation-survey/#cite)

**Appendices**<br>
[A · Supplementary Dataset Catalog](https://captain-robotics.github.io/mobile-manipulation-survey/#datasets)<br>
[B · Policy Action Spaces](https://captain-robotics.github.io/mobile-manipulation-survey/#action-catalog)<br>
[C · Benchmark Results and Sources](https://captain-robotics.github.io/mobile-manipulation-survey/#benchmark-sources)<br>
[D · Supplementary Application Catalog](https://captain-robotics.github.io/mobile-manipulation-survey/#applications)

<details>
<summary>Jump to a subsection (2.1–6.3)</summary>

**[2.&nbsp;Background](https://captain-robotics.github.io/mobile-manipulation-survey/#background)**<br>
[2.1&nbsp;Foundations of Mobile Manipulation](https://captain-robotics.github.io/mobile-manipulation-survey/#background-foundations)<br>
[2.2&nbsp;Evolution of Mobile Manipulation](https://captain-robotics.github.io/mobile-manipulation-survey/#framework-timeline)<br>
[2.3&nbsp;Related Surveys](https://captain-robotics.github.io/mobile-manipulation-survey/#background-why)

**[3.&nbsp;Mechanisms of Coordination between Mobility and Manipulation](https://captain-robotics.github.io/mobile-manipulation-survey/#framework)**<br>
[3.1&nbsp;Coordination Mechanisms at Each Functional Layer](https://captain-robotics.github.io/mobile-manipulation-survey/#framework-mechanisms)<br>
[3.2&nbsp;One Module Can Span Multiple Functional Layers](https://captain-robotics.github.io/mobile-manipulation-survey/#framework-stacks)<br>
[3.3&nbsp;Generalist Agents or Robotics Specialists?](https://captain-robotics.github.io/mobile-manipulation-survey/#framework-generalists)

**[4.&nbsp;Data Acquisition and Processing](https://captain-robotics.github.io/mobile-manipulation-survey/#data)**<br>
[4.1&nbsp;Data Sources](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-sources)<br>
[4.2&nbsp;Data Processing](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-pipeline)

**[5.&nbsp;Observation and Action Representations](https://captain-robotics.github.io/mobile-manipulation-survey/#representations)**<br>
[5.1&nbsp;Action Parameterization](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-repr)<br>
[5.2&nbsp;Reference Frames](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-frames)<br>
[5.3&nbsp;Action Encoding](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-encoding)

**[6.&nbsp;Benchmarks and Evaluation](https://captain-robotics.github.io/mobile-manipulation-survey/#evaluation)**<br>
[6.1&nbsp;Evaluation Dimensions](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-eval-diag)<br>
[6.2&nbsp;Benchmark Overview](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-eval-atlas)<br>
[6.3&nbsp;Performance Analysis](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-eval-perf)

</details>

## Interactive figures and tables

### Q & A

#### Q1. Where does the training data come from?

The [148 dataset entries](https://captain-robotics.github.io/mobile-manipulation-survey/#datasets) cover robot teleoperation, sensorized human demonstrations, human videos, and simulation. [Watch the reel](https://captain-robotics.github.io/mobile-manipulation-survey/#sim-film) to see what robots practice in 45 simulation datasets.

#### Q2. Can a robot change its posture while keeping the same grasp?

Yes. In [this simulation](https://captain-robotics.github.io/mobile-manipulation-survey/#same-pose), four different combinations of base and arm positions bring the gripper to the same point with the same orientation.

#### Q3. How does the choice of reference frame change a trajectory?

As a robot carries a tray uphill, the tray stays level relative to the room. Relative to the base, it rotates by an equal and opposite angle to cancel the base’s pitch. [Switch between five reference frames](https://captain-robotics.github.io/mobile-manipulation-survey/#reference-frames) to see which motions each one reveals.

#### Q4. Which benchmarks check for collisions or loss of balance?

Of the [42 benchmarks we surveyed](https://captain-robotics.github.io/mobile-manipulation-survey/#tab-eval-atlas), seven track collisions, including Habitat 3.0, and four measure stability, including BiGym 2.0.

#### Q5. How has industry approached whole-body coordination?

Some robots only need to move between workstations. Picking from a shelf also requires a good stance. Hitting a moving ball calls for footwork timed to the swing. [Explore 63 industry releases](https://captain-robotics.github.io/mobile-manipulation-survey/#industry-timeline) to see how different systems handle these demands.

### Industry timeline

[![Fig. 14. Timeline of 63 industry releases in mobile manipulation from 2022 to 2026.](https://captain-robotics.github.io/mobile-manipulation-survey/assets/figs/industry-timeline.webp)](https://captain-robotics.github.io/mobile-manipulation-survey/#industry-timeline)

<p align="center"><sub><a href="https://captain-robotics.github.io/mobile-manipulation-survey/#industry-timeline">Fig. 14 · 63 industry releases</a> &nbsp;·&nbsp; Select a release to explore the method and its original source.</sub></p>

## Paper list

[**All 575 references**](https://github.com/captain-robotics/mobile-manipulation-survey/tree/main/collection) · [Browse by section](https://github.com/captain-robotics/mobile-manipulation-survey/blob/main/collection/README.md#contents)

| Topic | Reading list |
| --- | --- |
| **Coordination** | [Planning][planning] · [Acting][acting] · [Controlling][controlling] · [Cross-layer systems][cross-layer] |
| **Agents and models** | [Planning agents][agents] · [Vision–language–action models][vla] · [World–action models][wam] |
| **Training Dataset** | [Teleoperation][teleoperation] · [Sensorized demonstrations][demonstrations] · [Human videos][videos] · [Simulation][simulation] |
| **Representations** | [Observations][observations] · [Action spaces][actions] · [Reference frames][frames] |
| **Evaluation** | [Benchmarks][benchmarks] · [Metrics][metrics] · [Reported performance][performance] |
| **Perspectives** | [Related surveys][surveys] · [Real-world applications][applications] · [Open challenges][challenges] |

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

## Citation

If you use this survey in your research, please cite [our paper](https://arxiv.org/abs/2612.37522).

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

## Contact

For questions, corrections, or paper suggestions, email **[Xiaoqing Ye](https://shuluoshu.github.io/)** at [yxq@whu.edu.cn](mailto:yxq@whu.edu.cn).
