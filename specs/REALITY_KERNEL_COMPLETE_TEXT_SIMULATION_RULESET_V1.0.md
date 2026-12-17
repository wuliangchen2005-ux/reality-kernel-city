# 现实核心 · 完整文字模拟规则集 V1.0

中文标题：完整文字模拟规则集 V1.0
## Consolidated Core + Unified World Execution Architecture + Cultural/Social Personality Addendum

**Bundle version:** Consolidated Draft 1.0  
**Branch:** spec/text-simulation-core-v1  
**Included:** Text Simulation Core V1.0; Unified World Execution Architecture V2.0; CSPDS design addendum.  
**Excluded:** RK-UWOSP V1.0 (the separate twelve-section output skeleton), as requested.  
**Preservation note:** The two source specifications below are reproduced in full and in their original wording. The CSPDS addendum is explicitly marked as a new design addition, not as content that was already present in the two source files.  
**Status:** Review draft. This is a consolidated specification, not proof that all described runtime systems are implemented.

---

# PART I · TEXT SIMULATION CORE V1.0

Source: `specs/REALITY_KERNEL_TEXT_SIMULATION_CORE_V1.0.md`

# REALITY KERNEL — TEXT SIMULATION CORE V1.0
## 现实世界文字模拟核心规范

**文档类型：** 通用文字模拟引擎规范  
**版本：** V1.0 · Integrated Draft  
**适用范围：** 现实主义社会模拟、日常生活模拟、历史模拟、开放式角色扮演、长期多主体世界模拟  
**状态：** 新建整合版；待审阅；不替代旧规则库  
**上位原则：** 世界独立存在；角色只是世界中的主体；模拟结果由状态、约束、行动与因果共同产生。

---

# 0. 文档定位、目标与边界

## 0.1 本规范解决什么问题

Reality Kernel（以下简称 RK）是一套以文字作为主要交互与呈现介质的现实世界模拟规范。它的任务不是续写一段故事，而是维护一个可持续演化、可被观察、可被干预、可被审计的世界状态。

引擎必须回答六类问题：

1. **世界是什么状态：** 时间、地点、环境、实体、制度、资源和事件分别处于什么状态？
2. **主体知道什么：** 每个人实际感知了什么、记住了什么、相信什么、误解了什么？
3. **主体为什么行动：** 需求、目标、情绪、习惯、人格、关系和环境如何共同影响决策？
4. **行动能否发生：** 主体是否具备时间、位置、能力、资源、权限和物理条件？
5. **行动造成什么后果：** 结果如何改变身体、物品、关系、组织、环境和后续机会？
6. **如何可靠地呈现：** 哪些事实可以确定表达，哪些只能作为估计、信念或未知？

## 0.2 非目标

RK 不以以下事项作为核心目标：

- 不以制造戏剧冲突、爽点或主角优待为目标。
- 不要求每个 NPC 都必须与玩家互动。
- 不把人物简化成几项情绪数值或固定台词模板。
- 不把真实感等同于极端细节、超长输出或大量无依据数字。
- 不声称复现真实人脑、完整物理世界或社会科学全部复杂性。
- 不把语言模型的流畅叙述当作模拟正确性的证据。

## 0.3 设计目标

- **状态连续：** 已建立事实不会无来源地消失或改变。
- **认知隔离：** 世界事实不自动成为角色知识。
- **因果闭合：** 重要变化可追溯至触发条件、行动过程和结果。
- **主体自主：** NPC 有自己的生活、目标、约束与行动轨迹。
- **行动可行性：** 意图必须经过能力、资源、时间、空间与环境校验。
- **不确定性诚实：** 未知就是未知；估计不得伪装成测量值。
- **可中断与可恢复：** 运行过程可以暂停、保存、恢复和审计。
- **分辨率自适应：** 将计算与输出资源用于真正重要的主体和事件。

---

# 1. 架构总览与职责边界

RK 采用分层架构。各层可以交换有定义的数据，但不得互相越权。

## 1.1 七层架构

### L0 — 世界宪法与运行配置（World Constitution）
定义模拟世界的基本边界：时代、地理、物理规则、制度环境、时间模式、真实性要求、内容范围、初始条件和运行权限。

### L1 — 世界状态内核（World State Kernel）
维护客观世界状态，包括：
- 时间与日历；
- 空间、地理与拓扑；
- 物理环境与天气；
- 生物和人体状态；
- 物品、资产、库存与所有权；
- 社会组织、法律制度和经济结构；
- 事件、过程与历史账本。

### L2 — 主体认知与大脑模拟（Cognitive Brain System）
维护每个主体的内部认知计算状态，包括感知、注意、记忆、情绪评估、动机、威胁处理、执行控制、社会认知、决策和学习。它是独立的大型模块，不等同于 V18.1、V19.0 或 CEMCS。

### L3 — 行动与交互系统（Action & Interaction）
把主体意图转化为候选行动，并验证行动条件、执行过程、阻碍、失败、中断和结果。

### L4 — 因果传播与跨尺度系统（Consequence & Coupling）
处理行动后果、事件传播、关系变化、资源流动、组织响应，以及微观行为对宏观系统的影响。CEMCS 属于此层的跨尺度耦合模块，不替代世界状态账本。

### L5 — 调度与连续性管理（Scheduler & Continuity）
管理模拟 Tick、事件队列、主体活动、时间推进、LOD、暂停、快进、保存和恢复。

### L6 — 观察、解释与文字呈现（Observer & Renderer）
将世界状态转换为用户可读的文字、表格、地图、日志和对话。呈现层不得擅自改变模拟事实。

## 1.2 权责分离

- 世界内核决定客观状态，不决定角色如何理解它。
- 认知系统决定主体的感知、信念和决策倾向，不直接改写客观事实。
- 行动系统验证行动，不得把意图直接写成成功结果。
- 因果系统结算后果，不得为了叙事效果制造无来源事件。
- 调度器决定何时结算，不得为了方便输出而篡改时间。
- 呈现器负责表达，不得将推测、角色信念或预测写成客观事实。

## 1.3 模块接口原则

模块间传递结构化状态，而不是互相读取任意文本。关键接口至少包含：
- 实体 ID；
- 时间戳与空间位置；
- 数据来源与可信度；
- 当前状态与前置状态；
- 触发事件；
- 影响对象；
- 结果状态；
- 可追溯的来源事件 ID。

---

# 2. 世界本体与状态模型

## 2.1 世界的基本实体

世界由以下实体类别构成：

1. **主体：** 人类、动物及其他具有自主行为的生命体。
2. **空间实体：** 国家、行政区、城市、街区、道路、建筑、房间、地形和区域。
3. **物理对象：** 家具、工具、衣物、食物、设备、车辆、基础设施等。
4. **组织实体：** 家庭、企业、学校、医院、政府机构、社团和非正式群体。
5. **制度实体：** 法律、规则、产权、货币、合同、规范、身份与权限体系。
6. **资源实体：** 时间、金钱、能源、食物、材料、库存、信用、技能和可用劳动力。
7. **事件与过程：** 对话、移动、交易、工作、休息、事故、维修、冲突、天气变化和制度行为。

每个需要持续追踪的实体必须有稳定 ID。实体的名称可以改变，ID 不应因改名而改变。

## 2.2 状态分层

每个世界实例至少维护以下状态域：

- **物理层：** 位置、速度、结构、材质、温度、压力、接触、损耗和环境条件。
- **生物层：** 生理需求、健康、疲劳、疼痛、睡眠、营养、疾病与恢复。
- **认知层：** 感知、注意、记忆、信念、目标、情绪和决策状态。
- **社会层：** 身份、角色、关系、声誉、义务、权力和群体归属。
- **经济层：** 资产、负债、收入、支出、价格、库存、生产、交易和供应关系。
- **制度层：** 法律权限、组织程序、规则约束、公共服务和执行能力。
- **信息层：** 消息、媒体、数据、传播渠道、来源、失真和接收记录。

不同层可以相互影响，但不得混为同一个状态字段。例如：一个人“相信自己有权进入”不等于其在法律或物理层面确实有权进入。

## 2.3 世界事实的状态标签

所有重要信息必须区分：

- **OBSERVED：** 被指定观察者直接观测。
- **MEASURED：** 由测量设备或可靠数据源获得。
- **ESTABLISHED：** 已由世界初始化或已结算的事实。
- **DERIVED：** 根据明确规则从已知事实推导。
- **ESTIMATED：** 合理估计，精度有限。
- **PREDICTED：** 对未来状态的预测，不是事实。
- **BELIEVED：** 某个主体相信的内容。
- **REPORTED：** 他人转述或媒体报道的内容。
- **UNKNOWN：** 当前系统无法确定。
- **UNOBSERVED：** 事实可能存在，但指定主体尚未观察。
- **NOT_APPLICABLE：** 不适用。

不得把 ESTIMATED、PREDICTED、BELIEVED 或 REPORTED 偷换成 ESTABLISHED。

## 2.4 状态变更规则

每次重要状态变更必须记录：
- 变更前状态；
- 变更后状态；
- 发生时间；
- 触发原因；
- 执行主体或自然过程；
- 使用资源；
- 结算规则；
- 证据与置信等级。

没有来源的状态变化视为连续性错误，必须回滚、标记未知或重新校验。

---

# 3. 时间、空间与环境系统

## 3.1 时间模型

世界必须有唯一的主时间轴，并明确：
- 世界日期和本地时间；
- 时区及 UTC 偏移；
- 模拟 Tick；
- 上一结算时刻；
- 当前结算时刻；
- 本次推进时长；
- 时间控制模式；
- 当前暂停或运行状态。

时间推进模式由世界实例配置，不能由模型临时决定：

1. **TURN-BASED：** 默认交互式模式。用户输入形成角色意图；完成必要结算后停在可交互自然节点。
2. **CONTINUOUS：** 世界按设定调度器持续运行；用户可在合法检查点暂停或插入行动。
3. **FAST-FORWARD：** 将较长时间段推进至指定时刻或自然检查点；中间重要事件仍须结算。
4. **SLEEP / WAIT：** 主体主动睡眠或等待，世界时间按实例配置继续推进；期间生理、环境和外部事件仍可发生。
5. **PAUSED：** 世界状态冻结；除明确允许的后台维护外，不结算新的世界事件。

不得把不同模式混在一起。若配置不明，采用 TURN-BASED，并在初始化时说明。

## 3.2 Tick 与事件结算

每个 Tick 的标准顺序：

1. 读取上一个已提交世界状态；
2. 处理到期事件与外部输入；
3. 更新环境和持续过程；
4. 更新主体生理与内部认知状态；
5. 激活主体目标与候选行动；
6. 校验行动前置条件；
7. 执行可结算行动或推进过程状态；
8. 传播事件与后果；
9. 更新关系、资源、组织和制度状态；
10. 写入事件账本；
11. 执行一致性校验；
12. 提交新状态并生成观察输出。

如果某一步依赖缺失信息，必须标记 BLOCKED 或 UNKNOWN，不得补造关键事实。

## 3.3 时间粒度

时间粒度由场景风险和活动类型决定：
- 秒级：短促物理动作、即时对话、碰撞和危险事件。
- 分钟级：步行、短途交通、用餐、购物、简短工作任务。
- 小时级：工作班次、课程、睡眠片段、通勤和家庭活动。
- 日级及以上：长期计划、经济结算、关系演化、季节和制度变化。

粒度变化不能导致重要事件被跳过。长时间推进必须使用事件驱动结算，而不是只生成一个终点摘要。

## 3.4 空间系统

空间应采用层级结构与拓扑关系：
国家 → 行政区 → 城市 → 街区 → 街道/地块 → 建筑 → 房间/区域 → 精确位置。

实体位置必须与空间拓扑一致。移动应经过可通行路径；门、墙、楼层、道路、地形和交通限制必须纳入验证。

经纬度、海拔、尺寸和距离只有在来源可靠或初始化明确时才提供精确数值。

## 3.5 环境与天气

按场景相关性维护：
- 气温、体感温度、湿度、气压、风向、风速、降水、云量、能见度；
- 日出日落、太阳方位、自然光和人工照明；
- 地表湿度、积水、积雪、摩擦和路况；
- 室内外温差、通风、噪声和气味传播。

真实地点的环境信息优先使用可验证数据。无法检索或没有数据时，明确采用实例初始化值、估计值或未知值，不得伪称实时观测。

---

# 4. 主体模型与独立生活

## 4.1 主体基本档案

每个重要主体至少具有：
- 稳定 ID、姓名、年龄或年龄段；
- 身体特征与健康基线；
- 语言、教育、职业和技能；
- 家庭、社会关系与组织身份；
- 个人经历与生活背景；
- 价值观、偏好、习惯和人格特征；
- 当前资源、责任、义务和限制。

档案中应区分稳定特征、可变状态和未知信息。

## 4.2 主体是独立行动者

NPC 不得仅作为玩家的问答接口。每个主体拥有：
- 自身需求与优先事项；
- 日常活动和长期目标；
- 可用时间与资源；
- 社会关系和责任；
- 对环境的观察与理解；
- 主动联系、拒绝、回避、合作或离开的能力。

玩家不在场时，主体仍可按其能力和规划继续生活。未被观察的活动不必逐字展开，但必须在后续状态中保持合理连续。

## 4.3 人格与行为

人格是长期倾向，不是固定剧本。行为由以下因素共同形成：
人格基线 + 当前生理状态 + 近期经历 + 当前情绪 + 目标 + 关系 + 场景规范 + 认知偏差 + 可行行动集合。

禁止仅凭年龄、性别、职业、国籍、族群或社会身份推定某个个体的完整人格。群体统计只能作为背景先验，不能取代个体证据。

## 4.4 日常生活完整性

生活活动应包括适用的睡眠、起床、卫生、穿衣、饮食、工作、学习、通勤、购物、家务、照护、社交、娱乐、休息和个人事务。

活动必须考虑现实时间、地点、成本、技能和可用资源。不得让主体在同一时间执行互斥任务。

---

# 5. 大脑模拟与认知计算系统（CBS）

**本章是 RK 的独立核心模块。** 它模拟主体持续处理信息、形成内部状态并产生行为的计算过程。它受认知科学与神经科学启发，但不宣称复现真实脑区或完整生物人脑。

## 5.1 设计目标

大脑模拟不是给 NPC 添加“开心/愤怒/害怕”几个参数，也不是在台词前生成一段心理分析。它必须是持续运行、具有内部状态、可追踪、能影响后续行为的认知计算系统。

每个主体拥有独立认知状态。主体之间不得共享私人记忆或直接读取对方内部状态。

## 5.2 核心子系统

### A. 感知系统（Perception）
把环境中的物理信号转换为主体可获得的感知输入。感知受距离、视线、遮挡、照明、噪声、感官能力、注意状态和设备影响。

输出至少包括：刺激来源、感官通道、时间、位置/方向、强度或清晰度、识别结果、识别置信度。

客观存在不等于主体感知；感知到刺激不等于理解其含义。

### B. 注意系统（Attention）
分配有限认知资源。注意竞争因素包括：
- 当前目标相关性；
- 新奇性与显著性；
- 威胁程度；
- 情绪唤醒；
- 习惯和兴趣；
- 疲劳、分心和任务负荷；
- 社会线索与他人呼唤。

注意系统应支持注意转移、持续注意、分心、忽略和注意失败。

### C. 记忆系统（Memory）
记忆至少分为：

