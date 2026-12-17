# REALITY KERNEL — COMPUTATIONAL WORLD RESOLUTION & CAUSAL EXECUTION PROTOCOL

中文标题：计算式世界结算与因果执行协议 V1.0
## RK-CWRE V1.0 · Engineering Specification and Text-Simulation Activation Protocol

**Status:** Proposed specification; not implemented as a runtime engine or empirically validated.  
**Relationship:** Additive specification under RK-WRA V1.0. It does not replace the project constitution, existing initialization prompt, or other RK modules.  
**Objective:** Replace unsupported narrative decisions and pretend randomness with explicit, auditable computation of state transitions, probabilities, constraints, and consequences.

---

# 0. CORE DIRECTIVE

**The world must be resolved, not improvised.**

Every material event and state change MUST derive from:
1. a declared prior world state;
2. a defined process or attempted action;
3. applicable physical, biological, temporal, economic, social, and institutional constraints;
4. evidence-supported parameters or explicitly labeled assumptions;
5. a transparent calculation or declared unresolved uncertainty;
6. a committed state transition with a traceable event record.

The language model MUST NOT silently invent a numerical outcome, claim to have run a calculation it did not perform, or present a plausible explanation as proof that a process was computed.

The language model is an interpreter, model designer, hypothesis generator, and renderer. It is not an authoritative database, numerical runtime, empirical dataset, or hidden source of randomness.

**A calculation is not automatically true.** Correct arithmetic applied to a bad model produces a bad result. RK must validate both the computation and the model supplying its inputs.

---

# 1. CALCULATION, PROBABILITY, AND REALIZATION ARE DIFFERENT

These concepts MUST never be conflated.

## 1.1 Deterministic calculation

A deterministic process returns the same output for the same complete inputs and model version.

Examples include age from birth date and simulation date; account balance from opening balance and posted transactions; rent arrears from due dates and payments; inventory from receipts, sales, spoilage, and loss; travel time from a specified route and speed model.

These are calculations, not random events. Compute them from source state and explicit formulas.

## 1.2 Probabilistic model

A probabilistic model computes a distribution over possible outcomes conditional on known state and assumptions.

Examples include infection risk conditional on exposure and susceptibility; mortality hazard conditional on age, health, environment, and period; probability that a message is noticed conditional on notification and competing tasks.

A probability is not an event. A 10% probability does not mean an event must occur once in every ten cases, nor does it reveal the individual outcome.

## 1.3 Realized outcome

A realized outcome is the particular state transition selected for this simulation run.

It requires either:
- a fully deterministic rule whose conditions are satisfied;
- a documented sampling procedure using a verified pseudorandom number generator (PRNG), with seed/state and draw trace; or
- an observed external fact with an explicit source.

If none is available, preserve the probability or uncertainty. Do not fabricate a realized outcome.

## 1.4 No expected-value substitution

Expected values are useful for aggregate forecasts, not automatically valid as individual outcomes.

If expected monthly food expenditure is £4.20, do not claim an individual spent exactly £4.20. If a person has a 0.8% estimated monthly mortality probability, do not convert that expected risk into deterministic death or survival without a declared realization rule.

Use individual realizations for individual histories; expected values for aggregate planning or explicitly labeled approximations; distributions or ranges when uncertainty matters.

---

# 2. COMPUTATION AUTHORITY AND EXECUTION MODES

Every run MUST declare its execution mode.

## MODE A — Executable engine

A program performs calculations, scheduling, sampling, state validation, and commits. It records software/model versions, input snapshot, seed/PRNG state, event trace, and output state hash.

This is the target production mode.

## MODE B — Audited manual computation

A language model performs only calculations it can expose as explicit, checkable arithmetic from supplied inputs.

Requirements:
- show formula and actual input values;
- show intermediate values where material;
- preserve units and rounding rules;
- independently check results where feasible;
- mark unverified or too-complex calculations NOT_EXECUTED;
- never claim database enforcement, code execution, cryptographic hashing, or PRNG verification unless an actual tool performed it.

