# Mobile Manipulation Paper Collection

Companion reading list for *Whole-Body Coordination in Mobile Manipulation: When, How, and to What End?*

**557 reference entries** · 429 cited in the main text and 128 additional entries from the appendices · [Project repository](../)

[Related surveys](#surveys) · [Planning](#planning) · [Acting](#acting) · [Controlling](#controlling) · [Datasets](#s4-1) · [Benchmarks](#benchmarks) · [Applications](#s7-1)

## Contents

| Survey section | Topics | Refs |
| :--- | :--- | ---: |
| [1. Introduction](#s1) | Why mobility and manipulation need coordination | 33 |
| [2. Background](#s2) | [Foundations](#s2-1) · [Evolution](#s2-2) · [Related surveys](#surveys) | 34 |
| [3. Coordination mechanisms](#s3) | [Functional layers](#s3-1) · [Cross-layer systems](#s3-2) · [Generalists and specialists](#s3-3) | 158 |
| [4. Data acquisition and processing](#s4) | [Teleoperation](#s4-1-1) · [Sensorized demonstrations](#s4-1-2) · [Human videos](#s4-1-3) · [Simulation](#s4-1-4) · [Data processing](#s4-2) | 256 |
| [5. Observation and action representations](#s5) | [Observations](#s5-1) · [Actions](#s5-2) · [Reference frames](#s5-3) · [Action encoding](#s5-4) | 91 |
| [6. Benchmarks and evaluation](#s6) | [Settings](#s6-1) · [Evaluation metrics](#benchmarks) · [Performance](#s6-3) | 44 |
| [7. Real-world applications](#s7) | [Everyday services](#s7-1-1) · [Professional operations](#s7-1-2) · [Dynamic interaction](#s7-1-3) · [Requirements](#s7-2) | 51 |
| [8. Open challenges](#s8) | [Long horizons](#s8-1) · [Contact](#s8-2) · [Safety](#s8-3) · [Transfer](#s8-4) · [Data scaling](#s8-5) · [Evaluation](#s8-6) | 26 |

Select a title to open its source. Bold labels before titles identify systems, datasets, benchmarks and names used in the timelines. Each section counts a reference once across topics. Years follow the survey bibliography. *n.d.* indicates an undated source.

<a name="s1"></a>

## 1. Introduction

- [Embodied robot manipulation in the era of foundation models: Planning and learning perspectives][bai2026embodied] · IEEE T-RO 2026
- [**ForPC**: Force-aware whole-body control for precise humanoid cart pushing][zou2026forpc] · arXiv 2026
- [From human videos to robot manipulation: A survey on scalable vision-language-action learning with human-centric data][feng2026humanvideos] · IJCAI 2026
- **Galaxea G0.5** · [G0.5: One autoregressive stream for robot reasoning and action][new25arxiv260811739] · arXiv 2026 · [Project][new25arxiv260811739-project]
- [**HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control][sundaresan2026homer] · ICRA 2026 · [Code][sundaresan2026homer-code] · [Project][sundaresan2026homer-project]
- [**HoMMI**: Learning whole-body mobile manipulation from human demonstrations][xu2026hommi] · RSS 2026 · [Code][xu2026hommi-code] · [Project][xu2026hommi-project]
- [Humanoid locomotion and manipulation: Current progress and challenges in control, planning, and learning][gu2026humanoid] · IEEE/ASME T-MECH 2026
- **SMPC2RL** · [Learning loco-manipulation from SMPC demonstrations with sparse offline-to-online RL][schuck2026smpc2rl] · CoRL 2026 · [Project][schuck2026smpc2rl-project]
- [Loco-manipulation with quadruped robots: Modeling, task taxonomy, and control methods—a critical review][rahman2026quadruped] · IEEE Access 2026
- **MoF** · [Mixture of frames policy: Multi-frame action denoising for bimanual mobile manipulation][sec4wang2026mof] · CoRL 2026 · [Code][sec4wang2026mof-code] · [Project][sec4wang2026mof-project]
- [Mobile manipulation of embodied robots: A survey on manipulators, methods, datasets and challenges][chen2026mobile] · SSRN 2026
- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]
- **AMP1** · [On agentic manipulation policies][chen2026agenticmanip] · arXiv 2026 · [Code][chen2026agenticmanip-code] · [Project][chen2026agenticmanip-project]
- [**OpenRUA**: Robot-use agents are zero-shot visuomotor policies][chu2026openrua] · arXiv 2026
- **WANDA** · [Worlds in one demo: A synthetic data engine for learning open-world mobile manipulation][guo2026wanda] · CoRL 2026 · [Project][guo2026wanda-project] · [Dataset][guo2026wanda-dataset]
- [**λ0**: Scaling open-world egocentric human data for humanoid loco-manipulation][sec4lambda02026] · arXiv 2026
- [**Gemini Robotics 1.5**: Pushing the frontier of generalist robots with advanced embodied reasoning, thinking, and motion transfer][geminiroboticsteam2025gr15] · arXiv 2025 · [Project][geminiroboticsteam2025gr15-project]
- **SMMP** · [Integration of robot and scene kinematics for sequential mobile manipulation planning][jiao2025smmp] · IEEE T-RO 2025
- [Large VLM-based vision-language-action models for robotic manipulation: A survey][shao2025large] · arXiv 2025
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]
- [Vision-language-action models for robotics: A review towards real-world applications][kawaharazuka2025vla] · IEEE Access 2025
- [**π0.5**: A vision-language-action model with open-world generalization][pi2025pi05] · CoRL 2025 · [Code][pi2025pi05-code] · [Project][pi2025pi05-project]
- **ActPerMoMa** · [Active-perceptive motion generation for mobile manipulation][sec4jauhri2024actpermoma] · ICRA 2024 · [Project][sec4jauhri2024actpermoma-project]
- [Demonstrating **OK-Robot**: What really matters in integrating open-knowledge models for robotics][liu2024okrobot] · RSS 2024 · [Code][liu2024okrobot-code] · [Project][liu2024okrobot-project]
- **HarmonicMM** · [Harmonic mobile manipulation][yang2024harmonicmm] · IROS 2024
- [Visual servoing architecture of mobile manipulators for precise industrial operations on moving objects][sec4gonzalez2024visualservoing] · Robotics 2024
- [A survey of wheeled mobile manipulation: A decision-making perspective][thakar2023survey] · Journal of Mechanisms and Robotics 2023
- [An architecture for reactive mobile manipulation on-the-move][sec6burgess2023otm] · ICRA 2023
- [Legged robots for object manipulation: A review][gong2023legged] · Frontiers in Mechanical Engineering 2023
- [Motion planning for mobile manipulators: A systematic review][sandakalum2022motion] · Machines 2022
- **ARPlace** · [Learning and reasoning with action-related places for robust mobile manipulation][stulp2012arplace] · JAIR 2012
- [Manipulability of wheeled mobile manipulators: Application to motion generation][bayle2003manipulability] · IJRR 2003

[↑ Contents](#contents)

---

<a name="s2"></a>

## 2. Background

<a name="s2-1"></a>

### 2.1 Foundations of Mobile Manipulation

- [Humanoid locomotion and manipulation: Current progress and challenges in control, planning, and learning][gu2026humanoid] · IEEE/ASME T-MECH 2026
- [Loco-manipulation with quadruped robots: Modeling, task taxonomy, and control methods—a critical review][rahman2026quadruped] · IEEE Access 2026
- **SMMP** · [Integration of robot and scene kinematics for sequential mobile manipulation planning][jiao2025smmp] · IEEE T-RO 2025
- **Legged Door Traversal** · [Learning to open and traverse doors with a legged manipulator][zhang2025leggeddoors] · CoRL 2025
- **ReLIC** · [Versatile loco-manipulation through flexible interlimb coordination][zhu2025relic] · CoRL 2025
- **ActPerMoMa** · [Active-perceptive motion generation for mobile manipulation][sec4jauhri2024actpermoma] · ICRA 2024 · [Project][sec4jauhri2024actpermoma-project]
- [Legged robots for object manipulation: A review][gong2023legged] · Frontiers in Mechanical Engineering 2023
- **ARPlace** · [Learning and reasoning with action-related places for robust mobile manipulation][stulp2012arplace] · JAIR 2012
- [Manipulability of wheeled mobile manipulators: Application to motion generation][bayle2003manipulability] · IJRR 2003

<a name="s2-2"></a>

### 2.2 Evolution of Mobile Manipulation

- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]
- [**DoorBot**: Closed-loop task planning and manipulation for door opening in the wild with haptic feedback][wang2025doorbot] · ICRA 2025
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**MoManipVLA**: Transferring vision-language-action models for general mobile manipulation][wu2025momanipvla] · CVPR 2025 · [Project][wu2025momanipvla-project]
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]
- [Demonstrating **OK-Robot**: What really matters in integrating open-knowledge models for robotics][liu2024okrobot] · RSS 2024 · [Code][liu2024okrobot-code] · [Project][liu2024okrobot-project]
- **Quadruped Whole-Body Manipulation** · [Learning whole-body manipulation for quadrupedal robot][jeon2024quadrupedal] · IEEE RA-L 2024
- [An architecture for reactive mobile manipulation on-the-move][sec6burgess2023otm] · ICRA 2023
- **Deep WBC** · [Deep whole-body control: Learning a unified policy for manipulation and locomotion][fu2023deepwholebody] · CoRL 2023
- **Articulated Interaction** · [Articulated object interaction in unknown scenes with whole-body mobile manipulation][ch3ref29] · IROS 2022
- [**PDDLStream**: Integrating symbolic planners and blackbox samplers via optimistic adaptive planning][garrett2020pddlstream] · ICAPS 2020 · [Code][garrett2020pddlstream-code]
- [**FFRob**: Leveraging symbolic planning for efficient task and motion planning][ch3ref02] · IJRR 2018
- **Belief-Space TAMP** · [Integrated task and motion planning in belief space][kaelbling2013integrated] · IJRR 2013
- **ARPlace** · [Learning and reasoning with action-related places for robust mobile manipulation][stulp2012arplace] · JAIR 2012
- [Manipulability of wheeled mobile manipulators: Application to motion generation][bayle2003manipulability] · IJRR 2003
- [**Mobile manipulation**: The robotic assistant][khatib1999mobile] · Robotics and Autonomous Systems 1999
- **Seraji Unified Control** · [A unified approach to motion control of mobile manipulators][seraji1998unified] · IJRR 1998
- **Coord. Loco-Manip.** · [Coordinating locomotion and manipulation of a mobile manipulator][yamamoto1994coordinating] · IEEE TAC 1994

<a name="surveys"></a>

### 2.3 Related Surveys

- [A survey on efficient vision-language-action models][yu2026efficientvla] · IEEE TPAMI 2026
- [Embodied robot manipulation in the era of foundation models: Planning and learning perspectives][bai2026embodied] · IEEE T-RO 2026
- [From human videos to robot manipulation: A survey on scalable vision-language-action learning with human-centric data][feng2026humanvideos] · IJCAI 2026
- [**HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control][sundaresan2026homer] · ICRA 2026 · [Code][sundaresan2026homer-code] · [Project][sundaresan2026homer-project]
- [Humanoid locomotion and manipulation: Current progress and challenges in control, planning, and learning][gu2026humanoid] · IEEE/ASME T-MECH 2026
- [Loco-manipulation with quadruped robots: Modeling, task taxonomy, and control methods—a critical review][rahman2026quadruped] · IEEE Access 2026
- [Mobile manipulation of embodied robots: A survey on manipulators, methods, datasets and challenges][chen2026mobile] · SSRN 2026
- [Large VLM-based vision-language-action models for robotic manipulation: A survey][shao2025large] · arXiv 2025
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]
- [Vision-language-action models for robotics: A review towards real-world applications][kawaharazuka2025vla] · IEEE Access 2025
- [A survey of wheeled mobile manipulation: A decision-making perspective][thakar2023survey] · Journal of Mechanisms and Robotics 2023
- [Legged robots for object manipulation: A review][gong2023legged] · Frontiers in Mechanical Engineering 2023
- [Motion planning for mobile manipulators: A systematic review][sandakalum2022motion] · Machines 2022

[↑ Contents](#contents)

---

<a name="s3"></a>

## 3. Mechanisms of Coordination between Mobility and Manipulation

**Overview**

- **Atlas 50 Hz WBC** · [Actions and agents for long-horizon work][rodriguez2026actionsagents] · Article 2026
- [LimX COSA, the first-of-its kind agentic OS for humanoid robots][limx2026cosa] · Release 2026

<a name="s3-1"></a>

### 3.1 Coordination Mechanisms at Each Functional Layer

[Planning](#planning) selects the next skill and where to perform it. [Acting](#acting) specifies motion targets or action sequences. [Controlling](#controlling) coordinates execution under physical constraints.

<a name="planning"></a>

#### 3.1.1 Coordination in Planning

**Action policies and motion generation**

- [Gemini Robotics 2 brings whole body intelligence to robots][deepmind2026geminirobotics2] · Release 2026
- [**Hi Robot**: Open-ended instruction following with hierarchical vision-language-action models][shi2025hirobot] · ICML 2025 · [Project][shi2025hirobot-project]

**Explicit planning and optimization**

- [Joint navigation and manipulation planning with 3D interaction chains][ch3ref07] · ICML 2026
- **SMMP** · [Integration of robot and scene kinematics for sequential mobile manipulation planning][jiao2025smmp] · IEEE T-RO 2025
- [**Mobi-π**: Mobilizing your robot learning policy][ch3ref06] · CoRL 2025 · [Code][ch3ref06-code] · [Project][ch3ref06-project]
- [**MoTo**: A zero-shot plug-in interaction-aware navigation for general mobile manipulation][wu2025moto] · CoRL 2025
- **ActPerMoMa** · [Active-perceptive motion generation for mobile manipulation][sec4jauhri2024actpermoma] · ICRA 2024 · [Project][sec4jauhri2024actpermoma-project]
- [Demonstrating **OK-Robot**: What really matters in integrating open-knowledge models for robotics][liu2024okrobot] · RSS 2024 · [Code][liu2024okrobot-code] · [Project][liu2024okrobot-project]
- [**PDDLStream**: Integrating symbolic planners and blackbox samplers via optimistic adaptive planning][garrett2020pddlstream] · ICAPS 2020 · [Code][garrett2020pddlstream-code]
- [**FFRob**: Leveraging symbolic planning for efficient task and motion planning][ch3ref02] · IJRR 2018
- **Belief-Space TAMP** · [Integrated task and motion planning in belief space][kaelbling2013integrated] · IJRR 2013
- **ARPlace** · [Learning and reasoning with action-related places for robust mobile manipulation][stulp2012arplace] · JAIR 2012

**Agent-based methods**

- [**CARIO**: Coding agents for long-horizon mobile manipulation][jin2026cario] · arXiv 2026
- [**Cracking mobile manipulation**: From failure diagnosis to agentic robot system][ch3v2ref181] · arXiv 2026
- [**Cybo-Waiter**: A physical agentic framework for humanoid whole-body locomotion-manipulation][cybowaiter2026] · arXiv 2026
- [**Envisioning agentic robotics**: A new era of robotic systems][grid2026agentic] · arXiv 2026
- [**FEIJOA**: Task-driven grounding and execution for mobile manipulation][ch3v2ref186] · arXiv 2026
- [**FRAMES**: Failure recovery and monitoring of embodied skills for humanoid loco-manipulation][ch3v2ref185] · arXiv 2026
- [**Look before you move**: Agent-interface-aligned supervision for open-world mobile manipulation][ch3v2ref165] · arXiv 2026
- [**MAESTRO**: Orchestrating robotics modules with coding agents for zero-shot generalist robots][shi2026maestro] · CoRL 2026 · [Code][shi2026maestro-code] · [Project][shi2026maestro-project]
- [**MessyMem**: Learning-from-doing memory for mobile manipulation][ch3ref09] · CoRL 2026 · [Project][ch3ref09-project]
- [**MobiAgent**: Dual-loop recursive policy self-improvement for long-horizon mobile manipulation][ch3v2ref166] · arXiv 2026
- [**MoCaP**: Mobile code-as-policies for zero-shot mobile manipulation from passive human videos][ch3v2ref180] · arXiv 2026
- [**OpenRUA**: Robot-use agents are zero-shot visuomotor policies][chu2026openrua] · arXiv 2026
- [**RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation][sec5chen2026robocasamem] · arXiv 2026 · [Code][sec5chen2026robocasamem-code] · [Project][sec5chen2026robocasamem-project]
- [Self-improving embodied agents: Making the leap from virtual to real worlds][dong2026selfimproving] · arXiv 2026
- [**TAMPAgent**: Agentic belief-space planning for mobile manipulation][ch3ref08] · arXiv 2026
- [**DynaMem**: Online dynamic spatio-semantic memory for open world mobile manipulation][sec4liu2025dynamem] · ICRA 2025 · [Project][sec4liu2025dynamem-project]
- [**EMMOE**: A comprehensive benchmark for embodied mobile manipulation in open environments][emmoe] · arXiv 2025
- [**OWMM-Agent**: Open world mobile manipulation with multi-modal agentic data synthesis][owmmagent] · NeurIPS 2025 · [Code][owmmagent-code] · [Project][owmmagent-project]
- [**Code as policies**: Language model programs for embodied control][liang2023codeaspolicies] · ICRA 2023 · [Code][liang2023codeaspolicies-code] · [Project][liang2023codeaspolicies-project]
- **SayCan** · [Do as I can, not as I say: Grounding language in robotic affordances][ichter2023saycan] · CoRL 2023 · [Code][ichter2023saycan-code] · [Project][ichter2023saycan-project]
- [**PaLM-E**: An embodied multimodal language model][driess2023palme] · ICML 2023 · [Project][driess2023palme-project]

[↑ Contents](#contents)

<a name="acting"></a>

#### 3.1.2 Coordination in Acting

**Action policies and motion generation**

- [**Cosmos 3**: Omnimodal world models for physical AI][nvidia2026cosmos3] · arXiv 2026 · [Project][nvidia2026cosmos3-project]
- **Door Diffusion Policy** · [Diffusion policy for coordinated control of a nonholonomic mobile base and dual arms in door opening and passing][yu2026doordiffusion] · arXiv 2026
- **M4M** · [Learning to move from and for manipulation policies: Spatializing latent action representations for goal-pose-free mobile manipulation][m4m] · arXiv 2026
- [**M2Diffuser**: Diffusion-based trajectory optimization for mobile manipulation in 3D scenes][ch3ref15] · IEEE TPAMI 2026 · [Code][ch3ref15-code] · [Project][ch3ref15-project]
- **MoF** · [Mixture of frames policy: Multi-frame action denoising for bimanual mobile manipulation][sec4wang2026mof] · CoRL 2026 · [Code][sec4wang2026mof-code] · [Project][sec4wang2026mof-project]
- [**Nav4Manip**: From navigation to dexterous mobile manipulation through co-evolution][nav4manip] · arXiv 2026
- [**Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation][ch3ref04] · arXiv 2026
- [Self-improving embodied agents: Making the leap from virtual to real worlds][dong2026selfimproving] · arXiv 2026
- [**UnifoLM-WLA-1.0**: Training and evaluating an action expert][unitree2026unifolmwla] · Documentation 2026 · [Code][unitree2026unifolmwla-code] · [Project][unitree2026unifolmwla-project]
- [Whole-body mobile manipulation using offline reinforcement learning on sub-optimal controllers][sec5jauhri2026wholemoma] · arXiv 2026
- [**π0.7**: A steerable generalist robotic foundation model with emergent capabilities][pi07_2026] · arXiv 2026 · [Project][pi07_2026-project]
- [**GR-3** technical report][cheang2025gr3] · arXiv 2025 · [Project][cheang2025gr3-project]
- **Atlas LBM** · [Large behavior models and Atlas find new footing][cousineau2025atlaslbm] · Article 2025
- [**RDT-1B**: A diffusion foundation model for bimanual manipulation][sec42liu2025rdt] · ICLR 2025 · [Code][sec42liu2025rdt-code] · [Project][sec42liu2025rdt-project]
- [**Octo**: An open-source generalist robot policy][sec4octo2024] · RSS 2024 · [Code][sec4octo2024-code] · [Project][sec4octo2024-project]
- [Causal policy gradient for whole-body mobile manipulation][new25arxiv230504866] · RSS 2023
- **Unified Loco-MPC** · [A unified MPC framework for whole-body dynamic locomotion and manipulation][sleiman2021unifiedmpc] · IEEE RA-L 2021

**Visuomotor policies**

- [**DSPv2**: Improved dense policy for effective and generalizable whole-body mobile manipulation][su2026dspv2] · ICRA 2026 · [Code][su2026dspv2-code] · [Project][su2026dspv2-project]
- [**EMMA**: Scaling mobile manipulation via egocentric human data][ch3ref18] · IEEE RA-L 2026 · [Project][ch3ref18-project]
- [**GeoHAT**: Geometry-adaptive hybrid action transformer for mobile manipulation][sec4zhu2026geohat] · arXiv 2026
- [**InCoM**: Intent-driven perception and structured coordination for mobile manipulation][sec4liu2026incom] · CoRL 2026 · [Code][sec4liu2026incom-code] · [Project][sec4liu2026incom-project]
- [**Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation][sec4huang2026mobileumi] · arXiv 2026
- [**XRZero-G1**: Cross-embodiment whole-body loco-manipulation from robot-free data][wang2026xrzerog1] · Code 2026
- [**AC-DiT**: Adaptive coordination diffusion transformer for mobile manipulation][chen2025acdit] · NeurIPS 2025
- **WB-VIMA** · [BEHAVIOR Robot Suite: Streamlining real-world whole-body manipulation for everyday household activities][ch3ref13] · CoRL 2025 · [Code][ch3ref13-code] · [Project][ch3ref13-project]
- **Galaxea G0** · [Galaxea open-world dataset and G0 dual-system VLA model][jiang2025galaxeag0] · arXiv 2025 · [Project][jiang2025galaxeag0-project]
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**TidyBot++**: An open-source holonomic mobile manipulator for robot learning][ch3ref23] · CoRL 2025 · [Code][ch3ref23-code] · [Project][ch3ref23-project]
- **DuoCore-WB** · [Towards human-level intelligence via human-like whole-body manipulation][gao2025duocorewb] · arXiv 2025 · [Video][gao2025duocorewb-video]
- [**GAMMA**: Graspability-aware mobile manipulation policy learning based on online grasping pose fusion][zhang2024gamma] · ICRA 2024 · [Code][zhang2024gamma-code] · [Project][zhang2024gamma-project]
- **HarmonicMM** · [Harmonic mobile manipulation][yang2024harmonicmm] · IROS 2024
- [**SPIN**: Simultaneous perception, interaction and navigation][ch3ref17] · CVPR 2024
- [**Diffusion policy**: Visuomotor policy learning via action diffusion][sec4chi2023diffusionpolicy] · RSS 2023 · [Code][sec4chi2023diffusionpolicy-code] · [Project][sec4chi2023diffusionpolicy-project]
- **ACT** · [Learning fine-grained bimanual manipulation with low-cost hardware][sec4zhao2023act] · RSS 2023 · [Code][sec4zhao2023act-code] · [Project][sec4zhao2023act-project]
- [**RT-1**: Robotics transformer for real-world control at scale][sec4brohan2022rt1] · RSS 2023 · [Code][sec4brohan2022rt1-code] · [Project][sec4brohan2022rt1-project]
- [**ReLMoGen**: Integrating motion generation in reinforcement learning for mobile manipulation][xia2021relmogen] · ICRA 2021

**Vision–language–action models**

- [**Anchor 1**: Precise and stable humanoid control for whole-body manipulation][archon2026anchor1] · arXiv 2026 · [Project][archon2026anchor1-project]
- [**CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors][sec42han2026champ] · arXiv 2026
- [**DexRoam**: Learning mobile bimanual dexterous manipulation from egocentric whole-body human demonstrations][sec4zhou2026dexroam] · CoRL 2026 · [Code][sec4zhou2026dexroam-code] · [Project][sec4zhou2026dexroam-project]
- **Galaxea G0.5** · [G0.5: One autoregressive stream for robot reasoning and action][new25arxiv260811739] · arXiv 2026 · [Project][new25arxiv260811739-project]
- [GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model][nvidia2026gr00tn17g1] · Model 2026
- **PanoVLA** · [Learning panorama-aware VLA for mobile manipulation with whole-body teleoperation][sec4yang2026panovla] · arXiv 2026
- [**Memory before goal**: Role of pre-history memory for humanoid loco-manipulation][sec5chen2026humego] · arXiv 2026 · [Code][sec5chen2026humego-code] · [Benchmark][sec5chen2026humego-benchmark]
- [**MoPA**: Coordinated mobile manipulation via subsystem-specific perception alignment][chen2026mopa] · arXiv 2026 · [Project][chen2026mopa-project]
- [**MOST**: Memory of object states and task progress for long-horizon mobile manipulation][ch3ref19] · arXiv 2026 · [Project][ch3ref19-project] · [Dataset][ch3ref19-dataset]
- [**SERF**: Spatiotemporal environment and robot feature map for long-horizon mobile manipulation][serf] · CoRL 2026 · [Code][serf-code] · [Project][serf-project]
- [**SimVLA**: Zero-shot sim-to-real VLA learning for mobile manipulation][sec4baik2026simvla] · arXiv 2026 · [Project][sec4baik2026simvla-project]
- [**WholeBodyVLA**: Towards unified latent VLA for whole-body loco-manipulation control][jiang2026wholebodyvla] · ICLR 2026 · [Code][jiang2026wholebodyvla-code] · [Project][jiang2026wholebodyvla-project] · [Proceedings][jiang2026wholebodyvla-proceedings]
- [**Xiaomi-Robotics-1**: Scaling vision-language-action models with over 100K hours of real-world trajectories][sec4xiaomi2026robotics1] · arXiv 2026 · [Code][sec4xiaomi2026robotics1-code] · [Project][sec4xiaomi2026robotics1-project]
- [**Ψ0**: An open foundation model towards universal humanoid loco-manipulation][wei2026psi0] · RSS 2026 · [Code][wei2026psi0-code] · [Proceedings][wei2026psi0-proceedings]
- [**MoManipVLA**: Transferring vision-language-action models for general mobile manipulation][wu2025momanipvla] · CVPR 2025 · [Project][wu2025momanipvla-project]
- [**π0.5**: A vision-language-action model with open-world generalization][pi2025pi05] · CoRL 2025 · [Code][pi2025pi05-code] · [Project][pi2025pi05-project]
- [**π0**: A vision-language-action flow model for general robot control][black2025pi0] · RSS 2025 · [Code][black2025pi0-code] · [Project][black2025pi0-project]

**World–action models**

- [**ABot-M0.5**: Unified mobility-and-manipulation world action model][chen2026abotm05] · arXiv 2026 · [Code][chen2026abotm05-code] · [Project][chen2026abotm05-project]
- [**Being-M0.7**: A latent world-action model for humanoid robots][ch3v2ref190] · arXiv 2026
- [**BeyondEgo**: Learning to act beyond egocentric perception via humanoid ego-exo foresight][yang2026beyondego] · arXiv 2026
- [**DreamTrajectory**: Trajectory-guided action generation with world model alignment for mobile manipulation][ch3ref21] · arXiv 2026
- [**Genie Envisioner**: A unified world foundation platform for robotic manipulation][liao2026genieenvisioner] · ICLR 2026 · [Project][liao2026genieenvisioner-project]
- **GR00T 2 Turbo** · [GR00T 2: Scaling robot foundation models for generalization, dexterity, and adaptation][ch3v2ref171] · Project 2026
- [**HWM-0 technical report**: Scaling robot learning through unified world modeling][wang2026hwm0] · arXiv 2026 · [Project][wang2026hwm0-project]
- [**Kairos3.2**: Steerability-centric scaling of world-action pretraining for reliable embodied agents][you2026kairos32] · arXiv 2026 · [Project][you2026kairos32-project]
- [**MobileWAM**: Bridging world action models to mobile manipulation with chain-of-foresight][fan2026mobilewam] · arXiv 2026
- [**MotionWAM**: Towards foundation world action models for real-time humanoid loco-manipulation][encsyncmotionwam] · arXiv 2026
- [**UniWAM technical report**: Unified mobile manipulation via mixed-stream world-action modeling and manipulation anchor pose supervision][ch3v2ref191] · arXiv 2026
- [**WAM-Policy**: World action models with on-policy distillation for quadrupedal loco-manipulation][sec5long2026qlmbench] · arXiv 2026
- [**WB-WAM**: Heterogeneous body-hand pre-training for humanoid loco-manipulation][ch3v2ref169] · arXiv 2026 · [Project][ch3v2ref169-project]
- [**XPACE**: Joint world and action modeling from heterogeneous experience][wei2026xpace] · arXiv 2026
- [**ω-0**: A latent predictive world action model for concurrent humanoid loco-manipulation][sec4li2026omega0] · arXiv 2026 · [Project][sec4li2026omega0-project]

**Large language models**

- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]

[↑ Contents](#contents)

<a name="controlling"></a>

#### 3.1.3 Coordination in Controlling

**Action policies and motion generation**

- [**FWBC-VLA**: Force-aware whole-body compensation for contact-rich loco-manipulation][zhang2026fwbcvla] · arXiv 2026
- [**HoloMotion-2** technical report][liu2026holomotion2] · arXiv 2026 · [Project][liu2026holomotion2-project]

**Model-based whole-body control**

- [**HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control][sundaresan2026homer] · ICRA 2026 · [Code][sundaresan2026homer-code] · [Project][sundaresan2026homer-project]
- [**HoMMI**: Learning whole-body mobile manipulation from human demonstrations][xu2026hommi] · RSS 2026 · [Code][xu2026hommi-code] · [Project][xu2026hommi-project]
- [Whole-body model predictive control for mobile manipulation with task priority transition][ch3ref28] · ICRA 2025 · [Project][ch3ref28-project]
- **Articulated Interaction** · [Articulated object interaction in unknown scenes with whole-body mobile manipulation][ch3ref29] · IROS 2022
- [**ALMA**: Articulated locomotion and manipulation for a torque-controllable robot][bellicoso2019alma] · ICRA 2019
- **Rollin’ Justin WBC** · [Whole-body impedance control of wheeled mobile manipulators: Stability analysis and experiments on the humanoid robot Rollin' Justin][dietrich2016justin] · Autonomous Robots 2016
- [Manipulability of wheeled mobile manipulators: Application to motion generation][bayle2003manipulability] · IJRR 2003
- [**Elastic strips**: A framework for motion generation in human environments][brock2002elastic] · IJRR 2002
- [**Mobile manipulation**: The robotic assistant][khatib1999mobile] · Robotics and Autonomous Systems 1999
- **Seraji Unified Control** · [A unified approach to motion control of mobile manipulators][seraji1998unified] · IJRR 1998
- **Coord. Loco-Manip.** · [Coordinating locomotion and manipulation of a mobile manipulator][yamamoto1994coordinating] · IEEE TAC 1994

**Learned whole-body control**

- [**BeyondMimic**: From motion tracking to versatile humanoid control via guided diffusion][liao2026beyondmimic] · Science Robotics 2026
- [**Ctrl-F**: Force as an interface for humanoid loco-manipulation][zhao2026ctrlf] · arXiv 2026
- [**FALCON**: Learning force-adaptive humanoid loco-manipulation][zhang2025falcon] · L4DC 2026
- [**ForPC**: Force-aware whole-body control for precise humanoid cart pushing][zou2026forpc] · arXiv 2026
- [**HANDOFF**: Humanoid agentic task-space whole-body control via distilled complementary teachers][ch3v2ref184] · arXiv 2026
- [**Hi-WBC**: Whole-body control for humanoid intelligence][xhumanoid2026hiwbc] · Release 2026
- [**HiWET**: Hierarchical world-frame end-effector tracking for long-horizon humanoid loco-manipulation][cao2026hiwet] · RSS 2026
- [**HULK**: Learning whole-body forceful loco-manipulation for humanoids][ch3v2ref199] · arXiv 2026
- [**KINO**: A keyframe interface for VLM planning and whole-body control in humanoid loco-manipulation][ch3ref05] · arXiv 2026
- [**PILOT**: A perceptive integrated low-level controller for loco-manipulation over unstructured scenes][cui2026pilot] · IEEE TIE 2026
- [**SONIC**: Supersizing motion tracking for natural humanoid whole-body control][ch3v15source2] · Science Robotics 2026 · [Code][ch3v15source2-code] · [Project][ch3v15source2-project]
- [**SP-HLM**: Sparse-pose-driven motion generation and whole-body control for humanoid loco-manipulation][ch3v2ref170] · arXiv 2026
- [**Workhorse**: Learning robust whole-body humanoid loco-manipulation from human data][ch3v2ref178] · arXiv 2026
- [**ResMimic**: From general motion tracking to humanoid whole-body loco-manipulation via residual learning][ch3v2ref179] · arXiv 2025 · [Code][ch3v2ref179-code] · [Project][ch3v2ref179-project]
- [**RoboDuet**: Learning a cooperative policy for whole-body legged loco-manipulation][ch3ref31] · IEEE RA-L 2025 · [Code][ch3ref31-code] · [Project][ch3ref31-project]
- **Visual WBC** · [Visual whole-body control for legged loco-manipulation][liu2025visualwbc] · CoRL 2025
- **Curiosity-Driven RL** · [Curiosity-driven learning of joint locomotion and manipulation tasks][schwarke2023curiosity] · CoRL 2023
- **Deep WBC** · [Deep whole-body control: Learning a unified policy for manipulation and locomotion][fu2023deepwholebody] · CoRL 2023

**Model-based allocation with learned locomotion**

- [**ReCo**: Response-consistent locomotion with policy-aware MPC for legged manipulation][ch3ref34] · arXiv 2026
- [**Sumo**: Dynamic and generalizable whole-body loco-manipulation][zhang2026sumo] · arXiv 2026 · [Code][zhang2026sumo-code] · [Project][zhang2026sumo-project]
- **RL + Model Control** · [Combining learning-based locomotion policy with model-based manipulation for legged mobile manipulators][ma2022combining] · IEEE RA-L 2022

[↑ Contents](#contents)

<a name="s3-2"></a>

### 3.2 One Module Can Span Multiple Functional Layers

- [**AstraBrain**: Embodied foundation model][galbotAstraBrain] · Project n.d.

**Planning agents**

- [**Fast-RUA**: Post-training a real-time robot-use agent][guo2026fastrua] · arXiv 2026
- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]
- [**OpenRUA**: Robot-use agents are zero-shot visuomotor policies][chu2026openrua] · arXiv 2026
- [Training reasoning models in simulation to natively use real robots][tang2026pear] · arXiv 2026

**Learned policies**

- [**MEM**: Multi-scale embodied memory for vision language action models][torne2026mem] · arXiv 2026
- [**τ0-VLA**: A hierarchical robot foundation model with world-model-guided test-time computation][cai2026tau0vla] · arXiv 2026
- [**π0.5**: A vision-language-action model with open-world generalization][pi2025pi05] · CoRL 2025 · [Code][pi2025pi05-code] · [Project][pi2025pi05-project]

**Whole-body controllers**

- [**HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control][sundaresan2026homer] · ICRA 2026 · [Code][sundaresan2026homer-code] · [Project][sundaresan2026homer-project]
- [**PolyMorphWBC**: Whole-body control from end-effector trajectories for quadrupedal mobile manipulation across arm morphologies with extended reach][li2026polymorphwbc] · arXiv 2026
- [**SP-HLM**: Sparse-pose-driven motion generation and whole-body control for humanoid loco-manipulation][ch3v2ref170] · arXiv 2026
- [**SuperSONIC**: Scaling and unifying perceptive skills for humanoid loco-manipulation][sec5luo2026supersonic] · Technical report 2026 · [Project][sec5luo2026supersonic-project]
- [**Whole-body UMI**: Transferring UMI manipulation skills to humanoid whole-body manipulation via real-time motion generation][nai2026wholebodyumi] · arXiv 2026
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]

<a name="s3-3"></a>

### 3.3 Generalist Agents or Robotics Specialists?

- [**AgentHOI**: A promptable agentic framework for robust humanoid-object interaction][liu2026agenthoi] · arXiv 2026
- [**An unexpected robot policy**: Early evaluations of GPT-6 Astra on RoboDojo and beyond][zhang2026astra] · arXiv 2026
- [**ATLAS**: Agentic harness for whole-body intelligence from human video][ren2026atlas] · arXiv 2026
- [**FAR-1**: A robotics-native omni-model][far2026far1] · arXiv 2026 · [Project][far2026far1-project]
- [**Fast-RUA**: Post-training a real-time robot-use agent][guo2026fastrua] · arXiv 2026
- [**HITCH**: Teaching a vision-language model to operate a humanoid through a whole-body harness][ch3v2ref183] · arXiv 2026
- [In-context robot learning with VLM agents][cheng2026context] · arXiv 2026
- [Meet Skydive][openai2026skydive] · Project 2026
- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]
- [**Narcissus**: Any-video, any-robot real-to-sim for sim-to-real agent evolution][sec4cao2026narcissus] · arXiv 2026
- [**OpenRUA**: Robot-use agents are zero-shot visuomotor policies][chu2026openrua] · arXiv 2026
- [**Ora**: Real-time, long-context robot intelligence][xue2026ora] · Project 2026 · [Code][xue2026ora-code]
- [**PLAMI**: Efficient robot agents for long-horizon manipulation][pieri2026plami] · arXiv 2026
- [Profiling a frontier agent with EBench: From direct control to harness with policy][yao2026ebench] · arXiv 2026
- [Training reasoning models in simulation to natively use real robots][tang2026pear] · arXiv 2026
- [**π1**: Action-native pre-training for long-horizon reasoning and dexterous control][pi2026pi1] · Technical report 2026

[↑ Contents](#contents)

---

<a name="s4"></a>

## 4. Data Acquisition and Processing

<a name="s4-1"></a>

### 4.1 Data Sources

The four catalogs cover the 148 dataset entries in Appendix A. A paper and its dataset release may have separate citations. Some datasets require approval for access.

[Robot teleoperation](#datasets-1) · [Sensorized demonstrations](#datasets-2) · [Human videos](#datasets-3) · [Simulation](#datasets-4)

**Overview**

- [**Any2Act**: Scaling in-context robot learning from heterogeneous demonstrations][ren2026any2act] · arXiv 2026
- [Data pyramid for embodied manipulation: A survey][sec41ye2026pyramid] · arXiv 2026

<a name="s4-1-1"></a>

#### 4.1.1 Robot Teleoperation

**Papers and methods**

- [**Holosoma-Tracker**: Open, reproducible, and deployable humanoid whole-body tracking][sec4cao2026holosoma] · arXiv 2026
- [**Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations][sec4liu2026pixelumi] · arXiv 2026
- [**Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation][ch3ref04] · arXiv 2026
- [Real-time whole-body teleoperation of a humanoid robot using IMU-based motion capture with Sim2Sim and Sim2Real validation][sec41arxiv260512347] · arXiv 2026
- [**SoloXR**: Streamlined XR teleoperation for humanoid data collection][sec41arxiv261221978] · arXiv 2026
- [**HOMIE**: Humanoid loco-manipulation with isomorphic exoskeleton cockpit][ch3v15source1] · RSS 2025
- [**HumanPlus**: Humanoid shadowing and imitation from humans][fu2025humanplus] · CoRL 2025
- [**OmniH2O**: Universal and dexterous human-to-humanoid whole-body teleoperation and learning][sec41he2025omnih2o] · CoRL 2025
- [Whole-body teleoperation for mobile manipulation at zero added cost][new25arxiv240915095] · IEEE RA-L 2025
- [**AutoRT**: Embodied foundation models for large scale orchestration of robotic agents][ahn2024autort] · arXiv 2024 · [Project][ahn2024autort-project]
- [**Open X-Embodiment**: Robotic learning datasets and RT-X models][sec4openx2024] · ICRA 2024 · [Code][sec4openx2024-code] · [Project][sec4openx2024-project]
- [**TeleMoMa**: A modular and versatile teleoperation system for mobile manipulation][new25arxiv240307869] · arXiv 2024
- [**Mobile ALOHA**: Demonstration data collection code][sec45mobilealohacode] · Code 2023
- [Gamepad][sec41palgamepad] · Documentation n.d.

<a name="datasets-1"></a>

**Datasets · Appendix A.1**

- **AgiBot World RL** · [AGIBOT releases AGIBOT WORLD 2026 theme 3 for real-world robot reinforcement learning][agibot2026theme3] · Release 2026 · [Dataset][agibot2026theme3-dataset]
- **AgiBot World RL** · [AGIBOT WORLD 2026 Theme 3: Reinforcement learning][agibotRlSchema26] · Documentation 2026
- [**AIRoA MoMa 5K**][tblairoamoma5k2026] · Dataset 2026
- [**HIW-500**: Humanoids In-the-Wild Dataset for Robot Learning][tblhiw5002026] · Dataset 2026 · [Dataset][tblhiw5002026-dataset]
- **PanoVLA** · [Learning panorama-aware VLA for mobile manipulation with whole-body teleoperation][sec4yang2026panovla] · arXiv 2026
- [**ManipArena**][tblmaniparena2026] · Dataset 2026 · [Project][tblmaniparena2026-project]
- [**ManipArena**: A controlled benchmark for diagnosing generalization in real-robot manipulation][sec5sun2026maniparena] · arXiv 2026 · [Code][sec5sun2026maniparena-code] · [Project][sec5sun2026maniparena-project] · [Dataset][sec5sun2026maniparena-dataset]
- [**MM-30**][tblmm302026] · Dataset 2026
- [OpenHLM-data][tblopenhlm2026] · Dataset 2026 · [Project][tblopenhlm2026-project]
- **RoboChallenge WBC** · [RoboChallenge ICRA whole body control dataset][tblrobochallenge2026] · Dataset 2026
- [**RoboMatch**: A unified mobile-manipulation teleoperation platform with auto-matching network architecture for long-horizon tasks][liu2026robomatch] · ICRA 2026 · [Project][liu2026robomatch-project]
- **PrimeBot (robot)** · [Scaling bimanual household manipulation from 1,500 hours of demonstrations to on-policy corrections][tblprimebot2026] · arXiv 2026 · [Dataset][tblprimebot2026-dataset]
- **UnifoLM WBT v3** · [Unitree open-source: UnifoLM-WBT-Dataset V3.0, 300+ hours of whole-body manipulation data][tblunifolmwbt2026] · Release 2026 · [Dataset][tblunifolmwbt2026-dataset]
- **WB-Datasets (III)** · [WB-Datasets: PICO and real-robot teleoperation data][tblwbdatasets2026] · Dataset 2026 · [Dataset][tblwbdatasets2026-dataset]
- **WB-Datasets (III)** · [WB-WAM: Heterogeneous body-hand pre-training for humanoid loco-manipulation][ch3v2ref169] · arXiv 2026 · [Project][ch3v2ref169-project]
- **ω-HOME** · [ω-0: A latent predictive world action model for concurrent humanoid loco-manipulation][sec4li2026omega0] · arXiv 2026 · [Project][sec4li2026omega0-project]
- [**AgiBot World Beta**][tblagibotworldbeta2025] · Dataset 2025 · [Code][tblagibotworldbeta2025-code]
- [**BEHAVIOR Robot Suite**: Streamlining real-world whole-body manipulation for everyday household activities][ch3ref13] · CoRL 2025 · [Code][ch3ref13-code] · [Project][ch3ref13-project]
- [**Galaxea Open-World** Dataset][tblgalaxeaopenworld2025] · Dataset 2025
- [**Humanoid Everyday**][tblhumanoideveryday2025] · Dataset 2025 · [Project][tblhumanoideveryday2025-project]
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**RoboMIND 2.0**: A multimodal, bimanual mobile manipulation dataset for generalizable embodied intelligence][new25arxiv251224653] · arXiv 2025 · [Project][new25arxiv251224653-project] · [Dataset][new25arxiv251224653-dataset]
- [**TWIST2**][tbltwist22025] · Dataset 2025
- [**BRMData**][tblbrmdata2024] · Dataset 2024
- **BRMData** · [Empowering embodied manipulation: A bimanual-mobile robot manipulation dataset for household tasks][brmOriginal24] · arXiv 2024 · [Dataset][brmOriginal24-dataset]
- [**RT-1**: Robotics transformer for real-world control at scale][sec4brohan2022rt1] · RSS 2023 · [Code][sec4brohan2022rt1-code] · [Project][sec4brohan2022rt1-project]

[↑ Contents](#contents)

<a name="s4-1-2"></a>

#### 4.1.2 Sensorized Human Demonstrations

**Papers and methods**

- [**ActiveUMI**: Robotic manipulation with active perception from robot-free human demonstrations][sec4zeng2025activeumi] · ICRA 2026
- [**AIRoA-0**: Long-horizon, precise, cross-embodiment manipulation from handheld data][airoa0_2026] · arXiv 2026
- [**DexRoam**: Learning mobile bimanual dexterous manipulation from egocentric whole-body human demonstrations][sec4zhou2026dexroam] · CoRL 2026 · [Code][sec4zhou2026dexroam-code] · [Project][sec4zhou2026dexroam-project]
- [**EgoMI**: Learning active vision and whole-body manipulation from egocentric human demonstrations][sec4yu2026egomi] · ICRA 2026
- [**EMBODY**: From egocentric human demonstrations to whole-body humanoid loco-manipulation][sec41arxiv261210702] · arXiv 2026
- [**HALOMI**: Learning humanoid loco-manipulation with active perception from human demonstrations][sec41zhao2026halomi] · arXiv 2026
- [**HoMMI**: Learning whole-body mobile manipulation from human demonstrations][xu2026hommi] · RSS 2026 · [Code][xu2026hommi-code] · [Project][xu2026hommi-project]
- [**Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation][sec4huang2026mobileumi] · arXiv 2026
- [**OM-1**: Frontier robot intelligence, learned firsthand from humans][rewardai2026om1] · Release 2026
- [**PanTact**: Teaching whole-body dexterity with a wearable contact interface][new25arxiv261012558] · arXiv 2026
- [**Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations][sec4liu2026pixelumi] · arXiv 2026
- [**RDT2**: Exploring the scaling limit of UMI data towards zero-shot cross-embodiment generalization][sec4liu2026rdt2] · ICML 2026
- [**SceneBot**: Contact-prompted general humanoid whole body tracking with scene-interaction][chen2026scenebot] · arXiv 2026
- [**SuperSuit**: An isomorphic bimodal interface for scalable mobile manipulation][sec4chen2026supersuit] · arXiv 2026
- [**TouchScale**: 500 hours of human vision and touch for visual-tactile learning][new25arxiv261010288] · arXiv 2026
- [**WT-UMI**: Tactile-based whole-body manipulation via force-supervised contact-aware planning][sec4jang2026wtumi] · CoRL 2026 · [Project][sec4jang2026wtumi-project]
- [A generic non-invasive neuromotor interface for human-computer interaction][sec41kaifosh2025neuromotor] · Nature 2025
- [**ForceMimic**: Force-centric imitation learning with force-motion capture system for contact-rich manipulation][new25arxiv241007554] · ICRA 2025
- [Quasi-static and dynamic measurement capabilities provided by an electromagnetic field-based sensory glove][sec41saggio2025glove] · Biosensors 2025
- [**emg2pose**: A large and diverse benchmark for surface electromyographic hand pose estimation][sec41salter2024emg2pose] · NeurIPS 2024
- [**Nymeria**: A massive collection of multimodal egocentric daily motion in the wild][new25arxiv240609905] · ECCV 2024

<a name="datasets-2"></a>

**Datasets · Appendix A.2**

- **GenRobot RealOmin** · [10Kh-RealOmin-OpenData][tblgenrobotrealomin2026] · Dataset 2026
- **Awaken-Human (full)** · [Awaken-HI: Scaling humanoid intelligence with whole-body human experience][sec4engineai2026awakenhi] · arXiv 2026 · [Project][sec4engineai2026awakenhi-project]
- [**BONES-SEED**: Skeletal Everyday Embodiment Dataset][tblbonesseed2026] · Dataset 2026
- **Crobotia iUMI** · [Crobotia Household Bimanual Manipulation Challenge Dataset (iUMI)][tblcrobotiaiumi2026] · Dataset 2026
- [**EgoDex**: Learning dexterous manipulation from large-scale egocentric video][sec4hoque2025egodex] · ICLR 2026 · [Code][sec4hoque2025egodex-code]
- [**EgoEMG**: A multimodal egocentric dataset with bilateral EMG and vision for hand pose estimation][tblegoemg2026] · arXiv 2026 · [Dataset][tblegoemg2026-dataset]
- [**EgoExplorer**: A vision-motion-touch observatory for human loco-manipulation in situ][tblegoexplorer2026] · arXiv 2026 · [Code][tblegoexplorer2026-code] · [Dataset][tblegoexplorer2026-dataset]
- [**EgoHTR**: Egocentric 4D demonstrations of human terrain traversal][new25arxiv260713472] · arXiv 2026 · [Dataset][new25arxiv260713472-dataset]
- [**FastUMI-100K** (LeRobot)][tblfastumi100k2025] · Dataset 2026
- [**FreeTacMan**: Robot-free visuo-tactile data collection system for contact-rich manipulation][new25arxiv250601941] · ICRA 2026 · [Project][new25arxiv250601941-project]
- [**HandUMI**: A modular hand-worn parallel-jaw interface for robot-free bimanual data capture][tblhandumi2026] · arXiv 2026 · [Project][tblhandumi2026-project]
- **HiFi-UMI (full)** · [HiFi-UMI: Learning deployable manipulation policies from high-fidelity UMI data alone][new25arxiv260725895] · arXiv 2026 · [Project][new25arxiv260725895-project]
- [**HiPHI**][tblhiphi2026] · Dataset 2026
- [**HumanCOIN**: A 12,500-hour dataset for human intent in egocentric manipulation][tblhumancoin2026] · arXiv 2026 · [Dataset][tblhumancoin2026-dataset]
- [**HuMI**: Humanoid whole-body manipulation from humanoid-free demonstrations][sec4nai2026humi] · arXiv 2026 · [Project][sec4nai2026humi-project]
- **UMI-FT** · [In-the-wild compliant manipulation with UMI-FT][appAChoiUMIFT2026] · ICRA 2026 · [Project][appAChoiUMIFT2026-project]
- [**NymeriaPlus**: Enriching Nymeria dataset with additional annotations and data][tblnymeriaplus2026] · arXiv 2026 · [Code][tblnymeriaplus2026-code] · [Dataset][tblnymeriaplus2026-dataset]
- [**PULSE**][tblpulse2026] · Dataset 2026 · [Project][tblpulse2026-project]
- [**RoboMoCap**: A large-scale whole-body motion capture dataset with egocentric vision for robot learning][new25arxiv261110994] · arXiv 2026 · [Dataset][new25arxiv261110994-dataset]
- [**SenseXperience UMI** Human Demonstration Dataset][tblsensexperienceumi2026] · Dataset 2026
- [**TacVerse**: A large-scale bimanual visuo-tactile manipulation dataset][tbltacverse2026] · Dataset 2026
- **UMI Firm/Gentle** · [UMI firm and gentle pick-and-place][appAUMIFirm2026] · Dataset 2026
- [**UMI-Live**][tblumilive2026] · Dataset 2026
- [ViTaMIn_OXT][tblvitamin2025] · Dataset 2026
- **CORE4D-Real** · [CORE4D: A 4D human-object-human interaction dataset for collaborative object REarrangement][tblcore4d2025] · CVPR 2025 · [Dataset][tblcore4d2025-dataset]
- [**Data scaling laws** in imitation learning for robotic manipulation][appALinScaling2025] · ICLR 2025 · [Project][appALinScaling2025-project]
- [**DexUMI**][tbldexumi2025] · Dataset 2025 · [Project][tbldexumi2025-project] · [Data access][tbldexumi2025-dataset]
- [**DexWild**: Dexterous human interactions for in-the-wild robot policies][new25arxiv250507813] · RSS 2025 · [Project][new25arxiv250507813-project]
- [**HOT3D**: Hand and object tracking in 3D from egocentric multi-view videos][new25arxiv241119167] · CVPR 2025 · [Dataset][new25arxiv241119167-dataset]
- [**HUMOTO**][tblhumoto2025] · Dataset 2025 · [Project][tblhumoto2025-project]
- [**ParaHome**: Parameterizing everyday home activities towards 3D generative modeling of human-object interactions][sec4kim2025parahome] · CVPR 2025 · [Dataset][sec4kim2025parahome-dataset]
- [**Touch in the Wild**][tbltouchinthewild2025] · Dataset 2025 · [Project][tbltouchinthewild2025-project]
- [**DexCap**: Scalable and portable mocap data collection system for dexterous manipulation][appAWangDexCap2024] · RSS 2024 · [Code][appAWangDexCap2024-code] · [Project][appAWangDexCap2024-project] · [Dataset][appAWangDexCap2024-dataset]
- [FastUMI-Data][tblfastumi2024] · Dataset 2024
- [**HIMO**][tblhimo2024] · Dataset 2024
- [**ManiWAV**][tblmaniwav2024] · Dataset 2024
- **OakInk 2** · [OakInk2: A dataset of bimanual hands-object manipulation in complex task completion][sec4oakink22024] · CVPR 2024 · [Dataset][sec4oakink22024-dataset]
- [**TACO**][tbltaco2024] · Dataset 2024 · [Data access][tbltaco2024-dataset]
- [**TRUMANS**][tbltrumans2024] · Dataset 2024
- **UMI** · [Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots][sec4chi2024umi] · RSS 2024 · [Code][sec4chi2024umi-code] · [Project][sec4chi2024umi-project]
- [**ARCTIC**: A dataset for dexterous bimanual hand-object manipulation][sec4fan2023arctic] · CVPR 2023 · [Dataset][sec4fan2023arctic-dataset]
- [**CHAIRS**: Towards full-body articulated human-object interaction][appAJiangChairs2023] · ICCV 2023 · [Code][appAJiangChairs2023-code]
- [**HoloAssist**: An egocentric human interaction dataset for interactive AI assistants in the real world][tblholoassist2023] · ICCV 2023 · [Dataset][tblholoassist2023-dataset]
- [**OMOMO**][tblomomo2023] · Dataset 2023
- **OakInk-Image** · [OakInk][tbloakink2022] · Dataset 2022 · [Data access][tbloakink2022-dataset]
- [**GRAB**: A dataset of whole-body human grasping of objects][tblgrab2020] · ECCV 2020 · [Code][tblgrab2020-code] · [Project][tblgrab2020-project]
- **FPHA** · [First-Person Hand Action Benchmark (FPHA)][tblfpha2018] · Dataset 2018

[↑ Contents](#contents)

<a name="s4-1-3"></a>

#### 4.1.3 Human Videos

**Papers and methods**

- [**Ego2Robot**: Generating object-centric robot demonstrations from egocentric videos with Astra][sec41arxiv261228251] · arXiv 2026
- [**EgoCraft**: A recipe for turning human experience into robot skills][huang2026egocraft] · arXiv 2026 · [Code][huang2026egocraft-code] · [Project][huang2026egocraft-project]
- [**EMBODY**: From egocentric human demonstrations to whole-body humanoid loco-manipulation][sec41arxiv261210702] · arXiv 2026
- [**Human, Meta-Human, Humanoid**: One small step toward scaling whole-body dexterous humanoid data from third-person videos][sec41arxiv261223185] · arXiv 2026
- [**Introducing S1**: In-context learning for robotics][skild2026s1] · Release 2026
- [**Masquerade**: Learning from in-the-wild human videos using data-editing][new25arxiv250809976] · ICRA 2026 · [Project][new25arxiv250809976-project]
- [**Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations][sec4liu2026pixelumi] · arXiv 2026
- [Robot learning from human videos: A survey][sec41ma2026humanvideos] · arXiv 2026
- [**Ag2x2**: Robust agent-agnostic visual representations for zero-shot bimanual manipulation][new25arxiv250719817] · IROS 2025
- [Latent action pretraining from videos][sec4ye2025lapa] · ICLR 2025
- **VideoMimic** · [Visual imitation enables contextual humanoid control][allshire2025videomimic] · CoRL 2025
- [Any-point trajectory modeling for policy learning][new25arxiv240100025] · RSS 2024
- [**Ego-Exo4D**: Understanding skilled human activity from first- and third-person perspectives][sec4grauman2024egoexo4d] · CVPR 2024
- [**Track2Act**: Predicting point tracks from internet videos enables generalizable robot manipulation][new25arxiv240501527] · ECCV 2024
- [**VLMimic**: Vision language models are visual imitation learner for fine-grained actions][new25arxiv241020927] · NeurIPS 2024
- [**R3M**: A universal visual representation for robot manipulation][new25arxiv220312601] · CoRL 2023
- [**VideoDex**: Learning dexterity from internet videos][new25arxiv221204498] · CoRL 2023
- [**VIP**: Towards universal visual reward and representation via value-implicit pre-training][new25arxiv221000030] · ICLR 2023 · [Project][new25arxiv221000030-project]
- [**XSkill**: Cross embodiment skill discovery][new25arxiv230709955] · CoRL 2023
- [**H2O**: Two hands manipulating objects for first person interaction recognition][new25arxiv210411181] · ICCV 2021

<a name="datasets-3"></a>

**Datasets · Appendix A.3**

- [**EgoLive**][tblegolive2026] · Dataset 2026
- [**EgoSuite-Open100K**][tblegosuiteopen100k2026] · Dataset 2026 · [Project][tblegosuiteopen100k2026-project]
- [**EgoSurgHands**][tblegosurghands2026] · Dataset 2026
- [**EgoVerse**][tblegoverse2026] · Dataset 2026
- [**Gen-HumanEgo**][tblgenhumanego2026] · Dataset 2026
- [**Gen-HumanWholeBody**][tblgenhumanwholebody2026] · Dataset 2026
- [**HubEgo-100K**][tblhubego100k2026] · Dataset 2026
- [**HumanNet Ego**][tblhumannetego2026] · Dataset 2026
- [**Open-AoE**: An open egocentric manipulation dataset and toolchain for embodied learning][new25arxiv260714183] · arXiv 2026 · [Code][new25arxiv260714183-code]
- **Human-1M-100K** · [PhysicalAI-Human-1M-100K][tblhuman1m100k2026] · Dataset 2026
- [**RekaDaily-10k** (processed)][tblrekadaily10k2026] · Dataset 2026
- [**RoboCap-10k**][tblrobocap10k2026] · Dataset 2026 · [Project][tblrobocap10k2026-project]
- [ZEGO-Core][tblzegocore2026] · Dataset 2026
- [**Egocentric-100k**][tblegocentric100k2025] · Dataset 2025
- [**HD-EPIC**][tblhdepic2025] · Dataset 2025
- [**HO-Cap**][tblhocap2025] · Dataset 2025 · [Data access][tblhocap2025-dataset]
- [**TASTE-Rob**][tbltasterob2025] · Dataset 2025
- [**CaptainCook4D**][tblcaptaincook4d2024] · Dataset 2024
- **Ego-Exo4D v2** · [Ego-Exo4D change log: V2 release][egoexo4dv2release] · Documentation 2024 · [Dataset][egoexo4dv2release-dataset]
- [**ENIGMA-51**][tblenigma512024] · Dataset 2024
- [**IndustReal**: A dataset for procedure step recognition handling execution errors in egocentric videos in an industrial-like setting][tblindustreal2024] · WACV 2024 · [Dataset][tblindustreal2024-dataset]
- [**ATTACH dataset**: Annotated two-handed assembly actions for human action understanding][tblattach2023] · ICRA 2023 · [Dataset][tblattach2023-dataset]
- [**HODome**][tblhodome2023] · Dataset 2023
- [**MECCANO**: A multimodal egocentric dataset for humans behavior understanding in the industrial-like domain][tblmeccanoMultimodal2023] · CVIU 2023 · [Dataset][tblmeccanoMultimodal2023-dataset]
- [**Assembly101**: A large-scale multi-view video dataset for understanding procedural activities][sec4sener2022assembly101] · CVPR 2022 · [Dataset][sec4sener2022assembly101-dataset]
- [**BEHAVE**][tblbehave2022] · Dataset 2022
- **Ego4D v1** · [Ego4D: Around the world in 3,000 hours of egocentric video][sec4grauman2022ego4d] · CVPR 2022 · [Dataset][sec4grauman2022ego4d-dataset]
- [**HOI4D**: A 4D egocentric dataset for category-level human-object interaction][sec4liu2022hoi4d] · CVPR 2022 · [Dataset][sec4liu2022hoi4d-dataset]
- [**InterCap**][tblintercap2022] · Dataset 2022
- **EPIC-KITCHENS-100** · [Rescaling egocentric vision: Collection, pipeline and challenges for EPIC-KITCHENS-100][sec4damen2018epickitchens] · IJCV 2022 · [Dataset][sec4damen2018epickitchens-dataset]
- [**DexYCB**][tbldexycb2021] · Dataset 2021
- **IKEA ASM** · [IKEA Assembly Dataset (IKEA ASM)][tblikeaasm2021] · Dataset 2021
- [**HO-3D v2**][tblho3dv22020] · Dataset 2020
- [**HowTo100M**][tblhowto100m2019] · Dataset 2019

[↑ Contents](#contents)

<a name="s4-1-4"></a>

#### 4.1.4 Simulation

**Papers and methods**

- [**AGILE**: A comprehensive workflow for humanoid loco-manipulation learning][sec4zhao2026agile] · arXiv 2026
- [**AHa-3D**: 3D-based feedback and refinement loop for agentic Real2Sim][sec41xu2026aha3d] · arXiv 2026
- [**DiffGR00T**: Execution-aware differentiable training for humanoid whole-body vision-language-action models][wu2026diffgr00t] · arXiv 2026
- [**Ego2Robot**: Generating object-centric robot demonstrations from egocentric videos with Astra][sec41arxiv261228251] · arXiv 2026
- [**EmbodiedGen V2**: An agentic, simulation-ready 3D world engine for embodied AI][sec4wang2026embodiedgenv2] · arXiv 2026
- [**Emelia**: An exploration–mastery–distillation loop for generalizable humanoid locomanipulation][xu2026emelia] · arXiv 2026
- **Humanoid-GPT** · [Humanoid generative pre-training for zero-shot motion tracking][ch3v2ref200] · CVPR 2026
- [**Into the Omniverse**: How developers turn ideas into simulations with frontier AI agents][sec41nvidia2026agentsim] · Article 2026
- [**ManiLadder**: Benchmarking robot manipulation through a categorized and multi-difficulty level task ladder][mmGaoLadder] · arXiv 2026
- [**Mobile manipulation**: OpenCabinetDrawer][mmFetchDrawer] · Documentation 2026
- [**Narcissus**: Any-video, any-robot real-to-sim for sim-to-real agent evolution][sec4cao2026narcissus] · arXiv 2026
- [Opening the sim-to-real door for humanoid pixel-to-action policy transfer][mmXueDoor] · CVPR 2026
- [**OSCAR**: Omni-embodiment action-conditioned world model for robotics][sec41arxiv260604463] · arXiv 2026
- [**Real2Gym**: Building gyms from videos, bringing skills to robots][sec41ren2026real2gym] · arXiv 2026
- [**Real2Worlds2Real**: Scaling self-improving agentic Real2Sim2Real for robot manipulation][gu2026r2w] · arXiv 2026
- [Replaying and converting trajectories][mmReplayDocs] · Documentation 2026
- [**RigidEntity**: Contact forces and friction][mmGenesisContact] · Documentation 2026
- [**RISC-3D**: Reconstructing interactive 3D scenes from real-world captures][sec41chen2026risc3d] · arXiv 2026
- [**RoboSimStudio**: An interactive toolkit for human and agent rapid Real2Sim of robot manipulation tasks][sec41arxiv261018835] · arXiv 2026
- [**SAGE**: Scalable agentic 3D scene generation for embodied AI][sec41xia2026sage] · CVPR 2026
- [**SoMA**: A real-to-sim neural simulator for robotic soft-body manipulation][sec41huang2026soma] · ICML 2026
- [**SteadyTray**: Learning object balancing tasks in humanoid tray transport via residual reinforcement learning][sec41huang2026steadytray] · arXiv 2026
- [**Super Visual Mimic**: Learning perceptive humanoid control in hours][liu2026supervisualmimic] · arXiv 2026
- [**SuperMimic**: Scaling humanoid whole-body control with one differentiable world model][ch3v2ref174] · CoRL 2026 · [Project][ch3v2ref174-project]
- [**VIRAL**: Visual sim-to-real at scale for humanoid loco-manipulation][mmHeViral] · CVPR 2026
- [**∇Mimic**: Ultra-efficient humanoid control with differentiable simulation][lu2026nablamimic] · arXiv 2026
- [**ASAP**: Aligning simulation and real-world physics for learning agile humanoid whole-body skills][mmHeASAP] · RSS 2025
- [Demonstrating GPU parallelized robot simulation and rendering for generalizable embodied AI with ManiSkill3][mmTaoMS3] · RSS 2025
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]
- [Whole-body teleoperation for mobile manipulation at zero added cost][new25arxiv240915095] · IEEE RA-L 2025
- [**Habitat 2.0**: Training home assistants to rearrange their habitat][sec6szot2021habitat2] · NeurIPS 2021 · [Code][sec6szot2021habitat2-code] · [Benchmark][sec6szot2021habitat2-benchmark]
- [NVIDIA Isaac Sim][nvidiaIsaacSimWeb] · Project n.d.

<a name="datasets-4"></a>

**Datasets · Appendix A.4**

- **BEHAVIOR 2026** · [2026 BEHAVIOR Challenge][tblsimbehavior2026] · Benchmark 2026
- [AutoMoMa-500k trajectory tensors][AutoMoMaData26] · Dataset 2026
- [**BiGym 2.0**: Benchmarking learned and agent-developed policies for humanoid household manipulation][sec5zhang2026bigym2] · arXiv 2026 · [Code][sec5zhang2026bigym2-code] · [Project][sec5zhang2026bigym2-project]
- [**EBench**: Elemental diagnosis of generalist mobile manipulation policies][sec5gao2026ebench] · arXiv 2026 · [Code][sec5gao2026ebench-code] · [Project][sec5gao2026ebench-project] · [Benchmark][sec5gao2026ebench-benchmark]
- **FetchMan (multi-object and bowl)** · [FetchMan: Learning visual humanoid loco-manipulation policies from simulated experiences][ch3v2ref192] · arXiv 2026 · [Project][ch3v2ref192-project]
- [**G1 Factory** Benchmark][tblsimg1factory2026] · Benchmark 2026
- [**Genie Sim 3.0**: A high-fidelity comprehensive simulation platform for humanoid robot][sec6yin2026geniesim] · arXiv 2026 · [Code][sec6yin2026geniesim-code] · [Project][sec6yin2026geniesim-project]
- **NVIDIA GRAIL** · [GRAIL: Generating humanoid loco-manipulation from world models][tblsim260605160] · arXiv 2026 · [Project][tblsim260605160-project]
- **PAMM** · [How should robots ACT? evaluating preference-aligned mobile manipulation][sec5song2026pamm] · arXiv 2026 · [Project][sec5song2026pamm-project] · [Dataset][sec5song2026pamm-dataset]
- [**HUMANO**: A large-scale benchmark for generalist humanoid loco-manipulation][sec5fu2026humano] · arXiv 2026 · [Code][sec5fu2026humano-code] · [Project][sec5fu2026humano-project]
- [**Humanoid World** collected data][HumWorldData26] · Dataset 2026
- [**Humanoid world**: A comprehensive benchmark for humanoid loco-manipulation from simulation to the real world][sec5zuo2026humanoidworld] · arXiv 2026 · [Project][sec5zuo2026humanoidworld-project] · [Dataset][sec5zuo2026humanoidworld-dataset]
- [**HumanoidArena**: Benchmarking egocentric hierarchical whole-body learning][sec5wang2026humanoidarena] · arXiv 2026 · [Project][sec5wang2026humanoidarena-project]
- [**HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks][sec5guo2026humanoiddojo] · arXiv 2026 · [Code][sec5guo2026humanoiddojo-code] · [Project][sec5guo2026humanoiddojo-project]
- [**HumanoidMimicGen**: Data generation for loco-manipulation via whole-body planning][tblsim260527724] · arXiv 2026 · [Project][tblsim260527724-project]
- [**HuScale**: Scalable task-level data generation for humanoid loco-manipulation with KeypointVLA][tblsim261136260] · arXiv 2026 · [Project][tblsim261136260-project]
- [**LEGS**: Fine-tuning teleop-free VLAs for humanoid loco-manipulation in an embodied Gaussian splatting world][tblsim260601458] · arXiv 2026 · [Project][tblsim260601458-project]
- [**LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation][sec5zhu2026locoman] · arXiv 2026 · [Code][sec5zhu2026locoman-code] · [Project][sec5zhu2026locoman-project]
- [**LocoManiLab**: A unified testbed for data, policies, controllers, and deployment in humanoid loco-manipulation][sec5wang2026locomanilab] · arXiv 2026 · [Code][sec5wang2026locomanilab-code] · [Project][sec5wang2026locomanilab-project]
- [**MIKASA-Robo-MMM**: Evaluating memory in mobile manipulation][sec5volovikov2026mikasarobommm] · arXiv 2026 · [Code][sec5volovikov2026mikasarobommm-code] · [Project][sec5volovikov2026mikasarobommm-project]
- **MobileManiDataset** · [MobileManiBench: Simplifying model verification for mobile manipulation][sec5wang2026mobilemanibench] · ECCV 2026 · [Code][sec5wang2026mobilemanibench-code] · [Project][sec5wang2026mobilemanibench-project]
- **MolmoBot-Data** · [MolmoB0T: Large-scale simulation enables zero-shot manipulation][new25arxiv260316861] · arXiv 2026 · [Project][new25arxiv260316861-project]
- [**MoMaGen**: Generating demonstrations under soft and hard constraints for multi-step bimanual mobile manipulation][new25arxiv251018316] · ICLR 2026 · [Project][new25arxiv251018316-project]
- **RoboCasa-Long** · [MOST: Memory of object states and task progress for long-horizon mobile manipulation][ch3ref19] · arXiv 2026 · [Project][ch3ref19-project] · [Dataset][ch3ref19-dataset]
- [**OASIS**: From simulation data collection to real-world humanoid loco-manipulation][tblsim260608548] · arXiv 2026 · [Project][tblsim260608548-project]
- [**PAMM** Franka simulation dataset][PAMMData26] · Dataset 2026
- [**RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation][sec5chen2026robocasamem] · arXiv 2026 · [Code][sec5chen2026robocasamem-code] · [Project][sec5chen2026robocasamem-project]
- [**RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots][sec5nasiriany2026robocasa365] · ICLR 2026 · [Code][sec5nasiriany2026robocasa365-code] · [Project][sec5nasiriany2026robocasa365-project]
- **RoboCasa-Long** · [RoboCasaLong data and episode annotations][RCLongData26] · Dataset 2026
- [**RoboHome**: Whole-home simulation scene and data generation for embodied long-horizon loco-manipulation][tblsim261137700] · arXiv 2026 · [Project][tblsim261137700-project]
- **AutoMoMa** · [Scalable trajectory generation for whole-body mobile manipulation][tblsim260412565] · CVPR 2026 · [Project][tblsim260412565-project] · [Dataset][tblsim260412565-dataset]
- **SIMPLE (rendered)** · [SIMPLE: Simulation-based policy learning and evaluation for humanoid loco-manipulation][sec5wei2026simple] · arXiv 2026 · [Code][sec5wei2026simple-code] · [Project][sec5wei2026simple-project]
- **SimAction / SimDeploy** · [SimVLA: Zero-shot sim-to-real VLA learning for mobile manipulation][sec4baik2026simvla] · arXiv 2026 · [Project][sec4baik2026simvla-project]
- [**SuperSONIC**: Scaling and unifying perceptive skills for humanoid loco-manipulation][sec5luo2026supersonic] · Technical report 2026 · [Project][sec5luo2026supersonic-project]
- [**WANDA** generated training datasets][WANDAData26] · Dataset 2026
- **WANDA** · [Worlds in one demo: A synthetic data engine for learning open-world mobile manipulation][guo2026wanda] · CoRL 2026 · [Project][guo2026wanda-project] · [Dataset][guo2026wanda-dataset]
- [**Zero-HLM**: Generalizable humanoid loco-manipulation without real robot data][sec5yang2026zerohlm] · arXiv 2026 · [Project][sec5yang2026zerohlm-project]
- [**BiGym**: A demo-driven mobile bi-manual manipulation benchmark][new25arxiv240707788] · CoRL 2025 · [Project][new25arxiv240707788-project]
- [**DexMimicGen**: Automated data generation for bimanual dexterous manipulation via imitation learning][tblsim241024185] · ICRA 2025 · [Project][tblsim241024185-project]
- **Isaac Lab Arena** · [G1 loco-manipulation task][tblsimisaaclabarena2025] · Dataset 2025
- [**MobileH2R**: Learning generalizable human to mobile robot handover exclusively from scalable and diverse synthetic data][tblsim250104595] · CVPR 2025 · [Project][tblsim250104595-project]
- [**M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes][sec5zhang2025m3bench] · IEEE RA-L 2025 · [Code][sec5zhang2025m3bench-code] · [Project][sec5zhang2025m3bench-project]
- [**RoboBenchMart**: Benchmarking robots in retail environment][tblsim251110276] · arXiv 2025 · [Project][tblsim251110276-project]
- **LAMBDA** · [λ: A benchmark for data-efficiency in long-horizon indoor mobile manipulation robotics][sec5jaafar2024lambda] · IROS 2025 · [Code][sec5jaafar2024lambda-code] · [Project][sec5jaafar2024lambda-project]
- [**RoboCasa**: Large-scale simulation of everyday tasks for generalist robots][tblsim240602523] · RSS 2024 · [Project][tblsim240602523-project]
- [**ManiSkill2**: A unified benchmark for generalizable manipulation skills][tblsim230204659] · ICLR 2023 · [Project][tblsim230204659-project]
- [**MimicGen**: A data generation system for scalable robot learning using human demonstrations][sec4mandlekar2023mimicgen] · CoRL 2023 · [Code][sec4mandlekar2023mimicgen-code] · [Project][sec4mandlekar2023mimicgen-project]
- [**ManiSkill**: Generalizable manipulation skill benchmark with large-scale demonstrations][tblsim210714483] · NeurIPS 2021 · [Code][tblsim210714483-code]

[↑ Contents](#contents)

<a name="s4-2"></a>

### 4.2 Data Processing

**Visual and schema screening**

- [**RoboMIND 2.0**: A multimodal, bimanual mobile manipulation dataset for generalizable embodied intelligence][new25arxiv251224653] · arXiv 2025 · [Project][new25arxiv251224653-project] · [Dataset][new25arxiv251224653-dataset]
- [**Open X-Embodiment**: Robotic learning datasets and RT-X models][sec4openx2024] · ICRA 2024 · [Code][sec4openx2024-code] · [Project][sec4openx2024-project]
- [**Mobile ALOHA**: Demonstration data collection code][sec45mobilealohacode] · Code 2023

**Temporal alignment**

- [**Pixel-UMI**: Learning environment-aware whole-body manipulation from sensorized human demonstrations][sec4liu2026pixelumi] · arXiv 2026

**Kinematic and 3D reconstruction**

- [**CARI4D**: Category agnostic 4D reconstruction of human-object interaction][new25arxiv251211988] · CVPR 2026
- [**Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation][sec4huang2026mobileumi] · arXiv 2026
- [**OSCAR**: Omni-embodiment action-conditioned world model for robotics][sec41arxiv260604463] · arXiv 2026
- [**CLONE**: Closed-loop whole-body humanoid teleoperation for long-horizon tasks][sec4li2025clone] · CoRL 2025
- [**HaWoR**: World-space hand motion reconstruction from egocentric videos][new25arxiv250102973] · CVPR 2025

**Embodiment and observation adaptation**

- [**EgoTrack**: Learning humanoid loco-manipulation from human egocentric demonstrations][wang2026egotrack] · arXiv 2026
- [**From legs to wheels**: Embodiment-aware human motion retargeting for mobile-base humanoids][new25arxiv261008381] · arXiv 2026
- [**MoMaSplat**: Dynamic novel-view demonstration augmentation for mobile manipulation][sec4kumar2026momasplat] · arXiv 2026
- [**OmniRetarget**: Interaction-preserving data generation for humanoid whole-body loco-manipulation and scene interaction][new25arxiv250926633] · ICRA 2026
- [**Σ0**: From human interaction and motion to humanoid loco-manipulation][guan2026sigma0] · arXiv 2026

**Signal and cross-modal filtering**

- [A careful examination of large behavior models for multitask dexterous manipulation][trilbm2025careful] · Science Robotics 2026
- [**GigaBrain-0.7**: Scaling embodied foundation models to emergent capabilities with a three-system architecture][gigabrain2026scaling] · arXiv 2026
- [Qwen-RobotManip technical report: Alignment unlocks scale for robotic manipulation foundation models][new25arxiv260617846] · arXiv 2026

**Hierarchical and multi-track annotation**

- [Automatic labelling for bimanual mobile manipulation][new25arxiv260924059] · arXiv 2026
- [Subtask annotations][robocasa2026subtaskdocs] · Documentation 2026
- [**WALL-OSS-1.0**: Understand more, act better][new25walloss] · Release 2026

**Validation and curation**

- [**HiFi-UMI**: Learning deployable manipulation policies from high-fidelity UMI data alone][new25arxiv260725895] · arXiv 2026 · [Project][new25arxiv260725895-project]
- [**RAPID**: Architecture-agnostic post-training for real-world humanoid manipulation][song2026rapid] · arXiv 2026
- [Whole-body mobile manipulation using offline reinforcement learning on sub-optimal controllers][sec5jauhri2026wholemoma] · arXiv 2026
- [**π*0.6**: A VLA that learns from experience][amin2026pistar06] · RSS 2026 · [Project][amin2026pistar06-project]

[↑ Contents](#contents)

---

<a name="s5"></a>

## 5. Observation and Action Representations

**Overview**

- **ActPerMoMa** · [Active-perceptive motion generation for mobile manipulation][sec4jauhri2024actpermoma] · ICRA 2024 · [Project][sec4jauhri2024actpermoma-project]

<a name="s5-1"></a>

### 5.1 Observation Representation

- [**AI WAVE**: AGIBOT introduces the Genie Master embodied agent framework and demonstrates Physical RSI in a real-world application for the first time][agibot2026geniemaster] · Release 2026
- [**DSPv2**: Improved dense policy for effective and generalizable whole-body mobile manipulation][su2026dspv2] · ICRA 2026 · [Code][su2026dspv2-code] · [Project][su2026dspv2-project]
- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]
- [**MOST**: Memory of object states and task progress for long-horizon mobile manipulation][ch3ref19] · arXiv 2026 · [Project][ch3ref19-project] · [Dataset][ch3ref19-dataset]
- [**RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation][sec5chen2026robocasamem] · arXiv 2026 · [Code][sec5chen2026robocasamem-code] · [Project][sec5chen2026robocasamem-project]
- [**SG-VLA**: Learning spatially-grounded vision-language-action models for mobile manipulation][tu2026sgvla] · arXiv 2026
- [Spatial memory for out-of-vision manipulation in vision-language-action][new25arxiv260522283] · ICML 2026
- [**WB-RSI**: Recursive self-improvement for humanoid whole-body manipulation through world-model planning and active perception][zhang2026wbrsi] · arXiv 2026
- [**ConceptGraphs**: Open-vocabulary 3D scene graphs for perception and planning][gu2024conceptgraphs] · ICRA 2024

<a name="s5-2"></a>

### 5.2 Action Parameterization

**Body-part actions**

- [**Body schema policy**: Body as the vision-action interface for efficient robot loco-manipulation][sec42zhang2026bsp] · arXiv 2026
- [Demystifying action space design for robotic manipulation policies][feng2026demystifying] · arXiv 2026
- [**HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control][sundaresan2026homer] · ICRA 2026 · [Code][sundaresan2026homer-code] · [Project][sundaresan2026homer-project]
- [**HoMMI**: Learning whole-body mobile manipulation from human demonstrations][xu2026hommi] · RSS 2026 · [Code][xu2026hommi-code] · [Project][xu2026hommi-project]
- [**KPI**: A promptable kernel for physical interaction on humanoids][ch3v2ref201] · arXiv 2026
- **FLoRe** · [Learning force-reactive humanoid loco-manipulation][li2026flore] · arXiv 2026
- [**MoPA**: Coordinated mobile manipulation via subsystem-specific perception alignment][chen2026mopa] · arXiv 2026 · [Project][chen2026mopa-project]
- [Multisensory continual learning: Adapting pretrained visuomotor policies to force][new25arxiv260630988] · arXiv 2026
- [**Opt2VLA**: Force-aware vision-language-action for contact-rich humanoid whole-body manipulation][liu2026opt2vla] · arXiv 2026
- [**Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation][ch3ref04] · arXiv 2026
- [Action space design in reinforcement learning for robot motor skills][esser2025actionspace] · CoRL 2025
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]
- [Optimizing active perception for learning simultaneous viewpoint selection and manipulation with diffusion policy][sun2024optimizing] · arXiv 2024
- [On the continuity of rotation representations in neural networks][zhou2019continuity] · CVPR 2019

**Whole-body actions**

- [**CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors][sec42han2026champ] · arXiv 2026
- [**Dyna-2.1**: A physical agent for end-to-end workflows][dyna2026dyna21] · System 2026
- [GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model][nvidia2026gr00tn17g1] · Model 2026
- [GR00T-N1.7-3B model card][nvidia2026gr00tn17] · Model 2026 · [Project][nvidia2026gr00tn17-project]
- [**Introducing COSA 0.5**: A whole-body capability upgrade for the humanoid VLA V³-0][limx2026cosa05] · Release 2026 · [Project][limx2026cosa05-project]
- [**MotionWAM**: Towards foundation world action models for real-time humanoid loco-manipulation][encsyncmotionwam] · arXiv 2026
- [**Nav2Manip**: Bridging long-horizon navigation and physical manipulation with a unified model][liu2026nav2manip] · arXiv 2026
- [**RDT-1B**: A diffusion foundation model for bimanual manipulation][sec42liu2025rdt] · ICLR 2025 · [Code][sec42liu2025rdt-code] · [Project][sec42liu2025rdt-project]
- [**HOVER**: Versatile neural whole-body controller for humanoid robots][he2024hover] · arXiv 2024
- [**MaskedMimic**: Unified physics-based character control through masked motion inpainting][tessler2024maskedmimic] · ACM Transactions on Graphics 2024
- [**RDT-1B**: AgileX deployment adapter][sec45rdtagilexcode] · Code 2024
- [**RDT-1B**: Unified state and action vector specification][sec45rdtstatecode] · Code 2024
- [**RT-1**: Robotics transformer for real-world control at scale][sec4brohan2022rt1] · RSS 2023 · [Code][sec4brohan2022rt1-code] · [Project][sec4brohan2022rt1-project]

[↑ Contents](#contents)

<a name="s5-3"></a>

### 5.3 Reference Frames

**World**

- [**UMR**: Universal manipulation representation][sec4liu2026umr] · arXiv 2026
- [**YOR**: Your own mobile manipulator for generalizable robotics][new25arxiv260211150] · arXiv 2026

**Base**

- [**Mobile UMI**: Cross-view diffusion policy with decoupled kinematics for mobile manipulation][sec4huang2026mobileumi] · arXiv 2026
- [**MoMa-NMP**: Scene-scale neural motion planning for mobile manipulators][rf261129913] · arXiv 2026
- [**Pixel**: A co-designed full-stack robot system for learning general-purpose mobile manipulation][ch3ref04] · arXiv 2026
- [**Modern Robotics**: Mechanics, Planning, and Control][lynch2017modernrobotics] · Book 2017 · [Code][lynch2017modernrobotics-code] · [Project][lynch2017modernrobotics-project]

**TCP**

- [**HoMMI**: Learning whole-body mobile manipulation from human demonstrations][xu2026hommi] · RSS 2026 · [Code][xu2026hommi-code] · [Project][xu2026hommi-project]
- **MoF** · [Mixture of frames policy: Multi-frame action denoising for bimanual mobile manipulation][sec4wang2026mof] · CoRL 2026 · [Code][sec4wang2026mof-code] · [Project][sec4wang2026mof-project]
- **UMI** · [Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots][sec4chi2024umi] · RSS 2024 · [Code][sec4chi2024umi-code] · [Project][sec4chi2024umi-project]

**Object**

- [**Acting in meters**: Learning metric interactions for precise robotic manipulation][rf260918243] · arXiv 2026
- [Generalizable hierarchical skill learning via object-centric representation][zhao2025generalizable] · arXiv 2025
- [**Learning from 10 demos**: Generalisable and sample-efficient policy learning with oriented affordance frames][rfoaf] · CoRL 2025
- [**MSG**: Multi-stream generative policies for sample-efficient robotic manipulation][sec4vonhartz2025msg] · arXiv 2025
- [**MimicGen**: A data generation system for scalable robot learning using human demonstrations][sec4mandlekar2023mimicgen] · CoRL 2023 · [Code][sec4mandlekar2023mimicgen-code] · [Project][sec4mandlekar2023mimicgen-project]

**Camera**

- [**ACE-Ego-0**: Unifying egocentric human and robotic data for VLA pretraining][rf260617200] · arXiv 2026
- [From fixed to free cameras: Calibration-free view-robust vision-language-action model][rf260705396] · arXiv 2026
- [Grounding actions in camera space: Observation-centric vision-language-action policy][rfocvla] · AAAI 2026
- [**One policy, many embodiments**: Unified camera-centric action geometry pre-training for heterogeneous embodied manipulation][new25arxiv260826058] · arXiv 2026
- [Unify robot actions in camera frame][rf251117001] · arXiv 2026
- [Surgical robot transformer (SRT): Imitation learning for surgical tasks][rfsrt] · CoRL 2025

<a name="s5-4"></a>

### 5.4 Action Encoding

**Temporal reference**

- [Demystifying action space design for robotic manipulation policies][feng2026demystifying] · arXiv 2026
- [**GR00T N1.6**: An improved open foundation model for generalist humanoid robots][gear2025gr00tn16] · Model 2025 · [Code][gear2025gr00tn16-code]
- [**mimic-one**: A scalable model recipe for general purpose robot dexterity][rf250611916] · arXiv 2025 · [Project][rf250611916-project]
- **UMI** · [Universal manipulation interface: In-the-wild robot teaching without in-the-wild robots][sec4chi2024umi] · RSS 2024 · [Code][sec4chi2024umi-code] · [Project][sec4chi2024umi-project]
- [**Modern Robotics**: Mechanics, Planning, and Control][lynch2017modernrobotics] · Book 2017 · [Code][lynch2017modernrobotics-code] · [Project][lynch2017modernrobotics-project]

**Continuous and discrete encoding**

- [**BiCAT**: Bimanual coordination action tokenization][mmencodingbicat] · arXiv 2026
- [DM05 tutorial][dexmal2026dm05] · Documentation 2026 · [Code][dexmal2026dm05-code] · [Project][dexmal2026dm05-project]
- [**DM0**: An embodied-native vision-language-action model towards physical AI][yu2026dmzero] · arXiv 2026 · [Project][yu2026dmzero-project]
- [**FASTer**: Toward efficient autoregressive vision language action modeling via neural action tokenization][encsyncfaster] · ICLR 2026
- [Residual ordered action tokenization][mmencodingroat] · arXiv 2026
- [WALL-OSS-0.5 technical report][yu2026walloss05] · arXiv 2026 · [Project][yu2026walloss05-project]
- [**X-Tokenizer**: A multimodal action tokenizer for vision-language-action pretraining][new25arxiv260614752] · arXiv 2026
- [**BEAST**: Efficient tokenization of B-splines encoded action sequences for imitation learning][mmencbeast] · NeurIPS 2025
- [**FAST**: Efficient action tokenization for vision-language-action models][sec4pertsch2025fast] · RSS 2025 · [Project][sec4pertsch2025fast-project]
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [**OpenVLA**: An open-source vision-language-action model][sec4kim2025openvla] · CoRL 2025 · [Code][sec4kim2025openvla-code] · [Project][sec4kim2025openvla-project]
- [**π0**: A vision-language-action flow model for general robot control][black2025pi0] · RSS 2025 · [Code][black2025pi0-code] · [Project][black2025pi0-project]
- [**Diffusion policy**: Visuomotor policy learning via action diffusion][sec4chi2023diffusionpolicy] · RSS 2023 · [Code][sec4chi2023diffusionpolicy-code] · [Project][sec4chi2023diffusionpolicy-project]
- **ACT** · [Learning fine-grained bimanual manipulation with low-cost hardware][sec4zhao2023act] · RSS 2023 · [Code][sec4zhao2023act-code] · [Project][sec4zhao2023act-project]
- [**RT-1**: Robotics transformer for real-world control at scale][sec4brohan2022rt1] · RSS 2023 · [Code][sec4brohan2022rt1-code] · [Project][sec4brohan2022rt1-project]
- [**RT-2**: Vision-language-action models transfer web knowledge to robotic control][sec4zitkovich2023rt2] · CoRL 2023 · [Project][sec4zitkovich2023rt2-project]

**Latent actions**

- [**BFM-Zero**: A promptable behavioral foundation model for humanoid control using unsupervised reinforcement learning][li2026bfmzero] · ICLR 2026
- [**CHAMP**: Coordinated humanoid loco-manipulation with whole-body motion priors][sec42han2026champ] · arXiv 2026
- [**CLAM**: Continuous latent action models for robot learning from unlabeled demonstrations][mmencodingclam] · IROS 2026
- [**CLAP**: Contrastive latent action pretraining for learning vision-language-action models from human videos][ae11clap] · arXiv 2026
- [**CoMo**: Learning continuous latent motion from internet videos for scalable robot learning][mmencodingcomo] · CVPR 2026
- [**CrossBFM**: Distilling a shared latent behavior space across humanoid embodiments][do2026crossbfm] · arXiv 2026
- [**DECOWAM**: Decoupled whole-body world-action model for legged mobile manipulation][ma2026decowam] · arXiv 2026
- [**DLAM**: Distributional latent actions with temporal constraints][ae11dlam] · arXiv 2026
- [**GALA**: Geometry-aware latent action modeling for vision-language-action model pretraining across embodiments][mmencodinggala] · arXiv 2026
- [**GigaBrain-WBC-0.5**: A behavior world model for robust humanoid whole-body tracking with environment interaction][cheng2026gigabrainwbc] · arXiv 2026 · [Project][cheng2026gigabrainwbc-project]
- [**Joint-aligned latent action**: Towards scalable VLA pretraining in the wild][mmencodingjala] · CVPR 2026
- [**LAOF**: Robust latent action learning with optical flow constraints][mmencodinglaof] · CVPR 2026
- [**RynnVLA-Latent**: Scaling robotic manipulation foundation models with 3D-grounded latent actions][mmencodingrynn] · arXiv 2026
- [**SONIC**: Supersizing motion tracking for natural humanoid whole-body control][ch3v15source2] · Science Robotics 2026 · [Code][ch3v15source2-code] · [Project][ch3v15source2-project]
- [**SuperSONIC**: Scaling and unifying perceptive skills for humanoid loco-manipulation][sec5luo2026supersonic] · Technical report 2026 · [Project][sec5luo2026supersonic-project]
- [Whole-body humanoid control via stochastic motion tokenization][drolet2026stochastic] · arXiv 2026
- [**WholeBodyVLA**: Towards unified latent VLA for whole-body loco-manipulation control][jiang2026wholebodyvla] · ICLR 2026 · [Code][jiang2026wholebodyvla-code] · [Project][jiang2026wholebodyvla-project] · [Proceedings][jiang2026wholebodyvla-proceedings]
- **GO-1** · [AgiBot World Colosseo: A large-scale manipulation platform for scalable and intelligent embodied systems][agibot2025colosseo] · IROS 2025 · [Project][agibot2025colosseo-project]
- [Latent action pretraining from videos][sec4ye2025lapa] · ICLR 2025
- [Learning to act anywhere with task-centric latent actions][new25arxiv250506111] · RSS 2025

[↑ Contents](#contents)

---

<a name="s6"></a>

## 6. Benchmarks and Evaluation

<a name="s6-1"></a>

### 6.1 Benchmark Overview

**Simulation benchmarks**

- [**EBench**: Elemental diagnosis of generalist mobile manipulation policies][sec5gao2026ebench] · arXiv 2026 · [Code][sec5gao2026ebench-code] · [Project][sec5gao2026ebench-project] · [Benchmark][sec5gao2026ebench-benchmark]
- [**MobileManiBench**: Simplifying model verification for mobile manipulation][sec5wang2026mobilemanibench] · ECCV 2026 · [Code][sec5wang2026mobilemanibench-code] · [Project][sec5wang2026mobilemanibench-project]
- [**ODYSSEY**: Open-world quadrupeds exploration and manipulation for long-horizon tasks][sec5wang2026odyssey] · AAAI 2026
- [**RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots][sec5nasiriany2026robocasa365] · ICLR 2026 · [Code][sec5nasiriany2026robocasa365-code] · [Project][sec5nasiriany2026robocasa365-project]
- [**RoboColiseum**: Co-evolution of simulation, evaluation, and models][sec5yin2026robocoliseum] · arXiv 2026
- [**SIMPLE**: Simulation-based policy learning and evaluation for humanoid loco-manipulation][sec5wei2026simple] · arXiv 2026 · [Code][sec5wei2026simple-code] · [Project][sec5wei2026simple-project]
- **QLM-Bench** · [WAM-Policy: World action models with on-policy distillation for quadrupedal loco-manipulation][sec5long2026qlmbench] · arXiv 2026
- [**ManiSkill-HAB**: A benchmark for low-level manipulation in home rearrangement tasks][sec5shukla2025maniskillhab] · ICLR 2025 · [Code][sec5shukla2025maniskillhab-code] · [Benchmark][sec5shukla2025maniskillhab-benchmark]
- [**M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes][sec5zhang2025m3bench] · IEEE RA-L 2025 · [Code][sec5zhang2025m3bench-code] · [Project][sec5zhang2025m3bench-project]
- [**BEHAVIOR-1K**: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation][sec4li2023behavior1k] · CoRL 2023 · [Code][sec4li2023behavior1k-code] · [Benchmark][sec4li2023behavior1k-benchmark]
- **TDW Transport** · [The ThreeDWorld Transport Challenge: A visually guided task-and-motion planning benchmark towards physically realistic embodied AI][sec6gan2021tdw] · ICRA 2022 · [Code][sec6gan2021tdw-code]
- [**Habitat 2.0**: Training home assistants to rearrange their habitat][sec6szot2021habitat2] · NeurIPS 2021 · [Code][sec6szot2021habitat2-code] · [Benchmark][sec6szot2021habitat2-benchmark]
- [**ManipulaTHOR**: A framework for visual object manipulation][sec6ehsani2021manipulathor] · CVPR 2021 · [Code][sec6ehsani2021manipulathor-code] · [Benchmark][sec6ehsani2021manipulathor-benchmark]

**Benchmarks discussed in both settings**

- [**HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks][sec5guo2026humanoiddojo] · arXiv 2026 · [Code][sec5guo2026humanoiddojo-code] · [Project][sec5guo2026humanoiddojo-project]
- **OVMM** · [HomeRobot: Open-vocabulary mobile manipulation][yenamandra2023homerobot] · CoRL 2023 · [Code][yenamandra2023homerobot-code] · [Project][yenamandra2023homerobot-project] · [Benchmark][yenamandra2023homerobot-benchmark]

**Real-world evaluation**

- **REAL-Bench** · [Exploratory, communicative, and deployable: Vision-driven embodied agents for open-world mobile manipulation][realbench] · ECCV 2026 · [Code][realbench-code]
- [**ManipArena**: A controlled benchmark for diagnosing generalization in real-robot manipulation][sec5sun2026maniparena] · arXiv 2026 · [Code][sec5sun2026maniparena-code] · [Project][sec5sun2026maniparena-project] · [Dataset][sec5sun2026maniparena-dataset]
- **CurrentDojo** · [Tabletop benchmarks hide the gap: Evaluating frontier LLMs on real humanoids and dexterous hands][currentdojo2026] · Evaluation report 2026

[↑ Contents](#contents)

<a name="benchmarks"></a>

### 6.2 Evaluation Metrics

The survey compares 41 benchmarks across completion, efficiency, safety, accuracy and adaptability. Each entry identifies the evaluation setting.

[Wheeled](#bench-wheeled) · [Bipedal](#bench-bipedal) · [Quadrupedal](#bench-quadrupedal) · [Mixed](#bench-mixed)

<a name="bench-wheeled"></a>

**Wheeled platforms**

- [**EBench**: Elemental diagnosis of generalist mobile manipulation policies][sec5gao2026ebench] · arXiv 2026 · Simulation · [Code][sec5gao2026ebench-code] · [Project][sec5gao2026ebench-project] · [Benchmark][sec5gao2026ebench-benchmark]
- **REAL-Bench** · [Exploratory, communicative, and deployable: Vision-driven embodied agents for open-world mobile manipulation][realbench] · ECCV 2026 · Simulation + real world · [Code][realbench-code]
- **Genie Sim Benchmark** · [Genie Sim 3.0: A high-fidelity comprehensive simulation platform for humanoid robot][sec6yin2026geniesim] · arXiv 2026 · Simulation + real world · [Code][sec6yin2026geniesim-code] · [Project][sec6yin2026geniesim-project]
- **PAMM** · [How should robots ACT? evaluating preference-aligned mobile manipulation][sec5song2026pamm] · arXiv 2026 · Simulation + real world · [Project][sec5song2026pamm-project] · [Dataset][sec5song2026pamm-dataset]
- [**ManipArena**: A controlled benchmark for diagnosing generalization in real-robot manipulation][sec5sun2026maniparena] · arXiv 2026 · Real world · [Code][sec5sun2026maniparena-code] · [Project][sec5sun2026maniparena-project] · [Dataset][sec5sun2026maniparena-dataset]
- [**MIKASA-Robo-MMM**: Evaluating memory in mobile manipulation][sec5volovikov2026mikasarobommm] · arXiv 2026 · Simulation · [Code][sec5volovikov2026mikasarobommm-code] · [Project][sec5volovikov2026mikasarobommm-project]
- [**MobileManiBench**: Simplifying model verification for mobile manipulation][sec5wang2026mobilemanibench] · ECCV 2026 · Simulation · [Code][sec5wang2026mobilemanibench-code] · [Project][sec5wang2026mobilemanibench-project]
- [**RMMBench**: A comprehensive benchmark for robotic mobile manipulation][sec5li2026rmmbench] · arXiv 2026 · Simulation · [Code][sec5li2026rmmbench-code] · [Benchmark][sec5li2026rmmbench-benchmark]
- [**RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation][sec5chen2026robocasamem] · arXiv 2026 · Simulation + real world · [Code][sec5chen2026robocasamem-code] · [Project][sec5chen2026robocasamem-project]
- [**RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots][sec5nasiriany2026robocasa365] · ICLR 2026 · Simulation + real world · [Code][sec5nasiriany2026robocasa365-code] · [Project][sec5nasiriany2026robocasa365-project]
- [**RoboColiseum**: Co-evolution of simulation, evaluation, and models][sec5yin2026robocoliseum] · arXiv 2026 · Simulation + real world
- [**RobotAgentBench**: Towards open-world robot autonomy][sec6mao2026robotagentbench] · arXiv 2026 · Simulation + real world · [Code][sec6mao2026robotagentbench-code] · [Benchmark][sec6mao2026robotagentbench-benchmark]
- [**ManiSkill-HAB**: A benchmark for low-level manipulation in home rearrangement tasks][sec5shukla2025maniskillhab] · ICLR 2025 · Simulation · [Code][sec5shukla2025maniskillhab-code] · [Benchmark][sec5shukla2025maniskillhab-benchmark]
- **Kitchen-R** · [Mind and motion aligned: A joint evaluation IsaacSim benchmark for task planning and low-level policies in mobile manipulation][sec6kachaev2025kitchenr] · Doklady Mathematics 2025 · Simulation
- [**MoMa-Kitchen**: A 100K+ benchmark for affordance-grounded last-mile navigation in mobile manipulation][sec6zhang2025momakitchen] · ICCV 2025 · Simulation · [Code][sec6zhang2025momakitchen-code] · [Benchmark][sec6zhang2025momakitchen-benchmark]
- [**M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes][sec5zhang2025m3bench] · IEEE RA-L 2025 · Simulation · [Code][sec5zhang2025m3bench-code] · [Project][sec5zhang2025m3bench-project]
- [**BEHAVIOR-1K**: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation][sec4li2023behavior1k] · CoRL 2023 · Simulation + real world · [Code][sec4li2023behavior1k-code] · [Benchmark][sec4li2023behavior1k-benchmark]
- **OVMM** · [HomeRobot: Open-vocabulary mobile manipulation][yenamandra2023homerobot] · CoRL 2023 · Simulation + real world · [Code][yenamandra2023homerobot-code] · [Project][yenamandra2023homerobot-project] · [Benchmark][yenamandra2023homerobot-benchmark]
- **TDW Transport** · [The ThreeDWorld Transport Challenge: A visually guided task-and-motion planning benchmark towards physically realistic embodied AI][sec6gan2021tdw] · ICRA 2022 · Simulation · [Code][sec6gan2021tdw-code]
- [**Habitat 2.0**: Training home assistants to rearrange their habitat][sec6szot2021habitat2] · NeurIPS 2021 · Simulation · [Code][sec6szot2021habitat2-code] · [Benchmark][sec6szot2021habitat2-benchmark]
- [**ManipulaTHOR**: A framework for visual object manipulation][sec6ehsani2021manipulathor] · CVPR 2021 · Simulation · [Code][sec6ehsani2021manipulathor-code] · [Benchmark][sec6ehsani2021manipulathor-benchmark]

<a name="bench-bipedal"></a>

**Bipedal platforms**

- [**BiGym 2.0**: Benchmarking learned and agent-developed policies for humanoid household manipulation][sec5zhang2026bigym2] · arXiv 2026 · Simulation · [Code][sec5zhang2026bigym2-code] · [Project][sec5zhang2026bigym2-project]
- [**HUMANO**: A large-scale benchmark for generalist humanoid loco-manipulation][sec5fu2026humano] · arXiv 2026 · Simulation + real world · [Code][sec5fu2026humano-code] · [Project][sec5fu2026humano-project]
- [**Humanoid world**: A comprehensive benchmark for humanoid loco-manipulation from simulation to the real world][sec5zuo2026humanoidworld] · arXiv 2026 · Simulation + real world · [Project][sec5zuo2026humanoidworld-project] · [Dataset][sec5zuo2026humanoidworld-dataset]
- [**HumanoidArena**: Benchmarking egocentric hierarchical whole-body learning][sec5wang2026humanoidarena] · arXiv 2026 · Simulation · [Project][sec5wang2026humanoidarena-project]
- [**HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks][sec5guo2026humanoiddojo] · arXiv 2026 · Simulation + real world · [Code][sec5guo2026humanoiddojo-code] · [Project][sec5guo2026humanoiddojo-project]
- [**HumanoidToolBench**: Benchmarking humanoid tool use from selection to mobile execution][sec6jang2026humanoidtoolbench] · arXiv 2026 · Simulation + real world · [Benchmark][sec6jang2026humanoidtoolbench-benchmark]
- [**LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation][sec5zhu2026locoman] · arXiv 2026 · Simulation + real world · [Code][sec5zhu2026locoman-code] · [Project][sec5zhu2026locoman-project]
- [**LocoManiLab**: A unified testbed for data, policies, controllers, and deployment in humanoid loco-manipulation][sec5wang2026locomanilab] · arXiv 2026 · Simulation + real world · [Code][sec5wang2026locomanilab-code] · [Project][sec5wang2026locomanilab-project]
- **HuMeGo** · [Memory before goal: Role of pre-history memory for humanoid loco-manipulation][sec5chen2026humego] · arXiv 2026 · Simulation + real world · [Code][sec5chen2026humego-code] · [Benchmark][sec5chen2026humego-benchmark]
- [**SIMPLE**: Simulation-based policy learning and evaluation for humanoid loco-manipulation][sec5wei2026simple] · arXiv 2026 · Simulation + real world · [Code][sec5wei2026simple-code] · [Project][sec5wei2026simple-project]
- **Zero-HLM-Bench** · [Zero-HLM: Generalizable humanoid loco-manipulation without real robot data][sec5yang2026zerohlm] · arXiv 2026 · Simulation + real world · [Project][sec5yang2026zerohlm-project]
- [**HumanoidBench**: Simulated humanoid benchmark for whole-body locomotion and manipulation][sec5sferrazza2024humanoidbench] · RSS 2024 · Simulation · [Code][sec5sferrazza2024humanoidbench-code] · [Benchmark][sec5sferrazza2024humanoidbench-benchmark]

<a name="bench-quadrupedal"></a>

**Quadrupedal platforms**

- [**ODYSSEY**: Open-world quadrupeds exploration and manipulation for long-horizon tasks][sec5wang2026odyssey] · AAAI 2026 · Simulation + real world
- **QLM-Bench** · [WAM-Policy: World action models with on-policy distillation for quadrupedal loco-manipulation][sec5long2026qlmbench] · arXiv 2026 · Simulation + real world
- [**PARTNR**: A benchmark for planning and reasoning in embodied multi-agent tasks][sec6chang2025partnr] · ICLR 2025 · Simulation · [Code][sec6chang2025partnr-code] · [Benchmark][sec6chang2025partnr-benchmark]
- [**Habitat 3.0**: A co-habitat for humans, avatars, and robots][sec6puig2024habitat3] · ICLR 2024 · Simulation · [Code][sec6puig2024habitat3-code] · [Benchmark][sec6puig2024habitat3-benchmark]

<a name="bench-mixed"></a>

**Mixed platforms**

- [**MoDeSuite**: Robot learning task suite for benchmarking mobile manipulation with deformable objects][sec5zhang2026modesuite] · IEEE RA-L 2026 · Simulation + real world · [Code][sec5zhang2026modesuite-code]
- **CurrentDojo** · [Tabletop benchmarks hide the gap: Evaluating frontier LLMs on real humanoids and dexterous hands][currentdojo2026] · Evaluation report 2026 · Real world
- **LAMBDA** · [λ: A benchmark for data-efficiency in long-horizon indoor mobile manipulation robotics][sec5jaafar2024lambda] · IROS 2025 · Simulation + real world · [Code][sec5jaafar2024lambda-code] · [Project][sec5jaafar2024lambda-project]
- **GRBench** · [GRUtopia: Dream general robots in a city at scale][sec6wang2024grutopia] · arXiv 2024 · Simulation · [Code][sec6wang2024grutopia-code] · [Benchmark][sec6wang2024grutopia-benchmark]

[↑ Contents](#contents)

<a name="s6-3"></a>

### 6.3 Benchmark Performance Analysis

- [BEHAVIOR-1K 2026 challenge leaderboard][behavior2026finalresults] · Leaderboard 2026
- [**EBench**: Elemental diagnosis of generalist mobile manipulation policies][sec5gao2026ebench] · arXiv 2026 · [Code][sec5gao2026ebench-code] · [Project][sec5gao2026ebench-project] · [Benchmark][sec5gao2026ebench-benchmark]
- [**Humanoid world**: A comprehensive benchmark for humanoid loco-manipulation from simulation to the real world][sec5zuo2026humanoidworld] · arXiv 2026 · [Project][sec5zuo2026humanoidworld-project] · [Dataset][sec5zuo2026humanoidworld-dataset]
- [**HumanoidDojo**: A comprehensive humanoid loco-manipulation benchmark for whole-body coordination and long-horizon tasks][sec5guo2026humanoiddojo] · arXiv 2026 · [Code][sec5guo2026humanoiddojo-code] · [Project][sec5guo2026humanoiddojo-project]
- [**LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation][sec5zhu2026locoman] · arXiv 2026 · [Code][sec5zhu2026locoman-code] · [Project][sec5zhu2026locoman-project]
- [**MIKASA-Robo-MMM**: Evaluating memory in mobile manipulation][sec5volovikov2026mikasarobommm] · arXiv 2026 · [Code][sec5volovikov2026mikasarobommm-code] · [Project][sec5volovikov2026mikasarobommm-project]
- [**ODYSSEY**: Open-world quadrupeds exploration and manipulation for long-horizon tasks][sec5wang2026odyssey] · AAAI 2026
- [Profiling a frontier agent with EBench: From direct control to harness with policy][yao2026ebench] · arXiv 2026
- [**RMMBench**: A comprehensive benchmark for robotic mobile manipulation][sec5li2026rmmbench] · arXiv 2026 · [Code][sec5li2026rmmbench-code] · [Benchmark][sec5li2026rmmbench-benchmark]
- [**RoboCasa-Mem**: Benchmarking environment and process memory in long-horizon mobile manipulation][sec5chen2026robocasamem] · arXiv 2026 · [Code][sec5chen2026robocasamem-code] · [Project][sec5chen2026robocasamem-project]
- [**RoboCasa365**: A large-scale simulation framework for training and benchmarking generalist robots][sec5nasiriany2026robocasa365] · ICLR 2026 · [Code][sec5nasiriany2026robocasa365-code] · [Project][sec5nasiriany2026robocasa365-project]
- **HiPhys-RSI** · [Scaling by structure: What forms can scaling take in embodied AI?][hiphysrsi2026] · Technical report 2026 · [Project][hiphysrsi2026-project]
- [**M³Bench**: Benchmarking whole-body motion generation for mobile manipulation in 3D scenes][sec5zhang2025m3bench] · IEEE RA-L 2025 · [Code][sec5zhang2025m3bench-code] · [Project][sec5zhang2025m3bench-project]
- [**PARTNR**: A benchmark for planning and reasoning in embodied multi-agent tasks][sec6chang2025partnr] · ICLR 2025 · [Code][sec6chang2025partnr-code] · [Benchmark][sec6chang2025partnr-benchmark]
- [**Habitat 3.0**: A co-habitat for humans, avatars, and robots][sec6puig2024habitat3] · ICLR 2024 · [Code][sec6puig2024habitat3-code] · [Benchmark][sec6puig2024habitat3-benchmark]
- [**BEHAVIOR-1K**: A benchmark for embodied AI with 1,000 everyday activities and realistic simulation][sec4li2023behavior1k] · CoRL 2023 · [Code][sec4li2023behavior1k-code] · [Benchmark][sec4li2023behavior1k-benchmark]
- **OVMM** · [HomeRobot: Open-vocabulary mobile manipulation][yenamandra2023homerobot] · CoRL 2023 · [Code][yenamandra2023homerobot-code] · [Project][yenamandra2023homerobot-project] · [Benchmark][yenamandra2023homerobot-benchmark]

[↑ Contents](#contents)

---

<a name="s7"></a>

## 7. Real-World Applications

<a name="s7-1"></a>

### 7.1 Representative Applications

Appendix B documents demonstrations, field trials and deployments. Select a system title to check the reported operating conditions.

<a name="s7-1-1"></a>

#### 7.1.1 Everyday Services

**Research papers**

- [**π0.5**: A vision-language-action model with open-world generalization][pi2025pi05] · CoRL 2025 · Household services · [Code][pi2025pi05-code] · [Project][pi2025pi05-project]

**Systems and demonstrations**

- [**Dyna-2.1**: A physical agent for end-to-end workflows][dyna2026dyna21] · System 2026 · Household services
- [**Helix 2.5**: Zero-shot 30-home generalization][figure2026helix25] · System 2026 · Household services
- **Helix 02** · [Introducing Helix 02: Full-body autonomy][figure2026helix02] · System 2026 · Household services
- [**Light-O1**: Scaling whole-body intelligence with human action pretraining][lightorigins2026lighto1] · System 2026 · Household services
- **4NE1 Wheels** · [NVIDIA GTC Berlin 2026 recap: Robot autonomy demonstrated live][neura2026wheels] · System 2026 · Household services
- **Sharpa North** · [Sharpa x DQ][sharpa2026dq] · System 2026 · Food & beverage
- **Genie G2** · [Six AGIBOT G2 robots complete 1,730 tasks in 24-hour Shanghai convenience store trial][agibot2026genieg2store] · System 2026 · Food & beverage
- [**ACT-1**: A robot foundation model trained on zero robot data][sunday2025act1] · System 2025 · Household services
- [**Redwood** AI][onex2025redwood] · System 2025 · Household services
- [**Sanctuary AI** deploys first humanoid general-purpose robot commercially][sanctuary2023marks] · System 2023 · Retail & convenience
- [**Galbot G1**][galbotG1] · System n.d. · Retail & convenience
- **Galaxea G0.5** · [The world's first end-to-end robotic dark store operation][galaxeaG05fulfillment] · System n.d. · Retail & convenience

<a name="s7-1-2"></a>

#### 7.1.2 Professional Operations

**Research papers**

- **AURORA** · [The robotic circulating nurse: A world's-first prototype to support clinicians][bernhard2026rcn] · IEEE Robotics & Automation Magazine 2026 · Healthcare
- [**ORB**: Operating room bot, automating operating room logistics through mobile manipulation][qiu2025orb] · IEEE CASE 2025 · Healthcare
- **Shimizu robots** · [Development of autonomous robots for construction][hachijo2024construction] · ISARC 2024 · Construction & field
- [**MINA**: A robotic assistant for hospital fetching tasks][nambiappan2022mina] · Technologies 2022 · Healthcare
- [A system for bedside assistance that integrates a robotic bed and a mobile manipulator][kapusta2019bedside] · PLOS ONE 2019
- **TRINA** · [Development of a tele-nursing mobile manipulator for remote care-giving in quarantine areas][li2017trina] · ICRA 2017 · Healthcare

**Systems and demonstrations**

- **Atlas** · [End-to-end sequencing at HMGMA][bostondynamics2026atlasHMGMA] · System 2026 · Manufacturing
- **Figure 03** · [F.03 arrives at BMW][figure2026bmw] · System 2026 · Manufacturing
- [Gemini Robotics 2.5 accelerates real-world general dexterity][parada2026geminirobotics25] · Release 2026
- **AEON** · [Hexagon and Schaeffler to deploy a fleet of AEON humanoids across global factory network][hexagon2026aeon] · System 2026 · Manufacturing
- **HMND 01** · [Humanoid and Siemens completed a proof of concept to test humanoid robots in industrial logistics][humanoid2026siemens] · System 2026 · Logistics
- [**Mind-0**: One mind for multiple robots, learned from human data][mindon2026mind0] · System 2026 · Logistics
- **Autopicker** · [Superior Communications uses robotic workforce to hit 3,500 picks per hour with just two pickers][brightpickAutopicker] · System 2026 · Logistics
- [DHL Group signs MOU with Boston Dynamics for additional 1,000-robot deployment and accelerates cross-business automation strategy][stretch2025dhl] · System 2025
- [Digit's next steps][agilityDigitNextSteps] · System 2025 · Logistics
- [Getting real with humanoids][bostondynamicsAtlasSequencing] · System 2025
- **H10-W** · [Industrial AI Cloud: The cloud infrastructure behind our foundation model][agileRobots2025ServerMaintenance] · System 2025 · Maintenance
- [Making Atlas see the world][bostondynamicsAtlasPerception] · System 2025
- [Okibo and PCI team up on Netflix House project in Pennsylvania][okibo2025pci] · System 2025
- **H10-W** · [Physcial \[sic\] AI at automatica 2025: AI-driven server maintenance][agileRobots2025AutomaticaVideo] · Video 2025
- **CL-1** · [LimX Dynamics humanoid robot CL-1 performs continuous heavy objects loading][limx2024cl1] · System 2024 · Logistics
- [Moxi reaches milestone of 100,000 autonomous elevator rides in hospitals][diligent2024moxielevators] · System 2024
- **GR-100** · [Robotic tomato harvesting enables faster innovations in research and development][syngenta2023gr100trial] · System 2023 · Construction & field
- [**Spot Arm**][bostondynamicsSpotArm] · System 2023 · Maintenance
- **Okibo** · [Autonomous wall and ceiling painting robot][okiboWallPainting] · System n.d. · Construction & field
- **Stanford–Amazon** · [Fiber optic module replacement][stanfordFiberOpticReplacement] · System n.d. · Maintenance
- [Meet the GR-100][fourgrowersGR100] · System n.d.
- [**Moxi**: Hospital robot created by Diligent Robotics][diligentMoxi] · System n.d. · Healthcare
- [Smart construction robots for painting and drywall][okiboConstruction] · System n.d.
- [**Stretch** helps Gap Inc. deliver for its customers][bostonDynamicsStretchGap] · System n.d. · Logistics
- **Pickle Robot** · [The technology behind Pickle Robot][pickle2026technology] · System n.d. · Logistics
- [**Walker S1**][ubtech2025walker] · System n.d. · Manufacturing

<a name="s7-1-3"></a>

#### 7.1.3 Dynamic Interaction

**Research papers**

- [**SMASH**: Mastering scalable whole-body skills for humanoid ping-pong with egocentric vision][kinetix2026smash] · IEEE T-RO 2026 · Sports · [Project][kinetix2026smash-project]

**Systems and demonstrations**

- **Reflect v1.0** · [Flexion Reflect v1.0: The path towards long-horizon autonomous humanoid work][flexion2026reflect] · System 2026 · Public-space services
- **AGIBOT A3** · [HOPE: An open platform for humanoid robot table tennis][agibot2026a3tabletennis] · Code 2026 · Sports
- **AstraTennis** · [World's first autonomous humanoid tennis match: GALBOT robots complete 100+ consecutive rallies][galbot2026astratennis] · System 2026 · Sports
- **FlashBot Arm** · [Pudu Robotics unveils FlashBot Arm: A semi-humanoid embodied AI service robot for commercial applications][pudu2025flashbotarm] · System 2025 · Public-space services

<a name="s7-2"></a>

### 7.2 Emerging Application Requirements

Three questions connect the examples above. How does a robot coordinate motion [across task stages](#s7-1-1), [adapt during physical interaction](#s7-1-3) and [recover during sustained operation](#s7-1-2)?

- [**ACT-2 preview**: Generalizing reliability][sunday2026act2] · Release 2026

[↑ Contents](#contents)

---

<a name="s8"></a>

## 8. Open Challenges and the Road Ahead

<a name="s8-1"></a>

### 8.1 Long-Horizon Spatiotemporal Coordination

- [**MOST**: Memory of object states and task progress for long-horizon mobile manipulation][ch3ref19] · arXiv 2026 · [Project][ch3ref19-project] · [Dataset][ch3ref19-dataset]
- [**TAMPAgent**: Agentic belief-space planning for mobile manipulation][ch3ref08] · arXiv 2026
- [**DynaMem**: Online dynamic spatio-semantic memory for open world mobile manipulation][sec4liu2025dynamem] · ICRA 2025 · [Project][sec4liu2025dynamem-project]
- **ActPerMoMa** · [Active-perceptive motion generation for mobile manipulation][sec4jauhri2024actpermoma] · ICRA 2024 · [Project][sec4jauhri2024actpermoma-project]
- **Belief-Space TAMP** · [Integrated task and motion planning in belief space][kaelbling2013integrated] · IJRR 2013

<a name="s8-2"></a>

### 8.2 Whole-Body Contact and Dynamic Coordination

- [**FALCON**: Learning force-adaptive humanoid loco-manipulation][zhang2025falcon] · L4DC 2026
- [**ForPC**: Force-aware whole-body control for precise humanoid cart pushing][zou2026forpc] · arXiv 2026
- [**HoMeR**: Learning in-the-wild mobile manipulation via hybrid imitation and whole-body control][sundaresan2026homer] · ICRA 2026 · [Code][sundaresan2026homer-code] · [Project][sundaresan2026homer-project]
- [Multisensory continual learning: Adapting pretrained visuomotor policies to force][new25arxiv260630988] · arXiv 2026
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]
- [Task and motion planning for humanoid loco-manipulation][ciebielski2025task] · Humanoids 2025
- [**UMI-on-Legs**: Making manipulation policies mobile with manipulation-centric whole-body controllers][ha2025umionlegs] · CoRL 2025 · [Code][ha2025umionlegs-code] · [Project][ha2025umionlegs-project]
- [Versatile multicontact planning and control for legged loco-manipulation][sleiman2023versatile] · Science Robotics 2023
- [Manipulability of wheeled mobile manipulators: Application to motion generation][bayle2003manipulability] · IJRR 2003

<a name="s8-3"></a>

### 8.3 Safe Coordination under Uncertainty

- [**MobileRUA**: An agent framework for household mobile manipulation][song2026mobilerua] · arXiv 2026 · [Code][song2026mobilerua-code]
- [**OpenRUA**: Robot-use agents are zero-shot visuomotor policies][chu2026openrua] · arXiv 2026
- [**π1**: Action-native pre-training for long-horizon reasoning and dexterous control][pi2026pi1] · Technical report 2026
- [Real-time execution of action chunking flow policies][mmencrtc] · NeurIPS 2025
- [**π0.5**: A vision-language-action model with open-world generalization][pi2025pi05] · CoRL 2025 · [Code][pi2025pi05-code] · [Project][pi2025pi05-project]

<a name="s8-4"></a>

### 8.4 Cross-Embodiment Representations of Coordination

- [**HoMMI**: Learning whole-body mobile manipulation from human demonstrations][xu2026hommi] · RSS 2026 · [Code][xu2026hommi-code] · [Project][xu2026hommi-project]
- [Scaling cross-embodied learning: One policy for manipulation, navigation, locomotion and aviation][sec4doshi2025crossformer] · CoRL 2025

<a name="s8-5"></a>

### 8.5 Data Scaling and Continual Learning

- **M4M** · [Learning to move from and for manipulation policies: Spatializing latent action representations for goal-pose-free mobile manipulation][m4m] · arXiv 2026
- [**Nav4Manip**: From navigation to dexterous mobile manipulation through co-evolution][nav4manip] · arXiv 2026
- [**Spirit v1.8**: Improve the curve before scaling the data][spiritai2026spirit18] · Release 2026 · [Code][spiritai2026spirit18-code]
- [**Mobile ALOHA**: Learning bimanual mobile manipulation using low-cost whole-body teleoperation][fu2025mobilealoha] · CoRL 2025 · [Code][fu2025mobilealoha-code] · [Hardware][fu2025mobilealoha-hardware] · [Project][fu2025mobilealoha-project] · [Dataset][fu2025mobilealoha-dataset]

<a name="s8-6"></a>

### 8.6 Evaluating Mobility–Manipulation Coordination

- [**LocoMan**: A large-scale dataset and benchmark for whole-body humanoid loco-manipulation][sec5zhu2026locoman] · arXiv 2026 · [Code][sec5zhu2026locoman-code] · [Project][sec5zhu2026locoman-project]
- [**HomeRobot**: Open-vocabulary mobile manipulation][yenamandra2023homerobot] · CoRL 2023 · [Code][yenamandra2023homerobot-code] · [Project][yenamandra2023homerobot-project] · [Benchmark][yenamandra2023homerobot-benchmark]

---

[↑ Contents](#contents) · [Project repository](../)

[ae11clap]: <https://arxiv.org/abs/2601.04061v2>
[ae11dlam]: <https://arxiv.org/abs/2607.27138v1>
[agibot2025colosseo]: <https://doi.org/10.1109/IROS60139.2025.11247088>
[agibot2025colosseo-project]: <https://agibot-world.com/blog/go1/>
[agibot2026a3tabletennis]: <https://github.com/hitchopen/HOPE>
[agibot2026genieg2store]: <https://www.agibot.com/news/newsroom/post-134>
[agibot2026geniemaster]: <https://www.agibot.com.cn/news/company/post-257>
[agibot2026theme3]: <https://www.agibot.com/news/newsroom/agibot-releases-agibot-world-2026-theme-95>
[agibot2026theme3-dataset]: <https://huggingface.co/datasets/agibot-world/AgiBotWorld2026/blob/main/ReinforcementLearning/README_THEME_3.md>
[agibotRlSchema26]: <https://huggingface.co/datasets/agibot-world/AgiBotWorld2026/blob/main/ReinforcementLearning/README_THEME_3.md>
[agileRobots2025AutomaticaVideo]: <https://www.youtube.com/watch?v=s0az7igNUso>
[agileRobots2025ServerMaintenance]: <https://www.agile-robots.com/en/news/detail/industrial-ai-cloud-the-cloud-infrastructure-behind-our-foundation-model/>
[agilityDigitNextSteps]: <https://www.agilityrobotics.com/content/digits-next-steps>
[ahn2024autort]: <https://arxiv.org/abs/2401.12963>
[ahn2024autort-project]: <https://auto-rt.github.io/>
[airoa0_2026]: <https://arxiv.org/abs/2611.03815v1>
[allshire2025videomimic]: <https://proceedings.mlr.press/v305/allshire25a.html>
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
[archon2026anchor1-project]: <https://www.archon.tech/research/anchor1>
[AutoMoMaData26]: <https://huggingface.co/datasets/automoma/automoma-500k/blob/traj-500k/README.md>
[bai2026embodied]: <https://ieeexplore.ieee.org/abstract/document/11691064>
[bayle2003manipulability]: <https://journals.sagepub.com/doi/10.1177/02783649030227007>
[behavior2026finalresults]: <https://huggingface.co/spaces/behavior-1k/2026-challenge-leaderboard/blob/1bfdaf1303bbc3a524acefadc6eb5c4d3e415e8f/data/results.jsonl>
[bellicoso2019alma]: <https://www.research-collection.ethz.ch/items/d19cbfad-2016-470e-90e1-f7f6baa88868>
[bernhard2026rcn]: <https://ramagazine.ieee.org/2026/06/29/the-robotic-circulating-nurse-a-worlds-first-prototype-to-support-clinicians/>
[black2025pi0]: <https://roboticsproceedings.org/rss21/p010.html>
[black2025pi0-code]: <https://github.com/Physical-Intelligence/openpi>
[black2025pi0-project]: <https://www.pi.website/blog/pi0>
[bostondynamics2026atlasHMGMA]: <https://bostondynamics.com/webinars/end-to-end-sequencing-at-the-hyundai-metaplant/>
[bostondynamicsAtlasPerception]: <https://bostondynamics.com/blog/making-atlas-see-the-world>
[bostondynamicsAtlasSequencing]: <https://bostondynamics.com/blog/getting-real-with-humanoids>
[bostondynamicsSpotArm]: <https://bostondynamics.com/products/spot/arm/>
[bostonDynamicsStretchGap]: <https://bostondynamics.com/case-studies/stretch-helps-gap-inc-deliver-for-its-customers/>
[brightpickAutopicker]: <https://brightpick.ai/resources/superior-communications-case-study/>
[brmOriginal24]: <https://arxiv.org/abs/2405.18860>
[brmOriginal24-dataset]: <https://github.com/Louis-ZhangLe/BRMData>
[brock2002elastic]: <https://journals.sagepub.com/doi/10.1177/0278364902021012002>
[cai2026tau0vla]: <https://arxiv.org/abs/2608.16885v1>
[cao2026hiwet]: <https://www.roboticsproceedings.org/rss22/p030.html>
[ch3ref02]: <https://journals.sagepub.com/doi/10.1177/0278364917739114>
[ch3ref04]: <https://arxiv.org/abs/2611.03648v1>
[ch3ref05]: <https://arxiv.org/abs/2609.18869>
[ch3ref06]: <https://proceedings.mlr.press/v305/yang25b.html>
[ch3ref06-code]: <https://github.com/yjy0625/mobipi>
[ch3ref06-project]: <https://mobipi.github.io/>
[ch3ref07]: <https://proceedings.mlr.press/v306/zhang26ip.html>
[ch3ref08]: <https://arxiv.org/abs/2611.03584v1>
[ch3ref09]: <https://arxiv.org/abs/2609.15976>
[ch3ref09-project]: <https://messymem.github.io/>
[ch3ref13]: <https://proceedings.mlr.press/v305/jiang25b.html>
[ch3ref13-code]: <https://github.com/behavior-robot-suite/brs-algo>
[ch3ref13-project]: <https://behavior-robot-suite.github.io/>
[ch3ref15]: <https://doi.org/10.1109/TPAMI.2025.3553454>
[ch3ref15-code]: <https://github.com/m2diffuser/M2Diffuser>
[ch3ref15-project]: <https://m2diffuser.github.io/>
[ch3ref17]: <https://openaccess.thecvf.com/content/CVPR2024/html/Uppal_SPIN_Simultaneous_Perception_Interaction_and_Navigation_CVPR_2024_paper.html>
[ch3ref18]: <https://doi.org/10.1109/LRA.2026.3653320>
[ch3ref18-project]: <https://ego-moma.github.io/>
[ch3ref19]: <https://arxiv.org/abs/2611.00734v1>
[ch3ref19-project]: <https://most-vla.github.io/>
[ch3ref19-dataset]: <https://huggingface.co/datasets/diqihe666/robocasa_long>
[ch3ref21]: <https://arxiv.org/abs/2608.01381v2>
[ch3ref23]: <https://proceedings.mlr.press/v270/wu25a.html>
[ch3ref23-code]: <https://github.com/jimmyyhwu/tidybot2>
[ch3ref23-project]: <https://tidybot2.github.io/>
[ch3ref28]: <https://wbmpc.github.io/static/pdfs/paper.pdf>
[ch3ref28-project]: <https://wbmpc.github.io/>
[ch3ref29]: <https://doi.org/10.1109/IROS47612.2022.9981779>
[ch3ref31]: <https://doi.org/10.1109/LRA.2025.3551230>
[ch3ref31-code]: <https://github.com/locomanip-duet/RoboDuet>
[ch3ref31-project]: <https://locomanip-duet.github.io/>
[ch3ref34]: <https://arxiv.org/abs/2610.01612v1>
[ch3v15source1]: <https://www.roboticsproceedings.org/rss21/p070.html>
[ch3v15source2]: <https://www.science.org/doi/10.1126/scirobotics.aed4592>
[ch3v15source2-code]: <https://github.com/NVlabs/GR00T-WholeBodyControl>
[ch3v15source2-project]: <https://nvlabs.github.io/GEAR-SONIC/>
[ch3v2ref165]: <https://arxiv.org/abs/2610.15572>
[ch3v2ref166]: <https://arxiv.org/abs/2610.03476>
[ch3v2ref169]: <https://arxiv.org/abs/2609.34199v3>
[ch3v2ref169-project]: <https://wb-wam.github.io/>
[ch3v2ref170]: <https://arxiv.org/abs/2610.30044v1>
[ch3v2ref171]: <https://research.nvidia.com/labs/gear/gr00t-2/>
[ch3v2ref174]: <https://arxiv.org/abs/2610.28480>
[ch3v2ref174-project]: <https://supermimic.github.io/>
[ch3v2ref178]: <https://arxiv.org/abs/2610.09117v2>
[ch3v2ref179]: <https://arxiv.org/abs/2510.05070>
[ch3v2ref179-code]: <https://github.com/amazon-far/ResMimic>
[ch3v2ref179-project]: <https://resmimic.github.io/>
[ch3v2ref180]: <https://arxiv.org/abs/2610.20998v1>
[ch3v2ref181]: <https://arxiv.org/abs/2610.19600v1>
[ch3v2ref183]: <https://arxiv.org/abs/2611.08039>
[ch3v2ref184]: <https://arxiv.org/abs/2606.06493v4>
[ch3v2ref185]: <https://arxiv.org/abs/2609.22538>
[ch3v2ref186]: <https://arxiv.org/abs/2611.04080v1>
[ch3v2ref190]: <https://arxiv.org/abs/2610.11283v1>
[ch3v2ref191]: <https://arxiv.org/abs/2609.39388v1>
[ch3v2ref192]: <https://arxiv.org/abs/2608.17027v2>
[ch3v2ref192-project]: <https://orayyan.com/fetchman>
[ch3v2ref199]: <https://arxiv.org/abs/2610.08970v1>
[ch3v2ref200]: <https://openaccess.thecvf.com/content/CVPR2026/html/Qi_Humanoid_Generative_Pre-Training_for_Zero-Shot_Motion_Tracking_CVPR_2026_paper.html>
[ch3v2ref201]: <https://arxiv.org/abs/2609.36151>
[cheang2025gr3]: <https://arxiv.org/abs/2507.15493>
[cheang2025gr3-project]: <https://seed.bytedance.com/en/GR3/>
[chen2025acdit]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/5c6c63b7ec141825ff1327563e699f76-Abstract-Conference.html>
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
[cheng2026context]: <https://arxiv.org/abs/2609.19138>
[cheng2026gigabrainwbc]: <https://arxiv.org/abs/2608.18234>
[cheng2026gigabrainwbc-project]: <https://shepherd1226.github.io/gigabrain-wbc-0.5/>
[chu2026openrua]: <https://arxiv.org/abs/2610.02459v1>
[ciebielski2025task]: <https://doi.org/10.1109/Humanoids65713.2025.11203197>
[cousineau2025atlaslbm]: <https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/>
[cui2026pilot]: <https://doi.org/10.1109/TIE.2026.3718165>
[currentdojo2026]: <https://current-robotics.com/blog/currentdojo>
[cybowaiter2026]: <https://arxiv.org/abs/2603.10675v1>
[deepmind2026geminirobotics2]: <https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/>
[dexmal2026dm05]: <https://github.com/dexmal/dexbotic/blob/main/docs/DM05.md>
[dexmal2026dm05-code]: <https://github.com/dexmal/opendm>
[dexmal2026dm05-project]: <https://dev.dexmal.com/product/dm05>
[dietrich2016justin]: <https://portal.fis.tum.de/en/publications/whole-body-impedance-control-of-wheeled-mobile-manipulators-stabi/>
[diligent2024moxielevators]: <https://www.diligentrobots.com/press/moxi-reaches-milestone-of-100000-autonomous-elevator-rides-in-hospitals>
[diligentMoxi]: <https://www.diligentrobots.com/moxi/>
[do2026crossbfm]: <https://arxiv.org/abs/2609.38087>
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
[fourgrowersGR100]: <https://fourgrowers.com/products/>
[fu2023deepwholebody]: <https://proceedings.mlr.press/v205/fu23a.html>
[fu2025humanplus]: <https://proceedings.mlr.press/v270/fu25a.html>
[fu2025mobilealoha]: <https://proceedings.mlr.press/v270/fu25b.html>
[fu2025mobilealoha-code]: <https://github.com/MarkFzp/act-plus-plus>
[fu2025mobilealoha-hardware]: <https://github.com/MarkFzp/mobile-aloha>
[fu2025mobilealoha-project]: <https://mobile-aloha.github.io/>
[fu2025mobilealoha-dataset]: <https://drive.google.com/drive/folders/1FP5eakcxQrsHyiWBRDsMRvUfSxeykiDc>
[galaxeaG05fulfillment]: <https://www.galaxea-ai.com/en/productivitydetail.html>
[galbot2026astratennis]: <https://www.prnewswire.com/news-releases/worlds-first-autonomous-humanoid-tennis-match-galbot-robots-complete-100-consecutive-rallies-302857810.html>
[galbotAstraBrain]: <https://www.galbot.com/about/>
[galbotG1]: <https://galbot.com/g1/>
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
[gu2024conceptgraphs]: <https://arxiv.org/abs/2309.16650>
[gu2026humanoid]: <https://doi.org/10.1109/TMECH.2025.3579247>
[gu2026r2w]: <https://arxiv.org/abs/2611.31098>
[guan2026sigma0]: <https://arxiv.org/abs/2612.23701>
[guo2026fastrua]: <https://arxiv.org/abs/2612.06021v3>
[guo2026wanda]: <https://arxiv.org/abs/2607.13154>
[guo2026wanda-project]: <https://wanda.lecar-lab.org/>
[guo2026wanda-dataset]: <https://huggingface.co/datasets/LeCAR-Lab/Wanda>
[ha2025umionlegs]: <https://proceedings.mlr.press/v270/ha25a.html>
[ha2025umionlegs-code]: <https://github.com/real-stanford/umi-on-legs>
[ha2025umionlegs-project]: <https://umi-on-legs.github.io/>
[hachijo2024construction]: <https://www.iaarc.org/publications/2024_proceedings_of_the_41st_isarc_lille_france/development_of_autonomous_robots_for_construction.html>
[he2024hover]: <https://arxiv.org/abs/2410.21229>
[hexagon2026aeon]: <https://hexagon.com/about/news-media/press-releases/2026/hexagon-schaeffler-deploy-aeon-humanoids-across-global-factory-network>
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
[kaelbling2013integrated]: <https://journals.sagepub.com/doi/10.1177/0278364913484072>
[kapusta2019bedside]: <https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0221854>
[kawaharazuka2025vla]: <https://ieeexplore.ieee.org/document/11164279>
[khatib1999mobile]: <https://www.sciencedirect.com/science/article/pii/S0921889098000670>
[kinetix2026smash]: <https://doi.org/10.1109/TRO.2026.3734282>
[kinetix2026smash-project]: <https://mmlab.hk/Smash/>
[li2017trina]: <https://doi.org/10.1109/ICRA.2017.7989411>
[li2026bfmzero]: <https://proceedings.iclr.cc/paper_files/paper/2026/hash/80b677bb4d17f77220be88e1d1fdebde-Abstract-Conference.html>
[li2026flore]: <https://arxiv.org/abs/2610.35862>
[li2026polymorphwbc]: <https://arxiv.org/abs/2611.15117v1>
[liang2023codeaspolicies]: <https://ieeexplore.ieee.org/abstract/document/10160591/authors>
[liang2023codeaspolicies-code]: <https://github.com/google-research/google-research/tree/master/code_as_policies>
[liang2023codeaspolicies-project]: <https://code-as-policies.github.io/>
[liao2026beyondmimic]: <https://doi.org/10.1126/scirobotics.adx8924>
[liao2026genieenvisioner]: <https://openreview.net/pdf?id=fHLtSxDFKC>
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
[liu2026agenthoi]: <https://arxiv.org/abs/2612.07435>
[liu2026holomotion2]: <https://arxiv.org/abs/2611.41643>
[liu2026holomotion2-project]: <https://horizonrobotics.github.io/robot_lab/holomotion_2/>
[liu2026nav2manip]: <https://arxiv.org/abs/2612.20732>
[liu2026opt2vla]: <https://arxiv.org/abs/2609.23968>
[liu2026robomatch]: <https://arxiv.org/abs/2509.08522>
[liu2026robomatch-project]: <https://robomatch.github.io/>
[liu2026supervisualmimic]: <https://arxiv.org/abs/2612.23596>
[lu2026nablamimic]: <https://arxiv.org/abs/2610.41654>
[lynch2017modernrobotics]: <https://www.cambridge.org/core/books/modern-robotics/57C3BB1C6D5CB40320FA96E5FA3BCEC6>
[lynch2017modernrobotics-code]: <https://github.com/NxRLab/ModernRobotics>
[lynch2017modernrobotics-project]: <https://modernrobotics.northwestern.edu/>
[m4m]: <https://arxiv.org/abs/2611.25366v1>
[ma2022combining]: <https://www.research-collection.ethz.ch/items/08061315-8bd3-4a1f-b3db-d6697f584881>
[ma2026decowam]: <https://arxiv.org/abs/2608.20114>
[mindon2026mind0]: <https://www.mindon.tech/blog/mind-0/>
[mmencbeast]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/fc75cfcec16170f2b54d00283c739928-Abstract-Conference.html>
[mmencodingbicat]: <https://arxiv.org/abs/2611.23499v1>
[mmencodingclam]: <https://www.czemp.in/publication/clam/>
[mmencodingcomo]: <https://openaccess.thecvf.com/content/CVPR2026/papers/Yang_CoMo_Learning_Continuous_Latent_Motion_from_Internet_Videos_for_Scalable_CVPR_2026_paper.pdf>
[mmencodinggala]: <https://arxiv.org/abs/2609.21948v1>
[mmencodingjala]: <https://openaccess.thecvf.com/content/CVPR2026/html/Luo_Joint-Aligned_Latent_Action_Towards_Scalable_VLA_Pretraining_in_the_Wild_CVPR_2026_paper.html>
[mmencodinglaof]: <https://openaccess.thecvf.com/content/CVPR2026/html/Bu_LAOF_Robust_Latent_Action_Learning_with_Optical_Flow_Constraints_CVPR_2026_paper.html>
[mmencodingroat]: <https://arxiv.org/abs/2612.00919v2>
[mmencodingrynn]: <https://arxiv.org/abs/2610.34356v2>
[mmencrtc]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/300ccb2187dedd4edcc07f7e76d8e553-Abstract-Conference.html>
[mmFetchDrawer]: <https://maniskill.readthedocs.io/en/latest/api/mani_skill/envs/tasks/mobile_manipulation/open_cabinet_drawer/index.html>
[mmGaoLadder]: <https://arxiv.org/abs/2611.16374>
[mmGenesisContact]: <https://genesis-world.readthedocs.io/en/v1.4.5/api_reference/engine/entity/rigid_entity/rigid_entity.html>
[mmHeASAP]: <https://doi.org/10.15607/RSS.2025.XXI.066>
[mmHeViral]: <https://arxiv.org/abs/2511.15200>
[mmReplayDocs]: <https://maniskill.readthedocs.io/en/latest/user_guide/datasets/replay.html>
[mmTaoMS3]: <https://doi.org/10.15607/RSS.2025.XXI.021>
[mmXueDoor]: <https://openaccess.thecvf.com/content/CVPR2026/html/Xue_Opening_the_Sim-to-Real_Door_for_Humanoid_Pixel-to-Action_Policy_Transfer_CVPR_2026_paper.html>
[nai2026wholebodyumi]: <https://arxiv.org/abs/2609.22829v2>
[nambiappan2022mina]: <https://www.mdpi.com/2227-7080/10/2/41>
[nav4manip]: <https://arxiv.org/abs/2611.34655v2>
[neura2026wheels]: <https://neura-robotics.com/nvidia-gtc-berlin-2026-recap/>
[new25arxiv210411181]: <https://openaccess.thecvf.com/content/ICCV2021/html/Kwon_H2O_Two_Hands_Manipulating_Objects_for_First_Person_Interaction_Recognition_ICCV_2021_paper.html>
[new25arxiv220312601]: <https://proceedings.mlr.press/v205/nair23a.html>
[new25arxiv221000030]: <https://openreview.net/forum?id=YJ7o2wetJ2>
[new25arxiv221000030-project]: <https://sites.google.com/view/vip-rl/>
[new25arxiv221204498]: <https://proceedings.mlr.press/v205/shaw23a.html>
[new25arxiv230504866]: <https://www.roboticsproceedings.org/rss19/p049.html>
[new25arxiv230709955]: <https://proceedings.mlr.press/v229/xu23a.html>
[new25arxiv240100025]: <https://www.roboticsproceedings.org/rss20/p092.html>
[new25arxiv240307869]: <https://arxiv.org/abs/2403.07869>
[new25arxiv240501527]: <https://doi.org/10.1007/978-3-031-73116-7_18>
[new25arxiv240609905]: <https://doi.org/10.1007/978-3-031-72691-0_25>
[new25arxiv240707788]: <https://proceedings.mlr.press/v270/chernyadev25a.html>
[new25arxiv240707788-project]: <https://chernyadev.github.io/bigym/>
[new25arxiv240915095]: <https://doi.org/10.1109/LRA.2025.3540582>
[new25arxiv241007554]: <https://ieeexplore.ieee.org/abstract/document/11128061/authors>
[new25arxiv241020927]: <https://proceedings.neurips.cc/paper_files/paper/2024/hash/8e6f3d53b2bef98fce17e699557f5f11-Abstract-Conference.html>
[new25arxiv241119167]: <https://openaccess.thecvf.com/content/CVPR2025/html/Banerjee_HOT3D_Hand_and_Object_Tracking_in_3D_from_Egocentric_Multi-View_CVPR_2025_paper.html>
[new25arxiv241119167-dataset]: <https://facebookresearch.github.io/hot3d/>
[new25arxiv250102973]: <https://openaccess.thecvf.com/content/CVPR2025/html/Zhang_HaWoR_World-Space_Hand_Motion_Reconstruction_from_Egocentric_Videos_CVPR_2025_paper.html>
[new25arxiv250506111]: <https://www.roboticsproceedings.org/rss21/p014.html>
[new25arxiv250507813]: <https://www.roboticsproceedings.org/rss21/p075.html>
[new25arxiv250507813-project]: <https://dexwild.github.io/>
[new25arxiv250601941]: <https://arxiv.org/abs/2506.01941>
[new25arxiv250601941-project]: <https://freetacman.github.io/>
[new25arxiv250719817]: <https://doi.org/10.1109/IROS60139.2025.11246626>
[new25arxiv250809976]: <https://doi.org/10.1109/ICRA57385.2026.11696751>
[new25arxiv250809976-project]: <https://masquerade-robot.github.io/>
[new25arxiv250926633]: <https://ieeexplore.ieee.org/abstract/document/11696487>
[new25arxiv251018316]: <https://openreview.net/pdf?id=bGPDviEtZ1>
[new25arxiv251018316-project]: <https://momagen.github.io/>
[new25arxiv251211988]: <https://openaccess.thecvf.com/content/CVPR2026/html/Xie_CARI4D_Category_Agnostic_4D_Reconstruction_of_Human-Object_Interaction_CVPR_2026_paper.html>
[new25arxiv251224653]: <https://arxiv.org/abs/2512.24653v3>
[new25arxiv251224653-project]: <https://log2r.github.io/RoboMIND2.0/>
[new25arxiv251224653-dataset]: <https://modelscope.cn/datasets/X-Humanoid/RoboMIND2.0/>
[new25arxiv260211150]: <https://arxiv.org/abs/2602.11150v1>
[new25arxiv260316861]: <https://arxiv.org/abs/2603.16861v3>
[new25arxiv260316861-project]: <https://allenai.github.io/MolmoBot/>
[new25arxiv260522283]: <https://proceedings.mlr.press/v306/li26ay.html>
[new25arxiv260614752]: <https://arxiv.org/abs/2606.14752v2>
[new25arxiv260617846]: <https://arxiv.org/abs/2606.17846v2>
[new25arxiv260630988]: <https://arxiv.org/abs/2606.30988v4>
[new25arxiv260713472]: <https://arxiv.org/abs/2607.13472v2>
[new25arxiv260713472-dataset]: <https://egohtr.github.io/>
[new25arxiv260714183]: <https://arxiv.org/abs/2607.14183v2>
[new25arxiv260714183-code]: <https://github.com/ant-research/Open-AoE>
[new25arxiv260725895]: <https://arxiv.org/abs/2607.25895v1>
[new25arxiv260725895-project]: <https://cloud.simpleai.tech/simple-world-lab/hifi-umi/>
[new25arxiv260811739]: <https://arxiv.org/abs/2608.11739v1>
[new25arxiv260811739-project]: <https://opengalaxea.github.io/G05/>
[new25arxiv260826058]: <https://arxiv.org/abs/2608.26058v1>
[new25arxiv260924059]: <https://arxiv.org/abs/2609.24059v1>
[new25arxiv261008381]: <https://arxiv.org/abs/2610.08381v1>
[new25arxiv261010288]: <https://arxiv.org/abs/2610.10288v4>
[new25arxiv261012558]: <https://arxiv.org/abs/2610.12558v1>
[new25arxiv261110994]: <https://arxiv.org/abs/2611.10994v1>
[new25arxiv261110994-dataset]: <https://bitrobot-foundation.github.io/robomocap/>
[new25walloss]: <https://x2robot.com/blogs/wall-oss-1-en/>
[nvidia2026cosmos3]: <https://arxiv.org/abs/2606.02800>
[nvidia2026cosmos3-project]: <https://research.nvidia.com/labs/cosmos-lab/cosmos3/>
[nvidia2026gr00tn17]: <https://huggingface.co/nvidia/GR00T-N1.7-3B>
[nvidia2026gr00tn17-project]: <https://huggingface.co/blog/nvidia/gr00t-n1-7>
[nvidia2026gr00tn17g1]: <https://huggingface.co/nvidia/GR00T-E2E-Reference-Workflow-SIM-G1-N1.7-AppletoPlate-Model>
[nvidiaIsaacSimWeb]: <https://developer.nvidia.com/isaac/sim/>
[okibo2025pci]: <https://www.prnewswire.com/news-releases/okibo-and-pci-team-up-on-netflix-house-project-in-pennsylvania-302513425.html>
[okiboConstruction]: <https://okibo.com/applications/>
[okiboWallPainting]: <https://okibo.com/applications/wall-painting-robot/>
[onex2025redwood]: <https://www.1x.tech/discover/redwood-ai>
[openai2026skydive]: <https://openai.com/index/meet-skydive/>
[owmmagent]: <https://proceedings.neurips.cc/paper_files/paper/2025/hash/bc97207e3979d1cc23109db0be0e8ed2-Abstract-Conference.html>
[owmmagent-code]: <https://github.com/HHYHRHY/OWMM-Agent>
[owmmagent-project]: <https://hhyhrhy.github.io/owmm-agent-project/>
[PAMMData26]: <https://huggingface.co/datasets/pamm-project/pamm-franka-simulation>
[parada2026geminirobotics25]: <https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/>
[pi07_2026]: <https://arxiv.org/abs/2604.15483>
[pi07_2026-project]: <https://www.pi.website/blog/pi07>
[pi2025pi05]: <https://proceedings.mlr.press/v305/black25a.html>
[pi2025pi05-code]: <https://github.com/Physical-Intelligence/openpi>
[pi2025pi05-project]: <https://www.pi.website/blog/pi05>
[pi2026pi1]: <https://www.pi.website/download/pi1.pdf>
[pickle2026technology]: <https://www.picklerobot.com/technology>
[pieri2026plami]: <https://arxiv.org/abs/2612.19034v1>
[pudu2025flashbotarm]: <https://www.pudurobotics.com/about/news/67e91a635ecba100435c836d>
[qiu2025orb]: <https://ieeexplore.ieee.org/abstract/document/11163954>
[rahman2026quadruped]: <https://doi.org/10.1109/ACCESS.2026.3672605>
[RCLongData26]: <https://huggingface.co/datasets/diqihe666/robocasa_long>
[realbench]: <https://link.springer.com/chapter/10.1007/978-3-032-37422-6_36>
[realbench-code]: <https://github.com/Sage-PhysicalAI/REAL>
[ren2026any2act]: <https://arxiv.org/abs/2611.32353>
[ren2026atlas]: <https://arxiv.org/abs/2611.39194>
[rewardai2026om1]: <https://www.rewardai.com/blog/OM-1/>
[rf250611916]: <https://arxiv.org/abs/2506.11916>
[rf250611916-project]: <https://mimicrobotics.github.io/mimic-one/>
[rf251117001]: <https://arxiv.org/abs/2511.17001v2>
[rf260617200]: <https://arxiv.org/abs/2606.17200v1>
[rf260705396]: <https://arxiv.org/abs/2607.05396v1>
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
[sec41arxiv261018835]: <https://arxiv.org/abs/2610.18835>
[sec41arxiv261210702]: <https://arxiv.org/abs/2612.10702>
[sec41arxiv261221978]: <https://arxiv.org/abs/2612.21978>
[sec41arxiv261223185]: <https://arxiv.org/abs/2612.23185>
[sec41arxiv261228251]: <https://arxiv.org/abs/2612.28251>
[sec41chen2026risc3d]: <https://arxiv.org/abs/2612.18343>
[sec41he2025omnih2o]: <https://proceedings.mlr.press/v270/he25b.html>
[sec41huang2026soma]: <https://proceedings.mlr.press/v306/huang26bh.html>
[sec41huang2026steadytray]: <https://arxiv.org/abs/2603.10306v1>
[sec41kaifosh2025neuromotor]: <https://doi.org/10.1038/s41586-025-09255-w>
[sec41ma2026humanvideos]: <https://arxiv.org/abs/2604.27621v1>
[sec41nvidia2026agentsim]: <https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/>
[sec41palgamepad]: <https://docs.pal-robotics.com/sdk-dev/management/gamepad>
[sec41ren2026real2gym]: <https://arxiv.org/abs/2609.37089>
[sec41saggio2025glove]: <https://doi.org/10.3390/bios15100640>
[sec41salter2024emg2pose]: <https://proceedings.neurips.cc/paper_files/paper/2024/hash/64f8884f6ba3d9ace5bb647c4f917896-Abstract-Datasets_and_Benchmarks_Track.html>
[sec41xia2026sage]: <https://arxiv.org/abs/2602.10116>
[sec41xu2026aha3d]: <https://arxiv.org/abs/2612.15487>
[sec41ye2026pyramid]: <https://arxiv.org/abs/2607.24744v3>
[sec41zhao2026halomi]: <https://arxiv.org/abs/2606.18772>
[sec42han2026champ]: <https://arxiv.org/abs/2611.30449v2>
[sec42liu2025rdt]: <https://proceedings.iclr.cc/paper_files/paper/2025/hash/49f80e4d2471ad4f2edf4f5f1ab62339-Abstract-Conference.html>
[sec42liu2025rdt-code]: <https://github.com/thu-ml/RoboticsDiffusionTransformer>
[sec42liu2025rdt-project]: <https://rdt-robotics.github.io/rdt-robotics/>
[sec42zhang2026bsp]: <https://arxiv.org/abs/2611.22713v1>
[sec45mobilealohacode]: <https://github.com/MarkFzp/mobile-aloha/blob/739ff73a3c34520dc42e55d44c77380b367f9200/aloha_scripts/record_episodes.py>
[sec45rdtagilexcode]: <https://github.com/thu-ml/RoboticsDiffusionTransformer/blob/c15486674f6e6bc4599642c4f6f15e03ddd3d23c/scripts/agilex_model.py>
[sec45rdtstatecode]: <https://github.com/thu-ml/RoboticsDiffusionTransformer/blob/c15486674f6e6bc4599642c4f6f15e03ddd3d23c/configs/state_vec.py>
[sec4baik2026simvla]: <https://arxiv.org/abs/2610.11248v1>
[sec4baik2026simvla-project]: <https://kyounginbaik.github.io/simvla/>
[sec4brohan2022rt1]: <https://roboticsproceedings.org/rss19/p025.html>
[sec4brohan2022rt1-code]: <https://github.com/google-research/robotics_transformer>
[sec4brohan2022rt1-project]: <https://robotics-transformer1.github.io/>
[sec4cao2026holosoma]: <https://arxiv.org/abs/2611.40248v1>
[sec4cao2026narcissus]: <https://arxiv.org/abs/2612.26114>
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
[sec4engineai2026awakenhi]: <https://arxiv.org/abs/2611.26420>
[sec4engineai2026awakenhi-project]: <https://engineai-robotics.github.io/Awaken-HI/>
[sec4fan2023arctic]: <https://openaccess.thecvf.com/content/CVPR2023/papers/Fan_ARCTIC_A_Dataset_for_Dexterous_Bimanual_Hand-Object_Manipulation_CVPR_2023_paper.pdf>
[sec4fan2023arctic-dataset]: <https://arctic.is.tue.mpg.de/>
[sec4gonzalez2024visualservoing]: <https://www.mdpi.com/2218-6581/13/5/71>
[sec4grauman2022ego4d]: <https://openaccess.thecvf.com/content/CVPR2022/papers/Grauman_Ego4D_Around_the_World_in_3000_Hours_of_Egocentric_Video_CVPR_2022_paper.pdf>
[sec4grauman2022ego4d-dataset]: <https://ego4d-data.org/>
[sec4grauman2024egoexo4d]: <https://openaccess.thecvf.com/content/CVPR2024/papers/Grauman_Ego-Exo4D_Understanding_Skilled_Human_Activity_from_First-_and_Third-Person_Perspectives_CVPR_2024_paper.pdf>
[sec4hoque2025egodex]: <https://openreview.net/forum?id=FFxkFMU89E>
[sec4hoque2025egodex-code]: <https://github.com/apple/ml-egodex>
[sec4huang2026mobileumi]: <https://arxiv.org/abs/2605.20894v1>
[sec4jang2026wtumi]: <https://arxiv.org/abs/2606.13232>
[sec4jang2026wtumi-project]: <https://wt-umi.github.io/WTUMI/>
[sec4jauhri2024actpermoma]: <https://ieeexplore.ieee.org/document/10610714/>
[sec4jauhri2024actpermoma-project]: <https://sites.google.com/view/actpermoma>
[sec4kim2025openvla]: <https://proceedings.mlr.press/v270/kim25c.html>
[sec4kim2025openvla-code]: <https://github.com/openvla/openvla>
[sec4kim2025openvla-project]: <https://openvla.github.io/>
[sec4kim2025parahome]: <https://openaccess.thecvf.com/content/CVPR2025/papers/Kim_ParaHome_Parameterizing_Everyday_Home_Activities_Towards_3D_Generative_Modeling_of_CVPR_2025_paper.pdf>
[sec4kim2025parahome-dataset]: <https://jlogkim.github.io/parahome/>
[sec4kumar2026momasplat]: <https://arxiv.org/abs/2611.08372v1>
[sec4lambda02026]: <https://arxiv.org/abs/2610.18950v2>
[sec4li2023behavior1k]: <https://proceedings.mlr.press/v205/li23a>
[sec4li2023behavior1k-code]: <https://github.com/StanfordVL/BEHAVIOR-1K>
[sec4li2023behavior1k-benchmark]: <https://behavior.stanford.edu/>
[sec4li2025clone]: <https://proceedings.mlr.press/v305/li25h.html>
[sec4li2026omega0]: <https://arxiv.org/abs/2608.06375v2>
[sec4li2026omega0-project]: <https://gentlefress.github.io/OMEGA-0_page/>
[sec4liu2022hoi4d]: <https://openaccess.thecvf.com/content/CVPR2022/papers/Liu_HOI4D_A_4D_Egocentric_Dataset_for_Category-Level_Human-Object_Interaction_CVPR_2022_paper.pdf>
[sec4liu2022hoi4d-dataset]: <https://hoi4d.github.io/>
[sec4liu2025dynamem]: <https://ieeexplore.ieee.org/abstract/document/11127619>
[sec4liu2025dynamem-project]: <https://dynamem.github.io/>
[sec4liu2026incom]: <https://arxiv.org/abs/2602.23024>
[sec4liu2026incom-code]: <https://github.com/liujiahao2077/InCoM>
[sec4liu2026incom-project]: <https://liujiahao2077.github.io/InCoM.github.io/>
[sec4liu2026pixelumi]: <https://arxiv.org/abs/2611.03647v1>
[sec4liu2026rdt2]: <https://proceedings.mlr.press/v306/liu26bx.html>
[sec4liu2026umr]: <https://arxiv.org/abs/2609.34256v2>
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
[sec4pertsch2025fast-project]: <https://www.pi.website/research/fast>
[sec4sener2022assembly101]: <https://openaccess.thecvf.com/content/CVPR2022/papers/Sener_Assembly101_A_Large-Scale_Multi-View_Video_Dataset_for_Understanding_Procedural_Activities_CVPR_2022_paper.pdf>
[sec4sener2022assembly101-dataset]: <https://assembly-101.github.io/>
[sec4vonhartz2025msg]: <https://arxiv.org/abs/2509.24956>
[sec4wang2026embodiedgenv2]: <https://arxiv.org/abs/2607.07459>
[sec4wang2026mof]: <https://arxiv.org/abs/2607.11884>
[sec4wang2026mof-code]: <https://github.com/pointW/mofpo>
[sec4wang2026mof-project]: <https://mofpo.github.io/>
[sec4xiaomi2026robotics1]: <https://arxiv.org/abs/2607.15330v2>
[sec4xiaomi2026robotics1-code]: <https://github.com/XiaomiRobotics/Xiaomi-Robotics-1>
[sec4xiaomi2026robotics1-project]: <https://robotics.xiaomi.com/xiaomi-robotics-1.html>
[sec4yang2026panovla]: <https://arxiv.org/abs/2608.02257v1>
[sec4ye2025lapa]: <https://proceedings.iclr.cc/paper_files/paper/2025/hash/45d74e190008c7bff2845ffc8e3facd3-Abstract-Conference.html>
[sec4yu2026egomi]: <https://doi.org/10.1109/ICRA57385.2026.11696886>
[sec4zeng2025activeumi]: <https://doi.org/10.1109/ICRA57385.2026.11696372>
[sec4zhao2023act]: <https://www.roboticsproceedings.org/rss19/p016.html>
[sec4zhao2023act-code]: <https://github.com/tonyzhaozh/act>
[sec4zhao2023act-project]: <https://tonyzhaozh.github.io/aloha/>
[sec4zhao2026agile]: <https://arxiv.org/abs/2603.20147v1>
[sec4zhou2026dexroam]: <https://arxiv.org/abs/2609.35761>
[sec4zhou2026dexroam-code]: <https://github.com/zhourui9813/DexRoam-Policy-Training>
[sec4zhou2026dexroam-project]: <https://dexroam.github.io/>
[sec4zhu2026geohat]: <https://arxiv.org/abs/2606.13394v2>
[sec4zitkovich2023rt2]: <https://proceedings.mlr.press/v229/zitkovich23a>
[sec4zitkovich2023rt2-project]: <https://robotics-transformer2.github.io/>
[sec5chen2026humego]: <https://arxiv.org/abs/2610.31166v2>
[sec5chen2026humego-code]: <https://github.com/crystalccy1/MemoryBeforeGoal>
[sec5chen2026humego-benchmark]: <https://memory-before-goal.github.io/>
[sec5chen2026robocasamem]: <https://arxiv.org/abs/2611.06475v1>
[sec5chen2026robocasamem-code]: <https://github.com/SiHhangChen/RoboCasa-Mem>
[sec5chen2026robocasamem-project]: <https://sihhangchen.github.io/RoboCasa-Mem/>
[sec5fu2026humano]: <https://arxiv.org/abs/2611.41337v1>
[sec5fu2026humano-code]: <https://github.com/Symbiosis-Robotics/HUMANO>
[sec5fu2026humano-project]: <https://symbiosis-robotics.github.io/HUMANO/>
[sec5gao2026ebench]: <https://arxiv.org/abs/2606.18239v3>
[sec5gao2026ebench-code]: <https://github.com/Sage-PhysicalAI/EBench>
[sec5gao2026ebench-project]: <https://sage-physicalai.github.io/EBench-home/>
[sec5gao2026ebench-benchmark]: <https://internrobotics.github.io/EBench-home/>
[sec5guo2026humanoiddojo]: <https://arxiv.org/abs/2612.11989v1>
[sec5guo2026humanoiddojo-code]: <https://github.com/HumanoidDojo/HumanoidDojo-Benchmark>
[sec5guo2026humanoiddojo-project]: <https://humanoiddojo.github.io/>
[sec5jaafar2024lambda]: <https://arxiv.org/abs/2412.05313>
[sec5jaafar2024lambda-code]: <https://github.com/h2r/LAMBDA>
[sec5jaafar2024lambda-project]: <https://lambdabenchmark.github.io/>
[sec5jauhri2026wholemoma]: <https://arxiv.org/abs/2604.12509v1>
[sec5li2026rmmbench]: <https://arxiv.org/abs/2610.05414>
[sec5li2026rmmbench-code]: <https://github.com/mxxq-stack/RMMBench>
[sec5li2026rmmbench-benchmark]: <https://mxxq-stack.github.io/rmmbench-project/>
[sec5long2026qlmbench]: <https://arxiv.org/abs/2611.24011v1>
[sec5luo2026supersonic]: <https://nvlabs.github.io/SuperSONIC/SuperSONIC_v0.pdf>
[sec5luo2026supersonic-project]: <https://nvlabs.github.io/SuperSONIC/>
[sec5nasiriany2026robocasa365]: <https://proceedings.iclr.cc/paper_files/paper/2026/hash/a05003fdb1e9562ab0c0a9719ea4de10-Abstract-Conference.html>
[sec5nasiriany2026robocasa365-code]: <https://github.com/robocasa/robocasa>
[sec5nasiriany2026robocasa365-project]: <https://robocasa.ai/>
[sec5sferrazza2024humanoidbench]: <https://www.roboticsproceedings.org/rss20/p061.html>
[sec5sferrazza2024humanoidbench-code]: <https://github.com/carlosferrazza/humanoid-bench>
[sec5sferrazza2024humanoidbench-benchmark]: <https://humanoid-bench.github.io/>
[sec5shukla2025maniskillhab]: <https://proceedings.iclr.cc/paper_files/paper/2025/hash/27aa3a0e6d63db269977bb2df5607cb8-Abstract-Conference.html>
[sec5shukla2025maniskillhab-code]: <https://github.com/arth-shukla/mshab>
[sec5shukla2025maniskillhab-benchmark]: <https://arth-shukla.github.io/mshab/>
[sec5song2026pamm]: <https://arxiv.org/abs/2612.02116v1>
[sec5song2026pamm-project]: <https://hcplab-sysu.github.io/PAMM/>
[sec5song2026pamm-dataset]: <https://huggingface.co/datasets/pamm-project/pamm-franka-simulation>
[sec5sun2026maniparena]: <https://arxiv.org/abs/2603.28545v2>
[sec5sun2026maniparena-code]: <https://github.com/maniparena/maniparena-repo>
[sec5sun2026maniparena-project]: <https://maniparena.com/>
[sec5sun2026maniparena-dataset]: <https://huggingface.co/datasets/ManipArena/maniparena-dataset>
[sec5volovikov2026mikasarobommm]: <https://arxiv.org/abs/2611.41642v1>
[sec5volovikov2026mikasarobommm-code]: <https://github.com/jezvgg/MIKASA-Robo-MMM>
[sec5volovikov2026mikasarobommm-project]: <https://mikasa-robo-mmm.github.io/>
[sec5wang2026humanoidarena]: <https://arxiv.org/abs/2606.17833v1>
[sec5wang2026humanoidarena-project]: <https://humanoidarena.github.io/>
[sec5wang2026locomanilab]: <https://arxiv.org/abs/2610.30876v4>
[sec5wang2026locomanilab-code]: <https://github.com/Gamma-Robot/LocoManiLab>
[sec5wang2026locomanilab-project]: <https://locomanilab.github.io/>
[sec5wang2026mobilemanibench]: <https://link.springer.com/chapter/10.1007/978-3-032-37359-5_14>
[sec5wang2026mobilemanibench-code]: <https://github.com/DexHand/MobileManiBench>
[sec5wang2026mobilemanibench-project]: <https://dexhand.github.io/MobileManiBench/>
[sec5wang2026odyssey]: <https://ojs.aaai.org/index.php/AAAI/article/download/38927/42889>
[sec5wei2026simple]: <https://arxiv.org/abs/2606.08278v2>
[sec5wei2026simple-code]: <https://github.com/physical-superintelligence-lab/SIMPLE>
[sec5wei2026simple-project]: <https://psi-lab.ai/SIMPLE/>
[sec5yang2026zerohlm]: <https://arxiv.org/abs/2610.35075v1>
[sec5yang2026zerohlm-project]: <https://young-bit.github.io/zero-hlm/>
[sec5yin2026robocoliseum]: <https://arxiv.org/abs/2611.27042v2>
[sec5zhang2025m3bench]: <https://arxiv.org/abs/2410.06678>
[sec5zhang2025m3bench-code]: <https://github.com/TooSchoolForCool/M3Bench>
[sec5zhang2025m3bench-project]: <https://zeyuzhang.com/papers/m3bench/>
[sec5zhang2026bigym2]: <https://arxiv.org/abs/2610.07594v3>
[sec5zhang2026bigym2-code]: <https://github.com/swirl-uk/BiGym2>
[sec5zhang2026bigym2-project]: <https://bigym2.github.io/>
[sec5zhang2026modesuite]: <https://doi.org/10.1109/LRA.2026.3683316>
[sec5zhang2026modesuite-code]: <https://github.com/carolzyy/MoDeSuite>
[sec5zhu2026locoman]: <https://arxiv.org/abs/2612.01678v2>
[sec5zhu2026locoman-code]: <https://github.com/LocoManBench/LocoMan>
[sec5zhu2026locoman-project]: <https://zhutengjie.github.io/LocoMan_page/>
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
[sec6jang2026humanoidtoolbench-benchmark]: <https://snu-pi.github.io/HumanoidToolBench/>
[sec6kachaev2025kitchenr]: <https://link.springer.com/article/10.1134/S1064562425700450>
[sec6mao2026robotagentbench]: <https://arxiv.org/abs/2610.34649v1>
[sec6mao2026robotagentbench-code]: <https://github.com/AetherLabsAI/RobotAgentBench>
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
[song2026rapid]: <https://arxiv.org/abs/2611.41658>
[spiritai2026spirit18]: <https://www.spirit-ai.com/research/spirit-v1-8>
[spiritai2026spirit18-code]: <https://github.com/Spirit-AI-Tech/spirit-v1.8>
[stanfordFiberOpticReplacement]: <https://src.stanford.edu/demo/fiber-optic-module-replacement>
[stretch2025dhl]: <https://group.dhl.com/en/media-relations/press-releases/2025/dhl-group-signs-mou-with-boston-dynamics-and-accelerates-cross-business-automation-strategy.html>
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
[tblagibotworldbeta2025]: <https://huggingface.co/datasets/agibot-world/AgiBotWorld-Beta>
[tblagibotworldbeta2025-code]: <https://github.com/OpenDriveLab/AgiBot-World>
[tblairoamoma5k2026]: <https://huggingface.co/datasets/airoa-org/airoa-moma-5k>
[tblattach2023]: <https://doi.org/10.1109/ICRA48891.2023.10160633>
[tblattach2023-dataset]: <https://www.tu-ilmenau.de/neurob/data-sets-code/attach-dataset>
[tblbehave2022]: <https://virtualhumans.mpi-inf.mpg.de/behave/>
[tblbonesseed2026]: <https://huggingface.co/datasets/bones-studio/seed>
[tblbrmdata2024]: <https://github.com/Louis-ZhangLe/BRMData>
[tblcaptaincook4d2024]: <https://captaincook4d.github.io/captain-cook/>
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
[tblegoverse2026]: <https://egoverse.ai/>
[tblenigma512024]: <https://fpv-iplab.github.io/ENIGMA-51/>
[tblfastumi100k2025]: <https://huggingface.co/datasets/IPEC-COMMUNITY/FastUMI_100k_lerobot>
[tblfastumi2024]: <https://huggingface.co/datasets/IPEC-COMMUNITY/FastUMI-Data>
[tblfpha2018]: <https://kcvl-kaist.github.io/FPHA/>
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
[tblindustreal2024]: <https://openaccess.thecvf.com/content/WACV2024/html/Schoonbeek_IndustReal_A_Dataset_for_Procedure_Step_Recognition_Handling_Execution_Errors_WACV_2024_paper.html>
[tblindustreal2024-dataset]: <https://github.com/TimSchoonbeek/IndustReal>
[tblintercap2022]: <https://intercap.is.tue.mpg.de/>
[tblmaniparena2026]: <https://huggingface.co/datasets/ManipArena/maniparena-dataset>
[tblmaniparena2026-project]: <https://maniparena.com/>
[tblmaniwav2024]: <https://maniwav.github.io/>
[tblmeccanoMultimodal2023]: <https://doi.org/10.1016/j.cviu.2023.103764>
[tblmeccanoMultimodal2023-dataset]: <https://iplab.dmi.unict.it/MECCANO/>
[tblmm302026]: <https://huggingface.co/datasets/Kivy/MM-30>
[tblnymeriaplus2026]: <https://arxiv.org/abs/2603.18496v1>
[tblnymeriaplus2026-code]: <https://github.com/facebookresearch/nymeria_dataset>
[tblnymeriaplus2026-dataset]: <https://explorer.projectaria.com/nymeria>
[tbloakink2022]: <https://github.com/oakink/OakInk>
[tbloakink2022-dataset]: <https://oakink.net/>
[tblomomo2023]: <https://lijiaman.github.io/projects/omomo/>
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
[tblsim260412565-dataset]: <https://huggingface.co/datasets/automoma/automoma-500k/blob/traj-500k/README.md>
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
[tblsimisaaclabarena2025]: <https://huggingface.co/datasets/nvidia/Arena-G1-Loco-Manipulation-Task/blob/main/README.md>
[tbltaco2024]: <https://github.com/leolyliu/TACO-Instructions>
[tbltaco2024-dataset]: <https://taco2024.github.io/>
[tbltacverse2026]: <https://huggingface.co/datasets/TacVerse/TacVerse>
[tbltasterob2025]: <https://taste-rob.github.io/>
[tbltouchinthewild2025]: <https://huggingface.co/datasets/binghaohuang-robot/touch_in_the_wild-dataset>
[tbltouchinthewild2025-project]: <https://binghao-huang.github.io/touch_in_the_wild/>
[tbltrumans2024]: <https://jnnan.github.io/trumans/>
[tbltwist22025]: <https://twist-data.github.io/>
[tblumilive2026]: <https://umi-live.github.io/>
[tblunifolmwbt2026]: <https://huggingface.co/blog/unitreerobotics/unifolm-wbt-smpl-dataset-v30>
[tblunifolmwbt2026-dataset]: <https://huggingface.co/collections/unitreerobotics/unifolm-wbt-dataset-v30>
[tblvitamin2025]: <https://huggingface.co/datasets/chuanyune/ViTaMIn_OXT>
[tblwbdatasets2026]: <https://wb-wam.github.io/>
[tblwbdatasets2026-dataset]: <https://huggingface.co/datasets/WB-WAM/Self-Collected>
[tblzegocore2026]: <https://huggingface.co/datasets/zatt-ai/ZEGO>
[tessler2024maskedmimic]: <https://doi.org/10.1145/3687951>
[thakar2023survey]: <https://doi.org/10.1115/1.4054611>
[torne2026mem]: <https://arxiv.org/abs/2603.03596v2>
[trilbm2025careful]: <https://doi.org/10.1126/scirobotics.aea6201>
[tu2026sgvla]: <https://arxiv.org/abs/2603.22760>
[ubtech2025walker]: <https://www.ubtrobot.com/en/humanoid/products/walker-s1/>
[unitree2026unifolmwla]: <https://github.com/unitreerobotics/unifolm-wla/blob/main/docs/train_action_expert_en.md>
[unitree2026unifolmwla-code]: <https://github.com/unitreerobotics/unifolm-wla>
[unitree2026unifolmwla-project]: <https://unigen-x.github.io/unifolm-wla.github.io/>
[WANDAData26]: <https://huggingface.co/datasets/LeCAR-Lab/Wanda>
[wang2025doorbot]: <https://doi.org/10.1109/ICRA55743.2025.11128394>
[wang2026egotrack]: <https://arxiv.org/abs/2612.25410>
[wang2026hwm0]: <https://arxiv.org/abs/2612.24933>
[wang2026hwm0-project]: <https://horizonrobotics.github.io/HWM/>
[wang2026xrzerog1]: <https://github.com/X-Square-Robot/XRZero-G1>
[wei2026psi0]: <https://arxiv.org/abs/2603.12263>
[wei2026psi0-code]: <https://github.com/physical-superintelligence-lab/Psi0>
[wei2026psi0-proceedings]: <https://roboticsproceedings.org/rss22/p021.html>
[wei2026xpace]: <https://arxiv.org/abs/2609.17372v1>
[wu2025momanipvla]: <https://ieeexplore.ieee.org/abstract/document/11093909>
[wu2025momanipvla-project]: <https://gary3410.github.io/momanipVLA/>
[wu2025moto]: <https://proceedings.mlr.press/v305/wu25c.html>
[wu2026diffgr00t]: <https://arxiv.org/abs/2611.32665>
[xhumanoid2026hiwbc]: <https://www.x-humanoid.com/news-view-363.html>
[xia2021relmogen]: <https://ieeexplore.ieee.org/document/9561315/>
[xu2026emelia]: <https://arxiv.org/abs/2612.16207>
[xu2026hommi]: <https://roboticsproceedings.org/rss22/p205.html>
[xu2026hommi-code]: <https://github.com/xxm19/hommi>
[xu2026hommi-project]: <https://hommi-robot.github.io/>
[xue2026ora]: <https://ora-omni.github.io/>
[xue2026ora-code]: <https://github.com/amazon-far/Ora>
[yamamoto1994coordinating]: <https://doi.org/10.1109/9.293207>
[yang2024harmonicmm]: <https://doi.org/10.1109/IROS58592.2024.10802201>
[yang2026beyondego]: <https://arxiv.org/abs/2611.27047>
[yao2026ebench]: <https://arxiv.org/abs/2610.35832>
[yenamandra2023homerobot]: <https://proceedings.mlr.press/v229/yenamandra23a.html>
[yenamandra2023homerobot-code]: <https://github.com/facebookresearch/home-robot>
[yenamandra2023homerobot-project]: <https://home-robot-ovmm.github.io/>
[yenamandra2023homerobot-benchmark]: <https://aihabitat.org/challenge/2023_homerobot_ovmm/>
[you2026kairos32]: <https://arxiv.org/abs/2612.00978>
[you2026kairos32-project]: <https://kairos-agi.github.io/kairos32_website/>
[yu2026dmzero]: <https://arxiv.org/abs/2602.14974>
[yu2026dmzero-project]: <https://dev.dexmal.com/product/dm0>
[yu2026doordiffusion]: <https://arxiv.org/abs/2605.15352>
[yu2026efficientvla]: <https://ieeexplore.ieee.org/abstract/document/11692675/authors>
[yu2026walloss05]: <https://arxiv.org/abs/2605.30877>
[yu2026walloss05-project]: <https://x2robot.com/en/oss>
[zhang2024gamma]: <https://arxiv.org/abs/2309.15459>
[zhang2024gamma-code]: <https://github.com/user432/gamma>
[zhang2024gamma-project]: <https://pku-epic.github.io/GAMMA/>
[zhang2025falcon]: <https://proceedings.mlr.press/v331/zhang26a.html>
[zhang2025leggeddoors]: <https://proceedings.mlr.press/v270/zhang25g.html>
[zhang2026astra]: <https://arxiv.org/abs/2609.24170v3>
[zhang2026fwbcvla]: <https://arxiv.org/abs/2609.03889>
[zhang2026sumo]: <https://arxiv.org/abs/2604.08508>
[zhang2026sumo-code]: <https://github.com/rai-opensource/sumo>
[zhang2026sumo-project]: <https://sumo.rai-inst.com/>
[zhang2026wbrsi]: <https://arxiv.org/abs/2611.41697>
[zhao2025generalizable]: <https://arxiv.org/abs/2510.21121>
[zhao2026ctrlf]: <https://arxiv.org/abs/2611.05507v1>
[zhou2019continuity]: <https://openaccess.thecvf.com/content_CVPR_2019/papers/Zhou_On_the_Continuity_of_Rotation_Representations_in_Neural_Networks_CVPR_2019_paper.pdf>
[zhu2025relic]: <https://proceedings.mlr.press/v305/zhu25a.html>
[zou2026forpc]: <https://arxiv.org/abs/2611.08664v1>
