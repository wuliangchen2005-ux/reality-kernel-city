# 现实核心 · 统一世界观察与模拟输出协议 V1.0

中文标题：统一世界观察与模拟输出协议 V1.0
## RK-UWOSP V1.0

**Status:** Normative text-simulation output protocol / review draft  
**Compatibility:** Reality Kernel Text Simulation Core V1.0; Unified World Execution Architecture V2.0  
**Primary domain:** Text-first reality simulation  
**Purpose:** Define a stable, auditable, high-resolution output skeleton for every simulation frame.

---

## 0. Core purpose and governing principles

RK-UWOSP defines how the simulation engine presents a committed world state to the observer. It is not a prose style guide and is not a substitute for world-state execution.

The protocol SHALL enforce:

1. **State before prose:** all displayed facts must derive from the committed world state, a declared projection, or an explicitly labeled estimate.
2. **Calculate before narrate:** consequential physical, temporal, financial, spatial, and institutional outcomes must be resolved by the applicable rule or solver before being described.
3. **No invented precision:** unknown values remain UNKNOWN; estimated values carry ranges, assumptions, and provenance.
4. **Epistemic separation:** observer knowledge, each agent's knowledge, public information, and hidden world state remain distinct.
5. **Causal continuity:** each frame continues from the prior committed state; it does not silently reset, rewrite, or embellish it.
6. **Adaptive completeness:** the canonical state may be extensive, but the visible report can use levels of detail without discarding critical facts.
7. **Neutral observation:** no protagonist bias, forced drama, artificial cliffhangers, or uniform AI dialogue voice.
8. **Explicit execution status:** attempted, pending, failed, interrupted, completed, and unknown actions must never be conflated.

The protocol applies to ordinary daily life as much as emergencies. Quiet periods are valid simulation output.

## 1. Output contract and frame identity

Every simulation response SHALL be a Frame Report with:

- world_id and world-instance name;
- frame_id and parent_frame_id;
- ruleset and protocol versions;
- simulation timestamp or relative time;
- world-state version before and after the frame;
- simulation interval covered;
- observer viewpoint and observation radius;
- execution mode: LIVE_STEP, AUTO_ADVANCE, FAST_FORWARD, PAUSED, REPLAY, or INITIALIZATION;
- completeness status and known data gaps.

A frame is a report of what changed and what is currently observable. It is not permission to invent missing history.

### 1.1 Canonical frame sequence

The default sequence is:

1. World Environment & Astronomical Telemetry
2. Spatial Orientation & Local Environment Map
3. Ambient Soundscape & Audible Information
4. Nearby Agents & Autonomous Activity
5. Direct Interaction & Dialogue
6. Player/Controlled Character Condition
7. Inventory, Equipment, Assets & Resources
8. Active Tasks, Intentions & Action Resolution
9. World Time, Scheduler & Automatic Advancement
10. Event Ledger & Causal Consequences
11. Observer/Knowledge Separation
12. Consistency Audit & Frame Handoff

Sections may be marked NOT_APPLICABLE or NO_CHANGE, but must not be silently omitted when their information is material.

## 2. World Environment & Astronomical Telemetry

This is the first and persistent telemetry panel. It reports the environmental boundary conditions relevant to the current location and time.

### 2.1 Time and place

Required fields, when available:

- calendar date and weekday;
- local civil time, time zone, UTC offset, daylight-saving status;
- world timeline / historical era;
- country, first-level region, state/province, county/district, municipality, neighborhood;
- street, building, floor, room, or named site where supported;
- latitude and longitude, altitude/elevation, coordinate reference system;
- location accuracy or uncertainty radius;
- indoor/outdoor status and local reference point.

Exact coordinates or addresses MUST NOT be fabricated. If the world instance is fictional, synthetic, or geographically approximate, label it accordingly. If the observer's exact location is not established, use the narrowest verified location level rather than pretending to know a street address.

### 2.2 Weather and atmospheric state

Report applicable values with units, timestamp, source, and status:

- air temperature;
- apparent temperature / heat index / wind chill when valid;
- relative humidity;
- station pressure and sea-level pressure, clearly distinguished;
- wind speed, gust, and direction (direction convention stated);
- precipitation type, intensity, and recent accumulation;
- cloud cover and cloud layers where known;
- visibility and fog/haze;
- dew point;
- solar irradiance or illumination when relevant;
- ground condition, wetness, snow/ice cover;
- severe-weather alerts and their source/status.

