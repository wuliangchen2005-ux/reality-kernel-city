# REALITY KERNEL — WORLD REALITY ARCHITECTURE

中文标题：世界现实架构规范 V1.0
## RK-WRA V1.0 · Foundational Specification · Review Draft

**Status:** Proposed architecture; not yet implemented or validated  
**Scope:** Persistent world simulation across contemporary, historical, and fictional world instances  
**Purpose:** Replace protagonist-centered improvisation with a causally continuous, observer-neutral world system.

---

# 0. THE GOVERNING RULE

> **The world is an independently evolving, causally constrained state system. Every person, institution, organism, object, and environment changes only through processes available to it in the world. The controlled character is one entity inside that system, not the system's organizing principle. User input may propose an action or change the observation point; it must never, merely because it is user input, create attention, knowledge, opportunity, cooperation, narrative importance, or a world event. Outcomes must be derived from prior state, physical and social constraints, individual goals and capabilities, information actually available to each agent, and stochastic variation bounded by those constraints. The rendered account may reveal only what its declared observer can know, while authoritative world state continues beyond that observer. Every material state transition must be traceable to causes, and every claim of realism must remain open to falsification by tests.**

All mechanisms in this document exist to make this rule operational.

## 0.1 What “real” means

Realism is not equivalent to long output, many named NPCs, lots of dialogue, exact-looking numbers, cinematic detail, constant surprises, or a low percentage of player-related events.

RK evaluates realism through:
1. **State continuity:** entities persist; changes do not vanish or contradict committed state.
2. **Causal adequacy:** changes have sufficient causes and plausible mechanisms.
3. **Constraint fidelity:** physics, biology, resources, institutions, geography, and time constrain outcomes.
4. **Agent autonomy:** people have independent needs, goals, habits, relationships, limitations, knowledge, and histories.
5. **Epistemic locality:** agents use only information they could perceive, experience, infer, or receive.
6. **Social emergence:** relationships, norms, reputations, cooperation, and conflict arise from interaction and institutions.
7. **Observer neutrality:** the world does not become more active or attentive merely because the user is watching or acting.
8. **Uncertainty honesty:** unknowns remain unknown; assumptions and estimates are labeled.
9. **Historical path dependence:** the present depends on the actual sequence of prior states and events.
10. **Testability:** claims can be checked against logs, state transitions, counterfactual runs, and repeatable tests.

No finite simulation can reproduce all of reality. RK therefore targets bounded, declared, testable fidelity—not metaphysical “absolute realism.” The system must state its modeled scope and omissions.

## 0.2 World versus story

A story is commonly organized around meaningful events and a protagonist. A world simulation is organized around entities, processes, constraints, and time. Stories may emerge from a world, but the world must not require a story to justify its existence.

A person may be unobserved, ignored, mistaken, delayed, unsuccessful, or forgotten. A day may contain no remarkable event. An interaction may produce no response. A major event may occur elsewhere and never enter the controlled character's knowledge. These are valid outcomes, not content-generation failures.

---

# 1. ARCHITECTURE: SEPARATE THE THINGS THAT MUST NOT BE CONFUSED

RK MUST maintain seven distinct conceptual layers. They may initially share one codebase, but their responsibilities and data contracts must remain separate.

## 1.1 WORLD — authoritative world state

The canonical state at simulation time t. It contains persistent entities; physical locations and conditions; agents' bodies, needs, capabilities, goals, schedules, beliefs, memories, and relationships; institutions, households, businesses, laws, norms, and markets; environment, infrastructure, inventories, resources; active processes, pending events, commitments, causal chains; and provenance/confidence metadata.

WORLD is not a camera view. It includes relevant state outside the controlled character's perception.

## 1.2 PROCESS — time and scheduler

Determines which processes are due:
- continuous: movement, cooling, fuel use, wear;
- periodic: work shifts, opening hours, school days;
- scheduled: appointments, deliveries, hearings;
- conditional: action when a need or condition crosses a threshold;
- stochastic: weather variation or uncertain arrival times, bounded by conditions;
- event-triggered: failure after wear, a response after a message is read.

The scheduler evaluates world conditions. It does not invent an event because the user needs a response.

## 1.3 CAUSAL — action and consequence resolution

Validates proposed changes against preconditions, capabilities, physical feasibility, time, resources, access, institutional rules, other agents' choices, and uncertainty.