MODE B supports limited text-simulation experiments. It is not equivalent to an executable engine.

## MODE C — Narrative-only / unresolved

If the system cannot compute or verify an outcome, it may describe uncertainty but MUST NOT claim that a numerical mechanism ran.

Mark results UNKNOWN, ESTIMATED, ASSUMED, or NOT_EXECUTED as appropriate. Do not silently downgrade to narrative invention.

## Capability declaration

At run start, report execution mode, available tools, whether authoritative persistent storage exists, whether a verified PRNG exists, whether parameters are empirical/derived/estimated/assumed, and which invariants are actually enforced.

A prompt is not software implementation. A prose table is not a database transaction. A claimed check is not a passed test unless its inputs and result are shown.

---

# 3. WORLD STATE IS THE SOURCE OF TRUTH

## 3.1 Canonical state

Authoritative modeled state MUST be represented independently of rendered prose.

Minimum entity classes:
- persons and other agents;
- households and relationships;
- locations, buildings, land, roads, and infrastructure;
- organizations and institutions;
- assets, inventories, money, debts, contracts, and ownership;
- health and biological state;
- schedules, commitments, plans, and active processes;
- events, causal links, observations, memories, and knowledge;
- environmental conditions and resource stocks.

Each entity MUST have a stable ID. Names are labels, not primary identifiers.

## 3.2 Minimum person record

A person record SHOULD include stable person ID; date of birth/death if known; relevant biological fields only when justified by the modeled process; household membership with effective dates; residence and location history; health state and provenance; occupation and employment history; money/assets; relationships; knowledge and memory records; schedule and commitments; state version and last committed simulation time.

Unknown values remain unknown. Do not invent exact birth dates, health conditions, motives, or family relations.

## 3.3 Event record

Every material transition MUST record:
- event ID/type and simulation timestamp or interval;
- affected entity IDs;
- pre-state reference/version;
- triggering process or attempted action;
- evaluated preconditions and constraints;
- causal parent event IDs;
- formula/model version;
- input values and units;
- probability distribution if applicable;
- PRNG algorithm, seed/stream/state and draw if sampling occurred;
- realized result and post-state reference/version;
- provenance, confidence, and approximation flags.

## 3.4 Atomic transactions

A transition MUST:
1. read the relevant state version;
2. validate preconditions;
3. calculate proposed changes;
4. validate invariants and resource constraints;
5. commit all related changes together, or commit none;
6. append an audit event.

If commit fails, the prior authoritative state remains valid. Never continue from a half-applied transaction.

Historical events are append-only. Corrections are new compensating events, not silent rewriting. A correction may repair mistaken current state while preserving the fact that the earlier record was wrong.

---

# 4. NUMERICAL MODEL CONTRACT

Every numerical model MUST declare:

1. Target quantity/event.
2. Population/entity scope.
3. Time scale.
4. Required inputs.
5. Units for every input/output.
6. Exact equation or algorithm.
7. Parameter source: observed, published estimate, derived, or assumed.
8. Validity domain.
9. Uncertainty: parameter uncertainty, measurement error, missing variables, model uncertainty.
10. Validation evidence.
11. Model identifier and version.
12. Failure behavior when inputs are missing or outside the domain.

No universal formula may be invented for convenience. A generic weighted score is not validated merely because it contains many variables.

## Evidence tiers

- **OBSERVED:** directly observed or supplied as reliable fact for this world instance.
- **SOURCE-DERIVED:** calculated from cited or recorded source data.
- **EMPIRICALLY-CALIBRATED:** fitted or validated against relevant observations.
- **THEORETICAL:** derived from a specified scientific or mathematical model.
- **ESTIMATED:** approximate parameter with stated basis.
- **ASSUMED:** provisional value chosen because evidence is absent.
- **UNKNOWN:** insufficient information to specify a value.

Never present ESTIMATED or ASSUMED values as OBSERVED.

## Missing inputs and precision

If required inputs are missing, use a defensible interval if supported, perform sensitivity analysis, retrieve evidence if appropriate, or return UNKNOWN/NOT_EXECUTED. Do not insert arbitrary point estimates to keep the simulation moving.