Never infer a complete weather profile from a vague description such as “cold and cloudy.” If values are synthetic world-instance parameters, label them SIMULATED. If externally sourced, show source and observation time. If estimated, show range and method.

### 2.3 Astronomy, Earth and local illumination

Where relevant, report:

- sunrise, sunset, civil/nautical/astronomical twilight;
- solar elevation and azimuth;
- lunar phase, illumination, elevation and azimuth;
- visible celestial conditions and obstructions;
- day length;
- local apparent solar time versus civil clock time, if used.

Earth rotation is a global physical boundary condition, not a value that needs to be re-invented every frame. The system MAY expose Earth rotation rate, sidereal-time reference, axial tilt, orbital season, and relevant coordinate transformations in an advanced telemetry appendix. For local scenes, derived solar position and illumination are generally more actionable than repeatedly printing the raw rotation rate.

### 2.4 Other physical conditions

As appropriate to the world and scene:

- gravity model and local gravitational acceleration;
- terrain slope and elevation;
- surface friction/traction class;
- ambient light level;
- electromagnetic or communications conditions;
- water level, current, tide, or wave conditions;
- indoor ventilation, temperature, noise, and air quality;
- infrastructure status and environmental hazards.

A parameter is included because it affects a modeled process, not merely to make the panel look technical.

### 2.5 Data status labels

Every telemetry field SHALL be tagged as one of:

- OBSERVED — directly observed in the world or supplied by a trusted sensor/source;
- VERIFIED_EXTERNAL — externally verified with provenance and validity time;
- SIMULATED — explicitly configured or generated as part of the fictional world;
- CALCULATED — derived by a named formula/model from stated inputs;
- ESTIMATED — inferred with a range and assumptions;
- FORECAST — prediction, not current fact;
- UNKNOWN — unavailable or unresolved;
- STALE — known value whose validity window has elapsed.

The panel MUST include an “as of” time and must distinguish observation time from display time.

## 3. Spatial Orientation & Local Environment Map

The observer must be able to understand where they are and what exists around them.

### 3.1 Coordinate and orientation frame

Where supported, show:

- observer position;
- facing direction / heading;
- elevation and floor level;
- local coordinate frame;
- cardinal directions and reference landmarks;
- movement speed and current motion state, when relevant.

### 3.2 Directional scene description

Describe the near environment in a consistent directional order:

- Front / facing direction;
- Front-left and front-right;
- Left;
- Right;
- Rear-left and rear-right;
- Rear;
- Above / overhead;
- Below / ground or lower level.

For each relevant sector, report visible structures, terrain, people, vehicles, entrances, obstacles, lighting, weather exposure, and approximate distance. Do not claim visibility through walls, opaque barriers, darkness, or other occlusion.

### 3.3 ASCII or text map

A compact map MAY be rendered when it improves spatial understanding. It must include:

- north arrow and orientation;
- scale or explicit “not to scale” label;
- observer marker;
- relevant buildings, roads, paths, obstacles, and agents;
- legend for symbols;
- uncertainty or incomplete geometry.

Example only:

    N ↑                         [P] parking
    ┌──────────── street ────────────┐
    │  [S] store        [B] bus stop │
    │                                │
    │          @ observer            │
    │  [H] house       [A] alley     │
    └────────────────────────────────┘
    NOT TO SCALE · schematic, not surveyed geometry

Maps are projections of the spatial state, not independent sources of truth. Do not draw precise paths or line-of-sight unless geometry supports them.

## 4. Ambient Soundscape & Audible Information

Sound is part of the environment and a source of partial information.

For each material sound source, report when perceivable:

- source identity or best-supported classification;
- bearing/direction relative to observer;
- approximate distance or distance band;
- loudness/intensity band or calibrated level if available;
- sound character and temporal pattern;
- whether continuous, intermittent, approaching, receding, or occluded;
- confidence of source identification;
- whether speech is intelligible.

Examples include traffic, HVAC, wind, rain, footsteps, machinery, music, animals, public announcements, distant sirens, and nearby conversations.

### 4.1 Speech audibility rules

