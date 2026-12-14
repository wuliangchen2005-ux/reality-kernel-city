# Reality Kernel Development Constitution

Version: 1.0  
Status: Governing project rules

This document governs all human and automated changes to Reality Kernel: Small Town. It is intentionally more stable than individual feature plans.

## 1. Product objective

Build a persistent, high-fidelity life simulation in which the town and its residents behave as a coherent world, not as a conventional quest-driven game. Pixel art is the initial presentation layer, not a reduction of the simulation goal.

## 2. Non-negotiable simulation principles

1. **The world is not centered on the player.** Residents continue their routines, relationships, work, rest, and conflicts independently.
2. **Intent is not success.** A command expresses an attempted action. The simulation must validate reachability, capability, time, resources, physical constraints, and other agents' choices before changing world state.
3. **Limited cognition.** An agent may use only information it perceived, experienced, was told, or can reasonably infer. World truth and agent knowledge must remain separate.
4. **Causal continuity.** State changes must have causes. Time, movement, needs, relationships, memories, and events must not contradict one another.
5. **Individuality.** Agents must not share identical schedules, routes, reactions, or preferences by default.
6. **Social autonomy.** NPCs may initiate, refuse, misunderstand, remember, avoid, cooperate, and interact with other NPCs without player involvement.
7. **Evidence-aware reporting.** The game and development reports must distinguish observed facts, inferred states, simulation assumptions, and unimplemented behavior.
8. **No fake completion.** UI text must never claim that an action or feature succeeded when the underlying state transition did not occur.

## 3. Engineering rules

- Preserve a playable, stable baseline. Prefer small, reviewable changes.
- Keep simulation logic separate from rendering and interface code as the architecture evolves.
- Prefer deterministic local rules for frequent low-level behavior. Use external AI only where it adds material value, such as open-ended language interpretation or difficult social reasoning.
- Never require a paid API for ordinary frame updates or routine NPC movement.
- Every state-changing feature needs tests for success, rejection, boundary conditions, and continuity where applicable.
- Every automated change must run the quality gate before it can be considered ready.
- Automated agents work on isolated branches and open pull requests. They must not push directly to `main`.
- Never commit credentials, API keys, personal data, or secret tokens.
- Never silently add paid services, increase usage limits, or create billable infrastructure.
- Preserve rollback paths and document migrations to saved world state.

## 4. Definition of done

A feature is complete only when:
- its behavior is implemented in the simulation, not merely described in UI copy;
- success and failure conditions are explicit;
- relevant automated tests pass;
- existing baseline behavior remains intact;
- limitations are documented;
- the change is reviewed before merging to the stable branch.

A passing syntax check alone is not proof of behavioral correctness or real-device compatibility.

## 5. Required change report

Every automated development task must report:
- objective and scope;
- files changed;
- behavior implemented;
- tests executed and their actual results;
- known limitations and unverified assumptions;
- whether a preview deployment was produced.

## 6. Priority order

1. Correctness, causal consistency, and save integrity.
2. NPC autonomy, needs, schedules, memory, relationships, and limited cognition.
3. Physical world constraints and navigation.
4. Natural-language command interpretation and grounded dialogue.
5. Items, economy, work, home, public spaces, and daily-life interactions.
6. Rendering, animation, sound, and presentation polish.

Visual polish must not be used to disguise missing simulation behavior.