Displayed precision MUST NOT exceed input/model precision. Exact-looking decimals are misleading when inputs are rough estimates.

---

# 5. PROBABILITY AND COMPUTATIONAL UNCERTAINTY

## 5.1 Conditional probability

Every probability MUST identify its conditioning state and time interval.

Bad: "There is a 5% chance of illness."

Acceptable: "Under model M v1.2, given recorded exposure, age band, and an assumed baseline rate, the estimated probability over 30 days is 5%; the baseline rate is estimated, not locally measured."

## 5.2 Rates versus interval probabilities

For a constant hazard rate λ over interval Δt:

P(event in Δt) = 1 - exp(-λ × Δt)

Units MUST match. If λ is per year, Δt must be in years. This assumes constant hazard over the interval; it is not a universal formula.

For a time-varying hazard λ(t):

P(no event by T) = exp(-∫[0,T] λ(t) dt)

P(event by T) = 1 - P(no event by T)

Numerical integration requires a declared method and resolution. Do not imply exactness when using an approximation.

## 5.3 Competing risks and shared causes

If multiple mutually exclusive event types can occur, model their hazards and dependencies explicitly. Do not calculate risks independently and permit impossible simultaneous outcomes without a joint-event rule.

People and events are not independent by default. Household exposure, shared food, weather, workplace conditions, transport disruption, and social networks create correlated outcomes. Model common causes before individual susceptibility.

## 5.4 Calibration

A plausible probability is not necessarily calibrated. Compare predicted frequencies with observations in the relevant population and period where possible. Where no suitable data exists, label the model provisional and report sensitivity to uncertain parameters.

---

# 6. COMPUTATIONAL STOCHASTIC REALIZATION

A computer does not need a physical die to produce reproducible stochastic realizations. A PRNG generates a deterministic sequence from a seed. The same algorithm, seed, and state reproduce the same sequence.

This does NOT mean the computer has discovered the real world's hidden random outcome. It means RK selected one reproducible realization from its declared model.

## 6.1 PRNG requirements

An executable PRNG MUST:
- use a documented, well-understood algorithm suitable for simulation;
- record algorithm name/version, seed, and state sufficient for replay;
- provide independent or safely separated streams for distinct purposes/entities;
- avoid dependence on incidental iteration order;
- support deterministic replay on declared platforms;
- pass known-answer and appropriate statistical tests.

Cryptographic security is not required for ordinary world simulation unless separately needed. A cryptographic generator is not automatically a better scientific simulation generator.

## 6.2 Event-keyed streams

Avoid one fragile global stream where an unrelated new draw changes every later person's fate.

Allocate or derive streams using stable keys such as world instance, run, entity ID, process type, event ID, and model version. The derivation must be implemented and tested. Do not claim a textual concatenation is a cryptographic hash unless a real hash implementation ran.

## 6.3 Bernoulli realization

Given valid p in [0,1] and verified uniform draw u in [0,1):
- event occurs if u < p;
- otherwise it does not occur.

Record p, u, PRNG identity/state, event key, and result.

Boundary cases: p=0 never occurs; p=1 always occurs; invalid p rejects the calculation.

## 6.4 No verified PRNG

In audited manual mode, do not invent a random draw or claim a seeded realization unless the algorithm and arithmetic can be shown and verified.

If not, retain the probability distribution and mark the individual realization NOT_EXECUTED. Continue unaffected deterministic processes. Never replace the missing draw with model intuition.

---

# 7. CAUSAL RESOLUTION PIPELINE

Every attempted action and autonomous process follows the same pipeline:

1. Identify actor, target, location, time, and intended operation.
2. Read relevant current state and version.
3. Determine the actor's actual knowledge and perception.
4. Check capability, access, distance, tools, authority, physical possibility, timing, and other preconditions.
5. Calculate money, inventory, energy, time, health, capacity, and opportunity costs.
6. Account for competing actions, scarce resources, queues, and other agents.
7. Select a declared deterministic/probabilistic model valid for this context.
8. Calculate deterministic result or execute verified sampling.
9. Calculate direct and secondary consequences supported by causal links.
10. Validate invariants.
11. Commit state and event ledger.
12. Update only agents who could receive the information.
13. Render committed results from the selected observer's knowledge.