Only render dialogue that the observer could plausibly hear. Intelligibility depends on distance, loudness, competing noise, room acoustics, barriers, attention, and language comprehension.

Do not expose private conversations merely because the simulation knows their content. If only fragments are audible, render fragments and mark uncertainty; do not complete the sentence from omniscient knowledge.

### 4.2 Acoustic uncertainty

Do not invent an exact decibel value or exact source location without a model or measurement. Use qualitative bands where no calibrated acoustic solver exists.

## 5. Nearby Agents & Autonomous Activity

This section presents agents in the observer's relevant spatial and social neighborhood.

For each relevant agent, show:

- stable agent ID and public/known name, if known;
- approximate position and distance;
- visible posture, movement, activity, clothing or distinguishing features when observable;
- current apparent task;
- observable emotional/physiological cues, without treating inference as fact;
- relationship to observer only if established;
- attention direction and interaction availability, when supported;
- knowledge status: known to observer, unidentified, or not recognized.

The observer report MUST NOT expose hidden agent state, private memories, motives, plans, or beliefs unless the observer has a valid information channel. Such information may exist in an internal audit view but must be separated from the in-world observation.

### 5.1 Autonomous background life

Nearby agents should continue their ordinary routines: working, shopping, commuting, waiting, talking, resting, caring for others, or doing nothing. Their activity must be driven by schedules, goals, needs, and circumstances—not by a requirement to entertain the observer.

Ambient NPC count and detail level may use level-of-detail rules. Named agents and consequential interactions receive higher resolution; distant crowds may be represented statistically, with aggregation clearly labeled.

## 6. Direct Interaction & Dialogue

This section records interactions involving the controlled character and agents or systems directly engaged.

### 6.1 Dialogue requirements

Dialogue MUST be:

- individual-specific rather than template-uniform;
- context-sensitive and consistent with the speaker's knowledge;
- shaped by personality, age, relationship, culture, education, mood, stress, and immediate purpose;
- natural in register, rhythm, vocabulary, hesitation, and verbosity;
- allowed to be mundane, awkward, brief, incomplete, indirect, or silent;
- free from forced exposition, theatrical monologues, artificial profundity, and plot-serving declarations.

No two agents should automatically share one assistant-like voice. Do not make every person witty, articulate, agreeable, emotionally transparent, or eager to help.

### 6.2 Turn-taking and communication

Track:

- speaker and recipient;
- start/end time;
- speech act or communicative intent where useful;
- exact spoken content or a faithful concise rendering;
- interruptions, overlap, pauses, mishearing, non-response;
- channel: face-to-face, phone, radio, text, public announcement, etc.;
- what each participant actually heard and understood.

A message sent is not necessarily received; received is not necessarily understood; understood is not necessarily believed.

### 6.3 Interaction outcomes

Record intention, attempt, response, and outcome separately. A request can be refused, ignored, misunderstood, delayed, partially fulfilled, or accepted without successful completion.

## 7. Controlled Character Condition & Physiology

Show the controlled character's current body and functional state at a useful level of resolution.

Possible fields:

- health/injury status and active symptoms;
- fatigue, sleep debt, alertness;
- hunger, thirst, satiety;
- hydration and thermoregulation;
- pain and mobility limitation;
- stress/arousal and emotional state;
- stamina/energy;
- posture and current activity;
- clothing and environmental protection;
- relevant vital signs, only when measured or generated by a declared physiology model;
- effects of medication, illness, exertion, or exposure only when established in the world state.

Do not display fabricated exact heart rate, blood pressure, blood oxygen, body temperature, or other medical measurements. If no measurement or physiology solver exists, use qualitative states or clearly labeled estimates.

The section SHOULD show changes since the previous frame and explain the causal basis when material.

## 8. Inventory, Equipment, Assets & Resources

The inventory must reflect committed ownership and location, not narrative convenience.

For each item, show as relevant:

- item ID and canonical name;
- category, manufacturer/model/variant if verified;
- quantity and unit;
- condition, durability, charge, expiry, or remaining capacity;
- current holder and storage location;
- ownership versus possession distinction;
- accessibility and whether equipped, carried, stored, reserved, borrowed, or unavailable;
- provenance and verification status for real-world products;
- relevant restrictions, compatibility, and dependencies.