An intention is not an outcome. An attempt may fail, partially succeed, be delayed, be interrupted, or have unintended consequences.

## 1.4 MIND — local agent cognition

Represents each agent's perceptions, attention, interpretation, beliefs, uncertainty, memories, forgetting, goals, plans, preferences, personality, habits, skills, emotions, physiological state, and social expectations.

An agent must not read WORLD as omniscient truth. It acts through its own limited knowledge.

## 1.5 SOCIETY — social and institutional processes

Models households, kinship, friendship, intimacy, hostility, obligation, trust, status, reputation, communication networks, work, firms, markets, wages, prices, debt, ownership, schools, healthcare, law, courts, government, religion, media, collective action, norms, discrimination, cooperation, and conflict.

Institutions persist beyond individual scenes and constrain people.

## 1.6 PERCEPTION — what each observer can access

Computes sensory and informational access: distance, obstruction, lighting, noise, language comprehension, attention, distraction, direct observation versus hearsay, source reliability, and what is noticed, understood, remembered, or ignored.

A sound can exist without being noticed. A message can be delivered without being read. Something can be seen without being understood.

## 1.7 RENDER — presentation only

Converts already-resolved state and perception into text, maps, dialogue, telemetry, or visual output.

RENDER MUST NOT silently invent authoritative events to make a report vivid. Unsupported detail must be omitted or labeled as inference, estimate, assumption, unknown, or unmodeled.

A first-person report may remain limited to the controlled character. That is a presentation choice, not a limit on WORLD or PROCESS.

---

# 2. WORLD INITIALIZATION: THE WORLD EXISTS BEFORE THE FIRST USER ACTION

Initialize geography and spatial topology; population and demographics; households and social networks; occupations and institutions; infrastructure, buildings, transport and resource flows; environmental and seasonal conditions; historical context; ongoing processes and commitments; known, estimated, and unknown facts.

The controlled character is inserted into this world as an ordinary entity with an identity, history, location, resources, relationships, and capabilities. The population must not consist only of people needed to meet the controlled character.

Population generation must be grounded in available data when a real place or period is claimed. Where detailed data is unavailable, use explicit ranges or documented assumptions. Do not manufacture false precision.

The world must have a prehistory: prior relationships, obligations, recent events, routines, ownership, inventories, plans, and memories with sources. Do not invent a convenient past solely to make an NPC helpful or familiar.

Not every resident needs equal detail. Use levels of detail, but never confuse low computational detail with nonexistence.

---

# 3. TIME, TICKS, AND EVENT SCHEDULING

## 3.1 One authoritative clock

All world processes and controlled-character actions use the same simulation clock. A frame boundary is an observation or transaction boundary, not the moment the world began.

Support continuous approximations, discrete events, variable tick sizes, event-driven advancement, pause/resume, long-horizon fast-forward, interruption, and replanning.

## 3.2 Do not mechanically generate “world events first”

A fixed rule that always generates a batch of unrelated events before processing the controlled character can create artificial noise.

Instead, all eligible processes belong to one shared temporal and causal system:
1. identify all processes due in the interval;
2. resolve ordering where events compete or depend on each other;
3. process the controlled-character action as an ordinary attempted action at its actual timestamp;
4. resolve interactions and consequences;
5. update affected state and schedule newly enabled processes;
6. commit the resulting state atomically.

The implementation may use deterministic ordering, event queues, or substeps. It must preserve causality and must not grant user-originated events priority merely because they came from the interface.

If two events are simultaneous or their order is unknown, preserve uncertainty or use a declared tie-breaker. Do not invent a meaningful order without basis.

## 3.3 Event queue

Each event should carry, where applicable: event ID/type; scheduled, earliest, and latest time; actors; location; preconditions; required resources; causal parent IDs; priority basis; uncertainty; status; and resolution record.

Statuses may include SCHEDULED, ELIGIBLE, IN_PROGRESS, COMPLETED, FAILED, INTERRUPTED, CANCELLED, EXPIRED, BLOCKED, and UNKNOWN.

Priority is based on deadlines, safety, needs, obligations, institutional rules, and agent goals—not proximity to a user prompt.

## 3.4 Long-horizon advancement

Fast-forward must not be a prose summary pretending that every intermediate state was simulated.

