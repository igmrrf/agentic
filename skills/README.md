# Agentic Skills Library

Modular, production-grade agent skills designed for autonomous pair programming, multi-agent orchestration, test-driven development, independent QA review, and software architecture.

---

## Included Skills

Skill | Focus | Description
:--- | :--- | :---
[`agentic`](./agentic/SKILL.md) | Single Entry Point | Reads the request and existing artifacts, chooses the one skill that owns the next step, and invokes it. Routes only: it writes nothing, reviews nothing, and stops at approval and release gates. Installs every skill it routes to.
[`setup`](./setup/SKILL.md) | Project Setup | Applies the Agentic standards to the current project: previews with a dry run, picks the language and agent rules, then writes the agent rules for your harness (`AGENTS.md`, `CLAUDE.md`, or its own format), linter configs, and CI. Invoke explicitly with `/agentic:setup` (plugin) or `/setup`.
[`codinary`](./codinary/SKILL.md) | Delivery Loop | Carries one settled change from brief to verified delivery by sequencing the owner skills: build, independent review, verification, at most two fix cycles, then release when authorized. Keeps the run record and decides pass, fail, or blocked from evidence. Performs no step itself. Optional `lazy` (role-adapted minimal-code discipline, called Ponytail) and `sapa` (cost-aware model routing) modes. A selective install pulls its owner skills as dependencies.
[`implementation`](./implementation/SKILL.md) | Source for a Settled Change | Writes the source for one settled behavior change as a complete vertical slice with its tests, fixes review findings, and resolves merge and rebase conflicts. Reviews nothing and releases nothing. Depends on `tdd`.
[`refactoring`](./refactoring/SKILL.md) | Behavior-Preserving Restructure | Extract, inline, rename, move, consolidate, or split code while characterization tests stay green before the first edit and after every step.
[`migration`](./migration/SKILL.md) | Phased Transitions | Moves a deployed schema, stored data, public API, message format, or configuration through expand, migrate, and contract phases, each rehearsed and reversible or marked irreversible.
[`dependency-upgrade`](./dependency-upgrade/SKILL.md) | Dependency and Toolchain Changes | Upgrades, replaces, pins, or removes a third-party dependency, runtime, or toolchain version, using the changelog as the specification and the package manager to write the lockfile.
[`verification`](./verification/SKILL.md) | Verification Matrix | Plans the checks a change needs and runs them: behavior tests, static gates, the running product on every affected surface, and production readiness. Records pass, fail, blocked, waived, or not applicable with evidence. Changes no source.
[`release`](./release/SKILL.md) | Authorized Release Actions | Commit, branch, pull request, version, changelog, package, sign, publish, deploy, roll out, and roll back. Each action needs authorization that names it.
[`code-review`](./code-review/SKILL.md) | Independent QA Review | Three-axis review of a diff in parallel subagents: documented repo standards, the issue spec, and correctness and performance defects neither covers.
[`tdd`](./tdd/SKILL.md) | Test-Driven Development | Red &rarr; green discipline, seam discovery, interface-driven behavior tests, and mock containment. Restructuring after green belongs to `refactoring`.
[`diagnosing-bugs`](./diagnosing-bugs/SKILL.md) | Root Cause Diagnosis | Feedback loop construction, minimised reproduction, falsifiable hypotheses, and bisection for hard bugs and performance regressions. Stops at a proven cause; the fix and its regression test belong to `implementation`.
[`ui-design`](./ui-design/SKILL.md) | Interface Design and Critique | Design direction, interface rules selected per surface (web, iOS, Android, desktop), and critique of a mockup or rendered interface. Writes decisions and findings; edits no source, tokens, or design files.
[`documentation`](./documentation/SKILL.md) | User and Operator Documents | README, tutorial, how-to guide, API or CLI reference, configuration reference, runbook, and upgrade notes, with every claim read from source or produced by a command that was run.
[`observability`](./observability/SKILL.md) | Operational Signal Plan | Service level indicators and objectives, logs, metrics, traces, health checks, dashboards, and alerts a running system must emit. Writes the plan and changes no source.
[`incident-response`](./incident-response/SKILL.md) | Production Incidents | Keeps the incident record from declaration to blameless postmortem and proposes mitigations in order of reversibility. A person authorizes every change to a live system.
[`tech-debt`](./tech-debt/SKILL.md) | Debt Register and Deprecation | Ranks technical debt from repository evidence, or plans the staged retirement of a module, API, flag, or version. Changes no source.
[`licensing`](./licensing/SKILL.md) | Licence and Notice Inventory | Checks the licences of dependencies and vendored code against how the project is distributed, and the notices it must ship. An engineering check, not legal advice.
[`codebase-design`](./codebase-design/SKILL.md) | Deep Module Architecture | Shared vocabulary for designing deep interfaces, identifying seam locations, and applying "design-it-twice".
[`domain-modeling`](./domain-modeling/SKILL.md) | Domain Models & ADRs | Domain-driven vocabulary generation, Architecture Decision Records (ADRs), and context boundary mapping.
[`charting`](./charting/SKILL.md) | Multi-Session Planning | Charts an effort too large for one session as a persistent map of decision tickets and resolves one per session. Planning documents only; tracker writes need explicit authorization.
[`caveman`](./caveman/SKILL.md) | Optional Presentation | Explicit conversational mode, session persistence and truthful status; technical payload and full artifacts preserved.
[`security-audit`](./security-audit/SKILL.md) | Security Guidance & Audits | Focused guidance or an explicitly requested six-phase independent audit with coverage, validators and verified records.

