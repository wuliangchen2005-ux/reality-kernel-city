# Reality Kernel

**An experimental project exploring persistent, causally constrained artificial worlds.**

> Do not build a world merely to tell a story. Build a world in which stories can emerge from what happens.

Reality Kernel (RK) is an independent project exploring how to make simulated worlds behave less like scripted scenes and more like coherent, evolving environments. Its long-term ambition is a reusable simulation foundation in which people, places, actions, information, and consequences belong to one connected world.

This is a research and engineering direction, not a claim that a fully realistic or universally autonomous world has already been built.

## Start here

- **[Public project overview](REALITY_KERNEL_PUBLIC_OVERVIEW.md)** — the motivation, principles, potential applications, and open research questions.
- **[Current implementation status](PROJECT_STATUS.md)** — what exists today, what is experimental, and what remains unimplemented or unverified.
- **[Development constitution](DEVELOPMENT_CONSTITUTION.md)** — engineering constraints, branch/PR rules, safety requirements, and definition of done.
- **[Playable Alpha guide](PLAYABLE_ALPHA_GUIDE.md)** — how to run and interact with the current 2D prototype.

## Try the prototype

- **GitHub Pages entry point:** https://wuliangchen2005-ux.github.io/reality-kernel-city/
- **Playable Alpha:** https://wuliangchen2005-ux.github.io/reality-kernel-city/game.html

The repository currently contains more than one prototype entry point. The root Pages entry (`index.html`) is an earlier map-based V0.2 experiment; `game.html` is the newer, self-contained playable small-town alpha. They are separate experimental interfaces, not two views of a single production-ready simulation backend.

For controls and known limitations, read the [Playable Alpha guide](PLAYABLE_ALPHA_GUIDE.md).

## Core principles

1. **A world independent of the observer.** Residents and environments should continue to evolve without waiting for player instructions.
2. **Intent is not outcome.** An attempted action must be evaluated against capability, location, time, resources, physical constraints, and other agents' choices.
3. **Situated knowledge.** A character should act only on information they perceived, experienced, were told, or can reasonably infer. World state and character belief must remain distinct.
4. **Causal continuity.** State changes should have causes, and consequential events should affect later states.
5. **Individuality and social autonomy.** Agents should have differentiated dispositions and may initiate, refuse, misunderstand, cooperate, remember, and interact without player involvement.
6. **Evidence-aware reporting.** Observed facts, inferred states, assumptions, and unimplemented behavior must not be presented as equivalent.
7. **One world, multiple interfaces.** Text, 2D, and eventually 3D should be ways to inspect or interact with the same underlying simulation, not separate sources of truth.

## What exists today

The repository contains:
- a large evolving Chinese-language Reality Kernel rulebook;
- a public-facing project overview;
- an early browser-based 2D small-town prototype;
- a playable-alpha guide;
- source validation and Playwright browser smoke-test scripts;
- GitHub Actions workflows for deployment and quality checks.

The playable alpha currently demonstrates a limited set of local interactions and state persistence. It is not yet a complete implementation of the broader Reality Kernel specification. In particular, a browser prototype and its tests do not establish a persistent, large-scale, long-running autonomous society.

See [PROJECT_STATUS.md](PROJECT_STATUS.md) for the current evidence-based scope and limitations.

## Architecture direction

The intended separation of responsibilities is:

- **Simulation kernel:** authoritative world state, time, events, action validation, and state transitions.
- **Agents:** perception, memory, beliefs, needs, goals, deliberation, and proposed actions.
- **Deterministic validation:** checks whether proposed actions are possible and resolves their effects.
- **Persistence and audit:** stores canonical state and a traceable event history.
- **Observer and interfaces:** presents the world without becoming the source of its truth.

This is an architectural direction, not a statement that every layer is already implemented in the current prototype.

## Development and validation

The project uses Node.js for its current checks. With dependencies installed:

```bash
npm install
npm run test:browser
```

The browser smoke test uses Playwright and Chromium. The source validator is also available as:

```bash
node scripts/validate-game.mjs
```

A passing source check is not proof of gameplay correctness, real-device compatibility, long-horizon stability, or scientific validity. See the [development constitution](DEVELOPMENT_CONSTITUTION.md) for the project's definition of done and required reporting.

## Research questions

Important open questions include:
- How can world state, events, and action resolution be made formally consistent?
- How should agents' perception, memory, beliefs, and uncertainty be represented and updated?
- How can local interactions produce measurable, non-scripted social structures?
- How can long-term continuity be tested rather than merely asserted?
- Which processes should be deterministic, and where do generative models add value?
- How can simulation quality, reproducibility, and computational cost be evaluated as population and time horizons grow?

The project welcomes critical discussion, careful replication, and technically grounded contributions. Disagreement and falsification are more useful than uncritical agreement.

## Project maturity

Reality Kernel is an early-stage independent project. Its ambition is broad; its current implementation is narrow. The repository deliberately distinguishes principles and specifications from running code and verified behavior.

If you are interested in persistent agent worlds, multi-agent simulation, artificial life, causal systems, computational social science, or interactive environments, feedback and collaboration are welcome.