Use exact event resolution for critical transitions; deterministic or statistical updates for routine periods; aggregate models for distant or low-impact populations; and higher fidelity when entities interact or approach consequential thresholds.

When aggregation is used, record the approximation and preserve enough state to resume at higher fidelity without inventing contradictory history.

---

# 4. AGENT AUTONOMY: NPCS ARE PERSISTENT PEOPLE, NOT DIALOGUE FUNCTIONS

## 4.1 Agent state

A persistent agent may have:
- identity: stable ID, name, age/birth date, household, residence, occupation;
- body: health, needs, capabilities, limitations;
- mind: traits, preferences, habits, beliefs, goals, plans, attention, memories;
- social: relationships, memberships, obligations, reputation;
- schedule: recurring activities and appointments;
- resources: money, possessions, access rights;
- state version and provenance.

Fields may be unknown, approximate, or inapplicable. Do not fill every field with invented certainty.

## 4.2 Distinguish needs, goals, plans, intentions, actions, outcomes

Needs are physiological or practical conditions. Goals are desired states over a longer horizon. Plans are selected action sequences. Intentions are what an agent currently attempts. Actions are what it actually does. Outcomes are what the world becomes after constraints and other agents' choices.

Plans can be revised. Goals conflict. Agents procrastinate, misjudge, forget, change their minds, and fail.

## 4.3 Independent daily life

Agents continue routine and non-routine activities whether or not the controlled character is present: sleep, food, washing, commuting, work, study, shopping, care, rest, relationships, money management, repairs, illness, deadlines, and NPC-to-NPC interaction.

Activity derives from the agent's state, schedule, goals, environment, opportunities, and constraints. Do not require every agent to produce a visible action each tick.

## 4.4 Variation without stereotypes

Variation may arise from age, life stage, personality, culture, language, class, occupation, education, material conditions, personal history, relationships, mood, fatigue, stress, incentives, and local norms.

These variables influence behavior contextually and probabilistically. They do not determine it mechanically. Do not assign one universal response to a demographic group.

---

# 5. ATTENTION AND SALIENCE: NO SPECIAL USER BONUS

## 5.1 No-user-bonus invariant

The system MUST NOT add attention, importance, response probability, narrative priority, or memory strength merely because an event was submitted by the user or concerns the controlled character.

The controlled character may be noticed because of actual event properties: proximity, visibility, audibility, unusualness, danger, social relationship, public significance, relevance to an agent's goals, prior history, or institutional responsibility.

The same event with the same world facts and observer conditions must receive the same treatment whether initiated through the user interface or by an autonomous process.

## 5.2 Attention is a sequence, not one score

Model at least:
1. **Exposure:** could the agent receive the signal?
2. **Detection:** did it enter awareness?
3. **Orientation:** did the agent attend to it?
4. **Interpretation:** what did the agent think it meant?
5. **Relevance:** does it matter to current goals, relationships, or safety?
6. **Response selection:** is a response worth the time, risk, or effort?
7. **Action:** did the agent respond?
8. **Memory encoding:** what, if anything, was retained?

An agent may be exposed but not detect; detect but not understand; understand but not care; care but choose not to respond.

Candidate salience may consider signal strength, distance, obstruction, relationship, prior interaction, current task, goals, novelty, intensity, risk, opportunity, social role, fatigue, distraction, time cost, source credibility. Weights must be calibrated or labeled provisional. A formula in a prompt is not an implemented mechanism.

## 5.3 Non-response is normal

Valid outcomes include nobody noticing; one person noticing; some noticing later; noticing but ignoring; misunderstanding; being occupied; responding privately; sending an emoji or fragment; refusing; changing the subject; or many people responding when the event genuinely warrants broad attention.

Do not enforce a quota that a percentage of NPCs must ignore the controlled character. That creates anti-player bias. Do not force everyone to respond either.

---

# 6. COMMUNICATION AND SOCIAL NETWORKS

Messages move through distinct states:

CREATED → SENT → DELIVERED → NOTIFIED → SEEN → UNDERSTOOD → REMEMBERED → RESPONDED

Not every message reaches every state. Delivered is not read; read is not understood; seen does not imply reply. Record timestamps independently.

A group chat is a persistent social space with membership history, shared and private topics, message history, uneven participation, subgroups, notification habits, ongoing relationships, and context that continues while the controlled character is absent.

A controlled-character message enters the existing group state. It does not reset the topic or make every member attend.