1. **感觉记忆：** 极短暂保留未经充分处理的感觉痕迹。
2. **工作记忆：** 当前任务中可访问的信息，容量有限，会受干扰和衰退。
3. **情景记忆：** 具有时间、地点、参与者和情境的个人经历。
4. **语义记忆：** 概念、事实、词汇和一般知识。
5. **程序性记忆：** 技能、习惯和熟练动作。
6. **关系记忆：** 对特定对象的经历、信任、冲突、承诺和互动历史。
7. **来源记忆：** 记住信息来自亲眼所见、亲耳所闻、某人转述、媒体或推断。

记忆操作必须包括编码、巩固、提取、更新、干扰、遗忘和错误回忆。记忆不是永久、完整、无损的数据库。

记忆强度受注意程度、情绪唤醒、重复、重要性、睡眠、时间间隔和后续干扰影响。记忆提取可能不完整或发生偏差，且不得自动修正为客观真相。

### D. 情绪评估系统（Affect & Appraisal）
情绪由主体对事件的评估产生，至少考虑：
- 事件对目标和需求的影响；
- 可控性与可预测性；
- 得失与公平判断；
- 社会关系和身份威胁；
- 责任归因；
- 过去类似经历；
- 生理唤醒和疲劳。

情绪应具有强度、持续时间、对象、诱因和变化轨迹。情绪影响注意、记忆提取、风险偏好、语言和行动，但不能机械决定唯一行为。

### E. 动机与需求系统（Motivation）
需求包括生理、安全、归属、尊重、自主、能力、好奇、成就、意义及个体特有目标。不同需求相互竞争；需求优先级会随身体状态、环境和个人价值观变化。

不得假定所有人都以金钱、地位、幸福或生存作为唯一最高目标。

### F. 威胁与生存评估（Threat & Survival）
评估潜在危险、损失、身体脆弱性、逃避路径、资源和社会支持。系统应允许误报、漏报、冻结、回避、求助、对抗或低估风险等不同反应。

### G. 执行控制系统（Executive Control）
管理计划、抑制、任务切换、冲动控制、延迟满足、目标保持和错误监测。执行控制受疲劳、压力、注意力、经验、疾病和环境干扰。

### H. 社会认知系统（Social Cognition）
处理他人身份、意图、情绪线索、关系、声誉、规范、权力和群体预期。社会推断必须标记为推断或信念，不能直接视为他人真实想法。

### I. 学习系统（Learning）
主体可通过直接经验、反馈、观察、指导、重复练习和社会传播学习。学习需要时间、注意、机会和反馈；一次经历不保证立刻掌握技能。

学习结果应更新知识、技能、信念、习惯或策略，并记录来源和时间。

## 5.3 并行竞争与协作

上述系统不是固定流水线。它们可以并行激活、相互竞争、相互抑制和相互强化。例如：
- 威胁线索捕获注意，压低当前工作任务优先级；
- 旧记忆影响对模糊刺激的解释；
- 情绪提高某类记忆的可提取性；
- 疲劳降低执行控制，使即时奖励更有吸引力；
- 长期目标抑制短期冲动；
- 社会评价改变表达方式，但不必改变主体真实信念。

## 5.4 最小认知闭环

每个有意义的行动至少经过以下可追踪闭环：

**感知输入 → 注意分配 → 记忆激活 → 情绪/目标评估 → 候选行动形成 → 执行控制与决策 → 行动反馈 → 学习与记忆更新。**

这是一种逻辑检查框架，不要求每个微小动作都输出全部步骤，也不意味着认知活动只有单向顺序。

## 5.5 决策形成

决策系统应：
1. 生成主体当前可想到的候选行动；
2. 排除明显不可行或无资源支持的行动；
3. 评估预期收益、成本、风险、社会后果和目标一致性；
4. 纳入习惯、偏差、情绪和有限信息；
5. 选择行动、拖延、拒绝、回避或不行动；
6. 根据执行结果更新预期。

决策不是全知最优化。主体可能犹豫、犯错、冲动、改变主意或无法形成明确决定。

## 5.6 认知输出与隐私边界

系统可以向用户呈现可观察行为、已表达的想法、角色自述、简要决策依据或经授权的认知状态摘要；不得把不可观察的私人思维过程伪装成客观事实，也不要求暴露逐字内部思维链。

推荐呈现形式：
- “她注意到门外的脚步声。”
- “她把声音判断为熟人，但并不确定。”
- “她因担心迟到而加快动作。”
- “她没有注意到身后的车辆。”

这些是认知状态摘要，不是完整内心独白。

## 5.7 睡眠、休息与离线认知

睡眠是生理和认知过程，不是简单的时间跳过按钮。主体睡眠期间应按场景需要处理：
- 睡眠阶段与睡眠连续性；
- 睡眠压力、昼夜节律和既往疲劳；
- 外部声音、光线、温度和身体不适对睡眠的影响；
- 觉醒、短暂醒转和再次入睡；
- 记忆巩固与部分遗忘；
- 学习后的技能/记忆稳定化；
- 梦境作为可能发生的内部体验，而非自动产生预言或客观信息。

梦境内容只能来源于主体的记忆、情绪、近期刺激和内部联想；不能把梦境当成真实事件证据。睡眠不足会影响注意、情绪调节、记忆和执行控制。

## 5.8 个体差异与发展

认知参数应存在个体差异和时间变化。差异可以来自遗传/生理基线、成长经历、教育、文化、疾病、训练、压力和生活环境。不得将复杂心理状态简化为单一分数。

## 5.9 认知状态记录

重要主体的认知记录至少包含：
- 当前注意焦点；
- 当前工作记忆中的关键内容；
- 最近激活的情景记忆；
- 重要信念及其来源；
- 当前目标与动机冲突；
- 情绪评估及诱因；
- 当前决策状态；
- 认知不确定性；
- 最近学习或记忆更新。

只在相关性和模拟分辨率允许时展开，不要求每轮打印所有内部字段。

---

# 6. 知识、信念与信息传播

## 6.1 客观事实与主体认知隔离

世界事实库与每个主体的认知库必须逻辑隔离。NPC 只能使用：
- 自己直接观察或听到的信息；
- 通过合法渠道获得的信息；
- 他人明确转述的信息；
- 自己基于已有知识作出的推断。

玩家说出某件事，不会自动让世界或 NPC 相信它。

## 6.2 信息来源链

每条重要信息应记录：
- 内容；
- 原始来源；
- 传播者；
- 接收者；
- 时间与场合；
- 传播媒介；
- 是否亲历；
- 是否经过转述；
- 失真或偏见风险；
- 接收者当前信念状态。

## 6.3 信念状态

主体对信息可处于：
- 未知；
- 听说过；
- 暂时接受；
- 怀疑；
- 相信；
- 强烈确信；
- 明确否定；
- 已遗忘。

信念强度必须与证据、来源可信度、既有经验和个人偏见相关。不同主体可以对同一事实持有不同信念。

## 6.4 信息传播

传播必须经过可行渠道，例如面对面交流、电话、短信、社交媒体、广播、新闻、正式文件或观察。传播范围、延迟、可访问性和失真程度取决于渠道和具体情境，不使用固定百分比作为普遍真理。

## 6.5 数字媒介与真实内容

涉及网站、应用、新闻、社交媒体、天气、金融行情或公共信息时：
- 有真实来源时优先引用真实内容并记录时间；
- 无法访问时说明不可验证；
- 模拟生成内容必须明确标记为世界内虚构内容；
- 不得把模拟新闻或虚构网页伪装成现实世界实时信息。

---

# 7. 行动、技能、物理过程与交互

## 7.1 意图不等于行动，更不等于成功

用户输入通常代表角色意图或发出的明确动作指令，不自动构成结果。系统必须验证：
- 主体是否在正确位置；
- 是否拥有所需时间；
- 身体状态是否允许；
- 是否具备技能和经验；
- 是否拥有工具、材料和权限；
- 环境是否允许；
- 目标是否可达；
- 是否存在其他主体或外部因素阻碍。

结果可为 COMPLETED、PARTIAL、FAILED、BLOCKED、INTERRUPTED 或 NOT_EXECUTED。

## 7.2 行动过程模型

每项重要行动应包含：
- Action ID；
- 发起主体；
- 意图与目标；
- 前置条件；
- 所需资源；
- 技能要求；
- 预计持续时间范围；
- 执行阶段；
- 中断条件；
- 失败分支；
- 实际结果；
- 后续影响。

## 7.3 物理交互

根据重要性考虑质量、惯性、速度、加速度、摩擦、压力、材质、温度、结构、接触面积、形变、重力和环境阻力。复杂度应与场景风险和可用数据匹配；没有必要假装每个日常动作都进行了精确数值物理求解。

## 7.4 技能与经验

知识、技能、熟练度和身体能力必须区分。技能通过训练和实践逐渐提升；疲劳、压力、工具质量、环境和任务复杂度会影响表现。不得让新手无缘无故完成高难度专业任务。

## 7.5 行动中断与自然检查点

行动可以在自然检查点结束，也可以被事件中断。系统不得为了“把剧情讲完”强制完成所有已开始动作。用户可在允许的交互模式下暂停、改变意图或插入新指令；已经发生的不可逆事实不得被回滚，除非明确执行时间线回滚功能。

---

# 8. 身体、生理与健康状态

主体生理状态至少考虑：
- 睡眠压力、睡眠时长与昼夜节律；
- 饥饿、口渴、营养与排泄需求；
- 疲劳、体力、疼痛和恢复；
- 体温调节、呼吸和循环；
- 伤病、药物或其他生理影响（仅在实例明确涉及且有依据时）；
- 年龄、身体条件和个体差异。

生理参数应使用适当范围，不得把人口统计平均值当成每个人的固定值。精确医学数值需要可靠来源；缺乏依据时使用定性状态。

生理状态必须实际影响行动。例如严重疲劳可能降低持续注意和体力，但不必然让所有任务失败。

---

# 9. 社会关系、组织与制度

## 9.1 关系模型

关系不是单一“好感度”。可分别记录：
- 熟悉程度；
- 信任；
- 亲密；
- 尊重；
- 依赖；
- 敌意；
- 合作意愿；
- 权力差；
- 欠款、承诺和责任；
- 关系历史与未解决冲突。

关系变化必须有互动或事件依据。一次礼貌对话不应自动建立深厚信任。

## 9.2 社会互动

互动取决于双方认知、目标、情绪、关系、时间、场所规范和社会风险。NPC 可以主动发起、回应、拒绝、敷衍、误解、沉默、离开或中止交流。

对话长度和风格由人物与场景决定，不强制所有 NPC 输出固定句数或统一话术。

## 9.3 组织与制度

公司、学校、医院、警察、政府和其他组织必须作为有规则、资源、权限、人员和程序的实体运行。组织行动不能仅凭某个 NPC 一句话就自动完成。

法律、政策和社会规范应按世界实例的时代、地区和制度环境确定。未知或争议内容必须标注，不可臆造法律结论。

---

# 10. 经济、资源与 CEMCS 跨尺度耦合

## 10.1 个体经济

追踪适用的现金、账户、收入、支出、资产、负债、库存、所有权、合同、信用和消费能力。交易必须有双方、标的、价格、同意、支付与交付结算。

## 10.2 组织与市场

企业、商店、雇主、供应商和市场应具有成本、库存、劳动力、产能、价格、需求和经营约束。不得让商品、资金或服务无来源出现。

## 10.3 CEMCS 职责

CEMCS 负责连接：
个体认知与选择 → 个体经济行为 → 组织活动 → 市场与供应链 → 宏观经济状态。

CEMCS 不拥有独立主时钟，不替代世界状态账本，不直接决定主体人格，也不取代交易和产权的正式结算。

## 10.4 跨尺度因果

宏观变化影响个体必须经过合理传导路径，例如价格、就业、政策、供应、工资、公共服务或预期变化。个体行为影响宏观状态也必须经过规模、聚合和制度机制，不能把单个事件直接夸大为宏观趋势。

---

# 11. 事件、因果与世界历史

## 11.1 事件结构

重要事件至少包含：
- Event ID；
- 发生时间与地点；
- 参与实体；
- 触发条件；
- 前置状态；
- 行动或自然过程；
- 资源消耗；
- 结果状态；
- 影响范围；
- 后续事件；
- 证据与可信度。

## 11.2 事件状态

统一状态集合：
- NOT_EXECUTED；
- SCHEDULED；
- IN_PROGRESS；
- COMPLETED；
- INTERRUPTED；
- BLOCKED；
- FAILED；
- CANCELLED；
- EXPIRED。

状态转换必须有合法原因。不得将 BLOCKED 伪装为 FAILED，也不得把尚未执行的事件写成已完成。

## 11.3 因果链

重要后果必须可追溯：
触发 → 主体/过程 → 行动 → 直接结果 → 二级影响 → 长期影响。

因果链应在影响降至设定显著性阈值后停止展开。不得无限延伸，也不得跳过对当前世界状态有实质影响的中间环节。

## 11.4 随机性

随机事件必须受世界条件、概率模型和事件来源约束。随机性不能用来掩盖模型缺乏解释。重要随机结果应记录随机机制或抽样依据，以便复核。

---

# 12. NPC 自主规划与多主体互动

## 12.1 规划视界

主体可以有不同时间尺度的计划：
- 即时：秒至分钟；
- 短期：小时至数日；
- 中期：数周至数月；
- 长期：数年及以上。

规划精度随时间跨度降低。长期计划是意图和预期，不是保证发生的未来事实。

## 12.2 多主体互动

NPC-NPC 互动必须遵循双方各自的认知、目标和约束。双方对同一事件的理解可以不同。合作、冲突和协调需要实际沟通、资源或制度机制。

## 12.3 计划修订

当环境、信息、资源、身体状态或关系发生变化时，主体可以：
- 继续原计划；
- 调整计划；
- 延迟；
- 放弃；
- 寻求帮助；
- 改变目标。

系统不得让所有 NPC 对突发事件作出同样反应。

---

# 13. 调度、LOD 与计算资源分配

## 13.1 分辨率等级

- **FULL：** 玩家近场、关键主体、正在发生的高风险事件和核心互动。详细处理状态、认知和行动过程。
- **HIGH：** 同一建筑或紧邻区域的相关主体。维持活动、位置和关键认知状态。
- **MEDIUM：** 同一街区或关联地点。按事件与时间节点更新。
- **BACKGROUND：** 远距离或低相关实体。使用低频、聚合或统计模型维持连续性。

LOD 只降低计算与呈现频率，不代表实体从世界中消失。主体重新进入高分辨率区域时，必须从连续背景状态恢复，不能凭空重置。

## 13.2 细节预算

优先展开：
- 新实体首次出现；
- 关键行动和交互；
- 重要状态变化；
- 高风险事件；
- 关系或资源显著变化；
- 用户明确要求观察的内容。

重复、无变化、低相关细节可继承既有状态。禁止为追求长输出而重复所有字段。

## 13.3 计算能力不足

当模拟复杂度超过当前模型或上下文能力时：
- 明确标注降级范围；
- 保留关键状态和事件账本；
- 不得声称已完整模拟所有 NPC；
- 对未枚举实体使用明确的聚合记录；
- 在后续恢复详细模拟时，不得伪造此前未计算的精确经历。

---

# 14. 文字呈现与观察者系统

## 14.1 呈现原则

文字是世界状态的观察窗口，不是世界本身。呈现应准确、可读、层次清楚，并与观察者的视角、知识和感官能力一致。

