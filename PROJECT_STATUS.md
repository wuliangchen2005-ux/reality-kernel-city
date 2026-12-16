# Reality Kernel — Implementation Status

**Status snapshot:** 2026-12-16  
**Repository branch described:** `main`

This document is an evidence-oriented snapshot of the repository. It separates implemented prototype behavior from design goals and unverified research ambitions. It should be updated when code or test evidence changes.

## 1. Repository contents verified on the snapshot date

| Area | Present in repository | What this establishes |
|---|---|---|
| Project overview | `REALITY_KERNEL_PUBLIC_OVERVIEW.md` | A written explanation of the project's goals and limits |
| Master rulebook | `Reality Kernel 规则库` | A substantial evolving specification/rule document |
| Browser prototype | `index.html`, `game.html`, `preview.html` | Multiple browser-based experimental entry points |
| Playable guide | `PLAYABLE_ALPHA_GUIDE.md` | Instructions and stated limitations for `game.html` |
| Development governance | `DEVELOPMENT_CONSTITUTION.md`, `AUTONOMOUS_DEVELOPMENT.md` | Written engineering and workflow constraints |
| Validation | `scripts/validate-game.mjs` | Static source/syntax and required-element checks |
| Browser smoke test | `tests/playable-alpha-smoke.mjs` | Playwright-based checks of selected prototype flows |
| Automation | `.github/workflows/` | GitHub Actions workflows for deployment and quality checks |

## 2. Prototype entry points

The repository has multiple prototype pages and they should not be confused:

- **Root Pages page — `index.html`:** an earlier V0.2 map-based experiment with a small set of scheduled moving agents. It is not the newer playable alpha.
- **Playable small-town alpha — `game.html`:** the newer self-contained 2D prototype described by `PLAYABLE_ALPHA_GUIDE.md`. The guide describes local browser storage, a small resident population, basic needs, schedules, interactions, and rule-based dialogue.
- **`preview.html`:** an additional preview page; its presence alone does not establish that it is the current primary prototype.

The playable-alpha guide explicitly states that the shop is not a walkable interior, homes/workplaces are represented as destinations rather than full interiors, dialogue is rule-based and does not yet use the SiliconFlow API, and the map is a small prototype rather than a full city.

## 3. What the current evidence supports

The repository includes code and automated checks for selected prototype behaviors, including:
- rendering the small-town scene and resident list;
- selected shop, purchase, inventory, and food-use interactions;
- selected NPC conversation flows;
- local browser save/load persistence;
- selected movement, home/sleep, and bench/rest interactions;
- mobile viewport overflow checks and uncaught browser-error checks in the Playwright test.

These are bounded prototype features. The presence of a test assertion or source-code branch does not prove that every possible scenario is correct.

## 4. Not yet established by the current prototype

The repository does **not** currently establish that Reality Kernel has achieved:
- a general-purpose, high-fidelity model of the real world;
- a persistent server-side world that continues running when all browser sessions are closed;
- robust multi-year or multi-decade autonomous simulation;
- large populations with validated social, economic, political, ecological, and institutional dynamics;
- scientifically validated emergent societies;
- universal historical/geographical coverage;
- unrestricted natural-language action execution;
- production-grade 3D rendering or a complete open-world game;
- subjective consciousness in simulated agents.

These remain research and engineering goals, not implemented claims.

## 5. Validation boundaries

The repository's checks have different scopes:

- `node scripts/validate-game.mjs` is a source-level check. Its own output states that it is not a browser or gameplay test.
- `npm run test:browser` runs the Playwright smoke test in a controlled Chromium environment.
- Neither check, by itself, establishes real-device compatibility across Android browsers, external map/service availability, long-duration stability, scientific validity, or emergent behavior at scale.

Any public statement about test success should be tied to an actual run and its recorded result.

## 6. Open engineering priorities

1. Make the authoritative world state and event model explicit.
2. Separate simulation logic from rendering and interface code.
3. Add reproducible tests for state transitions, action rejection, persistence, and continuity.
4. Distinguish agent observations, memories, beliefs, and world truth in executable data structures.
5. Measure autonomy and emergence with controlled experiments rather than descriptive claims.
6. Clarify the relationship between the older root page and the newer playable alpha.
7. Keep documentation, prototype behavior, and test evidence synchronized.

## 7. Updating this status

When updating this document:
- record the date and branch/commit scope;
- describe only behavior that exists in code;
- distinguish automated test coverage from manual observation;
- report failed, skipped, and unrun tests honestly;
- do not treat a specification or prompt as an implemented runtime mechanism.