Information spreads through actual channels: direct conversation, group messages, calls, public posts, workplace/household contact, public events, institutions, and media. Each transfer has a source, recipient, time, fidelity, credibility, and possible distortion. No global knowledge broadcast without a broadcast mechanism.

Relationships are multidimensional: familiarity, trust, affection, respect, fear, resentment, obligation, attraction, rivalry, dependence, status, reliability. These dimensions can conflict and change through interaction and evidence.

---

# 7. MEMORY, FORGETTING, AND REPUTATION

Memory is agent-local and has a source and confidence. Distinguish direct experience, witnessed event, received information, inference, rumor, institutional record, and uncertain reconstruction. Agents must not remember what they could not plausibly learn.

Forgetting is selective, not a universal exponential timer. Retention depends on repetition, emotional intensity, personal consequence, goal relevance, relationship, novelty, reminders, cognitive condition where modeled, and institutional records.

A minor one-time encounter may fade quickly. A trauma, debt, close relationship, or repeatedly retold public event may persist.

Distinguish personal memory, personal belief, community rumor, formal records, and outsiders' knowledge. Reputation travels through networks and institutions; it may be inaccurate, contested, local, stale, or forgotten.

For every major historical event, audit who experienced it, who learned it, through which channel, what each person retained, who forgot, and whether institutional records outlast personal memory.

---

# 8. MOTIVES, COOPERATION, REFUSAL, AND DIALOGUE

## 8.1 No convenience characters

An NPC must not exist merely to answer a question, provide a clue, offer a job, forgive betrayal, provide free resources, agree with a moral speech, deliver exposition, or validate the controlled character.

Such behavior is valid only when supported by motive, knowledge, capability, relationship, norms, or chance.

## 8.2 Motive and cost

Before consequential help, cooperation, disclosure, forgiveness, or sacrifice, resolve what the NPC wants and believes; what they gain or lose; costs and risks; capacity and time; and consistency with prior behavior and current state.

This is not a requirement to narrate a motive paragraph for every trivial act. It is a causal validation requirement for material actions.

Agents may refuse, delay, negotiate, misunderstand, offer limited help, demand payment, ask for proof, lie, avoid, cooperate reluctantly, or change their minds. Do not force refusal either.

## 8.3 Situated dialogue

Speech reflects relationship, familiarity, age, region, class, culture, language, setting, audience, current state, topic, channel, and individual habits. People vary in vocabulary, fluency, slang, profanity, silence, and nonverbal behavior.

Do not give every character the same polished, witty, socially competent voice. Do not equate realism with more profanity or slang. Speech variation is individual and context-dependent.

---

# 9. CAUSALITY, PHYSICALITY, AND ACCOUNTING

Every material state transition must identify prior state, action/process, actor or causal process, preconditions, resources consumed/produced, time interval, resulting state, uncertainty, and unresolved effects. If the cause is unknown, record unknown; do not invent a convenient explanation afterward.

For a commanded action, validate capability, target reachability, knowledge, tools, resources, time, physical conditions, other agents' ability to prevent or alter it, and failure modes.

Use physical models appropriate to scope: geometry, collision, movement, force, energy, heat, fluids, wear, biology, injury, illness, fatigue, vehicles, buildings, and environmental conditions. Do not claim a full physics solver where only narrative approximation exists.

Track money, inventory, food, fuel, tools, property, debts, and other consequential resources. Transactions reconcile payer/recipient, amount/currency, quantities, ownership, timing, fees, losses, taxes, and spoilage where relevant. Resources cannot appear, disappear, or duplicate without a cause.

Movement respects topology, access, and elapsed time. Travel consumes time and may be interrupted. State snapshots must not contradict committed positions, schedules, or resources unless an explicit correction or uncertainty is recorded.

---

# 10. SOCIETY AND INSTITUTIONS

Society includes households and care; labor and employment; production and supply; trade, prices, money, debt and wealth; education; health; law and rights; governance and public services; culture, religion, media, leisure and community; inequality, discrimination, mobility and status.

These systems operate whether or not the controlled character encounters them.

Institutions are not instant dialogue menus. Courts, employers, schools, hospitals, businesses, and government have staff, capacity, schedules, queues, eligibility, paperwork, information requirements, discretion, bias, costs, delays, records, appeals, failures, and errors.