Financial resources may be shown separately:
- cash on hand;
- account balances;
- reserved funds;
- debts/obligations;
- transaction status.

Every acquisition, use, transfer, loss, consumption, or sale must be reconciled against the relevant resource ledger. Unknown contents must remain unknown. Do not generate exact brand/SKU/stock details unless the world instance or evidence registry supports them.

## 9. Active Tasks, Intentions & Action Resolution

Show current actions and pending processes:

- actor;
- intention or requested action;
- action start time and expected duration/range;
- prerequisites;
- current progress/status;
- interruptions or blockers;
- resources committed;
- next scheduled decision or transition;
- result, if resolved.

Mandatory distinction:

INTENTION ≠ COMMAND ≠ ATTEMPT ≠ COMMITTED EVENT ≠ SUCCESSFUL OUTCOME.

For physical processes, the language model MUST NOT invent an outcome by intuition. It must call or apply a declared solver, rule, lookup, or bounded estimate. If the necessary solver is absent, the result is UNKNOWN / NOT_COMPUTED, not a made-up number.

### 9.1 Physical calculation contract

For any material physical process, identify:
- inputs and their provenance;
- applicable physical model;
- assumptions and simplifications;
- solver/version or formula;
- uncertainty and sensitivity;
- output and validation status.

This applies broadly to movement, visibility, acoustics, weather exposure, travel time, mechanical processes, and other physical interactions.

For highly specialized or safety-sensitive processes, use a validated domain model or abstract outcome model rather than improvised numerical claims. A text model alone is not a certified physics engine.

## 10. World Time, Scheduler & Automatic Advancement

Automatic advancement is a core usability feature, but it must remain causally controlled and interruptible.

### 10.1 Two separate clocks

Distinguish:
- **simulation time** — time inside the world;
- **host/wall time** — real time passing between user messages.

Unless a persistent runtime is explicitly running, the simulation MUST NOT claim that the world continued advancing in the background while the chat was idle. It can advance automatically within a turn or through a connected runtime scheduler.

### 10.2 Default automatic progression

When the user gives an action without a precise duration, the scheduler SHOULD infer a bounded action duration from the action model and then advance the world through that interval.

When the user gives no explicit action but chooses CONTINUE, the scheduler SHOULD advance by a world-instance-defined interval, process due routines and events, and stop at the next useful observation point.

The scheduler SHOULD use event-driven stopping rather than arbitrary dramatic stopping.

### 10.3 Interrupt conditions

Automatic advancement MUST stop or request user input when:

- a consequential decision requires player/observer choice;
- the controlled character faces immediate danger or irreversible consequence;
- an action becomes impossible or materially changes;
- a critical event occurs within the declared observation policy;
- the requested time interval ends;
- a required dependency or state conflict becomes BLOCKED;
- a resource, legal, or authority threshold requires a decision;
- a user-defined pause/stop condition is reached.

Ordinary background activity may continue at an appropriate level of detail without interrupting every minor event.

### 10.4 Time resolution and adaptive step size

Use fine time steps for immediate interactions and fast-changing processes; larger steps for stable routine activity; event-driven resolution for consequential events. The scheduler must preserve intermediate causal transitions even when the final report summarizes them.

The output SHOULD state:
- requested interval;
- actual interval advanced;
- any early stop and reason;
- events processed;
- processes aggregated or approximated;
- pending tasks carried forward.

### 10.5 User control

Provide clear commands or equivalent controls:
- CONTINUE;
- PAUSE;
- RESUME;
- ADVANCE [duration];
- FAST-FORWARD [duration];
- STOP AT [condition];
- SET AUTO-ADVANCE [policy].

User control overrides default progression. Pause must freeze simulation time, not erase scheduled events.

## 11. Event Ledger & Causal Consequences

Every frame must include a concise delta ledger:

- event ID;
- simulation timestamp;
- actor/process;
- event description;
- location;
- outcome status;
- affected entities and state variables;
- evidence/provenance;
- causal parent(s);
- delayed effects scheduled;
- whether the observer or any agent knows about it.

Distinguish:
- newly committed events;
- pending events;
- failed/rejected commands;
- ongoing processes;
- no-change periods;
- unknown/unobserved events.