`grilling` and the five `egm-*` skills are described under [Requirements and EGM design capabilities](#requirements-and-egm-design-capabilities).

---

## Installing the Skills

Start with the [installation guide](../docs/installation.md) for native Claude/Codex/Antigravity plugins, Pi packages, and named targets for twelve coding harnesses. It covers project and global scope, updates, removal, local links, and troubleshooting.

```bash
npx -y github:igmrrf/agentic skills --global --agent codex
npx -y github:igmrrf/agentic skills --agent opencode --skill codinary,tdd
```

The [usage guide](../docs/usage.md) explains invocation and project setup. The [end-to-end workflow](../docs/workflow.md) shows how the skills combine. Installation establishes discoverability; host tools and independent-worker capabilities determine runtime coverage. See the [compatibility matrix](../docs/integration/compatibility-matrix.md).

## Maintaining the Skills

Before proposing a skill, run the overlap tests in [adding a skill](../docs/adding-skills.md); most proposals become an enhancement to an existing skill. Add admitted skills to [registry/skills.json](../registry/skills.json), then generate and check metadata. Versions come from `package.json`; plugin manifests and catalogs are generated. Follow the [development and verification guide](../docs/development.md) before release.

## Requirements and EGM design capabilities

| Command | Purpose |
| --- | --- |
| grilling (legacy installer alias grill-me) | One requirements interview with traceable criteria |
| charting | Persistent decision tickets for an effort that spans sessions |
| egm-brainstorm | Problem framing and architectural alternatives |
| egm-draft | Feature specification and detailed implementation plan |
| egm-review | Three branches. Review: five-stage fresh review or selected preset/stage. Resolve: traceable dispositions and authorized document repairs. Loop: bounded antagonistic review rounds until clean. The former names `egm-resolve` and `egm-review-loop` are installer aliases of this skill |
| egm-bootstrap | Bounded source-grounded contracts/blueprints |
| egm-drift-report | Architecture/documentation drift findings |

Codinary owns the delivery loop: it invokes `implementation` (or `refactoring`, `migration`, `dependency-upgrade`) to build, `code-review` and `verification` for independent source and runtime QA, and `release` for authorized release actions. EGM owns design/documentation only. A clean design review is not human approval. Small direct work remains unchanged; complex approved-design intake is optional and fails closed when invalid. See the [architecture/routing table](../docs/integration/architecture.md), [handoff contract](../docs/integration/handoff-contract.md) and [compatibility evidence](../docs/integration/compatibility-matrix.md).

All five EGM skill directories and Codinary's optional intake contain generated self-contained bundles. Install one EGM skill through any directory-copy channel and its complete personas/rubrics/adapters/notices remain available. Third-party selected TDD installation must also include codebase-design if the tool ignores dependencies.txt; selected charting installation must likewise include grilling, domain-modeling and egm-brainstorm; selected implementation installation must include tdd and codebase-design; selected codinary installation must include every owner skill listed in its dependencies.txt. The native installer resolves dependency closure; uninstall keeps dependencies and existing workspace configuration.

Use `node bin/agentic.js registry list` for exact contracts, permissions, failure behavior and aliases. EGM presets interactive/uninterrupted run 5–9; feature_spec runs 5–8; implementation runs 9; individual string stages 5–9 remain callable. Claude plugin users have nine thin personas registered once; standalone copies use a fresh general agent loading the canonical persona. No duplicate plugin identity is registered. Read-only restrictions are advisory unless enforced by the host.

The pinned-source inventory, conflicts and [provenance](../docs/integration/upstream-provenance.md) explain selective integration. Agentic/Matt MIT and EGM Apache-2.0 notices ship with copies; EGM is not an officially supported Google product.

## Caveman and Security Audit

Both install independently with no sibling skill dependency. Select `--skill caveman` or `--skill security-audit` through the existing installer or npm launcher; local links, archive installs, directory copies and marketplace discovery retain their local resources and notices. Native packages discover the canonical `skills` directory. Third-party `npx skills` selection and native host invocation require their own runtime verification.

Invoke `/caveman` or `/agentic:caveman` explicitly; `/caveman status` reads existing mode without enabling it. `stop caveman` or `normal mode` disables it. Only the core voice ships: no alternate voice aliases, proxy, hooks, telemetry, CLI or compression infrastructure. Host communication, exact technical facts, full persisted artifacts, audit evidence and authorization take precedence; no measured token-savings claim is made.

Security Audit remains guidance by default. Explicit codebase audits, comprehensive reviews, pen tests or requested report artifacts use all six phases. Its standalone directory includes every phase, attack-class companion, schema, validator, upstream test and Cloudflare MIT notice. Validators require Node.js >=18 with no additional npm dependency. Run `npm run test:security-audit` to exercise the vendored suites.

Full audits retain independent validation, additive coverage and source freshness. Missing fresh delegation or any required OS sandbox/promotion control remains an explicit blocker. Installed metadata does not establish runtime support. Findings never authorize automatic remediation or replace the delivery loop's independent review, two-fix limit, verdicts or release authorization. See the [standalone boundary](./security-audit/INTEGRATION.md), [integration decisions](../docs/integration/caveman-security-audit.md), and [observed checks](../docs/integration/caveman-security-verification.md).

## Licenses and provenance

Agentic's own work is MIT. Matt Pocock adaptations retain their [MIT notice](../licenses/Matt-Pocock-MIT.txt). Google EGM-derived material retains [Apache-2.0](../licenses/Google-EGM-Apache-2.0.txt) and modification notices; EGM is not an officially supported Google product.

Caveman retains its current [Apache-2.0](caveman/LICENSE-Upstream-Apache-2.0.txt), historical [MIT](caveman/LICENSE-Upstream-MIT.txt), and applicable [NOTICE](caveman/NOTICE.txt). Security Audit retains [Cloudflare MIT](security-audit/LICENSE-Upstream-MIT.txt). UI Design retains the [Anthropic Apache-2.0](ui-design/LICENSE-Upstream-Anthropic-Apache-2.0.txt), [Impeccable Apache-2.0](ui-design/LICENSE-Upstream-Impeccable-Apache-2.0.txt) and [Vercel MIT](ui-design/LICENSE-Upstream-Vercel-MIT.txt) licences and its [NOTICE](ui-design/NOTICE.txt) for the design references it bundles. Complete notices accompany standalone installs. Exact sources and digests are in [provenance](../docs/integration/upstream-provenance.md). No upstream endorsement is implied.