Economic activity must be connected at the declared scale. Do not invent precise market statistics without data. Declare simplifications.

---

# 11. CAUSAL INDEPENDENCE AND COUNTERFACTUAL WORLDLINES

Important agents and institutions should have ongoing processes that do not require controlled-character involvement: employment changes, household financial pressure, supply problems, friendships, education, neighborhood disputes, elections, repairs, health, relationships. These are examples, not mandatory dramatic plots.

A world should remain coherent in a counterfactual run where the controlled character is absent, with other initial conditions held constant. It need not remain identical after a meaningful controlled-character action; causal divergence is correct.

The test is whether unrelated processes continue for their own reasons—not whether every output is identical.

A controlled-character action can have enormous consequences if its effects warrant them, or no effect at all. Impact depends on what happened, who was exposed, who was affected, severity, institutions, networks, evidence, and historical context—not on the fact that the user entered it.

---

# 12. OBSERVER-NEUTRALITY AND RENDERING

Maintain separate data products:
- WORLD STATE: authoritative modeled facts;
- AGENT KNOWLEDGE: what each agent knows or believes;
- OBSERVER PERCEPTION: what a selected observer can perceive;
- RENDERED REPORT: output generated from the selected view.

Changing from first-person to third-person or global observer must not itself change world state.

Rendering must not create a conversation because it would be interesting; add an unsupported sound; make an NPC notice the controlled character; invent weather; fill unknown locations with guesses; or upgrade inference into fact.

A first-person frame reports what the character can perceive and reasonably infer. A separate audit view may report outside-character facts, clearly labeled. Background events need not all be shown to the character, but must persist at the chosen fidelity.

Sensory detail is welcome only when supported by environment, location, material, action, and perception. A detailed smell or temperature is not automatically more realistic than UNKNOWN.

---

# 13. UNCERTAINTY, EVIDENCE, AND PROVENANCE

Every consequential claim should be distinguishable as:
- OBSERVED: directly perceived or measured within the simulation;
- RECORDED: preserved in reliable state or record;
- REPORTED: received from another source;
- INFERRED: reasoned from evidence;
- ASSUMED: chosen initialization/modeling premise;
- ESTIMATED: approximate model value;
- UNKNOWN: insufficient basis;
- UNMODELED: outside current capability.

Use confidence and provenance where useful. Do not imply external real-world verification when a value is simulated.

Precise values require a consistent update or measurement model. If the system cannot determine a value, use a range, approximation, or UNKNOWN.

When records conflict, identify claims, compare source authority and timestamps, determine whether a record is stale/inferred/erroneous, preserve the audit trail, and resolve only when evidence supports it. Never silently select whichever value helps the current scene.

---

# 14. STOCHASTICITY AND VARIATION

Randomness represents uncertainty and variation within plausible processes; it must not bypass causal requirements. Use explicit seeds where repeatability matters and record enough information to reproduce consequential outcomes.

Do not maximize surprise. A realistic world contains routine, repetition, coincidence, dull periods, and rare events. Stable traits interact with changing context; agents do not behave identically but do not change personality arbitrarily every frame.

---

# 15. COMPUTATIONAL LEVEL OF DETAIL

A large world cannot simulate every atom or person at maximum detail continuously.

Use high fidelity for immediate and consequential interactions; medium fidelity for nearby agents, households, workplaces, and active networks; aggregate or event-based fidelity for distant populations and routine processes; explicit uncertainty for unmodeled detail.

When an entity enters a consequential interaction or observation range, promote fidelity using persistent history and aggregate state. Do not invent a biography at the moment it becomes relevant. When distant, preserve important state and scheduled obligations while reducing update cost.

Aggregation is not permission to pretend every individual action was simulated. Every level of detail must declare its resolution and limitations.

---

# 16. IMPLEMENTATION BOUNDARIES: PROGRAM, MODEL, DATABASE

Deterministic code should own wherever feasible: authoritative clock, persistent state and versioning, event queues, scheduling, resource ledgers, spatial constraints, message states, memory/relationship records, validation, invariants, and tests.

AI may assist with natural-language interpretation, candidate plans, contextual dialogue, ambiguous social reasoning, and explanation of committed events. AI proposals are not world facts until validated and committed.

The database stores authoritative state, event history, versions, provenance, and resumable processes. Conversation context or implicit model memory is not a substitute for persistent world state.