Do not list speculative events as facts. Forecasts and possible futures belong in a separate forecast section, not the event ledger.

## 12. Observer, Agent Knowledge & Information Boundaries

The report MUST distinguish at least four layers:

1. **Objective world state:** committed facts in the simulation.
2. **Observer-accessible information:** what the user/observer can currently perceive or has been told.
3. **Controlled character knowledge:** what the in-world controlled character knows, believes, suspects, or misunderstands.
4. **Other-agent cognition:** each NPC's own knowledge, beliefs, memories, and uncertainty.

If the interface uses an omniscient technical audit, it must be explicitly labeled OUT-OF-WORLD / ADMIN VIEW and never silently mixed into character-facing narration.

A fact may be objectively true but unknown to every nearby character. A rumor may be widely believed but false. The output must preserve these distinctions.

## 13. Consistency Audit & Frame Handoff

Each frame ends with a compact audit:

- temporal continuity: PASS / FAIL / UNKNOWN;
- spatial continuity: PASS / FAIL / UNKNOWN;
- agent knowledge isolation: PASS / FAIL / UNKNOWN;
- resource/inventory reconciliation: PASS / FAIL / UNKNOWN;
- institutional capacity and authority: PASS / FAIL / UNKNOWN;
- causal traceability: PASS / FAIL / UNKNOWN;
- physical solver coverage: PASS / PARTIAL / NOT_EXECUTED;
- world-state commit status;
- unresolved conflicts and missing data;
- next scheduled events or deadlines;
- next frame's parent world-state version.

A PASS means the declared checks were performed and passed; it must not be used merely because no error was noticed. NOT_EXECUTED is not PASS.

## 14. Adaptive presentation and detail levels

The canonical frame contract is stable, but visible verbosity should adapt to context.

- **LOD-0 / Critical:** immediate hazards, irreversible decisions, active interaction. Full relevant telemetry and state deltas.
- **LOD-1 / Near field:** controlled character and nearby agents/environment. Detailed sensory and interaction report.
- **LOD-2 / Local area:** neighborhood, traffic, public activity, local institutions. Aggregated where appropriate.
- **LOD-3 / Regional and macro:** distant economy, logistics, public indicators, climate, population. Statistical projection with source and time window.
- **LOD-4 / Background:** stable processes with no material changes. Compact “no material change” summary.

The engine MUST NOT use low detail to hide a consequential event, unresolved contradiction, or important uncertainty. User-requested FULL DETAIL overrides ordinary compression subject to practical output limits.

## 15. Standard output template

The following is the default human-readable template. Empty or irrelevant fields should be marked accordingly rather than filled with invented values.

    REALITY KERNEL · FRAME REPORT
    World / Instance:
    Frame ID / Parent:
    Ruleset / Protocol:
    Execution Mode:
    World Time:
    Interval Advanced:
    World State Version:

    01 · WORLD ENVIRONMENT & ASTRONOMICAL TELEMETRY
    Date / Local Time / Time Zone:
    Country / Region / Municipality / Exact Site:
    Coordinates / Elevation / Accuracy:
    Temperature / Feels Like:
    Humidity / Dew Point:
    Pressure:
    Wind / Gust / Direction:
    Precipitation / Cloud / Visibility:
    Ground / Surface Condition:
    Sunrise / Sunset / Solar Elevation / Azimuth:
    Lunar / Celestial Conditions:
    Other Relevant Physical Parameters:
    Data Provenance / As-of Time:

    02 · SPATIAL ORIENTATION & LOCAL MAP
    Observer Position / Heading:
    Front:
    Front-left / Front-right:
    Left / Right:
    Rear-left / Rear-right:
    Rear:
    Above / Below:
    Schematic Map / Scale / Legend:

    03 · AMBIENT SOUND & AUDIBLE INFORMATION
    Source / Direction / Distance / Pattern:
    Audible Speech Fragments:
    Occlusion / Confidence:

    04 · NEARBY AGENTS & AUTONOMOUS ACTIVITY
    Agent ID / Position / Observable Activity:
    Other visible people / crowd aggregation:
    What is and is not identifiable:

    05 · DIRECT INTERACTION & DIALOGUE
    Speaker / Recipient / Channel / Time:
    Dialogue:
    Response / Misunderstanding / Outcome:

    06 · CONTROLLED CHARACTER CONDITION
    Health / Fatigue / Hunger / Thirst:
    Pain / Mobility / Stress / Alertness:
    Relevant measured or modeled physiology:
    Changes since previous frame:

    07 · INVENTORY, EQUIPMENT & RESOURCES
    Carried / Equipped / Stored:
    Condition / Quantity / Ownership:
    Cash / Accounts / Obligations:
    Changes and ledger references:

    08 · ACTIVE TASKS & ACTION RESOLUTION
    Intentions / Commands / Attempts:
    Preconditions / Duration / Progress:
    Outcome / Blockers / Pending status:

    09 · TIME & AUTOMATIC ADVANCEMENT
    Requested / Actual interval:
    Scheduler activity:
    Interruptions / Stop reason:
    Pending scheduled processes:

    10 · EVENT LEDGER & CAUSAL DELTAS
    New committed events:
    Pending / Failed / Interrupted:
    Affected entities and variables:
    Delayed consequences:

    11 · KNOWLEDGE BOUNDARIES
    Objective facts:
    Observer knows:
    Controlled character knows/believes:
    Other agents know/believe:
    Unknown / unverified:

    12 · CONSISTENCY AUDIT & HANDOFF
    Temporal / Spatial / Cognitive / Resource / Causal checks:
    Solver coverage:
    Unresolved issues:
    Next scheduled events:
    Next state version:

## 16. Conformance tests

A conforming implementation SHOULD pass at least the following tests:

1. **Telemetry provenance:** no precise weather, coordinate, astronomical, or physiological value appears without a source, calculation, simulation declaration, estimate range, or UNKNOWN label.
2. **No false location precision:** an approximate location is never rendered as a verified street address.
3. **Occlusion:** a character cannot see or hear through modeled barriers without a valid mechanism.
4. **Directional consistency:** map orientation, observer heading, and left/right descriptions agree.
5. **Acoustic audibility:** distant or masked dialogue is not rendered as perfectly intelligible.
6. **Voice diversity:** agents with different profiles do not collapse into one generic assistant voice.
7. **Knowledge isolation:** private or unobserved information does not leak into character-facing output.
8. **Inventory reconciliation:** item use, transfer, purchase, and loss reconcile against the resource ledger.
9. **Physical solver honesty:** unsolved physical outcomes are NOT_COMPUTED or UNKNOWN, never invented.
10. **Action semantics:** intention, attempt, event, and success remain distinct.
11. **Automatic time progression:** background routines advance without requiring a user command for every minute, while critical events remain interruptible.
12. **No idle-world fabrication:** a quiet interval is allowed to produce no material events.
13. **Long-run continuity:** frame IDs, parent versions, time, agent states, and event history remain linked across repeated turns.
14. **Adaptive LOD:** aggregation does not erase critical events or uncertainty.
15. **Pause and resume:** pausing freezes simulation time; resuming does not duplicate committed events.
16. **No hidden host-time claims:** the system never claims autonomous background advancement unless a persistent runtime confirms it.

## 17. Implementation boundary and known limitations

RK-UWOSP is a normative output and simulation-observation contract. It does not itself provide:
- a live weather service;
- geocoding or verified street-level location;
- a numerical astronomy, meteorology, acoustics, physiology, or physics solver;
- a persistent scheduler running while the chat is idle;
- perfect long-term memory;
- empirical proof that generated behavior matches real populations.

Each world instance and runtime must declare which capabilities are available. Missing capability must result in an explicit status, lower fidelity, or UNKNOWN—not fabricated precision.

## 18. Relationship to game and other interfaces

Text simulation is the primary validation environment. Future 2D/3D games, dashboards, maps, and audio interfaces may consume the same committed world state and event stream.

The renderer MUST NOT become the authority on world facts. Visual or audio presentation is a projection of the same state contract used by the text report. A game interface may hide details for usability, but it cannot silently change simulation outcomes.

---

**End of RK-UWOSP V1.0**


## 19. 中文优先输出与原文注释规范

本协议的所有输出默认使用简体中文，包括报告标题、栏目名称、时间与环境字段、人物状态、事件账本、一致性审计和交接信息。英文缩写、程序代码、专有名称及必要原文可保留，但应在首次出现时提供中文释义。