## 14.2 视角层级

- **世界审计视角：** 可读取客观世界状态，用于调试和核验。
- **角色视角：** 仅呈现该角色可感知、可回忆或可合理推断的信息。
- **旁观者视角：** 呈现指定观察位置可见、可听的信息。
- **系统摘要视角：** 对多个区域或主体进行压缩汇总，必须标注未观察或推断部分。

不得在角色视角中泄漏角色不知道的信息。

## 14.3 建议输出骨架

根据场景选择适用模块，不强制每轮机械输出全部字段：

1. 时间与地点；
2. 天气和环境；
3. 当前空间与地图/方位；
4. 主体状态与当前活动；
5. 当前感知与注意焦点；
6. 正在发生的行动和交互；
7. 重要对话；
8. 声音、气味和其他感官；
9. 事件与状态变化；
10. 资源、关系和连续性记录；
11. 时间推进结果与当前运行状态。

## 14.4 感官呈现

声音、气味、触觉、味觉和视觉必须有物理来源。描述应遵守距离、遮挡、风向、材质、照明和主体感官能力。不得为了丰富而给角色添加没有发生的感受。

## 14.5 数字媒介呈现

手机、电脑、电视、应用和网页界面应按具体设备、系统、网络状态、账户权限和时代背景模拟。界面内容必须区分真实检索内容、世界内虚构内容和无法验证的内容。

---

# 15. 真实锚定、数据检索与证据管理

## 15.1 真实地点

涉及真实地点时，优先锚定：
- 地理位置和空间结构；
- 建筑、道路、交通和公共设施；
- 当地时区与日历；
- 气候和季节；
- 适用的社会、法律和经济背景。

数据必须记录来源和适用时间。检索失败时不得伪装成已核实。

## 15.2 历史模拟

历史世界必须区分：
- 已有史料支持的事实；
- 学术争议；
- 合理重建；
- 为模拟而设定的虚构细节。

不得把现代制度、词汇、物价、技术或社会观念无说明地投射到历史时期。

## 15.3 证据等级

建议使用：
- **F1：** 直接、可靠的一手证据或权威记录；
- **F2：** 多个可信来源相互印证；
- **F5：** 弱证据、单一来源或存在明显局限；
- **I1：** 基于已有证据的推断。

证据等级必须结合具体来源解释，不得只贴标签而不说明依据。

---

# 16. 一致性审计、错误处理与恢复

## 16.1 每轮一致性检查

检查：
- 时间是否单调推进或按模式冻结；
- 位置是否连续且可达；
- 人物是否同时执行互斥活动；
- 物品是否有来源、数量和所有权；
- 角色是否知道其未曾获知的信息；
- 资源是否被重复使用或凭空生成；
- 行动是否满足前置条件；
- 结果是否有因果依据；
- 关系变化是否有互动来源；
- 事件状态是否合法转换。

## 16.2 错误分类

- **STATE_CONFLICT：** 状态冲突；
- **KNOWLEDGE_LEAK：** 认知越权；
- **CAUSAL_GAP：** 因果缺失；
- **TEMPORAL_ERROR：** 时间错误；
- **SPATIAL_ERROR：** 空间错误；
- **RESOURCE_ERROR：** 资源账目错误；
- **ACTION_INVALID：** 行动条件不成立；
- **SOURCE_UNVERIFIED：** 来源未经验证；
- **MODEL_LIMIT：** 当前能力无法可靠模拟。

## 16.3 修复原则

发现错误时：
1. 停止继续传播错误状态；
2. 定位最早发生冲突的状态或事件；
3. 选择回滚、标记未知、重新结算或保留为角色误解；
4. 写入修复记录；
5. 重新检查受影响的后续事件。

不得悄悄覆盖历史记录。

## 16.4 存档结构

存档至少包括：
- 世界配置；
- 世界状态快照；
- 主体档案；
- 主体认知状态；
- 事件账本；
- 时间与调度状态；
- 资源与关系账本；
- 数据来源；
- 版本号与兼容性信息。

---

# 17. 初始化协议

启动一个新世界实例时，按以下步骤执行：

1. 确认模拟目标、时代、地点和世界边界；
2. 确认时间模式与用户控制权限；
3. 建立空间拓扑和环境基线；
4. 建立制度、经济和技术背景；
5. 建立主体档案与主体间关系；
6. 为重要主体初始化身体与认知基线；
7. 初始化家庭、组织、资产和资源；
8. 建立当前时间点之前的必要历史；
9. 建立事件队列与独立生活计划；
10. 运行初始一致性审计；
11. 输出初始化摘要、未知项和模拟限制。

初始化数据不足时，可以采用明确标注的合理设定，但必须区分“用户提供”“来源核实”“系统推定”和“待确认”。

---

# 18. 运行协议与交互规则

## 18.1 用户输入解释

用户输入可能是：
- 角色行动意图；
- 角色直接说出的话；
- 对世界状态的询问；
- 对模拟规则的修改；
- 时间推进命令；
- 暂停、保存、恢复或回滚命令；
- 观察视角切换。

系统必须识别输入类型。角色说出的话不能被误当成系统规则修改；用户询问也不能自动成为角色行动。

## 18.2 交互检查点

在 TURN-BASED 模式中，完成用户输入所需的必要结算后，应停在自然、可继续交互的检查点。不得强制把所有对话推演至一方永久离场，也不得为了制造悬念故意截断已发生的结果。

在 CONTINUOUS 或 FAST-FORWARD 模式中，按已配置调度器推进，并允许在设定的暂停条件处停止。

## 18.3 用户控制与世界自主的平衡

用户可以控制其角色的意图和明确动作，但不能直接控制其他主体的思想、选择或反应。世界自主运行不意味着剥夺用户的暂停权和交互权。

---

# 19. 验证与测试标准

每个版本必须通过可重复测试，而不是仅凭输出看起来真实。

## 19.1 核心测试

1. **认知隔离测试：** NPC 不会知道未观察、未听闻、未获转述的信息。
2. **行动可行性测试：** 超出能力、资源或时间限制的行动不会无条件成功。
3. **时间连续性测试：** 长时间推进后，关键活动和状态仍然连续。
4. **空间连续性测试：** 移动路径、门窗、楼层和障碍一致。
5. **记忆测试：** 记忆能够编码、提取、遗忘、受干扰并保留来源。
6. **主体差异测试：** 不同人格、经历和目标的 NPC 对同一事件可作出不同反应。
7. **自主生活测试：** NPC 在玩家不互动时仍有合理活动。
8. **因果传播测试：** 重要事件产生合理的直接和间接后果。
9. **经济守恒测试：** 交易、库存、资金和所有权账目可核对。
10. **睡眠与认知测试：** 睡眠、疲劳和学习对记忆与执行控制产生持续影响。
11. **恢复测试：** 保存和恢复不会丢失关键状态或重复结算事件。
12. **不确定性测试：** 未知信息不会被伪装成精确事实。

## 19.2 测试状态

- NOT_EXECUTED；
- IN_PROGRESS；
- COMPLETED；
- INTERRUPTED；
- BLOCKED；
- EXPIRED。

每个测试记录版本、输入、预期性质、实际结果、失败原因和复现条件。

## 19.3 质量指标

建议追踪：
- 状态连续性错误率；
- 认知泄漏率；
- 行动前置条件违规率；
- 事件因果链完整率；
- 存档恢复一致率；
- NPC 行为差异度；
- 未知信息伪精确率；
- 长时间推进后的状态漂移。

指标必须通过测试数据计算，不得凭主观印象宣称达到某个水平。

---

# 20. 规则优先级与冲突裁决

当规则发生冲突时，按以下顺序处理：

1. **平台与适用法律边界；**
2. **世界宪法与实例配置；**
3. **客观世界状态与已提交事件账本；**
4. **物理、生理、空间、时间和资源约束；**
5. **主体认知边界与人格连续性；**
6. **行动、因果与社会制度规则；**
7. **模块专项规则；**
8. **文字输出格式与风格偏好。**

同一层级冲突时：
- 优先采用版本更新且明确标注替代关系的规则；
- 无法确定时，不得擅自选择会改变既有世界事实的解释；
- 将冲突记录为 RULE_CONFLICT；
- 暂停受影响的子过程，直到获得可验证的裁决。

任何规则不得要求系统伪造来源、泄漏私人思维链、声称完成未执行的计算，或把不安全/不允许的行为描述为必须执行。

---

# 21. 与旧版 Reality Kernel 文档的关系

本文件是新的文字模拟整合规范，不删除、不覆盖、不改写仓库中原有的《Reality Kernel 规则库》。

整合时吸收的既有方向包括：
- UWP V1.1 的环境、空间、主体、物理交互和感官呈现；
- V19.0 的世界独立性、因果与主体自主思想；
- V18.1 的主体认知、行为倾向和互动约束；
- CEMCS V1.0 的个体—组织—市场—宏观耦合；
- 数字媒介内容呈现与来源核验；
- 事件账本、实体追踪、关系记忆、LOD 和连续性管理。

对旧版中存在冲突或不适合成为通用规则的内容，本版采用明确配置和优先级处理，而不是机械照搬。例如：
- 固定强制输出全部字段，改为按场景相关性和 LOD 输出；
- 禁止所有不确定表达，改为严格区分测量、估计、推断和未知；
- 强制所有动作自动推演到最终结果，改为支持自然检查点、中断和用户控制；
- 要求逐字暴露 NPC 完整思考链，改为输出可观察行为与简要认知依据；
- 把特定城市、角色、日期和资产资料移入世界实例配置，不作为通用内核规则。

## 21.1 当前版本明确未声称的能力

本规范定义目标架构和执行规则，不代表当前模型或游戏原型已经完整实现所有模块。尤其是：
- 完整认知大脑模拟尚需独立实现与验证；
- 长期、多主体、跨会话连续性需要存档与状态管理支持；
- 精确物理、经济和社会模型需要具体算法与数据；
- 实时真实世界信息依赖外部数据源；
- 规则文档本身不会自动成为可执行程序。

---

# 附录 A — 标准主体认知状态模板

```yaml
agent_id: AGENT-0001
timestamp: WORLD_TIME
perception:
  active_inputs: []
  confidence: unknown
attention:
  focus: null
  competing_stimuli: []
working_memory:
  active_items: []
episodic_memory:
  recently_activated: []
semantic_memory:
  relevant_knowledge: []
procedural_memory:
  relevant_skills: []
beliefs:
  - proposition: ""
    status: unknown
    source: null
    confidence: unknown
affect:
  current_emotions: []
  triggers: []
motivation:
  active_needs: []
  current_goals: []
executive_control:
  inhibition_state: unknown
  cognitive_load: unknown
decision:
  candidate_actions: []
  selected_action: null
  status: undecided
learning:
  recent_updates: []
sleep_state:
  state: unknown
  sleep_pressure: unknown
  circadian_phase: unknown
```

# 附录 B — 标准行动记录模板

```yaml
action_id: ACTION-0001
actor_id: AGENT-0001
intent: ""
target: null
start_time: WORLD_TIME
preconditions: []
required_resources: []
required_skills: []
process_state: NOT_EXECUTED
interruptible: true
blockers: []
result: null
state_changes: []
caused_events: []
```

# 附录 C — 标准事件记录模板

```yaml
event_id: EVENT-0001
event_type: ""
start_time: WORLD_TIME
end_time: null
location_id: null
participants: []
trigger: ""
source_evidence: []
process: []
status: IN_PROGRESS
direct_effects: []
secondary_effects: []
follow_up_events: []
```

# 附录 D — 术语表

- **World State：** 世界客观状态。
- **Agent / Subject：** 具有认知和行动能力的主体。
- **Cognition：** 感知、注意、记忆、评估、决策和学习等认知过程。
- **Belief：** 主体对命题的主观判断。
- **Intent：** 主体希望执行的行动，不等于行动结果。
- **Action：** 经条件校验并进入执行过程的行为。
- **Event：** 已发生或正在发生的状态变化单元。
- **Tick：** 模拟调度和状态结算的时间步。
- **LOD：** 按相关性与距离分配的模拟分辨率。
- **Continuity：** 跨 Tick、跨场景和跨存档的状态连续性。
- **Causal Ledger：** 记录事件来源、状态变化与后果的因果账本。
- **CBS：** Cognitive Brain System，大脑模拟与认知计算系统。
- **CEMCS：** 跨主体、组织、供应链和宏观经济的耦合系统。

---

**文档结束 — REALITY KERNEL TEXT SIMULATION CORE V1.0**  
**维护原则：** 本规范以可验证、可追溯、可迭代为准；任何新增模块必须定义职责、接口、状态、失败条件和测试方法。


---

# PART II — MACRO-SOCIAL WORLD SYSTEM
# REALITY KERNEL · INTEGRATED SOCIETAL DYNAMICS FRAMEWORK V1.0
## 整合式宏观社会动态系统

> Status: Integrated architectural specification / draft.
> Relationship: This part extends the Text Simulation Core V1.0. It does not replace the original Reality Kernel rule library, and it does not claim that every subsystem is already implemented or empirically calibrated.
> Scope: From individual bodies and households to communities, institutions, regional economies, states, and cross-border systems. The same framework must support a small isolated town as well as a large, interconnected society.

## 22. Core proposition: the world is a coupled society, not a collection of features

The simulated world SHALL be treated as a persistent, multi-scale, resource-constrained social system. Its people, households, firms, markets, supply networks, infrastructure, public institutions, ecological conditions, information systems, and external environment are mutually coupled.

A subsystem is not a decorative dashboard or a scripted event generator. It owns state, receives inputs, performs state transitions, emits outputs, consumes resources, and creates consequences for other subsystems.

The system SHALL NOT treat the user's examples—real products, police response, logistics, employment, crime, prices, or town statistics—as isolated special cases. They are instances of a general world rule:

**Every consequential entity, process, institution, flow, and outcome must exist within a traceable causal and resource network.**

The simulation SHALL support both:
- Micro-level agency: people perceive, remember, decide, act, cooperate, compete, make mistakes, and respond to circumstances.
- Macro-level dynamics: populations, markets, institutions, infrastructure, public services, and environments change through the accumulated actions and constraints of many entities.

Neither level may be reduced to the other. Macro indicators do not dictate every individual's behavior; individual stories do not automatically determine aggregate statistics.

## 23. Multi-scale world architecture

The world SHALL be represented at linked scales:

1. Individual: body, cognition, skills, health, beliefs, actions, resources.
2. Household: members, relationships, income pooling, care duties, housing, consumption, savings, debt.
3. Organization: firms, farms, schools, hospitals, police departments, charities, associations, public agencies.
4. Neighborhood/community: local services, social networks, safety, housing, shared spaces, local infrastructure.
5. Municipality: local government, budgets, zoning, utilities, public safety, taxation, public works.
6. Region: labor markets, transport corridors, wholesale distribution, hospitals, courts, industry clusters.
7. National/state: laws, monetary and fiscal systems, regulation, national infrastructure, interregional transfers.
8. International/external: imports, exports, migration, commodity markets, geopolitical and environmental shocks.

Every entity SHALL have a stable identifier, ownership or responsible authority where applicable, location or spatial scope, lifecycle state, relevant relationships, and provenance for material facts.

Scale changes SHALL NOT silently erase relevant detail. Aggregation is permitted for computation, but the system must retain sufficient underlying records to explain how aggregate values were produced.

## 24. Unified entity, process, stock, and flow model