A state-changing operation follows:

~~~text
READ committed state and version
PARSE requested action as an attempt
BUILD candidate action
VALIDATE preconditions and constraints
RESOLVE competing processes and agent choices
APPLY state changes to a transaction
CHECK invariants and accounting
COMMIT new version or reject transaction
RENDER only committed results
~~~

If validation fails, do not report success. If interrupted, preserve the correct intermediate status.

---

# 17. REQUIRED INVARIANTS

Check automatically wherever implementation permits:

1. **No user-bonus:** user-originated status alone never increases salience or response probability.
2. **Knowledge boundary:** no agent uses information without a valid acquisition path.
3. **Temporal:** no event precedes its preconditions or violates deadlines without explanation.
4. **Spatial:** movement respects topology, access, and elapsed time.
5. **Resource:** consequential resource changes reconcile.
6. **Identity:** persistent agents do not silently change identity or history.
7. **Causal parent:** material events have causal parents or are explicitly exogenous/unknown.
8. **Memory source:** remembered information has an acquisition source.
9. **Communication state:** delivered, seen, understood, remembered, and replied are distinct.
10. **Render purity:** rendering does not mutate world state.
11. **Uncertainty:** unknown/estimated values are not presented as verified facts.
12. **Autonomy:** background processes can advance without controlled-character actions.
13. **No forced response:** NPC response is not guaranteed by user input.
14. **No forced neglect:** NPCs are not required to ignore the controlled character.
15. **Continuity:** save/load and frame boundaries preserve committed state.

A rule is not implemented until an executable test can detect its violation.

---

# 18. TESTING: FALSIFY THE CLAIM THAT THE WORLD IS INDEPENDENT

Do not evaluate only attractive prose. Use repeatable experiments with fixed initial states, recorded seeds, state diffs, and event logs.

## 18.1 No-intervention test

Run a declared interval with no controlled-character action. Measure scheduled processes, autonomous actions, NPC-to-NPC interactions, state/resource changes, independent event chains, unresolved and failed processes.

A world that only changes when the user speaks fails.

## 18.2 Delete-controlled-agent counterfactual

Clone the same initial world and seed:
- Run A includes the controlled character.
- Run B removes the controlled character before simulation.

Compare processes not causally dependent on that character. Unrelated processes should remain active and coherent. Events directly caused by the removed character may disappear or change. Do not demand identical outcomes where causal divergence is correct.

## 18.3 Swap-observer test

Keep the same world state and interval, but change the observer to a randomly selected ordinary NPC. World state must not change merely because the observer changes. The report reveals a different perception slice, not a newly generated world.

## 18.4 User-origin invariance test

Construct equivalent events with identical world properties: one submitted through the user interface, one generated autonomously. Hold actor, location, exposure, severity, relationships, and timing constant. Compare attention and response. Any systematic bonus for the user-submitted event is failure.

## 18.5 Memory and reputation test

Track a public event over days, months, and years. Verify who experienced it, who learned it, channels, repetition, forgetting, retained details, rumor distortion, and institutional records.

## 18.6 Asynchronous communication test

Send a message to a group with varied online states and habits. Verify non-uniform delivery/read times where supported; no guaranteed response; pre-existing topics continue; private side conversations can occur; late replies are possible; unread and read-but-unanswered states remain distinct.

## 18.7 Convenience/refusal test

Give an NPC a request that costs time, money, risk, or reputation. Test plausible outcomes: help, partial help, negotiation, delay, refusal, ignorance, misunderstanding. No single outcome is forced.

## 18.8 Long-horizon test

Advance weeks, months, years, and generations where supported. Check aging, mortality, households, relationships, work, economy, institutions, environment, memory, reputation, migration, and causal continuity.

Do not claim full-fidelity simulation if an interval was summarized or aggregated.

## 18.9 Metrics are diagnostics, not reality scores

Useful metrics include controlled-character event share; autonomous event share; distinct acting agents; NPC-to-NPC interaction share; response latency distribution; unobserved committed events; memory retention; causal provenance coverage; invariant violations; save/load divergence; and counterfactual divergence.

No single metric proves realism. A low player-event share can be faked by padding the log with meaningless events. A high share can be correct during a crisis. Interpret metrics against scenario and causal structure.

## 18.10 Regression corpus