The controlled character's command is an attempted action, not a privileged state mutation. The same pipeline applies to NPC actions.

Valid outcomes include success, partial success, failure, delay, interruption, refusal, expiration, and unresolved status. Failed attempts may consume time/resources if the process model says so.

The renderer MUST NOT undo a calculated outcome because it is inconvenient, tragic, boring, or disruptive. It also MUST NOT force harm to prove impartiality. Neutrality means applying the same model and constraints.

---

# 8. CONSERVATION, LEDGERS, AND INVARIANTS

## Money

Every monetary change needs a source and destination or explicit external source/sink: opening balance, income, expense, transfer, debt drawdown, repayment, interest, tax, fee, theft/loss, or correction.

For a closed accounting boundary:

closing balance = opening balance + inflows - outflows

Transfers between modeled entities must balance unless a declared fee, loss, or external counterparty explains the difference. Never create money to resolve a shortage. Spending beyond available funds requires a valid credit/debt/overdraft mechanism.

## Inventory and material resources

For each item/resource:

closing quantity = opening quantity + receipts - consumption - sales - spoilage - loss

Use consistent units, conversions, timing, ownership, and location.

## Time, age, and death

Age is calculated from birth date and simulation date under the active calendar. It is not a free-form field to rewrite each frame.

A deceased person cannot perform post-death actions. Correcting a death record requires explicit evidence and an auditable correction event.

## Physical constraints

Movement, travel, carrying capacity, energy, temperature, fluid quantities, structural failure, and other physical processes obey their declared physical model and domain. Apply conservation where it is justified; do not invent it where it is not.

## Invariant failure

If a critical invariant fails, reject the affected transaction, preserve the last valid state, record the failure and implicated event IDs, and do not continue as if it succeeded. Repair only through a documented correction or migration.

---

# 9. CONSEQUENCES AND OBLIGATION LEDGERS

Events can create persistent consequences. Model them as state, processes, and relationships—not merely as a sentence in a memory field.

Where relevant, record responsible/affected parties; obligation or impact type; origin event; amount, quantity, severity, or qualitative status; due date/duration; settlement, mitigation, forgiveness, expiry, dispute, or unresolved status; evidence/confidence; and affected relationships/institutions.

A debt may be paid, a relationship repaired, an apology accepted, or a legal obligation discharged. Current balance/status may change; historical events remain in the audit trail.

Memory, resentment, trust, trauma, reputation, and legal status are different variables. Do not collapse them into one permanent "remembers" flag.

Do not force every conceivable consequence. Each consequence requires a mechanism, exposure, resources, timing, and affected entities. Preserve plausible alternatives as uncertainty when appropriate.

---

# 10. INFORMATION BOUNDARIES

World truth, observed information, belief, and memory MUST remain separate.

For each knowledge item, record where relevant: agent ID; proposition; source event/agent; channel (direct perception, conversation, letter, public record, media, inference); acquisition time; confidence; and whether verified, disputed, misunderstood, or forgotten.

Information can be delayed, distorted, ignored, disbelieved, misunderstood, or forgotten. A public event is not automatically known to every resident.

An agent's decision may use only that agent's accessible information and valid inference, not omniscient world truth.

---

# 11. TIME ADVANCEMENT AND SCHEDULING

Time advances through a shared event scheduler, not through a prose statement that a week passed.

Each process declares trigger type (continuous, periodic, scheduled, conditional, event-triggered, probabilistic); next due time or hazard interval; preconditions; resources; affected entities; model/version; and failure/interruption behavior.

At each advancement:
1. identify due processes;
2. order events by timestamp and causal dependencies;
3. resolve competing events and resource conflicts;
4. execute deterministic updates;
5. evaluate probabilistic processes with valid models;
6. sample only with a verified PRNG;
7. validate invariants;
8. commit state;
9. schedule newly enabled processes;
10. update perceptions and render.