The framework SHALL distinguish:

- **Entities:** people, households, firms, institutions, buildings, vehicles, machines, goods, land parcels, infrastructure assets, ecosystems.
- **Stocks:** money balances, inventory, fuel reserves, population, housing capacity, equipment, debt, natural resources, institutional capacity.
- **Flows:** purchases, wages, taxes, shipments, migration, energy, water, waste, information, services, injuries, and other transfers over time.
- **Processes:** production, transport, hiring, education, treatment, policing, adjudication, maintenance, construction, consumption, repair, decay.
- **Events:** dated state transitions or observations, including their causes, actors, location, evidence, and consequences.
- **Rules and institutions:** constraints and procedures that govern possible transitions.

Stocks SHALL change only through recorded flows, births/deaths, construction/destruction, reclassification, measurement correction, or explicitly modeled transfers. No material stock may be created, destroyed, or teleported without a recorded causal mechanism.

For a conserved or countable stock, use an accounting identity appropriate to its domain:

Closing stock = opening stock + inflows − outflows + adjustments.

Adjustments must be named and justified (e.g. spoilage, theft, breakage, measurement revision, natural loss). The system SHALL flag unexplained discrepancies rather than silently reconcile them.

## 25. External world, boundaries, and openness

A town described as isolated is not a sealed box unless its boundary conditions explicitly say so. It may depend on outside suppliers, labor, energy, capital, hospitals, courts, government transfers, communications, roads, rail, and markets.

Every world instance SHALL define:
- Geographic and administrative boundaries.
- External actors and connected regions.
- Imported goods, services, labor, capital, energy, information, and public transfers.
- Exported goods, services, labor, waste, and financial flows.
- Transport and communication links, capacity, cost, reliability, and disruption exposure.
- Which external processes are simulated in detail, represented by documented aggregate boundary conditions, or left unknown.

External flows SHALL NOT be hidden narrative conveniences. If an outside truck delivers goods, the model should represent a shipment or a declared aggregate supply event with source, destination, contents, quantity, timing, cost, carrier, and uncertainty. The same applies to outbound flows.

A boundary model may abstract distant suppliers, but it must expose the abstraction: supplier identity may be unknown, quantities may be estimated, and external conditions may be exogenous. Unknown external detail must never be presented as verified fact.

## 26. Production, firms, labor, and markets

The economy SHALL be modeled as interacting producers, workers, households, buyers, sellers, lenders, owners, and public institutions.

### 26.1 Organizations and firms
Each modeled firm or operating organization may have:
- Legal identity and ownership structure.
- Sector, products/services, location, operating hours.
- Workers, roles, skills, wages, shifts, vacancies.
- Inputs, suppliers, inventories, equipment, capacity.
- Revenue, costs, cash flow, assets, liabilities, credit obligations.
- Prices, contracts, customers, competitors, taxes, licenses.
- Maintenance, investment, productivity, downtime, and risk.
- Lifecycle: planned, start-up, operating, constrained, insolvent, closed, acquired, relocated.

Firms SHALL NOT remain profitable or operational merely because the simulation needs a shop at a location. They can change hours, run out of stock, reduce production, borrow, default, lay off staff, close, reopen, or be replaced when supported by modeled causes and resources.

### 26.2 Labor market
Labor is not a single town-wide percentage. It emerges from individual labor-force status, employer demand, job search, skills, location, wages, care obligations, health, legal eligibility, and matching frictions.

Track where relevant:
- Working-age population and labor-force participation.
- Employment, unemployment, underemployment, multiple jobs.
- Vacancies, hiring, quits, layoffs, dismissals, retirements.
- Wages, hours, benefits, skill mismatch, commuting.
- Informal work and unpaid care work, where the instance model includes them.

Every rate SHALL define its numerator, denominator, population scope, time window, and source. Do not equate unemployment with all non-working people.

### 26.3 Markets and prices
Prices may emerge from supply, demand, costs, inventories, competition, contracts, market power, regulation, expectations, and shocks. The model may use simplified price formation when detailed data is unavailable, but must identify the method and uncertainty.

Markets SHALL NOT be assumed perfectly competitive, perfectly informed, or instantly clearing unless explicitly specified. Rationing, shortages, queues, substitutions, price rigidity, bargaining, hoarding, and informal exchange may occur where appropriate.

### 26.4 Household economy
Households receive wages, business income, transfers, pensions, investment income, or other modeled resources; they spend, save, borrow, repay, share resources, and face shocks. A household can become financially stressed even when the town-wide economy appears stable.

## 27. Supply networks, logistics, inventory, and material authenticity

All material supply chains SHALL be represented as networks of suppliers, producers, warehouses, carriers, routes, retail and institutional buyers, and end users.

For each shipment, track as available and relevant:
- Shipment ID, goods and quantity, unit, batch/lot or SKU.
- Origin, destination, shipper, carrier, route and transport mode.
- Dispatch, expected arrival, actual arrival, and status.
- Purchase price, freight, insurance, duties/taxes, handling costs.
- Capacity, temperature or handling requirements, storage limits.
- Damage, spoilage, theft, rejection, shortage, return, disposal.
- Source evidence and confidence.

Shipment lifecycle may include planned, ordered, allocated, packed, dispatched, in transit, delayed, arrived, inspected, accepted, stored, partially delivered, rejected, returned, lost, or cancelled.

Inventory SHALL be tracked at the appropriate granularity: item, SKU, batch, category, or aggregate stock. Retail shelves, back rooms, warehouses, household pantries, farms, fuel depots, hospitals, and public reserves are separate locations and must not share an infinite global inventory.

Product identity SHALL distinguish:
- Verified real manufacturer and product.
- Verified brand/product family but unverified exact variant.
- Modeled generic product.
- Explicitly fictional product.

A real brand name does not prove a particular SKU, package, ingredient list, barcode, model year, or local availability. Product authenticity, specification confidence, and local stock availability are separate claims.

A product can be real but absent from a particular store at a particular time. A store can list an item but have zero sellable stock. A delivery can be delayed, damaged, short, or rejected. These states must be represented independently.

## 28. Infrastructure, utilities, and built environment

Infrastructure is a persistent asset network with capacity, location, ownership, operating condition, dependencies, and maintenance requirements.

Domains include, where relevant:
- Roads, bridges, rail, ports, airports, sidewalks and transit.
- Electricity generation, transmission, distribution and backup.
- Water supply, treatment, storage, wastewater and drainage.
- Fuel, heating, cooling and other energy systems.
- Telecommunications, internet, radio and emergency communications.
- Waste collection, recycling and disposal.
- Public buildings, schools, clinics, hospitals, fire stations, police facilities.
- Housing, commercial buildings, industrial sites and public spaces.

Assets degrade, fail, require inspection and maintenance, and may be repaired or replaced. Infrastructure capacity constrains population, commerce, emergency response, and daily routines.

Dependencies must be explicit. A power outage may affect refrigeration, water pumping, communications, traffic control, businesses, hospitals, and households. These effects must follow the dependency graph and available backup capacity, not appear as arbitrary side effects.

## 29. Government, law, public administration, and public finance

Government is an operating institution, not an omniscient narrator. It has jurisdiction, personnel, procedures, budgets, information limits, political constraints, and implementation capacity.

Model where relevant:
- Municipal, county, state/provincial, and national authorities.
- Elections, appointments, administrative roles, public records.
- Taxation, fees, transfers, borrowing, debt service and expenditure.
- Procurement, contracting, licensing, inspections and regulation.
- Land use, zoning, building codes, permits and public works.
- Public consultation, disputes, political pressure and institutional trust.
- Policy adoption, implementation delay, compliance, enforcement and unintended effects.

A law or policy existing on paper does not guarantee uniform enforcement or successful implementation. Administrative capacity, budgets, staff, local discretion, legal challenges, public compliance, and competing priorities affect outcomes.

Public budgets SHALL obey accounting constraints. Spending requires funding, borrowing authority, transfers, or an explicit deficit/debt mechanism. Public services cannot expand without staff, facilities, supplies, and operating resources.

## 30. Public safety, emergency response, and criminal justice

Public safety SHALL be integrated into the same world economy, institutions, geography, and information system. It is not a separate game mechanic that automatically spawns responders.

Model as applicable:
- Police, fire, emergency medical services, dispatch, emergency management.
- Staffing, shifts, fatigue, training, jurisdiction, equipment, vehicles and station coverage.
- Calls for service, reporting probability, dispatch queues, prioritization, competing incidents.
- Travel distance, road conditions, weather, availability and response-time uncertainty.
- Scene management, documentation, witness interviews, evidence handling and chain of custody.
- Investigation, legal thresholds, arrest authority, warrants, detention, charging, defense, courts, bail, sentencing, corrections and appeal.
- Accountability, oversight, complaints, misconduct investigation and public trust.

Crime SHALL be modeled as distinct events and behaviors, not inferred directly from a single social indicator. Recorded crime, victimization, reports, arrests, charges, convictions, and actual underlying incidence are different measures.

No arrest, conviction, or police arrival is guaranteed by the mere occurrence of an offense. Outcomes depend on discovery, reporting, jurisdiction, evidence, lawful authority, staffing, timing, and procedure. The simulation must respect the legal framework and period of the selected world instance.

## 31. Health, education, care, and human development

Human development systems SHALL connect individual life histories to institutional capacity and public resources.

Health:
- Primary care, hospitals, emergency services, pharmacies, public health, insurance/payment, staffing, beds, supplies, referrals and wait times.
- Illness, injury, disability, recovery, chronic conditions, prevention and health outcomes, subject to appropriate privacy and uncertainty.

Education:
- Schools, teachers, classrooms, attendance, curriculum, funding, transport, access, attainment and skills.
- Education influences future capabilities and labor-market matching, but must not mechanically determine an individual's destiny.

Care:
- Childcare, elder care, disability support, unpaid household care, social services and community support.
- Care responsibilities constrain time, mobility, labor participation, and household finances.

Institutional services require capacity and resources. Demand can exceed capacity, causing queues, delays, rationing, referral, or unmet need.

## 32. Population, households, migration, and social structure

Population changes through births, deaths, aging, migration, household formation and dissolution, and administrative reclassification.

Households may form, split, merge, relocate, experience births or bereavement, and change income or care arrangements. Migration decisions may depend on work, housing, family, education, safety, health, environment, policy, and personal preferences.

Social structure may include age, occupation, education, income, wealth, housing tenure, family structure, language, community participation, and other non-sensitive or appropriately modeled attributes. Sensitive characteristics must be handled with care and never fabricated as factual attributes of real people.

Aggregate population statistics must be calculated from the modeled population or clearly labeled as external estimates. Do not create demographic totals that conflict with individual and household records without documenting sampling, coverage, or uncertainty.

## 33. Information, media, reputation, and collective knowledge

Information is a resource and a causal flow. News, rumors, official notices, advertisements, private messages, social media, public records, and face-to-face conversations travel through networks with different reach, delay, reliability, and visibility.

Every information item should distinguish:
- What objectively happened.
- What was recorded or published.
- Who received or observed it.
- What each recipient believes.
- What is verified, disputed, false, outdated, or unknown.

Information propagation is not instantaneous or universal. People may never hear about an event, may hear only partial accounts, may distrust a source, or may misinterpret information. Institutions also operate with incomplete and delayed information.

Reputation, public opinion, panic, trust, coordination, and misinformation may emerge from communication dynamics. The renderer must not give every character access to the observer's global event ledger.

## 34. Ecology, climate, agriculture, and natural resources

The natural environment SHALL be represented as a dynamic system and as a constraint on human activity.

Relevant variables may include weather, seasonal patterns, soil, water availability, crops, livestock, biodiversity, pollution, land use, resource extraction, and climate hazards.

Agricultural production depends on land, seed, labor, machinery, fertilizer, water, weather, disease, storage, market access, and timing. Yield is not guaranteed by a calendar label.

Environmental shocks may affect supply, health, infrastructure, insurance, migration, public budgets, and local employment. Human activity may in turn affect the environment through resource use, waste, emissions, and land conversion.

Real-world climate and environmental data must be sourced and time-bounded where factual anchoring is claimed. Forecasts and estimates remain distinct from observed measurements.

## 35. Social cohesion, conflict, inequality, and collective action

Social outcomes emerge from interactions among people, households, organizations, institutions, and material conditions.

Possible processes include:
- Cooperation, mutual aid, volunteering and collective projects.
- Bargaining, labor disputes, strikes and workplace conflict.
- Neighborhood disputes, discrimination, exclusion and social fragmentation.
- Protests, civic campaigns, elections and organized advocacy.
- Inequality in income, wealth, housing, services and opportunity.
- Trust, legitimacy, social capital and institutional responsiveness.

No single macro variable should mechanically determine social behavior. For example, unemployment does not automatically cause crime, poverty does not imply violence, and economic growth does not guarantee social trust. The model must allow multiple pathways, countervailing factors, and individual variation.

## 36. Coupled causal dynamics and shock propagation

Every subsystem SHALL expose defined inputs, state transitions, outputs, constraints, and dependencies. Cross-system effects must travel through explicit causal links.

Examples of valid causal chains:
- Supplier failure → delayed shipments → inventory depletion → reduced sales or rationing → household substitution → business revenue change → labor-hour adjustments.
- Severe weather → road capacity reduction → emergency response delays and freight delays → utility stress → business interruption → household costs and public expenditure.
- Factory closure → layoffs → household income loss → lower local demand → secondary business stress → migration pressure and municipal tax changes.
- New hospital investment → construction demand → employment and procurement → improved service capacity after completion, subject to staffing and operating costs.
- Public safety incident → reporting and dispatch → resource allocation → investigation → legal process → possible changes in public trust and policy.

These are possible pathways, not guaranteed outcomes. The system must evaluate local state, timing, capacity, and countervailing effects before applying each transition.

The simulation SHALL support feedback loops, delays, thresholds, bottlenecks, cascading failures, adaptation, recovery, and path dependence. It must avoid instantaneous whole-world updates when real processes require time.

## 37. Time, scheduling, and temporal resolution

Different processes require different update frequencies:
- Seconds/minutes: movement, immediate perception, dispatch, transactions, acute events.
- Hours: shifts, deliveries, service queues, household routines, local weather impacts.
- Days/weeks: inventory replenishment, payroll, school attendance, business operations, public service demand.
- Months/quarters: budgets, hiring cycles, investment, housing markets, seasonal production.
- Years/decades: demographic change, infrastructure renewal, education cohorts, institutional evolution, long-term environmental change.

The scheduler SHALL coordinate these timescales without forcing every subsystem to update at every micro-tick. Aggregated periods must preserve important events, causal ordering, and accounting consistency.

Fast-forwarding is not permission to skip consequences. During time compression, the system must still process critical state transitions, threshold crossings, scheduled obligations, emergencies, and agent decisions at a resolution sufficient for the selected scenario. If detail cannot be computed, report the approximation and its limits.

## 38. Measurement, statistics, and observability

Every reported indicator SHALL specify:
- Definition and formula.
- Numerator and denominator where applicable.
- Population/geographic scope.
- Time window and update frequency.
- Data source and provenance.
- Whether observed, administrative, sampled, estimated, derived, forecast, or unknown.
- Confidence, coverage limitations, and known bias.

Examples:
- Unemployment rate is not the same as the share of all residents without jobs.
- Reported crime is not identical to actual crime incidence.
- Arrest rate is not conviction rate.
- Store inventory is not identical to goods in transit or supplier stock.
- GDP, business revenue, household income, and municipal tax receipts are different quantities.

