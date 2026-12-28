<a name="top"></a>

<h1 align="center"><img src="../assets/brand/apple-touch-icon-180.png" alt="" width="72" height="72"><br>Mobile Manipulation Survey References</h1>

<p align="center">
  <em>Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?</em>
</p>

<p align="center">
  <a href="#contents"><img src="https://img.shields.io/badge/References-578-2563EB?style=flat-square" alt="578 references" height="18"></a>
  <a href="#s4-1"><img src="https://img.shields.io/badge/Datasets-148-059669?style=flat-square" alt="148 datasets" height="18"></a>
  <a href="#benchmarks"><img src="https://img.shields.io/badge/Benchmarks-42-7C3AED?style=flat-square" alt="42 benchmarks" height="18"></a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2612.37522">arXiv</a> ·
  <a href="https://captain-robotics.github.io/mobile-manipulation-survey/">Website</a>&nbsp;·&nbsp;<a href="../">GitHub</a> ·
  <a href="../awesome/">Awesome&nbsp;Papers</a> ·
  <a href="../assets/figs/timeline.webp">Research&nbsp;timeline</a> ·
  <a href="../assets/figs/industry-timeline.webp">Industry&nbsp;timeline</a>
</p>

## 🧭 Quick Navigation

<table align="center">
  <tr>
    <td align="center" valign="top" width="300"><strong><a href="#s1" title="§1 Introduction and §2 Background">🔄<br>Mobility–Manipulation Coordination</a></strong></td>
    <td align="center" valign="top" width="300"><strong><a href="#s3-1" title="§3.1 Coordination Mechanisms at Each Functional Layer">🧩<br>Coordination within Layers</a></strong></td>
    <td align="center" valign="top" width="300"><strong><a href="#s3-2" title="§3.2 One Module Can Span Multiple Functional Layers">🔗<br>Cross-Layer Allocation</a></strong></td>
  </tr>
  <tr>
    <td align="center" width="300"><strong><a href="#s4-1">🗂️<br>Datasets</a></strong></td>
    <td align="center" width="300"><strong><a href="#benchmarks">📊<br>Benchmarks</a></strong></td>
    <td align="center" width="300"><strong><a href="#s7-1">🤖<br>Applications</a></strong></td>
  </tr>
</table>

<a name="contents"></a>

## 📑 Contents

| Survey section | Topics | Refs |
| :--- | :--- | ---: |
| [1. Introduction](#s1) | Why mobility and manipulation need coordination | 33 |
| [2. Background](#s2) | [Foundations](#s2-1) · [Evolution](#s2-2) · [Related surveys](#surveys) | 37 |
| [3. Coordination mechanisms](#s3) | [Functional layers](#s3-1) · [Cross-layer systems](#s3-2) · [Generalists and specialists](#s3-3) | 158 |
| [4. Data acquisition and processing](#s4) | [Teleoperation](#s4-1-1) · [Sensorized demonstrations](#s4-1-2) · [Human videos](#s4-1-3) · [Simulation](#s4-1-4) · [Data processing](#s4-2) | 258 |
| [5. Observation and action representations](#s5) | [Observations](#s5-1) · [Actions](#s5-2) · [Policy action spaces](#policy-action-spaces) · [Reference frames](#s5-3) · [Action encoding](#s5-4) | 127 |
| [6. Benchmarks and evaluation](#s6) | [Settings](#s6-1) · [Evaluation metrics](#benchmarks) · [Performance](#s6-3) | 50 |
| [7. Real-world applications](#s7) | [Everyday services](#s7-1-1) · [Professional operations](#s7-1-2) · [Dynamic interaction](#s7-1-3) · [Requirements](#s7-2) | 53 |
| [8. Open challenges](#s8) | [Long horizons](#s8-1) · [Contact](#s8-2) · [Safety](#s8-3) · [Transfer](#s8-4) · [Data scaling](#s8-5) · [Evaluation](#s8-6) | 26 |

The main text cites **429** sources and the appendices add **149**. Each section counts a source once across its topics. *n.d.* marks an undated source.

Star counts cover the entire linked GitHub repository. **Shared repo stars** include all projects, versions or components in that repository.

<a name="s1"></a>

## 📖 1. Introduction

- **\[IEEE T-RO 2026\]** Embodied robot manipulation in the era of foundation models: Planning and learning perspectives · [\[Paper\]][bai2026embodied]
- **\[arXiv 2026\]** **ForPC**: Force-aware whole-body control for precise humanoid cart pushing · [\[Paper\]][zou2026forpc] [\[Project\]][zou2026forpc-project]
- **\[IJCAI 2026\]** From human videos to robot manipulation: A survey on scalable vision-language-action learning with human-centric data · [\[Paper\]][feng2026humanvideos]
- **\[arXiv 2026\]** **Galaxea G0.5** · G0.5: One autoregressive stream for robot reasoning and action · [\[Paper\]][new25arxiv260811739] [\[Project\]][new25arxiv260811739-project]
- **\[ICRA 2026\]** **HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control · [\[Paper\]][sundaresan2026homer] [\[Code\]][sundaresan2026homer-code] <a href="https://github.com/priyasundaresan/homer/stargazers"><img src="https://img.shields.io/github/stars/priyasundaresan/homer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sundaresan2026homer-project]
- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[IEEE/ASME T-MECH 2026\]** Humanoid locomotion and manipulation: Current progress and challenges in control, planning, and learning · [\[Paper\]][gu2026humanoid]
- **\[CoRL 2026\]** **SMPC2RL** · Learning loco-manipulation from SMPC demonstrations with sparse offline-to-online RL · [\[Paper\]][schuck2026smpc2rl] [\[Project\]][schuck2026smpc2rl-project]
- **\[IEEE Access 2026\]** Loco-manipulation with quadruped robots: Modeling, task taxonomy, and control methods—a critical review · [\[Paper\]][rahman2026quadruped]
- **\[CoRL 2026\]** **MoF** · Mixture of frames policy: Multi-frame action denoising for bimanual mobile manipulation · [\[Paper\]][sec4wang2026mof] [\[Code\]][sec4wang2026mof-code] <a href="https://github.com/pointW/mofpo/stargazers"><img src="https://img.shields.io/github/stars/pointW/mofpo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4wang2026mof-project]
- **\[SSRN 2026\]** Mobile manipulation of embodied robots: A survey on manipulators, methods, datasets and challenges · [\[Paper\]][chen2026mobile]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[arXiv 2026\]** **AMP1** · On agentic manipulation policies · [\[Paper\]][chen2026agenticmanip] [\[Code\]][chen2026agenticmanip-code] <a href="https://github.com/apple-aiml-research/ml-amp/stargazers"><img src="https://img.shields.io/github/stars/apple-aiml-research/ml-amp?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][chen2026agenticmanip-project]
- **\[arXiv 2026\]** **OpenRUA**: Robot-use agents are zero-shot visuomotor policies · [\[Paper\]][chu2026openrua] [\[Code\]][chu2026openrua-code] <a href="https://github.com/terminalworld/OpenRUA/stargazers"><img src="https://img.shields.io/github/stars/terminalworld/OpenRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[CoRL 2026\]** **WANDA** · Worlds in one demo: A synthetic data engine for learning open-world mobile manipulation · [\[Paper\]][guo2026wanda] [\[Project\]][guo2026wanda-project] [\[Dataset\]][guo2026wanda-dataset]
- **\[arXiv 2026\]** **λ0**: Scaling open-world egocentric human data for humanoid loco-manipulation · [\[Paper\]][sec4lambda02026] [\[Code\]][sec4lambda02026-code] <a href="https://github.com/LambdaHumanoid/openlambda/stargazers"><img src="https://img.shields.io/github/stars/LambdaHumanoid/openlambda?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4lambda02026-project]
- **\[arXiv 2025\]** **Gemini Robotics 1.5**: Pushing the frontier of generalist robots with advanced embodied reasoning, thinking, and motion transfer · [\[Paper\]][geminiroboticsteam2025gr15] [\[Project\]][geminiroboticsteam2025gr15-project]
- **\[IEEE T-RO 2025\]** **SMMP** · Integration of robot and scene kinematics for sequential mobile manipulation planning · [\[Paper\]][jiao2025smmp]
- **\[arXiv 2025\]** Large VLM-based vision-language-action models for robotic manipulation: A survey · [\[Paper\]][shao2025large]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]
- **\[IEEE Access 2025\]** Vision-language-action models for robotics: A review towards real-world applications · [\[Paper\]][kawaharazuka2025vla]
- **\[CoRL 2025\]** **π0.5**: A vision-language-action model with open-world generalization · [\[Paper\]][pi2025pi05] [\[Code\]][pi2025pi05-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][pi2025pi05-project]
- **\[ICRA 2024\]** **ActPerMoMa** · Active-perceptive motion generation for mobile manipulation · [\[Paper\]][sec4jauhri2024actpermoma] [\[Code\]][sec4jauhri2024actpermoma-code] <a href="https://github.com/pearl-robot-lab/ActPerMoMa/stargazers"><img src="https://img.shields.io/github/stars/pearl-robot-lab/ActPerMoMa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4jauhri2024actpermoma-project]
- **\[RSS 2024\]** Demonstrating **OK-Robot**: What really matters in integrating open-knowledge models for robotics · [\[Paper\]][liu2024okrobot] [\[Code\]][liu2024okrobot-code] <a href="https://github.com/ok-robot/ok-robot/stargazers"><img src="https://img.shields.io/github/stars/ok-robot/ok-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liu2024okrobot-project]
- **\[IROS 2024\]** **HarmonicMM** · Harmonic mobile manipulation · [\[Paper\]][yang2024harmonicmm] [\[Code\]][yang2024harmonicmm-code] <a href="https://github.com/RchalYang/harmonic_mobile_manipulation/stargazers"><img src="https://img.shields.io/github/stars/RchalYang/harmonic_mobile_manipulation?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yang2024harmonicmm-project]
- **\[Robotics 2024\]** Visual servoing architecture of mobile manipulators for precise industrial operations on moving objects · [\[Paper\]][sec4gonzalez2024visualservoing]
- **\[Journal of Mechanisms and Robotics 2023\]** A survey of wheeled mobile manipulation: A decision-making perspective · [\[Paper\]][thakar2023survey]
- **\[ICRA 2023\]** An architecture for reactive mobile manipulation on-the-move · [\[Paper\]][sec6burgess2023otm]
- **\[Frontiers in Mechanical Engineering 2023\]** Legged robots for object manipulation: A review · [\[Paper\]][gong2023legged]
- **\[Machines 2022\]** Motion planning for mobile manipulators: A systematic review · [\[Paper\]][sandakalum2022motion]
- **\[JAIR 2012\]** **ARPlace** · Learning and reasoning with action-related places for robust mobile manipulation · [\[Paper\]][stulp2012arplace]
- **\[IJRR 2003\]** Manipulability of wheeled mobile manipulators: Application to motion generation · [\[Paper\]][bayle2003manipulability]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s2"></a>

## 🧩 2. Background

<a name="s2-1"></a>

### 2.1 Foundations of Mobile Manipulation

- **\[IEEE/ASME T-MECH 2026\]** Humanoid locomotion and manipulation: Current progress and challenges in control, planning, and learning · [\[Paper\]][gu2026humanoid]
- **\[IEEE Access 2026\]** Loco-manipulation with quadruped robots: Modeling, task taxonomy, and control methods—a critical review · [\[Paper\]][rahman2026quadruped]
- **\[IEEE T-RO 2025\]** **SMMP** · Integration of robot and scene kinematics for sequential mobile manipulation planning · [\[Paper\]][jiao2025smmp]
- **\[CoRL 2025\]** **Legged Door Traversal** · Learning to open and traverse doors with a legged manipulator · [\[Paper\]][zhang2025leggeddoors]
- **\[CoRL 2025\]** **ReLIC** · Versatile loco-manipulation through flexible interlimb coordination · [\[Paper\]][zhu2025relic] [\[Code\]][zhu2025relic-code] <a href="https://github.com/rai-opensource/relic/stargazers"><img src="https://img.shields.io/github/stars/rai-opensource/relic?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhu2025relic-project]
- **\[ICRA 2024\]** **ActPerMoMa** · Active-perceptive motion generation for mobile manipulation · [\[Paper\]][sec4jauhri2024actpermoma] [\[Code\]][sec4jauhri2024actpermoma-code] <a href="https://github.com/pearl-robot-lab/ActPerMoMa/stargazers"><img src="https://img.shields.io/github/stars/pearl-robot-lab/ActPerMoMa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4jauhri2024actpermoma-project]
- **\[CoRL 2023\]** **Curiosity-Driven RL** · Curiosity-driven learning of joint locomotion and manipulation tasks · [\[Paper\]][schwarke2023curiosity]
- **\[Frontiers in Mechanical Engineering 2023\]** Legged robots for object manipulation: A review · [\[Paper\]][gong2023legged]
- **\[JAIR 2012\]** **ARPlace** · Learning and reasoning with action-related places for robust mobile manipulation · [\[Paper\]][stulp2012arplace]
- **\[IJRR 2003\]** Manipulability of wheeled mobile manipulators: Application to motion generation · [\[Paper\]][bayle2003manipulability]

<a name="s2-2"></a>

### 2.2 Evolution of Mobile Manipulation

- **\[L4DC 2026\]** **FALCON**: Learning force-adaptive humanoid loco-manipulation · [\[Paper\]][zhang2025falcon] [\[Code\]][zhang2025falcon-code] <a href="https://github.com/LeCAR-Lab/FALCON/stargazers"><img src="https://img.shields.io/github/stars/LeCAR-Lab/FALCON?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhang2025falcon-project]
- **\[arXiv 2026\]** **ForPC**: Force-aware whole-body control for precise humanoid cart pushing · [\[Paper\]][zou2026forpc] [\[Project\]][zou2026forpc-project]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[ICRA 2025\]** **DoorBot**: Closed-loop task planning and manipulation for door opening in the wild with haptic feedback · [\[Paper\]][wang2025doorbot] [\[Code\]][wang2025doorbot-code] <a href="https://github.com/TX-Leo/DoorBot/stargazers"><img src="https://img.shields.io/github/stars/TX-Leo/DoorBot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CVPR 2025\]** **MoManipVLA**: Transferring vision-language-action models for general mobile manipulation · [\[Paper\]][wu2025momanipvla] [\[Project\]][wu2025momanipvla-project]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]
- **\[RSS 2024\]** Demonstrating **OK-Robot**: What really matters in integrating open-knowledge models for robotics · [\[Paper\]][liu2024okrobot] [\[Code\]][liu2024okrobot-code] <a href="https://github.com/ok-robot/ok-robot/stargazers"><img src="https://img.shields.io/github/stars/ok-robot/ok-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liu2024okrobot-project]
- **\[IEEE RA-L 2024\]** **Quadruped Whole-Body Manipulation** · Learning whole-body manipulation for quadrupedal robot · [\[Paper\]][jeon2024quadrupedal]
- **\[ICRA 2023\]** An architecture for reactive mobile manipulation on-the-move · [\[Paper\]][sec6burgess2023otm]
- **\[CoRL 2023\]** **Deep WBC** · Deep whole-body control: Learning a unified policy for manipulation and locomotion · [\[Paper\]][fu2023deepwholebody] [\[Code\]][fu2023deepwholebody-code] <a href="https://github.com/MarkFzp/Deep-Whole-Body-Control/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/Deep-Whole-Body-Control?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][fu2023deepwholebody-project]
- **\[IROS 2022\]** **Articulated Interaction** · Articulated object interaction in unknown scenes with whole-body mobile manipulation · [\[Paper\]][ch3ref29] [\[Project\]][ch3ref29-project]
- **\[ICAPS 2020\]** **PDDLStream**: Integrating symbolic planners and blackbox samplers via optimistic adaptive planning · [\[Paper\]][garrett2020pddlstream] [\[Code\]][garrett2020pddlstream-code] <a href="https://github.com/caelan/pddlstream/stargazers"><img src="https://img.shields.io/github/stars/caelan/pddlstream?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[IJRR 2018\]** **FFRob**: Leveraging symbolic planning for efficient task and motion planning · [\[Paper\]][ch3ref02]
- **\[IJRR 2013\]** **Belief-Space TAMP** · Integrated task and motion planning in belief space · [\[Paper\]][kaelbling2013integrated]
- **\[JAIR 2012\]** **ARPlace** · Learning and reasoning with action-related places for robust mobile manipulation · [\[Paper\]][stulp2012arplace]
- **\[IJRR 2003\]** Manipulability of wheeled mobile manipulators: Application to motion generation · [\[Paper\]][bayle2003manipulability]
- **\[Robotics and Autonomous Systems 1999\]** **Mobile manipulation**: The robotic assistant · [\[Paper\]][khatib1999mobile]
- **\[IJRR 1998\]** **Seraji Unified Control** · A unified approach to motion control of mobile manipulators · [\[Paper\]][seraji1998unified]
- **\[IEEE TAC 1994\]** **Coord. Loco-Manip.** · Coordinating locomotion and manipulation of a mobile manipulator · [\[Paper\]][yamamoto1994coordinating]

<a name="surveys"></a>

### 2.3 Related Surveys

**Surveys (11)**

- **\[IEEE TPAMI 2026\]** A survey on efficient vision-language-action models · [\[Paper\]][yu2026efficientvla]
- **\[IEEE T-RO 2026\]** Embodied robot manipulation in the era of foundation models: Planning and learning perspectives · [\[Paper\]][bai2026embodied]
- **\[IJCAI 2026\]** From human videos to robot manipulation: A survey on scalable vision-language-action learning with human-centric data · [\[Paper\]][feng2026humanvideos]
- **\[IEEE/ASME T-MECH 2026\]** Humanoid locomotion and manipulation: Current progress and challenges in control, planning, and learning · [\[Paper\]][gu2026humanoid]
- **\[IEEE Access 2026\]** Loco-manipulation with quadruped robots: Modeling, task taxonomy, and control methods—a critical review · [\[Paper\]][rahman2026quadruped]
- **\[SSRN 2026\]** Mobile manipulation of embodied robots: A survey on manipulators, methods, datasets and challenges · [\[Paper\]][chen2026mobile]
- **\[arXiv 2025\]** Large VLM-based vision-language-action models for robotic manipulation: A survey · [\[Paper\]][shao2025large]
- **\[IEEE Access 2025\]** Vision-language-action models for robotics: A review towards real-world applications · [\[Paper\]][kawaharazuka2025vla]
- **\[Journal of Mechanisms and Robotics 2023\]** A survey of wheeled mobile manipulation: A decision-making perspective · [\[Paper\]][thakar2023survey]
- **\[Frontiers in Mechanical Engineering 2023\]** Legged robots for object manipulation: A review · [\[Paper\]][gong2023legged]
- **\[Machines 2022\]** Motion planning for mobile manipulators: A systematic review · [\[Paper\]][sandakalum2022motion]

**Systems compared in the survey (3)**

- **\[ICRA 2026\]** **HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control · [\[Paper\]][sundaresan2026homer] [\[Code\]][sundaresan2026homer-code] <a href="https://github.com/priyasundaresan/homer/stargazers"><img src="https://img.shields.io/github/stars/priyasundaresan/homer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sundaresan2026homer-project]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s3"></a>

## 🤖 3. Mechanisms of Coordination between Mobility and Manipulation

**Overview**

- **\[Article 2026\]** **Atlas 50 Hz WBC** · Actions and agents for long-horizon work · [\[Article\]][rodriguez2026actionsagents]
- **\[Release 2026\]** LimX COSA, the first-of-its kind agentic OS for humanoid robots · [\[Release\]][limx2026cosa]

<a name="s3-1"></a>

### 3.1 Coordination Mechanisms at Each Functional Layer

[Planning](#planning) selects the next skill and where to perform it. [Acting](#acting) specifies motion targets or action sequences. [Controlling](#controlling) coordinates execution under physical constraints.

<a name="planning"></a>

#### 3.1.1 Coordination in Planning

[Explicit planning](#explicit-planning) · [Agent-based methods](#planning-agents)

**Planning overview**

- **\[Release 2026\]** Gemini Robotics 2 brings whole body intelligence to robots · [\[Release\]][deepmind2026geminirobotics2]
- **\[ICML 2025\]** **Hi Robot**: Open-ended instruction following with hierarchical vision-language-action models · [\[Paper\]][shi2025hirobot] [\[Project\]][shi2025hirobot-project]

<a name="explicit-planning"></a>

**Explicit planning and optimization**

- **\[ICML 2026\]** Joint navigation and manipulation planning with 3D interaction chains · [\[Paper\]][ch3ref07]
- **\[IEEE T-RO 2025\]** **SMMP** · Integration of robot and scene kinematics for sequential mobile manipulation planning · [\[Paper\]][jiao2025smmp]
- **\[CoRL 2025\]** **Mobi-π**: Mobilizing your robot learning policy · [\[Paper\]][ch3ref06] [\[Code\]][ch3ref06-code] <a href="https://github.com/yjy0625/mobipi/stargazers"><img src="https://img.shields.io/github/stars/yjy0625/mobipi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref06-project]
- **\[CoRL 2025\]** **MoTo**: A zero-shot plug-in interaction-aware navigation for general mobile manipulation · [\[Paper\]][wu2025moto] [\[Project\]][wu2025moto-project]
- **\[ICRA 2024\]** **ActPerMoMa** · Active-perceptive motion generation for mobile manipulation · [\[Paper\]][sec4jauhri2024actpermoma] [\[Code\]][sec4jauhri2024actpermoma-code] <a href="https://github.com/pearl-robot-lab/ActPerMoMa/stargazers"><img src="https://img.shields.io/github/stars/pearl-robot-lab/ActPerMoMa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4jauhri2024actpermoma-project]
- **\[RSS 2024\]** Demonstrating **OK-Robot**: What really matters in integrating open-knowledge models for robotics · [\[Paper\]][liu2024okrobot] [\[Code\]][liu2024okrobot-code] <a href="https://github.com/ok-robot/ok-robot/stargazers"><img src="https://img.shields.io/github/stars/ok-robot/ok-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liu2024okrobot-project]
- **\[ICAPS 2020\]** **PDDLStream**: Integrating symbolic planners and blackbox samplers via optimistic adaptive planning · [\[Paper\]][garrett2020pddlstream] [\[Code\]][garrett2020pddlstream-code] <a href="https://github.com/caelan/pddlstream/stargazers"><img src="https://img.shields.io/github/stars/caelan/pddlstream?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[IJRR 2018\]** **FFRob**: Leveraging symbolic planning for efficient task and motion planning · [\[Paper\]][ch3ref02]
- **\[IJRR 2013\]** **Belief-Space TAMP** · Integrated task and motion planning in belief space · [\[Paper\]][kaelbling2013integrated]
- **\[JAIR 2012\]** **ARPlace** · Learning and reasoning with action-related places for robust mobile manipulation · [\[Paper\]][stulp2012arplace]

<a name="planning-agents"></a>

**Agent-based methods**

- **\[arXiv 2026\]** **CARIO**: Coding agents for long-horizon mobile manipulation · [\[Paper\]][jin2026cario] [\[Project\]][jin2026cario-project]
- **\[arXiv 2026\]** **Cracking mobile manipulation**: From failure diagnosis to agentic robot system · [\[Paper\]][ch3v2ref181] [\[Code\]][ch3v2ref181-code] <a href="https://github.com/PKU-VaLuE-Lab/Cracking-Mobile-Manipulation/stargazers"><img src="https://img.shields.io/github/stars/PKU-VaLuE-Lab/Cracking-Mobile-Manipulation?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **Cybo-Waiter**: A physical agentic framework for humanoid whole-body locomotion-manipulation · [\[Paper\]][cybowaiter2026]
- **\[arXiv 2026\]** **Envisioning agentic robotics**: A new era of robotic systems · [\[Paper\]][grid2026agentic] [\[Project\]][grid2026agentic-project]
- **\[arXiv 2026\]** **FEIJOA**: Task-driven grounding and execution for mobile manipulation · [\[Paper\]][ch3v2ref186] [\[Project\]][ch3v2ref186-project]
- **\[arXiv 2026\]** **FRAMES**: Failure recovery and monitoring of embodied skills for humanoid loco-manipulation · [\[Paper\]][ch3v2ref185]
- **\[arXiv 2026\]** **Look before you move**: Agent-interface-aligned supervision for open-world mobile manipulation · [\[Paper\]][ch3v2ref165] [\[Project\]][ch3v2ref165-project]
- **\[CoRL 2026\]** **MAESTRO**: Orchestrating robotics modules with coding agents for zero-shot generalist robots · [\[Paper\]][shi2026maestro] [\[Code\]][shi2026maestro-code] <a href="https://github.com/penn-pal-lab/maestro/stargazers"><img src="https://img.shields.io/github/stars/penn-pal-lab/maestro?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][shi2026maestro-project]
- **\[CoRL 2026\]** **MessyMem**: Learning-from-doing memory for mobile manipulation · [\[Paper\]][ch3ref09] [\[Project\]][ch3ref09-project]
- **\[arXiv 2026\]** **MobiAgent**: Dual-loop recursive policy self-improvement for long-horizon mobile manipulation · [\[Paper\]][ch3v2ref166] [\[Code\]][ch3v2ref166-code] <a href="https://github.com/kaiknower/MobiAgent/stargazers"><img src="https://img.shields.io/github/stars/kaiknower/MobiAgent?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v2ref166-project]
- **\[arXiv 2026\]** **MoCaP**: Mobile code-as-policies for zero-shot mobile manipulation from passive human videos · [\[Paper\]][ch3v2ref180] [\[Project\]][ch3v2ref180-project]
- **\[arXiv 2026\]** **OpenRUA**: Robot-use agents are zero-shot visuomotor policies · [\[Paper\]][chu2026openrua] [\[Code\]][chu2026openrua-code] <a href="https://github.com/terminalworld/OpenRUA/stargazers"><img src="https://img.shields.io/github/stars/terminalworld/OpenRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation · [\[Paper\]][sec5chen2026robocasamem] [\[Code\]][sec5chen2026robocasamem-code] <a href="https://github.com/SiHhangChen/RoboCasa-Mem/stargazers"><img src="https://img.shields.io/github/stars/SiHhangChen/RoboCasa-Mem?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026robocasamem-project] [\[Dataset\]][sec5chen2026robocasamem-dataset]
- **\[arXiv 2026\]** Self-improving embodied agents: Making the leap from virtual to real worlds · [\[Paper\]][dong2026selfimproving]
- **\[arXiv 2026\]** **TAMPAgent**: Agentic belief-space planning for mobile manipulation · [\[Paper\]][ch3ref08] [\[Project\]][ch3ref08-project]
- **\[ICRA 2025\]** **DynaMem**: Online dynamic spatio-semantic memory for open world mobile manipulation · [\[Paper\]][sec4liu2025dynamem] [\[Code\]][sec4liu2025dynamem-code] <a href="https://github.com/hello-robot/stretch_ai/stargazers"><img src="https://img.shields.io/github/stars/hello-robot/stretch_ai?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for hello-robot/stretch_ai" height="18" align="absmiddle"></a> [\[Docs\]][sec4liu2025dynamem-docs] [\[Project\]][sec4liu2025dynamem-project]
- **\[arXiv 2025\]** **EMMOE**: A comprehensive benchmark for embodied mobile manipulation in open environments · [\[Paper\]][emmoe]
- **\[NeurIPS 2025\]** **OWMM-Agent**: Open world mobile manipulation with multi-modal agentic data synthesis · [\[Paper\]][owmmagent] [\[Code\]][owmmagent-code] <a href="https://github.com/HHYHRHY/OWMM-Agent/stargazers"><img src="https://img.shields.io/github/stars/HHYHRHY/OWMM-Agent?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][owmmagent-project]
- **\[ICRA 2023\]** **Code as policies**: Language model programs for embodied control · [\[Paper\]][liang2023codeaspolicies] [\[Code\]][liang2023codeaspolicies-code] <a href="https://github.com/google-research/google-research/stargazers"><img src="https://img.shields.io/github/stars/google-research/google-research?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for google-research/google-research" height="18" align="absmiddle"></a> [\[Project\]][liang2023codeaspolicies-project]
- **\[CoRL 2023\]** **SayCan** · Do as I can, not as I say: Grounding language in robotic affordances · [\[Paper\]][ichter2023saycan] [\[Code\]][ichter2023saycan-code] <a href="https://github.com/google-research/google-research/stargazers"><img src="https://img.shields.io/github/stars/google-research/google-research?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for google-research/google-research" height="18" align="absmiddle"></a> [\[Project\]][ichter2023saycan-project]
- **\[ICML 2023\]** **PaLM-E**: An embodied multimodal language model · [\[Paper\]][driess2023palme] [\[Project\]][driess2023palme-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="acting"></a>

#### 3.1.2 Coordination in Acting

[Visuomotor policies](#visuomotor) · [Vision–language–action models](#vla) · [World–action models](#wam) · [Large language models](#llm)

**Acting overview**

- **\[arXiv 2026\]** **Cosmos 3**: Omnimodal world models for physical AI · [\[Paper\]][nvidia2026cosmos3] [\[Code\]][nvidia2026cosmos3-code] <a href="https://github.com/NVIDIA/cosmos/stargazers"><img src="https://img.shields.io/github/stars/NVIDIA/cosmos?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][nvidia2026cosmos3-project]
- **\[arXiv 2026\]** **Door Diffusion Policy** · Diffusion policy for coordinated control of a nonholonomic mobile base and dual arms in door opening and passing · [\[Paper\]][yu2026doordiffusion]
- **\[arXiv 2026\]** **M4M** · Learning to move from and for manipulation policies: Spatializing latent action representations for goal-pose-free mobile manipulation · [\[Paper\]][m4m] [\[Project\]][m4m-project]
- **\[IEEE TPAMI 2026\]** **M2Diffuser**: Diffusion-based trajectory optimization for mobile manipulation in 3D scenes · [\[Paper\]][ch3ref15] [\[Code\]][ch3ref15-code] <a href="https://github.com/m2diffuser/M2Diffuser/stargazers"><img src="https://img.shields.io/github/stars/m2diffuser/M2Diffuser?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref15-project]
- **\[CoRL 2026\]** **MoF** · Mixture of frames policy: Multi-frame action denoising for bimanual mobile manipulation · [\[Paper\]][sec4wang2026mof] [\[Code\]][sec4wang2026mof-code] <a href="https://github.com/pointW/mofpo/stargazers"><img src="https://img.shields.io/github/stars/pointW/mofpo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4wang2026mof-project]
- **\[arXiv 2026\]** **Nav4Manip**: From navigation to dexterous mobile manipulation through co-evolution · [\[Paper\]][nav4manip] [\[Project\]][nav4manip-project]
- **\[arXiv 2026\]** **Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation · [\[Paper\]][ch3ref04] [\[Project\]][ch3ref04-project]
- **\[arXiv 2026\]** Self-improving embodied agents: Making the leap from virtual to real worlds · [\[Paper\]][dong2026selfimproving]
- **\[Project 2026\]** **UnifoLM-WLA-1.0** · [\[Project\]][unitree2026unifolmwla] [\[Code\]][unitree2026unifolmwla-code] <a href="https://github.com/unitreerobotics/unifolm-wla/stargazers"><img src="https://img.shields.io/github/stars/unitreerobotics/unifolm-wla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Docs\]][unitree2026unifolmwla-docs]
- **\[arXiv 2026\]** Whole-body mobile manipulation using offline reinforcement learning on sub-optimal controllers · [\[Paper\]][sec5jauhri2026wholemoma] [\[Project\]][sec5jauhri2026wholemoma-project]
- **\[arXiv 2026\]** **π0.7**: A steerable generalist robotic foundation model with emergent capabilities · [\[Paper\]][pi07_2026] [\[Project\]][pi07_2026-project]
- **\[arXiv 2025\]** **GR-3** technical report · [\[Paper\]][cheang2025gr3] [\[Project\]][cheang2025gr3-project]
- **\[Article 2025\]** **Atlas LBM** · Large behavior models and Atlas find new footing · [\[Article\]][cousineau2025atlaslbm]
- **\[ICLR 2025\]** **RDT-1B**: A diffusion foundation model for bimanual manipulation · [\[Paper\]][sec42liu2025rdt] [\[Code\]][sec42liu2025rdt-code] <a href="https://github.com/thu-ml/RoboticsDiffusionTransformer/stargazers"><img src="https://img.shields.io/github/stars/thu-ml/RoboticsDiffusionTransformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec42liu2025rdt-project]
- **\[RSS 2024\]** **Octo**: An open-source generalist robot policy · [\[Paper\]][sec4octo2024] [\[Code\]][sec4octo2024-code] <a href="https://github.com/octo-models/octo/stargazers"><img src="https://img.shields.io/github/stars/octo-models/octo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4octo2024-project]
- **\[RSS 2023\]** Causal policy gradient for whole-body mobile manipulation · [\[Paper\]][new25arxiv230504866] [\[Code\]][new25arxiv230504866-code] <a href="https://github.com/JiahengHu/CausalMoMa/stargazers"><img src="https://img.shields.io/github/stars/JiahengHu/CausalMoMa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[IEEE RA-L 2021\]** **Unified Loco-MPC** · A unified MPC framework for whole-body dynamic locomotion and manipulation · [\[Paper\]][sleiman2021unifiedmpc]

<a name="visuomotor"></a>

**Visuomotor policies**

- **\[ICRA 2026\]** **DSPv2**: Improved dense policy for effective and generalizable whole-body mobile manipulation · [\[Paper\]][su2026dspv2] [\[Code\]][su2026dspv2-code] <a href="https://github.com/Selen-Suyue/DSPv2/stargazers"><img src="https://img.shields.io/github/stars/Selen-Suyue/DSPv2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][su2026dspv2-project]
- **\[IEEE RA-L 2026\]** **EMMA**: Scaling mobile manipulation via egocentric human data · [\[Paper\]][ch3ref18] [\[Code\]][ch3ref18-code] <a href="https://github.com/GaTech-RL2/EgoVerse/stargazers"><img src="https://img.shields.io/github/stars/GaTech-RL2/EgoVerse?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for GaTech-RL2/EgoVerse" height="18" align="absmiddle"></a> [\[Project\]][ch3ref18-project]
- **\[arXiv 2026\]** **GeoHAT**: Geometry-adaptive hybrid action transformer for mobile manipulation · [\[Paper\]][sec4zhu2026geohat] [\[Code\]][sec4zhu2026geohat-code] <a href="https://github.com/XiangyuZhu0995/GeoHAT/stargazers"><img src="https://img.shields.io/github/stars/XiangyuZhu0995/GeoHAT?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4zhu2026geohat-project]
- **\[CoRL 2026\]** **InCoM**: Intent-driven perception and structured coordination for mobile manipulation · [\[Paper\]][sec4liu2026incom] [\[Code\]][sec4liu2026incom-code] <a href="https://github.com/liujiahao2077/InCoM/stargazers"><img src="https://img.shields.io/github/stars/liujiahao2077/InCoM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4liu2026incom-project]
- **\[arXiv 2026\]** **Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation · [\[Paper\]][sec4huang2026mobileumi]
- **\[Code 2026\]** **XRZero-G1**: Cross-embodiment whole-body loco-manipulation from robot-free data · [\[Code\]][wang2026xrzerog1] <a href="https://github.com/X-Square-Robot/XRZero-G1/stargazers"><img src="https://img.shields.io/github/stars/X-Square-Robot/XRZero-G1?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[NeurIPS 2025\]** **AC-DiT**: Adaptive coordination diffusion transformer for mobile manipulation · [\[Paper\]][chen2025acdit] [\[Code\]][chen2025acdit-code] <a href="https://github.com/PKU-HMI-Lab/AC-DiT/stargazers"><img src="https://img.shields.io/github/stars/PKU-HMI-Lab/AC-DiT?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][chen2025acdit-project]
- **\[CoRL 2025\]** **WB-VIMA** · BEHAVIOR Robot Suite: Streamlining real-world whole-body manipulation for everyday household activities · [\[Paper\]][ch3ref13] [\[Code\]][ch3ref13-code] <a href="https://github.com/behavior-robot-suite/brs-algo/stargazers"><img src="https://img.shields.io/github/stars/behavior-robot-suite/brs-algo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref13-project]
- **\[arXiv 2025\]** **Galaxea G0** · Galaxea open-world dataset and G0 dual-system VLA model · [\[Paper\]][jiang2025galaxeag0] [\[Project\]][jiang2025galaxeag0-project]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CoRL 2025\]** **TidyBot++**: An open-source holonomic mobile manipulator for robot learning · [\[Paper\]][ch3ref23] [\[Code\]][ch3ref23-code] <a href="https://github.com/jimmyyhwu/tidybot2/stargazers"><img src="https://img.shields.io/github/stars/jimmyyhwu/tidybot2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref23-project]
- **\[arXiv 2025\]** **DuoCore-WB** · Towards human-level intelligence via human-like whole-body manipulation · [\[Paper\]][gao2025duocorewb] [\[Video\]][gao2025duocorewb-video]
- **\[ICRA 2024\]** **GAMMA**: Graspability-aware mobile manipulation policy learning based on online grasping pose fusion · [\[Paper\]][zhang2024gamma] [\[Code\]][zhang2024gamma-code] <a href="https://github.com/user432/gamma/stargazers"><img src="https://img.shields.io/github/stars/user432/gamma?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhang2024gamma-project]
- **\[IROS 2024\]** **HarmonicMM** · Harmonic mobile manipulation · [\[Paper\]][yang2024harmonicmm] [\[Code\]][yang2024harmonicmm-code] <a href="https://github.com/RchalYang/harmonic_mobile_manipulation/stargazers"><img src="https://img.shields.io/github/stars/RchalYang/harmonic_mobile_manipulation?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yang2024harmonicmm-project]
- **\[CVPR 2024\]** **SPIN**: Simultaneous perception, interaction and navigation · [\[Paper\]][ch3ref17] [\[Project\]][ch3ref17-project]
- **\[RSS 2023\]** **Diffusion policy**: Visuomotor policy learning via action diffusion · [\[Paper\]][sec4chi2023diffusionpolicy] [\[Code\]][sec4chi2023diffusionpolicy-code] <a href="https://github.com/real-stanford/diffusion_policy/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/diffusion_policy?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4chi2023diffusionpolicy-project]
- **\[RSS 2023\]** **ACT** · Learning fine-grained bimanual manipulation with low-cost hardware · [\[Paper\]][sec4zhao2023act] [\[Code\]][sec4zhao2023act-code] <a href="https://github.com/tonyzhaozh/act/stargazers"><img src="https://img.shields.io/github/stars/tonyzhaozh/act?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4zhao2023act-project]
- **\[RSS 2023\]** **RT-1**: Robotics transformer for real-world control at scale · [\[Paper\]][sec4brohan2022rt1] [\[Code\]][sec4brohan2022rt1-code] <a href="https://github.com/google-research/robotics_transformer/stargazers"><img src="https://img.shields.io/github/stars/google-research/robotics_transformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4brohan2022rt1-project]
- **\[ICRA 2021\]** **ReLMoGen**: Integrating motion generation in reinforcement learning for mobile manipulation · [\[Paper\]][xia2021relmogen] [\[Project\]][xia2021relmogen-project]

<a name="vla"></a>

**Vision–language–action models**

- **\[arXiv 2026\]** **Anchor 1**: Precise and stable humanoid control for whole-body manipulation · [\[Paper\]][archon2026anchor1] [\[Code\]][archon2026anchor1-code] <a href="https://github.com/ArchonRobotics/anchor/stargazers"><img src="https://img.shields.io/github/stars/ArchonRobotics/anchor?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][archon2026anchor1-project]
- **\[arXiv 2026\]** **CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors · [\[Paper\]][sec42han2026champ] [\[Project\]][sec42han2026champ-project]
- **\[CoRL 2026\]** **DexRoam**: Learning mobile bimanual dexterous manipulation from egocentric whole-body human demonstrations · [\[Paper\]][sec4zhou2026dexroam] [\[Code\]][sec4zhou2026dexroam-code] <a href="https://github.com/zhourui9813/DexRoam-Policy-Training/stargazers"><img src="https://img.shields.io/github/stars/zhourui9813/DexRoam-Policy-Training?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4zhou2026dexroam-project]
- **\[arXiv 2026\]** **Galaxea G0.5** · G0.5: One autoregressive stream for robot reasoning and action · [\[Paper\]][new25arxiv260811739] [\[Project\]][new25arxiv260811739-project]
- **\[Model 2026\]** GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model · [\[Model\]][nvidia2026gr00tn17g1]
- **\[arXiv 2026\]** **PanoVLA** · Learning panorama-aware VLA for mobile manipulation with whole-body teleoperation · [\[Paper\]][sec4yang2026panovla]
- **\[arXiv 2026\]** **Memory before goal**: Role of pre-history memory for humanoid loco-manipulation · [\[Paper\]][sec5chen2026humego] [\[Code\]][sec5chen2026humego-code] <a href="https://github.com/crystalccy1/MemoryBeforeGoal/stargazers"><img src="https://img.shields.io/github/stars/crystalccy1/MemoryBeforeGoal?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026humego-project] [\[Dataset\]][sec5chen2026humego-dataset]
- **\[arXiv 2026\]** **MoPA**: Coordinated mobile manipulation via subsystem-specific perception alignment · [\[Paper\]][chen2026mopa] [\[Project\]][chen2026mopa-project]
- **\[arXiv 2026\]** **MOST**: Memory of object states and task progress for long-horizon mobile manipulation · [\[Paper\]][ch3ref19] [\[Code\]][ch3ref19-code] <a href="https://github.com/diqihe666/MOST-vla/stargazers"><img src="https://img.shields.io/github/stars/diqihe666/MOST-vla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref19-project] [\[Dataset\]][ch3ref19-dataset]
- **\[CoRL 2026\]** **SERF**: Spatiotemporal environment and robot feature map for long-horizon mobile manipulation · [\[Paper\]][serf] [\[Code\]][serf-code] <a href="https://github.com/ExistentialRobotics/SERF-VLA/stargazers"><img src="https://img.shields.io/github/stars/ExistentialRobotics/SERF-VLA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][serf-project]
- **\[arXiv 2026\]** **SimVLA**: Zero-shot sim-to-real VLA learning for mobile manipulation · [\[Paper\]][sec4baik2026simvla] [\[Project\]][sec4baik2026simvla-project]
- **\[ICLR 2026\]** **WholeBodyVLA**: Towards unified latent VLA for whole-body loco-manipulation control · [\[Paper\]][jiang2026wholebodyvla] [\[Code\]][jiang2026wholebodyvla-code] <a href="https://github.com/OpenDriveLab/WholebodyVLA/stargazers"><img src="https://img.shields.io/github/stars/OpenDriveLab/WholebodyVLA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][jiang2026wholebodyvla-project] [\[Proceedings\]][jiang2026wholebodyvla-proceedings]
- **\[arXiv 2026\]** **Xiaomi-Robotics-1**: Scaling vision-language-action models with over 100K hours of real-world trajectories · [\[Paper\]][sec4xiaomi2026robotics1] [\[Code\]][sec4xiaomi2026robotics1-code] <a href="https://github.com/XiaomiRobotics/Xiaomi-Robotics-1/stargazers"><img src="https://img.shields.io/github/stars/XiaomiRobotics/Xiaomi-Robotics-1?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4xiaomi2026robotics1-project]
- **\[RSS 2026\]** **Ψ0**: An open foundation model towards universal humanoid loco-manipulation · [\[Paper\]][wei2026psi0] [\[Code\]][wei2026psi0-code] <a href="https://github.com/physical-superintelligence-lab/Psi0/stargazers"><img src="https://img.shields.io/github/stars/physical-superintelligence-lab/Psi0?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][wei2026psi0-project] [\[Proceedings\]][wei2026psi0-proceedings]
- **\[CVPR 2025\]** **MoManipVLA**: Transferring vision-language-action models for general mobile manipulation · [\[Paper\]][wu2025momanipvla] [\[Project\]][wu2025momanipvla-project]
- **\[CoRL 2025\]** **π0.5**: A vision-language-action model with open-world generalization · [\[Paper\]][pi2025pi05] [\[Code\]][pi2025pi05-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][pi2025pi05-project]
- **\[RSS 2025\]** **π0**: A vision-language-action flow model for general robot control · [\[Paper\]][black2025pi0] [\[Code\]][black2025pi0-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][black2025pi0-project]

<a name="wam"></a>

**World–action models**

- **\[arXiv 2026\]** **ABot-M0.5**: Unified mobility-and-manipulation world action model · [\[Paper\]][chen2026abotm05] [\[Code\]][chen2026abotm05-code] <a href="https://github.com/amap-cvlab/ABot-Manipulation/stargazers"><img src="https://img.shields.io/github/stars/amap-cvlab/ABot-Manipulation?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][chen2026abotm05-project]
- **\[arXiv 2026\]** **Being-M0.7**: A latent world-action model for humanoid robots · [\[Paper\]][ch3v2ref190] [\[Project\]][ch3v2ref190-project]
- **\[arXiv 2026\]** **BeyondEgo**: Learning to act beyond egocentric perception via humanoid ego-exo foresight · [\[Paper\]][yang2026beyondego]
- **\[arXiv 2026\]** **DreamTrajectory**: Trajectory-guided action generation with world model alignment for mobile manipulation · [\[Paper\]][ch3ref21]
- **\[ICLR 2026\]** **Genie Envisioner**: A unified world foundation platform for robotic manipulation · [\[Paper\]][liao2026genieenvisioner] [\[Code\]][liao2026genieenvisioner-code] <a href="https://github.com/AgibotTech/Genie-Envisioner-V1/stargazers"><img src="https://img.shields.io/github/stars/AgibotTech/Genie-Envisioner-V1?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liao2026genieenvisioner-project]
- **\[Project 2026\]** **GR00T 2 Turbo** · GR00T 2: Scaling robot foundation models for generalization, dexterity, and adaptation · [\[Project\]][ch3v2ref171]
- **\[arXiv 2026\]** **HWM-0 technical report**: Scaling robot learning through unified world modeling · [\[Paper\]][wang2026hwm0] [\[Code\]][wang2026hwm0-code] <a href="https://github.com/HorizonRobotics/HWM/stargazers"><img src="https://img.shields.io/github/stars/HorizonRobotics/HWM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][wang2026hwm0-project]
- **\[arXiv 2026\]** **Kairos3.2**: Steerability-centric scaling of world-action pretraining for reliable embodied agents · [\[Paper\]][you2026kairos32] [\[Project\]][you2026kairos32-project]
- **\[arXiv 2026\]** **MobileWAM**: Bridging world action models to mobile manipulation with chain-of-foresight · [\[Paper\]][fan2026mobilewam]
- **\[arXiv 2026\]** **MotionWAM**: Towards foundation world action models for real-time humanoid loco-manipulation · [\[Paper\]][encsyncmotionwam] [\[Project\]][encsyncmotionwam-project]
- **\[arXiv 2026\]** **UniWAM technical report**: Unified mobile manipulation via mixed-stream world-action modeling and manipulation anchor pose supervision · [\[Paper\]][ch3v2ref191] [\[Code\]][ch3v2ref191-code] <a href="https://github.com/Fysics-AI/UniWAM/stargazers"><img src="https://img.shields.io/github/stars/Fysics-AI/UniWAM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v2ref191-project] [\[Dataset\]][ch3v2ref191-dataset] [\[Benchmark\]][ch3v2ref191-benchmark]
- **\[arXiv 2026\]** **WAM-Policy**: World action models with on-policy distillation for quadrupedal loco-manipulation · [\[Paper\]][sec5long2026qlmbench] [\[Code\]][sec5long2026qlmbench-code] <a href="https://github.com/AIGeeksGroup/WAM-Policy/stargazers"><img src="https://img.shields.io/github/stars/AIGeeksGroup/WAM-Policy?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5long2026qlmbench-project] [\[Dataset\]][sec5long2026qlmbench-dataset] [\[Benchmark\]][sec5long2026qlmbench-benchmark]
- **\[arXiv 2026\]** **WB-WAM**: Heterogeneous body-hand pre-training for humanoid loco-manipulation · [\[Paper\]][ch3v2ref169] [\[Project\]][ch3v2ref169-project]
- **\[arXiv 2026\]** **XPACE**: Joint world and action modeling from heterogeneous experience · [\[Paper\]][wei2026xpace] [\[Project\]][wei2026xpace-project]
- **\[arXiv 2026\]** **ω-0**: A latent predictive world action model for concurrent humanoid loco-manipulation · [\[Paper\]][sec4li2026omega0] [\[Code\]][sec4li2026omega0-code] <a href="https://github.com/gentlefress/OMEGA-0/stargazers"><img src="https://img.shields.io/github/stars/gentlefress/OMEGA-0?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4li2026omega0-project] [\[Dataset\]][sec4li2026omega0-dataset]

<a name="llm"></a>

**Large language models**

- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="controlling"></a>

#### 3.1.3 Coordination in Controlling

[Model-based control](#model-based-control) · [Learned control](#learned-control) · [Hybrid control](#hybrid-control)

**Controlling overview**

- **\[arXiv 2026\]** **FWBC-VLA**: Force-aware whole-body compensation for contact-rich loco-manipulation · [\[Paper\]][zhang2026fwbcvla] [\[Project\]][zhang2026fwbcvla-project]
- **\[arXiv 2026\]** **HoloMotion-2** technical report · [\[Paper\]][liu2026holomotion2] [\[Code\]][liu2026holomotion2-code] <a href="https://github.com/HorizonRobotics/HoloMotion/stargazers"><img src="https://img.shields.io/github/stars/HorizonRobotics/HoloMotion?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liu2026holomotion2-project]

<a name="model-based-control"></a>

**Model-based whole-body control**

- **\[ICRA 2026\]** **HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control · [\[Paper\]][sundaresan2026homer] [\[Code\]][sundaresan2026homer-code] <a href="https://github.com/priyasundaresan/homer/stargazers"><img src="https://img.shields.io/github/stars/priyasundaresan/homer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sundaresan2026homer-project]
- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[ICRA 2025\]** Whole-body model predictive control for mobile manipulation with task priority transition · [\[Paper\]][ch3ref28] [\[Project\]][ch3ref28-project]
- **\[IROS 2022\]** **Articulated Interaction** · Articulated object interaction in unknown scenes with whole-body mobile manipulation · [\[Paper\]][ch3ref29] [\[Project\]][ch3ref29-project]
- **\[ICRA 2019\]** **ALMA**: Articulated locomotion and manipulation for a torque-controllable robot · [\[Paper\]][bellicoso2019alma]
- **\[Autonomous Robots 2016\]** **Rollin’ Justin WBC** · Whole-body impedance control of wheeled mobile manipulators: Stability analysis and experiments on the humanoid robot Rollin' Justin · [\[Paper\]][dietrich2016justin]
- **\[IJRR 2003\]** Manipulability of wheeled mobile manipulators: Application to motion generation · [\[Paper\]][bayle2003manipulability]
- **\[IJRR 2002\]** **Elastic strips**: A framework for motion generation in human environments · [\[Paper\]][brock2002elastic]
- **\[Robotics and Autonomous Systems 1999\]** **Mobile manipulation**: The robotic assistant · [\[Paper\]][khatib1999mobile]
- **\[IJRR 1998\]** **Seraji Unified Control** · A unified approach to motion control of mobile manipulators · [\[Paper\]][seraji1998unified]
- **\[IEEE TAC 1994\]** **Coord. Loco-Manip.** · Coordinating locomotion and manipulation of a mobile manipulator · [\[Paper\]][yamamoto1994coordinating]

<a name="learned-control"></a>

**Learned whole-body control**

- **\[Science Robotics 2026\]** **BeyondMimic**: From motion tracking to versatile humanoid control via guided diffusion · [\[Paper\]][liao2026beyondmimic] [\[Code\]][liao2026beyondmimic-code] <a href="https://github.com/HybridRobotics/whole_body_tracking/stargazers"><img src="https://img.shields.io/github/stars/HybridRobotics/whole_body_tracking?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liao2026beyondmimic-project]
- **\[arXiv 2026\]** **Ctrl-F**: Force as an interface for humanoid loco-manipulation · [\[Paper\]][zhao2026ctrlf] [\[Project\]][zhao2026ctrlf-project]
- **\[L4DC 2026\]** **FALCON**: Learning force-adaptive humanoid loco-manipulation · [\[Paper\]][zhang2025falcon] [\[Code\]][zhang2025falcon-code] <a href="https://github.com/LeCAR-Lab/FALCON/stargazers"><img src="https://img.shields.io/github/stars/LeCAR-Lab/FALCON?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhang2025falcon-project]
- **\[arXiv 2026\]** **ForPC**: Force-aware whole-body control for precise humanoid cart pushing · [\[Paper\]][zou2026forpc] [\[Project\]][zou2026forpc-project]
- **\[arXiv 2026\]** **HANDOFF**: Humanoid agentic task-space whole-body control via distilled complementary teachers · [\[Paper\]][ch3v2ref184] [\[Code\]][ch3v2ref184-code] <a href="https://github.com/lzyang2000/HANDOFF/stargazers"><img src="https://img.shields.io/github/stars/lzyang2000/HANDOFF?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v2ref184-project]
- **\[Release 2026\]** **Hi-WBC**: Whole-body control for humanoid intelligence · [\[Release\]][xhumanoid2026hiwbc]
- **\[RSS 2026\]** **HiWET**: Hierarchical world-frame end-effector tracking for long-horizon humanoid loco-manipulation · [\[Paper\]][cao2026hiwet]
- **\[arXiv 2026\]** **HULK**: Learning whole-body forceful loco-manipulation for humanoids · [\[Paper\]][ch3v2ref199]
- **\[arXiv 2026\]** **KINO**: A keyframe interface for VLM planning and whole-body control in humanoid loco-manipulation · [\[Paper\]][ch3ref05]
- **\[IEEE TIE 2026\]** **PILOT**: A perceptive integrated low-level controller for loco-manipulation over unstructured scenes · [\[Paper\]][cui2026pilot]
- **\[Science Robotics 2026\]** **SONIC**: Supersizing motion tracking for natural humanoid whole-body control · [\[Paper\]][ch3v15source2] [\[Code\]][ch3v15source2-code] <a href="https://github.com/NVlabs/GR00T-WholeBodyControl/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/GR00T-WholeBodyControl?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v15source2-project]
- **\[arXiv 2026\]** **SP-HLM**: Sparse-pose-driven motion generation and whole-body control for humanoid loco-manipulation · [\[Paper\]][ch3v2ref170] [\[Project\]][ch3v2ref170-project]
- **\[arXiv 2026\]** **Workhorse**: Learning robust whole-body humanoid loco-manipulation from human data · [\[Paper\]][ch3v2ref178] [\[Project\]][ch3v2ref178-project]
- **\[arXiv 2025\]** **ResMimic**: From general motion tracking to humanoid whole-body loco-manipulation via residual learning · [\[Paper\]][ch3v2ref179] [\[Code\]][ch3v2ref179-code] <a href="https://github.com/amazon-far/ResMimic/stargazers"><img src="https://img.shields.io/github/stars/amazon-far/ResMimic?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v2ref179-project]
- **\[IEEE RA-L 2025\]** **RoboDuet**: Learning a cooperative policy for whole-body legged loco-manipulation · [\[Paper\]][ch3ref31] [\[Code\]][ch3ref31-code] <a href="https://github.com/locomanip-duet/RoboDuet/stargazers"><img src="https://img.shields.io/github/stars/locomanip-duet/RoboDuet?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref31-project]
- **\[CoRL 2025\]** **Visual WBC** · Visual whole-body control for legged loco-manipulation · [\[Paper\]][liu2025visualwbc] [\[Code\]][liu2025visualwbc-code] <a href="https://github.com/Ericonaldo/visual_wholebody/stargazers"><img src="https://img.shields.io/github/stars/Ericonaldo/visual_wholebody?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liu2025visualwbc-project]
- **\[CoRL 2023\]** **Curiosity-Driven RL** · Curiosity-driven learning of joint locomotion and manipulation tasks · [\[Paper\]][schwarke2023curiosity]
- **\[CoRL 2023\]** **Deep WBC** · Deep whole-body control: Learning a unified policy for manipulation and locomotion · [\[Paper\]][fu2023deepwholebody] [\[Code\]][fu2023deepwholebody-code] <a href="https://github.com/MarkFzp/Deep-Whole-Body-Control/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/Deep-Whole-Body-Control?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][fu2023deepwholebody-project]

<a name="hybrid-control"></a>

**Model-based allocation with learned locomotion**

- **\[arXiv 2026\]** **ReCo**: Response-consistent locomotion with policy-aware MPC for legged manipulation · [\[Paper\]][ch3ref34]
- **\[arXiv 2026\]** **Sumo**: Dynamic and generalizable whole-body loco-manipulation · [\[Paper\]][zhang2026sumo] [\[Code\]][zhang2026sumo-code] <a href="https://github.com/rai-opensource/sumo/stargazers"><img src="https://img.shields.io/github/stars/rai-opensource/sumo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhang2026sumo-project]
- **\[IEEE RA-L 2022\]** **RL + Model Control** · Combining learning-based locomotion policy with model-based manipulation for legged mobile manipulators · [\[Paper\]][ma2022combining]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s3-2"></a>

### 3.2 One Module Can Span Multiple Functional Layers

- **\[arXiv 2026\]** **Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation · [\[Paper\]][ch3ref04] [\[Project\]][ch3ref04-project]

**Planning agents**

- **\[arXiv 2026\]** **Fast-RUA**: Post-training a real-time robot-use agent · [\[Paper\]][guo2026fastrua] [\[Code\]][guo2026fastrua-code] <a href="https://github.com/roboterax/Fast-RUA/stargazers"><img src="https://img.shields.io/github/stars/roboterax/Fast-RUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][guo2026fastrua-project]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[arXiv 2026\]** **OpenRUA**: Robot-use agents are zero-shot visuomotor policies · [\[Paper\]][chu2026openrua] [\[Code\]][chu2026openrua-code] <a href="https://github.com/terminalworld/OpenRUA/stargazers"><img src="https://img.shields.io/github/stars/terminalworld/OpenRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** Training reasoning models in simulation to natively use real robots · [\[Paper\]][tang2026pear] [\[Code\]][tang2026pear-code] <a href="https://github.com/mit-han-lab/pear/stargazers"><img src="https://img.shields.io/github/stars/mit-han-lab/pear?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>

**Learned policies**

- **\[arXiv 2026\]** **MEM**: Multi-scale embodied memory for vision language action models · [\[Paper\]][torne2026mem] [\[Project\]][torne2026mem-project]
- **\[arXiv 2026\]** **τ0-VLA**: A hierarchical robot foundation model with world-model-guided test-time computation · [\[Paper\]][cai2026tau0vla] [\[Code\]][cai2026tau0vla-code] <a href="https://github.com/sii-research/tau-0-vla/stargazers"><img src="https://img.shields.io/github/stars/sii-research/tau-0-vla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][cai2026tau0vla-project]
- **\[CoRL 2025\]** **π0.5**: A vision-language-action model with open-world generalization · [\[Paper\]][pi2025pi05] [\[Code\]][pi2025pi05-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][pi2025pi05-project]

**Whole-body controllers**

- **\[ICRA 2026\]** **HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control · [\[Paper\]][sundaresan2026homer] [\[Code\]][sundaresan2026homer-code] <a href="https://github.com/priyasundaresan/homer/stargazers"><img src="https://img.shields.io/github/stars/priyasundaresan/homer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sundaresan2026homer-project]
- **\[arXiv 2026\]** **PolyMorphWBC**: Whole-body control from end-effector trajectories for quadrupedal mobile manipulation across arm morphologies with extended reach · [\[Paper\]][li2026polymorphwbc]
- **\[arXiv 2026\]** **SP-HLM**: Sparse-pose-driven motion generation and whole-body control for humanoid loco-manipulation · [\[Paper\]][ch3v2ref170] [\[Project\]][ch3v2ref170-project]
- **\[Technical report 2026\]** **SuperSONIC**: Scaling and unifying perceptive skills for humanoid loco-manipulation · [\[Report\]][sec5luo2026supersonic] [\[Project\]][sec5luo2026supersonic-project]
- **\[arXiv 2026\]** **Whole-body UMI**: Transferring UMI manipulation skills to humanoid whole-body manipulation via real-time motion generation · [\[Paper\]][nai2026wholebodyumi] [\[Code\]][nai2026wholebodyumi-code] <a href="https://github.com/WholeBody-UMI/WholeBody-UMI/stargazers"><img src="https://img.shields.io/github/stars/WholeBody-UMI/WholeBody-UMI?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][nai2026wholebodyumi-project]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s3-3"></a>

### 3.3 Generalist Agents or Robotics Specialists?

- **\[arXiv 2026\]** **AgentHOI**: A promptable agentic framework for robust humanoid-object interaction · [\[Paper\]][liu2026agenthoi] [\[Project\]][liu2026agenthoi-project]
- **\[arXiv 2026\]** **An unexpected robot policy**: Early evaluations of GPT-6 Astra on RoboDojo and beyond · [\[Paper\]][zhang2026astra] [\[Code\]][zhang2026astra-code] <a href="https://github.com/RoboProbe/RoboProbe/stargazers"><img src="https://img.shields.io/github/stars/RoboProbe/RoboProbe?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhang2026astra-project]
- **\[arXiv 2026\]** **ATLAS**: Agentic harness for whole-body intelligence from human video · [\[Paper\]][ren2026atlas] [\[Project\]][ren2026atlas-project]
- **\[arXiv 2026\]** **FAR-1**: A robotics-native omni-model · [\[Paper\]][far2026far1] [\[Project\]][far2026far1-project]
- **\[arXiv 2026\]** **Fast-RUA**: Post-training a real-time robot-use agent · [\[Paper\]][guo2026fastrua] [\[Code\]][guo2026fastrua-code] <a href="https://github.com/roboterax/Fast-RUA/stargazers"><img src="https://img.shields.io/github/stars/roboterax/Fast-RUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][guo2026fastrua-project]
- **\[arXiv 2026\]** **HITCH**: Teaching a vision-language model to operate a humanoid through a whole-body harness · [\[Paper\]][ch3v2ref183] [\[Project\]][ch3v2ref183-project]
- **\[arXiv 2026\]** In-context robot learning with VLM agents · [\[Paper\]][cheng2026context] [\[Code\]][cheng2026context-code] <a href="https://github.com/cheng-haha/GPT-Policy/stargazers"><img src="https://img.shields.io/github/stars/cheng-haha/GPT-Policy?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][cheng2026context-project]
- **\[Release 2026\]** Introducing **OpenAI Voyager** · [\[Release\]][openai2026gptada]
- **\[Project 2026\]** Meet Skydive · [\[Project\]][openai2026skydive]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[arXiv 2026\]** **Narcissus**: Any-video, any-robot real-to-sim for sim-to-real agent evolution · [\[Paper\]][sec4cao2026narcissus] [\[Code\]][sec4cao2026narcissus-code] <a href="https://github.com/robota-ai/robota/stargazers"><img src="https://img.shields.io/github/stars/robota-ai/robota?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4cao2026narcissus-project]
- **\[arXiv 2026\]** **OpenRUA**: Robot-use agents are zero-shot visuomotor policies · [\[Paper\]][chu2026openrua] [\[Code\]][chu2026openrua-code] <a href="https://github.com/terminalworld/OpenRUA/stargazers"><img src="https://img.shields.io/github/stars/terminalworld/OpenRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[Project 2026\]** **Ora**: Real-time, long-context robot intelligence · [\[Project\]][xue2026ora] [\[Code\]][xue2026ora-code] <a href="https://github.com/amazon-far/Ora/stargazers"><img src="https://img.shields.io/github/stars/amazon-far/Ora?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **PLAMI**: Efficient robot agents for long-horizon manipulation · [\[Paper\]][pieri2026plami] [\[Project\]][pieri2026plami-project]
- **\[arXiv 2026\]** Profiling a frontier agent with EBench: From direct control to harness with policy · [\[Paper\]][yao2026ebench] [\[Project\]][yao2026ebench-project]
- **\[arXiv 2026\]** Training reasoning models in simulation to natively use real robots · [\[Paper\]][tang2026pear] [\[Code\]][tang2026pear-code] <a href="https://github.com/mit-han-lab/pear/stargazers"><img src="https://img.shields.io/github/stars/mit-han-lab/pear?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[Technical report 2026\]** **π1**: Action-native pre-training for long-horizon reasoning and dexterous control · [\[Report\]][pi2026pi1]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s4"></a>

## 🗂️ 4. Data Acquisition and Processing

<a name="s4-1"></a>

### 4.1 Data Sources

Appendix A lists **148 dataset entries** backed by **155 distinct sources**. Each row groups the available resources for one dataset. Some datasets require approval for access.

[Robot teleoperation (22)](#datasets-1) · [Sensorized demonstrations (47)](#datasets-2) · [Human videos (34)](#datasets-3) · [Simulation (45)](#datasets-4)

**Overview**

- **\[arXiv 2026\]** **Any2Act**: Scaling in-context robot learning from heterogeneous demonstrations · [\[Paper\]][ren2026any2act] [\[Code\]][ren2026any2act-code] <a href="https://github.com/GalaxyGeneralRobotics/Any2Act/stargazers"><img src="https://img.shields.io/github/stars/GalaxyGeneralRobotics/Any2Act?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ren2026any2act-project]
- **\[arXiv 2026\]** Data pyramid for embodied manipulation: A survey · [\[Paper\]][sec41ye2026pyramid]

<a name="s4-1-1"></a>

#### 4.1.1 Robot Teleoperation

[Papers and methods](#methods-1) · [Datasets](#datasets-1) · [All four catalogs](#s4-1)

<a name="methods-1"></a>

**Papers and methods**

- **\[arXiv 2026\]** **Holosoma-Tracker**: Open, reproducible, and deployable humanoid whole-body tracking · [\[Paper\]][sec4cao2026holosoma] [\[Code\]][sec4cao2026holosoma-code] <a href="https://github.com/amazon-far/holosoma/stargazers"><img src="https://img.shields.io/github/stars/amazon-far/holosoma?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations · [\[Paper\]][sec4liu2026pixelumi] [\[Project\]][sec4liu2026pixelumi-project]
- **\[arXiv 2026\]** **Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation · [\[Paper\]][ch3ref04] [\[Project\]][ch3ref04-project]
- **\[arXiv 2026\]** Real-time whole-body teleoperation of a humanoid robot using IMU-based motion capture with Sim2Sim and Sim2Real validation · [\[Paper\]][sec41arxiv260512347]
- **\[arXiv 2026\]** **SoloXR**: Streamlined XR teleoperation for humanoid data collection · [\[Paper\]][sec41arxiv261221978]
- **\[RSS 2025\]** **HOMIE**: Humanoid loco-manipulation with isomorphic exoskeleton cockpit · [\[Paper\]][ch3v15source1] [\[Code\]][ch3v15source1-code] <a href="https://github.com/InternRobotics/Homie/stargazers"><img src="https://img.shields.io/github/stars/InternRobotics/Homie?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v15source1-project]
- **\[CoRL 2025\]** **HumanPlus**: Humanoid shadowing and imitation from humans · [\[Paper\]][fu2025humanplus] [\[Code\]][fu2025humanplus-code] <a href="https://github.com/MarkFzp/humanplus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/humanplus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][fu2025humanplus-project] [\[Dataset\]][fu2025humanplus-dataset]
- **\[CoRL 2025\]** **OmniH2O**: Universal and dexterous human-to-humanoid whole-body teleoperation and learning · [\[Paper\]][sec41he2025omnih2o] [\[Code\]][sec41he2025omnih2o-code] <a href="https://github.com/LeCAR-Lab/human2humanoid/stargazers"><img src="https://img.shields.io/github/stars/LeCAR-Lab/human2humanoid?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec41he2025omnih2o-project] [\[Dataset\]][sec41he2025omnih2o-dataset]
- **\[IEEE RA-L 2025\]** Whole-body teleoperation for mobile manipulation at zero added cost · [\[Paper\]][new25arxiv240915095]
- **\[arXiv 2024\]** **AutoRT**: Embodied foundation models for large scale orchestration of robotic agents · [\[Paper\]][ahn2024autort] [\[Project\]][ahn2024autort-project]
- **\[ICRA 2024\]** **Open X-Embodiment**: Robotic learning datasets and RT-X models · [\[Paper\]][sec4openx2024] [\[Code\]][sec4openx2024-code] <a href="https://github.com/google-deepmind/open_x_embodiment/stargazers"><img src="https://img.shields.io/github/stars/google-deepmind/open_x_embodiment?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4openx2024-project]
- **\[arXiv 2024\]** **TeleMoMa**: A modular and versatile teleoperation system for mobile manipulation · [\[Paper\]][new25arxiv240307869] [\[Code\]][new25arxiv240307869-code] <a href="https://github.com/UT-Austin-RobIn/telemoma/stargazers"><img src="https://img.shields.io/github/stars/UT-Austin-RobIn/telemoma?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv240307869-project]
- **\[Documentation n.d.\]** Gamepad · [\[Docs\]][sec41palgamepad]

<a name="datasets-1"></a>

**Datasets · Appendix A.1**

- **\[Release 2026\]** **AgiBot World RL** · AGIBOT releases AGIBOT WORLD 2026 theme 3 for real-world robot reinforcement learning · [\[Release\]][agibot2026theme3] [\[Dataset docs\]][agibotRlSchema26]
- **\[Dataset 2026\]** **AIRoA MoMa 5K** · [\[Dataset\]][tblairoamoma5k2026]
- **\[Dataset 2026\]** **HIW-500**: Humanoids In-the-Wild Dataset for Robot Learning · [\[Project\]][tblhiw5002026] [\[Dataset\]][tblhiw5002026-dataset]
- **\[arXiv 2026\]** **PanoVLA** · Learning panorama-aware VLA for mobile manipulation with whole-body teleoperation · [\[Paper\]][sec4yang2026panovla]
- **\[arXiv 2026\]** **ManipArena**: A controlled benchmark for diagnosing generalization in real-robot manipulation · [\[Paper\]][sec5sun2026maniparena] [\[Code\]][sec5sun2026maniparena-code] <a href="https://github.com/maniparena/maniparena-repo/stargazers"><img src="https://img.shields.io/github/stars/maniparena/maniparena-repo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblmaniparena2026] [\[Simulator\]][sec5sun2026maniparena-benchmark]
- **\[Dataset 2026\]** **MM-30** · [\[Dataset\]][tblmm302026]
- **\[Dataset 2026\]** **OpenHLM** · [\[Dataset\]][tblopenhlm2026] [\[Project\]][tblopenhlm2026-project]
- **\[Dataset 2026\]** **RoboChallenge WBC** · RoboChallenge ICRA whole body control dataset · [\[Dataset\]][tblrobochallenge2026]
- **\[ICRA 2026\]** **RoboMatch**: A unified mobile-manipulation teleoperation platform with auto-matching network architecture for long-horizon tasks · [\[Paper\]][liu2026robomatch] [\[Project\]][liu2026robomatch-project]
- **\[arXiv 2026\]** **PrimeBot (robot)** · Scaling bimanual household manipulation from 1,500 hours of demonstrations to on-policy corrections · [\[Paper\]][tblprimebot2026] [\[Dataset\]][tblprimebot2026-dataset]
- **\[Release 2026\]** **UnifoLM WBT v3** · Unitree open-source: UnifoLM-WBT-Dataset V3.0, 300+ hours of whole-body manipulation data · [\[Release\]][tblunifolmwbt2026] [\[Dataset\]][tblunifolmwbt2026-dataset]
- **\[arXiv 2026\]** **WB-Datasets (III)** · WB-WAM: Heterogeneous body-hand pre-training for humanoid loco-manipulation · [\[Paper\]][ch3v2ref169] [\[Project\]][tblwbdatasets2026] [\[Dataset\]][tblwbdatasets2026-dataset]
- **\[arXiv 2026\]** **ω-HOME** · ω-0: A latent predictive world action model for concurrent humanoid loco-manipulation · [\[Paper\]][sec4li2026omega0] [\[Code\]][sec4li2026omega0-code] <a href="https://github.com/gentlefress/OMEGA-0/stargazers"><img src="https://img.shields.io/github/stars/gentlefress/OMEGA-0?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4li2026omega0-project] [\[Dataset\]][sec4li2026omega0-dataset]
- **\[Dataset 2025\]** **AgiBot World Beta** · [\[Dataset\]][tblagibotworldbeta2025] [\[Code\]][tblagibotworldbeta2025-code] <a href="https://github.com/OpenDriveLab/AgiBot-World/stargazers"><img src="https://img.shields.io/github/stars/OpenDriveLab/AgiBot-World?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[CoRL 2025\]** **BEHAVIOR Robot Suite**: Streamlining real-world whole-body manipulation for everyday household activities · [\[Paper\]][ch3ref13] [\[Code\]][ch3ref13-code] <a href="https://github.com/behavior-robot-suite/brs-algo/stargazers"><img src="https://img.shields.io/github/stars/behavior-robot-suite/brs-algo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref13-project]
- **\[Dataset 2025\]** **Galaxea Open-World** Dataset · [\[Dataset\]][tblgalaxeaopenworld2025]
- **\[Dataset 2025\]** **Humanoid Everyday** · [\[Dataset\]][tblhumanoideveryday2025] [\[Project\]][tblhumanoideveryday2025-project]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[arXiv 2025\]** **RoboMIND 2.0**: A multimodal, bimanual mobile manipulation dataset for generalizable embodied intelligence · [\[Paper\]][new25arxiv251224653] [\[Project\]][new25arxiv251224653-project] [\[Dataset\]][new25arxiv251224653-dataset]
- **\[Dataset 2025\]** **TWIST2** · [\[Dataset\]][tbltwist22025]
- **\[arXiv 2024\]** **BRMData** · Empowering embodied manipulation: A bimanual-mobile robot manipulation dataset for household tasks · [\[Paper\]][brmOriginal24] [\[Repository\]][tblbrmdata2024]
- **\[RSS 2023\]** **RT-1**: Robotics transformer for real-world control at scale · [\[Paper\]][sec4brohan2022rt1] [\[Code\]][sec4brohan2022rt1-code] <a href="https://github.com/google-research/robotics_transformer/stargazers"><img src="https://img.shields.io/github/stars/google-research/robotics_transformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4brohan2022rt1-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s4-1-2"></a>

#### 4.1.2 Sensorized Human Demonstrations

[Papers and methods](#methods-2) · [Datasets](#datasets-2) · [All four catalogs](#s4-1)

<a name="methods-2"></a>

**Papers and methods**

- **\[ICRA 2026\]** **ActiveUMI**: Robotic manipulation with active perception from robot-free human demonstrations · [\[Paper\]][sec4zeng2025activeumi] [\[Project\]][sec4zeng2025activeumi-project]
- **\[arXiv 2026\]** **AIRoA-0**: Long-horizon, precise, cross-embodiment manipulation from handheld data · [\[Paper\]][airoa0_2026] [\[Project\]][airoa0_2026-project]
- **\[CoRL 2026\]** **DexRoam**: Learning mobile bimanual dexterous manipulation from egocentric whole-body human demonstrations · [\[Paper\]][sec4zhou2026dexroam] [\[Code\]][sec4zhou2026dexroam-code] <a href="https://github.com/zhourui9813/DexRoam-Policy-Training/stargazers"><img src="https://img.shields.io/github/stars/zhourui9813/DexRoam-Policy-Training?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4zhou2026dexroam-project]
- **\[ICRA 2026\]** **EgoMI**: Learning active vision and whole-body manipulation from egocentric human demonstrations · [\[Paper\]][sec4yu2026egomi] [\[Project\]][sec4yu2026egomi-project]
- **\[arXiv 2026\]** **EMBODY**: From egocentric human demonstrations to whole-body humanoid loco-manipulation · [\[Paper\]][sec41arxiv261210702]
- **\[arXiv 2026\]** **HALOMI**: Learning humanoid loco-manipulation with active perception from human demonstrations · [\[Paper\]][sec41zhao2026halomi] [\[Project\]][sec41zhao2026halomi-project]
- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[arXiv 2026\]** **Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation · [\[Paper\]][sec4huang2026mobileumi]
- **\[Release 2026\]** **OM-1**: Frontier robot intelligence, learned firsthand from humans · [\[Release\]][rewardai2026om1]
- **\[arXiv 2026\]** **PanTact**: Teaching whole-body dexterity with a wearable contact interface · [\[Paper\]][new25arxiv261012558] [\[Project\]][new25arxiv261012558-project]
- **\[arXiv 2026\]** **Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations · [\[Paper\]][sec4liu2026pixelumi] [\[Project\]][sec4liu2026pixelumi-project]
- **\[ICML 2026\]** **RDT2**: Exploring the scaling limit of UMI data towards zero-shot cross-embodiment generalization · [\[Paper\]][sec4liu2026rdt2] [\[Code\]][sec4liu2026rdt2-code] <a href="https://github.com/thu-ml/RDT2/stargazers"><img src="https://img.shields.io/github/stars/thu-ml/RDT2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4liu2026rdt2-project]
- **\[arXiv 2026\]** **SceneBot**: Contact-prompted general humanoid whole body tracking with scene-interaction · [\[Paper\]][chen2026scenebot] [\[Project\]][chen2026scenebot-project]
- **\[arXiv 2026\]** **SuperSuit**: An isomorphic bimodal interface for scalable mobile manipulation · [\[Paper\]][sec4chen2026supersuit]
- **\[arXiv 2026\]** **TouchScale**: 500 hours of human vision and touch for visual-tactile learning · [\[Paper\]][new25arxiv261010288] [\[Code\]][new25arxiv261010288-code] <a href="https://github.com/phai-lab/touchscale/stargazers"><img src="https://img.shields.io/github/stars/phai-lab/touchscale?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv261010288-project]
- **\[CoRL 2026\]** **WT-UMI**: Tactile-based whole-body manipulation via force-supervised contact-aware planning · [\[Paper\]][sec4jang2026wtumi] [\[Project\]][sec4jang2026wtumi-project]
- **\[Nature 2025\]** A generic non-invasive neuromotor interface for human-computer interaction · [\[Paper\]][sec41kaifosh2025neuromotor]
- **\[ICRA 2025\]** **ForceMimic**: Force-centric imitation learning with force-motion capture system for contact-rich manipulation · [\[Paper\]][new25arxiv241007554] [\[Code\]][new25arxiv241007554-code] <a href="https://github.com/ForceMimic/hybridil/stargazers"><img src="https://img.shields.io/github/stars/ForceMimic/hybridil?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv241007554-project]
- **\[Biosensors 2025\]** Quasi-static and dynamic measurement capabilities provided by an electromagnetic field-based sensory glove · [\[Paper\]][sec41saggio2025glove]
- **\[NeurIPS 2024\]** **emg2pose**: A large and diverse benchmark for surface electromyographic hand pose estimation · [\[Paper\]][sec41salter2024emg2pose] [\[Code\]][sec41salter2024emg2pose-code] <a href="https://github.com/facebookresearch/emg2pose/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/emg2pose?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[ECCV 2024\]** **Nymeria**: A massive collection of multimodal egocentric daily motion in the wild · [\[Paper\]][new25arxiv240609905] [\[Code\]][new25arxiv240609905-code] <a href="https://github.com/facebookresearch/nymeria_dataset/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/nymeria_dataset?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/nymeria_dataset" height="18" align="absmiddle"></a>

<a name="datasets-2"></a>

**Datasets · Appendix A.2**

- **\[Dataset 2026\]** **GenRobot RealOmin** · 10Kh-RealOmin-OpenData · [\[Dataset\]][tblgenrobotrealomin2026]
- **\[arXiv 2026\]** **Awaken-Human (full)** · Awaken-HI: Scaling humanoid intelligence with whole-body human experience · [\[Paper\]][sec4engineai2026awakenhi] [\[Project\]][sec4engineai2026awakenhi-project]
- **\[Dataset 2026\]** **BONES-SEED**: Skeletal Everyday Embodiment Dataset · [\[Dataset\]][tblbonesseed2026] [\[Project\]][tblbonesseed2026-project]
- **\[Dataset 2026\]** **Crobotia iUMI** · Crobotia Household Bimanual Manipulation Challenge Dataset (iUMI) · [\[Dataset\]][tblcrobotiaiumi2026]
- **\[ICLR 2026\]** **EgoDex**: Learning dexterous manipulation from large-scale egocentric video · [\[Paper\]][sec4hoque2025egodex] [\[Code\]][sec4hoque2025egodex-code] <a href="https://github.com/apple/ml-egodex/stargazers"><img src="https://img.shields.io/github/stars/apple/ml-egodex?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **EgoEMG**: A multimodal egocentric dataset with bilateral EMG and vision for hand pose estimation · [\[Paper\]][tblegoemg2026] [\[Dataset\]][tblegoemg2026-dataset]
- **\[arXiv 2026\]** **EgoExplorer**: A vision-motion-touch observatory for human loco-manipulation in situ · [\[Paper\]][tblegoexplorer2026] [\[Code\]][tblegoexplorer2026-code] <a href="https://github.com/InternRobotics/EgoExplorer/stargazers"><img src="https://img.shields.io/github/stars/InternRobotics/EgoExplorer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblegoexplorer2026-dataset]
- **\[arXiv 2026\]** **EgoHTR**: Egocentric 4D demonstrations of human terrain traversal · [\[Paper\]][new25arxiv260713472] [\[Dataset\]][new25arxiv260713472-dataset]
- **\[Dataset 2026\]** **FastUMI-100K** (LeRobot) · [\[Dataset\]][tblfastumi100k2025]
- **\[ICRA 2026\]** **FreeTacMan**: Robot-free visuo-tactile data collection system for contact-rich manipulation · [\[Paper\]][new25arxiv250601941] [\[Project\]][new25arxiv250601941-project]
- **\[arXiv 2026\]** **HandUMI**: A modular hand-worn parallel-jaw interface for robot-free bimanual data capture · [\[Paper\]][tblhandumi2026] [\[Project\]][tblhandumi2026-project]
- **\[arXiv 2026\]** **HiFi-UMI (full)** · HiFi-UMI: Learning deployable manipulation policies from high-fidelity UMI data alone · [\[Paper\]][new25arxiv260725895] [\[Project\]][new25arxiv260725895-project]
- **\[Dataset 2026\]** **HiPHI** · [\[Project\]][tblhiphi2026] [\[Code\]][tblhiphi2026-code] <a href="https://github.com/noitom-robotics/hiphi/stargazers"><img src="https://img.shields.io/github/stars/noitom-robotics/hiphi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblhiphi2026-dataset]
- **\[arXiv 2026\]** **HumanCOIN**: A 12,500-hour dataset for human intent in egocentric manipulation · [\[Paper\]][tblhumancoin2026] [\[Dataset\]][tblhumancoin2026-dataset]
- **\[arXiv 2026\]** **HuMI**: Humanoid whole-body manipulation from humanoid-free demonstrations · [\[Paper\]][sec4nai2026humi] [\[Project\]][sec4nai2026humi-project]
- **\[ICRA 2026\]** **UMI-FT** · In-the-wild compliant manipulation with UMI-FT · [\[Paper\]][appAChoiUMIFT2026] [\[Project\]][appAChoiUMIFT2026-project]
- **\[arXiv 2026\]** **NymeriaPlus**: Enriching Nymeria dataset with additional annotations and data · [\[Paper\]][tblnymeriaplus2026] [\[Code\]][tblnymeriaplus2026-code] <a href="https://github.com/facebookresearch/nymeria_dataset/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/nymeria_dataset?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/nymeria_dataset" height="18" align="absmiddle"></a> [\[Dataset\]][tblnymeriaplus2026-dataset]
- **\[Dataset 2026\]** **PULSE** · [\[Dataset\]][tblpulse2026] [\[Project\]][tblpulse2026-project]
- **\[arXiv 2026\]** **RoboMoCap**: A large-scale whole-body motion capture dataset with egocentric vision for robot learning · [\[Paper\]][new25arxiv261110994] [\[Dataset\]][new25arxiv261110994-dataset]
- **\[Dataset 2026\]** **SenseXperience UMI** Human Demonstration Dataset · [\[Dataset\]][tblsensexperienceumi2026]
- **\[Dataset 2026\]** **TacVerse**: A large-scale bimanual visuo-tactile manipulation dataset · [\[Dataset\]][tbltacverse2026]
- **\[Dataset 2026\]** **UMI Firm/Gentle** · UMI firm and gentle pick-and-place · [\[Dataset\]][appAUMIFirm2026]
- **\[Dataset 2026\]** **UMI-Live** · [\[Project\]][tblumilive2026] [\[Code\]][tblumilive2026-code] <a href="https://github.com/AfterQuery-Research/umi-live/stargazers"><img src="https://img.shields.io/github/stars/AfterQuery-Research/umi-live?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblumilive2026-dataset]
- **\[Dataset 2026\]** **ViTaMIn OXT** · [\[Dataset\]][tblvitamin2025]
- **\[CVPR 2025\]** **CORE4D-Real** · CORE4D: A 4D human-object-human interaction dataset for collaborative object REarrangement · [\[Paper\]][tblcore4d2025] [\[Dataset\]][tblcore4d2025-dataset]
- **\[ICLR 2025\]** **Data Scaling Laws** in imitation learning for robotic manipulation · [\[Paper\]][appALinScaling2025] [\[Project\]][appALinScaling2025-project]
- **\[Dataset 2025\]** **DexUMI** · [\[Source\]][tbldexumi2025] [\[Project\]][tbldexumi2025-project] [\[Dataset\]][tbldexumi2025-dataset]
- **\[RSS 2025\]** **DexWild**: Dexterous human interactions for in-the-wild robot policies · [\[Paper\]][new25arxiv250507813] [\[Project\]][new25arxiv250507813-project]
- **\[CVPR 2025\]** **HOT3D**: Hand and object tracking in 3D from egocentric multi-view videos · [\[Paper\]][new25arxiv241119167] [\[Dataset\]][new25arxiv241119167-dataset]
- **\[Dataset 2025\]** **HUMOTO** · [\[Repository\]][tblhumoto2025] [\[Project\]][tblhumoto2025-project]
- **\[CVPR 2025\]** **ParaHome**: Parameterizing everyday home activities towards 3D generative modeling of human-object interactions · [\[Paper\]][sec4kim2025parahome] [\[Dataset\]][sec4kim2025parahome-dataset]
- **\[Dataset 2025\]** **Touch in the Wild** · [\[Dataset\]][tbltouchinthewild2025] [\[Project\]][tbltouchinthewild2025-project]
- **\[RSS 2024\]** **DexCap**: Scalable and portable mocap data collection system for dexterous manipulation · [\[Paper\]][appAWangDexCap2024] [\[Code\]][appAWangDexCap2024-code] <a href="https://github.com/j96w/DexCap/stargazers"><img src="https://img.shields.io/github/stars/j96w/DexCap?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][appAWangDexCap2024-project] [\[Dataset\]][appAWangDexCap2024-dataset]
- **\[Dataset 2024\]** **FastUMI** · [\[Dataset\]][tblfastumi2024]
- **\[Dataset 2024\]** **HIMO** · [\[Repository\]][tblhimo2024]
- **\[Dataset 2024\]** **ManiWAV** · [\[Project\]][tblmaniwav2024] [\[Code\]][tblmaniwav2024-code] <a href="https://github.com/real-stanford/maniwav/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/maniwav?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblmaniwav2024-dataset]
- **\[CVPR 2024\]** **OakInk 2** · OakInk2: A dataset of bimanual hands-object manipulation in complex task completion · [\[Paper\]][sec4oakink22024] [\[Dataset\]][sec4oakink22024-dataset]
- **\[Dataset 2024\]** **TACO** · [\[Repository\]][tbltaco2024] [\[Dataset\]][tbltaco2024-dataset]
- **\[Dataset 2024\]** **TRUMANS** · [\[Dataset\]][tbltrumans2024] [\[Code\]][tbltrumans2024-code] <a href="https://github.com/jnnan/trumans_utils/stargazers"><img src="https://img.shields.io/github/stars/jnnan/trumans_utils?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[RSS 2024\]** **UMI** · Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots · [\[Paper\]][sec4chi2024umi] [\[Code\]][sec4chi2024umi-code] <a href="https://github.com/real-stanford/universal_manipulation_interface/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/universal_manipulation_interface?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4chi2024umi-project]
- **\[CVPR 2023\]** **ARCTIC**: A dataset for dexterous bimanual hand-object manipulation · [\[Paper\]][sec4fan2023arctic] [\[Dataset\]][sec4fan2023arctic-dataset]
- **\[ICCV 2023\]** **CHAIRS**: Towards full-body articulated human-object interaction · [\[Paper\]][appAJiangChairs2023] [\[Code\]][appAJiangChairs2023-code] <a href="https://github.com/jnnan/chairs/stargazers"><img src="https://img.shields.io/github/stars/jnnan/chairs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[ICCV 2023\]** **HoloAssist**: An egocentric human interaction dataset for interactive AI assistants in the real world · [\[Paper\]][tblholoassist2023] [\[Dataset\]][tblholoassist2023-dataset]
- **\[Dataset 2023\]** **OMOMO** · [\[Dataset\]][tblomomo2023] [\[Code\]][tblomomo2023-code] <a href="https://github.com/lijiaman/omomo_release/stargazers"><img src="https://img.shields.io/github/stars/lijiaman/omomo_release?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[Dataset 2022\]** **OakInk-Image** · OakInk · [\[Repository\]][tbloakink2022] [\[Dataset\]][tbloakink2022-dataset]
- **\[ECCV 2020\]** **GRAB**: A dataset of whole-body human grasping of objects · [\[Paper\]][tblgrab2020] [\[Code\]][tblgrab2020-code] <a href="https://github.com/otaheri/GRAB/stargazers"><img src="https://img.shields.io/github/stars/otaheri/GRAB?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][tblgrab2020-project]
- **\[Dataset 2018\]** **FPHA** · First-Person Hand Action Benchmark (FPHA) · [\[Project\]][tblfpha2018] [\[Code\]][tblfpha2018-code] <a href="https://github.com/guiggh/hand_pose_action/stargazers"><img src="https://img.shields.io/github/stars/guiggh/hand_pose_action?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblfpha2018-dataset]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s4-1-3"></a>

#### 4.1.3 Human Videos

[Papers and methods](#methods-3) · [Datasets](#datasets-3) · [All four catalogs](#s4-1)

<a name="methods-3"></a>

**Papers and methods**

- **\[arXiv 2026\]** **ATLAS**: Agentic harness for whole-body intelligence from human video · [\[Paper\]][ren2026atlas] [\[Project\]][ren2026atlas-project]
- **\[arXiv 2026\]** **Ego2Robot**: Generating object-centric robot demonstrations from egocentric videos with Astra · [\[Paper\]][sec41arxiv261228251]
- **\[arXiv 2026\]** **EgoCraft**: A recipe for turning human experience into robot skills · [\[Paper\]][huang2026egocraft] [\[Code\]][huang2026egocraft-code] <a href="https://github.com/AgibotTech/EgoCraft/stargazers"><img src="https://img.shields.io/github/stars/AgibotTech/EgoCraft?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][huang2026egocraft-project]
- **\[arXiv 2026\]** **EMBODY**: From egocentric human demonstrations to whole-body humanoid loco-manipulation · [\[Paper\]][sec41arxiv261210702]
- **\[arXiv 2026\]** **Human, Meta-Human, Humanoid**: One small step toward scaling whole-body dexterous humanoid data from third-person videos · [\[Paper\]][sec41arxiv261223185] [\[Code\]][sec41arxiv261223185-code] <a href="https://github.com/swjTheDad/HMH/stargazers"><img src="https://img.shields.io/github/stars/swjTheDad/HMH?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec41arxiv261223185-project]
- **\[Release 2026\]** **Introducing S1**: In-context learning for robotics · [\[Release\]][skild2026s1]
- **\[ICRA 2026\]** **Masquerade**: Learning from in-the-wild human videos using data-editing · [\[Paper\]][new25arxiv250809976] [\[Project\]][new25arxiv250809976-project]
- **\[arXiv 2026\]** **Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations · [\[Paper\]][sec4liu2026pixelumi] [\[Project\]][sec4liu2026pixelumi-project]
- **\[arXiv 2026\]** **Praxis**: Distilling Physical Interaction Priors from Egocentric Videos for Generalizable Whole-Body Manipulation · [\[Paper\]][sec45praxis2026] [\[Project\]][sec45praxis2026-project]
- **\[arXiv 2026\]** **Re-enact, Don't Reconstruct**: Compiling Human Videos into Physically Grounded Humanoid Data · [\[Paper\]][sec45reenact2026] [\[Project\]][sec45reenact2026-project]
- **\[arXiv 2026\]** Robot learning from human videos: A survey · [\[Paper\]][sec41ma2026humanvideos] [\[Collection\]][sec41ma2026humanvideos-project]
- **\[IROS 2025\]** **Ag2x2**: Robust agent-agnostic visual representations for zero-shot bimanual manipulation · [\[Paper\]][new25arxiv250719817] [\[Code\]][new25arxiv250719817-code] <a href="https://github.com/ziyin-xiong/Ag2x2/stargazers"><img src="https://img.shields.io/github/stars/ziyin-xiong/Ag2x2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv250719817-project]
- **\[ICLR 2025\]** Latent action pretraining from videos · [\[Paper\]][sec4ye2025lapa] [\[Code\]][sec4ye2025lapa-code] <a href="https://github.com/LatentActionPretraining/LAPA/stargazers"><img src="https://img.shields.io/github/stars/LatentActionPretraining/LAPA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4ye2025lapa-project]
- **\[CoRL 2025\]** **VideoMimic** · Visual imitation enables contextual humanoid control · [\[Paper\]][allshire2025videomimic] [\[Code\]][allshire2025videomimic-code] <a href="https://github.com/hongsukchoi/VideoMimic/stargazers"><img src="https://img.shields.io/github/stars/hongsukchoi/VideoMimic?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][allshire2025videomimic-project]
- **\[RSS 2024\]** Any-point trajectory modeling for policy learning · [\[Paper\]][new25arxiv240100025] [\[Code\]][new25arxiv240100025-code] <a href="https://github.com/Large-Trajectory-Model/ATM/stargazers"><img src="https://img.shields.io/github/stars/Large-Trajectory-Model/ATM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv240100025-project]
- **\[CVPR 2024\]** **Ego-Exo4D**: Understanding skilled human activity from first- and third-person perspectives · [\[Paper\]][sec4grauman2024egoexo4d] [\[Project\]][sec4grauman2024egoexo4d-project]
- **\[ECCV 2024\]** **Track2Act**: Predicting point tracks from internet videos enables generalizable robot manipulation · [\[Paper\]][new25arxiv240501527] [\[Code\]][new25arxiv240501527-code] <a href="https://github.com/homangab/Track-2-Act/stargazers"><img src="https://img.shields.io/github/stars/homangab/Track-2-Act?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv240501527-project]
- **\[NeurIPS 2024\]** **VLMimic**: Vision language models are visual imitation learner for fine-grained actions · [\[Paper\]][new25arxiv241020927] [\[Project\]][new25arxiv241020927-project]
- **\[CoRL 2023\]** **R3M**: A universal visual representation for robot manipulation · [\[Paper\]][new25arxiv220312601] [\[Code\]][new25arxiv220312601-code] <a href="https://github.com/facebookresearch/r3m/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/r3m?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[CoRL 2023\]** **VideoDex**: Learning dexterity from internet videos · [\[Paper\]][new25arxiv221204498] [\[Project\]][new25arxiv221204498-project]
- **\[ICLR 2023\]** **VIP**: Towards universal visual reward and representation via value-implicit pre-training · [\[Paper\]][new25arxiv221000030] [\[Project\]][new25arxiv221000030-project]
- **\[CoRL 2023\]** **XSkill**: Cross embodiment skill discovery · [\[Paper\]][new25arxiv230709955] [\[Code\]][new25arxiv230709955-code] <a href="https://github.com/real-stanford/xskill/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/xskill?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv230709955-project]
- **\[ICCV 2021\]** **H2O**: Two hands manipulating objects for first person interaction recognition · [\[Paper\]][new25arxiv210411181] [\[Code\]][new25arxiv210411181-code] <a href="https://github.com/taeinkwon/h2oplayer/stargazers"><img src="https://img.shields.io/github/stars/taeinkwon/h2oplayer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv210411181-project] [\[Dataset\]][new25arxiv210411181-dataset]

<a name="datasets-3"></a>

**Datasets · Appendix A.3**

- **\[Dataset 2026\]** **EgoLive** · [\[Dataset\]][tblegolive2026]
- **\[Dataset 2026\]** **EgoSuite-Open100K** · [\[Dataset\]][tblegosuiteopen100k2026] [\[Project\]][tblegosuiteopen100k2026-project]
- **\[Dataset 2026\]** **EgoSurgHands** · [\[Project\]][tblegosurghands2026] [\[Code\]][tblegosurghands2026-code] <a href="https://github.com/monk1337/egoSurgHands/stargazers"><img src="https://img.shields.io/github/stars/monk1337/egoSurgHands?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][tblegosurghands2026-dataset]
- **\[Dataset 2026\]** **EgoVerse** · [\[Dataset\]][tblegoverse2026] [\[Code\]][tblegoverse2026-code] <a href="https://github.com/GaTech-RL2/EgoVerse/stargazers"><img src="https://img.shields.io/github/stars/GaTech-RL2/EgoVerse?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for GaTech-RL2/EgoVerse" height="18" align="absmiddle"></a>
- **\[Dataset 2026\]** **Gen-HumanEgo** · [\[Dataset\]][tblgenhumanego2026]
- **\[Dataset 2026\]** **Gen-HumanWholeBody** · [\[Dataset\]][tblgenhumanwholebody2026]
- **\[Dataset 2026\]** **HubEgo-100K** · [\[Dataset\]][tblhubego100k2026]
- **\[Dataset 2026\]** **HumanNet Ego** · [\[Dataset\]][tblhumannetego2026]
- **\[arXiv 2026\]** **Open-AoE**: An open egocentric manipulation dataset and toolchain for embodied learning · [\[Paper\]][new25arxiv260714183] [\[Code\]][new25arxiv260714183-code] <a href="https://github.com/ant-research/Open-AoE/stargazers"><img src="https://img.shields.io/github/stars/ant-research/Open-AoE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[Dataset 2026\]** **Human-1M-100K** · PhysicalAI-Human-1M-100K · [\[Dataset\]][tblhuman1m100k2026]
- **\[Dataset 2026\]** **RekaDaily-10k** (processed) · [\[Dataset\]][tblrekadaily10k2026]
- **\[Dataset 2026\]** **RoboCap-10k** · [\[Dataset\]][tblrobocap10k2026] [\[Project\]][tblrobocap10k2026-project]
- **\[Dataset 2026\]** **ZEGO Core** · [\[Dataset\]][tblzegocore2026]
- **\[Dataset 2025\]** **Egocentric-100K** · [\[Dataset\]][tblegocentric100k2025]
- **\[Dataset 2025\]** **HD-EPIC** · [\[Dataset\]][tblhdepic2025]
- **\[Dataset 2025\]** **HO-Cap** · [\[Repository\]][tblhocap2025] [\[Dataset\]][tblhocap2025-dataset]
- **\[Dataset 2025\]** **TASTE-Rob** · [\[Project\]][tbltasterob2025] [\[Dataset\]][tbltasterob2025-dataset]
- **\[Dataset 2024\]** **CaptainCook4D** · [\[Project\]][tblcaptaincook4d2024] [\[Downloader\]][tblcaptaincook4d2024-downloader] [\[Baselines\]][tblcaptaincook4d2024-baselines] [\[GitHub\]][tblcaptaincook4d2024-github]
- **\[Documentation 2024\]** **Ego-Exo4D v2** · Ego-Exo4D change log: V2 release · [\[Docs\]][egoexo4dv2release] [\[Dataset\]][egoexo4dv2release-dataset]
- **\[Dataset 2024\]** **ENIGMA-51** · [\[Dataset\]][tblenigma512024] [\[Code\]][tblenigma512024-code] <a href="https://github.com/fpv-iplab/ENIGMA-51/stargazers"><img src="https://img.shields.io/github/stars/fpv-iplab/ENIGMA-51?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[WACV 2024\]** **IndustReal**: A dataset for procedure step recognition handling execution errors in egocentric videos in an industrial-like setting · [\[Paper\]][tblindustreal2024] [\[Dataset\]][tblindustreal2024-dataset]
- **\[ICRA 2023\]** **ATTACH** dataset: Annotated two-handed assembly actions for human action understanding · [\[Paper\]][tblattach2023] [\[Dataset\]][tblattach2023-dataset]
- **\[Dataset 2023\]** **HODome** · [\[Dataset\]][tblhodome2023]
- **\[CVIU 2023\]** **MECCANO**: A multimodal egocentric dataset for humans behavior understanding in the industrial-like domain · [\[Paper\]][tblmeccanoMultimodal2023] [\[Dataset\]][tblmeccanoMultimodal2023-dataset]
- **\[CVPR 2022\]** **Assembly101**: A large-scale multi-view video dataset for understanding procedural activities · [\[Paper\]][sec4sener2022assembly101] [\[Dataset\]][sec4sener2022assembly101-dataset]
- **\[Dataset 2022\]** **BEHAVE** · [\[Dataset\]][tblbehave2022]
- **\[CVPR 2022\]** **Ego4D v1** · Ego4D: Around the world in 3,000 hours of egocentric video · [\[Paper\]][sec4grauman2022ego4d] [\[Dataset\]][sec4grauman2022ego4d-dataset]
- **\[CVPR 2022\]** **HOI4D**: A 4D egocentric dataset for category-level human-object interaction · [\[Paper\]][sec4liu2022hoi4d] [\[Dataset\]][sec4liu2022hoi4d-dataset]
- **\[Dataset 2022\]** **InterCap** · [\[Dataset\]][tblintercap2022] [\[Code\]][tblintercap2022-code] <a href="https://github.com/YinghaoHuang91/InterCap/stargazers"><img src="https://img.shields.io/github/stars/YinghaoHuang91/InterCap?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[IJCV 2022\]** **EPIC-KITCHENS-100** · Rescaling egocentric vision: Collection, pipeline and challenges for EPIC-KITCHENS-100 · [\[Paper\]][sec4damen2018epickitchens] [\[Dataset\]][sec4damen2018epickitchens-dataset]
- **\[Dataset 2021\]** **DexYCB** · [\[Dataset\]][tbldexycb2021]
- **\[Dataset 2021\]** **IKEA ASM** · IKEA Assembly Dataset (IKEA ASM) · [\[Dataset\]][tblikeaasm2021] [\[Code\]][tblikeaasm2021-code] <a href="https://github.com/IkeaASM/ikea_asm_dataset/stargazers"><img src="https://img.shields.io/github/stars/IkeaASM/ikea_asm_dataset?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[Dataset 2020\]** **HO-3D v2** · [\[Repository\]][tblho3dv22020]
- **\[Dataset 2019\]** **HowTo100M** · [\[Dataset\]][tblhowto100m2019]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s4-1-4"></a>

#### 4.1.4 Simulation

[Papers and methods](#methods-4) · [Datasets](#datasets-4) · [All four catalogs](#s4-1)

<a name="methods-4"></a>

**Papers and methods**

- **\[arXiv 2026\]** **AGILE**: A comprehensive workflow for humanoid loco-manipulation learning · [\[Paper\]][sec4zhao2026agile] [\[Code\]][sec4zhao2026agile-code] <a href="https://github.com/nvidia-isaac/WBC-AGILE/stargazers"><img src="https://img.shields.io/github/stars/nvidia-isaac/WBC-AGILE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **AHa-3D**: 3D-based feedback and refinement loop for agentic Real2Sim · [\[Paper\]][sec41xu2026aha3d] [\[Project\]][sec41xu2026aha3d-project]
- **\[arXiv 2026\]** **DiffGR00T**: Execution-aware differentiable training for humanoid whole-body vision-language-action models · [\[Paper\]][wu2026diffgr00t]
- **\[arXiv 2026\]** **Ego2Robot**: Generating object-centric robot demonstrations from egocentric videos with Astra · [\[Paper\]][sec41arxiv261228251]
- **\[arXiv 2026\]** **EmbodiedGen V2**: An agentic, simulation-ready 3D world engine for embodied AI · [\[Paper\]][sec4wang2026embodiedgenv2] [\[Code\]][sec4wang2026embodiedgenv2-code] <a href="https://github.com/HorizonRobotics/EmbodiedGen/stargazers"><img src="https://img.shields.io/github/stars/HorizonRobotics/EmbodiedGen?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4wang2026embodiedgenv2-project] [\[Dataset\]][sec4wang2026embodiedgenv2-dataset]
- **\[arXiv 2026\]** **Emelia**: An exploration–mastery–distillation loop for generalizable humanoid locomanipulation · [\[Paper\]][xu2026emelia] [\[Code\]][xu2026emelia-code] <a href="https://github.com/Nangongyeee/Emelia/stargazers"><img src="https://img.shields.io/github/stars/Nangongyeee/Emelia?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026emelia-project]
- **\[CVPR 2026\]** **Humanoid-GPT** · Humanoid generative pre-training for zero-shot motion tracking · [\[Paper\]][ch3v2ref200]
- **\[Article 2026\]** **Into the Omniverse**: How developers turn ideas into simulations with frontier AI agents · [\[Article\]][sec41nvidia2026agentsim]
- **\[arXiv 2026\]** **ManiLadder**: Benchmarking robot manipulation through a categorized and multi-difficulty level task ladder · [\[Paper\]][mmGaoLadder] [\[Code\]][mmGaoLadder-code] <a href="https://github.com/HeegerGao/ManiLadder-Benchmark/stargazers"><img src="https://img.shields.io/github/stars/HeegerGao/ManiLadder-Benchmark?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmGaoLadder-project] [\[Dataset\]][mmGaoLadder-dataset]
- **\[Documentation 2026\]** **Mobile manipulation**: OpenCabinetDrawer · [\[Docs\]][mmFetchDrawer]
- **\[arXiv 2026\]** **Narcissus**: Any-video, any-robot real-to-sim for sim-to-real agent evolution · [\[Paper\]][sec4cao2026narcissus] [\[Code\]][sec4cao2026narcissus-code] <a href="https://github.com/robota-ai/robota/stargazers"><img src="https://img.shields.io/github/stars/robota-ai/robota?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4cao2026narcissus-project]
- **\[CVPR 2026\]** Opening the sim-to-real door for humanoid pixel-to-action policy transfer · [\[Paper\]][mmXueDoor] [\[Code\]][mmXueDoor-code] <a href="https://github.com/NVlabs/GR00T-VisualSim2Real/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/GR00T-VisualSim2Real?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmXueDoor-project]
- **\[arXiv 2026\]** **OSCAR**: Omni-embodiment action-conditioned world model for robotics · [\[Paper\]][sec41arxiv260604463] [\[Project\]][sec41arxiv260604463-project]
- **\[arXiv 2026\]** **Real2Gym**: Building gyms from videos, bringing skills to robots · [\[Paper\]][sec41ren2026real2gym] [\[Code\]][sec41ren2026real2gym-code] <a href="https://github.com/real2gym/Real2Gym/stargazers"><img src="https://img.shields.io/github/stars/real2gym/Real2Gym?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec41ren2026real2gym-project]
- **\[arXiv 2026\]** **Real2Worlds2Real**: Scaling self-improving agentic Real2Sim2Real for robot manipulation · [\[Paper\]][gu2026r2w]
- **\[Documentation 2026\]** Replaying and converting trajectories · [\[Docs\]][mmReplayDocs]
- **\[Documentation 2026\]** **RigidEntity**: Contact forces and friction · [\[Docs\]][mmGenesisContact]
- **\[arXiv 2026\]** **RISC-3D**: Reconstructing interactive 3D scenes from real-world captures · [\[Paper\]][sec41chen2026risc3d] [\[Project\]][sec41chen2026risc3d-project]
- **\[arXiv 2026\]** **RoboSimStudio**: An interactive toolkit for human and agent rapid Real2Sim of robot manipulation tasks · [\[Paper\]][sec41arxiv261018835] [\[Code\]][sec41arxiv261018835-code] <a href="https://github.com/robosimstudio/robosimstudio/stargazers"><img src="https://img.shields.io/github/stars/robosimstudio/robosimstudio?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec41arxiv261018835-project]
- **\[CVPR 2026\]** **SAGE**: Scalable agentic 3D scene generation for embodied AI · [\[Paper\]][sec41xia2026sage] [\[Project\]][sec41xia2026sage-project]
- **\[ICML 2026\]** **SoMA**: A real-to-sim neural simulator for robotic soft-body manipulation · [\[Paper\]][sec41huang2026soma] [\[Code\]][sec41huang2026soma-code] <a href="https://github.com/Wrioste/SoMA/stargazers"><img src="https://img.shields.io/github/stars/Wrioste/SoMA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec41huang2026soma-project]
- **\[arXiv 2026\]** **SteadyTray**: Learning object balancing tasks in humanoid tray transport via residual reinforcement learning · [\[Paper\]][sec41huang2026steadytray] [\[Code\]][sec41huang2026steadytray-code] <a href="https://github.com/AllenHuangGit/steadytray/stargazers"><img src="https://img.shields.io/github/stars/AllenHuangGit/steadytray?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec41huang2026steadytray-project]
- **\[arXiv 2026\]** **Super Visual Mimic**: Learning perceptive humanoid control in hours · [\[Paper\]][liu2026supervisualmimic] [\[Code\]][liu2026supervisualmimic-code] <a href="https://github.com/SuperVisualMimic/SuperVisualMimic/stargazers"><img src="https://img.shields.io/github/stars/SuperVisualMimic/SuperVisualMimic?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][liu2026supervisualmimic-project]
- **\[CoRL 2026\]** **SuperMimic**: Scaling humanoid whole-body control with one differentiable world model · [\[Paper\]][ch3v2ref174] [\[Project\]][ch3v2ref174-project]
- **\[CVPR 2026\]** **VIRAL**: Visual sim-to-real at scale for humanoid loco-manipulation · [\[Paper\]][mmHeViral] [\[Project\]][mmHeViral-project]
- **\[arXiv 2026\]** **∇Mimic**: Ultra-efficient humanoid control with differentiable simulation · [\[Paper\]][lu2026nablamimic] [\[Code\]][lu2026nablamimic-code] <a href="https://github.com/sailab-ai/NablaMimic/stargazers"><img src="https://img.shields.io/github/stars/sailab-ai/NablaMimic?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][lu2026nablamimic-project]
- **\[RSS 2025\]** **ASAP**: Aligning simulation and real-world physics for learning agile humanoid whole-body skills · [\[Paper\]][mmHeASAP] [\[Code\]][mmHeASAP-code] <a href="https://github.com/LeCAR-Lab/ASAP/stargazers"><img src="https://img.shields.io/github/stars/LeCAR-Lab/ASAP?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[RSS 2025\]** Demonstrating GPU parallelized robot simulation and rendering for generalizable embodied AI with ManiSkill3 · [\[Paper\]][mmTaoMS3] [\[Code\]][mmTaoMS3-code] <a href="https://github.com/mani-skill/ManiSkill/stargazers"><img src="https://img.shields.io/github/stars/mani-skill/ManiSkill?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for mani-skill/ManiSkill" height="18" align="absmiddle"></a>
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]
- **\[IEEE RA-L 2025\]** Whole-body teleoperation for mobile manipulation at zero added cost · [\[Paper\]][new25arxiv240915095]
- **\[NeurIPS 2021\]** **Habitat 2.0**: Training home assistants to rearrange their habitat · [\[Paper\]][sec6szot2021habitat2] [\[Code\]][sec6szot2021habitat2-code] <a href="https://github.com/facebookresearch/habitat-lab/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/habitat-lab?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/habitat-lab" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6szot2021habitat2-benchmark]
- **\[Project n.d.\]** NVIDIA Isaac Sim · [\[Project\]][nvidiaIsaacSimWeb]

<a name="datasets-4"></a>

**Datasets · Appendix A.4**

- **\[CVPR 2026\]** **AutoMoMa** · Scalable trajectory generation for whole-body mobile manipulation · 500K trajectories · [\[Paper\]][tblsim260412565] [\[Project\]][tblsim260412565-project] [\[Dataset docs\]][AutoMoMaData26]
- **\[Benchmark 2026\]** **BEHAVIOR 2026** · 2026 BEHAVIOR Challenge · [\[Benchmark\]][tblsimbehavior2026]
- **\[arXiv 2026\]** **BiGym 2.0**: Benchmarking learned and agent-developed policies for humanoid household manipulation · [\[Paper\]][sec5zhang2026bigym2] [\[Code\]][sec5zhang2026bigym2-code] <a href="https://github.com/swirl-uk/BiGym2/stargazers"><img src="https://img.shields.io/github/stars/swirl-uk/BiGym2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2026bigym2-project] [\[Dataset\]][sec5zhang2026bigym2-dataset]
- **\[arXiv 2026\]** **EBench**: Elemental diagnosis of generalist mobile manipulation policies · [\[Paper\]][sec5gao2026ebench] [\[Code\]][sec5gao2026ebench-code] <a href="https://github.com/Sage-PhysicalAI/EBench/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/EBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5gao2026ebench-project] [\[Dataset\]][sec5gao2026ebench-dataset]
- **\[arXiv 2026\]** **FetchMan (bowl)** · FetchMan: Learning visual humanoid loco-manipulation policies from simulated experiences · 150K trajectories · [\[Paper\]][ch3v2ref192] [\[Project\]][ch3v2ref192-project]
- **\[arXiv 2026\]** **FetchMan (multi-object)** · 350K trajectories with object name labels · [\[Paper\]][ch3v2ref192] [\[Project\]][ch3v2ref192-project]
- **\[Benchmark 2026\]** **G1 Factory** Benchmark · [\[Benchmark\]][tblsimg1factory2026]
- **\[arXiv 2026\]** **Genie Sim 3.0**: A high-fidelity comprehensive simulation platform for humanoid robot · [\[Paper\]][sec6yin2026geniesim] [\[Code\]][sec6yin2026geniesim-code] <a href="https://github.com/AgibotTech/genie_sim/stargazers"><img src="https://img.shields.io/github/stars/AgibotTech/genie_sim?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec6yin2026geniesim-project]
- **\[arXiv 2026\]** **NVIDIA GRAIL** · GRAIL: Generating humanoid loco-manipulation from world models · [\[Paper\]][tblsim260605160] [\[Project\]][tblsim260605160-project]
- **\[arXiv 2026\]** **HUMANO**: A large-scale benchmark for generalist humanoid loco-manipulation · [\[Paper\]][sec5fu2026humano] [\[Code\]][sec5fu2026humano-code] <a href="https://github.com/Symbiosis-Robotics/HUMANO/stargazers"><img src="https://img.shields.io/github/stars/Symbiosis-Robotics/HUMANO?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5fu2026humano-project] [\[Dataset\]][sec5fu2026humano-dataset]
- **\[arXiv 2026\]** **Humanoid World**: A comprehensive benchmark for humanoid loco-manipulation from simulation to the real world · [\[Paper\]][sec5zuo2026humanoidworld] [\[Project\]][sec5zuo2026humanoidworld-project] [\[Dataset docs\]][HumWorldData26]
- **\[arXiv 2026\]** **HumanoidArena**: Benchmarking egocentric hierarchical whole-body learning · [\[Paper\]][sec5wang2026humanoidarena] [\[Code\]][sec5wang2026humanoidarena-code] <a href="https://github.com/William-wAng618/HumanoidArena/stargazers"><img src="https://img.shields.io/github/stars/William-wAng618/HumanoidArena?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026humanoidarena-project] [\[Dataset\]][sec5wang2026humanoidarena-dataset]
- **\[arXiv 2026\]** **HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks · [\[Paper\]][sec5guo2026humanoiddojo] [\[Code\]][sec5guo2026humanoiddojo-code] <a href="https://github.com/HumanoidDojo/HumanoidDojo-Benchmark/stargazers"><img src="https://img.shields.io/github/stars/HumanoidDojo/HumanoidDojo-Benchmark?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5guo2026humanoiddojo-project] [\[Dataset\]][sec5guo2026humanoiddojo-dataset] [\[Leaderboard\]][sec5guo2026humanoiddojo-benchmark]
- **\[arXiv 2026\]** **HumanoidMimicGen**: Data generation for loco-manipulation via whole-body planning · [\[Paper\]][tblsim260527724] [\[Project\]][tblsim260527724-project]
- **\[arXiv 2026\]** **HuScale**: Scalable task-level data generation for humanoid loco-manipulation with KeypointVLA · [\[Paper\]][tblsim261136260] [\[Project\]][tblsim261136260-project]
- **\[arXiv 2026\]** **LEGS**: Fine-tuning teleop-free VLAs for humanoid loco-manipulation in an embodied Gaussian splatting world · [\[Paper\]][tblsim260601458] [\[Project\]][tblsim260601458-project]
- **\[arXiv 2026\]** **LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation · [\[Paper\]][sec5zhu2026locoman] [\[Code\]][sec5zhu2026locoman-code] <a href="https://github.com/LocoManBench/LocoMan/stargazers"><img src="https://img.shields.io/github/stars/LocoManBench/LocoMan?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhu2026locoman-project] [\[Dataset\]][sec5zhu2026locoman-dataset]
- **\[arXiv 2026\]** **LocoManiLab**: A unified testbed for data, policies, controllers, and deployment in humanoid loco-manipulation · [\[Paper\]][sec5wang2026locomanilab] [\[Code\]][sec5wang2026locomanilab-code] <a href="https://github.com/Gamma-Robot/LocoManiLab/stargazers"><img src="https://img.shields.io/github/stars/Gamma-Robot/LocoManiLab?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026locomanilab-project] [\[Dataset\]][sec5wang2026locomanilab-dataset]
- **\[arXiv 2026\]** **MIKASA-Robo-MMM**: Evaluating memory in mobile manipulation · [\[Paper\]][sec5volovikov2026mikasarobommm] [\[Code\]][sec5volovikov2026mikasarobommm-code] <a href="https://github.com/jezvgg/MIKASA-Robo-MMM/stargazers"><img src="https://img.shields.io/github/stars/jezvgg/MIKASA-Robo-MMM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5volovikov2026mikasarobommm-project]
- **\[ECCV 2026\]** **MobileManiDataset** · MobileManiBench: Simplifying model verification for mobile manipulation · [\[Paper\]][sec5wang2026mobilemanibench] [\[Code\]][sec5wang2026mobilemanibench-code] <a href="https://github.com/DexHand/MobileManiBench/stargazers"><img src="https://img.shields.io/github/stars/DexHand/MobileManiBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026mobilemanibench-project] [\[Dataset\]][sec5wang2026mobilemanibench-dataset]
- **\[arXiv 2026\]** **MolmoBot-Data** · MolmoB0T: Large-scale simulation enables zero-shot manipulation · [\[Paper\]][new25arxiv260316861] [\[Project\]][new25arxiv260316861-project]
- **\[ICLR 2026\]** **MoMaGen**: Generating demonstrations under soft and hard constraints for multi-step bimanual mobile manipulation · [\[Paper\]][new25arxiv251018316] [\[Project\]][new25arxiv251018316-project]
- **\[arXiv 2026\]** **RoboCasa-Long** · MOST: Memory of object states and task progress for long-horizon mobile manipulation · Episode annotations · [\[Paper\]][ch3ref19] [\[Code\]][ch3ref19-code] <a href="https://github.com/diqihe666/MOST-vla/stargazers"><img src="https://img.shields.io/github/stars/diqihe666/MOST-vla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref19-project] [\[Dataset\]][RCLongData26]
- **\[arXiv 2026\]** **OASIS**: From simulation data collection to real-world humanoid loco-manipulation · [\[Paper\]][tblsim260608548] [\[Project\]][tblsim260608548-project]
- **\[arXiv 2026\]** **PAMM** · How should robots ACT? evaluating preference-aligned mobile manipulation · Franka simulation data · [\[Paper\]][sec5song2026pamm] [\[Code\]][sec5song2026pamm-code] <a href="https://github.com/HCPLab-SYSU/PAMM/stargazers"><img src="https://img.shields.io/github/stars/HCPLab-SYSU/PAMM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5song2026pamm-project] [\[Dataset\]][PAMMData26] [\[Benchmark\]][sec5song2026pamm-benchmark]
- **\[arXiv 2026\]** **RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation · [\[Paper\]][sec5chen2026robocasamem] [\[Code\]][sec5chen2026robocasamem-code] <a href="https://github.com/SiHhangChen/RoboCasa-Mem/stargazers"><img src="https://img.shields.io/github/stars/SiHhangChen/RoboCasa-Mem?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026robocasamem-project] [\[Dataset\]][sec5chen2026robocasamem-dataset]
- **\[ICLR 2026\]** **RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots · [\[Paper\]][sec5nasiriany2026robocasa365] [\[Code\]][sec5nasiriany2026robocasa365-code] <a href="https://github.com/robocasa/robocasa/stargazers"><img src="https://img.shields.io/github/stars/robocasa/robocasa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5nasiriany2026robocasa365-project] [\[Leaderboard\]][sec5nasiriany2026robocasa365-benchmark]
- **\[arXiv 2026\]** **RoboHome**: Whole-home simulation scene and data generation for embodied long-horizon loco-manipulation · [\[Paper\]][tblsim261137700] [\[Project\]][tblsim261137700-project]
- **\[arXiv 2026\]** **SIMPLE (rendered)** · SIMPLE: Simulation-based policy learning and evaluation for humanoid loco-manipulation · [\[Paper\]][sec5wei2026simple] [\[Code\]][sec5wei2026simple-code] <a href="https://github.com/physical-superintelligence-lab/SIMPLE/stargazers"><img src="https://img.shields.io/github/stars/physical-superintelligence-lab/SIMPLE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wei2026simple-project] [\[Dataset\]][sec5wei2026simple-dataset]
- **\[arXiv 2026\]** **SimAction** · SimVLA: Zero-shot sim-to-real VLA learning for mobile manipulation · About 200K trajectories from skill scripts and planning · [\[Paper\]][sec4baik2026simvla] [\[Project\]][sec4baik2026simvla-project]
- **\[arXiv 2026\]** **SimDeploy** · SimVLA policy rollouts · 22K trajectories · [\[Paper\]][sec4baik2026simvla] [\[Project\]][sec4baik2026simvla-project]
- **\[Technical report 2026\]** **SuperSONIC**: Scaling and unifying perceptive skills for humanoid loco-manipulation · [\[Report\]][sec5luo2026supersonic] [\[Project\]][sec5luo2026supersonic-project]
- **\[CoRL 2026\]** **WANDA** · Worlds in one demo: A synthetic data engine for learning open-world mobile manipulation · [\[Paper\]][guo2026wanda] [\[Project\]][guo2026wanda-project] [\[Dataset\]][WANDAData26]
- **\[arXiv 2026\]** **Zero-HLM**: Generalizable humanoid loco-manipulation without real robot data · [\[Paper\]][sec5yang2026zerohlm] [\[Code\]][sec5yang2026zerohlm-code] <a href="https://github.com/BIGAI-General-Vision-Lab/Zero-HLM/stargazers"><img src="https://img.shields.io/github/stars/BIGAI-General-Vision-Lab/Zero-HLM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5yang2026zerohlm-project] [\[Dataset\]][sec5yang2026zerohlm-dataset]
- **\[CoRL 2025\]** **BiGym**: A demo-driven mobile bi-manual manipulation benchmark · [\[Paper\]][new25arxiv240707788] [\[Project\]][new25arxiv240707788-project]
- **\[ICRA 2025\]** **DexMimicGen**: Automated data generation for bimanual dexterous manipulation via imitation learning · [\[Paper\]][tblsim241024185] [\[Project\]][tblsim241024185-project]
- **\[Dataset 2025\]** **Isaac Lab Arena** · G1 loco-manipulation task · [\[Dataset\]][tblsimisaaclabarena2025]
- **\[CVPR 2025\]** **MobileH2R**: Learning generalizable human to mobile robot handover exclusively from scalable and diverse synthetic data · [\[Paper\]][tblsim250104595] [\[Project\]][tblsim250104595-project]
- **\[IEEE RA-L 2025\]** **M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes · [\[Paper\]][sec5zhang2025m3bench] [\[Code\]][sec5zhang2025m3bench-code] <a href="https://github.com/TooSchoolForCool/M3Bench/stargazers"><img src="https://img.shields.io/github/stars/TooSchoolForCool/M3Bench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2025m3bench-project] [\[Dataset\]][sec5zhang2025m3bench-dataset]
- **\[arXiv 2025\]** **RoboBenchMart**: Benchmarking robots in retail environment · [\[Paper\]][tblsim251110276] [\[Project\]][tblsim251110276-project]
- **\[IROS 2025\]** **LAMBDA** · λ: A benchmark for data-efficiency in long-horizon indoor mobile manipulation robotics · [\[Paper\]][sec5jaafar2024lambda] [\[Code\]][sec5jaafar2024lambda-code] <a href="https://github.com/h2r/LAMBDA/stargazers"><img src="https://img.shields.io/github/stars/h2r/LAMBDA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5jaafar2024lambda-project]
- **\[RSS 2024\]** **RoboCasa**: Large-scale simulation of everyday tasks for generalist robots · [\[Paper\]][tblsim240602523] [\[Project\]][tblsim240602523-project] [\[RoboCasa365 paper\]][sec5nasiriany2026robocasa365]
- **\[ICLR 2023\]** **ManiSkill2**: A unified benchmark for generalizable manipulation skills · [\[Paper\]][tblsim230204659] [\[Project\]][tblsim230204659-project]
- **\[CoRL 2023\]** **MimicGen**: A data generation system for scalable robot learning using human demonstrations · [\[Paper\]][sec4mandlekar2023mimicgen] [\[Code\]][sec4mandlekar2023mimicgen-code] <a href="https://github.com/NVlabs/mimicgen/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/mimicgen?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4mandlekar2023mimicgen-project]
- **\[NeurIPS 2021\]** **ManiSkill**: Generalizable manipulation skill benchmark with large-scale demonstrations · [\[Paper\]][tblsim210714483] [\[Code\]][tblsim210714483-code] <a href="https://github.com/mani-skill/ManiSkill/stargazers"><img src="https://img.shields.io/github/stars/mani-skill/ManiSkill?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for mani-skill/ManiSkill" height="18" align="absmiddle"></a>

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s4-2"></a>

### 4.2 Data Processing

**Visual and schema screening**

- **\[arXiv 2025\]** **RoboMIND 2.0**: A multimodal, bimanual mobile manipulation dataset for generalizable embodied intelligence · [\[Paper\]][new25arxiv251224653] [\[Project\]][new25arxiv251224653-project] [\[Dataset\]][new25arxiv251224653-dataset]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[ICRA 2024\]** **Open X-Embodiment**: Robotic learning datasets and RT-X models · [\[Paper\]][sec4openx2024] [\[Code\]][sec4openx2024-code] <a href="https://github.com/google-deepmind/open_x_embodiment/stargazers"><img src="https://img.shields.io/github/stars/google-deepmind/open_x_embodiment?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4openx2024-project]

**Temporal alignment**

- **\[arXiv 2026\]** **Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations · [\[Paper\]][sec4liu2026pixelumi] [\[Project\]][sec4liu2026pixelumi-project]

**Kinematic and 3D reconstruction**

- **\[CVPR 2026\]** **CARI4D**: Category agnostic 4D reconstruction of human-object interaction · [\[Paper\]][new25arxiv251211988] [\[Code\]][new25arxiv251211988-code] <a href="https://github.com/NVlabs/CARI4D/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/CARI4D?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv251211988-project]
- **\[arXiv 2026\]** **Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation · [\[Paper\]][sec4huang2026mobileumi]
- **\[arXiv 2026\]** **OSCAR**: Omni-embodiment action-conditioned world model for robotics · [\[Paper\]][sec41arxiv260604463] [\[Project\]][sec41arxiv260604463-project]
- **\[CoRL 2025\]** **CLONE**: Closed-loop whole-body humanoid teleoperation for long-horizon tasks · [\[Paper\]][sec4li2025clone] [\[Code\]][sec4li2025clone-code] <a href="https://github.com/humanoid-clone/CLONE/stargazers"><img src="https://img.shields.io/github/stars/humanoid-clone/CLONE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4li2025clone-project]
- **\[CVPR 2025\]** **HaWoR**: World-space hand motion reconstruction from egocentric videos · [\[Paper\]][new25arxiv250102973] [\[Code\]][new25arxiv250102973-code] <a href="https://github.com/ThunderVVV/HaWoR/stargazers"><img src="https://img.shields.io/github/stars/ThunderVVV/HaWoR?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv250102973-project]

**Embodiment and observation adaptation**

- **\[arXiv 2026\]** **Any2Act**: Scaling in-context robot learning from heterogeneous demonstrations · [\[Paper\]][ren2026any2act] [\[Code\]][ren2026any2act-code] <a href="https://github.com/GalaxyGeneralRobotics/Any2Act/stargazers"><img src="https://img.shields.io/github/stars/GalaxyGeneralRobotics/Any2Act?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ren2026any2act-project]
- **\[arXiv 2026\]** **EgoTrack**: Learning humanoid loco-manipulation from human egocentric demonstrations · [\[Paper\]][wang2026egotrack]
- **\[arXiv 2026\]** **From legs to wheels**: Embodiment-aware human motion retargeting for mobile-base humanoids · [\[Paper\]][new25arxiv261008381]
- **\[arXiv 2026\]** **MoMaSplat**: Dynamic novel-view demonstration augmentation for mobile manipulation · [\[Paper\]][sec4kumar2026momasplat] [\[Project\]][sec4kumar2026momasplat-project]
- **\[ICRA 2026\]** **OmniRetarget**: Interaction-preserving data generation for humanoid whole-body loco-manipulation and scene interaction · [\[Paper\]][new25arxiv250926633] [\[Project\]][new25arxiv250926633-project]
- **\[arXiv 2026\]** **Σ0**: From human interaction and motion to humanoid loco-manipulation · [\[Paper\]][guan2026sigma0]

**Signal and cross-modal filtering**

- **\[Science Robotics 2026\]** A careful examination of large behavior models for multitask dexterous manipulation · [\[Paper\]][trilbm2025careful]
- **\[arXiv 2026\]** **GigaBrain-0.7**: Scaling embodied foundation models to emergent capabilities with a three-system architecture · [\[Paper\]][gigabrain2026scaling]
- **\[arXiv 2026\]** Qwen-RobotManip technical report: Alignment unlocks scale for robotic manipulation foundation models · [\[Paper\]][new25arxiv260617846] [\[Code\]][new25arxiv260617846-code] <a href="https://github.com/QwenLM/Qwen-RobotManip/stargazers"><img src="https://img.shields.io/github/stars/QwenLM/Qwen-RobotManip?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>

**Hierarchical and multi-track annotation**

- **\[arXiv 2026\]** Automatic labelling for bimanual mobile manipulation · [\[Paper\]][new25arxiv260924059]
- **\[Documentation 2026\]** Subtask annotations · [\[Docs\]][robocasa2026subtaskdocs]
- **\[Release 2026\]** **WALL-OSS-1.0**: Understand more, act better · [\[Release\]][new25walloss]

**Validation and curation**

- **\[arXiv 2026\]** **EgoCraft**: A recipe for turning human experience into robot skills · [\[Paper\]][huang2026egocraft] [\[Code\]][huang2026egocraft-code] <a href="https://github.com/AgibotTech/EgoCraft/stargazers"><img src="https://img.shields.io/github/stars/AgibotTech/EgoCraft?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][huang2026egocraft-project]
- **\[arXiv 2026\]** **HiFi-UMI**: Learning deployable manipulation policies from high-fidelity UMI data alone · [\[Paper\]][new25arxiv260725895] [\[Project\]][new25arxiv260725895-project]
- **\[arXiv 2026\]** **RAPID**: Architecture-agnostic post-training for real-world humanoid manipulation · [\[Paper\]][song2026rapid] [\[Project\]][song2026rapid-project]
- **\[arXiv 2026\]** Whole-body mobile manipulation using offline reinforcement learning on sub-optimal controllers · [\[Paper\]][sec5jauhri2026wholemoma] [\[Project\]][sec5jauhri2026wholemoma-project]
- **\[RSS 2026\]** **π*0.6**: A VLA that learns from experience · [\[Paper\]][amin2026pistar06] [\[Project\]][amin2026pistar06-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s5"></a>

## 🎛️ 5. Observation and Action Representations

**Overview**

- **\[ICRA 2024\]** **ActPerMoMa** · Active-perceptive motion generation for mobile manipulation · [\[Paper\]][sec4jauhri2024actpermoma] [\[Code\]][sec4jauhri2024actpermoma-code] <a href="https://github.com/pearl-robot-lab/ActPerMoMa/stargazers"><img src="https://img.shields.io/github/stars/pearl-robot-lab/ActPerMoMa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4jauhri2024actpermoma-project]

<a name="s5-1"></a>

### 5.1 Observation Representation

**Multimodal sensing**

- **\[arXiv 2026\]** **BeyondEgo**: Learning to act beyond egocentric perception via humanoid ego-exo foresight · [\[Paper\]][yang2026beyondego]
- **\[ICRA 2026\]** **DSPv2**: Improved dense policy for effective and generalizable whole-body mobile manipulation · [\[Paper\]][su2026dspv2] [\[Code\]][su2026dspv2-code] <a href="https://github.com/Selen-Suyue/DSPv2/stargazers"><img src="https://img.shields.io/github/stars/Selen-Suyue/DSPv2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][su2026dspv2-project]
- **\[arXiv 2026\]** **SG-VLA**: Learning spatially-grounded vision-language-action models for mobile manipulation · [\[Paper\]][tu2026sgvla] [\[Code\]][tu2026sgvla-code] <a href="https://github.com/TRS07170/SG-VLA/stargazers"><img src="https://img.shields.io/github/stars/TRS07170/SG-VLA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][tu2026sgvla-project]

**Scene representations**

- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[ICRA 2024\]** **ConceptGraphs**: Open-vocabulary 3D scene graphs for perception and planning · [\[Paper\]][gu2024conceptgraphs] [\[Code\]][gu2024conceptgraphs-code] <a href="https://github.com/concept-graphs/concept-graphs/stargazers"><img src="https://img.shields.io/github/stars/concept-graphs/concept-graphs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][gu2024conceptgraphs-project]

**Memory mechanisms**

- **\[Release 2026\]** **AI WAVE**: AGIBOT introduces the Genie Master embodied agent framework and demonstrates Physical RSI in a real-world application for the first time · [\[Release\]][agibot2026geniemaster]
- **\[arXiv 2026\]** **MOST**: Memory of object states and task progress for long-horizon mobile manipulation · [\[Paper\]][ch3ref19] [\[Code\]][ch3ref19-code] <a href="https://github.com/diqihe666/MOST-vla/stargazers"><img src="https://img.shields.io/github/stars/diqihe666/MOST-vla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref19-project] [\[Dataset\]][ch3ref19-dataset]
- **\[arXiv 2026\]** **RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation · [\[Paper\]][sec5chen2026robocasamem] [\[Code\]][sec5chen2026robocasamem-code] <a href="https://github.com/SiHhangChen/RoboCasa-Mem/stargazers"><img src="https://img.shields.io/github/stars/SiHhangChen/RoboCasa-Mem?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026robocasamem-project] [\[Dataset\]][sec5chen2026robocasamem-dataset]
- **\[ICML 2026\]** Spatial memory for out-of-vision manipulation in vision-language-action · [\[Paper\]][new25arxiv260522283]
- **\[arXiv 2026\]** **WB-RSI**: Recursive self-improvement for humanoid whole-body manipulation through world-model planning and active perception · [\[Paper\]][zhang2026wbrsi] [\[Project\]][zhang2026wbrsi-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s5-2"></a>

### 5.2 Action Parameterization

[Policy action spaces by interface (Appendix B)](#policy-action-spaces)

**Body-part actions**

- **\[arXiv 2026\]** **Body schema policy**: Body as the vision-action interface for efficient robot loco-manipulation · [\[Paper\]][sec42zhang2026bsp]
- **\[arXiv 2026\]** Demystifying action space design for robotic manipulation policies · [\[Paper\]][feng2026demystifying]
- **\[ICRA 2026\]** **HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control · [\[Paper\]][sundaresan2026homer] [\[Code\]][sundaresan2026homer-code] <a href="https://github.com/priyasundaresan/homer/stargazers"><img src="https://img.shields.io/github/stars/priyasundaresan/homer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sundaresan2026homer-project]
- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[arXiv 2026\]** **KPI**: A promptable kernel for physical interaction on humanoids · [\[Paper\]][ch3v2ref201] [\[Project\]][ch3v2ref201-project]
- **\[arXiv 2026\]** **FLoRe** · Learning force-reactive humanoid loco-manipulation · [\[Paper\]][li2026flore] [\[Code\]][li2026flore-code] <a href="https://github.com/amazon-far/FLoRe/stargazers"><img src="https://img.shields.io/github/stars/amazon-far/FLoRe?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][li2026flore-project]
- **\[arXiv 2026\]** **MoPA**: Coordinated mobile manipulation via subsystem-specific perception alignment · [\[Paper\]][chen2026mopa] [\[Project\]][chen2026mopa-project]
- **\[arXiv 2026\]** Multisensory continual learning: Adapting pretrained visuomotor policies to force · [\[Paper\]][new25arxiv260630988] [\[Project\]][new25arxiv260630988-project]
- **\[arXiv 2026\]** **Opt2VLA**: Force-aware vision-language-action for contact-rich humanoid whole-body manipulation · [\[Paper\]][liu2026opt2vla] [\[Project\]][liu2026opt2vla-project]
- **\[arXiv 2026\]** **Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation · [\[Paper\]][ch3ref04] [\[Project\]][ch3ref04-project]
- **\[CoRL 2025\]** Action space design in reinforcement learning for robot motor skills · [\[Paper\]][esser2025actionspace]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]
- **\[arXiv 2024\]** Optimizing active perception for learning simultaneous viewpoint selection and manipulation with diffusion policy · [\[Paper\]][sun2024optimizing]
- **\[CVPR 2019\]** On the continuity of rotation representations in neural networks · [\[Paper\]][zhou2019continuity] [\[Code\]][zhou2019continuity-code] <a href="https://github.com/papagina/RotationContinuity/stargazers"><img src="https://img.shields.io/github/stars/papagina/RotationContinuity?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhou2019continuity-project]

**Whole-body actions**

- **\[arXiv 2026\]** **AgentHOI**: A promptable agentic framework for robust humanoid-object interaction · [\[Paper\]][liu2026agenthoi] [\[Project\]][liu2026agenthoi-project]
- **\[arXiv 2026\]** **ATLAS**: Agentic harness for whole-body intelligence from human video · [\[Paper\]][ren2026atlas] [\[Project\]][ren2026atlas-project]
- **\[arXiv 2026\]** **CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors · [\[Paper\]][sec42han2026champ] [\[Project\]][sec42han2026champ-project]
- **\[System 2026\]** **Dyna-2.1**: A physical agent for end-to-end workflows · [\[Source\]][dyna2026dyna21]
- **\[Model 2026\]** GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model · [\[Model\]][nvidia2026gr00tn17g1]
- **\[Model 2026\]** GR00T-N1.7-3B model card · [\[Model\]][nvidia2026gr00tn17] [\[Project\]][nvidia2026gr00tn17-project]
- **\[Release 2026\]** **Introducing COSA 0.5**: A whole-body capability upgrade for the humanoid VLA V³-0 · [\[Release\]][limx2026cosa05] [\[Project\]][limx2026cosa05-project]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[arXiv 2026\]** **MotionWAM**: Towards foundation world action models for real-time humanoid loco-manipulation · [\[Paper\]][encsyncmotionwam] [\[Project\]][encsyncmotionwam-project]
- **\[arXiv 2026\]** **Nav2Manip**: Bridging long-horizon navigation and physical manipulation with a unified model · [\[Paper\]][liu2026nav2manip] [\[Project\]][liu2026nav2manip-project]
- **\[arXiv 2026\]** **OpenRUA**: Robot-use agents are zero-shot visuomotor policies · [\[Paper\]][chu2026openrua] [\[Code\]][chu2026openrua-code] <a href="https://github.com/terminalworld/OpenRUA/stargazers"><img src="https://img.shields.io/github/stars/terminalworld/OpenRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[ICLR 2025\]** **RDT-1B**: A diffusion foundation model for bimanual manipulation · [\[Paper\]][sec42liu2025rdt] [\[Code\]][sec42liu2025rdt-code] <a href="https://github.com/thu-ml/RoboticsDiffusionTransformer/stargazers"><img src="https://img.shields.io/github/stars/thu-ml/RoboticsDiffusionTransformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec42liu2025rdt-project]
- **\[arXiv 2024\]** **HOVER**: Versatile neural whole-body controller for humanoid robots · [\[Paper\]][he2024hover] [\[Project\]][he2024hover-project]
- **\[ACM Transactions on Graphics 2024\]** **MaskedMimic**: Unified physics-based character control through masked motion inpainting · [\[Paper\]][tessler2024maskedmimic] [\[Code\]][tessler2024maskedmimic-code] <a href="https://github.com/NVlabs/ProtoMotions/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/ProtoMotions?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[ICRA 2023\]** **Code as policies**: Language model programs for embodied control · [\[Paper\]][liang2023codeaspolicies] [\[Code\]][liang2023codeaspolicies-code] <a href="https://github.com/google-research/google-research/stargazers"><img src="https://img.shields.io/github/stars/google-research/google-research?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for google-research/google-research" height="18" align="absmiddle"></a> [\[Project\]][liang2023codeaspolicies-project]
- **\[CoRL 2023\]** **SayCan** · Do as I can, not as I say: Grounding language in robotic affordances · [\[Paper\]][ichter2023saycan] [\[Code\]][ichter2023saycan-code] <a href="https://github.com/google-research/google-research/stargazers"><img src="https://img.shields.io/github/stars/google-research/google-research?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for google-research/google-research" height="18" align="absmiddle"></a> [\[Project\]][ichter2023saycan-project]
- **\[RSS 2023\]** **RT-1**: Robotics transformer for real-world control at scale · [\[Paper\]][sec4brohan2022rt1] [\[Code\]][sec4brohan2022rt1-code] <a href="https://github.com/google-research/robotics_transformer/stargazers"><img src="https://img.shields.io/github/stars/google-research/robotics_transformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4brohan2022rt1-project]

<a name="policy-action-spaces"></a>

#### Policy Action Spaces · Appendix B

Appendix B compares 44 configurations across five action spaces. The 46 sources below follow the table order. A system can appear in more than one group when its action interface changes.

[Joint space](#actions-joint) · [Task space](#actions-task) · [Mixed](#actions-mixed) · [Unified](#actions-unified) · [Latent](#actions-latent)

<a name="actions-joint"></a>

**Joint space**

- **\[arXiv 2026\]** **RynnBrain 1.1 (S1 and Tianji)**: Towards more capable and generalizable embodied foundation model · [\[Paper\]][b260717977]
- **\[arXiv 2026\]** **BSP** · Body schema policy: Body as the vision-action interface for efficient robot loco-manipulation · [\[Paper\]][sec42zhang2026bsp]
- **\[arXiv 2026\]** **PrimeU** · Human-as-Humanoid: Enabling zero-shot humanoid learning from ego-exo human videos with human-aligned embodiments · [\[Paper\]][b260632009]

<a name="actions-task"></a>

**Task space**

- **\[RSS 2023\]** **RT-1**: Robotics transformer for real-world control at scale · [\[Paper\]][sec4brohan2022rt1] [\[Code\]][sec4brohan2022rt1-code] <a href="https://github.com/google-research/robotics_transformer/stargazers"><img src="https://img.shields.io/github/stars/google-research/robotics_transformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4brohan2022rt1-project]
- **\[arXiv 2026\]** **Nav2Manip**: Bridging long-horizon navigation and physical manipulation with a unified model · [\[Paper\]][liu2026nav2manip] [\[Project\]][liu2026nav2manip-project]
- **\[Report 2025\]** **PI Human-to-Robot** · Emergence of human to robot transfer in vision-language-action models · [\[Report\]][abH2R]
- **\[arXiv 2026\]** **WEVO**: World model-enabled VLA optimization for whole-body loco-manipulation · [\[Paper\]][b261125251]
- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[arXiv 2026\]** **EgoLoAF**: Learning humanoid loco-manipulation from egocentric demonstrations with hand-object affordances · [\[Paper\]][b261132260]

<a name="actions-mixed"></a>

**Mixed**

- **\[arXiv 2026\]** **SG-VLA**: Learning spatially-grounded vision-language-action models for mobile manipulation · [\[Paper\]][tu2026sgvla] [\[Code\]][tu2026sgvla-code] <a href="https://github.com/TRS07170/SG-VLA/stargazers"><img src="https://img.shields.io/github/stars/TRS07170/SG-VLA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][tu2026sgvla-project]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[RSS 2025\]** **π0**: A vision-language-action flow model for general robot control · [\[Paper\]][black2025pi0] [\[Code\]][black2025pi0-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][black2025pi0-project]
- **\[arXiv 2026\]** **PanoVLA** · Learning panorama-aware VLA for mobile manipulation with whole-body teleoperation · [\[Paper\]][sec4yang2026panovla]
- **\[IEEE RA-L 2026\]** **EMMA**: Scaling mobile manipulation via egocentric human data · [\[Paper\]][ch3ref18] [\[Code\]][ch3ref18-code] <a href="https://github.com/GaTech-RL2/EgoVerse/stargazers"><img src="https://img.shields.io/github/stars/GaTech-RL2/EgoVerse?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for GaTech-RL2/EgoVerse" height="18" align="absmiddle"></a> [\[Project\]][ch3ref18-project]
- **\[CoRL 2025\]** **π0.5**: A vision-language-action model with open-world generalization · [\[Paper\]][pi2025pi05] [\[Code\]][pi2025pi05-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][pi2025pi05-project]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[arXiv 2026\]** **HAF-VLA**: Hierarchical action flow framework for humanoid vision-language-action control · [\[Paper\]][b261026584]
- **\[arXiv 2026\]** **OpenHLM**: An empirical recipe for whole-body humanoid loco-manipulation · [\[Paper\]][b260622174]
- **\[RSS 2026\]** **Ψ0**: An open foundation model towards universal humanoid loco-manipulation · [\[Paper\]][wei2026psi0] [\[Code\]][wei2026psi0-code] <a href="https://github.com/physical-superintelligence-lab/Psi0/stargazers"><img src="https://img.shields.io/github/stars/physical-superintelligence-lab/Psi0?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][wei2026psi0-project] [\[Proceedings\]][wei2026psi0-proceedings]
- **\[arXiv 2026\]** **Xiaomi-Robotics-1**: Scaling vision-language-action models with over 100K hours of real-world trajectories · [\[Paper\]][sec4xiaomi2026robotics1] [\[Code\]][sec4xiaomi2026robotics1-code] <a href="https://github.com/XiaomiRobotics/Xiaomi-Robotics-1/stargazers"><img src="https://img.shields.io/github/stars/XiaomiRobotics/Xiaomi-Robotics-1?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4xiaomi2026robotics1-project] [\[RoboCasa365 model\]][abXconfig] [\[Evaluation script\]][sec4xiaomi2026robotics1-evaluation-script]
- **\[Model 2026\]** **RLDX-1.1** · RLDX-1.1-FT-RC365 checkpoint for RoboCasa365 · [\[Model\]][sec42rldx2026rc365] [\[Policy config\]][sec42rldx2026rc365-policy-config] [\[Controller config\]][sec42rldx2026rc365-controller-config]
- **\[arXiv 2026\]** **Holo-M** · Humanoid loco-manipulation with discrete VLA model · [\[Paper\]][sec4holom2026]
- **\[arXiv 2026\]** **WB-WAM**: Heterogeneous body-hand pre-training for humanoid loco-manipulation · [\[Paper\]][ch3v2ref169] [\[Project\]][ch3v2ref169-project]
- **\[Model 2026\]** **GR00T N1.7** · GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model · [\[Model\]][nvidia2026gr00tn17g1]

<a name="actions-unified"></a>

**Unified**

- **\[arXiv 2026\]** **VLAct** · Beyond data scaling: Representation-centric continued pre-training for vision-language-action models · [\[Paper\]][abVLAct]
- **\[arXiv 2026\]** **WALL-OSS-0.5** technical report · [\[Paper\]][yu2026walloss05] [\[Code\]][yu2026walloss05-code] <a href="https://github.com/X-Square-Robot/wall-x/stargazers"><img src="https://img.shields.io/github/stars/X-Square-Robot/wall-x?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yu2026walloss05-project]
- **\[arXiv 2026\]** **Galaxea G0.5** · G0.5: One autoregressive stream for robot reasoning and action · [\[Paper\]][new25arxiv260811739] [\[Project\]][new25arxiv260811739-project]
- **\[arXiv 2026\]** **EgoCraft**: A recipe for turning human experience into robot skills · [\[Paper\]][huang2026egocraft] [\[Code\]][huang2026egocraft-code] <a href="https://github.com/AgibotTech/EgoCraft/stargazers"><img src="https://img.shields.io/github/stars/AgibotTech/EgoCraft?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][huang2026egocraft-project]
- **\[Project 2026\]** **UnifoLM-WLA-1.0** · [\[Project\]][unitree2026unifolmwla] [\[Code\]][unitree2026unifolmwla-code] <a href="https://github.com/unitreerobotics/unifolm-wla/stargazers"><img src="https://img.shields.io/github/stars/unitreerobotics/unifolm-wla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Docs\]][unitree2026unifolmwla-docs] [\[Action schema\]][unitree2026unifolmwla-action-schema]
- **\[arXiv 2026\]** **LingBot-VLA 2.0** · From foundation to application: Improving VLA models in practice · [\[Paper\]][b260706403]
- **\[arXiv 2026\]** **Qwen-RobotManip** technical report: Alignment unlocks scale for robotic manipulation foundation models · [\[Paper\]][new25arxiv260617846] [\[Code\]][new25arxiv260617846-code] <a href="https://github.com/QwenLM/Qwen-RobotManip/stargazers"><img src="https://img.shields.io/github/stars/QwenLM/Qwen-RobotManip?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** **RynnBrain 1.1**: Towards more capable and generalizable embodied foundation model · [\[Paper\]][b260717977]
- **\[arXiv 2026\]** **UniDex**: A robot foundation suite for universal dexterous hand control from egocentric human videos · [\[Paper\]][abUniDex]
- **\[ICLR 2025\]** **RDT-1B**: A diffusion foundation model for bimanual manipulation · [\[Paper\]][sec42liu2025rdt] [\[Code\]][sec42liu2025rdt-code] <a href="https://github.com/thu-ml/RoboticsDiffusionTransformer/stargazers"><img src="https://img.shields.io/github/stars/thu-ml/RoboticsDiffusionTransformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec42liu2025rdt-project] [\[State vector\]][sec42liu2025rdt-state-vector]
- **\[arXiv 2026\]** **Being-H0.5**: Scaling human-centric robot learning for cross-embodiment generalization · [\[Paper\]][b260112993] [\[Action schema\]][b260112993-action-schema]
- **\[arXiv 2026\]** **Kairos3.2**: Steerability-centric scaling of world-action pretraining for reliable embodied agents · [\[Paper\]][you2026kairos32] [\[Project\]][you2026kairos32-project]

<a name="actions-latent"></a>

**Latent**

- **\[arXiv 2026\]** **CoorDex**: Coordinating body and hand priors for continuous dexterous humanoid loco-manipulation · [\[Paper\]][sec5li2026coordex]
- **\[arXiv 2026\]** **MotionWAM**: Towards foundation world action models for real-time humanoid loco-manipulation · [\[Paper\]][encsyncmotionwam] [\[Project\]][encsyncmotionwam-project]
- **\[arXiv 2026\]** **ω-0**: A latent predictive world action model for concurrent humanoid loco-manipulation · [\[Paper\]][sec4li2026omega0] [\[Code\]][sec4li2026omega0-code] <a href="https://github.com/gentlefress/OMEGA-0/stargazers"><img src="https://img.shields.io/github/stars/gentlefress/OMEGA-0?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4li2026omega0-project] [\[Dataset\]][sec4li2026omega0-dataset]
- **\[arXiv 2026\]** **HuGe**: Scaling humanoid generalist vision-language-action models with egocentric experience · [\[Paper\]][b261034186]
- **\[arXiv 2026\]** **λ0**: Scaling open-world egocentric human data for humanoid loco-manipulation · [\[Paper\]][sec4lambda02026] [\[Code\]][sec4lambda02026-code] <a href="https://github.com/LambdaHumanoid/openlambda/stargazers"><img src="https://img.shields.io/github/stars/LambdaHumanoid/openlambda?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4lambda02026-project]
- **\[Science Robotics 2026\]** **SONIC**: Supersizing motion tracking for natural humanoid whole-body control · [\[Paper\]][ch3v15source2] [\[Code\]][ch3v15source2-code] <a href="https://github.com/NVlabs/GR00T-WholeBodyControl/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/GR00T-WholeBodyControl?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v15source2-project]
- **\[arXiv 2026\]** **CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors · [\[Paper\]][sec42han2026champ] [\[Project\]][sec42han2026champ-project]
- **\[arXiv 2026\]** **Σ0**: From human interaction and motion to humanoid loco-manipulation · [\[Paper\]][guan2026sigma0]
- **\[arXiv 2026\]** **Ψ0.1**: A steerable humanoid VLA model for long-horizon loco-manipulation · [\[Paper\]][b261206431]
- **\[arXiv 2026\]** **VioLA**: Learning generalist humanoid control policies from human data · [\[Paper\]][b261012435]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s5-3"></a>

### 5.3 Reference Frames

**World**

- **\[arXiv 2026\]** **UMR**: Universal manipulation representation · [\[Paper\]][sec4liu2026umr] [\[Code\]][sec4liu2026umr-code] <a href="https://github.com/LiuSong-Scrat/UMR/stargazers"><img src="https://img.shields.io/github/stars/LiuSong-Scrat/UMR?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4liu2026umr-project]
- **\[arXiv 2026\]** **YOR**: Your own mobile manipulator for generalizable robotics · [\[Paper\]][new25arxiv260211150] [\[Code\]][new25arxiv260211150-code] <a href="https://github.com/YOR-robot/YOR/stargazers"><img src="https://img.shields.io/github/stars/YOR-robot/YOR?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv260211150-project]

**Base**

- **\[arXiv 2026\]** **Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation · [\[Paper\]][sec4huang2026mobileumi]
- **\[arXiv 2026\]** **MoMa-NMP**: Scene-scale neural motion planning for mobile manipulators · [\[Paper\]][rf261129913]
- **\[arXiv 2026\]** **Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation · [\[Paper\]][ch3ref04] [\[Project\]][ch3ref04-project]
- **\[Book 2017\]** **Modern Robotics**: Mechanics, Planning, and Control · [\[Book\]][lynch2017modernrobotics] [\[Code\]][lynch2017modernrobotics-code] <a href="https://github.com/NxRLab/ModernRobotics/stargazers"><img src="https://img.shields.io/github/stars/NxRLab/ModernRobotics?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][lynch2017modernrobotics-project]

**TCP**

- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[CoRL 2026\]** **MoF** · Mixture of frames policy: Multi-frame action denoising for bimanual mobile manipulation · [\[Paper\]][sec4wang2026mof] [\[Code\]][sec4wang2026mof-code] <a href="https://github.com/pointW/mofpo/stargazers"><img src="https://img.shields.io/github/stars/pointW/mofpo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4wang2026mof-project]
- **\[RSS 2024\]** **UMI** · Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots · [\[Paper\]][sec4chi2024umi] [\[Code\]][sec4chi2024umi-code] <a href="https://github.com/real-stanford/universal_manipulation_interface/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/universal_manipulation_interface?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4chi2024umi-project]

**Object**

- **\[arXiv 2026\]** **Acting in meters**: Learning metric interactions for precise robotic manipulation · [\[Paper\]][rf260918243]
- **\[arXiv 2025\]** Generalizable hierarchical skill learning via object-centric representation · [\[Paper\]][zhao2025generalizable] [\[Project\]][zhao2025generalizable-project]
- **\[CoRL 2025\]** **Learning from 10 demos**: Generalisable and sample-efficient policy learning with oriented affordance frames · [\[Paper\]][rfoaf]
- **\[arXiv 2025\]** **MSG**: Multi-stream generative policies for sample-efficient robotic manipulation · [\[Paper\]][sec4vonhartz2025msg]
- **\[CoRL 2023\]** **MimicGen**: A data generation system for scalable robot learning using human demonstrations · [\[Paper\]][sec4mandlekar2023mimicgen] [\[Code\]][sec4mandlekar2023mimicgen-code] <a href="https://github.com/NVlabs/mimicgen/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/mimicgen?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4mandlekar2023mimicgen-project]

**Camera**

- **\[arXiv 2026\]** **ACE-Ego-0**: Unifying egocentric human and robotic data for VLA pretraining · [\[Paper\]][rf260617200]
- **\[arXiv 2026\]** **CamVLA** · From fixed to free cameras: Calibration-free view-robust vision-language-action model · [\[Paper\]][rf260705396] [\[Project\]][rf260705396-project]
- **\[AAAI 2026\]** Grounding actions in camera space: Observation-centric vision-language-action policy · [\[Paper\]][rfocvla]
- **\[arXiv 2026\]** **One policy, many embodiments**: Unified camera-centric action geometry pre-training for heterogeneous embodied manipulation · [\[Paper\]][new25arxiv260826058] [\[Code\]][new25arxiv260826058-code] <a href="https://github.com/Public-BOTs/UCAG-P/stargazers"><img src="https://img.shields.io/github/stars/Public-BOTs/UCAG-P?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv260826058-project]
- **\[arXiv 2026\]** Unify robot actions in camera frame · [\[Paper\]][rf251117001]
- **\[CoRL 2025\]** Surgical robot transformer (SRT): Imitation learning for surgical tasks · [\[Paper\]][rfsrt]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s5-4"></a>

### 5.4 Action Encoding

[Temporal reference](#temporal) · [Continuous and discrete encoding](#encoding) · [Latent actions](#latent-actions)

<a name="temporal"></a>

**Temporal reference**

- **\[arXiv 2026\]** Demystifying action space design for robotic manipulation policies · [\[Paper\]][feng2026demystifying]
- **\[Model 2025\]** **GR00T N1.6**: An improved open foundation model for generalist humanoid robots · [\[Model\]][gear2025gr00tn16] [\[Code\]][gear2025gr00tn16-code] <a href="https://github.com/NVIDIA/Isaac-GR00T/stargazers"><img src="https://img.shields.io/github/stars/NVIDIA/Isaac-GR00T?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2025\]** **mimic-one**: A scalable model recipe for general purpose robot dexterity · [\[Paper\]][rf250611916] [\[Project\]][rf250611916-project]
- **\[RSS 2024\]** **UMI** · Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots · [\[Paper\]][sec4chi2024umi] [\[Code\]][sec4chi2024umi-code] <a href="https://github.com/real-stanford/universal_manipulation_interface/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/universal_manipulation_interface?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4chi2024umi-project]
- **\[Book 2017\]** **Modern Robotics**: Mechanics, Planning, and Control · [\[Book\]][lynch2017modernrobotics] [\[Code\]][lynch2017modernrobotics-code] <a href="https://github.com/NxRLab/ModernRobotics/stargazers"><img src="https://img.shields.io/github/stars/NxRLab/ModernRobotics?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][lynch2017modernrobotics-project]

<a name="encoding"></a>

**Continuous and discrete encoding**

- **\[arXiv 2026\]** **BiCAT**: Bimanual coordination action tokenization · [\[Paper\]][mmencodingbicat] [\[Code\]][mmencodingbicat-code] <a href="https://github.com/MAGICLAB-NUS/BiCAT/stargazers"><img src="https://img.shields.io/github/stars/MAGICLAB-NUS/BiCAT?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmencodingbicat-project]
- **\[Documentation 2026\]** DM05 tutorial · [\[Docs\]][dexmal2026dm05] [\[Code\]][dexmal2026dm05-code] <a href="https://github.com/dexmal/opendm/stargazers"><img src="https://img.shields.io/github/stars/dexmal/opendm?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][dexmal2026dm05-project]
- **\[arXiv 2026\]** **DM0**: An embodied-native vision-language-action model towards physical AI · [\[Paper\]][yu2026dmzero] [\[Code\]][yu2026dmzero-code] <a href="https://github.com/Dexmal/dexbotic/stargazers"><img src="https://img.shields.io/github/stars/Dexmal/dexbotic?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yu2026dmzero-project]
- **\[ICLR 2026\]** **FASTer**: Toward efficient autoregressive vision language action modeling via neural action tokenization · [\[Paper\]][encsyncfaster]
- **\[arXiv 2026\]** Residual ordered action tokenization · [\[Paper\]][mmencodingroat] [\[Code\]][mmencodingroat-code] <a href="https://github.com/intcomp/roat/stargazers"><img src="https://img.shields.io/github/stars/intcomp/roat?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[arXiv 2026\]** WALL-OSS-0.5 technical report · [\[Paper\]][yu2026walloss05] [\[Code\]][yu2026walloss05-code] <a href="https://github.com/X-Square-Robot/wall-x/stargazers"><img src="https://img.shields.io/github/stars/X-Square-Robot/wall-x?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yu2026walloss05-project]
- **\[arXiv 2026\]** **X-Tokenizer**: A multimodal action tokenizer for vision-language-action pretraining · [\[Paper\]][new25arxiv260614752] [\[Code\]][new25arxiv260614752-code] <a href="https://github.com/X-Square-Robot/X-Tokenizer/stargazers"><img src="https://img.shields.io/github/stars/X-Square-Robot/X-Tokenizer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][new25arxiv260614752-project]
- **\[NeurIPS 2025\]** **BEAST**: Efficient tokenization of B-splines encoded action sequences for imitation learning · [\[Paper\]][mmencbeast] [\[Code\]][mmencbeast-code] <a href="https://github.com/intuitive-robots/beast_calvin/stargazers"><img src="https://img.shields.io/github/stars/intuitive-robots/beast_calvin?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmencbeast-project]
- **\[RSS 2025\]** **FAST**: Efficient action tokenization for vision-language-action models · [\[Paper\]][sec4pertsch2025fast] [\[Code\]][sec4pertsch2025fast-code] [\[Project\]][sec4pertsch2025fast-project]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[CoRL 2025\]** **OpenVLA**: An open-source vision-language-action model · [\[Paper\]][sec4kim2025openvla] [\[Code\]][sec4kim2025openvla-code] <a href="https://github.com/openvla/openvla/stargazers"><img src="https://img.shields.io/github/stars/openvla/openvla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4kim2025openvla-project]
- **\[RSS 2025\]** **π0**: A vision-language-action flow model for general robot control · [\[Paper\]][black2025pi0] [\[Code\]][black2025pi0-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][black2025pi0-project]
- **\[RSS 2023\]** **Diffusion policy**: Visuomotor policy learning via action diffusion · [\[Paper\]][sec4chi2023diffusionpolicy] [\[Code\]][sec4chi2023diffusionpolicy-code] <a href="https://github.com/real-stanford/diffusion_policy/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/diffusion_policy?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4chi2023diffusionpolicy-project]
- **\[RSS 2023\]** **ACT** · Learning fine-grained bimanual manipulation with low-cost hardware · [\[Paper\]][sec4zhao2023act] [\[Code\]][sec4zhao2023act-code] <a href="https://github.com/tonyzhaozh/act/stargazers"><img src="https://img.shields.io/github/stars/tonyzhaozh/act?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4zhao2023act-project]
- **\[RSS 2023\]** **RT-1**: Robotics transformer for real-world control at scale · [\[Paper\]][sec4brohan2022rt1] [\[Code\]][sec4brohan2022rt1-code] <a href="https://github.com/google-research/robotics_transformer/stargazers"><img src="https://img.shields.io/github/stars/google-research/robotics_transformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4brohan2022rt1-project]
- **\[CoRL 2023\]** **RT-2**: Vision-language-action models transfer web knowledge to robotic control · [\[Paper\]][sec4zitkovich2023rt2] [\[Project\]][sec4zitkovich2023rt2-project]

<a name="latent-actions"></a>

**Latent actions**

- **\[ICLR 2026\]** **BFM-Zero**: A promptable behavioral foundation model for humanoid control using unsupervised reinforcement learning · [\[Paper\]][li2026bfmzero] [\[Code\]][li2026bfmzero-code] <a href="https://github.com/LeCAR-Lab/BFM-Zero/stargazers"><img src="https://img.shields.io/github/stars/LeCAR-Lab/BFM-Zero?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][li2026bfmzero-project]
- **\[arXiv 2026\]** **CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors · [\[Paper\]][sec42han2026champ] [\[Project\]][sec42han2026champ-project]
- **\[IROS 2026\]** **CLAM**: Continuous latent action models for robot learning from unlabeled demonstrations · [\[Paper\]][mmencodingclam] [\[Code\]][mmencodingclam-code] <a href="https://github.com/clamrobot/clam/stargazers"><img src="https://img.shields.io/github/stars/clamrobot/clam?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmencodingclam-project]
- **\[arXiv 2026\]** **CLAP**: Contrastive latent action pretraining for learning vision-language-action models from human videos · [\[Paper\]][ae11clap]
- **\[CVPR 2026\]** **CoMo**: Learning continuous latent motion from internet videos for scalable robot learning · [\[Paper\]][mmencodingcomo]
- **\[arXiv 2026\]** **CrossBFM**: Distilling a shared latent behavior space across humanoid embodiments · [\[Paper\]][do2026crossbfm] [\[Project\]][do2026crossbfm-project]
- **\[arXiv 2026\]** **DECOWAM**: Decoupled whole-body world-action model for legged mobile manipulation · [\[Paper\]][ma2026decowam]
- **\[arXiv 2026\]** **DLAM**: Distributional latent actions with temporal constraints · [\[Paper\]][ae11dlam]
- **\[arXiv 2026\]** **GALA**: Geometry-aware latent action modeling for vision-language-action model pretraining across embodiments · [\[Paper\]][mmencodinggala] [\[Code\]][mmencodinggala-code] <a href="https://github.com/PuzhenYuan/GALA/stargazers"><img src="https://img.shields.io/github/stars/PuzhenYuan/GALA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmencodinggala-project]
- **\[arXiv 2026\]** **GigaBrain-WBC-0.5**: A behavior world model for robust humanoid whole-body tracking with environment interaction · [\[Paper\]][cheng2026gigabrainwbc] [\[Project\]][cheng2026gigabrainwbc-project]
- **\[CVPR 2026\]** **Joint-aligned latent action**: Towards scalable VLA pretraining in the wild · [\[Paper\]][mmencodingjala]
- **\[CVPR 2026\]** **LAOF**: Robust latent action learning with optical flow constraints · [\[Paper\]][mmencodinglaof]
- **\[arXiv 2026\]** **RynnVLA-Latent**: Scaling robotic manipulation foundation models with 3D-grounded latent actions · [\[Paper\]][mmencodingrynn] [\[Code\]][mmencodingrynn-code] <a href="https://github.com/alibaba-damo-academy/RynnVLA-Latent/stargazers"><img src="https://img.shields.io/github/stars/alibaba-damo-academy/RynnVLA-Latent?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][mmencodingrynn-project]
- **\[Science Robotics 2026\]** **SONIC**: Supersizing motion tracking for natural humanoid whole-body control · [\[Paper\]][ch3v15source2] [\[Code\]][ch3v15source2-code] <a href="https://github.com/NVlabs/GR00T-WholeBodyControl/stargazers"><img src="https://img.shields.io/github/stars/NVlabs/GR00T-WholeBodyControl?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3v15source2-project]
- **\[Technical report 2026\]** **SuperSONIC**: Scaling and unifying perceptive skills for humanoid loco-manipulation · [\[Report\]][sec5luo2026supersonic] [\[Project\]][sec5luo2026supersonic-project]
- **\[arXiv 2026\]** Whole-body humanoid control via stochastic motion tokenization · [\[Paper\]][drolet2026stochastic]
- **\[ICLR 2026\]** **WholeBodyVLA**: Towards unified latent VLA for whole-body loco-manipulation control · [\[Paper\]][jiang2026wholebodyvla] [\[Code\]][jiang2026wholebodyvla-code] <a href="https://github.com/OpenDriveLab/WholebodyVLA/stargazers"><img src="https://img.shields.io/github/stars/OpenDriveLab/WholebodyVLA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][jiang2026wholebodyvla-project] [\[Proceedings\]][jiang2026wholebodyvla-proceedings]
- **\[IROS 2025\]** **GO-1** · AgiBot World Colosseo: A large-scale manipulation platform for scalable and intelligent embodied systems · [\[Paper\]][agibot2025colosseo] [\[Project\]][agibot2025colosseo-project]
- **\[ICLR 2025\]** Latent action pretraining from videos · [\[Paper\]][sec4ye2025lapa] [\[Code\]][sec4ye2025lapa-code] <a href="https://github.com/LatentActionPretraining/LAPA/stargazers"><img src="https://img.shields.io/github/stars/LatentActionPretraining/LAPA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4ye2025lapa-project]
- **\[RSS 2025\]** **UniVLA** · Learning to act anywhere with task-centric latent actions · [\[Paper\]][new25arxiv250506111] [\[Code\]][new25arxiv250506111-code] <a href="https://github.com/OpenDriveLab/UniVLA/stargazers"><img src="https://img.shields.io/github/stars/OpenDriveLab/UniVLA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s6"></a>

## 📊 6. Benchmarks and Evaluation

<a name="s6-1"></a>

### 6.1 Benchmark Overview

**Simulation benchmarks**

- **\[arXiv 2026\]** **EBench**: Elemental diagnosis of generalist mobile manipulation policies · [\[Paper\]][sec5gao2026ebench] [\[Code\]][sec5gao2026ebench-code] <a href="https://github.com/Sage-PhysicalAI/EBench/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/EBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5gao2026ebench-project] [\[Dataset\]][sec5gao2026ebench-dataset]
- **\[ECCV 2026\]** **MobileManiBench**: Simplifying model verification for mobile manipulation · [\[Paper\]][sec5wang2026mobilemanibench] [\[Code\]][sec5wang2026mobilemanibench-code] <a href="https://github.com/DexHand/MobileManiBench/stargazers"><img src="https://img.shields.io/github/stars/DexHand/MobileManiBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026mobilemanibench-project] [\[Dataset\]][sec5wang2026mobilemanibench-dataset]
- **\[AAAI 2026\]** **ODYSSEY**: Open-world quadrupeds exploration and manipulation for long-horizon tasks · [\[Paper\]][sec5wang2026odyssey] [\[Project\]][sec5wang2026odyssey-project]
- **\[ICLR 2026\]** **RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots · [\[Paper\]][sec5nasiriany2026robocasa365] [\[Code\]][sec5nasiriany2026robocasa365-code] <a href="https://github.com/robocasa/robocasa/stargazers"><img src="https://img.shields.io/github/stars/robocasa/robocasa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5nasiriany2026robocasa365-project] [\[Leaderboard\]][sec5nasiriany2026robocasa365-benchmark]
- **\[arXiv 2026\]** **RoboColiseum**: Co-evolution of simulation, evaluation, and models · [\[Paper\]][sec5yin2026robocoliseum] [\[Project\]][sec5yin2026robocoliseum-project] [\[Leaderboard\]][sec5yin2026robocoliseum-benchmark]
- **\[arXiv 2026\]** **SIMPLE**: Simulation-based policy learning and evaluation for humanoid loco-manipulation · [\[Paper\]][sec5wei2026simple] [\[Code\]][sec5wei2026simple-code] <a href="https://github.com/physical-superintelligence-lab/SIMPLE/stargazers"><img src="https://img.shields.io/github/stars/physical-superintelligence-lab/SIMPLE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wei2026simple-project] [\[Dataset\]][sec5wei2026simple-dataset]
- **\[arXiv 2026\]** **QLM-Bench** · WAM-Policy: World action models with on-policy distillation for quadrupedal loco-manipulation · [\[Paper\]][sec5long2026qlmbench] [\[Code\]][sec5long2026qlmbench-code] <a href="https://github.com/AIGeeksGroup/WAM-Policy/stargazers"><img src="https://img.shields.io/github/stars/AIGeeksGroup/WAM-Policy?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5long2026qlmbench-project] [\[Dataset\]][sec5long2026qlmbench-dataset] [\[Benchmark\]][sec5long2026qlmbench-benchmark]
- **\[ICLR 2025\]** **ManiSkill-HAB**: A benchmark for low-level manipulation in home rearrangement tasks · [\[Paper\]][sec5shukla2025maniskillhab] [\[Code\]][sec5shukla2025maniskillhab-code] <a href="https://github.com/arth-shukla/mshab/stargazers"><img src="https://img.shields.io/github/stars/arth-shukla/mshab?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec5shukla2025maniskillhab-benchmark]
- **\[IEEE RA-L 2025\]** **M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes · [\[Paper\]][sec5zhang2025m3bench] [\[Code\]][sec5zhang2025m3bench-code] <a href="https://github.com/TooSchoolForCool/M3Bench/stargazers"><img src="https://img.shields.io/github/stars/TooSchoolForCool/M3Bench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2025m3bench-project] [\[Dataset\]][sec5zhang2025m3bench-dataset]
- **\[CoRL 2023\]** **BEHAVIOR-1K**: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation · [\[Paper\]][sec4li2023behavior1k] [\[Code\]][sec4li2023behavior1k-code] <a href="https://github.com/StanfordVL/BEHAVIOR-1K/stargazers"><img src="https://img.shields.io/github/stars/StanfordVL/BEHAVIOR-1K?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec4li2023behavior1k-benchmark]
- **\[ICRA 2022\]** **TDW Transport** · The ThreeDWorld Transport Challenge: A visually guided task-and-motion planning benchmark towards physically realistic embodied AI · [\[Paper\]][sec6gan2021tdw] [\[Code\]][sec6gan2021tdw-code] <a href="https://github.com/chuangg/tdw-transport-challenge/stargazers"><img src="https://img.shields.io/github/stars/chuangg/tdw-transport-challenge?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[NeurIPS 2021\]** **Habitat 2.0**: Training home assistants to rearrange their habitat · [\[Paper\]][sec6szot2021habitat2] [\[Code\]][sec6szot2021habitat2-code] <a href="https://github.com/facebookresearch/habitat-lab/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/habitat-lab?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/habitat-lab" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6szot2021habitat2-benchmark]
- **\[CVPR 2021\]** **ManipulaTHOR**: A framework for visual object manipulation · [\[Paper\]][sec6ehsani2021manipulathor] [\[Code\]][sec6ehsani2021manipulathor-code] <a href="https://github.com/allenai/manipulathor/stargazers"><img src="https://img.shields.io/github/stars/allenai/manipulathor?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6ehsani2021manipulathor-benchmark]

**Benchmarks discussed in both settings**

- **\[arXiv 2026\]** **HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks · [\[Paper\]][sec5guo2026humanoiddojo] [\[Code\]][sec5guo2026humanoiddojo-code] <a href="https://github.com/HumanoidDojo/HumanoidDojo-Benchmark/stargazers"><img src="https://img.shields.io/github/stars/HumanoidDojo/HumanoidDojo-Benchmark?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5guo2026humanoiddojo-project] [\[Dataset\]][sec5guo2026humanoiddojo-dataset] [\[Leaderboard\]][sec5guo2026humanoiddojo-benchmark]
- **\[CoRL 2023\]** **OVMM** · HomeRobot: Open-vocabulary mobile manipulation · [\[Paper\]][yenamandra2023homerobot] [\[Code\]][yenamandra2023homerobot-code] <a href="https://github.com/facebookresearch/home-robot/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/home-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yenamandra2023homerobot-project] [\[Benchmark\]][yenamandra2023homerobot-benchmark]

**Real-world evaluation**

- **\[ECCV 2026\]** **REAL-Bench** · Exploratory, communicative, and deployable: Vision-driven embodied agents for open-world mobile manipulation · [\[Paper\]][realbench] [\[Code\]][realbench-code] <a href="https://github.com/Sage-PhysicalAI/REAL/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/REAL?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][realbench-project]
- **\[arXiv 2026\]** **ManipArena**: A controlled benchmark for diagnosing generalization in real-robot manipulation · [\[Paper\]][sec5sun2026maniparena] [\[Code\]][sec5sun2026maniparena-code] <a href="https://github.com/maniparena/maniparena-repo/stargazers"><img src="https://img.shields.io/github/stars/maniparena/maniparena-repo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][sec5sun2026maniparena-dataset] [\[Simulator\]][sec5sun2026maniparena-benchmark]
- **\[Evaluation report 2026\]** **CurrentDojo** · Tabletop benchmarks hide the gap: Evaluating frontier LLMs on real humanoids and dexterous hands · [\[Report\]][currentdojo2026] [\[Project\]][currentdojo2026-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="benchmarks"></a>

### 6.2 Evaluation Metrics

The survey compares 42 benchmarks across completion, efficiency, safety, accuracy and adaptability. Each entry identifies the evaluation setting.

[Wheeled (21)](#bench-wheeled) · [Bipedal (13)](#bench-bipedal) · [Quadrupedal (4)](#bench-quadrupedal) · [Mixed (4)](#bench-mixed)

<a name="bench-wheeled"></a>

**Wheeled platforms**

- **\[arXiv 2026\]** **EBench**: Elemental diagnosis of generalist mobile manipulation policies · Simulation · [\[Paper\]][sec5gao2026ebench] [\[Code\]][sec5gao2026ebench-code] <a href="https://github.com/Sage-PhysicalAI/EBench/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/EBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5gao2026ebench-project] [\[Dataset\]][sec5gao2026ebench-dataset]
- **\[ECCV 2026\]** **REAL-Bench** · Exploratory, communicative, and deployable: Vision-driven embodied agents for open-world mobile manipulation · Simulation + real world · [\[Paper\]][realbench] [\[Code\]][realbench-code] <a href="https://github.com/Sage-PhysicalAI/REAL/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/REAL?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][realbench-project]
- **\[arXiv 2026\]** **Genie Sim Benchmark** · Genie Sim 3.0: A high-fidelity comprehensive simulation platform for humanoid robot · Simulation + real world · [\[Paper\]][sec6yin2026geniesim] [\[Code\]][sec6yin2026geniesim-code] <a href="https://github.com/AgibotTech/genie_sim/stargazers"><img src="https://img.shields.io/github/stars/AgibotTech/genie_sim?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec6yin2026geniesim-project]
- **\[arXiv 2026\]** **PAMM** · How should robots ACT? evaluating preference-aligned mobile manipulation · Simulation + real world · [\[Paper\]][sec5song2026pamm] [\[Code\]][sec5song2026pamm-code] <a href="https://github.com/HCPLab-SYSU/PAMM/stargazers"><img src="https://img.shields.io/github/stars/HCPLab-SYSU/PAMM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5song2026pamm-project] [\[Dataset\]][sec5song2026pamm-dataset] [\[Benchmark\]][sec5song2026pamm-benchmark]
- **\[arXiv 2026\]** **ManipArena**: A controlled benchmark for diagnosing generalization in real-robot manipulation · Real world · [\[Paper\]][sec5sun2026maniparena] [\[Code\]][sec5sun2026maniparena-code] <a href="https://github.com/maniparena/maniparena-repo/stargazers"><img src="https://img.shields.io/github/stars/maniparena/maniparena-repo?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][sec5sun2026maniparena-dataset] [\[Simulator\]][sec5sun2026maniparena-benchmark]
- **\[arXiv 2026\]** **MIKASA-Robo-MMM**: Evaluating memory in mobile manipulation · Simulation · [\[Paper\]][sec5volovikov2026mikasarobommm] [\[Code\]][sec5volovikov2026mikasarobommm-code] <a href="https://github.com/jezvgg/MIKASA-Robo-MMM/stargazers"><img src="https://img.shields.io/github/stars/jezvgg/MIKASA-Robo-MMM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5volovikov2026mikasarobommm-project]
- **\[ECCV 2026\]** **MobileManiBench**: Simplifying model verification for mobile manipulation · Simulation · [\[Paper\]][sec5wang2026mobilemanibench] [\[Code\]][sec5wang2026mobilemanibench-code] <a href="https://github.com/DexHand/MobileManiBench/stargazers"><img src="https://img.shields.io/github/stars/DexHand/MobileManiBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026mobilemanibench-project] [\[Dataset\]][sec5wang2026mobilemanibench-dataset]
- **\[arXiv 2026\]** **RMMBench**: A comprehensive benchmark for robotic mobile manipulation · Simulation · [\[Paper\]][sec5li2026rmmbench] [\[Code\]][sec5li2026rmmbench-code] <a href="https://github.com/mxxq-stack/RMMBench/stargazers"><img src="https://img.shields.io/github/stars/mxxq-stack/RMMBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec5li2026rmmbench-benchmark]
- **\[arXiv 2026\]** **RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation · Simulation + real world · [\[Paper\]][sec5chen2026robocasamem] [\[Code\]][sec5chen2026robocasamem-code] <a href="https://github.com/SiHhangChen/RoboCasa-Mem/stargazers"><img src="https://img.shields.io/github/stars/SiHhangChen/RoboCasa-Mem?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026robocasamem-project] [\[Dataset\]][sec5chen2026robocasamem-dataset]
- **\[ICLR 2026\]** **RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots · Simulation + real world · [\[Paper\]][sec5nasiriany2026robocasa365] [\[Code\]][sec5nasiriany2026robocasa365-code] <a href="https://github.com/robocasa/robocasa/stargazers"><img src="https://img.shields.io/github/stars/robocasa/robocasa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5nasiriany2026robocasa365-project] [\[Leaderboard\]][sec5nasiriany2026robocasa365-benchmark]
- **\[arXiv 2026\]** **RoboColiseum**: Co-evolution of simulation, evaluation, and models · Simulation + real world · [\[Paper\]][sec5yin2026robocoliseum] [\[Project\]][sec5yin2026robocoliseum-project] [\[Leaderboard\]][sec5yin2026robocoliseum-benchmark]
- **\[arXiv 2026\]** **RobotAgentBench**: Towards open-world robot autonomy · Simulation + real world · [\[Paper\]][sec6mao2026robotagentbench] [\[Code\]][sec6mao2026robotagentbench-code] <a href="https://github.com/AetherLabsAI/RobotAgentBench/stargazers"><img src="https://img.shields.io/github/stars/AetherLabsAI/RobotAgentBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][sec6mao2026robotagentbench-dataset] [\[Benchmark\]][sec6mao2026robotagentbench-benchmark]
- **\[ICLR 2025\]** **ManiSkill-HAB**: A benchmark for low-level manipulation in home rearrangement tasks · Simulation · [\[Paper\]][sec5shukla2025maniskillhab] [\[Code\]][sec5shukla2025maniskillhab-code] <a href="https://github.com/arth-shukla/mshab/stargazers"><img src="https://img.shields.io/github/stars/arth-shukla/mshab?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec5shukla2025maniskillhab-benchmark]
- **\[Doklady Mathematics 2025\]** **Kitchen-R** · Mind and motion aligned: A joint evaluation IsaacSim benchmark for task planning and low-level policies in mobile manipulation · Simulation · [\[Paper\]][sec6kachaev2025kitchenr]
- **\[ICCV 2025\]** **MoMa-Kitchen**: A 100K+ benchmark for affordance-grounded last-mile navigation in mobile manipulation · Simulation · [\[Paper\]][sec6zhang2025momakitchen] [\[Code\]][sec6zhang2025momakitchen-code] <a href="https://github.com/MoMaKitchen/MoMaKitchen/stargazers"><img src="https://img.shields.io/github/stars/MoMaKitchen/MoMaKitchen?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][sec6zhang2025momakitchen-dataset] [\[Benchmark\]][sec6zhang2025momakitchen-benchmark]
- **\[IEEE RA-L 2025\]** **M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes · Simulation · [\[Paper\]][sec5zhang2025m3bench] [\[Code\]][sec5zhang2025m3bench-code] <a href="https://github.com/TooSchoolForCool/M3Bench/stargazers"><img src="https://img.shields.io/github/stars/TooSchoolForCool/M3Bench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2025m3bench-project] [\[Dataset\]][sec5zhang2025m3bench-dataset]
- **\[CoRL 2023\]** **BEHAVIOR-1K**: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation · Simulation + real world · [\[Paper\]][sec4li2023behavior1k] [\[Code\]][sec4li2023behavior1k-code] <a href="https://github.com/StanfordVL/BEHAVIOR-1K/stargazers"><img src="https://img.shields.io/github/stars/StanfordVL/BEHAVIOR-1K?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec4li2023behavior1k-benchmark]
- **\[CoRL 2023\]** **OVMM** · HomeRobot: Open-vocabulary mobile manipulation · Simulation + real world · [\[Paper\]][yenamandra2023homerobot] [\[Code\]][yenamandra2023homerobot-code] <a href="https://github.com/facebookresearch/home-robot/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/home-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yenamandra2023homerobot-project] [\[Benchmark\]][yenamandra2023homerobot-benchmark]
- **\[ICRA 2022\]** **TDW Transport** · The ThreeDWorld Transport Challenge: A visually guided task-and-motion planning benchmark towards physically realistic embodied AI · Simulation · [\[Paper\]][sec6gan2021tdw] [\[Code\]][sec6gan2021tdw-code] <a href="https://github.com/chuangg/tdw-transport-challenge/stargazers"><img src="https://img.shields.io/github/stars/chuangg/tdw-transport-challenge?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[NeurIPS 2021\]** **Habitat 2.0**: Training home assistants to rearrange their habitat · Simulation · [\[Paper\]][sec6szot2021habitat2] [\[Code\]][sec6szot2021habitat2-code] <a href="https://github.com/facebookresearch/habitat-lab/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/habitat-lab?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/habitat-lab" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6szot2021habitat2-benchmark]
- **\[CVPR 2021\]** **ManipulaTHOR**: A framework for visual object manipulation · Simulation · [\[Paper\]][sec6ehsani2021manipulathor] [\[Code\]][sec6ehsani2021manipulathor-code] <a href="https://github.com/allenai/manipulathor/stargazers"><img src="https://img.shields.io/github/stars/allenai/manipulathor?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6ehsani2021manipulathor-benchmark]

<a name="bench-bipedal"></a>

**Bipedal platforms**

- **\[arXiv 2026\]** **BiGym 2.0**: Benchmarking learned and agent-developed policies for humanoid household manipulation · Simulation · [\[Paper\]][sec5zhang2026bigym2] [\[Code\]][sec5zhang2026bigym2-code] <a href="https://github.com/swirl-uk/BiGym2/stargazers"><img src="https://img.shields.io/github/stars/swirl-uk/BiGym2?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2026bigym2-project] [\[Dataset\]][sec5zhang2026bigym2-dataset]
- **\[arXiv 2026\]** **HELM** · BeyondEgo: Learning to act beyond egocentric perception via humanoid ego-exo foresight · Simulation · [\[Paper\]][yang2026beyondego]
- **\[arXiv 2026\]** **HUMANO**: A large-scale benchmark for generalist humanoid loco-manipulation · Simulation + real world · [\[Paper\]][sec5fu2026humano] [\[Code\]][sec5fu2026humano-code] <a href="https://github.com/Symbiosis-Robotics/HUMANO/stargazers"><img src="https://img.shields.io/github/stars/Symbiosis-Robotics/HUMANO?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5fu2026humano-project] [\[Dataset\]][sec5fu2026humano-dataset]
- **\[arXiv 2026\]** **Humanoid World**: A comprehensive benchmark for humanoid loco-manipulation from simulation to the real world · Simulation + real world · [\[Paper\]][sec5zuo2026humanoidworld] [\[Project\]][sec5zuo2026humanoidworld-project] [\[Dataset docs\]][sec5zuo2026humanoidworld-dataset]
- **\[arXiv 2026\]** **HumanoidArena**: Benchmarking egocentric hierarchical whole-body learning · Simulation · [\[Paper\]][sec5wang2026humanoidarena] [\[Code\]][sec5wang2026humanoidarena-code] <a href="https://github.com/William-wAng618/HumanoidArena/stargazers"><img src="https://img.shields.io/github/stars/William-wAng618/HumanoidArena?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026humanoidarena-project] [\[Dataset\]][sec5wang2026humanoidarena-dataset]
- **\[arXiv 2026\]** **HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks · Simulation + real world · [\[Paper\]][sec5guo2026humanoiddojo] [\[Code\]][sec5guo2026humanoiddojo-code] <a href="https://github.com/HumanoidDojo/HumanoidDojo-Benchmark/stargazers"><img src="https://img.shields.io/github/stars/HumanoidDojo/HumanoidDojo-Benchmark?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5guo2026humanoiddojo-project] [\[Dataset\]][sec5guo2026humanoiddojo-dataset] [\[Leaderboard\]][sec5guo2026humanoiddojo-benchmark]
- **\[arXiv 2026\]** **HumanoidToolBench**: Benchmarking humanoid tool use from selection to mobile execution · Simulation + real world · [\[Paper\]][sec6jang2026humanoidtoolbench] [\[Code\]][sec6jang2026humanoidtoolbench-code] <a href="https://github.com/SNU-PI/HumanoidToolBench/stargazers"><img src="https://img.shields.io/github/stars/SNU-PI/HumanoidToolBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Dataset\]][sec6jang2026humanoidtoolbench-dataset] [\[Benchmark\]][sec6jang2026humanoidtoolbench-benchmark]
- **\[arXiv 2026\]** **LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation · Simulation + real world · [\[Paper\]][sec5zhu2026locoman] [\[Code\]][sec5zhu2026locoman-code] <a href="https://github.com/LocoManBench/LocoMan/stargazers"><img src="https://img.shields.io/github/stars/LocoManBench/LocoMan?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhu2026locoman-project] [\[Dataset\]][sec5zhu2026locoman-dataset]
- **\[arXiv 2026\]** **LocoManiLab**: A unified testbed for data, policies, controllers, and deployment in humanoid loco-manipulation · Simulation + real world · [\[Paper\]][sec5wang2026locomanilab] [\[Code\]][sec5wang2026locomanilab-code] <a href="https://github.com/Gamma-Robot/LocoManiLab/stargazers"><img src="https://img.shields.io/github/stars/Gamma-Robot/LocoManiLab?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wang2026locomanilab-project] [\[Dataset\]][sec5wang2026locomanilab-dataset]
- **\[arXiv 2026\]** **HuMeGo** · Memory before goal: Role of pre-history memory for humanoid loco-manipulation · Simulation + real world · [\[Paper\]][sec5chen2026humego] [\[Code\]][sec5chen2026humego-code] <a href="https://github.com/crystalccy1/MemoryBeforeGoal/stargazers"><img src="https://img.shields.io/github/stars/crystalccy1/MemoryBeforeGoal?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026humego-project] [\[Dataset\]][sec5chen2026humego-dataset]
- **\[arXiv 2026\]** **SIMPLE**: Simulation-based policy learning and evaluation for humanoid loco-manipulation · Simulation + real world · [\[Paper\]][sec5wei2026simple] [\[Code\]][sec5wei2026simple-code] <a href="https://github.com/physical-superintelligence-lab/SIMPLE/stargazers"><img src="https://img.shields.io/github/stars/physical-superintelligence-lab/SIMPLE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5wei2026simple-project] [\[Dataset\]][sec5wei2026simple-dataset]
- **\[arXiv 2026\]** **Zero-HLM-Bench** · Zero-HLM: Generalizable humanoid loco-manipulation without real robot data · Simulation + real world · [\[Paper\]][sec5yang2026zerohlm] [\[Code\]][sec5yang2026zerohlm-code] <a href="https://github.com/BIGAI-General-Vision-Lab/Zero-HLM/stargazers"><img src="https://img.shields.io/github/stars/BIGAI-General-Vision-Lab/Zero-HLM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5yang2026zerohlm-project] [\[Dataset\]][sec5yang2026zerohlm-dataset]
- **\[RSS 2024\]** **HumanoidBench**: Simulated humanoid benchmark for whole-body locomotion and manipulation · Simulation · [\[Paper\]][sec5sferrazza2024humanoidbench] [\[Code\]][sec5sferrazza2024humanoidbench-code] <a href="https://github.com/carlosferrazza/humanoid-bench/stargazers"><img src="https://img.shields.io/github/stars/carlosferrazza/humanoid-bench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec5sferrazza2024humanoidbench-benchmark]

<a name="bench-quadrupedal"></a>

**Quadrupedal platforms**

- **\[AAAI 2026\]** **ODYSSEY**: Open-world quadrupeds exploration and manipulation for long-horizon tasks · Simulation + real world · [\[Paper\]][sec5wang2026odyssey] [\[Project\]][sec5wang2026odyssey-project]
- **\[arXiv 2026\]** **QLM-Bench** · WAM-Policy: World action models with on-policy distillation for quadrupedal loco-manipulation · Simulation + real world · [\[Paper\]][sec5long2026qlmbench] [\[Code\]][sec5long2026qlmbench-code] <a href="https://github.com/AIGeeksGroup/WAM-Policy/stargazers"><img src="https://img.shields.io/github/stars/AIGeeksGroup/WAM-Policy?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5long2026qlmbench-project] [\[Dataset\]][sec5long2026qlmbench-dataset] [\[Benchmark\]][sec5long2026qlmbench-benchmark]
- **\[ICLR 2025\]** **PARTNR**: A benchmark for planning and reasoning in embodied multi-agent tasks · Simulation · [\[Paper\]][sec6chang2025partnr] [\[Code\]][sec6chang2025partnr-code] <a href="https://github.com/facebookresearch/partnr-planner/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/partnr-planner?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6chang2025partnr-benchmark]
- **\[ICLR 2024\]** **Habitat 3.0**: A co-habitat for humans, avatars, and robots · Simulation · [\[Paper\]][sec6puig2024habitat3] [\[Code\]][sec6puig2024habitat3-code] <a href="https://github.com/facebookresearch/habitat-lab/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/habitat-lab?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/habitat-lab" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6puig2024habitat3-benchmark]

<a name="bench-mixed"></a>

**Mixed platforms**

- **\[IEEE RA-L 2026\]** **MoDeSuite**: Robot learning task suite for benchmarking mobile manipulation with deformable objects · Simulation + real world · [\[Paper\]][sec5zhang2026modesuite] [\[Code\]][sec5zhang2026modesuite-code] <a href="https://github.com/carolzyy/MoDeSuite/stargazers"><img src="https://img.shields.io/github/stars/carolzyy/MoDeSuite?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2026modesuite-project]
- **\[Evaluation report 2026\]** **CurrentDojo** · Tabletop benchmarks hide the gap: Evaluating frontier LLMs on real humanoids and dexterous hands · Real world · [\[Report\]][currentdojo2026] [\[Project\]][currentdojo2026-project]
- **\[IROS 2025\]** **LAMBDA** · λ: A benchmark for data-efficiency in long-horizon indoor mobile manipulation robotics · Simulation + real world · [\[Paper\]][sec5jaafar2024lambda] [\[Code\]][sec5jaafar2024lambda-code] <a href="https://github.com/h2r/LAMBDA/stargazers"><img src="https://img.shields.io/github/stars/h2r/LAMBDA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5jaafar2024lambda-project]
- **\[arXiv 2024\]** **GRBench** · GRUtopia: Dream general robots in a city at scale · Simulation · [\[Paper\]][sec6wang2024grutopia] [\[Code\]][sec6wang2024grutopia-code] <a href="https://github.com/Sage-PhysicalAI/InternUtopia/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/InternUtopia?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6wang2024grutopia-benchmark]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s6-3"></a>

### 6.3 Benchmark Performance Analysis

- **\[Leaderboard 2026\]** **BEHAVIOR-1K** 2026 challenge leaderboard · [\[Leaderboard\]][behavior2026finalresults]
- **\[arXiv 2026\]** **EBench**: Elemental diagnosis of generalist mobile manipulation policies · [\[Paper\]][sec5gao2026ebench] [\[Code\]][sec5gao2026ebench-code] <a href="https://github.com/Sage-PhysicalAI/EBench/stargazers"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/EBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5gao2026ebench-project] [\[Dataset\]][sec5gao2026ebench-dataset]
- **\[Release 2026\]** Introducing **OpenAI Voyager** · [\[Release\]][openai2026gptada]
- **\[arXiv 2026\]** **Humanoid World**: A comprehensive benchmark for humanoid loco-manipulation from simulation to the real world · [\[Paper\]][sec5zuo2026humanoidworld] [\[Project\]][sec5zuo2026humanoidworld-project] [\[Dataset docs\]][sec5zuo2026humanoidworld-dataset]
- **\[arXiv 2026\]** **HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks · [\[Paper\]][sec5guo2026humanoiddojo] [\[Code\]][sec5guo2026humanoiddojo-code] <a href="https://github.com/HumanoidDojo/HumanoidDojo-Benchmark/stargazers"><img src="https://img.shields.io/github/stars/HumanoidDojo/HumanoidDojo-Benchmark?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5guo2026humanoiddojo-project] [\[Dataset\]][sec5guo2026humanoiddojo-dataset] [\[Leaderboard\]][sec5guo2026humanoiddojo-benchmark]
- **\[arXiv 2026\]** **LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation · [\[Paper\]][sec5zhu2026locoman] [\[Code\]][sec5zhu2026locoman-code] <a href="https://github.com/LocoManBench/LocoMan/stargazers"><img src="https://img.shields.io/github/stars/LocoManBench/LocoMan?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhu2026locoman-project] [\[Dataset\]][sec5zhu2026locoman-dataset]
- **\[arXiv 2026\]** **MIKASA-Robo-MMM**: Evaluating memory in mobile manipulation · [\[Paper\]][sec5volovikov2026mikasarobommm] [\[Code\]][sec5volovikov2026mikasarobommm-code] <a href="https://github.com/jezvgg/MIKASA-Robo-MMM/stargazers"><img src="https://img.shields.io/github/stars/jezvgg/MIKASA-Robo-MMM?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5volovikov2026mikasarobommm-project]
- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[AAAI 2026\]** **ODYSSEY**: Open-world quadrupeds exploration and manipulation for long-horizon tasks · [\[Paper\]][sec5wang2026odyssey] [\[Project\]][sec5wang2026odyssey-project]
- **\[arXiv 2026\]** Profiling a frontier agent with EBench: From direct control to harness with policy · [\[Paper\]][yao2026ebench] [\[Project\]][yao2026ebench-project]
- **\[arXiv 2026\]** **RMMBench**: A comprehensive benchmark for robotic mobile manipulation · [\[Paper\]][sec5li2026rmmbench] [\[Code\]][sec5li2026rmmbench-code] <a href="https://github.com/mxxq-stack/RMMBench/stargazers"><img src="https://img.shields.io/github/stars/mxxq-stack/RMMBench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec5li2026rmmbench-benchmark]
- **\[arXiv 2026\]** **RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation · [\[Paper\]][sec5chen2026robocasamem] [\[Code\]][sec5chen2026robocasamem-code] <a href="https://github.com/SiHhangChen/RoboCasa-Mem/stargazers"><img src="https://img.shields.io/github/stars/SiHhangChen/RoboCasa-Mem?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5chen2026robocasamem-project] [\[Dataset\]][sec5chen2026robocasamem-dataset]
- **\[ICLR 2026\]** **RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots · [\[Paper\]][sec5nasiriany2026robocasa365] [\[Code\]][sec5nasiriany2026robocasa365-code] <a href="https://github.com/robocasa/robocasa/stargazers"><img src="https://img.shields.io/github/stars/robocasa/robocasa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5nasiriany2026robocasa365-project] [\[Leaderboard\]][sec5nasiriany2026robocasa365-benchmark]
- **\[Technical report 2026\]** **HiPhys-RSI** · Scaling by structure: What forms can scaling take in embodied AI? · [\[Report\]][hiphysrsi2026] [\[Project\]][hiphysrsi2026-project]
- **\[IWAI 2025\]** Mobile manipulation with active inference for long-horizon rearrangement tasks · [\[Paper\]][pezzato2026mobileactive] [\[Proceedings 2026\]][pezzato2026mobileactive-proceedings]
- **\[IEEE RA-L 2025\]** **M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes · [\[Paper\]][sec5zhang2025m3bench] [\[Code\]][sec5zhang2025m3bench-code] <a href="https://github.com/TooSchoolForCool/M3Bench/stargazers"><img src="https://img.shields.io/github/stars/TooSchoolForCool/M3Bench?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhang2025m3bench-project] [\[Dataset\]][sec5zhang2025m3bench-dataset]
- **\[ICLR 2025\]** **PARTNR**: A benchmark for planning and reasoning in embodied multi-agent tasks · [\[Paper\]][sec6chang2025partnr] [\[Code\]][sec6chang2025partnr-code] <a href="https://github.com/facebookresearch/partnr-planner/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/partnr-planner?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6chang2025partnr-benchmark]
- **\[ICLR 2024\]** **Habitat 3.0**: A co-habitat for humans, avatars, and robots · [\[Paper\]][sec6puig2024habitat3] [\[Code\]][sec6puig2024habitat3-code] <a href="https://github.com/facebookresearch/habitat-lab/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/habitat-lab?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for facebookresearch/habitat-lab" height="18" align="absmiddle"></a> [\[Benchmark\]][sec6puig2024habitat3-benchmark]
- **\[arXiv 2024\]** Towards open-world mobile manipulation in homes: Lessons from the NeurIPS 2023 **HomeRobot** open vocabulary mobile manipulation challenge · [\[Paper\]][yenamandra2024towardsopenworld]
- **\[CoRL 2023\]** **BEHAVIOR-1K**: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation · [\[Paper\]][sec4li2023behavior1k] [\[Code\]][sec4li2023behavior1k-code] <a href="https://github.com/StanfordVL/BEHAVIOR-1K/stargazers"><img src="https://img.shields.io/github/stars/StanfordVL/BEHAVIOR-1K?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Benchmark\]][sec4li2023behavior1k-benchmark]
- **\[CoRL 2023\]** **OVMM** · HomeRobot: Open-vocabulary mobile manipulation · [\[Paper\]][yenamandra2023homerobot] [\[Code\]][yenamandra2023homerobot-code] <a href="https://github.com/facebookresearch/home-robot/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/home-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yenamandra2023homerobot-project] [\[Benchmark\]][yenamandra2023homerobot-benchmark]
- **\[WACV 2023\]** Towards disturbance-free visual mobile manipulation · [\[Paper\]][ni2023disturbancefree]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s7"></a>

## 🏭 7. Real-World Applications

<a name="s7-1"></a>

### 7.1 Representative Applications

Appendix D documents demonstrations, field trials and deployments. Follow the source links to check the reported operating conditions.

<a name="s7-1-1"></a>

#### 7.1.1 Everyday Services

**Research papers**

- **\[arXiv 2026\]** **Galaxea G0.5** · G0.5: One autoregressive stream for robot reasoning and action · Retail & convenience · [\[Paper\]][new25arxiv260811739] [\[Project\]][new25arxiv260811739-project]
- **\[CoRL 2025\]** **π0.5**: A vision-language-action model with open-world generalization · Household services · [\[Paper\]][pi2025pi05] [\[Code\]][pi2025pi05-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][pi2025pi05-project]

**Systems and demonstrations**

- **\[Release 2026\]** **ACT-2 preview**: Generalizing reliability · Household services · [\[Release\]][sunday2026act2]
- **\[System 2026\]** **Dyna-2.1**: A physical agent for end-to-end workflows · Household services · [\[Source\]][dyna2026dyna21]
- **\[Case report 2026\]** **Galbot G1** · First of its kind in China: Certified robot goes to work at a Haidian pharmacy · Retail & convenience · [\[Source\]][haidian2026galbotpharmacy]
- **\[System 2026\]** **Helix 2.5**: Zero-shot 30-home generalization · Household services · [\[Source\]][figure2026helix25]
- **\[System 2026\]** **Helix 02** · Introducing Helix 02: Full-body autonomy · Household services · [\[Source\]][figure2026helix02]
- **\[System 2026\]** **Light-O1**: Scaling whole-body intelligence with human action pretraining · Household services · [\[Source\]][lightorigins2026lighto1]
- **\[System 2026\]** **4NE1 Wheels** · NVIDIA GTC Berlin 2026 recap: Robot autonomy demonstrated live · Household services · [\[Source\]][neura2026wheels]
- **\[System 2026\]** **Sharpa North** · Sharpa x DQ · Food & beverage · [\[Source\]][sharpa2026dq]
- **\[System 2026\]** **Genie G2** · Six AGIBOT G2 robots complete 1,730 tasks in 24-hour Shanghai convenience store trial · Retail & convenience / Food & beverage · [\[Source\]][agibot2026genieg2store]
- **\[System 2025\]** **ACT-1**: A robot foundation model trained on zero robot data · Household services · [\[Source\]][sunday2025act1]
- **\[System 2025\]** **Redwood** AI · Household services · [\[Source\]][onex2025redwood]
- **\[Project 2025\]** **Galbot G1** · Synthetic and real data-driven VLA embodied intelligence large model · Retail & convenience · [\[Project\]][wic2025galbotVLA]
- **\[System 2023\]** **Sanctuary AI** deploys first humanoid general-purpose robot commercially · Retail & convenience · [\[Source\]][sanctuary2023marks]
- **\[System n.d.\]** **Galaxea G0.5** · The world's first end-to-end robotic dark store operation · Retail & convenience · [\[Source\]][galaxeaG05fulfillment]

<a name="s7-1-2"></a>

#### 7.1.2 Professional Operations

**Research papers**

- **\[IEEE Robotics & Automation Magazine 2026\]** **AURORA** · The robotic circulating nurse: A world's-first prototype to support clinicians · Healthcare · [\[Paper\]][bernhard2026rcn]
- **\[IEEE CASE 2025\]** **ORB**: Operating room bot, automating operating room logistics through mobile manipulation · Healthcare · [\[Paper\]][qiu2025orb]
- **\[AIMS Agriculture and Food 2025\]** **GR-100** · Field robots for precision agriculture · Construction & field · [\[Paper\]][comparetti2025fieldrobots]
- **\[ISARC 2024\]** **Shimizu robots** · Development of autonomous robots for construction · Construction & field · [\[Paper\]][hachijo2024construction]
- **\[CCToMM M3 2023\]** **Spot Arm** · Manipulation for mobile robots to autonomously use elevators and open doors · Maintenance · [\[Paper\]][baird2023elevators]
- **\[Technologies 2022\]** **MINA**: A robotic assistant for hospital fetching tasks · Healthcare · [\[Paper\]][nambiappan2022mina]
- **\[Technical report 2020\]** **Moxi** · Robotics and the impact on nursing practice: Case study and pilot site analyses · Healthcare · [\[Report\]][tietze2020robotics]
- **\[PLOS ONE 2019\]** A system for bedside assistance that integrates a robotic bed and a mobile manipulator · [\[Paper\]][kapusta2019bedside]
- **\[ICRA 2017\]** **TRINA** · Development of a tele-nursing mobile manipulator for remote care-giving in quarantine areas · Healthcare · [\[Paper\]][li2017trina]

**Systems and demonstrations**

- **\[System 2026\]** **Atlas** · End-to-end sequencing at HMGMA · Manufacturing · [\[Source\]][bostondynamics2026atlasHMGMA]
- **\[System 2026\]** **Figure 03** · F.03 arrives at BMW · Manufacturing · [\[Source\]][figure2026bmw]
- **\[Release 2026\]** Gemini Robotics 2.5 accelerates real-world general dexterity · [\[Release\]][parada2026geminirobotics25]
- **\[Case report 2026\]** **AEON** · Leipzig debut: BMW Group introduces humanoid robots – a first in Germany · Manufacturing · [\[Source\]][bmw2026aeonleipzig]
- **\[System 2026\]** **HMND 01** · Humanoid and Siemens completed a proof of concept to test humanoid robots in industrial logistics · Logistics · [\[Source\]][humanoid2026siemens]
- **\[System 2026\]** **Mind-0**: One mind for multiple robots, learned from human data · Logistics · [\[Source\]][mindon2026mind0]
- **\[System 2026\]** **Autopicker** · Superior Communications uses robotic workforce to hit 3,500 picks per hour with just two pickers · Logistics · [\[Source\]][brightpickAutopicker]
- **\[Annual report 2025\]** **Walker S1** · UBTECH annual report 2024, pp. 118–119 · Manufacturing · [\[Report\]][ubtech2024annualreport]
- **\[System 2025\]** Digit's next steps · Logistics · [\[Source\]][agilityDigitNextSteps]
- **\[System 2025\]** Getting real with humanoids · [\[Source\]][bostondynamicsAtlasSequencing]
- **\[System 2025\]** **H10-W** · Industrial AI Cloud: The cloud infrastructure behind our foundation model · Maintenance · [\[Source\]][agileRobots2025ServerMaintenance]
- **\[System 2025\]** Making Atlas see the world · [\[Source\]][bostondynamicsAtlasPerception]
- **\[MIT News 2025\]** **Pickle Robot** · Robots that spare warehouse workers the heavy lifting · Logistics · [\[Source\]][winn2025pickle]
- **\[Release 2024\]** **Reflex Robot** · GXO partners with Reflex Robotics to deploy new warehouse automation · Logistics · [\[Release\]][gxo2024reflex]
- **\[System 2024\]** **CL-1** · LimX Dynamics humanoid robot CL-1 performs continuous heavy objects loading · Logistics · [\[Source\]][limx2024cl1]
- **\[System 2024\]** Moxi reaches milestone of 100,000 autonomous elevator rides in hospitals · [\[Source\]][diligent2024moxielevators]
- **\[System 2023\]** **GR-100** · Robotic tomato harvesting enables faster innovations in research and development · Construction & field · [\[Source\]][syngenta2023gr100trial]
- **\[System n.d.\]** **Stanford–Amazon** · Fiber optic module replacement · Maintenance · [\[Source\]][stanfordFiberOpticReplacement]
- **\[Article n.d.\]** **Okibo** · How our robots learn · Construction & field · [\[Article\]][okiboRobotsLearn]
- **\[System n.d.\]** **Okibo** · Physical AI for autonomous mobile manipulation · Construction & field · [\[Source\]][okiboMobileManipulation]
- **\[System n.d.\]** **Stretch** helps Gap Inc. deliver for its customers · Logistics · [\[Source\]][bostonDynamicsStretchGap]
- **\[Article n.d.\]** **Stretch** · Rapid recovery in the real world · Logistics · [\[Article\]][bostondynamicsStretchRecovery]
- **\[System n.d.\]** **Pickle Robot** · The technology behind Pickle Robot · Logistics · [\[Source\]][pickle2026technology]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s7-1-3"></a>

#### 7.1.3 Dynamic Interaction

**Research papers**

- **\[arXiv 2026\]** **LATENT** · Learning athletic humanoid tennis skills from imperfect human motion data · Sports · [\[Paper\]][zhang2026latent]
- **\[IEEE T-RO 2026\]** **SMASH**: Mastering scalable whole-body skills for humanoid ping-pong with egocentric vision · Sports · [\[Paper\]][kinetix2026smash] [\[Project\]][kinetix2026smash-project]
- **\[CCToMM M3 2023\]** **Spot Arm** · Manipulation for mobile robots to autonomously use elevators and open doors · Public-space services · [\[Paper\]][baird2023elevators]

**Systems and demonstrations**

- **\[System 2026\]** **Reflect v1.0** · Flexion Reflect v1.0: The path towards long-horizon autonomous humanoid work · Public-space services · [\[Source\]][flexion2026reflect]
- **\[Code 2026\]** **AGIBOT A3** · HOPE: An open platform for humanoid robot table tennis · Sports · [\[Code\]][agibot2026a3tabletennis] <a href="https://github.com/hitchopen/HOPE/stargazers"><img src="https://img.shields.io/github/stars/hitchopen/HOPE?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[System 2025\]** **FlashBot Arm** · Pudu Robotics unveils FlashBot Arm: A semi-humanoid embodied AI service robot for commercial applications · Public-space services · [\[Source\]][pudu2025flashbotarm]

<a name="s7-2"></a>

### 7.2 Emerging Application Requirements

Three questions connect the examples above. How does a robot coordinate motion [across task stages](#s7-1-1), [adapt during physical interaction](#s7-1-3) and [recover during sustained operation](#s7-1-2)?

- **\[Release 2026\]** **ACT-2 preview**: Generalizing reliability · [\[Release\]][sunday2026act2]
- **\[Article n.d.\]** **Stretch** · Rapid recovery in the real world · [\[Article\]][bostondynamicsStretchRecovery]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

---

<a name="s8"></a>

## 🔭 8. Open Challenges and the Road Ahead

<a name="s8-1"></a>

### 8.1 Long-Horizon Spatiotemporal Coordination

- **\[arXiv 2026\]** **MOST**: Memory of object states and task progress for long-horizon mobile manipulation · [\[Paper\]][ch3ref19] [\[Code\]][ch3ref19-code] <a href="https://github.com/diqihe666/MOST-vla/stargazers"><img src="https://img.shields.io/github/stars/diqihe666/MOST-vla?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ch3ref19-project] [\[Dataset\]][ch3ref19-dataset]
- **\[arXiv 2026\]** **TAMPAgent**: Agentic belief-space planning for mobile manipulation · [\[Paper\]][ch3ref08] [\[Project\]][ch3ref08-project]
- **\[ICRA 2025\]** **DynaMem**: Online dynamic spatio-semantic memory for open world mobile manipulation · [\[Paper\]][sec4liu2025dynamem] [\[Code\]][sec4liu2025dynamem-code] <a href="https://github.com/hello-robot/stretch_ai/stargazers"><img src="https://img.shields.io/github/stars/hello-robot/stretch_ai?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for hello-robot/stretch_ai" height="18" align="absmiddle"></a> [\[Docs\]][sec4liu2025dynamem-docs] [\[Project\]][sec4liu2025dynamem-project]
- **\[ICRA 2024\]** **ActPerMoMa** · Active-perceptive motion generation for mobile manipulation · [\[Paper\]][sec4jauhri2024actpermoma] [\[Code\]][sec4jauhri2024actpermoma-code] <a href="https://github.com/pearl-robot-lab/ActPerMoMa/stargazers"><img src="https://img.shields.io/github/stars/pearl-robot-lab/ActPerMoMa?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4jauhri2024actpermoma-project]
- **\[IJRR 2013\]** **Belief-Space TAMP** · Integrated task and motion planning in belief space · [\[Paper\]][kaelbling2013integrated]

<a name="s8-2"></a>

### 8.2 Whole-Body Contact and Dynamic Coordination

- **\[L4DC 2026\]** **FALCON**: Learning force-adaptive humanoid loco-manipulation · [\[Paper\]][zhang2025falcon] [\[Code\]][zhang2025falcon-code] <a href="https://github.com/LeCAR-Lab/FALCON/stargazers"><img src="https://img.shields.io/github/stars/LeCAR-Lab/FALCON?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][zhang2025falcon-project]
- **\[arXiv 2026\]** **ForPC**: Force-aware whole-body control for precise humanoid cart pushing · [\[Paper\]][zou2026forpc] [\[Project\]][zou2026forpc-project]
- **\[ICRA 2026\]** **HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control · [\[Paper\]][sundaresan2026homer] [\[Code\]][sundaresan2026homer-code] <a href="https://github.com/priyasundaresan/homer/stargazers"><img src="https://img.shields.io/github/stars/priyasundaresan/homer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sundaresan2026homer-project]
- **\[arXiv 2026\]** Multisensory continual learning: Adapting pretrained visuomotor policies to force · [\[Paper\]][new25arxiv260630988] [\[Project\]][new25arxiv260630988-project]
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]
- **\[Humanoids 2025\]** Task and motion planning for humanoid loco-manipulation · [\[Paper\]][ciebielski2025task]
- **\[CoRL 2025\]** **UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers · [\[Paper\]][ha2025umionlegs] [\[Code\]][ha2025umionlegs-code] <a href="https://github.com/real-stanford/umi-on-legs/stargazers"><img src="https://img.shields.io/github/stars/real-stanford/umi-on-legs?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][ha2025umionlegs-project]
- **\[Science Robotics 2023\]** Versatile multicontact planning and control for legged loco-manipulation · [\[Paper\]][sleiman2023versatile]
- **\[IJRR 2003\]** Manipulability of wheeled mobile manipulators: Application to motion generation · [\[Paper\]][bayle2003manipulability]

<a name="s8-3"></a>

### 8.3 Safe Coordination under Uncertainty

- **\[arXiv 2026\]** **MobileRUA**: An agent framework for household mobile manipulation · [\[Paper\]][song2026mobilerua] [\[Code\]][song2026mobilerua-code] <a href="https://github.com/kaname-madoka18/MobileRUA/stargazers"><img src="https://img.shields.io/github/stars/kaname-madoka18/MobileRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][song2026mobilerua-project] [\[Dataset\]][song2026mobilerua-dataset]
- **\[arXiv 2026\]** **OpenRUA**: Robot-use agents are zero-shot visuomotor policies · [\[Paper\]][chu2026openrua] [\[Code\]][chu2026openrua-code] <a href="https://github.com/terminalworld/OpenRUA/stargazers"><img src="https://img.shields.io/github/stars/terminalworld/OpenRUA?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[Technical report 2026\]** **π1**: Action-native pre-training for long-horizon reasoning and dexterous control · [\[Report\]][pi2026pi1]
- **\[NeurIPS 2025\]** Real-time execution of action chunking flow policies · [\[Paper\]][mmencrtc] [\[Code\]][mmencrtc-code] <a href="https://github.com/Physical-Intelligence/real-time-chunking-kinetix/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/real-time-chunking-kinetix?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[CoRL 2025\]** **π0.5**: A vision-language-action model with open-world generalization · [\[Paper\]][pi2025pi05] [\[Code\]][pi2025pi05-code] <a href="https://github.com/Physical-Intelligence/openpi/stargazers"><img src="https://img.shields.io/github/stars/Physical-Intelligence/openpi?style=social&amp;label=Shared%20repo%20stars" alt="Shared repo stars for Physical-Intelligence/openpi" height="18" align="absmiddle"></a> [\[Project\]][pi2025pi05-project]

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents)

<a name="s8-4"></a>

### 8.4 Cross-Embodiment Representations of Coordination

- **\[RSS 2026\]** **HoMMI**: Learning whole-body mobile manipulation from human demonstrations · [\[Paper\]][xu2026hommi] [\[Code\]][xu2026hommi-code] <a href="https://github.com/xxm19/hommi/stargazers"><img src="https://img.shields.io/github/stars/xxm19/hommi?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][xu2026hommi-project]
- **\[CoRL 2025\]** Scaling cross-embodied learning: One policy for manipulation, navigation, locomotion and aviation · [\[Paper\]][sec4doshi2025crossformer] [\[Code\]][sec4doshi2025crossformer-code] <a href="https://github.com/rail-berkeley/crossformer/stargazers"><img src="https://img.shields.io/github/stars/rail-berkeley/crossformer?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec4doshi2025crossformer-project]

<a name="s8-5"></a>

### 8.5 Data Scaling and Continual Learning

- **\[arXiv 2026\]** **M4M** · Learning to move from and for manipulation policies: Spatializing latent action representations for goal-pose-free mobile manipulation · [\[Paper\]][m4m] [\[Project\]][m4m-project]
- **\[arXiv 2026\]** **Nav4Manip**: From navigation to dexterous mobile manipulation through co-evolution · [\[Paper\]][nav4manip] [\[Project\]][nav4manip-project]
- **\[Release 2026\]** **Spirit v1.8**: Improve the curve before scaling the data · [\[Release\]][spiritai2026spirit18] [\[Code\]][spiritai2026spirit18-code] <a href="https://github.com/Spirit-AI-Tech/spirit-v1.8/stargazers"><img src="https://img.shields.io/github/stars/Spirit-AI-Tech/spirit-v1.8?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a>
- **\[CoRL 2025\]** **Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation · [\[Paper\]][fu2025mobilealoha] [\[Code\]][fu2025mobilealoha-code] <a href="https://github.com/MarkFzp/act-plus-plus/stargazers"><img src="https://img.shields.io/github/stars/MarkFzp/act-plus-plus?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Hardware\]][fu2025mobilealoha-hardware] [\[Project\]][fu2025mobilealoha-project] [\[Dataset\]][fu2025mobilealoha-dataset]

<a name="s8-6"></a>

### 8.6 Evaluating Mobility–Manipulation Coordination

- **\[arXiv 2026\]** **LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation · [\[Paper\]][sec5zhu2026locoman] [\[Code\]][sec5zhu2026locoman-code] <a href="https://github.com/LocoManBench/LocoMan/stargazers"><img src="https://img.shields.io/github/stars/LocoManBench/LocoMan?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][sec5zhu2026locoman-project] [\[Dataset\]][sec5zhu2026locoman-dataset]
- **\[CoRL 2023\]** **HomeRobot**: Open-vocabulary mobile manipulation · [\[Paper\]][yenamandra2023homerobot] [\[Code\]][yenamandra2023homerobot-code] <a href="https://github.com/facebookresearch/home-robot/stargazers"><img src="https://img.shields.io/github/stars/facebookresearch/home-robot?style=social&amp;label=Star" alt="GitHub stars" height="18" align="absmiddle"></a> [\[Project\]][yenamandra2023homerobot-project] [\[Benchmark\]][yenamandra2023homerobot-benchmark]

---

[↑ Back to top](#top) &nbsp;·&nbsp; [Contents](#contents) &nbsp;·&nbsp; [GitHub repository](../)

[abH2R]: <https://www.pi.website/download/human_to_robot.pdf>
[abUniDex]: <https://arxiv.org/abs/2603.22264>
[abVLAct]: <https://arxiv.org/abs/2608.27550>
[abXconfig]: <https://huggingface.co/XiaomiRobotics/Xiaomi-Robotics-1-RoboCasa365>
[ae11clap]: <https://arxiv.org/abs/2601.04061v2>
[ae11dlam]: <https://arxiv.org/abs/2607.27138v1>
[agibot2025colosseo]: <https://doi.org/10.1109/IROS60139.2025.11247088>
[agibot2025colosseo-project]: <https://agibot-world.com/blog/go1/>
[agibot2026a3tabletennis]: <https://github.com/hitchopen/HOPE>
[agibot2026genieg2store]: <https://www.agibot.com/news/newsroom/post-134>
[agibot2026geniemaster]: <https://www.agibot.com.cn/news/company/post-257>
[agibot2026theme3]: <https://www.agibot.com/news/newsroom/agibot-releases-agibot-world-2026-theme-95>
[agibotRlSchema26]: <https://huggingface.co/datasets/agibot-world/AgiBotWorld2026/blob/main/ReinforcementLearning/README_THEME_3.md>
[agileRobots2025ServerMaintenance]: <https://www.agile-robots.com/en/news/detail/industrial-ai-cloud-the-cloud-infrastructure-behind-our-foundation-model/>
[agilityDigitNextSteps]: <https://www.agilityrobotics.com/content/digits-next-steps>
[ahn2024autort]: <https://arxiv.org/abs/2401.12963>
[ahn2024autort-project]: <https://auto-rt.github.io/>
[airoa0_2026]: <https://arxiv.org/abs/2611.03815v1>
[airoa0_2026-project]: <https://a-0.airoa.io/>
[allshire2025videomimic]: <https://proceedings.mlr.press/v305/allshire25a.html>
[allshire2025videomimic-code]: <https://github.com/hongsukchoi/VideoMimic>
[allshire2025videomimic-project]: <https://videomimic.github.io/>
[amin2026pistar06]: <https://doi.org/10.15607/RSS.2026.XXII.087>
[amin2026pistar06-project]: <https://www.pi.website/blog/pistar06>
[appAChoiUMIFT2026]: <https://doi.org/10.1109/ICRA57385.2026.11697261>
[appAChoiUMIFT2026-project]: <https://umi-ft.github.io/>
[appAJiangChairs2023]: <https://tengyu.ai/assets/pdf/ICCV23_CHAIRS.pdf>
[appAJiangChairs2023-code]: <https://github.com/jnnan/chairs>
[appALinScaling2025]: <https://arxiv.org/abs/2410.18647>
[appALinScaling2025-project]: <https://data-scaling-laws.github.io/>
[appAUMIFirm2026]: <https://huggingface.co/datasets/xiangxin0923/taco_pick_and_place_umi_current>
[appAWangDexCap2024]: <https://www.roboticsproceedings.org/rss20/p043.pdf>
[appAWangDexCap2024-code]: <https://github.com/j96w/DexCap>
[appAWangDexCap2024-project]: <https://dex-cap.github.io/>
[appAWangDexCap2024-dataset]: <https://huggingface.co/datasets/chenwangj/DexCap-Data>
[archon2026anchor1]: <https://arxiv.org/abs/2611.00193>
[archon2026anchor1-code]: <https://github.com/ArchonRobotics/anchor>
[archon2026anchor1-project]: <https://www.archon.tech/research/anchor1>
[AutoMoMaData26]: <https://huggingface.co/datasets/automoma/automoma-500k/blob/traj-500k/README.md>
[b260112993]: <https://arxiv.org/abs/2601.12993>
[b260112993-action-schema]: <https://github.com/BeingBeyond/Being-H/blob/0d5a73631a0d53914705d214e0c173d607925e9c/Being-H05/docs/unified_action_space.md>
[b260622174]: <https://arxiv.org/abs/2606.22174>
[b260632009]: <https://arxiv.org/abs/2606.32009>
[b260706403]: <https://arxiv.org/abs/2607.06403>
[b260717977]: <https://arxiv.org/abs/2607.17977>
[b261012435]: <https://arxiv.org/abs/2610.12435>
[b261026584]: <https://arxiv.org/abs/2610.26584>
[b261034186]: <https://arxiv.org/abs/2610.34186>
[b261125251]: <https://arxiv.org/abs/2611.25251>
[b261132260]: <https://arxiv.org/abs/2611.32260>
[b261206431]: <https://arxiv.org/abs/2612.06431>
[bai2026embodied]: <https://ieeexplore.ieee.org/abstract/document/11691064>
[baird2023elevators]: <https://cctomm.ca/2023/CCToMM_M3_Symposium_paper_6.pdf>
[bayle2003manipulability]: <https://journals.sagepub.com/doi/10.1177/02783649030227007>
[behavior2026finalresults]: <https://huggingface.co/spaces/behavior-1k/2026-challenge-leaderboard>
[bellicoso2019alma]: <https://www.research-collection.ethz.ch/items/d19cbfad-2016-470e-90e1-f7f6baa88868>
[bernhard2026rcn]: <https://ramagazine.ieee.org/2026/06/29/the-robotic-circulating-nurse-a-worlds-first-prototype-to-support-clinicians/>
[black2025pi0]: <https://roboticsproceedings.org/rss21/p010.html>
[black2025pi0-code]: <https://github.com/Physical-Intelligence/openpi>
[black2025pi0-project]: <https://www.pi.website/blog/pi0>
[bmw2026aeonleipzig]: <https://www.bmwgroup.com/en/news/general/2026/humanoid-robot-in-leipzig.html>
[bostondynamics2026atlasHMGMA]: <https://bostondynamics.com/webinars/end-to-end-sequencing-at-the-hyundai-metaplant/>
[bostondynamicsAtlasPerception]: <https://bostondynamics.com/blog/making-atlas-see-the-world>
[bostondynamicsAtlasSequencing]: <https://bostondynamics.com/blog/getting-real-with-humanoids>
[bostonDynamicsStretchGap]: <https://bostondynamics.com/case-studies/stretch-helps-gap-inc-deliver-for-its-customers/>
[bostondynamicsStretchRecovery]: <https://bostondynamics.com/blog/rapid-recovery-in-the-real-world/>
[brightpickAutopicker]: <https://brightpick.ai/resources/superior-communications-case-study/>
[brmOriginal24]: <https://arxiv.org/abs/2405.18860>
[brock2002elastic]: <https://journals.sagepub.com/doi/10.1177/0278364902021012002>
[cai2026tau0vla]: <https://arxiv.org/abs/2608.16885v1>
[cai2026tau0vla-code]: <https://github.com/sii-research/tau-0-vla>
[cai2026tau0vla-project]: <https://tau0-vla.github.io/>
[cao2026hiwet]: <https://www.roboticsproceedings.org/rss22/p030.html>
[ch3ref02]: <https://journals.sagepub.com/doi/10.1177/0278364917739114>
[ch3ref04]: <https://arxiv.org/abs/2611.03648v1>
[ch3ref04-project]: <https://pixel-robot.com/pixel>
[ch3ref05]: <https://arxiv.org/abs/2609.18869>
[ch3ref06]: <https://proceedings.mlr.press/v305/yang25b.html>
[ch3ref06-code]: <https://github.com/yjy0625/mobipi>
[ch3ref06-project]: <https://mobipi.github.io/>
[ch3ref07]: <https://proceedings.mlr.press/v306/zhang26ip.html>
[ch3ref08]: <https://arxiv.org/abs/2611.03584v1>
[ch3ref08-project]: <https://umishra.me/TAMPAgent/>
[ch3ref09]: <https://arxiv.org/abs/2609.15976>
[ch3ref09-project]: <https://messymem.github.io/>
[ch3ref13]: <https://proceedings.mlr.press/v305/jiang25b.html>
[ch3ref13-code]: <https://github.com/behavior-robot-suite/brs-algo>
[ch3ref13-project]: <https://behavior-robot-suite.github.io/>
[ch3ref15]: <https://doi.org/10.1109/TPAMI.2025.3553454>
[ch3ref15-code]: <https://github.com/m2diffuser/M2Diffuser>
[ch3ref15-project]: <https://m2diffuser.github.io/>
[ch3ref17]: <https://openaccess.thecvf.com/content/CVPR2024/html/Uppal_SPIN_Simultaneous_Perception_Interaction_and_Navigation_CVPR_2024_paper.html>
[ch3ref17-project]: <https://spin-robot.github.io/>
[ch3ref18]: <https://doi.org/10.1109/LRA.2026.3653320>
[ch3ref18-code]: <https://github.com/GaTech-RL2/EgoVerse>
[ch3ref18-project]: <https://ego-moma.github.io/>
[ch3ref19]: <https://arxiv.org/abs/2611.00734v1>
[ch3ref19-code]: <https://github.com/diqihe666/MOST-vla>
[ch3ref19-project]: <https://most-vla.github.io/>
[ch3ref19-dataset]: <https://huggingface.co/datasets/diqihe666/robocasa_long>
[ch3ref21]: <https://arxiv.org/abs/2608.01381v2>
[ch3ref23]: <https://proceedings.mlr.press/v270/wu25a.html>
[ch3ref23-code]: <https://github.com/jimmyyhwu/tidybot2>
[ch3ref23-project]: <https://tidybot2.github.io/>
[ch3ref28]: <https://wbmpc.github.io/static/pdfs/paper.pdf>
[ch3ref28-project]: <https://wbmpc.github.io/>
[ch3ref29]: <https://doi.org/10.1109/IROS47612.2022.9981779>
[ch3ref29-project]: <https://www.pair.toronto.edu/articulated-mm/>
[ch3ref31]: <https://doi.org/10.1109/LRA.2025.3551230>
[ch3ref31-code]: <https://github.com/locomanip-duet/RoboDuet>
[ch3ref31-project]: <https://locomanip-duet.github.io/>
[ch3ref34]: <https://arxiv.org/abs/2610.01612v1>
[ch3v15source1]: <https://www.roboticsproceedings.org/rss21/p070.html>
[ch3v15source1-code]: <https://github.com/InternRobotics/Homie>
[ch3v15source1-project]: <https://homietele.github.io/>
[ch3v15source2]: <https://www.science.org/doi/10.1126/scirobotics.aed4592>
[ch3v15source2-code]: <https://github.com/NVlabs/GR00T-WholeBodyControl>
[ch3v15source2-project]: <https://nvlabs.github.io/GEAR-SONIC/>
[ch3v2ref165]: <https://arxiv.org/abs/2610.15572>
[ch3v2ref165-project]: <https://connerqiu.github.io/look-before-you-move/>
[ch3v2ref166]: <https://arxiv.org/abs/2610.03476>
[ch3v2ref166-code]: <https://github.com/kaiknower/MobiAgent>
[ch3v2ref166-project]: <https://kaiknower.github.io/mobiagent/>
[ch3v2ref169]: <https://arxiv.org/abs/2609.34199v3>
[ch3v2ref169-project]: <https://wb-wam.github.io/>
[ch3v2ref170]: <https://arxiv.org/abs/2610.30044v1>
[ch3v2ref170-project]: <https://sp-hlm.github.io/>
[ch3v2ref171]: <https://research.nvidia.com/labs/gear/gr00t-2/>
[ch3v2ref174]: <https://arxiv.org/abs/2610.28480>
[ch3v2ref174-project]: <https://supermimic.github.io/>
[ch3v2ref178]: <https://arxiv.org/abs/2610.09117v2>
[ch3v2ref178-project]: <https://hybridrobotics.github.io/workhorse/>
[ch3v2ref179]: <https://arxiv.org/abs/2510.05070>
[ch3v2ref179-code]: <https://github.com/amazon-far/ResMimic>
[ch3v2ref179-project]: <https://resmimic.github.io/>
[ch3v2ref180]: <https://arxiv.org/abs/2610.20998v1>
[ch3v2ref180-project]: <https://mocap-7.github.io/MoCAP-page/>
[ch3v2ref181]: <https://arxiv.org/abs/2610.19600v1>
[ch3v2ref181-code]: <https://github.com/PKU-VaLuE-Lab/Cracking-Mobile-Manipulation>
[ch3v2ref183]: <https://arxiv.org/abs/2611.08039>
[ch3v2ref183-project]: <https://hitch.axell.top/>
[ch3v2ref184]: <https://arxiv.org/abs/2606.06493v4>
[ch3v2ref184-code]: <https://github.com/lzyang2000/HANDOFF>
[ch3v2ref184-project]: <https://lzyang2000.github.io/HANDOFF/>
[ch3v2ref185]: <https://arxiv.org/abs/2609.22538>
[ch3v2ref186]: <https://arxiv.org/abs/2611.04080v1>
[ch3v2ref186-project]: <https://williamshen-nz.github.io/feijoa/>
[ch3v2ref190]: <https://arxiv.org/abs/2610.11283v1>
[ch3v2ref190-project]: <https://research.beingbeyond.com/being-m07>
[ch3v2ref191]: <https://arxiv.org/abs/2609.39388v1>
[ch3v2ref191-code]: <https://github.com/Fysics-AI/UniWAM>
[ch3v2ref191-project]: <https://fysics-ai.github.io/uniwam.github.io/>
[ch3v2ref191-dataset]: <https://huggingface.co/datasets/Fysics-AI/MAP-Data>
[ch3v2ref191-benchmark]: <https://huggingface.co/datasets/Fysics-AI/MAP-Bench>
[ch3v2ref192]: <https://arxiv.org/abs/2608.17027v2>
[ch3v2ref192-project]: <https://orayyan.com/fetchman>
[ch3v2ref199]: <https://arxiv.org/abs/2610.08970v1>
[ch3v2ref200]: <https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Humanoid_Generative_Pre-Training_for_Zero-Shot_Motion_Tracking_CVPR_2026_paper.html>
[ch3v2ref201]: <https://arxiv.org/abs/2609.36151>
[ch3v2ref201-project]: <https://kpi-robot.github.io/>
[cheang2025gr3]: <https://arxiv.org/abs/2507.15493>
[cheang2025gr3-project]: <https://seed.bytedance.com/en/GR3/>
[chen2025acdit]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/5c6c63b7ec141825ff1327563e699f76-Abstract-Conference.html>
[chen2025acdit-code]: <https://github.com/PKU-HMI-Lab/AC-DiT>
[chen2025acdit-project]: <https://ac-dit.github.io/>
[chen2026abotm05]: <https://arxiv.org/abs/2607.00678v2>
[chen2026abotm05-code]: <https://github.com/amap-cvlab/ABot-Manipulation>
[chen2026abotm05-project]: <https://amap-cvlab.github.io/ABot-Manipulation/>
[chen2026agenticmanip]: <https://arxiv.org/abs/2611.09892v4>
[chen2026agenticmanip-code]: <https://github.com/apple-aiml-research/ml-amp>
[chen2026agenticmanip-project]: <https://apple-aiml-research.github.io/ml-amp/>
[chen2026mobile]: <https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7403472>
[chen2026mopa]: <https://arxiv.org/abs/2609.12081v2>
[chen2026mopa-project]: <https://mopa-policy.github.io/>
[chen2026scenebot]: <https://arxiv.org/abs/2606.27581>
[chen2026scenebot-project]: <https://ericcsr.github.io/scenebot/>
[cheng2026context]: <https://arxiv.org/abs/2609.19138>
[cheng2026context-code]: <https://github.com/cheng-haha/GPT-Policy>
[cheng2026context-project]: <https://cheng-haha.github.io/GPT-Policy/>
[cheng2026gigabrainwbc]: <https://arxiv.org/abs/2608.18234>
[cheng2026gigabrainwbc-project]: <https://shepherd1226.github.io/gigabrain-wbc-0.5/>
[chu2026openrua]: <https://arxiv.org/abs/2610.02459v1>
[chu2026openrua-code]: <https://github.com/terminalworld/OpenRUA>
[ciebielski2025task]: <https://doi.org/10.1109/Humanoids65713.2025.11203197>
[comparetti2025fieldrobots]: <https://doi.org/10.3934/agrfood.2025046>
[cousineau2025atlaslbm]: <https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/>
[cui2026pilot]: <https://doi.org/10.1109/TIE.2026.3718165>
[currentdojo2026]: <https://current-robotics.com/blog/currentdojo>
[currentdojo2026-project]: <https://current-robotics.com/currentdojo/>
[cybowaiter2026]: <https://arxiv.org/abs/2603.10675v1>
[deepmind2026geminirobotics2]: <https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/>
[dexmal2026dm05]: <https://github.com/dexmal/dexbotic/blob/main/docs/DM05.md>
[dexmal2026dm05-code]: <https://github.com/dexmal/opendm>
[dexmal2026dm05-project]: <https://dev.dexmal.com/product/dm05>
[dietrich2016justin]: <https://portal.fis.tum.de/en/publications/whole-body-impedance-control-of-wheeled-mobile-manipulators-stabi/>
[diligent2024moxielevators]: <https://www.diligentrobots.com/press/moxi-reaches-milestone-of-100000-autonomous-elevator-rides-in-hospitals>
[do2026crossbfm]: <https://arxiv.org/abs/2609.38087>
[do2026crossbfm-project]: <https://dotandung.github.io/crossbfm/>
[dong2026selfimproving]: <https://arxiv.org/abs/2611.39809v2>
[driess2023palme]: <https://proceedings.mlr.press/v202/driess23a.html>
[driess2023palme-project]: <https://palm-e.github.io/>
[drolet2026stochastic]: <https://arxiv.org/abs/2610.36452>
[dyna2026dyna21]: <https://www.dyna.co/dyna-2.1>
[egoexo4dv2release]: <https://docs.ego-exo4d-data.org/changelog/>
[egoexo4dv2release-dataset]: <https://ego-exo4d-data.org/>
[emmoe]: <https://arxiv.org/abs/2503.08604v2>
[encsyncfaster]: <https://openreview.net/attachment?id=k6nTUFoqeT&name=pdf>
[encsyncmotionwam]: <https://arxiv.org/abs/2606.09215v1>
[encsyncmotionwam-project]: <https://dit4dit.github.io/MotionWAM/>
[esser2025actionspace]: <https://proceedings.mlr.press/v270/esser25a.html>
[fan2026mobilewam]: <https://arxiv.org/abs/2608.04657v2>
[far2026far1]: <https://arxiv.org/abs/2612.06623>
[far2026far1-project]: <https://far.amazon/blog/far-1-base/>
[feng2026demystifying]: <https://arxiv.org/abs/2602.23408>
[feng2026humanvideos]: <https://ijcai.org/proceedings/2026/871>
[figure2026bmw]: <https://www.figure.ai/news/f-03-at-bmw>
[figure2026helix02]: <https://www.figure.ai/news/helix-02>
[figure2026helix25]: <https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization>
[flexion2026reflect]: <https://flexion.ai/news/flexion-reflect-v1.0>
[fu2023deepwholebody]: <https://proceedings.mlr.press/v205/fu23a.html>
[fu2023deepwholebody-code]: <https://github.com/MarkFzp/Deep-Whole-Body-Control>
[fu2023deepwholebody-project]: <https://manipulation-locomotion.github.io/>
[fu2025humanplus]: <https://proceedings.mlr.press/v270/fu25a.html>
[fu2025humanplus-code]: <https://github.com/MarkFzp/humanplus>
[fu2025humanplus-project]: <https://humanoid-ai.github.io/>
[fu2025humanplus-dataset]: <https://drive.google.com/drive/folders/1i3eGTd9Nl_tSieoE0grxuKqUAumBr2EV>
[fu2025mobilealoha]: <https://proceedings.mlr.press/v270/fu25b.html>
[fu2025mobilealoha-code]: <https://github.com/MarkFzp/act-plus-plus>
[fu2025mobilealoha-hardware]: <https://github.com/MarkFzp/mobile-aloha>
[fu2025mobilealoha-project]: <https://mobile-aloha.github.io/>
[fu2025mobilealoha-dataset]: <https://drive.google.com/drive/folders/1FP5eakcxQrsHyiWBRDsMRvUfSxeykiDc>
[galaxeaG05fulfillment]: <https://www.galaxea-ai.com/en/productivitydetail.html>
[gao2025duocorewb]: <https://arxiv.org/abs/2507.17141>
[gao2025duocorewb-video]: <https://www.youtube.com/watch?v=eAAkAaN8ROo>
[garrett2020pddlstream]: <https://ojs.aaai.org/index.php/ICAPS/article/download/6739/6593/9968>
[garrett2020pddlstream-code]: <https://github.com/caelan/pddlstream>
[gear2025gr00tn16]: <https://research.nvidia.com/labs/gear/gr00t-n1_6/>
[gear2025gr00tn16-code]: <https://github.com/NVIDIA/Isaac-GR00T/blob/n1.6-release/gr00t/data/state_action/state_action_processor.py>
[geminiroboticsteam2025gr15]: <https://arxiv.org/abs/2510.03342v3>
[geminiroboticsteam2025gr15-project]: <https://deepmind.google/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/>
[gigabrain2026scaling]: <https://arxiv.org/abs/2608.15875>
[gong2023legged]: <https://www.frontiersin.org/journals/mechanical-engineering/articles/10.3389/fmech.2023.1142421/full>
[grid2026agentic]: <https://arxiv.org/abs/2611.18359>
[grid2026agentic-project]: <https://grid-robotics-official.github.io/agentic-robotics-roadmap/>
[gu2024conceptgraphs]: <https://arxiv.org/abs/2309.16650>
[gu2024conceptgraphs-code]: <https://github.com/concept-graphs/concept-graphs>
[gu2024conceptgraphs-project]: <https://concept-graphs.github.io/>
[gu2026humanoid]: <https://doi.org/10.1109/TMECH.2025.3579247>
[gu2026r2w]: <https://arxiv.org/abs/2611.31098>
[guan2026sigma0]: <https://arxiv.org/abs/2612.23701>
[guo2026fastrua]: <https://arxiv.org/abs/2612.06021v3>
[guo2026fastrua-code]: <https://github.com/roboterax/Fast-RUA>
[guo2026fastrua-project]: <https://roboterax.github.io/Fast-RUA>
[guo2026wanda]: <https://arxiv.org/abs/2607.13154>
[guo2026wanda-project]: <https://wanda.lecar-lab.org/>
[guo2026wanda-dataset]: <https://huggingface.co/datasets/LeCAR-Lab/Wanda>
[gxo2024reflex]: <https://gxo.com/news_article/gxo-partners-with-reflex-robotics-to-deploy-new-warehouse-automation/>
[ha2025umionlegs]: <https://proceedings.mlr.press/v270/ha25a.html>
[ha2025umionlegs-code]: <https://github.com/real-stanford/umi-on-legs>
[ha2025umionlegs-project]: <https://umi-on-legs.github.io/>
[hachijo2024construction]: <https://www.iaarc.org/publications/2024_proceedings_of_the_41st_isarc_lille_france/development_of_autonomous_robots_for_construction.html>
[haidian2026galbotpharmacy]: <https://en.bjhd.gov.cn/investinginhaidian/latesttrends/202603/t20260319_4809015.shtml>
[he2024hover]: <https://arxiv.org/abs/2410.21229>
[he2024hover-project]: <https://hover-versatile-humanoid.github.io/>
[hiphysrsi2026]: <https://behavior1k-champion.com/assets/HiPhys-RSI_tech_report.pdf>
[hiphysrsi2026-project]: <https://behavior1k-champion.com/>
[huang2026egocraft]: <https://arxiv.org/abs/2612.29351>
[huang2026egocraft-code]: <https://github.com/AgibotTech/EgoCraft>
[huang2026egocraft-project]: <https://egocraft-research.github.io/>
[humanoid2026siemens]: <https://thehumanoid.ai/humanoid-and-siemens-completed-a-proof-of-concept-to-test-humanoidrobots-in-industrial-logistics/>
[HumWorldData26]: <https://huggingface.co/datasets/ntumars/HumanoidWorld/blob/main/data/README.md>
[ichter2023saycan]: <https://proceedings.mlr.press/v205/ichter23a.html>
[ichter2023saycan-code]: <https://github.com/google-research/google-research/tree/master/saycan>
[ichter2023saycan-project]: <https://say-can.github.io/>
[jeon2024quadrupedal]: <https://doi.org/10.1109/LRA.2023.3335777>
[jiang2025galaxeag0]: <https://arxiv.org/abs/2509.00576>
[jiang2025galaxeag0-project]: <https://opengalaxea.github.io/GalaxeaVLA/>
[jiang2026wholebodyvla]: <https://arxiv.org/abs/2512.11047>
[jiang2026wholebodyvla-code]: <https://github.com/OpenDriveLab/WholebodyVLA>
[jiang2026wholebodyvla-project]: <https://wholebodyvla.github.io/>
[jiang2026wholebodyvla-proceedings]: <https://openreview.net/pdf/3067651d96704608727027ec28fda2eb8c2a7c4a.pdf>
[jiao2025smmp]: <https://doi.org/10.1109/TRO.2025.3605261>
[jin2026cario]: <https://arxiv.org/abs/2612.10357>
[jin2026cario-project]: <https://www.dstarai.com/cario/>
[kaelbling2013integrated]: <https://journals.sagepub.com/doi/10.1177/0278364913484072>
[kapusta2019bedside]: <https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0221854>
[kawaharazuka2025vla]: <https://ieeexplore.ieee.org/document/11164279>
[khatib1999mobile]: <https://www.sciencedirect.com/science/article/pii/S0921889098000670>
[kinetix2026smash]: <https://doi.org/10.1109/TRO.2026.3734282>
[kinetix2026smash-project]: <https://mmlab.hk/Smash/>
[li2017trina]: <https://doi.org/10.1109/ICRA.2017.7989411>
[li2026bfmzero]: <https://proceedings.iclr.cc/paper_files/paper/2026/hash/80b677bb4d17f77220be88e1d1fdebde-Abstract-Conference.html>
[li2026bfmzero-code]: <https://github.com/LeCAR-Lab/BFM-Zero>
[li2026bfmzero-project]: <https://lecar-lab.github.io/BFM-Zero/>
[li2026flore]: <https://arxiv.org/abs/2610.35862>
[li2026flore-code]: <https://github.com/amazon-far/FLoRe>
[li2026flore-project]: <https://louis-leee.github.io/FLoRe/>
[li2026polymorphwbc]: <https://arxiv.org/abs/2611.15117v1>
[liang2023codeaspolicies]: <https://ieeexplore.ieee.org/abstract/document/10160591/authors>
[liang2023codeaspolicies-code]: <https://github.com/google-research/google-research/tree/master/code_as_policies>
[liang2023codeaspolicies-project]: <https://code-as-policies.github.io/>
[liao2026beyondmimic]: <https://doi.org/10.1126/scirobotics.adx8924>
[liao2026beyondmimic-code]: <https://github.com/HybridRobotics/whole_body_tracking>
[liao2026beyondmimic-project]: <https://beyondmimic.github.io/>
[liao2026genieenvisioner]: <https://openreview.net/pdf?id=fHLtSxDFKC>
[liao2026genieenvisioner-code]: <https://github.com/AgibotTech/Genie-Envisioner-V1>
[liao2026genieenvisioner-project]: <https://genie-envisioner.github.io/>
[lightorigins2026lighto1]: <https://www.lightorigins.cn/en/blog/light-o1>
[limx2024cl1]: <https://www.limxdynamics.com/en/news/BK000049>
[limx2026cosa]: <https://www.limxdynamics.com/en/news/BK000055>
[limx2026cosa05]: <https://www.limxdynamics.com/cosa05v3/>
[limx2026cosa05-project]: <https://www.limxdynamics.com/en/news/limx-cosa-0-5-update>
[liu2024okrobot]: <https://roboticsproceedings.org/rss20/p091.html>
[liu2024okrobot-code]: <https://github.com/ok-robot/ok-robot>
[liu2024okrobot-project]: <https://ok-robot.github.io/>
[liu2025visualwbc]: <https://proceedings.mlr.press/v270/liu25b.html>
[liu2025visualwbc-code]: <https://github.com/Ericonaldo/visual_wholebody>
[liu2025visualwbc-project]: <https://wholebody-b1.github.io/>
[liu2026agenthoi]: <https://arxiv.org/abs/2612.07435>
[liu2026agenthoi-project]: <https://agenthoi.github.io/>
[liu2026holomotion2]: <https://arxiv.org/abs/2611.41643>
[liu2026holomotion2-code]: <https://github.com/HorizonRobotics/HoloMotion>
[liu2026holomotion2-project]: <https://horizonrobotics.github.io/robot_lab/holomotion_2/>
[liu2026nav2manip]: <https://arxiv.org/abs/2612.20732>
[liu2026nav2manip-project]: <https://pku-epic.github.io/Nav2Manip-Web/>
[liu2026opt2vla]: <https://arxiv.org/abs/2609.23968>
[liu2026opt2vla-project]: <https://opt2vla.github.io/>
[liu2026robomatch]: <https://arxiv.org/abs/2509.08522>
[liu2026robomatch-project]: <https://robomatch.github.io/>
[liu2026supervisualmimic]: <https://arxiv.org/abs/2612.23596>
[liu2026supervisualmimic-code]: <https://github.com/SuperVisualMimic/SuperVisualMimic>
[liu2026supervisualmimic-project]: <https://supervisualmimic.github.io/>
[lu2026nablamimic]: <https://arxiv.org/abs/2610.41654>
[lu2026nablamimic-code]: <https://github.com/sailab-ai/NablaMimic>
[lu2026nablamimic-project]: <https://sailab.ai/nablamimic/>
[lynch2017modernrobotics]: <https://www.cambridge.org/core/books/modern-robotics/57C3BB1C6D5CB40320FA96E5FA3BCEC6>
[lynch2017modernrobotics-code]: <https://github.com/NxRLab/ModernRobotics>
[lynch2017modernrobotics-project]: <https://modernrobotics.northwestern.edu/>
[m4m]: <https://arxiv.org/abs/2611.25366v1>
[m4m-project]: <https://zsiyuan-eng.github.io/M4M/>
[ma2022combining]: <https://www.research-collection.ethz.ch/items/08061315-8bd3-4a1f-b3db-d6697f584881>
[ma2026decowam]: <https://arxiv.org/abs/2608.20114>
[mindon2026mind0]: <https://www.mindon.tech/blog/mind-0/>
[mmencbeast]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc75cfcec16170f2b54d00283c739928-Abstract-Conference.html>
[mmencbeast-code]: <https://github.com/intuitive-robots/beast_calvin>
[mmencbeast-project]: <https://intuitive-robots.github.io/beast_website/>
[mmencodingbicat]: <https://arxiv.org/abs/2611.23499v1>
[mmencodingbicat-code]: <https://github.com/MAGICLAB-NUS/BiCAT>
[mmencodingbicat-project]: <https://magiclab-nus.github.io/BiCAT/>
[mmencodingclam]: <https://arxiv.org/abs/2505.04999>
[mmencodingclam-code]: <https://github.com/clamrobot/clam>
[mmencodingclam-project]: <https://clamrobot.github.io/>
[mmencodingcomo]: <https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_CoMo_Learning_Continuous_Latent_Motion_from_Internet_Videos_for_Scalable_CVPR_2026_paper.pdf>
[mmencodinggala]: <https://arxiv.org/abs/2609.21948v1>
[mmencodinggala-code]: <https://github.com/PuzhenYuan/GALA>
[mmencodinggala-project]: <https://puzhenyuan.github.io/GALA-website/>
[mmencodingjala]: <https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Joint-Aligned_Latent_Action_Towards_Scalable_VLA_Pretraining_in_the_Wild_CVPR_2026_paper.html>
[mmencodinglaof]: <https://openaccess.thecvf.com/content/CVPR2026/html/Bu_LAOF_Robust_Latent_Action_Learning_with_Optical_Flow_Constraints_CVPR_2026_paper.html>
[mmencodingroat]: <https://arxiv.org/abs/2612.00919v2>
[mmencodingroat-code]: <https://github.com/intcomp/roat>
[mmencodingrynn]: <https://arxiv.org/abs/2610.34356v2>
[mmencodingrynn-code]: <https://github.com/alibaba-damo-academy/RynnVLA-Latent>
[mmencodingrynn-project]: <https://alibaba-damo-academy.github.io/RynnVLA-Latent.github.io/>
[mmencrtc]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/300ccb2187dedd4edcc07f7e76d8e553-Abstract-Conference.html>
[mmencrtc-code]: <https://github.com/Physical-Intelligence/real-time-chunking-kinetix>
[mmFetchDrawer]: <https://maniskill.readthedocs.io/en/latest/api/mani_skill/envs/tasks/mobile_manipulation/open_cabinet_drawer/index.html>
[mmGaoLadder]: <https://arxiv.org/abs/2611.16374>
[mmGaoLadder-code]: <https://github.com/HeegerGao/ManiLadder-Benchmark>
[mmGaoLadder-project]: <https://maniladder-benchmark.github.io/>
[mmGaoLadder-dataset]: <https://huggingface.co/datasets/Linslab/ManiLadder_Dataset>
[mmGenesisContact]: <https://genesis-world.readthedocs.io/en/v1.4.5/api_reference/engine/entity/rigid_entity/rigid_entity.html>
[mmHeASAP]: <https://doi.org/10.15607/RSS.2025.XXI.066>
[mmHeASAP-code]: <https://github.com/LeCAR-Lab/ASAP>
[mmHeViral]: <https://arxiv.org/abs/2511.15200>
[mmHeViral-project]: <https://viral-humanoid.github.io/>
[mmReplayDocs]: <https://maniskill.readthedocs.io/en/latest/user_guide/datasets/replay.html>
[mmTaoMS3]: <https://doi.org/10.15607/RSS.2025.XXI.021>
[mmTaoMS3-code]: <https://github.com/mani-skill/ManiSkill>
[mmXueDoor]: <https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Opening_the_Sim-to-Real_Door_for_Humanoid_Pixel-to-Action_Policy_Transfer_CVPR_2026_paper.html>
[mmXueDoor-code]: <https://github.com/NVlabs/GR00T-VisualSim2Real>
[mmXueDoor-project]: <https://doorman-humanoid.github.io/>
[nai2026wholebodyumi]: <https://arxiv.org/abs/2609.22829v2>
[nai2026wholebodyumi-code]: <https://github.com/WholeBody-UMI/WholeBody-UMI>
[nai2026wholebodyumi-project]: <https://wholebody-umi.github.io/>
[nambiappan2022mina]: <https://www.mdpi.com/2227-7080/10/2/41>
[nav4manip]: <https://arxiv.org/abs/2611.34655v2>
[nav4manip-project]: <https://nav4manip-web.github.io/>
[neura2026wheels]: <https://neura-robotics.com/nvidia-gtc-berlin-2026-recap/>
[new25arxiv210411181]: <https://openaccess.thecvf.com/content/ICCV2021/html/Kwon_H2O_Two_Hands_Manipulating_Objects_for_First_Person_Interaction_Recognition_ICCV_2021_paper.html>
[new25arxiv210411181-code]: <https://github.com/taeinkwon/h2oplayer>
[new25arxiv210411181-project]: <https://taeinkwon.com/projects/h2o/>
[new25arxiv210411181-dataset]: <https://github.com/taeinkwon/h2odataset>
[new25arxiv220312601]: <https://proceedings.mlr.press/v205/nair23a.html>
[new25arxiv220312601-code]: <https://github.com/facebookresearch/r3m>
[new25arxiv221000030]: <https://openreview.net/forum?id=YJ7o2wetJ2>
[new25arxiv221000030-project]: <https://sites.google.com/view/vip-rl/>
[new25arxiv221204498]: <https://proceedings.mlr.press/v205/shaw23a.html>
[new25arxiv221204498-project]: <https://video-dex.github.io/>
[new25arxiv230504866]: <https://www.roboticsproceedings.org/rss19/p049.html>
[new25arxiv230504866-code]: <https://github.com/JiahengHu/CausalMoMa>
[new25arxiv230709955]: <https://proceedings.mlr.press/v229/xu23a.html>
[new25arxiv230709955-code]: <https://github.com/real-stanford/xskill>
[new25arxiv230709955-project]: <https://xskill.cs.columbia.edu/>
[new25arxiv240100025]: <https://www.roboticsproceedings.org/rss20/p092.html>
[new25arxiv240100025-code]: <https://github.com/Large-Trajectory-Model/ATM>
[new25arxiv240100025-project]: <https://xingyu-lin.github.io/atm/>
[new25arxiv240307869]: <https://arxiv.org/abs/2403.07869>
[new25arxiv240307869-code]: <https://github.com/UT-Austin-RobIn/telemoma>
[new25arxiv240307869-project]: <https://robin-lab.cs.utexas.edu/telemoma-web>
[new25arxiv240501527]: <https://doi.org/10.1007/978-3-031-73116-7_18>
[new25arxiv240501527-code]: <https://github.com/homangab/Track-2-Act>
[new25arxiv240501527-project]: <https://homangab.github.io/track2act/>
[new25arxiv240609905]: <https://doi.org/10.1007/978-3-031-72691-0_25>
[new25arxiv240609905-code]: <https://github.com/facebookresearch/nymeria_dataset>
[new25arxiv240707788]: <https://proceedings.mlr.press/v270/chernyadev25a.html>
[new25arxiv240707788-project]: <https://chernyadev.github.io/bigym/>
[new25arxiv240915095]: <https://doi.org/10.1109/LRA.2025.3540582>
[new25arxiv241007554]: <https://ieeexplore.ieee.org/abstract/document/11128061/authors>
[new25arxiv241007554-code]: <https://github.com/ForceMimic/hybridil>
[new25arxiv241007554-project]: <https://forcemimic.github.io/>
[new25arxiv241020927]: <https://proceedings.neurips.cc/paper_files/paper/2024/hash/8e6f3d53b2bef98fce17e699557f5f11-Abstract-Conference.html>
[new25arxiv241020927-project]: <https://vlmimic.github.io/>
[new25arxiv241119167]: <https://openaccess.thecvf.com/content/CVPR2025/html/Banerjee_HOT3D_Hand_and_Object_Tracking_in_3D_from_Egocentric_Multi-View_CVPR_2025_paper.html>
[new25arxiv241119167-dataset]: <https://facebookresearch.github.io/hot3d/>
[new25arxiv250102973]: <https://openaccess.thecvf.com/content/CVPR2025/html/Zhang_HaWoR_World-Space_Hand_Motion_Reconstruction_from_Egocentric_Videos_CVPR_2025_paper.html>
[new25arxiv250102973-code]: <https://github.com/ThunderVVV/HaWoR>
[new25arxiv250102973-project]: <https://hawor-project.github.io/>
[new25arxiv250506111]: <https://www.roboticsproceedings.org/rss21/p014.html>
[new25arxiv250506111-code]: <https://github.com/OpenDriveLab/UniVLA>
[new25arxiv250507813]: <https://www.roboticsproceedings.org/rss21/p075.html>
[new25arxiv250507813-project]: <https://dexwild.github.io/>
[new25arxiv250601941]: <https://arxiv.org/abs/2506.01941>
[new25arxiv250601941-project]: <https://freetacman.github.io/>
[new25arxiv250719817]: <https://doi.org/10.1109/IROS60139.2025.11246626>
[new25arxiv250719817-code]: <https://github.com/ziyin-xiong/Ag2x2>
[new25arxiv250719817-project]: <https://ziyin-xiong.github.io/ag2x2.github.io/>
[new25arxiv250809976]: <https://doi.org/10.1109/ICRA57385.2026.11696751>
[new25arxiv250809976-project]: <https://masquerade-robot.github.io/>
[new25arxiv250926633]: <https://ieeexplore.ieee.org/abstract/document/11696487>
[new25arxiv250926633-project]: <https://omniretarget.github.io/>
[new25arxiv251018316]: <https://openreview.net/pdf?id=bGPDviEtZ1>
[new25arxiv251018316-project]: <https://momagen.github.io/>
[new25arxiv251211988]: <https://openaccess.thecvf.com/content/CVPR2026/html/Xie_CARI4D_Category_Agnostic_4D_Reconstruction_of_Human-Object_Interaction_CVPR_2026_paper.html>
[new25arxiv251211988-code]: <https://github.com/NVlabs/CARI4D>
[new25arxiv251211988-project]: <https://nvlabs.github.io/CARI4D/>
[new25arxiv251224653]: <https://arxiv.org/abs/2512.24653v3>
[new25arxiv251224653-project]: <https://log2r.github.io/RoboMIND2.0/>
[new25arxiv251224653-dataset]: <https://modelscope.cn/datasets/X-Humanoid/RoboMIND2.0/>
[new25arxiv260211150]: <https://arxiv.org/abs/2602.11150v1>
[new25arxiv260211150-code]: <https://github.com/YOR-robot/YOR>
[new25arxiv260211150-project]: <https://yourownrobot.ai/>
[new25arxiv260316861]: <https://arxiv.org/abs/2603.16861v3>
[new25arxiv260316861-project]: <https://allenai.github.io/MolmoBot/>
[new25arxiv260522283]: <https://proceedings.mlr.press/v306/li26ay.html>
[new25arxiv260614752]: <https://arxiv.org/abs/2606.14752v2>
[new25arxiv260614752-code]: <https://github.com/X-Square-Robot/X-Tokenizer>
[new25arxiv260614752-project]: <https://x-square-robot.github.io/X-Tokenizer_projectPage/>
[new25arxiv260617846]: <https://arxiv.org/abs/2606.17846v2>
[new25arxiv260617846-code]: <https://github.com/QwenLM/Qwen-RobotManip>
[new25arxiv260630988]: <https://arxiv.org/abs/2606.30988v4>
[new25arxiv260630988-project]: <https://jadenvc.github.io/multisensory-continual-learning/>
[new25arxiv260713472]: <https://arxiv.org/abs/2607.13472v2>
[new25arxiv260713472-dataset]: <https://egohtr.github.io/>
[new25arxiv260714183]: <https://arxiv.org/abs/2607.14183v2>
[new25arxiv260714183-code]: <https://github.com/ant-research/Open-AoE>
[new25arxiv260725895]: <https://arxiv.org/abs/2607.25895v1>
[new25arxiv260725895-project]: <https://cloud.simpleai.tech/simple-world-lab/hifi-umi/>
[new25arxiv260811739]: <https://arxiv.org/abs/2608.11739v1>
[new25arxiv260811739-project]: <https://opengalaxea.github.io/G05/>
[new25arxiv260826058]: <https://arxiv.org/abs/2608.26058v1>
[new25arxiv260826058-code]: <https://github.com/Public-BOTs/UCAG-P>
[new25arxiv260826058-project]: <https://public-bots.github.io/UCAG-P/>
[new25arxiv260924059]: <https://arxiv.org/abs/2609.24059v1>
[new25arxiv261008381]: <https://arxiv.org/abs/2610.08381v1>
[new25arxiv261010288]: <https://arxiv.org/abs/2610.10288v4>
[new25arxiv261010288-code]: <https://github.com/phai-lab/touchscale>
[new25arxiv261010288-project]: <https://touch-scale.github.io/>
[new25arxiv261012558]: <https://arxiv.org/abs/2610.12558v1>
[new25arxiv261012558-project]: <https://pantact.github.io/>
[new25arxiv261110994]: <https://arxiv.org/abs/2611.10994v1>
[new25arxiv261110994-dataset]: <https://bitrobot-foundation.github.io/robomocap/>
[new25walloss]: <https://x2robot.com/blogs/wall-oss-1-en/>
[ni2023disturbancefree]: <https://arxiv.org/abs/2112.12612>
[nvidia2026cosmos3]: <https://arxiv.org/abs/2606.02800>
[nvidia2026cosmos3-code]: <https://github.com/NVIDIA/cosmos>
[nvidia2026cosmos3-project]: <https://research.nvidia.com/labs/cosmos-lab/cosmos3/>
[nvidia2026gr00tn17]: <https://huggingface.co/nvidia/GR00T-N1.7-3B>
[nvidia2026gr00tn17-project]: <https://huggingface.co/blog/nvidia/gr00t-n1-7>
[nvidia2026gr00tn17g1]: <https://huggingface.co/nvidia/GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model>
[nvidiaIsaacSimWeb]: <https://developer.nvidia.com/isaac/sim/>
[okiboMobileManipulation]: <https://okibo.com/technology/>
[okiboRobotsLearn]: <https://okibo.com/technology/how-our-robots-learn/>
[onex2025redwood]: <https://www.1x.tech/discover/redwood-ai>
[openai2026gptada]: <https://openai.com/index/voyager/>
[openai2026skydive]: <https://openai.com/index/meet-skydive/>
[owmmagent]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/bc97207e3979d1cc23109db0be0e8ed2-Abstract-Conference.html>
[owmmagent-code]: <https://github.com/HHYHRHY/OWMM-Agent>
[owmmagent-project]: <https://hhyhrhy.github.io/owmm-agent-project/>
[PAMMData26]: <https://huggingface.co/datasets/pamm-project/pamm-franka-simulation>
[parada2026geminirobotics25]: <https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/>
[pezzato2026mobileactive]: <https://arxiv.org/abs/2507.17338>
[pezzato2026mobileactive-proceedings]: <https://link.springer.com/chapter/10.1007/978-3-032-16955-6_21>
[pi07_2026]: <https://arxiv.org/abs/2604.15483>
[pi07_2026-project]: <https://www.pi.website/blog/pi07>
[pi2025pi05]: <https://proceedings.mlr.press/v305/black25a.html>
[pi2025pi05-code]: <https://github.com/Physical-Intelligence/openpi>
[pi2025pi05-project]: <https://www.pi.website/blog/pi05>
[pi2026pi1]: <https://www.pi.website/download/pi1.pdf>
[pickle2026technology]: <https://www.picklerobot.com/technology>
[pieri2026plami]: <https://arxiv.org/abs/2612.19034v1>
[pieri2026plami-project]: <https://www.di.ens.fr/willow/research/plami/>
[pudu2025flashbotarm]: <https://www.pudurobotics.com/about/news/67e91a635ecba100435c836d>
[qiu2025orb]: <https://ieeexplore.ieee.org/abstract/document/11163954>
[rahman2026quadruped]: <https://doi.org/10.1109/ACCESS.2026.3672605>
[RCLongData26]: <https://huggingface.co/datasets/diqihe666/robocasa_long>
[realbench]: <https://link.springer.com/chapter/10.1007/978-3-032-37422-6_36>
[realbench-code]: <https://github.com/Sage-PhysicalAI/REAL>
[realbench-project]: <https://sage-physicalai.github.io/REAL/>
[ren2026any2act]: <https://arxiv.org/abs/2611.32353>
[ren2026any2act-code]: <https://github.com/GalaxyGeneralRobotics/Any2Act>
[ren2026any2act-project]: <https://any2act.github.io/>
[ren2026atlas]: <https://arxiv.org/abs/2611.39194>
[ren2026atlas-project]: <https://atlas-humanoid.github.io/>
[rewardai2026om1]: <https://www.rewardai.com/blog/OM-1/>
[rf250611916]: <https://arxiv.org/abs/2506.11916>
[rf250611916-project]: <https://mimicrobotics.github.io/mimic-one/>
[rf251117001]: <https://arxiv.org/abs/2511.17001v2>
[rf260617200]: <https://arxiv.org/abs/2606.17200v1>
[rf260705396]: <https://arxiv.org/abs/2607.05396v1>
[rf260705396-project]: <https://alibaba-damo-academy.github.io/CamVLA/>
[rf260918243]: <https://arxiv.org/abs/2609.18243v2>
[rf261129913]: <https://arxiv.org/abs/2611.29913v1>
[rfoaf]: <https://proceedings.mlr.press/v305/rana25a.html>
[rfocvla]: <https://ojs.aaai.org/index.php/AAAI/article/download/38947/42909>
[rfsrt]: <https://proceedings.mlr.press/v270/kim25a.html>
[robocasa2026subtaskdocs]: <https://robocasa.ai/docs/build/html/use_cases/subtask_annotations.html>
[rodriguez2026actionsagents]: <https://bostondynamics.com/blog/actions-and-agents-for-long-horizon-work/>
[sanctuary2023marks]: <https://sanctuary.ai/news/sanctuary-ai-deploys-first-humanoid-general-purpose-robot-commercially/>
[sandakalum2022motion]: <https://www.mdpi.com/2075-1702/10/2/97>
[schuck2026smpc2rl]: <https://arxiv.org/abs/2608.12063>
[schuck2026smpc2rl-project]: <https://pages.rai-inst.com/smpc2rl/>
[schwarke2023curiosity]: <https://proceedings.mlr.press/v229/schwarke23a.html>
[sec41arxiv260512347]: <https://arxiv.org/abs/2605.12347>
[sec41arxiv260604463]: <https://arxiv.org/abs/2606.04463>
[sec41arxiv260604463-project]: <https://wuzy2115.github.io/oscar-project-page/>
[sec41arxiv261018835]: <https://arxiv.org/abs/2610.18835>
[sec41arxiv261018835-code]: <https://github.com/robosimstudio/robosimstudio/tree/main>
[sec41arxiv261018835-project]: <https://robosimstudio.github.io/>
[sec41arxiv261210702]: <https://arxiv.org/abs/2612.10702>
[sec41arxiv261221978]: <https://arxiv.org/abs/2612.21978>
[sec41arxiv261223185]: <https://arxiv.org/abs/2612.23185>
[sec41arxiv261223185-code]: <https://github.com/swjTheDad/HMH>
[sec41arxiv261223185-project]: <https://swjthedad.github.io/hmh/>
[sec41arxiv261228251]: <https://arxiv.org/abs/2612.28251>
[sec41chen2026risc3d]: <https://arxiv.org/abs/2612.18343>
[sec41chen2026risc3d-project]: <https://mlpchenxl.github.io/risc-3d/>
[sec41he2025omnih2o]: <https://proceedings.mlr.press/v270/he25b.html>
[sec41he2025omnih2o-code]: <https://github.com/LeCAR-Lab/human2humanoid>
[sec41he2025omnih2o-project]: <https://omni.human2humanoid.com/>
[sec41he2025omnih2o-dataset]: <https://cmu.box.com/s/kmayzq5ax2rxvwn97s0hzz0aq5vws9io>
[sec41huang2026soma]: <https://proceedings.mlr.press/v306/huang26bh.html>
[sec41huang2026soma-code]: <https://github.com/Wrioste/SoMA>
[sec41huang2026soma-project]: <https://city-super.github.io/SoMA/>
[sec41huang2026steadytray]: <https://arxiv.org/abs/2603.10306v1>
[sec41huang2026steadytray-code]: <https://github.com/AllenHuangGit/steadytray>
[sec41huang2026steadytray-project]: <https://steadytray.github.io/>
[sec41kaifosh2025neuromotor]: <https://doi.org/10.1038/s41586-025-09255-w>
[sec41ma2026humanvideos]: <https://arxiv.org/abs/2604.27621v1>
[sec41ma2026humanvideos-project]: <https://github.com/IRMVLab/awesome-robot-learning-from-human-videos>
[sec41nvidia2026agentsim]: <https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/>
[sec41palgamepad]: <https://docs.pal-robotics.com/sdk-dev/management/gamepad>
[sec41ren2026real2gym]: <https://arxiv.org/abs/2609.37089>
[sec41ren2026real2gym-code]: <https://github.com/real2gym/Real2Gym>
[sec41ren2026real2gym-project]: <https://real2gym.github.io/>
[sec41saggio2025glove]: <https://doi.org/10.3390/bios15100640>
[sec41salter2024emg2pose]: <https://proceedings.neurips.cc/paper_files/paper/2024/hash/64f8884f6ba3d9ace5bb647c4f917896-Abstract-Datasets_and_Benchmarks_Track.html>
[sec41salter2024emg2pose-code]: <https://github.com/facebookresearch/emg2pose>
[sec41xia2026sage]: <https://arxiv.org/abs/2602.10116>
[sec41xia2026sage-project]: <https://research.nvidia.com/labs/dir/sage/>
[sec41xu2026aha3d]: <https://arxiv.org/abs/2612.15487>
[sec41xu2026aha3d-project]: <https://kevinxu02.github.io/real2sim-indoor-site/aha3d/>
[sec41ye2026pyramid]: <https://arxiv.org/abs/2607.24744v3>
[sec41zhao2026halomi]: <https://arxiv.org/abs/2606.18772>
[sec41zhao2026halomi-project]: <https://halomi-humanoid.github.io/>
[sec42han2026champ]: <https://arxiv.org/abs/2611.30449v2>
[sec42han2026champ-project]: <https://han-li-jun.github.io/CHAMP/index.html>
[sec42liu2025rdt]: <https://proceedings.iclr.cc/paper_files/paper/2025/hash/49f80e4d2471ad4f2edf4f5f1ab62339-Abstract-Conference.html>
[sec42liu2025rdt-code]: <https://github.com/thu-ml/RoboticsDiffusionTransformer>
[sec42liu2025rdt-project]: <https://rdt-robotics.github.io/rdt-robotics/>
[sec42liu2025rdt-state-vector]: <https://github.com/thu-ml/RoboticsDiffusionTransformer/blob/c15486674f6e6bc4599642c4f6f15e03ddd3d23c/configs/state_vec.py>
[sec42rldx2026rc365]: <https://huggingface.co/RLWRLD/RLDX-1.1-FT-RC365>
[sec42rldx2026rc365-policy-config]: <https://github.com/RLWRLD/RLDX-1/blob/021f77618318b96eab3a7de2665a2e7813a1dfca/rldx/configs/data/robocasa365_config.py>
[sec42rldx2026rc365-controller-config]: <https://github.com/ARISE-Initiative/robosuite/blob/5ce6643f3092639d08f7b0f90ed1c6a84f50552c/robosuite/controllers/config/robots/default_pandaomron.json>
[sec42zhang2026bsp]: <https://arxiv.org/abs/2611.22713v1>
[sec45praxis2026]: <https://arxiv.org/abs/2609.30735>
[sec45praxis2026-project]: <https://edem-ai.github.io/Praxis/>
[sec45reenact2026]: <https://arxiv.org/abs/2612.01632>
[sec45reenact2026-project]: <https://bigdraw.github.io/ReEnact/>
[sec4baik2026simvla]: <https://arxiv.org/abs/2610.11248v1>
[sec4baik2026simvla-project]: <https://kyounginbaik.github.io/simvla/>
[sec4brohan2022rt1]: <https://roboticsproceedings.org/rss19/p025.html>
[sec4brohan2022rt1-code]: <https://github.com/google-research/robotics_transformer>
[sec4brohan2022rt1-project]: <https://robotics-transformer1.github.io/>
[sec4cao2026holosoma]: <https://arxiv.org/abs/2611.40248v1>
[sec4cao2026holosoma-code]: <https://github.com/amazon-far/holosoma>
[sec4cao2026narcissus]: <https://arxiv.org/abs/2612.26114>
[sec4cao2026narcissus-code]: <https://github.com/robota-ai/robota>
[sec4cao2026narcissus-project]: <https://jin-cao-tma.github.io/narcissus/>
[sec4chen2026supersuit]: <https://arxiv.org/abs/2603.06280>
[sec4chi2023diffusionpolicy]: <https://www.roboticsproceedings.org/rss19/p026.html>
[sec4chi2023diffusionpolicy-code]: <https://github.com/real-stanford/diffusion_policy>
[sec4chi2023diffusionpolicy-project]: <https://diffusion-policy.cs.columbia.edu/>
[sec4chi2024umi]: <https://www.roboticsproceedings.org/rss20/p045.html>
[sec4chi2024umi-code]: <https://github.com/real-stanford/universal_manipulation_interface>
[sec4chi2024umi-project]: <https://umi-gripper.github.io/>
[sec4damen2018epickitchens]: <https://link.springer.com/article/10.1007/s11263-021-01531-2>
[sec4damen2018epickitchens-dataset]: <https://epic-kitchens.github.io/>
[sec4doshi2025crossformer]: <https://proceedings.mlr.press/v270/doshi25a.html>
[sec4doshi2025crossformer-code]: <https://github.com/rail-berkeley/crossformer>
[sec4doshi2025crossformer-project]: <https://crossformer-model.github.io/>
[sec4engineai2026awakenhi]: <https://arxiv.org/abs/2611.26420>
[sec4engineai2026awakenhi-project]: <https://engineai-robotics.github.io/Awaken-HI/>
[sec4fan2023arctic]: <https://openaccess.thecvf.com/content/CVPR2023/papers/Fan_ARCTIC_A_Dataset_for_Dexterous_Bimanual_Hand-Object_Manipulation_CVPR_2023_paper.pdf>
[sec4fan2023arctic-dataset]: <https://arctic.is.tue.mpg.de/>
[sec4gonzalez2024visualservoing]: <https://www.mdpi.com/2218-6581/13/5/71>
[sec4grauman2022ego4d]: <https://openaccess.thecvf.com/content/CVPR2022/papers/Grauman_Ego4D_Around_the_World_in_3000_Hours_of_Egocentric_Video_CVPR_2022_paper.pdf>
[sec4grauman2022ego4d-dataset]: <https://ego4d-data.org/>
[sec4grauman2024egoexo4d]: <https://openaccess.thecvf.com/content/CVPR2024/papers/Grauman_Ego-Exo4D_Understanding_Skilled_Human_Activity_from_First-_and_Third-Person_Perspectives_CVPR_2024_paper.pdf>
[sec4grauman2024egoexo4d-project]: <https://ego-exo4d-data.org/>
[sec4holom2026]: <https://arxiv.org/abs/2609.35709>
[sec4hoque2025egodex]: <https://openreview.net/forum?id=FFxkFMU89E>
[sec4hoque2025egodex-code]: <https://github.com/apple/ml-egodex>
[sec4huang2026mobileumi]: <https://arxiv.org/abs/2605.20894v1>
[sec4jang2026wtumi]: <https://arxiv.org/abs/2606.13232>
[sec4jang2026wtumi-project]: <https://wt-umi.github.io/WTUMI/>
[sec4jauhri2024actpermoma]: <https://ieeexplore.ieee.org/document/10610714/>
[sec4jauhri2024actpermoma-code]: <https://github.com/pearl-robot-lab/ActPerMoMa>
[sec4jauhri2024actpermoma-project]: <https://sites.google.com/view/actpermoma>
[sec4kim2025openvla]: <https://proceedings.mlr.press/v270/kim25c.html>
[sec4kim2025openvla-code]: <https://github.com/openvla/openvla>
[sec4kim2025openvla-project]: <https://openvla.github.io/>
[sec4kim2025parahome]: <https://openaccess.thecvf.com/content/CVPR2025/papers/Kim_ParaHome_Parameterizing_Everyday_Home_Activities_Towards_3D_Generative_Modeling_of_CVPR_2025_paper.pdf>
[sec4kim2025parahome-dataset]: <https://jlogkim.github.io/parahome/>
[sec4kumar2026momasplat]: <https://arxiv.org/abs/2611.08372v1>
[sec4kumar2026momasplat-project]: <https://robin-lab.cs.utexas.edu/momasplat/>
[sec4lambda02026]: <https://arxiv.org/abs/2610.18950v2>
[sec4lambda02026-code]: <https://github.com/LambdaHumanoid/openlambda>
[sec4lambda02026-project]: <https://lambdahumanoid.github.io/>
[sec4li2023behavior1k]: <https://proceedings.mlr.press/v205/li23a>
[sec4li2023behavior1k-code]: <https://github.com/StanfordVL/BEHAVIOR-1K>
[sec4li2023behavior1k-benchmark]: <https://behavior.stanford.edu/>
[sec4li2025clone]: <https://proceedings.mlr.press/v305/li25h.html>
[sec4li2025clone-code]: <https://github.com/humanoid-clone/CLONE>
[sec4li2025clone-project]: <https://humanoid-clone.github.io/>
[sec4li2026omega0]: <https://arxiv.org/abs/2608.06375v2>
[sec4li2026omega0-code]: <https://github.com/gentlefress/OMEGA-0>
[sec4li2026omega0-project]: <https://gentlefress.github.io/OMEGA-0_page/>
[sec4li2026omega0-dataset]: <https://huggingface.co/datasets/keycharon/omega-HOME>
[sec4liu2022hoi4d]: <https://openaccess.thecvf.com/content/CVPR2022/papers/Liu_HOI4D_A_4D_Egocentric_Dataset_for_Category-Level_Human-Object_Interaction_CVPR_2022_paper.pdf>
[sec4liu2022hoi4d-dataset]: <https://hoi4d.github.io/>
[sec4liu2025dynamem]: <https://ieeexplore.ieee.org/abstract/document/11127619>
[sec4liu2025dynamem-code]: <https://github.com/hello-robot/stretch_ai/blob/main/src/stretch/app/run_dynamem.py>
[sec4liu2025dynamem-docs]: <https://github.com/hello-robot/stretch_ai/blob/main/docs/dynamem.md>
[sec4liu2025dynamem-project]: <https://dynamem.github.io/>
[sec4liu2026incom]: <https://arxiv.org/abs/2602.23024>
[sec4liu2026incom-code]: <https://github.com/liujiahao2077/InCoM>
[sec4liu2026incom-project]: <https://liujiahao2077.github.io/InCoM.github.io/>
[sec4liu2026pixelumi]: <https://arxiv.org/abs/2611.03647v1>
[sec4liu2026pixelumi-project]: <https://pixel-robot.com/pixel-umi>
[sec4liu2026rdt2]: <https://proceedings.mlr.press/v306/liu26bx.html>
[sec4liu2026rdt2-code]: <https://github.com/thu-ml/RDT2>
[sec4liu2026rdt2-project]: <https://rdt-robotics.github.io/rdt2/>
[sec4liu2026umr]: <https://arxiv.org/abs/2609.34256v2>
[sec4liu2026umr-code]: <https://github.com/LiuSong-Scrat/UMR>
[sec4liu2026umr-project]: <https://umr-wepvla.github.io/>
[sec4mandlekar2023mimicgen]: <https://proceedings.mlr.press/v229/mandlekar23a.html>
[sec4mandlekar2023mimicgen-code]: <https://github.com/NVlabs/mimicgen>
[sec4mandlekar2023mimicgen-project]: <https://mimicgen.github.io/>
[sec4nai2026humi]: <https://arxiv.org/abs/2602.06643v3>
[sec4nai2026humi-project]: <https://humanoid-manipulation-interface.github.io/>
[sec4oakink22024]: <https://openaccess.thecvf.com/content/CVPR2024/papers/Zhan_OAKINK2_A_Dataset_of_Bimanual_Hands-Object_Manipulation_in_Complex_Task_CVPR_2024_paper.pdf>
[sec4oakink22024-dataset]: <https://oakink.net/v2/>
[sec4octo2024]: <https://www.roboticsproceedings.org/rss20/p090.html>
[sec4octo2024-code]: <https://github.com/octo-models/octo>
[sec4octo2024-project]: <https://octo-models.github.io/>
[sec4openx2024]: <https://ieeexplore.ieee.org/document/10611477/>
[sec4openx2024-code]: <https://github.com/google-deepmind/open_x_embodiment>
[sec4openx2024-project]: <https://robotics-transformer-x.github.io/>
[sec4pertsch2025fast]: <https://roboticsproceedings.org/rss21/p012.html>
[sec4pertsch2025fast-code]: <https://huggingface.co/physical-intelligence/fast/tree/main>
[sec4pertsch2025fast-project]: <https://www.pi.website/research/fast>
[sec4sener2022assembly101]: <https://openaccess.thecvf.com/content/CVPR2022/papers/Sener_Assembly101_A_Large-Scale_Multi-View_Video_Dataset_for_Understanding_Procedural_Activities_CVPR_2022_paper.pdf>
[sec4sener2022assembly101-dataset]: <https://assembly-101.github.io/>
[sec4vonhartz2025msg]: <https://arxiv.org/abs/2509.24956>
[sec4wang2026embodiedgenv2]: <https://arxiv.org/abs/2607.07459>
[sec4wang2026embodiedgenv2-code]: <https://github.com/HorizonRobotics/EmbodiedGen>
[sec4wang2026embodiedgenv2-project]: <https://horizonrobotics.github.io/EmbodiedGen>
[sec4wang2026embodiedgenv2-dataset]: <https://huggingface.co/datasets/HorizonRobotics/EmbodiedGenData>
[sec4wang2026mof]: <https://arxiv.org/abs/2607.11884>
[sec4wang2026mof-code]: <https://github.com/pointW/mofpo>
[sec4wang2026mof-project]: <https://mofpo.github.io/>
[sec4xiaomi2026robotics1]: <https://arxiv.org/abs/2607.15330v2>
[sec4xiaomi2026robotics1-code]: <https://github.com/XiaomiRobotics/Xiaomi-Robotics-1>
[sec4xiaomi2026robotics1-project]: <https://robotics.xiaomi.com/xiaomi-robotics-1.html>
[sec4xiaomi2026robotics1-evaluation-script]: <https://github.com/XiaomiRobotics/Xiaomi-Robotics-1/blob/0dd7aef8dc87296246aae812a1f59ccb708e5546/eval_robocasa365/entry.py>
[sec4yang2026panovla]: <https://arxiv.org/abs/2608.02257v1>
[sec4ye2025lapa]: <https://proceedings.iclr.cc/paper_files/paper/2025/hash/45d74e190008c7bff2845ffc8e3facd3-Abstract-Conference.html>
[sec4ye2025lapa-code]: <https://github.com/LatentActionPretraining/LAPA>
[sec4ye2025lapa-project]: <https://latentactionpretraining.github.io/>
[sec4yu2026egomi]: <https://doi.org/10.1109/ICRA57385.2026.11696886>
[sec4yu2026egomi-project]: <https://egocentric-manipulation-interface.github.io/>
[sec4zeng2025activeumi]: <https://doi.org/10.1109/ICRA57385.2026.11696372>
[sec4zeng2025activeumi-project]: <https://activeumi.github.io/>
[sec4zhao2023act]: <https://www.roboticsproceedings.org/rss19/p016.html>
[sec4zhao2023act-code]: <https://github.com/tonyzhaozh/act>
[sec4zhao2023act-project]: <https://tonyzhaozh.github.io/aloha/>
[sec4zhao2026agile]: <https://arxiv.org/abs/2603.20147v1>
[sec4zhao2026agile-code]: <https://github.com/nvidia-isaac/WBC-AGILE>
[sec4zhou2026dexroam]: <https://arxiv.org/abs/2609.35761>
[sec4zhou2026dexroam-code]: <https://github.com/zhourui9813/DexRoam-Policy-Training>
[sec4zhou2026dexroam-project]: <https://dexroam.github.io/>
[sec4zhu2026geohat]: <https://arxiv.org/abs/2606.13394v2>
[sec4zhu2026geohat-code]: <https://github.com/XiangyuZhu0995/GeoHAT>
[sec4zhu2026geohat-project]: <https://icr-lab.github.io/GeoHAT/>
[sec4zitkovich2023rt2]: <https://proceedings.mlr.press/v229/zitkovich23a>
[sec4zitkovich2023rt2-project]: <https://robotics-transformer2.github.io/>
[sec5chen2026humego]: <https://arxiv.org/abs/2610.31166v2>
[sec5chen2026humego-code]: <https://github.com/crystalccy1/MemoryBeforeGoal>
[sec5chen2026humego-project]: <https://memory-before-goal.github.io/>
[sec5chen2026humego-dataset]: <https://huggingface.co/collections/ChenyuanC/humego-6ada5cbea74d4cc678c91c68>
[sec5chen2026robocasamem]: <https://arxiv.org/abs/2611.06475v1>
[sec5chen2026robocasamem-code]: <https://github.com/SiHhangChen/RoboCasa-Mem>
[sec5chen2026robocasamem-project]: <https://sihhangchen.github.io/RoboCasa-Mem/>
[sec5chen2026robocasamem-dataset]: <https://modelscope.cn/datasets/ouhebai/RoboCasa-Mem>
[sec5fu2026humano]: <https://arxiv.org/abs/2611.41337v1>
[sec5fu2026humano-code]: <https://github.com/Symbiosis-Robotics/HUMANO>
[sec5fu2026humano-project]: <https://symbiosis-robotics.github.io/HUMANO/>
[sec5fu2026humano-dataset]: <https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO>
[sec5gao2026ebench]: <https://arxiv.org/abs/2606.18239v3>
[sec5gao2026ebench-code]: <https://github.com/Sage-PhysicalAI/EBench>
[sec5gao2026ebench-project]: <https://sage-physicalai.github.io/EBench-home/>
[sec5gao2026ebench-dataset]: <https://huggingface.co/datasets/InternRobotics/EBench-Dataset>
[sec5guo2026humanoiddojo]: <https://arxiv.org/abs/2612.11989v1>
[sec5guo2026humanoiddojo-code]: <https://github.com/HumanoidDojo/HumanoidDojo-Benchmark>
[sec5guo2026humanoiddojo-project]: <https://humanoiddojo.github.io/>
[sec5guo2026humanoiddojo-dataset]: <https://huggingface.co/datasets/HumanoidLab/HumanoidDojo>
[sec5guo2026humanoiddojo-benchmark]: <https://humanoiddojo.github.io/leaderboard/>
[sec5jaafar2024lambda]: <https://arxiv.org/abs/2412.05313>
[sec5jaafar2024lambda-code]: <https://github.com/h2r/LAMBDA>
[sec5jaafar2024lambda-project]: <https://lambdabenchmark.github.io/>
[sec5jauhri2026wholemoma]: <https://arxiv.org/abs/2604.12509v1>
[sec5jauhri2026wholemoma-project]: <https://sites.google.com/view/whole-moma>
[sec5li2026coordex]: <https://arxiv.org/abs/2606.23680>
[sec5li2026rmmbench]: <https://arxiv.org/abs/2610.05414>
[sec5li2026rmmbench-code]: <https://github.com/mxxq-stack/RMMBench>
[sec5li2026rmmbench-benchmark]: <https://mxxq-stack.github.io/rmmbench-project/>
[sec5long2026qlmbench]: <https://arxiv.org/abs/2611.24011v1>
[sec5long2026qlmbench-code]: <https://github.com/AIGeeksGroup/WAM-Policy>
[sec5long2026qlmbench-project]: <https://aigeeksgroup.github.io/WAM-Policy/>
[sec5long2026qlmbench-dataset]: <https://huggingface.co/datasets/AIGeeksGroup/QLM-Bench>
[sec5long2026qlmbench-benchmark]: <https://github.com/AIGeeksGroup/WAM-Policy/tree/qlm-bench>
[sec5luo2026supersonic]: <https://nvlabs.github.io/SuperSONIC/SuperSONIC_v0.pdf>
[sec5luo2026supersonic-project]: <https://nvlabs.github.io/SuperSONIC/>
[sec5nasiriany2026robocasa365]: <https://proceedings.iclr.cc/paper_files/paper/2026/hash/a05003fdb1e9562ab0c0a9719ea4de10-Abstract-Conference.html>
[sec5nasiriany2026robocasa365-code]: <https://github.com/robocasa/robocasa>
[sec5nasiriany2026robocasa365-project]: <https://robocasa.ai/>
[sec5nasiriany2026robocasa365-benchmark]: <https://robocasa.ai/leaderboard.html>
[sec5sferrazza2024humanoidbench]: <https://www.roboticsproceedings.org/rss20/p061.html>
[sec5sferrazza2024humanoidbench-code]: <https://github.com/carlosferrazza/humanoid-bench>
[sec5sferrazza2024humanoidbench-benchmark]: <https://humanoid-bench.github.io/>
[sec5shukla2025maniskillhab]: <https://proceedings.iclr.cc/paper_files/paper/2025/hash/27aa3a0e6d63db269977bb2df5607cb8-Abstract-Conference.html>
[sec5shukla2025maniskillhab-code]: <https://github.com/arth-shukla/mshab>
[sec5shukla2025maniskillhab-benchmark]: <https://arth-shukla.github.io/mshab/>
[sec5song2026pamm]: <https://arxiv.org/abs/2612.02116v1>
[sec5song2026pamm-code]: <https://github.com/HCPLab-SYSU/PAMM>
[sec5song2026pamm-project]: <https://hcplab-sysu.github.io/PAMM/>
[sec5song2026pamm-dataset]: <https://huggingface.co/datasets/pamm-project/pamm-franka-simulation>
[sec5song2026pamm-benchmark]: <https://github.com/HCPLab-SYSU/PAMM/blob/main/benchmark/README.md>
[sec5sun2026maniparena]: <https://arxiv.org/abs/2603.28545v2>
[sec5sun2026maniparena-code]: <https://github.com/maniparena/maniparena-repo>
[sec5sun2026maniparena-dataset]: <https://huggingface.co/datasets/ManipArena/maniparena-dataset>
[sec5sun2026maniparena-benchmark]: <https://github.com/maniparena/maniparena-sim>
[sec5volovikov2026mikasarobommm]: <https://arxiv.org/abs/2611.41642v1>
[sec5volovikov2026mikasarobommm-code]: <https://github.com/jezvgg/MIKASA-Robo-MMM>
[sec5volovikov2026mikasarobommm-project]: <https://mikasa-robo-mmm.github.io/>
[sec5wang2026humanoidarena]: <https://arxiv.org/abs/2606.17833v1>
[sec5wang2026humanoidarena-code]: <https://github.com/William-wAng618/HumanoidArena>
[sec5wang2026humanoidarena-project]: <https://humanoidarena.github.io/>
[sec5wang2026humanoidarena-dataset]: <https://www.modelscope.cn/datasets/Twang2026/HumanoidArenaV3.1>
[sec5wang2026locomanilab]: <https://arxiv.org/abs/2610.30876v4>
[sec5wang2026locomanilab-code]: <https://github.com/Gamma-Robot/LocoManiLab>
[sec5wang2026locomanilab-project]: <https://locomanilab.github.io/>
[sec5wang2026locomanilab-dataset]: <https://huggingface.co/datasets/GammaRobotics/LocoManiLab>
[sec5wang2026mobilemanibench]: <https://link.springer.com/chapter/10.1007/978-3-032-37359-5_14>
[sec5wang2026mobilemanibench-code]: <https://github.com/DexHand/MobileManiBench>
[sec5wang2026mobilemanibench-project]: <https://dexhand.github.io/MobileManiBench/>
[sec5wang2026mobilemanibench-dataset]: <https://huggingface.co/datasets/arnoldland/MobileManiBench/tree/main>
[sec5wang2026odyssey]: <https://ojs.aaai.org/index.php/AAAI/article/download/38927/42889>
[sec5wang2026odyssey-project]: <https://kaijwang.github.io/odyssey.github.io/>
[sec5wei2026simple]: <https://arxiv.org/abs/2606.08278v2>
[sec5wei2026simple-code]: <https://github.com/physical-superintelligence-lab/SIMPLE>
[sec5wei2026simple-project]: <https://psi-lab.ai/SIMPLE/>
[sec5wei2026simple-dataset]: <https://huggingface.co/datasets/USC-PSI-Lab/psi-data/tree/main/simple-eval>
[sec5yang2026zerohlm]: <https://arxiv.org/abs/2610.35075v1>
[sec5yang2026zerohlm-code]: <https://github.com/BIGAI-General-Vision-Lab/Zero-HLM>
[sec5yang2026zerohlm-project]: <https://young-bit.github.io/zero-hlm/>
[sec5yang2026zerohlm-dataset]: <https://huggingface.co/datasets/YDY0427/Zero-HLM-Bench>
[sec5yin2026robocoliseum]: <https://arxiv.org/abs/2611.27042v2>
[sec5yin2026robocoliseum-project]: <https://robocoliseum.ai/>
[sec5yin2026robocoliseum-benchmark]: <https://robocoliseum.ai/leaderboard?season=season2&model_type=all&metric=overall>
[sec5zhang2025m3bench]: <https://arxiv.org/abs/2410.06678>
[sec5zhang2025m3bench-code]: <https://github.com/TooSchoolForCool/M3Bench>
[sec5zhang2025m3bench-project]: <https://zeyuzhang.com/papers/m3bench/>
[sec5zhang2025m3bench-dataset]: <https://huggingface.co/datasets/M3Bench/M3Bench>
[sec5zhang2026bigym2]: <https://arxiv.org/abs/2610.07594v3>
[sec5zhang2026bigym2-code]: <https://github.com/swirl-uk/BiGym2>
[sec5zhang2026bigym2-project]: <https://bigym2.github.io/>
[sec5zhang2026bigym2-dataset]: <https://huggingface.co/datasets/SWIRL-Lab/bigym-g1-native60>
[sec5zhang2026modesuite]: <https://doi.org/10.1109/LRA.2026.3683316>
[sec5zhang2026modesuite-code]: <https://github.com/carolzyy/MoDeSuite>
[sec5zhang2026modesuite-project]: <https://sites.google.com/view/modesuite/home>
[sec5zhu2026locoman]: <https://arxiv.org/abs/2612.01678v2>
[sec5zhu2026locoman-code]: <https://github.com/LocoManBench/LocoMan>
[sec5zhu2026locoman-project]: <https://zhutengjie.github.io/LocoMan_page/>
[sec5zhu2026locoman-dataset]: <https://huggingface.co/datasets/Zhutengjie/LocoMan>
[sec5zuo2026humanoidworld]: <https://arxiv.org/abs/2612.11498v1>
[sec5zuo2026humanoidworld-project]: <https://humanoidworld.github.io/>
[sec5zuo2026humanoidworld-dataset]: <https://huggingface.co/datasets/ntumars/HumanoidWorld/blob/main/data/README.md>
[sec6burgess2023otm]: <https://doi.org/10.1109/ICRA48891.2023.10161021>
[sec6chang2025partnr]: <https://openreview.net/pdf/4bb6ff694eaca45e88773722cf73178602665bfd.pdf>
[sec6chang2025partnr-code]: <https://github.com/facebookresearch/partnr-planner>
[sec6chang2025partnr-benchmark]: <https://aihabitat.org/partnr/>
[sec6ehsani2021manipulathor]: <https://openaccess.thecvf.com/content/CVPR2021/papers/Ehsani_ManipulaTHOR_A_Framework_for_Visual_Object_Manipulation_CVPR_2021_paper.pdf>
[sec6ehsani2021manipulathor-code]: <https://github.com/allenai/manipulathor>
[sec6ehsani2021manipulathor-benchmark]: <https://prior.allenai.org/projects/manipulathor>
[sec6gan2021tdw]: <https://doi.org/10.1109/ICRA46639.2022.9812329>
[sec6gan2021tdw-code]: <https://github.com/chuangg/tdw-transport-challenge>
[sec6jang2026humanoidtoolbench]: <https://arxiv.org/abs/2610.02089v1>
[sec6jang2026humanoidtoolbench-code]: <https://github.com/SNU-PI/HumanoidToolBench>
[sec6jang2026humanoidtoolbench-dataset]: <https://huggingface.co/datasets/snupilab/humanoidtoolbench-teleop>
[sec6jang2026humanoidtoolbench-benchmark]: <https://snu-pi.github.io/HumanoidToolBench/>
[sec6kachaev2025kitchenr]: <https://link.springer.com/article/10.1134/S1064562425700450>
[sec6mao2026robotagentbench]: <https://arxiv.org/abs/2610.34649v1>
[sec6mao2026robotagentbench-code]: <https://github.com/AetherLabsAI/RobotAgentBench>
[sec6mao2026robotagentbench-dataset]: <https://huggingface.co/datasets/AetherLabs-AI/RobotAgentBench-assets>
[sec6mao2026robotagentbench-benchmark]: <https://aetherlabsai.github.io/RobotAgentBench/>
[sec6puig2024habitat3]: <https://openreview.net/pdf/f39a778d333fd408d9ee2e84ba1aa9a9fad05470.pdf>
[sec6puig2024habitat3-code]: <https://github.com/facebookresearch/habitat-lab>
[sec6puig2024habitat3-benchmark]: <https://aihabitat.org/habitat3/>
[sec6szot2021habitat2]: <https://proceedings.neurips.cc/paper_files/paper/2021/hash/021bbc7ee20b71134d53e20206bd6feb-Abstract.html>
[sec6szot2021habitat2-code]: <https://github.com/facebookresearch/habitat-lab>
[sec6szot2021habitat2-benchmark]: <https://aihabitat.org/docs/habitat-lab/habitat2>
[sec6wang2024grutopia]: <https://arxiv.org/abs/2407.10943v1>
[sec6wang2024grutopia-code]: <https://github.com/Sage-PhysicalAI/InternUtopia>
[sec6wang2024grutopia-benchmark]: <https://internutopia.github.io/>
[sec6yin2026geniesim]: <https://arxiv.org/abs/2601.02078v4>
[sec6yin2026geniesim-code]: <https://github.com/AgibotTech/genie_sim>
[sec6yin2026geniesim-project]: <https://agibot-world.com/genie-sim>
[sec6zhang2025momakitchen]: <https://openaccess.thecvf.com/content/ICCV2025/papers/Zhang_MoMa-Kitchen_A_100K_Benchmark_for_Affordance-Grounded_Last-Mile_Navigation_in_Mobile_ICCV_2025_paper.pdf>
[sec6zhang2025momakitchen-code]: <https://github.com/MoMaKitchen/MoMaKitchen>
[sec6zhang2025momakitchen-dataset]: <https://huggingface.co/datasets/IPEC-COMMUNITY/MoMa-Kitchen-Data>
[sec6zhang2025momakitchen-benchmark]: <https://momakitchen.github.io/>
[seraji1998unified]: <https://journals.sagepub.com/doi/10.1177/027836499801700201>
[serf]: <https://arxiv.org/abs/2606.12956>
[serf-code]: <https://github.com/ExistentialRobotics/SERF-VLA>
[serf-project]: <https://existentialrobotics.org/serf/>
[shao2025large]: <https://arxiv.org/abs/2508.13073v3>
[sharpa2026dq]: <https://www.sharpa.com/pages/sharpa-dq>
[shi2025hirobot]: <https://proceedings.mlr.press/v267/shi25d.html>
[shi2025hirobot-project]: <https://www.pi.website/research/hirobot>
[shi2026maestro]: <https://maestro-robot.github.io/static/Maestro.pdf?v=ee933c58>
[shi2026maestro-code]: <https://github.com/penn-pal-lab/maestro>
[shi2026maestro-project]: <https://maestro-robot.github.io/>
[skild2026s1]: <https://skild.ai/blogs/s1>
[sleiman2021unifiedmpc]: <https://doi.org/10.1109/LRA.2021.3068908>
[sleiman2023versatile]: <https://doi.org/10.1126/scirobotics.adg5014>
[song2026mobilerua]: <https://arxiv.org/abs/2612.14377v2>
[song2026mobilerua-code]: <https://github.com/kaname-madoka18/MobileRUA>
[song2026mobilerua-project]: <https://kaname-madoka18.github.io/mobilerua-page/>
[song2026mobilerua-dataset]: <https://huggingface.co/datasets/MobileRUA/MobileRUA-Dataset>
[song2026rapid]: <https://arxiv.org/abs/2611.41658>
[song2026rapid-project]: <https://song-kun.github.io/RAPID/>
[spiritai2026spirit18]: <https://www.spirit-ai.com/research/spirit-v1-8>
[spiritai2026spirit18-code]: <https://github.com/Spirit-AI-Tech/spirit-v1.8>
[stanfordFiberOpticReplacement]: <https://src.stanford.edu/demo/fiber-optic-module-replacement>
[stulp2012arplace]: <https://doi.org/10.1613/jair.3451>
[su2026dspv2]: <https://arxiv.org/abs/2509.16063>
[su2026dspv2-code]: <https://github.com/Selen-Suyue/DSPv2>
[su2026dspv2-project]: <https://selen-suyue.github.io/DSPv2Net/>
[sun2024optimizing]: <https://arxiv.org/abs/2409.14615>
[sundaresan2026homer]: <https://arxiv.org/abs/2506.01185>
[sundaresan2026homer-code]: <https://github.com/priyasundaresan/homer>
[sundaresan2026homer-project]: <https://homer-manip.github.io/>
[sunday2025act1]: <https://www.sunday.ai/blog/no-robot-data>
[sunday2026act2]: <https://www.sunday.ai/blog/act-2-preview>
[syngenta2023gr100trial]: <https://www.syngentavegetables.com/news/expert-insights/robotic-tomato-harvesting-enables-faster-innovations-research-and-development>
[tang2026pear]: <https://arxiv.org/abs/2611.18562v2>
[tang2026pear-code]: <https://github.com/mit-han-lab/pear>
[tblagibotworldbeta2025]: <https://huggingface.co/datasets/agibot-world/AgiBotWorld-Beta>
[tblagibotworldbeta2025-code]: <https://github.com/OpenDriveLab/AgiBot-World>
[tblairoamoma5k2026]: <https://huggingface.co/datasets/airoa-org/airoa-moma-5k>
[tblattach2023]: <https://doi.org/10.1109/ICRA48891.2023.10160633>
[tblattach2023-dataset]: <https://www.tu-ilmenau.de/neurob/data-sets-code/attach-dataset>
[tblbehave2022]: <https://virtualhumans.mpi-inf.mpg.de/behave/>
[tblbonesseed2026]: <https://huggingface.co/datasets/bones-studio/seed>
[tblbonesseed2026-project]: <https://bones.studio/datasets/seed>
[tblbrmdata2024]: <https://github.com/Louis-ZhangLe/BRMData>
[tblcaptaincook4d2024]: <https://captaincook4d.github.io/captain-cook/>
[tblcaptaincook4d2024-downloader]: <https://github.com/CaptainCook4D/downloader>
[tblcaptaincook4d2024-baselines]: <https://github.com/CaptainCook4D/CaptainCook4D#baselines>
[tblcaptaincook4d2024-github]: <https://github.com/CaptainCook4D/>
[tblcore4d2025]: <https://openaccess.thecvf.com/content/CVPR2025/html/Liu_CORE4D_A_4D_Human-Object-Human_Interaction_Dataset_for_Collaborative_Object_REarrangement_CVPR_2025_paper.html>
[tblcore4d2025-dataset]: <https://core4d.github.io/>
[tblcrobotiaiumi2026]: <https://huggingface.co/datasets/Crobotia/iUMI>
[tbldexumi2025]: <https://umi-data.github.io/>
[tbldexumi2025-project]: <https://dex-umi.github.io/>
[tbldexumi2025-dataset]: <https://real.stanford.edu/dexumi/dataset/>
[tbldexycb2021]: <https://dex-ycb.github.io/>
[tblegocentric100k2025]: <https://huggingface.co/datasets/builddotai/Egocentric-100K>
[tblegoemg2026]: <https://arxiv.org/abs/2605.05712v2>
[tblegoemg2026-dataset]: <https://zhenqis123.github.io/egoemg-site/>
[tblegoexplorer2026]: <https://arxiv.org/abs/2610.18872v1>
[tblegoexplorer2026-code]: <https://github.com/InternRobotics/EgoExplorer>
[tblegoexplorer2026-dataset]: <https://huggingface.co/datasets/InternRobotics/EgoExplorer>
[tblegolive2026]: <https://research.joyai.com/egolive>
[tblegosuiteopen100k2026]: <https://huggingface.co/blog/LightwheelAI/egosuite-open100k>
[tblegosuiteopen100k2026-project]: <https://egosuite100k.lightwheel.ai/>
[tblegosurghands2026]: <https://egosurghands.github.io/>
[tblegosurghands2026-code]: <https://github.com/monk1337/egoSurgHands>
[tblegosurghands2026-dataset]: <https://huggingface.co/datasets/surgicalinformatics/EgoSurgHands>
[tblegoverse2026]: <https://egoverse.ai/>
[tblegoverse2026-code]: <https://github.com/GaTech-RL2/EgoVerse>
[tblenigma512024]: <https://fpv-iplab.github.io/ENIGMA-51/>
[tblenigma512024-code]: <https://github.com/fpv-iplab/ENIGMA-51/tree/master>
[tblfastumi100k2025]: <https://huggingface.co/datasets/IPEC-COMMUNITY/FastUMI_100k_lerobot>
[tblfastumi2024]: <https://huggingface.co/datasets/IPEC-COMMUNITY/FastUMI-Data>
[tblfpha2018]: <https://kcvl-kaist.github.io/FPHA/>
[tblfpha2018-code]: <https://github.com/guiggh/hand_pose_action>
[tblfpha2018-dataset]: <https://huggingface.co/datasets/KCVL/FPHA>
[tblgalaxeaopenworld2025]: <https://huggingface.co/datasets/OpenGalaxea/Galaxea-Open-World-Dataset>
[tblgenhumanego2026]: <https://huggingface.co/datasets/genrobot2025/Gen-HumanEgo>
[tblgenhumanwholebody2026]: <https://huggingface.co/datasets/genrobot2025/Gen-HumanWholeBody>
[tblgenrobotrealomin2026]: <https://huggingface.co/datasets/genrobot2025/10Kh-RealOmin-OpenData>
[tblgrab2020]: <https://arxiv.org/abs/2008.11200>
[tblgrab2020-code]: <https://github.com/otaheri/GRAB>
[tblgrab2020-project]: <https://grab.is.tue.mpg.de/>
[tblhandumi2026]: <https://arxiv.org/abs/2611.22146v1>
[tblhandumi2026-project]: <https://murobotics.ai/research/handumi>
[tblhdepic2025]: <https://hd-epic.github.io/>
[tblhimo2024]: <https://github.com/LvXinTao/HIMO_dataset>
[tblhiphi2026]: <https://noitom-robotics.github.io/hiphi/>
[tblhiphi2026-code]: <https://github.com/noitom-robotics/hiphi>
[tblhiphi2026-dataset]: <https://huggingface.co/datasets/noitomrobotics/HiPHI>
[tblhiw5002026]: <https://bitrobot-foundation.github.io/humanoids-in-the-wild-500-hours/>
[tblhiw5002026-dataset]: <https://huggingface.co/datasets/BitRobot/HIW-500-LeRobot>
[tblho3dv22020]: <https://github.com/shreyashampali/ho3d>
[tblhocap2025]: <https://github.com/IRVLUTD/HO-Cap>
[tblhocap2025-dataset]: <https://irvlutd.github.io/HOCap>
[tblhodome2023]: <https://huggingface.co/datasets/JuzeZhang/HODome>
[tblholoassist2023]: <https://openaccess.thecvf.com/content/ICCV2023/html/Wang_HoloAssist_an_Egocentric_Human_Interaction_Dataset_for_Interactive_AI_Assistants_ICCV_2023_paper.html>
[tblholoassist2023-dataset]: <https://holoassist.github.io/>
[tblhowto100m2019]: <https://www.di.ens.fr/willow/research/howto100m/>
[tblhubego100k2026]: <https://huggingface.co/datasets/HubLabs/HubEgo-100K>
[tblhuman1m100k2026]: <https://huggingface.co/datasets/nvidia/PhysicalAI-Human-1M-100K>
[tblhumancoin2026]: <https://arxiv.org/abs/2611.26434>
[tblhumancoin2026-dataset]: <https://flagopen.github.io/HumanCOIN/>
[tblhumannetego2026]: <https://www.modelscope.cn/datasets/DAGroup-PKU/HumanNet>
[tblhumanoideveryday2025]: <https://huggingface.co/datasets/USC-PSI-Lab/humanoid-everyday>
[tblhumanoideveryday2025-project]: <https://humanoideveryday.github.io/>
[tblhumoto2025]: <https://github.com/adobe-research/humoto>
[tblhumoto2025-project]: <https://jiaxin-lu.github.io/humoto/>
[tblikeaasm2021]: <https://ikeaasm.github.io/>
[tblikeaasm2021-code]: <https://github.com/IkeaASM/ikea_asm_dataset>
[tblindustreal2024]: <https://openaccess.thecvf.com/content/WACV2024/html/Schoonbeek_IndustReal_A_Dataset_for_Procedure_Step_Recognition_Handling_Execution_Errors_WACV_2024_paper.html>
[tblindustreal2024-dataset]: <https://github.com/TimSchoonbeek/IndustReal>
[tblintercap2022]: <https://intercap.is.tue.mpg.de/>
[tblintercap2022-code]: <https://github.com/YinghaoHuang91/InterCap/tree/master>
[tblmaniparena2026]: <https://huggingface.co/datasets/ManipArena/maniparena-dataset>
[tblmaniwav2024]: <https://maniwav.github.io/>
[tblmaniwav2024-code]: <https://github.com/real-stanford/maniwav>
[tblmaniwav2024-dataset]: <https://real.stanford.edu/maniwav>
[tblmeccanoMultimodal2023]: <https://doi.org/10.1016/j.cviu.2023.103764>
[tblmeccanoMultimodal2023-dataset]: <https://iplab.dmi.unict.it/MECCANO/>
[tblmm302026]: <https://huggingface.co/datasets/Kivy/MM-30>
[tblnymeriaplus2026]: <https://arxiv.org/abs/2603.18496v1>
[tblnymeriaplus2026-code]: <https://github.com/facebookresearch/nymeria_dataset>
[tblnymeriaplus2026-dataset]: <https://explorer.projectaria.com/nymeria>
[tbloakink2022]: <https://github.com/oakink/OakInk>
[tbloakink2022-dataset]: <https://oakink.net/>
[tblomomo2023]: <https://lijiaman.github.io/projects/omomo/>
[tblomomo2023-code]: <https://github.com/lijiaman/omomo_release>
[tblopenhlm2026]: <https://huggingface.co/datasets/OpenHLM/OpenHLM-data>
[tblopenhlm2026-project]: <https://openhlm-project.github.io/>
[tblprimebot2026]: <https://arxiv.org/abs/2609.03591>
[tblprimebot2026-dataset]: <https://huggingface.co/datasets/challenge-2026/challenge_data>
[tblpulse2026]: <https://huggingface.co/datasets/velvet-pine-22/PULSE>
[tblpulse2026-project]: <https://scut-hai.github.io/PULSE/>
[tblrekadaily10k2026]: <https://huggingface.co/datasets/RekaAI/RekaDaily-10k-processed>
[tblrobocap10k2026]: <https://huggingface.co/datasets/groundedsi/RoboCap-10k>
[tblrobocap10k2026-project]: <https://robocap10k.com/>
[tblrobochallenge2026]: <https://huggingface.co/datasets/RoboChallenge/icra_wbc>
[tblsensexperienceumi2026]: <https://huggingface.co/datasets/ICRA-WBCD/IO-AI-SenseXperience-UMI>
[tblsim210714483]: <https://datasets-benchmarks-proceedings.neurips.cc/paper_files/paper/2021/file/eda80a3d5b344bc40f3bc04f65b7a357-Paper-round2.pdf>
[tblsim210714483-code]: <https://github.com/mani-skill/ManiSkill>
[tblsim230204659]: <https://openreview.net/pdf?id=b_CQDy9vrD1>
[tblsim230204659-project]: <https://maniskill2.github.io/>
[tblsim240602523]: <https://www.roboticsproceedings.org/rss20/p050.pdf>
[tblsim240602523-project]: <https://robocasa.ai/>
[tblsim241024185]: <https://ieeexplore.ieee.org/abstract/document/11127809>
[tblsim241024185-project]: <https://dexmimicgen.github.io/>
[tblsim250104595]: <https://openaccess.thecvf.com/content/CVPR2025/html/Wang_MobileH2R_Learning_Generalizable_Human_to_Mobile_Robot_Handover_Exclusively_from_CVPR_2025_paper.html>
[tblsim250104595-project]: <https://mobileh2r.github.io/>
[tblsim251110276]: <https://arxiv.org/abs/2511.10276>
[tblsim251110276-project]: <https://emb-ai.github.io/RoboBenchMart/>
[tblsim260412565]: <https://openaccess.thecvf.com/content/CVPR2026/html/Niu_Scalable_Trajectory_Generation_for_Whole-Body_Mobile_Manipulation_CVPR_2026_paper.html>
[tblsim260412565-project]: <https://automoma.pages.dev/>
[tblsim260527724]: <https://arxiv.org/abs/2605.27724>
[tblsim260527724-project]: <https://humanoidmimicgen.github.io/>
[tblsim260601458]: <https://arxiv.org/abs/2606.01458>
[tblsim260601458-project]: <https://hojjunekim.github.io/legs/>
[tblsim260605160]: <https://arxiv.org/abs/2606.05160>
[tblsim260605160-project]: <https://research.nvidia.com/labs/dair/grail/>
[tblsim260608548]: <https://arxiv.org/abs/2606.08548>
[tblsim260608548-project]: <https://oasis-humanoid.github.io/>
[tblsim261136260]: <https://arxiv.org/abs/2611.36260>
[tblsim261136260-project]: <https://guanyucai-sjtu.github.io/huscale-project-page/>
[tblsim261137700]: <https://arxiv.org/abs/2611.37700>
[tblsim261137700-project]: <https://roboparty.github.io/RoboHome/>
[tblsimbehavior2026]: <https://behavior.stanford.edu/challenge/>
[tblsimg1factory2026]: <https://huggingface.co/datasets/nvidia/G1-Factory-Benchmark>
[tblsimisaaclabarena2025]: <https://huggingface.co/datasets/nvidia/Arena-G1-Loco-Manipulation-Task>
[tbltaco2024]: <https://github.com/leolyliu/TACO-Instructions>
[tbltaco2024-dataset]: <https://taco2024.github.io/>
[tbltacverse2026]: <https://huggingface.co/datasets/TacVerse/TacVerse>
[tbltasterob2025]: <https://taste-rob.github.io/>
[tbltasterob2025-dataset]: <https://github.com/GAP-LAB-CUHK-SZ/TASTE-Rob>
[tbltouchinthewild2025]: <https://huggingface.co/datasets/binghaohuang-robot/touch_in_the_wild-dataset>
[tbltouchinthewild2025-project]: <https://binghao-huang.github.io/touch_in_the_wild/>
[tbltrumans2024]: <https://jnnan.github.io/trumans/>
[tbltrumans2024-code]: <https://github.com/jnnan/trumans_utils>
[tbltwist22025]: <https://twist-data.github.io/>
[tblumilive2026]: <https://umi-live.github.io/>
[tblumilive2026-code]: <https://github.com/AfterQuery-Research/umi-live>
[tblumilive2026-dataset]: <https://huggingface.co/datasets/brandonyang/umi-live-dataset>
[tblunifolmwbt2026]: <https://huggingface.co/blog/unitreerobotics/unifolm-wbt-smpl-dataset-v30>
[tblunifolmwbt2026-dataset]: <https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30>
[tblvitamin2025]: <https://huggingface.co/datasets/chuanyune/ViTaMIn_OXT>
[tblwbdatasets2026]: <https://wb-wam.github.io/>
[tblwbdatasets2026-dataset]: <https://huggingface.co/datasets/WB-WAM/Self-Collected>
[tblzegocore2026]: <https://huggingface.co/datasets/zatt-ai/ZEGO>
[tessler2024maskedmimic]: <https://doi.org/10.1145/3687951>
[tessler2024maskedmimic-code]: <https://github.com/NVlabs/ProtoMotions>
[thakar2023survey]: <https://doi.org/10.1115/1.4054611>
[tietze2020robotics]: <https://www.nursingworld.org/globalassets/innovation/robotics-and-the-impact-on-nursing-practice_print_12-2-2020-pdf-1.pdf>
[torne2026mem]: <https://arxiv.org/abs/2603.03596v2>
[torne2026mem-project]: <https://www.pi.website/research/memory>
[trilbm2025careful]: <https://doi.org/10.1126/scirobotics.aea6201>
[tu2026sgvla]: <https://arxiv.org/abs/2603.22760>
[tu2026sgvla-code]: <https://github.com/TRS07170/SG-VLA>
[tu2026sgvla-project]: <https://trs07170.github.io/SG-VLA/>
[ubtech2024annualreport]: <https://owebsite-cdn.ubtrobot.com/resources/file/2025/05/06/673306119077957.pdf>
[unitree2026unifolmwla]: <https://unigen-x.github.io/unifolm-wla.github.io/>
[unitree2026unifolmwla-code]: <https://github.com/unitreerobotics/unifolm-wla>
[unitree2026unifolmwla-docs]: <https://github.com/unitreerobotics/unifolm-wla/blob/main/docs/train_action_expert_en.md>
[unitree2026unifolmwla-action-schema]: <https://github.com/unitreerobotics/unifolm-wla/blob/0a1aa87be8f775c7883fcd27216e3666ac18a8c5/docs/robot_action_state_processing_en.md>
[WANDAData26]: <https://huggingface.co/datasets/LeCAR-Lab/Wanda>
[wang2025doorbot]: <https://doi.org/10.1109/ICRA55743.2025.11128394>
[wang2025doorbot-code]: <https://github.com/TX-Leo/DoorBot>
[wang2026egotrack]: <https://arxiv.org/abs/2612.25410>
[wang2026hwm0]: <https://arxiv.org/abs/2612.24933>
[wang2026hwm0-code]: <https://github.com/HorizonRobotics/HWM>
[wang2026hwm0-project]: <https://horizonrobotics.github.io/HWM/>
[wang2026xrzerog1]: <https://github.com/X-Square-Robot/XRZero-G1>
[wei2026psi0]: <https://arxiv.org/abs/2603.12263>
[wei2026psi0-code]: <https://github.com/physical-superintelligence-lab/Psi0>
[wei2026psi0-project]: <https://psi-lab.ai/Psi0>
[wei2026psi0-proceedings]: <https://roboticsproceedings.org/rss22/p021.html>
[wei2026xpace]: <https://arxiv.org/abs/2609.17372v1>
[wei2026xpace-project]: <https://xpeng-robotics.github.io/xpace/>
[wic2025galbotVLA]: <https://www.wicinternet.org/2025-11/26/c_1143612.htm>
[winn2025pickle]: <https://news.mit.edu/2025/robots-spare-warehouse-workers-heavy-lifting-1205>
[wu2025momanipvla]: <https://ieeexplore.ieee.org/abstract/document/11093909>
[wu2025momanipvla-project]: <https://gary3410.github.io/momanipVLA/>
[wu2025moto]: <https://proceedings.mlr.press/v305/wu25c.html>
[wu2025moto-project]: <https://gary3410.github.io/MoTo/>
[wu2026diffgr00t]: <https://arxiv.org/abs/2611.32665>
[xhumanoid2026hiwbc]: <https://www.x-humanoid.com/news-view-363.html>
[xia2021relmogen]: <https://ieeexplore.ieee.org/document/9561315/>
[xia2021relmogen-project]: <https://svl.stanford.edu/projects/relmogen/>
[xu2026emelia]: <https://arxiv.org/abs/2612.16207>
[xu2026emelia-code]: <https://github.com/Nangongyeee/Emelia>
[xu2026emelia-project]: <https://nangongyeee.github.io/Emelia/>
[xu2026hommi]: <https://roboticsproceedings.org/rss22/p205.html>
[xu2026hommi-code]: <https://github.com/xxm19/hommi>
[xu2026hommi-project]: <https://hommi-robot.github.io/>
[xue2026ora]: <https://ora-omni.github.io/>
[xue2026ora-code]: <https://github.com/amazon-far/Ora>
[yamamoto1994coordinating]: <https://doi.org/10.1109/9.293207>
[yang2024harmonicmm]: <https://doi.org/10.1109/IROS58592.2024.10802201>
[yang2024harmonicmm-code]: <https://github.com/RchalYang/harmonic_mobile_manipulation>
[yang2024harmonicmm-project]: <https://rchalyang.github.io/HarmonicMM/>
[yang2026beyondego]: <https://arxiv.org/abs/2611.27047>
[yao2026ebench]: <https://arxiv.org/abs/2610.35832>
[yao2026ebench-project]: <https://sage-physicalai.github.io/EBench-Astra-Tech-Report/>
[yenamandra2023homerobot]: <https://proceedings.mlr.press/v229/yenamandra23a.html>
[yenamandra2023homerobot-code]: <https://github.com/facebookresearch/home-robot>
[yenamandra2023homerobot-project]: <https://home-robot-ovmm.github.io/>
[yenamandra2023homerobot-benchmark]: <https://aihabitat.org/challenge/2023_homerobot_ovmm/>
[yenamandra2024towardsopenworld]: <https://arxiv.org/abs/2407.06939>
[you2026kairos32]: <https://arxiv.org/abs/2612.00978>
[you2026kairos32-project]: <https://kairos-agi.github.io/kairos32_website/>
[yu2026dmzero]: <https://arxiv.org/abs/2602.14974>
[yu2026dmzero-code]: <https://github.com/Dexmal/dexbotic>
[yu2026dmzero-project]: <https://dev.dexmal.com/product/dm0>
[yu2026doordiffusion]: <https://arxiv.org/abs/2605.15352>
[yu2026efficientvla]: <https://ieeexplore.ieee.org/abstract/document/11692675/authors>
[yu2026walloss05]: <https://arxiv.org/abs/2605.30877>
[yu2026walloss05-code]: <https://github.com/X-Square-Robot/wall-x>
[yu2026walloss05-project]: <https://x2robot.com/en/oss>
[zhang2024gamma]: <https://arxiv.org/abs/2309.15459>
[zhang2024gamma-code]: <https://github.com/user432/gamma>
[zhang2024gamma-project]: <https://pku-epic.github.io/GAMMA/>
[zhang2025falcon]: <https://proceedings.mlr.press/v331/zhang26a.html>
[zhang2025falcon-code]: <https://github.com/LeCAR-Lab/FALCON>
[zhang2025falcon-project]: <https://lecar-lab.github.io/falcon-humanoid/>
[zhang2025leggeddoors]: <https://proceedings.mlr.press/v270/zhang25g.html>
[zhang2026astra]: <https://arxiv.org/abs/2609.24170v3>
[zhang2026astra-code]: <https://github.com/RoboProbe/RoboProbe>
[zhang2026astra-project]: <https://roboprobe.org/blog/gpt-6-astra-eval/>
[zhang2026fwbcvla]: <https://arxiv.org/abs/2609.03889>
[zhang2026fwbcvla-project]: <https://ytydt-reuz.github.io/FWBC-VLA/>
[zhang2026latent]: <https://arxiv.org/abs/2603.12686>
[zhang2026sumo]: <https://arxiv.org/abs/2604.08508>
[zhang2026sumo-code]: <https://github.com/rai-opensource/sumo>
[zhang2026sumo-project]: <https://sumo.rai-inst.com/>
[zhang2026wbrsi]: <https://arxiv.org/abs/2611.41697>
[zhang2026wbrsi-project]: <https://ytydt-reuz.github.io/WB-RSI-Website/>
[zhao2025generalizable]: <https://arxiv.org/abs/2510.21121>
[zhao2025generalizable-project]: <https://codemasterzhao.github.io/GSL/>
[zhao2026ctrlf]: <https://arxiv.org/abs/2611.05507v1>
[zhao2026ctrlf-project]: <https://forcectrl.github.io/forcectrl.github.io>
[zhou2019continuity]: <https://openaccess.thecvf.com/content_CVPR_2019/papers/Zhou_On_the_Continuity_of_Rotation_Representations_in_Neural_Networks_CVPR_2019_paper.pdf>
[zhou2019continuity-code]: <https://github.com/papagina/RotationContinuity>
[zhou2019continuity-project]: <https://zhouyisjtu.github.io/project_rotation/rotation.html>
[zhu2025relic]: <https://proceedings.mlr.press/v305/zhu25a.html>
[zhu2025relic-code]: <https://github.com/rai-opensource/relic>
[zhu2025relic-project]: <https://relic-locoman.github.io/>
[zou2026forpc]: <https://arxiv.org/abs/2611.08664v1>
[zou2026forpc-project]: <https://roboforpc.github.io/>