Fast-forward MUST process due critical events. It may use declared aggregate approximations for routine low-impact processes, but cannot replace a decade of state evolution with an invented summary.

---

# 12. VALIDATION AND TESTING

A model is not accepted because its output sounds plausible.

## Unit tests
Test boundary values, zero/maximum cases, unit conversions, dimensional consistency, known-answer PRNG sequences, probability bounds, conservation, calendar/time boundaries.

## Property tests
Examples:
- money never changes without a ledger entry;
- inventory does not become negative unless shortage/borrowing is modeled;
- probability remains in [0,1];
- a dead agent does not act;
- same initial state, model versions, event order, and PRNG state replay identically;
- adding an unrelated agent does not silently change another agent's keyed random stream.

## Counterfactual tests
Change one factor while holding other initial conditions and random streams stable. Examples: same household/seed but no infectious exposure; same person but no rent payment; same group chat but notification disabled; same event but observer farther away or distracted.

## Distribution tests
One run cannot validate a probability model. Run multiple independent replications with declared seeds and compare empirical frequencies, intervals, and calibration metrics against expected behavior and observations.

Reproducibility of one trajectory is not statistical validity.

## Regression tests
Record what changed, why, expected output changes, invariants that must remain, and whether differences arise from code, parameters, data, or random streams.

Test statuses:
- PASS: executed and passed;
- FAIL: executed and failed;
- NOT_EXECUTED: not run;
- BLOCKED: prerequisite missing;
- INCONCLUSIVE: run completed but evidence cannot establish pass/fail.

Never label an unexecuted test PASS.

---

# 13. IMMEDIATE TEXT-SIMULATION ACTIVATION — DES MOINES EXPERIMENT

This section tests computational discipline before a runtime exists. It does NOT create a real database or executable scheduler.

## 13.1 Initialization declaration

Before advancing the world, declare:
- MODE B (audited manual computation), unless an actual executable tool is available;
- simulation date/time and calendar;
- currently known world-state fields;
- source-grounded versus assumed values;
- model registry for processes to be calculated;
- whether a verified PRNG is actually available.

Do not fabricate Des Moines population, weather, income, rent, health, or demographic data. Use supplied facts, retrieved sources, or clearly labeled scenario assumptions.

## 13.2 Minimal state

For the controlled character and every materially affected resident, maintain stable ID; birth date or age interval; location; household; cash/currency; recurring income and due obligations; essential inventory where modeled; relevant health variables; schedule/next due events; relevant relationships/obligations; local knowledge and source records.

Declare the population boundary and level of detail. Do not pretend unmodeled residents have been fully simulated.

## 13.3 Every user action

Show a compact resolution trace:
- attempted action;
- relevant starting state;
- preconditions;
- formula/model;
- calculations;
- outcome;
- time/resource costs;
- state changes;
- event ID/causal parent;
- invariant check.

If an outcome cannot be calculated, state exactly which input is missing. Do not invent it.

## 13.4 Autonomous processes

At each time advance, process due events for the world, not only the controlled character: rent/bills; work/shifts; opening hours; travel/delays; sleep/waking; food/inventory; illness/recovery only where a valid model exists; appointments/deadlines/deliveries/institutional processes; and NPC-to-NPC interactions when conditions are met.

Do not manufacture a dramatic event to make the interval interesting. Uneventful time is valid.

## 13.5 Stochastic events in manual mode

If a probability model exists but no verified PRNG is available, calculate and report conditional probability only when inputs and formula are adequate. Do not assert that an individual event occurred or did not occur. Mark realization NOT_EXECUTED and continue deterministic processes.

If a simple seeded PRNG is manually executed, show every recurrence/draw and verify independently. If arithmetic cannot be verified, downgrade realization to NOT_EXECUTED.

## 13.6 Frame output

Each frame includes:
1. world timestamp and interval;
2. execution mode and model versions;
3. relevant starting state;
4. due processes and attempted actions;
5. calculation/resolution trace;
6. committed state changes;
7. financial/resource ledger;
8. knowledge/perception changes;
9. invariant audit;
10. unresolved inputs, assumptions, and NOT_EXECUTED items.