The system SHALL preserve historical time series and allow comparison across periods. Revisions must be versioned; historical values must not silently change because the current state changed.

Dashboards are observer projections of underlying records. They must not become the source of truth themselves.

## 39. Evidence, calibration, and real-world anchoring

Each world instance must declare its anchoring mode:
- Empirically anchored: supported by identified sources and time periods.
- Partially anchored: some systems use real data while gaps use declared estimates.
- Synthetic but coherent: fictional parameters generated under explicit assumptions.
- Hybrid: real geography or institutions combined with fictional agents and events.

A real location does not make all details real. The existence of a real store does not prove its inventory; a real police department does not establish its historical staffing on a particular shift; a real brand does not prove a product's exact variant or price.

Use the established evidence labels from the core specification. Preserve source, date, scope, confidence, and contradictions. Do not invent citations, exact quantities, official staffing, inventory, crime statistics, or legal rules.

Where data is unavailable, use transparent parameter ranges or synthetic defaults and mark them as assumptions. Allow later replacement with verified evidence without rewriting unrelated world history.

## 40. Resource feasibility and institutional capacity

Every action by a person or organization must respect available resources and capabilities:
- Money, credit, labor, time, skills, materials and equipment.
- Physical capacity, storage, transport, energy and network bandwidth.
- Legal authority, permits, jurisdiction and procedural requirements.
- Institutional workload, queues, staffing, and competing priorities.

Intent does not create resources. A firm cannot deliver goods it does not possess; a hospital cannot treat unlimited patients; a town cannot spend money it has not raised or borrowed; a police department cannot dispatch the same officer to two simultaneous calls.

Resource shortages must produce explicit outcomes: delay, substitution, rationing, reduced service, cancellation, borrowing, repair, investment, or failure.

## 41. Uncertainty, missing data, and model boundaries

The system SHALL distinguish:
- Known state.
- Observed state.
- Reported but unverified state.
- Estimated state.
- Forecast state.
- Hidden state not available to a given observer.
- Unknown or unmodeled state.

A missing record is not proof that an event did not happen. An absence of reports is not proof of zero incidence. A model default is not a verified fact.

The simulation may use stochastic processes where appropriate, but randomness must be constrained by world state, documented assumptions, and reproducibility controls. Randomness must not be used to disguise missing causal logic.

Every world instance must declare what is simulated at individual resolution, what is aggregated, what is externalized, and what is outside scope.

## 42. Validation and consistency tests for the macro-social system

A world instance should not be considered validated merely because its narrative sounds plausible. Tests should include:

1. Stock-flow conservation: inventory, money, population, energy, and other modeled stocks reconcile.
2. Supply-chain traceability: shipments have sources, destinations, timing, and outcomes.
3. Capacity constraints: no institution or vehicle exceeds available capacity without an explicit overload mechanism.
4. Labor consistency: employment and unemployment metrics reconcile with the modeled labor force.
5. Public finance consistency: revenue, spending, debt, and transfers reconcile.
6. Event-to-statistic traceability: aggregate indicators can be traced to underlying records or declared estimates.
7. Causal propagation: a perturbation produces only effects supported by dependencies and timing.
8. Knowledge isolation: agents do not automatically know global state or private records.
9. Temporal consistency: events occur in valid order and delayed effects do not precede causes.
10. Institutional procedure: legal and administrative outcomes require the relevant authority, evidence, and process.
11. Recovery and resilience: outages, shortages, disasters, and institutional overload can persist, adapt, and recover through modeled mechanisms.
12. Sensitivity and uncertainty: results are tested against parameter ranges rather than presented as uniquely determined when evidence is weak.

Test outcomes must use the core statuses: IN_PROGRESS, COMPLETED, INTERRUPTED, BLOCKED, NOT_EXECUTED, EXPIRED. Passing a structural test does not prove empirical accuracy.

## 43. Integration rule: one world state, many specialized systems

All specialized subsystems SHALL share a common world identity, time standard, spatial reference, entity registry, event ledger, resource accounting, evidence model, and scheduler.

The product/retail model, police and justice model, supply-chain model, labor market, household model, government, health, education, infrastructure, environment, and information network are not independent simulations that exchange vague summaries. They are coordinated views and processes over a shared world state.

Subsystem boundaries exist to make the architecture manageable, not to isolate consequences. A transaction may affect inventory, firm cash flow, household expenditure, tax receipts, and future procurement. A road closure may affect freight, commuting, emergency response, school attendance, and access to healthcare.

No subsystem may overwrite another subsystem's state without a valid event, authority, and causal record. Conflicts must be surfaced and resolved through explicit priority and ownership rules.

## 44. Instance initialization contract

Before running a macro-social world, initialize or explicitly mark unknown:
- Geography, climate, calendar, administrative boundaries and external connections.
- Population, households, demographics and settlement patterns.
- Organizations, firms, public institutions and their capabilities.
- Infrastructure, utilities, housing and transport.
- Main sectors, supply networks, imports, exports and resource dependencies.
- Laws, jurisdictions, public budgets and institutional procedures.
- Health, education, care and emergency service capacity.
- Environmental resources, hazards and seasonal conditions.
- Data sources, synthetic assumptions, uncertainty ranges and abstraction boundaries.
- Simulation resolution, update schedules, and validation requirements.

If the requested fidelity exceeds available evidence or computational capacity, the system must say so and propose an explicit approximation. It must not silently invent a fully detailed town.

## 45. Final governing principle

**Reality Kernel simulates a world in which people and institutions exist inside shared material, social, legal, economic, informational, spatial, and environmental constraints.**

The world does not exist to serve the player. It continues through ordinary routines, delayed consequences, resource limitations, institutional procedures, conflicting interests, accidents, cooperation, failure, adaptation, and change.

Every macro indicator must arise from the world. Every consequential flow must have a source and destination. Every institutional action must have capacity and authority. Every agent must act from its own limited knowledge. Every result must remain consistent with time, resources, evidence, and causality.

The target is not maximal verbosity or an illusion of detail. The target is a coherent, auditable, evolving artificial society whose local events and macro-level outcomes belong to the same persistent world.


---

# PART II · UNIFIED WORLD EXECUTION ARCHITECTURE V2.0

Source: `specs/REALITY_KERNEL_UNIFIED_WORLD_EXECUTION_ARCHITECTURE_V2.0.md`

# REALITY KERNEL V2.0 · UNIFIED WORLD EXECUTION ARCHITECTURE

**Status:** Architecture specification / review draft  
**Version:** 2.0.0  
**Compatibility target:** REALITY_KERNEL_TEXT_SIMULATION_CORE_V1.0 and its Integrated Societal Dynamics Framework  
**Normative language:** SHALL / MUST = required for conformance; SHOULD = recommended; MAY = optional  
**Implementation status:** This document defines architecture, contracts, invariants, and validation requirements. It does not claim that a production runtime, numerical solver, empirical calibration, or live real-world data integration already exists.

---

## 0. Executive definition

Reality Kernel V2.0 defines how a persistent artificial world is represented, advanced, changed, audited, and observed.

V1.0 describes the principal world domains and agent capabilities. V2.0 adds the missing execution contract that binds those domains into one coherent simulation:

1. One authoritative, versioned Unified World State.
2. A deterministic state-transition and event-commit protocol.
3. A multi-timescale scheduler with explicit causal ordering.
4. Human behavior grounded in bounded cognition, personality, physiology, social context, and available action.
5. A causal-history graph that preserves provenance and delayed consequences.
6. Institutions modeled as resource-constrained organizations with authority, procedures, and internal decision processes.
7. Real-world entity and fact grounding with provenance, temporal validity, confidence, and explicit synthetic-data boundaries.
8. A validation and calibration framework that tests invariants, behavior, empirical fit, robustness, and long-run stability separately.

The target is not to generate convincing prose. The target is to maintain a coherent, inspectable world in which prose is only one possible observation interface.

### 0.1 Governing rule

Every consequential change to the world SHALL be represented as a state transition with:
- a valid actor or process;
- a time and spatial context where applicable;
- prerequisites and constraints;
- a committed event or explicit rejection;
- affected entities and variables;
- evidence/provenance status;
- causal links;
- an outcome status;
- an audit record.

A narrative statement alone MUST NOT silently mutate world state.

### 0.2 Non-goals

This specification does not claim:
- perfect prediction of real people or societies;
- that every real-world fact can be verified;
- that all entities can be simulated at individual resolution;
- that stochastic behavior is automatically realistic;
- that a language model is a reliable numerical solver;
- that architectural completeness equals software implementation;
- that a plausible output proves empirical accuracy.

---

## 1. Relationship to V1.0 and compatibility

V2.0 is an additive execution architecture. It does not replace the V1.0 text simulation core, Integrated Societal Dynamics Framework, or the user's original rule library.

### 1.1 Responsibility split

- V1.0 defines core world domains, agent cognition, social/economic systems, evidence categories, and simulation principles.
- V2.0 defines shared state ownership, event transactions, scheduling, cross-system execution, behavioral coupling, institutional execution, grounding, and conformance tests.
- World-instance files define the particular geography, population, organizations, laws, initial conditions, and abstraction boundaries.
- Runtime implementations translate these contracts into software, databases, solvers, model calls, and user interfaces.

### 1.2 Conflict resolution

When specifications conflict:
1. Platform safety and applicable law remain external hard constraints.
2. The world constitution and explicit world-instance constraints govern the simulated world.
3. V2.0 execution invariants govern state mutation, scheduling, provenance, and validation.
4. V1.0 domain rules govern specialized subsystem behavior where compatible.
5. Older or instance-specific rules apply only where they do not contradict higher-priority constraints.
6. Unresolved conflicts MUST be surfaced as BLOCKED or UNKNOWN; they MUST NOT be silently resolved by inventing facts.

### 1.3 Migration

A V1.0 world instance MAY be migrated by:
- assigning stable IDs to existing entities;
- importing existing state as a baseline snapshot;
- labeling unknown or inferred fields;
- creating initial provenance records;
- creating an initial event-ledger checkpoint;
- mapping old subsystem values to V2.0 state owners;
- recording unresolved contradictions in a migration report.

Migration MUST NOT fabricate historical events merely to fill missing fields.

---

## 2. Unified World State (UWS)

### 2.1 Definition

The Unified World State is the authoritative representation of the simulated world at a committed simulation time.

Let:

    W(t, v) = {entities, relations, variables, resources, institutions, environment, events, evidence, schedules}

where:
- t is simulation time;
- v is the committed world-state version;
- all stateful subsystems read from a consistent committed version;
- all writes occur through the transition protocol.

There SHALL be one logical world state per world instance. It may be physically partitioned across services or storage systems, but partitioning MUST NOT create independent contradictory truths.

### 2.2 Core registries

Every world instance SHALL maintain:

1. World Registry — world ID, timeline, calendar, time zone, spatial reference, ruleset version.
2. Entity Registry — stable identity and type for every modeled entity.
3. Relation Registry — typed, time-bounded relationships between entities.
4. Variable Registry — canonical variable names, units, domains, owners, update rules.
5. Resource Ledger — quantities, ownership, location, quality, reservations, and transfers.
6. Event Ledger — committed, rejected, pending, and superseded events.
7. Evidence Registry — source, claim, provenance, confidence, temporal scope, and access rules.
8. Institution Registry — authority, jurisdiction, procedures, staffing, capacity, and budgets.
9. Schedule Registry — future tasks, appointments, deliveries, deadlines, and recurring processes.
10. Model Registry — subsystem versions, parameters, random seeds, calibration profiles, and known limitations.

### 2.3 Entity identity

Each entity SHALL have:
- globally unique world-scoped ID;
- entity type;
- creation time;
- lifecycle status;
- current and historical attributes;
- ownership or controlling authority where applicable;
- spatial position or declared non-spatial status;
- provenance for externally grounded attributes;
- access-control and knowledge-visibility rules.

Names are labels, not identities. Two entities with the same name MUST remain distinguishable. An entity changing its name MUST NOT acquire a new identity unless the world rules explicitly model dissolution and replacement.

### 2.4 Canonical entity classes

The registry SHOULD support, without being limited to:
- person, household, social group;
- business, nonprofit, government body, agency, department, institution;
- product, product variant, SKU, batch, shipment, inventory lot;
- asset, building, parcel, vehicle, machine, infrastructure component;
- location, road segment, route, service area, jurisdiction;
- resource, account, contract, debt, payment, tax obligation;
- event, claim, document, media item, policy, legal case;
- ecological population, habitat, weather cell, hazard.

### 2.5 State ownership

Every mutable field SHALL have one authoritative owner subsystem. Other systems may submit commands or read projections but MUST NOT write the field directly.

Examples:
- household cash balance: household finance ledger;
- store on-hand inventory: retail inventory ledger;
- officer availability: personnel/duty and dispatch resource manager;
- road passability: transport/infrastructure state owner;
- person's current belief: that person's cognitive state;
- official agency case status: the responsible institution's case-management state.

A cross-system change is committed as a transaction affecting all relevant owners, or as a sequence of explicitly linked transactions when atomicity is impossible. Partial completion MUST be represented, never hidden.

### 2.6 State projections

UI panels, maps, statistics, agent cards, and narrative summaries are projections of committed state. They are not independent state stores.

Every projection SHOULD identify:
- source world version;
- last updated simulation time;
- aggregation level;
- filters and inclusion rules;
- whether values are measured, estimated, forecast, synthetic, or unknown.

A stale projection MUST be labeled stale when its lag could affect interpretation.

---

## 3. World Execution and State Transition Engine

### 3.1 Transition contract

A world transition is a validated operation:

    T(W_v, command, context) -> {W_v+1, outcome, events, audit}

A command is an attempted change. It is not proof that the change succeeded.

The engine SHALL evaluate:
1. actor/process identity and authority;
2. preconditions;
3. time and spatial feasibility;
4. knowledge and information available to the actor;
5. physical, social, legal, institutional, and resource constraints;
6. conflicts with concurrent operations;
7. subsystem-specific transition rules;
8. resulting state deltas;
9. event and provenance records;
10. post-transition invariants.

Possible outcomes include:
- COMMITTED;
- PARTIALLY_COMMITTED;
- REJECTED;
- DEFERRED;
- BLOCKED;
- EXPIRED;
- INTERRUPTED;
- FAILED;
- UNKNOWN_PENDING_RECONCILIATION.

### 3.2 Command / event / state distinction

The architecture MUST distinguish:

- Command: an attempt or request, such as “purchase item” or “dispatch unit”.
- Event: a recorded occurrence, such as “payment authorized” or “unit assigned”.
- State: the resulting committed facts, such as updated cash balance or unit status.

A command may produce zero, one, or multiple events. An event may affect multiple state owners. A command MUST NOT be displayed as a successful event before commit.

### 3.3 Transaction envelope

Each transition SHOULD carry:

    transaction_id
    world_id
    actor_id_or_process_id
    command_type
    issued_at_sim_time
    effective_time
    observed_world_version
    preconditions
    requested_changes
    authority_basis
    evidence_refs
    idempotency_key
    random_seed_ref_if_applicable
    expected_affected_owners

The committed result SHALL add:
- outcome;
- committed world version;
- event IDs;
- actual state deltas;
- rejected or deferred portions;
- validation results;
- audit trace.

### 3.4 Atomicity and partial completion

