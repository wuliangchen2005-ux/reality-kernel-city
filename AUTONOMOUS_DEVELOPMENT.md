# Controlled Autonomous Development

## Current foundation

The repository now has a documented development constitution and a GitHub Actions quality gate. The quality gate can run without a developer's phone or computer when GitHub Actions is enabled.

This is **not yet an autonomous code-writing agent**. A scheduled workflow can test and report, but it cannot safely invent, implement, and review features without an execution agent and an authorized model/API credential.

## Intended operating loop

1. Read the constitution, roadmap, open development tasks, and current source.
2. Select one small, highest-priority task.
3. Create an isolated branch from the current stable baseline.
4. Implement only that task.
5. Run syntax, behavior, regression, and save-compatibility tests.
6. If tests fail, diagnose and revise within a bounded retry budget.
7. Open a pull request with a truthful evidence report.
8. Never merge to `main` automatically in the initial phase.
9. Record blockers and the next task.

## Safety and cost boundaries

- No direct pushes to `main` by an AI agent.
- No automatic merging or production deployment from an unreviewed agent branch.
- No secret values in source, logs, artifacts, or pull-request comments.
- No paid API calls until the repository owner explicitly configures and approves a provider credential and spending limits.
- No unbounded retry loops. Each task must have a finite time/token/cost budget.
- A missing credential or failed test must stop the run and produce a clear report.

## What is still required for autonomous coding

A code-writing agent must be connected to an approved model provider. This repository does not currently contain a model credential, and no credential will be invented or committed.

The next integration can use a compatible API provider through a GitHub Actions secret (for example, a provider API key stored as a repository secret). The workflow must read the secret only at runtime. The owner must configure it in GitHub's repository Actions secrets interface; the secret itself must never be sent in chat or written into a file.

Before enabling that integration, decide:
- provider and model;
- hard monthly spending limit and per-run cap;
- permitted repository permissions;
- maximum changes and retries per task;
- whether the agent may open pull requests (recommended) and whether any merge permission is withheld (required initially).

## Current capability statement

Implemented by this repository:
- constitution and engineering constraints;
- a source-level quality gate;
- scheduled, push, pull-request, and manual quality checks.

Not implemented yet:
- autonomous feature selection and code generation;
- model/API integration;
- automated pull-request creation by an AI coding agent;
- behavior-level browser tests and mobile-device tests.

Do not describe this system as an autonomous developer until those missing capabilities are implemented and verified.