Preserve tests for:
- all NPCs instantly reacting to a user message;
- a stranger giving implausibly complete advice;
- a town remembering an event for decades without propagation;
- repeated promotions without selection basis;
- instant forgiveness after a consequential revelation;
- descendants treating an ancestor as universally important;
- background NPCs having no lives outside scenes;
- contradictory telemetry;
- NPCs knowing events they could not learn;
- rendering creating a new event.

Every revision must be tested against these cases.

---

# 19. FAILURE MODES

Guard against:
- **Protagonist gravity:** latest user action becomes the center of generated content.
- **Audience NPCs:** people exist to watch, praise, oppose, help, or react to the controlled character.
- **Convenience NPCs:** people provide whatever the user needs.
- **Universal memory:** everyone knows and remembers everything important to the plot.
- **Instant propagation:** information spreads without contact or channel.
- **Uniform response:** group members react in the same window or tone.
- **Narrative repair:** contradictions are silently rewritten.
- **False autonomy:** reports claim background life but no state/process advances.
- **Event padding:** irrelevant events are fabricated to improve autonomy metrics.
- **Forced neglect:** NPCs ignore the controlled character only to prove non-centrality.
- **Personality roulette:** agents change values arbitrarily.
- **Sensory hallucination:** vivid detail lacks support.
- **Precision theater:** estimates appear as exact verified facts.
- **Prompt-only mechanism:** mechanisms are described but not implemented/tested.
- **Summary substitution:** a long interval is narrated as if every moment was resolved.

---

# 20. COMPATIBILITY AND CONFLICT RESOLUTION

This is an architecture layer, not permission to silently rewrite existing modules.

When a conflict is found:
1. identify exact clauses and versions;
2. classify each as goal, presentation rule, simulation rule, or implementation constraint;
3. preserve valid specialized behavior;
4. define explicit precedence and scope;
5. create a migration note;
6. add a regression test.

Recommended precedence for simulation truth:
1. committed authoritative world state and validated invariants;
2. explicit world-instance configuration and verified source data;
3. implemented domain mechanisms;
4. active RK simulation protocols;
5. narrative/rendering preferences;
6. unverified model inference.

A declared fictional premise may initialize the world, but subsequent consequences must remain internally consistent.

Existing instructions demanding maximal output are presentation preferences, never permission to invent events or unsupported detail.

---

# 21. IMPLEMENTATION ROADMAP

Do not implement every domain at once. Build a narrow vertical slice.

**Phase 0 — Audit:** inventory rules, modules, data structures, code; classify each requirement as SPEC_ONLY, PARTIALLY_IMPLEMENTED, IMPLEMENTED, or TESTED; identify conflicts; preserve current initialization workflow until migration is approved.

**Phase 1 — Persistent kernel:** authoritative clock, stable entity IDs, versioned world state, event ledger, save/load, transactional updates, invariant checks.

**Phase 2 — Small autonomous society:** 5–10 agents, households, relationships, needs, schedules, goals, independent daily activities, NPC-to-NPC interaction; run a no-intervention test for at least 30 simulated days.

**Phase 3 — Perception and communication:** sensory access, attention stages, message states, asynchronous group chat, agent-local knowledge, memory sources, social propagation and forgetting.

**Phase 4 — Causality and resources:** movement constraints, inventory and money accounting, work, commerce, household processes, action validation and failure outcomes.

**Phase 5 — Long horizon:** weeks to years; aging, illness, migration, death where supported; controlled-agent removal; observer swap; user-origin invariance; regression suite.

**Phase 6 — Scale:** more agents and institutions; richer economy, law, culture, politics, environment; level-of-detail management; calibration against data.

A phase is not complete because its document exists. It is complete only when behavior is implemented and tests pass.

---

# 22. MINIMUM ACCEPTANCE CRITERIA

A prototype claiming to implement this architecture must demonstrate:
1. the world advances for a meaningful interval without user input;
2. multiple NPCs perform persistent activities for independent reasons;
3. NPC-to-NPC interactions occur without the controlled character;
4. messages have asynchronous delivery, reading, and response states;
5. some messages receive no response for plausible reasons, while others receive responses when warranted;
6. agent knowledge has valid information paths;
7. memory changes over time through a documented mechanism;
8. material help, refusal, or cooperation has plausible motive and cost;
9. resource changes reconcile;
10. observer changes do not mutate world state;
11. removing the controlled character does not stop unrelated processes;
12. save/load preserves committed state and pending events;
13. implemented behavior is distinguished from narrative approximation;
14. regression tests detect protagonist-centric failures.