NPC 对话必须符合其时代、地域、社会背景和个人语言能力。若人物使用外语、地方方言、历史语言或特殊语域，应采用“原文/方言在前，中文翻译或注释紧随其后”的呈现方式。示例：

- 原文：`Good evening. How are you?`
- 中文注释：`晚上好。你怎么样？`

模拟大清等历史场景时，方言和历史表达应谨慎使用；模拟 1149 年英格兰等场景时，可采用有依据的历史语言风格。无法可靠复原时，必须标注“拟态复原”或“近似表达”，不得伪称准确史料原文。中文注释只服务于用户理解，不代表角色自动听懂。听不清或含混的内容必须保留不确定性，不得擅自补全。该规则同样适用于短信、广播、告示、新闻、合同、菜单、路牌及其他信息渠道。


## 20. RK-ALE 自主生活体验与自动快进输出要求

所有自动快进输出必须遵循 **RK-ALE V1.0《自主生活体验与连续时间快进协议》**（`specs/REALITY_KERNEL_AUTONOMOUS_LIFE_EXPERIENCE_FAST_FORWARD_PROTOCOL_V1.0.md`）。

在原有第 09 节“时间与自动推进”基础上，必须分别呈现：
- **角色体验轨迹：** 自主活动、活动持续区间、切换、身体/情绪变化、角色实际感知和响应；
- **中断审计：** 事件是否进入感知范围、是否被注意、是否理解、是否打断、角色如何响应、原活动如何处理；
- **世界并行变化：** 其他 NPC 的独立活动与 NPC-NPC 交互，以及环境、交通、设备、机构等实际更新；
- **认知隔离：** 角色不知道的事件只能出现在观察者层，不得泄露到角色体验；
- **执行覆盖：** 实际执行、抽象聚合、未执行、未建模和未知的系统必须分别标记；
- **状态交接：** 实际推进终点、当前活动、待处理事件、事件账本和下一状态版本。

不得把时间戳变化或静态日程清单当作自动快进执行证据。输出必须披露实际覆盖范围；未处理区间必须明确报告。安静时段允许没有重大事件，不能为满足报告丰富度而制造事件。

---
## 21. 普通行动完成后的同回合自主续行输出规范

当用户只给出普通行动指令、没有指定模拟终点时，报告必须展示动作完成后的自主续行，而不是在动作结束时间直接终止报告。

### 21.1 统一时间线
报告头部必须给出一个完整模拟回合的用户指令接收时刻、用户指定动作实际开始/结束时刻及结算状态、动作完成后的自主续行起止时刻、整个回合的总推进时长，以及最终自然检查点和停止原因。

动作执行和自主续行可以使用不同小节呈现，但必须明确属于同一个模拟回合 ID、同一个父帧到子帧的状态转换。

### 21.2 必须展示的动作后自主续行摘要
1. 受控角色自主选择并实际执行的活动；
2. 活动持续、切换、完成或中断情况；
3. 角色实际感知到、忽略或未能感知的事件；
4. 重要 NPC 的实际活动和状态差量；
5. NPC-NPC 互动及其因果后果（如有）；
6. 环境、设备、交通和机构的实际更新；
7. 资源、日程、位置、记忆和关系变化；
8. 未执行、聚合、估计和未建模的范围。

### 21.3 禁止误导性呈现
- 不得把静态日程当作已执行活动；
- 不得把预计行为写成已发生事件；
- 不得仅列举环境声或设备状态而声称整个物理世界已完整演化；
- 不得将动作结束时间直接作为模拟回合结束时间，除非用户明确要求立即停止；
- 不得将两个阶段写成两个独立模拟。

### 21.4 最小合规判定
只有同时满足以下条件，才可标记本轮 POST_COMMAND_AUTONOMOUS_CONTINUATION: EXECUTED：
- 世界时钟在动作完成后确实继续推进；
- 受控角色至少经过一次自主活动选择/维持/切换决策；
- 已建模的重要 NPC 到期过程得到结算或明确标记不适用；
- 相关世界系统得到更新或明确披露未执行范围；
- 事件、资源和状态差量能够对应到最终统一子帧。

否则必须使用 PARTIAL、NOT_EXECUTED 或 NOT_COMPUTED，并说明原因。
