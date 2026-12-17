# Reality Kernel Development Constitution

中文标题：Reality Kernel 项目开发宪章 V1.1

Version: 1.1  
Status: Governing project rules

This document governs all human and automated changes to Reality Kernel: Small Town. It is intentionally more stable than individual feature plans.

## 1. Product objective

Build a persistent, high-fidelity life simulation in which the world and its inhabitants behave as a coherent reality, not as a conventional quest-driven game. Pixel art and text are presentation layers, not reductions of the simulation goal.

## 2. Mandatory simulation directives

All simulation and AI coding agents MUST read and follow:

- [Maximum World Richness & Full-Spectrum Simulation Directive V1.0](docs/REALITY-KERNEL-MAXIMUM-WORLD-RICHNESS-DIRECTIVE-V1.md)
- [Universal Environment & Social Simulation Framework V1.0](docs/REALITY-KERNEL-UNIVERSAL-ENVIRONMENT-SOCIAL-SIMULATION-V1.md)

These are operational requirements, not optional inspiration. The Maximum World Richness Directive explicitly prohibits arbitrary brevity caps, single-conversation scenes, generic ambient placeholders and treating background agents as decorative props. It requires dense, multi-threaded, sensory-grounded reporting where supported by the active world state. It also prohibits fabrication and requires sensory, cognitive and causal limits.

The active world instance supplies era, geography, society, technology, ecology and local facts. No example location or historical period limits the framework.

## 3. Non-negotiable simulation principles

1. **The world is not centered on the player.** Residents and other entities continue their routines, relationships, work, rest and conflicts independently.
2. **Intent is not success.** A command expresses an attempted action. The simulation must validate reachability, capability, time, resources, physical constraints and other agents' choices before changing world state.
3. **Limited cognition.** An agent may use only information it perceived, experienced, was told or can reasonably infer. World truth and agent knowledge must remain separate.
4. **Causal continuity.** State changes have causes. Time, movement, needs, relationships, memories and events must not contradict one another.
5. **Individuality.** Agents must not share identical schedules, routes, reactions or preferences by default.
6. **Social autonomy.** NPCs may initiate, refuse, misunderstand, remember, avoid, cooperate and interact with other NPCs without player involvement. Multiple concurrent social threads must be represented when the scene supports them.
7. **Full-spectrum presence.** Physical environment, sensory channels, population activity, social interaction, material conditions and independent events are part of the simulation, not optional decorative prose.
8. **Evidence-aware reporting.** Distinguish observed facts, inferred states, simulation assumptions, estimates, unknowns and unimplemented behavior.
9. **No fake completion.** UI text must never claim that an action or feature succeeded when the underlying state transition did not occur.
10. **No arbitrary compression.** Do not impose fixed word, paragraph, NPC, dialogue or event caps on a report. Scale detail to scene density and available evidence. If a response limit is reached, continue in parts rather than silently flattening the world.

## 4. Engineering rules

- Preserve a playable, stable baseline. Prefer small, reviewable changes.
- Keep simulation logic separate from rendering and interface code as the architecture evolves.
- Prefer deterministic local rules for frequent low-level behavior. Use external AI only where it adds material value, such as open-ended language interpretation or difficult social reasoning.
- Never require a paid API for ordinary frame updates or routine NPC movement.
- Every state-changing feature needs tests for success, rejection, boundary conditions and continuity where applicable.
- Every automated change must run the quality gate before it can be considered ready.
- Automated agents work on isolated branches and open pull requests. They must not push directly to `main`.
- Never commit credentials, API keys, personal data or secret tokens.
- Never silently add paid services, increase usage limits or create billable infrastructure.
- Preserve rollback paths and document migrations to saved world state.
- Do not claim a behavior is implemented because it appears in a specification or generated example. Verify the runtime code and tests.

## 5. Definition of done

A feature is complete only when:
- its behavior is implemented in the simulation, not merely described in documentation or UI copy;
- success and failure conditions are explicit;
- relevant automated tests pass, including behavior-level tests where possible;
- existing baseline behavior remains intact;
- limitations and unverified assumptions are documented;
- the change is reviewed before merging to the stable branch.

A passing syntax check alone is not proof of behavioral correctness or real-device compatibility. A rich-looking frame report alone is not proof that the underlying world state is alive.

## 6. Required change report

Every automated development task must report:
- objective and scope;
- files changed;
- behavior implemented;
- tests executed and their actual results;
- known limitations and unverified assumptions;
- whether a preview deployment was produced;
- which acceptance tests from the Maximum World Richness Directive passed or failed.

## 7. Priority order

1. Correctness, causal consistency and save integrity.
2. Persistent world state and autonomous agents: needs, schedules, memory, relationships and limited cognition.
3. NPC-to-NPC social activity and concurrent interaction threads.
4. Physical world constraints, environment and sensory perception.
5. Natural-language command interpretation and grounded dialogue/report generation.
6. Items, economy, work, home, public spaces and daily-life interactions.
7. Rendering, animation, sound and presentation polish.

Visual polish and verbose narration must not be used to disguise missing simulation behavior.