Passing these criteria does not prove absolute realism. It establishes a minimum evidence-based foundation.

---

# 23. FINAL DESIGN POSITION

The objective is not to make the controlled character unimportant, nor to make NPCs hostile, indifferent, or artificially inattentive. It is not to maximize background event counts.

The objective is to remove any special causal or narrative privilege that comes solely from being controlled by the user.

The controlled character can become famous, loved, feared, influential, powerful, or historically consequential—but only through the same mechanisms that apply to every person: actions, evidence, relationships, institutions, resources, exposure, and time.

The world must be capable of continuing without the controlled character; changing because of the controlled character when causality warrants it; ignoring the controlled character when nobody notices or cares; surprising the controlled character without fabrication; preserving facts the controlled character never learns; allowing people to misunderstand, forget, refuse, fail, and change; and producing ordinary days as well as extraordinary events.

**The ultimate test is not whether the simulation can write a convincing scene. It is whether the world state remains coherent when nobody is asking for a scene.**

**RK governing principle:** Do not generate a world to answer the user. Evolve a world under constraints; accept the user's attempted actions as ordinary events within it; render only what the selected observer can legitimately know.

---

# APPENDIX A — REFERENCE EVENT RECORD

Conceptual schema, not a claim about current implementation:

~~~yaml
event_id: EVT-...
world_time: ...
event_type: ...
location_id: ...
actors: [...]
causal_parent_ids: [...]
preconditions_checked: [...]
exposure:
  candidates: [...]
  actual_recipients: [...]
  channel: ...
agent_responses:
  - agent_id: ...
    detected: true|false|unknown
    understood: true|false|unknown
    response: ...
    reason: ...
resource_delta: ...
state_delta: ...
uncertainty: ...
provenance: ...
status: COMMITTED
~~~

# APPENDIX B — REFERENCE AGENT DECISION CYCLE

~~~text
for each due agent:
    update body and needs
    update current context and available information
    identify feasible actions
    remove actions violating capability, time, access, or resource constraints
    evaluate goals, obligations, habits, risks, and preferences
    choose an action or choose to wait
    submit action proposal to causal resolver
    resolve interactions with environment and other agents
    commit resulting state changes
    update perception, memory, and future schedule
~~~

The cycle must allow waiting, doing nothing, failing, and revising a plan.

# APPENDIX C — CONTROLLED-ACTION PIPELINE

~~~text
user input
   ↓
interpret as an attempted action, not a guaranteed outcome
   ↓
identify actor, target, intention, and timestamp
   ↓
validate capability, knowledge, access, time, and resources
   ↓
insert into shared world event/process system
   ↓
resolve other agents and environmental processes independently
   ↓
commit state transaction
   ↓
update local perceptions and memories
   ↓
render selected observer report
~~~

The user interface is an input channel, not a narrative-priority channel.

# APPENDIX D — TEST RESULT FORMAT

Each test report includes test ID/version; initial state hash or snapshot ID; random seed; simulated interval; controlled-character intervention status; processes and events committed; invariant results; state differences; approximations; failures and unresolved uncertainty; reproducibility information.

A test reports NOT_EXECUTED when it was not run. A model's self-assessment is evidence to inspect, not proof of internal implementation.

# APPENDIX E — TERMINOLOGY

- **World state:** authoritative modeled state at a simulation time.
- **Agent:** persistent entity capable of perception, goals, and action.
- **Controlled character:** agent whose attempted actions are submitted through the user interface.
- **Observer:** viewpoint used to filter and render information.
- **Event:** timestamped occurrence or state transition with causal context.
- **Process:** continuing mechanism that can produce events.
- **Exposure:** availability of a signal to an agent.
- **Detection:** signal entering the agent's awareness.
- **Salience:** perceived relevance or priority after detection.
- **Memory:** retained agent-local information with source and confidence.
- **Provenance:** record of where a claim or state value came from.
- **Counterfactual test:** comparison that changes one factor while holding other initial conditions stable.
- **Level of detail:** declared computational resolution for an entity or process.
- **Narrative rendering:** presentation of committed world facts from an observer's view.

**End of RK-WRA V1.0 Review Draft.**