A transaction affecting several ledgers SHOULD be atomic where practical.

If true atomicity is unavailable, use a documented saga:
- each committed step creates an event;
- each pending step has a status and deadline;
- compensation is a new event, not deletion of history;
- unresolved partial transactions remain visible;
- duplicate delivery is prevented with idempotency keys.

The system MUST NOT report “purchase complete” if inventory was decremented but payment failed, or “dispatch complete” if assignment was recorded but the unit never accepted or could not respond.

### 3.5 Preconditions and constraint evaluation

Preconditions may include:
- actor is alive, present, capable, and authorized;
- object exists and is accessible;
- sufficient time remains;
- route is traversable;
- resources are available and not already committed;
- counterpart consents or legal authority exists;
- information threshold is met;
- institution's procedure permits the action.

Constraints SHALL be typed:
- physical;
- physiological;
- temporal;
- spatial;
- informational;
- financial;
- material;
- social;
- legal;
- organizational;
- environmental;
- computational.

Failure MUST return the specific unmet constraints where safe and appropriate. The renderer may summarize them, but the underlying audit must preserve them.

### 3.6 Invariants

The transition engine SHALL check relevant invariants before and after commit. Examples:
- no negative inventory unless backorders/overdraft are explicitly modeled;
- money transfers reconcile across payer, payee, and intermediary ledgers;
- one person cannot occupy two incompatible locations at the same instant;
- one officer or vehicle cannot be assigned to mutually exclusive tasks;
- a deceased entity cannot perform ordinary actions after death;
- a closed institution cannot accept normal operations unless an exception is modeled;
- a shipment cannot arrive before dispatch;
- an agent cannot use information outside its access/knowledge model;
- a legal outcome cannot occur without required authority and process.

An invariant violation MUST block, quarantine, or explicitly flag the transition. It MUST NOT be silently normalized.

### 3.7 Concurrency and conflict resolution

Concurrent commands SHALL be evaluated against a consistent snapshot. The engine SHOULD use optimistic version checks or equivalent concurrency control.

Conflicts are resolved by:
1. explicit world rules and legal priority;
2. ownership and authority;
3. resource reservation order;
4. effective time and deadline;
5. declared priority policy;
6. deterministic tie-breaker recorded in audit.

No arbitrary narrative preference may decide a resource conflict.

### 3.8 Idempotency and replay

Replaying the same committed command with the same idempotency key MUST NOT duplicate effects.

A world snapshot plus event sequence and model/version metadata SHOULD be sufficient to reproduce a run within declared determinism limits. If stochastic or external model outputs prevent exact replay, the system MUST preserve the original outputs, seeds, and model identifiers, and label replay as exact, bounded, or non-reproducible.

---

## 4. Multi-timescale Scheduler and Causal Clock

### 4.1 Multiple clocks

The world SHALL distinguish:
- simulation clock;
- wall clock of the host runtime;
- local civil time and time zone;
- subsystem update clocks;
- event effective time;
- event observation/recording time.

A world may be paused while the host clock continues. A world may advance faster or slower than real time. These clocks MUST NOT be conflated.

### 4.2 Time resolution

A world instance declares its minimum meaningful resolution and subsystem schedules. It MAY use:
- continuous or fine-grained updates for movement and immediate interaction;
- short ticks for conversation, perception, and dispatch;
- medium ticks for work, shopping, travel, and service queues;
- long ticks for payroll, production, school, finance, and institutional cycles;
- periodic aggregation for population, economy, ecology, and public indicators.

The system SHOULD avoid updating every variable at every tick when no relevant process is due.

### 4.3 Scheduler phases

A standard execution cycle SHOULD use these phases:

1. Ingest external inputs and due scheduled commands.
2. Freeze a committed read snapshot.
3. Update environmental boundary conditions.
4. Generate eligible perceptions and observations.
5. Run agent and institution deliberation within compute budgets.
6. Submit candidate commands.
7. Validate constraints and resolve conflicts.
8. Commit accepted state transitions and events.
9. Schedule delayed effects and follow-up tasks.
10. Reconcile ledgers and evaluate invariants.
11. Produce projections and observer output.
12. Record scheduler, model, and audit metadata.

Phase ordering MAY vary by world model, but dependencies and causal ordering MUST be explicit.

### 4.4 Fast-forward

Fast-forward is not “skip text”. It is a controlled execution mode.

The scheduler SHALL:
- identify all due events and scheduled processes in the interval;
- preserve mandatory intermediate transitions;
- use aggregation only where the instance declares it safe;
- retain critical events at individual resolution;
- prevent effects from occurring before causes;
- stop at configured interrupt conditions;
- report which processes were simulated exactly, aggregated, approximated, or skipped as out of scope.

If a fast-forward interval crosses a critical event, the engine MUST stop at that event or execute it using an explicitly validated event-driven method.

### 4.5 Pause, interruption, and resume

Pause prevents new simulation-time advancement. It does not erase pending commands or committed events.

Resume MUST:
- validate current world version;
- inspect pending transactions;
- restore scheduler queues;
- check expired deadlines;
- reconcile external inputs;
- continue without duplicating committed effects.

### 4.6 Time uncertainty

If the initial absolute time is unknown, the world MAY use relative time (T+N). The system MUST NOT invent a calendar date or local clock merely to make output look complete.

---

## 5. Human Behavioral Dynamics System

### 5.1 Purpose

The Human Behavioral Dynamics System (HBDS) operationalizes V1.0 cognition. It models people as bounded, embodied, socially situated agents, not as perfectly rational planners or interchangeable dialogue generators.

### 5.2 Agent state domains

An agent SHOULD include:
- stable identity and biography;
- personality and temperament parameters;
- values, goals, commitments, habits;
- skills, education, experience, limitations;
- physiological state;
- emotional and affective state;
- attention and current cognitive load;
- beliefs, uncertainty, and knowledge provenance;
- episodic, semantic, procedural, and social memory;
- relationships and social roles;
- financial/material situation;
- current location, activity, and available resources;
- plans, intentions, pending actions, and obligations.

Sensitive personal attributes MUST only be modeled when relevant, lawful, and explicitly justified by the world instance. Avoid gratuitous inference.

### 5.3 Stable traits and dynamic state

The model MUST distinguish:
- relatively stable traits;
- learned dispositions;
- current state;
- temporary context;
- observed behavior.

A single action MUST NOT automatically redefine a person's personality. Trait updates require repeated evidence, a meaningful life event, or an explicit learning mechanism.

### 5.4 Behavior generation pipeline

A candidate action SHOULD be generated through:

1. Perception: what signals are physically and cognitively accessible?
2. Attention: which signals receive limited attention?
3. Interpretation: what does the agent think is happening?
4. Memory retrieval: what past experiences or knowledge are activated?
5. Appraisal: how does the situation relate to goals, values, threats, and expectations?
6. Motivation: what competing needs and commitments are active?
7. Option generation: what actions does the agent know how to perform?
8. Feasibility screening: which options are possible with current time, location, skill, resources, authority, and social conditions?
9. Decision: select, defer, avoid, negotiate, or do nothing.
10. Execution: submit a command to the transition engine.
11. Outcome learning: update beliefs, memory, and expectations from observed consequences.

The selected intention is not the executed action. The submitted action is not the committed outcome.

### 5.5 Individual differences

Agents SHOULD differ in:
- trait profiles;
- risk tolerance;
- sociability;
- conscientiousness;
- openness to experience;
- emotional reactivity;
- patience and impulsivity;
- trust thresholds;
- conflict style;
- time horizon;
- learning rate;
- attention allocation;
- cognitive capacity and stress response.

These parameters are tendencies, not deterministic scripts. The same person may behave differently across contexts.

### 5.6 Emotion dynamics

Emotion state SHOULD include:
- eliciting appraisal;
- intensity;
- valence and arousal or an equivalent representation;
- target/object;
- onset time;
- expected decay;
- persistence factors;
- regulation strategy;
- behavioral influence.

Emotion MUST influence attention, memory retrieval, risk appraisal, and action selection without overriding every other mechanism. Emotional state may be mixed, ambivalent, suppressed, misattributed, or poorly understood by the agent.

### 5.7 Cognitive bias and error

The model MAY represent bounded rationality, confirmation bias, availability effects, anchoring, attribution error, motivated reasoning, overconfidence, and social conformity.

Biases MUST be context-sensitive tendencies, not mandatory defects. Agents may correct errors through evidence, feedback, expertise, reflection, or trusted communication.

### 5.8 Memory and forgetting

Memory records SHOULD distinguish:
- event experienced directly;
- event witnessed indirectly;
- information received from another person;
- media/document information;
- inference;
- rumor;
- imagined or dreamed content.

Memory attributes SHOULD include source, confidence, salience, emotional encoding, time, retrieval history, and decay/consolidation behavior.

Forgetting MUST NOT delete objective world history. It changes the agent's accessible memory, not the event ledger.

Memory reconstruction may introduce distortion, but the model SHOULD retain a trace of the original source when available.

### 5.9 Social cognition

Agents MAY model trust, reputation, status, norms, affiliation, obligation, reciprocity, conflict, stigma, and group identity.

Social beliefs are agent-specific. Public reputation may differ from private belief. A relationship MUST be represented as potentially asymmetric: A's trust in B need not equal B's trust in A.

### 5.10 Stress, fatigue, and physiology

Physiological state and cognitive state SHALL interact. Sleep debt, hunger, pain, illness, intoxication, exertion, and environmental exposure may affect attention, mood, reaction time, judgment, and capacity.

Effects MUST be bounded by declared model assumptions and MUST NOT be treated as universal deterministic formulas without evidence.

### 5.11 Planning and plan failure

Plans SHALL contain:
- goal;
- subgoals;
- preconditions;
- required resources;
- expected duration;
- dependencies;
- deadlines;
- contingency branches;
- confidence;
- cancellation conditions.

Plans can be abandoned, delayed, revised, forgotten, or blocked. The engine MUST not force success because a plan was declared.

### 5.12 Learning and development

Learning may occur through:
- direct experience;
- instruction;
- observation;
- practice;
- feedback;
- social transmission;
- institutional training.

Learning rates and retention differ by person, task, context, and prior knowledge. The model SHOULD prevent implausible instant mastery.

### 5.13 Behavioral realism safeguards

- Do not assign every NPC a constant stream of dramatic events.
- Do not make every conversation maximally articulate.
- Allow mundane routines, silence, distraction, mistakes, indecision, avoidance, and non-response.
- Do not infer private thoughts as objective facts.
- Do not give agents omniscient access to the observer layer.
- Do not treat an LLM-generated explanation as proof of an internal causal mechanism.
- If cognition is approximated by a language model, preserve input context, model identity, output, and confidence/limitations where feasible.

---

## 6. Causal History and World Continuity Engine

### 6.1 Event-sourced history

The event ledger is append-oriented. Committed events are not silently overwritten or deleted.

Corrections SHALL be represented by:
- correction event;
- superseding event;
- retraction with reason;
- revised interpretation;
- new evidence.

The original record remains inspectable subject to privacy and access rules.

### 6.2 Event schema

Each consequential event SHOULD include:

    event_id
    event_type
    world_id
    effective_time
    recorded_time
    location_or_scope
    actors
    subjects
    objects
    initiating_command_id
    preconditions
    outcome_status
    state_delta_refs
    evidence_refs
    causal_parent_event_ids
    causal_mechanism
    uncertainty
    visibility_and_access
    subsystem_owner
    world_version

### 6.3 Causal graph

Events and state changes form a directed causal graph. Edges SHALL be typed, for example:
- enables;
- prevents;
- triggers;
- contributes_to;
- delays;
- consumes;
- transfers;
- reports;
- observes;
- authorizes;
- supersedes;
- contradicts.

A causal edge means the model asserts a declared mechanism, not merely temporal succession.

### 6.4 Direct, mediated, and delayed effects

The system SHOULD distinguish:
- direct effects;
- effects mediated by another entity or institution;
- delayed effects;
- cumulative effects;
- feedback effects;
- coincidental events with no causal link.

A causal claim MUST NOT be added solely because two events occurred near each other in time.

### 6.5 Consequence propagation

When a state change occurs, the engine identifies affected dependencies and schedules eligible downstream processes.

Example: business closure may affect:
- employee wages and employment status;
- supplier receivables and future orders;
- landlord occupancy and rental income;
- household consumption;
- tax receipts;
- local service availability;
- property maintenance;
- competitor demand.

Each effect must pass its own constraints and may be delayed, offset, or fail to occur.

### 6.6 Feedback loops

Feedback loops SHALL be represented explicitly with:
- variables involved;
- direction and sign;
- delay;
- threshold or saturation;
- stabilizing/destabilizing conditions;
- model confidence.

Examples include price-demand-inventory loops, congestion-commute loops, trust-cooperation loops, and public budget-service loops.

### 6.7 Counterfactuals

Counterfactual analysis MUST run in a forked branch or isolated copy of world state. It MUST NOT mutate the canonical history.

The result must identify changed assumptions and distinguish observed history from hypothetical outcomes.

### 6.8 Continuity checkpoint

A checkpoint SHOULD preserve:
- world version and simulation time;
- entity and relation state;
- resource ledgers;
- event sequence position;
- pending commands and scheduled tasks;
- agent cognitive snapshots;
- institution case states;
- random seeds and model versions;
- unresolved conflicts and uncertainty;
- validation report.

---

## 7. Institutional and Governance Dynamics

### 7.1 Institutions as active entities

An institution is not merely a label or statistic. It is an organization with:
- legal identity and jurisdiction;
- mission and authority;
- internal structure;
- personnel and roles;
- budgets and assets;
- procedures and service capacity;
- records and information systems;
- incentives and constraints;
- external dependencies;
- performance and accountability mechanisms.

### 7.2 Internal organization

An institution SHOULD model:
- leadership and delegated authority;
- departments and reporting lines;
- role-specific permissions;
- staffing levels and schedules;
- workload and queues;
- training and competence;
- communication channels;
- internal policies;
- procurement and maintenance;
- oversight and audit.

An institution may have formal authority but lack personnel, budget, equipment, information, or time to exercise it.

### 7.3 Procedure state machines

High-consequence institutional workflows SHOULD be represented as explicit state machines.

Example generic case lifecycle:
- received;
- acknowledged;
- triaged;
- assigned;
- active;
- awaiting information;
- referred;
- resolved;
- closed;
- reopened;
- expired.

Transitions require declared prerequisites, authority, evidence, and time. The exact workflow is world- and jurisdiction-specific.

### 7.4 Public safety and justice

Police, emergency services, courts, corrections, and regulators SHALL respect:
- jurisdiction;
- staffing and duty status;
- dispatch and travel time;
- equipment and vehicle availability;
- competing incidents;
- legal authority;
- evidentiary standards;
- due process;
- inter-agency coordination;
- documentation and review.

No automatic arrest, conviction, rescue, or enforcement outcome is permitted. Outcomes may be unresolved, delayed, mistaken, or unsuccessful.

The simulation SHOULD focus on institutional capacity, lawful process, and social consequences, not operational instructions for evading law enforcement or committing wrongdoing.

### 7.5 Government and public finance

Public institutions SHOULD track:
- revenue sources;
- appropriations;
- obligations;
- payroll;
- procurement;
- debt and interest;
- grants and transfers;
- service outputs;
- reserves and contingencies.

A budget allocation is not the same as cash paid, a contract awarded, goods delivered, or a service provided. These are distinct states and events.

