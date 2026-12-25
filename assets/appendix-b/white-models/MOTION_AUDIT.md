# 附录 B 动作来源核查

范围：RT-1 / Everyday Robots、Mobile ALOHA / ViperX、G1 / BSP 与原版 Ψ₀。区分论文接口定义、模型运动学约束、网站自行编排的动画。关节限位内运动并不保证不碰撞，也不保证动态可执行。

## 已确认并修正

### Mobile ALOHA 夹爪闭合越过所用模型限位

网页此前将左指平移坐标从 0.035 m 收到 0.016 m，右指镜像。Interbotix 的 vx300s Xacro 规定左指 0.021–0.057 m、右指 −0.057–−0.021 m，轴均为局部 Y，右指以 −1 倍镜像左指。已改为在这些范围内开合。这里的数值是关节坐标，不能直接当作两指尖之间的净开口；也不能把标准 ViperX 网格的限位说成论文定制指尖的实测参数。

依据：[厂家 vx300s 描述](https://raw.githubusercontent.com/Interbotix/interbotix_ros_manipulators/main/interbotix_ros_xsarms/interbotix_xsarm_descriptions/urdf/vx300s.urdf.xacro)，`left_finger`、`right_finger`。

### G1 比较所用的论文配置

比较使用 BSP 的 43 关节目标和 **原版 Ψ₀** 的 36 维接口。BSP 实验中重新训练的 Ψ₀ 基线已适配 43 维 / HoloMotion，不能把它与原版接口混为一谈。中英文引言已明确这一点。

依据：[BSP §4.1](https://arxiv.org/html/2611.22713v1#S4)、[Ψ₀ §III–III-A](https://arxiv.org/html/2603.12263v1#S3)。

## 关节方向与演示范围

- G1 的 43 项控制轴与所用 Unitree URDF 对应一致。L2 是肩 roll 轴；厂家限位为 −1.5882 至 2.2515 rad。此前内摆撞躯干属于当前姿态的自碰撞，不是“真机没有内摆自由度”。当前 0–25° 外摆只是展示范围；中英文已补充说明。
- 髋侧摆同理：当前左髋只向外演示 0–20°，不能作为硬件单向限位。孤立演示髋、膝、踝时没有保持整机支撑平衡，不能解释成站立控制器输出。
- Dex3 拇指根部轴与其余指节不同，左右手部分关节符号也不同；应保留 URDF 的轴与镜像符号，不能简单对两手使用同一个角度方向。
- RT-1 所用 Simpler 描述中夹爪为旋转关节，当前 0–1.05 rad 在其 −0.0001–1.3 rad 范围内；Mobile ALOHA 所用 ViperX 模型则是平移夹爪，二者不可套用同一种开合结构。

依据：[Unitree G1 29DoF + hand URDF](https://raw.githubusercontent.com/unitreerobotics/unitree_ros/master/robots/g1_description/g1_29dof_with_hand.urdf)、[Simpler Google robot URDF](https://raw.githubusercontent.com/simpler-env/ManiSkill2_real2sim/main/mani_skill2_real2sim/assets/descriptions/googlerobot_description/google_robot_meta_sim_fix_fingertip.urdf)。Simpler 是研究仿真模型，不是厂家认证 CAD。

## 仍不能视为真实机器人运动的部分

1. **Ψ₀ 腰腿联动与步态**：原文规定 torso RPY、height、平移速度、yaw rate、target yaw，经 AMO 生成腰腿目标；没有规定网页里的腰腿角度比例、7.5 cm 抬脚、两步周期或高亮集合。网页采用人工编排与腿部 IK，并未执行 AMO。固定支撑脚目标不等于验证了接触、摩擦或平衡。
2. **偏航速度与目标朝向**：已拆分轨迹：ω 在有限演示窗口内连续累计转角、交替迈出六步，演示结束撤去命令；ψ 朝固定目标迈两步，在窗口前 58% 内到达，随后保持姿态。目标箭头保持固定，状态文字区分持续转向与已到达。该区别解释命令语义，不宣称复现 AMO 的速度响应。
3. **RT-1 底盘 Y**：原报告列出 x、y、yaw 三个动作量，这不证明底盘能够像全向轮一样直接横移。已将 Y 动画改为转向 90°、沿轮子滚动方向直行 0.24 m、恢复原朝向；平移与旋转分段进行，左右轮按路程及轮距更新滚动。路线是自行编排的运动学演示，并非论文低层控制器。
4. **末端 IK 与逐关节摆动**：RT-1 的六维末端接口与七个机械关节的区分正确，但网页 IK、初始姿态、摆幅和时间曲线是展示设定，不是论文推理输出。Mobile ALOHA 前进 / 转向与论文的差速底盘相符，但不是其学习策略轨迹。

依据：[RT-1 §4](https://arxiv.org/html/2212.06817v2#S4)、[Mobile ALOHA §3](https://arxiv.org/html/2401.02117v1#S3)、[Ψ₀ §III 与 §VIII](https://arxiv.org/html/2603.12263v1)。

## 视频证据与验证边界

已定位 [Mobile ALOHA 官方演示](https://mobile-aloha.github.io/)、[RT-1 官方项目](https://robotics-transformer1.github.io/)、[Ψ₀ 官方项目](https://psi-lab.ai/Psi0/)。本次已检查官方无音轨任务视频的采样帧：RT-1 `img/saycan_rt1_demo1_comp.mp4` 的 0–3 秒可见朝向改变与移动，但导航时控制指示灯为红色，不能将它作为 RT-1 策略直接控制导航的证据；该片标注 4× 速度，也不能据此拟合真实速度。Ψ₀ `media/psi-0/pickup_basket_walk_to_person.mp4` 的 12–28 秒采样帧，尤其 22–28 秒，可见换脚转向后走近人。以此核对分步转身的表现，不从采样帧反推精确关节角或命令类别。演示视频即使视觉相近，也不能单独确定关节轴、精确角度、坐标系或策略输出；这些结论以上述原文与模型为准。

本轮验证包括 JavaScript 语法检查、夹爪五个开合采样点及中英文页面回归。它不是全构型自碰撞证明，也不是动力学验证。所有修改仅在本地，未提交或推送。

## 后续运动修订验证

RT-1 侧向路线采样 201 帧，平移向量沿当前轮子滚动方向，最终 y=0.24 m、朝向回到初始值；Ψ₀ 四种移动命令各采样 121 帧，支撑脚相邻采样漂移小于 0.1 mm，末段 ψ 姿态保持、ω 继续积累转角。另检查 98 个转身姿态的左右腿三角网格，未发现相交；这不等于对全部组合姿态或动力学的证明。中英文切换、390 px 布局和脚本错误检查通过。