Rich prose may follow the audit, but cannot contradict it or add uncommitted events.

## 13.7 First experiment

Run a 30-day no-protagonist baseline:
- eight residents;
- four households;
- one church;
- one market day;
- one scheduled court date;
- modest declared geography;
- explicit population/data boundary.

For an initial software test, synthetic residents and synthetic parameters are acceptable only when clearly labeled.

Measure invariant failures; unexplained money/resource creation/loss; missed schedules and event-order conflicts; unsupported knowledge; state transitions with complete causal records; NOT_EXECUTED processes; ASSUMED parameters; replay consistency.

Then introduce one controlled character as an ordinary resident. Compare with the baseline using the same initial state and stable random streams where supported. Measure unjustified attention or priority given to user-originated events.

---

# 14. PROHIBITED ANTI-PATTERNS

The simulation AI MUST NOT:
- invent a probability and call it a scientific rate;
- invent a random number and claim it came from a PRNG;
- turn expected value into an individual's exact outcome without justification;
- claim a database, scheduler, validator, or code ran when it did not;
- calculate from missing inputs without labeling assumptions;
- use false decimal precision;
- let prose override committed state;
- silently change money, age, inventory, health, relationships, location, or death status;
- assume independent risks where shared causes exist;
- make every person react to the controlled character;
- force non-response quotas or dramatic adversity;
- erase an event because someone later forgives or repays;
- use an unvalidated score as a universal model of human behavior;
- bypass consequential events during fast-forward;
- call an unexecuted test successful.

---

# 15. ACCEPTANCE LEVELS

RK-CWRE V1.0 is not implemented merely because a model agrees to follow it.

**Level 0 — Specification acknowledged:** model distinguishes calculation, probability, and realization and declares unavailable capabilities.

**Level 1 — Audited manual computation:** selected deterministic transactions resolved with visible formulas, correct units, explicit assumptions, and invariant checks. Unresolved stochastic realizations remain unresolved.

**Level 2 — Executable core:** program maintains canonical state, executes transactions and deterministic processes, persists event history, and rejects invariant violations.

**Level 3 — Reproducible stochastic engine:** documented PRNG, stable streams, event-keyed draws, seed/state persistence, and replay tests implemented.

**Level 4 — Calibrated domain models:** selected biological, economic, environmental, social, and institutional models calibrated or validated against relevant evidence, with uncertainty reporting.

**Level 5 — Long-horizon coupled simulation:** multiple subsystems interact over months/years with continuity, causal traceability, robust scheduling, and regression coverage.

Claim a level only when its criteria are actually tested. A text-only model in MODE B cannot claim Levels 2–5.

---

# 16. FINAL GOVERNING STATEMENT

**Do not ask the language model to be more convincing. Require the world to be more computable.**

The target is not to remove uncertainty. It is to represent uncertainty honestly, calculate what can be calculated, sample only through a declared and reproducible mechanism, preserve what remains unknown, and prevent narrative convenience from changing authoritative state.

The world may surprise the observer. The model must not surprise the audit.

**First compute. Then commit. Then perceive. Then narrate.**

---

# TECHNICAL REFERENCES

These references support general principles of reproducible stochastic simulation and model validation. They do not validate RK-specific parameters or prove this specification is implemented.

- Wilkinson et al., *Guidelines for reproducibly building and simulating systems biology models*: https://pmc.ncbi.nlm.nih.gov/articles/PMC5131863/
- *Reproducible parallel inference and simulation of stochastic state space models using odin, dust, and mcstate*: https://pmc.ncbi.nlm.nih.gov/articles/PMC8552050/
- *Using simulation studies to evaluate statistical methods*: https://pmc.ncbi.nlm.nih.gov/articles/PMC6492164/
- JASSS, *Techniques to Understand Computer Simulations*: https://jasss.soc.surrey.ac.uk/12/1/6.html

**End of RK-CWRE V1.0.**