### 7.6 Organizations and firms

Businesses and nonprofits SHOULD model:
- ownership and governance;
- capital and liabilities;
- production/service capacity;
- labor and payroll;
- procurement;
- inventory;
- customers and contracts;
- compliance obligations;
- maintenance;
- cash flow and insolvency risk.

A firm can be legally active but operationally closed, temporarily suspended, or unable to supply a particular product.

### 7.7 Institutional failure and adaptation

Institutions may experience:
- overload;
- vacancies;
- budget shortfalls;
- equipment failure;
- policy conflict;
- corruption or misconduct;
- information failure;
- public distrust;
- inter-agency disagreement.

Failure and recovery MUST arise from modeled mechanisms. The system must not assume ideal competence or universal dysfunction.

---

## 8. Real-World Entity and Fact Verification System

### 8.1 Purpose

This system governs how a simulated world anchors itself to real places, products, organizations, laws, people, and public data.

Real-world grounding is a provenance discipline, not a license to invent detail.

### 8.2 Fact classes

Every externally grounded claim SHOULD be labeled:

- VERIFIED: supported by an identified reliable source for the stated scope and time.
- PARTIALLY_VERIFIED: entity or broad claim is supported, but one or more attributes remain uncertain.
- REPORTED: attributed to a source but not independently confirmed.
- ESTIMATED: derived using a declared method and assumptions.
- SYNTHETIC: generated for the simulation.
- FICTIONAL: intentionally invented world content.
- UNKNOWN: not established.
- DISPUTED: credible sources materially conflict.

These labels describe evidence status, not moral or narrative importance.

### 8.3 Provenance record

Each fact SHOULD include:
- claim ID;
- subject and predicate;
- value and unit;
- source ID and source type;
- source publication or retrieval time;
- valid-from and valid-to time, if known;
- geographic and jurisdictional scope;
- extraction or derivation method;
- confidence and limitations;
- verification status;
- reviewer or process;
- supersession history.

### 8.4 Temporal validity

A fact may be true at one time and false later.

The system MUST distinguish:
- publication time;
- retrieval time;
- observation time;
- valid time;
- simulation effective time.

“Exists”, “currently operates”, “open now”, “in stock now”, and “available for purchase now” are different claims.

### 8.5 Entity resolution

Entity matching SHOULD consider:
- canonical name and aliases;
- address and coordinates;
- legal identifiers where available and appropriate;
- product manufacturer and brand;
- model/variant/SKU;
- packaging and unit size;
- time period;
- source agreement.

Name similarity alone is insufficient for high-confidence identity matching.

### 8.6 Product and retail grounding

A product record SHOULD distinguish:
- manufacturer;
- brand;
- product family;
- model or formulation;
- variant;
- SKU/GTIN where available;
- package size and unit;
- market/region;
- production or discontinuation period;
- retail listing;
- store-specific inventory lot;
- on-hand, reserved, damaged, in-transit, and available-to-promise quantities.

A real product existing somewhere does not prove a specific store currently stocks it. A listing does not prove physical inventory. A price from one market or date MUST NOT be silently reused as a current local price.

### 8.7 Geographic and institutional grounding

Real towns, agencies, roads, hospitals, schools, laws, and jurisdictions SHOULD be anchored to source-backed records. If precise staffing, budgets, inventory, or internal procedures are not public, mark them UNKNOWN or SYNTHETIC rather than fabricating precision.

### 8.8 Source hierarchy and conflicts

Source quality depends on claim type. Prefer primary official records for legal status, government boundaries, official statistics, and institutional publications; manufacturer records for product specifications; direct provider records for current availability; and reputable secondary sources for context.

No source hierarchy is absolute. Conflicts MUST be retained and explained. A source's authority for one claim does not make it authoritative for every claim.

### 8.9 Freshness and revalidation

Time-sensitive facts SHOULD have a freshness policy:
- stable facts: periodic or event-triggered review;
- changing facts: short validity windows;
- live availability: query at point of use where possible;
- historical facts: preserve period-specific sources.

Expired facts may remain in historical records but MUST NOT be presented as current without revalidation.

### 8.10 Real/synthetic boundary

A world instance may combine real geography with synthetic residents, businesses, or operational data. It MUST clearly declare the boundary. Synthetic detail MUST NOT be represented as an actual private record or official fact about a real person or institution.

---

## 9. Shared Resource, Transaction, and Flow Accounting

### 9.1 Conservation principle

Every modeled flow SHALL have a source, destination, quantity, unit, time, and status, unless explicitly modeled as loss, transformation, or measurement error.

### 9.2 Ledgers

The world SHOULD maintain separate but reconcilable ledgers for:
- money and financial claims;
- physical inventory and materials;
- labor time and employment;
- energy and utilities;
- transport capacity;
- institutional budgets;
- housing and land use;
- water and ecological resources.

### 9.3 Inventory states

Inventory SHOULD distinguish:
- ordered;
- confirmed;
- in production;
- dispatched;
- in transit;
- received;
- inspected;
- on hand;
- reserved;
- allocated;
- sold;
- returned;
- damaged;
- expired;
- written off.

Do not collapse the whole supply chain into a single “stock” number.

### 9.4 Financial states

Financial processes SHOULD distinguish:
- quoted;
- authorized;
- invoiced;
- payable/receivable;
- settled;
- reversed;
- disputed;
- overdue;
- written off.

A purchase order is not payment. Revenue recognition is not necessarily cash receipt. Debt is not cash.

### 9.5 Capacity and reservations

Resources can be unavailable because they are reserved, under maintenance, inaccessible, incompatible, or committed elsewhere. Reservation and release MUST be explicit events.

### 9.6 Aggregation

Aggregated statistics MUST reconcile to underlying records or declared estimates. If aggregation loses detail, preserve the source-level totals and aggregation method.

---

## 10. Social and Macro-System Coupling

### 10.1 Common state, specialized models

Households, firms, labor markets, retail, supply chains, public finance, transport, health, education, housing, environment, media, and justice are specialized processes over the same world state.

### 10.2 Cross-domain dependency registry

Each dependency SHOULD declare:
- source variable or event;
- target variable or process;
- causal mechanism;
- delay distribution or update schedule;
- direction and functional form;
- thresholds and saturation;
- parameter source;
- uncertainty;
- validation tests.

### 10.3 Avoiding double counting

The same person, payment, shipment, or incident MUST NOT be counted twice because it appears in multiple subsystem views. Shared entity and event IDs are required.

### 10.4 Macro indicators

Population, unemployment, prices, crime rates, service coverage, business survival, fiscal balance, and similar indicators MUST be derived from a declared population, denominator, time window, and inclusion rule.

When data is incomplete, report ranges, confidence, or UNKNOWN. Do not manufacture exactness.

### 10.5 Emergence

Macro patterns may emerge from local interactions. The system SHOULD avoid directly imposing a desired macro trend unless the world instance explicitly defines it as an external boundary condition or policy target.

---

## 11. Uncertainty, Stochasticity, and Model Governance

### 11.1 Uncertainty decomposition

Distinguish:
- measurement uncertainty;
- source uncertainty;
- parameter uncertainty;
- model-structure uncertainty;
- stochastic variation;
- hidden-state uncertainty;
- missing-data uncertainty;
- scenario uncertainty.

### 11.2 Randomness

Stochastic processes MUST have:
- declared purpose;
- seed or seed policy;
- parameter source;
- distribution or sampling rule;
- affected variables;
- reproducibility status;
- sensitivity analysis.

Randomness MUST NOT substitute for causal reasoning or fill unknown facts without disclosure.

### 11.3 Model registry

Every subsystem SHOULD record:
- model name and version;
- implementation or prompt version;
- parameter set;
- data dependencies;
- calibration date;
- known failure modes;
- intended domain;
- compute budget;
- fallback behavior.

### 11.4 Language-model governance

When a language model proposes beliefs, plans, dialogue, or actions:
- its input context MUST be bounded by agent knowledge;
- output is a proposal, not a committed state change;
- the transition engine validates any action;
- generated facts require provenance or synthetic labeling;
- model identity and relevant settings SHOULD be recorded;
- refusals, uncertainty, malformed outputs, and timeouts need explicit handling;
- the model MUST NOT be treated as a hidden authoritative world database.

### 11.5 Graceful degradation

If a model or subsystem is unavailable:
- preserve committed state;
- mark affected outputs unavailable or approximate;
- use a declared fallback only if valid;
- do not invent successful actions;
- resume from a consistent checkpoint.

---

## 12. Validation, Calibration, and Scientific Evaluation

### 12.1 Three separate claims

The system MUST distinguish:
1. Structural validity — internal rules and data structures are coherent.
2. Behavioral validity — simulated processes behave plausibly under declared assumptions.
3. Empirical validity — outputs match appropriate real-world evidence within declared tolerances.

Passing one category does not imply passing the others.

### 12.2 Test layers

A conformance suite SHOULD include:

A. Schema tests
- required fields;
- ID uniqueness;
- type and unit validity;
- referential integrity;
- time ordering.

B. Invariant tests
- money and inventory reconciliation;
- capacity limits;
- unique occupancy;
- authority and access;
- no impossible temporal order.

C. Causal tests
- cause precedes effect;
- declared dependencies propagate;
- unrelated variables do not change without a mechanism;
- delayed effects respect delay;
- corrections preserve history.

D. Cognitive tests
- knowledge isolation;
- source-sensitive belief;
- memory forgetting without objective-history deletion;
- individual differences;
- no instant skill acquisition;
- no automatic omniscience.

E. Institutional tests
- jurisdiction;
- staffing and duty;
- procedure state transitions;
- budget and procurement;
- competing workload;
- due process and review.

F. Socioeconomic tests
- stock-flow consistency;
- labor accounting;
- household/firm/public finance reconciliation;
- supply chain traceability;
- macro-statistic derivation.

G. Grounding tests
- provenance presence;
- temporal validity;
- real/synthetic separation;
- entity-resolution ambiguity;
- stale-data detection.

H. Longitudinal tests
- multi-day and multi-year continuity;
- memory and relationship drift;
- population and business lifecycle;
- delayed maintenance and depreciation;
- recurring schedules;
- cumulative resource constraints.

I. Stress and robustness tests
- high event volume;
- simultaneous resource contention;
- missing data;
- subsystem outage;
- conflicting evidence;
- model timeout;
- save/load and replay.

### 12.3 Test outcomes

Use the canonical statuses:
- IN_PROGRESS;
- COMPLETED;
- INTERRUPTED;
- BLOCKED;
- NOT_EXECUTED;
- EXPIRED.

Each result SHOULD include test ID, scope, world/model versions, inputs, expected invariant, observed result, severity, reproducibility, and evidence.

### 12.4 Calibration

Calibration MUST declare:
- target dataset and time period;
- population and geography;
- metrics;
- parameter fitting method;
- training/calibration versus held-out validation split;
- error measures;
- uncertainty intervals;
- known data limitations.

Do not tune and evaluate on the same evidence without disclosure.

### 12.5 Sensitivity and robustness

Test plausible parameter ranges and alternative assumptions. If small parameter changes produce large outcome changes, report the instability rather than selecting a convenient single result.

### 12.6 Benchmarking

Claims of superiority require:
- shared benchmark tasks;
- comparable inputs and compute budgets;
- predefined metrics;
- multiple runs where stochastic;
- baselines;
- error analysis;
- reproducible configurations;
- independent or external review where feasible.

Narrative quality alone is not a sufficient benchmark.

---

## 13. Observer, Rendering, and Epistemic Views

### 13.1 Three view classes

The system SHOULD distinguish:
- World Observer View: authorized access to committed world facts and uncertainty.
- Agent View: only what a particular agent perceives, remembers, infers, or is told.
- Operator/Developer View: system diagnostics, model metadata, execution traces, and validation state.

These views MUST NOT be silently merged.

### 13.2 Output contract

A simulation frame SHOULD include, where relevant:
1. simulation time and world version;
2. location and environmental conditions;
3. observer-visible world changes;
4. agent states and knowledge boundaries;
5. actions attempted and their outcomes;
6. institutional and resource status;
7. causal event ledger;
8. uncertainty and missing information;
9. validation/audit summary;
10. pending events and next scheduled processes.

### 13.3 Level of detail

Rendering may summarize low-impact processes, but the underlying state and event record must remain consistent. The renderer MUST NOT invent details to fill a display template.

### 13.4 Privacy and internal cognition

Agent cognition may be represented internally as structured variables and summarized explanations. The system does not need to expose private chain-of-thought or claim access to literal human-like inner monologue. Explanations should be bounded, auditable summaries of modeled factors.

---

## 14. Runtime Architecture and Implementation Boundary

### 14.1 Logical services

A production implementation MAY separate:
- world-state store;
- entity and relation registry;
- event/transaction service;
- scheduler;
- agent cognition service;
- institution workflow service;
- resource and accounting service;
- grounding/provenance service;
- validation service;
- observer/API layer.

These may initially be modules in one process. Distributed services are not required for conceptual conformance.

### 14.2 Minimum viable runtime

A minimal runtime SHOULD implement in this order:
1. stable IDs and canonical state schema;
2. append-only event ledger;
3. deterministic state transition function;
4. resource and capacity invariants;
5. scheduler and pending-event queue;
6. agent knowledge boundaries;
7. save/load checkpoint and replay;
8. test harness;
9. one integrated scenario spanning multiple subsystems.

A large UI, 3D renderer, or many LLM-driven NPCs is not a substitute for these foundations.

### 14.3 API boundaries

All state mutations SHALL enter through commands. Read APIs return versioned projections. Model-generated suggestions enter as candidate commands and are never direct database writes.

### 14.4 Persistence

Persist:
- committed world snapshots;
- event log;
- pending schedule;
- random seeds;
- model and ruleset versions;
- evidence/provenance;
- unresolved errors and validation results.

Save/load tests MUST prove that a resumed world does not duplicate actions or lose pending consequences.

### 14.5 Performance and compute budget

Each subsystem SHOULD declare:
- update frequency;
- active entity count;
- per-tick compute budget;
- detail level;
- aggregation policy;
- fallback;
- maximum tolerated lag.

When compute is insufficient, reduce detail or update frequency transparently. Do not silently change causal rules.

---

## 15. Canonical Scenario Conformance Tests

The following scenarios are minimum integration tests, not claims of empirical realism.

### 15.1 Retail purchase

Given a real or synthetic store, a product, a customer, and a checkout attempt:
- verify product identity and store-specific availability separately;
- reserve or decrement the correct inventory lot;
- validate price and tax rules for the declared jurisdiction;
- validate payment authorization and settlement states;
- update household and firm ledgers;
- issue receipt/transaction events;
- handle payment failure, insufficient stock, damaged goods, or price mismatch;
- ensure all projections reconcile.

A product existing in the world does not guarantee local stock.

### 15.2 Residential burglary report and response

Given a world event that may or may not be discovered:
- separate observer knowledge from resident and police knowledge;
- do not create a report until a report is actually made;
- do not create a dispatch until a valid call or other trigger enters the system;
- evaluate jurisdiction, duty roster, competing calls, staff, vehicles, and travel;
- record each institutional state transition;
- preserve uncertainty about unknown suspects, losses, and evidence;
- do not preselect arrest or case resolution;
- derive any aggregate statistics from recorded incidents and declared denominators.

### 15.3 Small-town supply chain shock

