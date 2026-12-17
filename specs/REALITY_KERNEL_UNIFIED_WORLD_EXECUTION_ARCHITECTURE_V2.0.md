# REALITY KERNEL V2.0 · UNIFIED WORLD EXECUTION ARCHITECTURE

中文标题：统一世界执行架构 V2.0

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
## 12. 用户指令完成后的连续自主续行（规范性补充）

### 12.1 不得把动作完成当作回合终止
当用户提交普通角色行动时，调度器必须区分：
- COMMAND_RESOLVED：本条用户指定动作已达到成功、失败、部分完成或其他终态；
- SIMULATION_TURN_COMPLETE：整个模拟回合已到达停止条件。

两者不是同一状态。COMMAND_RESOLVED 不得自动触发 SIMULATION_TURN_COMPLETE。

### 12.2 连续调度流程
在用户指令结算后，调度器必须在同一世界时钟、同一事件队列和同一回合上下文中继续：
1. 重新读取指令结算后的受控角色状态；
2. 生成并筛选角色自主活动候选项；
3. 为其他 Tier A/B NPC 激活到期活动、日程和决策点；
4. 推进相关环境、设备、交通、机构和持续过程；
5. 按事件时间顺序处理并发事件及其依赖；
6. 提交状态变化、后果和记忆更新；
7. 继续至自然检查点或明确停止条件。

### 12.3 默认续行预算
若用户只给出普通行动指令而未指定整个模拟终点，默认在指令实际结算后继续自主模拟 30 分钟；世界实例可以配置不同值。若用户明确指定总时长、结束时刻或“完成后立即停止”，显式指令优先。

续行预算是调度上限，不是必须填满的叙事长度。发生需要用户决策的重大事件、不可逆风险、依赖阻塞或其他明确停止条件时，可以提前停下并报告实际推进区间。

### 12.4 单回合、单时间轴、单次提交
用户指令执行和指令完成后的自主续行必须属于同一个回合，共享同一世界时间轴、父状态、事件序列和资源账本。回合结束时只提交一个统一子状态。输出可以分成两个可读阶段，但不得创建第二个模拟实例或把两段时间线当成两次独立模拟。

### 12.5 禁止的停止逻辑
以下逻辑均不合规：
- 用户动作一完成就结束回合；
- 只把世界时钟推进到用户动作的结束时间；
- 把“等待用户下一条指令”当作角色自主活动的默认行为；
- 仅列出其他 NPC 的静态日程而不结算其到期活动；
- 在输出中声称世界继续演化，却没有对应的状态差量或执行审计。

### 12.6 能力降级
若运行环境无法执行自主续行，必须明确报告 AUTONOMOUS_CONTINUATION_NOT_EXECUTED 及具体限制；不得把动作时间结算伪装成完整自主模拟。若只对部分主体或子系统进行聚合，必须标注覆盖范围和未执行范围。