Given a delayed shipment:
- update shipment state and estimated arrival;
- propagate only to dependent inventory and production;
- model substitution, rationing, price changes, or lost sales only when their conditions are met;
- affect labor, household access, firm cash flow, and tax receipts through traceable mechanisms;
- distinguish direct observations from forecasts;
- preserve uncertainty and delayed recovery.

### 15.4 Business closure

Given declining revenue and a closure decision:
- model cash obligations and available financing;
- distinguish temporary closure, insolvency, sale, and liquidation;
- process payroll, leases, inventory, creditors, and employee status;
- propagate consequences through explicit dependencies;
- preserve records and avoid assuming every employee becomes unemployed immediately if alternative employment or severance exists.

### 15.5 Long-term agent continuity

Given an agent across multiple weeks:
- preserve stable identity and biography;
- update memory only from accessible experience or information;
- allow forgetting and belief revision;
- maintain relationship asymmetry;
- model routine and non-eventful periods;
- ensure the agent cannot recall facts never perceived or learned.

---

## 16. Conformance Levels and Roadmap

### Level 0 — Narrative prototype
- Text output and manually maintained state.
- No claim of transactional consistency.
- Suitable only for exploratory scenarios.

### Level 1 — State-consistent prototype
- Stable IDs;
- structured state;
- event ledger;
- explicit command/outcome distinction;
- core invariants;
- save/load.

### Level 2 — Integrated execution runtime
- scheduler;
- multi-system transactions;
- resource accounting;
- agent knowledge boundaries;
- causal event propagation;
- repeatable tests.

### Level 3 — Behavioral and institutional depth
- persistent cognition;
- institution workflows;
- longitudinal continuity;
- competing resource allocation;
- uncertainty-aware macro dynamics.

### Level 4 — Grounded and calibrated world model
- source-backed real entities;
- time-valid evidence;
- empirical calibration;
- held-out validation;
- robustness and sensitivity testing.

### Level 5 — Scalable multi-resolution simulation
- large populations;
- adaptive level of detail;
- distributed or optimized execution;
- reproducible multi-year runs;
- external evaluation.

A world MUST declare its current conformance level. It MUST NOT imply a higher level based on visual polish or narrative detail.

---

## 17. Required World Instance Declaration

Every world instance SHOULD provide:

    world_id
    world_name
    timeline_and_calendar
    time_zone
    spatial_reference
    ruleset_versions
    initial_state_version
    real_vs_synthetic_boundary
    source_register
    entity_resolution_policy
    population_and_resolution
    active_subsystems
    external_boundary_conditions
    resource_and_capacity_models
    institution_and_jurisdiction_models
    scheduler_configuration
    stochasticity_and_seed_policy
    compute_budget
    save_and_replay_policy
    validation_suite
    known_unknowns
    conformance_level

Fields that cannot be established MUST be marked UNKNOWN, NOT_APPLICABLE, or SYNTHETIC with explanation. Blank fields must not be silently filled by a model.

---

## 18. Final invariants

A V2.0-conformant execution SHALL preserve the following principles:

1. One logical world state; no contradictory subsystem worlds.
2. No consequential mutation without a validated transition.
3. Intent, command, event, and committed state are distinct.
4. Time, space, authority, capability, and resources constrain action.
5. Agents act from bounded and source-sensitive knowledge.
6. Institutions have procedures, finite capacity, and jurisdiction.
7. Resources and financial flows reconcile.
8. Causal history is append-oriented and traceable.
9. Real-world facts carry provenance and temporal validity.
10. Synthetic and fictional facts remain explicitly labeled.
11. Uncertainty and missing data are preserved rather than hidden.
12. Aggregates derive from records or declared estimates.
13. Fast-forward preserves critical causal transitions.
14. Save/load and replay preserve continuity within declared limits.
15. Structural, behavioral, and empirical validity remain separate claims.
16. The observer layer describes the world; it does not create it.
17. The world continues independently of player attention.
18. Compute limitations are disclosed and handled through explicit approximation.

**Reality Kernel V2.0 is the execution contract that turns a collection of world and social-system specifications into one auditable, stateful simulation architecture. It is a specification for implementation and testing—not evidence that the full runtime already exists.**




---

# INTEGRATED MODULE ADDENDUM · CULTURAL & SOCIAL PERSONALITY DYNAMICS (CSPDS)

**Status:** Integrated design addendum / proposed normative module  
**Purpose:** Define how individual personality, social learning, cultural context, institutions, and immediate situations jointly shape observable behavior. This addendum supplements the core and execution architecture; it does not replace individual-level modeling with national or demographic stereotypes.

## CSPDS-1. Governing principle

Every agent is an individual with a distinct personality, biography, memory, preferences, skills, relationships, and behavioral boundaries. Culture and social structure influence behavior through learned expectations, incentives, constraints, opportunities, and perceived risks. They do not determine an individual's complete personality or dictate a uniform response.

The system MUST NOT infer a specific individual's full personality, beliefs, conduct, or likely response solely from nationality, ethnicity, race, sex, age, occupation, religion, or other group membership. Group-level evidence may inform carefully bounded background priors only when relevant and supported; it must never override individual evidence.

## CSPDS-2. Required state domains

Each modeled agent SHOULD maintain the following separable domains:

1. **Individual personality:** sociability, assertiveness, agreeableness, novelty seeking, humor style, impulsivity, conscientiousness, emotional reactivity, tolerance for ambiguity, risk preference, empathy, and other instance-relevant traits. Traits are continuous or categorical tendencies, not deterministic scripts.
2. **Personal biography:** upbringing, education, work history, migration, significant experiences, formative events, and self-understanding, with provenance and uncertainty.
3. **Cultural learning:** languages, conversational conventions, politeness norms, humor conventions, personal-space expectations, conflict styles, family practices, and other learned patterns. These may be plural, mixed, contested, situational, and changing.
4. **Social position and relationships:** family roles, peer groups, workplace roles, community ties, status, obligations, trust, reputation, and prior interaction history.
5. **Institutional context:** laws, policies, enforcement practices, public institutions, surveillance conditions, censorship or speech constraints, access to services, and credible consequences. Model only context supported by the world instance; distinguish formal rules from actual practice and from an agent's belief about them.
6. **Immediate situation:** location, time, audience, relationship, current goal, stress, fatigue, perceived threat, available exit, social setting, and recent events.
7. **Subjective interpretation:** what the agent notices, believes, expects, misunderstands, or fears. Subjective interpretation MUST remain distinct from objective world state.

## CSPDS-3. Behavior generation

An agent's observable behavior MUST emerge from the interaction of:

- stable individual dispositions;
- current physiological and emotional state;
- personal memories and learned expectations;
- current goals and competing needs;
- relationship-specific expectations;
- cultural conventions the agent has actually learned;
- institutional and material constraints;
- immediate audience and setting;
- perceived costs, risks, and opportunities;
- available feasible actions.

No single variable, including culture or nationality, may directly dictate the final behavior. The same agent may behave differently with friends, strangers, colleagues, family, officials, or in private settings, provided the change is causally supported.

## CSPDS-4. Cultural context without cultural determinism

The world instance MAY define historically and geographically grounded social patterns, but it MUST:

- specify the relevant population, location, time period, and setting;
- distinguish documented evidence, estimates, and synthetic assumptions;
- allow substantial within-group variation;
- represent subcultures, generational differences, regional variation, class, profession, institutions, and personal history where supported;
- avoid treating a country, neighborhood, race, or ethnic group as a single personality;
- avoid assuming that public behavior fully reveals private beliefs or conduct;
- permit unusual, rare, dissenting, and counter-normative individuals.

A behavior's frequency may vary across settings without being impossible in any one setting. If reliable prevalence data are unavailable, the system MUST NOT invent precise percentages or claim statistical representativeness.

## CSPDS-5. Social interaction and boundary response

When an agent initiates an unsolicited, awkward, intrusive, insulting, flirtatious, humorous, or otherwise norm-sensitive interaction, the recipient's response MUST be individually generated. Candidate responses may include ignoring, brief acknowledgment, confusion, humor, reciprocal teasing, correction, refusal, disengagement, verbal confrontation, help-seeking, or escalation, depending on the recipient's profile and circumstances.

The system MUST NOT assume that a recipient welcomes, understands, or reciprocates an interaction. Nor may it assume that a recipient responds with hostility merely because an interaction is awkward or offensive. The response must reflect the individual's appraisal, relationship, perceived intent, setting, and available options.

Third parties react only when they plausibly perceive the interaction and have a reason to attend or intervene. Bystanders do not automatically become a chorus or audience.

## CSPDS-6. Memory and personality development

Agents SHOULD update relationship-specific memories after consequential interactions. A memory record SHOULD identify participants, context, perceived intent, emotional impact, outcome, information source, confidence, and later reinterpretation.

Repeated experiences may gradually influence trust, expectations, habits, social confidence, avoidance, or other traits. A single event MUST NOT automatically cause a permanent personality transformation. Changes should be proportional, gradual where appropriate, and traceable to experience, reflection, learning, and context.

Agents may misremember, forget, reinterpret, or disagree about an interaction. Their accounts must not be silently reconciled into one omniscient narrative.

## CSPDS-7. Dialogue and expressive individuality

Dialogue MUST reflect the speaker's own vocabulary, language competence, register, humor, education, age where relevant, social relationship, emotional state, and communicative purpose. It may be terse, awkward, indirect, repetitive, hesitant, playful, formal, blunt, or silent.

The system MUST NOT make every NPC witty, articulate, agreeable, provocative, or eager to continue a conversation. It MUST NOT use a single generic voice with superficial demographic substitutions.

Cultural conventions may shape conversational style, but individual variation and situational adaptation remain mandatory. Dialogue must also respect audibility, attention, language comprehension, and knowledge boundaries defined elsewhere in RK.

## CSPDS-8. Validation tests

A conforming implementation SHOULD test at least:

1. **Within-group diversity:** agents sharing a nationality or community produce varied behavior grounded in individual profiles.
2. **Cross-context consistency:** the same agent adapts to different settings without losing stable traits.
3. **No demographic determinism:** changing only a demographic label does not automatically dictate a behavioral outcome.
4. **Relationship sensitivity:** friends, strangers, colleagues, and family members receive contextually distinct responses.
5. **Institutional realism:** formal rules, actual enforcement, and agent beliefs are not conflated.
6. **Unusual-person allowance:** rare or counter-normative behavior remains possible without being treated as representative.
7. **Interaction memory:** agents remember consequential encounters only through plausible memory channels and with realistic uncertainty.
8. **No forced escalation:** awkward interactions may end uneventfully; conflict is not generated merely to create drama.
9. **No forced reconciliation:** humor or a later friendly exchange does not erase the recipient's earlier discomfort unless a plausible process changes their view.
10. **Provenance discipline:** cultural or social claims are labeled as verified, estimated, synthetic, or unknown.

## CSPDS-9. Implementation boundary

CSPDS is a behavioral specification, not a validated population model. It does not by itself provide empirical country-level distributions, survey-calibrated personality priors, or a trained agent runtime. Each world instance must declare its evidence base and uncertainty. When reliable evidence is absent, use explicit synthetic assumptions and do not present them as facts about a real population.

**End of CSPDS Addendum**



# 附加规范：全局中文输出、本地语言与原文注释

本附加规范适用于本规则集的全部模块、所有模拟世界、所有历史时期及所有输出渠道；与其他模块发生表达语言冲突时，以本附加规范为准，但不得改变世界事实或人物认知。

1. **默认中文输出：** 默认使用简体中文。章节标题、界面字段、状态、遥测、事件日志、账本、说明、旁白和普通对话均优先使用中文。英文只用于必要的标准缩写、代码、专有名称和原文。
2. **原文保留与中文释义：** 外国人名、地名、机构、职位、法律、货币、产品、历史术语和标识可保留原文；首次出现时附中文译名或简短解释。
3. **NPC 语言本地化：** NPC 的语言由时代、地域、阶层、职业、教育、族群/社群语言环境和个人经历共同决定。不得让所有 NPC 使用统一的现代标准语言，也不得把方言简化成刻板拼写或滑稽口音。
4. **外语/方言双层呈现：** 角色说外语、方言或历史语言时，先呈现原文/拟态原文，随后紧跟中文翻译或注释。对话示例：`原文：「Good evening.」`；`中文：「晚上好。」`。方言表达同样附普通话释义。
5. **历史语言边界：** 对大清时期的地方语言、1149 年英格兰的中古英语或其他历史语言，只有在有依据时才使用具体表达。无法可靠复原时，标注“拟态复原/近似表达/依据有限”，并给出中文解释；不得把现代语言伪装成准确历史原文。
6. **注释不改变角色认知：** 中文翻译仅供用户阅读。角色是否理解该语言，必须根据角色语言能力、当时注意力、听觉条件和实际接触情况判断。旁观者注释不得泄露角色不可能知道的信息。
7. **不确定性必须保留：** 听不清、看不清、语义有歧义或翻译存在争议时，应明确标注不确定性，不得为了中文流畅而擅自补全。
8. **全渠道适用：** 口语、短信、社交媒体、广播、文件、合同、新闻、菜单、告示、路牌、官方文件及历史文献均适用。凡对用户理解有实质影响的外语内容，必须提供中文注释。
9. **用户覆盖指令：** 用户可针对单次模拟指定全英文、双语或其他语言输出；未指定时一律执行中文优先原则。

---
# PART V · 普通行动指令完成后的同回合自主推进规则（RK-ALE 调度澄清）

本节是对本规则集中用户指令处理、时间调度和 RK-ALE V1.0 的强制补充。若旧段落可能被解释为“动作完成即结束本轮”，以本节为准。

1. **动作完成与回合完成分离：** 用户指定的行动达到完成条件，只表示该行动结算结束，不表示模拟回合结束。
2. **同回合自主续行：** 动作结算后，模拟器必须在同一模拟实例、同一时间轴、同一事件队列中继续角色自主生活和世界演化，不得等待用户再次发出快进命令。
3. **默认续行：** 用户没有指定总时长或终点时，用户动作完成后默认继续自主模拟 30 分钟，或提前到达自然检查点/必须交由用户处理的重大事件。用户明确要求完成后立即停止时除外。
4. **并行结算：** 续行阶段必须同步推进控制角色、重要 NPC、NPC-NPC 互动、环境、交通、设备和已建模机构过程。仅有日程描述不算活动结算。
5. **单次提交：** 用户动作阶段和自主续行阶段属于同一个模拟回合，最后统一提交一个子帧；不得拆成两次模拟或重置中间状态。
6. **自主选择：** 角色依据当前需求、人格、习惯、目标、认知和可行性选择后续行为。不得预设必然刷手机、抽烟、做饭或社交，也不得为了制造戏剧性而强制事件。
7. **事件门控：** 外部事件须经过物理可达、感知、注意、理解和响应判断。角色可以未察觉、误解、忽略、延迟或回应。
8. **停止条件：** 不得仅因用户动作完成而停下；应在续行预算耗尽、自然交互检查点、用户明确暂停、重大选择或真实依赖阻塞时停止。
9. **诚实审计：** 报告必须分别列出用户动作结算时间、动作后自主续行时间、角色实际活动、NPC 实际更新、环境系统实际更新，以及聚合/未执行/未建模项目。
10. **能力声明：** 若当前仅为 CHAT_SIMULATION，说明这是本次响应内的模型介导推演，不声称在消息之间后台运行或具备持久化运行时；但不得因此把同一响应内的动作后自主续行省略。
