# Agentic

Agentic is a portable engineering system for AI-assisted software development. It gives coding agents the same standards, workflows, and verification gates a disciplined engineering team would apply, and it works across harnesses and languages.

## Mission

Make AI-written software trustworthy. Every change should follow explicit standards, trace back to agreed requirements, and be proven by independent review and live verification before it is called done.

## Vision

One engineering system that travels with you. The same standards and workflows apply in any coding harness and any language, from a first idea to a verified release, with one clear owner for each decision and a human in control of approval.

## Current state

Version **1.5.2** (2026-12-27). See the [changelog](CHANGELOG.md).

- **29 skills** released, covering setup, routing, planning, requirements, design and design review, delivery, source changes, testing, debugging, verification, code review, release, operations, documentation, security, and licensing.
- **7 languages** with standards, toolchain configuration, and CI templates: Rust, Go, TypeScript, Python, Lua, Swift, and Kotlin.
- **12 harnesses** with tested installation paths, listed under [Install](#install).
- **New in 1.5:** the set grew from 17 to 29 skills, and every software-engineering step has exactly one owner skill. `agentic` is a single entry point that picks the skill owning the next step. `charting` plans efforts too large for one session as a persistent map of decision tickets. Twelve owner skills were added: `implementation`, `refactoring`, `migration`, `dependency-upgrade`, `verification`, `release`, `ui-design`, `documentation`, `observability`, `incident-response`, `tech-debt`, and `licensing`. `codinary` is now the delivery loop that sequences those owners and performs no step itself. `egm-resolve` and `egm-review-loop` were merged into `egm-review`; both old names remain as aliases. An [end-to-end workflow guide](docs/workflow.md) and a [skill admission flow](docs/adding-skills.md) were also added. 1.5.1 added a third `code-review` axis (Defects), merge and rebase conflict resolution in `implementation`, and motion and mobile-web references in `ui-design`.

Known limit: installation makes the workflows discoverable, but independent reviews and live verification need fresh subagents and the matching tools in your harness. Checks that cannot run are reported as blocked, never as passed.

## What it covers

| Area | Skills |
| --- | --- |
| Standards and project setup | [`setup`](skills/setup/SKILL.md), [`CODING.md`](CODING.md), [language standards](docs/standards.md) |
| Single entry point | [`agentic`](skills/agentic/SKILL.md) |
| Large-effort planning | [`charting`](skills/charting/SKILL.md) |
| Requirements and domain design | [`grilling`](skills/grilling/SKILL.md), [`domain-modeling`](skills/domain-modeling/SKILL.md), [`codebase-design`](skills/codebase-design/SKILL.md) |
| Architecture and design review (EGM) | [`egm-brainstorm`](skills/egm-brainstorm/SKILL.md), [`egm-draft`](skills/egm-draft/SKILL.md), [`egm-review`](skills/egm-review/SKILL.md) (review, resolve, and loop branches) |
| Interface design and operational signals | [`ui-design`](skills/ui-design/SKILL.md), [`observability`](skills/observability/SKILL.md) |
| Codebase documentation | [`egm-bootstrap`](skills/egm-bootstrap/SKILL.md), [`egm-drift-report`](skills/egm-drift-report/SKILL.md), [`documentation`](skills/documentation/SKILL.md) |
| Delivery loop | [`codinary`](skills/codinary/SKILL.md) |
| Source changes | [`implementation`](skills/implementation/SKILL.md), [`refactoring`](skills/refactoring/SKILL.md), [`migration`](skills/migration/SKILL.md), [`dependency-upgrade`](skills/dependency-upgrade/SKILL.md) |
| Testing, debugging, verification, and review | [`tdd`](skills/tdd/SKILL.md), [`diagnosing-bugs`](skills/diagnosing-bugs/SKILL.md), [`verification`](skills/verification/SKILL.md), [`code-review`](skills/code-review/SKILL.md) |
| Release and operations | [`release`](skills/release/SKILL.md), [`incident-response`](skills/incident-response/SKILL.md) |
| Security and licensing | [`security-audit`](skills/security-audit/SKILL.md), [`licensing`](skills/licensing/SKILL.md) |
| Maintenance planning | [`tech-debt`](skills/tech-debt/SKILL.md) |
| Conversational voice | [`caveman`](skills/caveman/SKILL.md) |

Every step has one owner skill. EGM owns architecture and design documentation. Codinary is the delivery loop: it sequences the owner skills for build, independent review, verification, bounded fixes, and release, keeps the run record, and performs no step itself. A clean design review and human approval are separate steps. The [skill catalog](skills/README.md) describes each skill.

## Install

### Claude Code

```text
/plugin marketplace add igmrrf/agentic
/plugin install agentic@agentic
```

Then run `/agentic:setup` in your project.

### Other harnesses

The installer needs Node.js 18+ and Bash (macOS, Linux, or Windows with WSL/Git Bash).

| Harness | Install for all your projects |
| --- | --- |
| **Codex** | `npx -y github:igmrrf/agentic skills --global --agent codex` |
| **OpenCode** | `npx -y github:igmrrf/agentic skills --global --agent opencode` |
| **Antigravity CLI (agy)** | `agy plugin install https://github.com/igmrrf/agentic` |
| **Antigravity App / IDE** | `npx -y github:igmrrf/agentic skills --global --agent antigravity` |
| **Gemini CLI** | `npx -y github:igmrrf/agentic skills --global --agent gemini` |
| **Cursor** | `npx -y github:igmrrf/agentic skills --global --agent cursor` |
| **GitHub Copilot** | `npx -y github:igmrrf/agentic skills --global --agent copilot` |
| **Cline** | `npx -y github:igmrrf/agentic skills --global --agent cline` |
| **Windsurf** | `npx -y github:igmrrf/agentic skills --global --agent windsurf` |
| **Amp** | `npx -y github:igmrrf/agentic skills --global --agent amp` |
| **Pi** | `pi install git:github.com/igmrrf/agentic` |

Reload your harness after installation, then run the setup skill: `$setup` in Codex, `/skill:setup` in Pi, or ask *"Use the setup skill to apply Agentic standards to this project."* The [installation guide](docs/installation.md) covers project installs, selected skills, updates, and removal.

## Use

Describe the result you want and `agentic` chooses the skill, or name a skill yourself:

```text
Use agentic to add password reset. Tokens must expire after 30 minutes.
Use codinary to add password reset. Tokens must expire after 30 minutes.
Use diagnosing-bugs to investigate this failing test.
Use code-review to review the changes since main.
```

- Focused feature or bug to deliver: start with `codinary`, which runs the owner skills for building, review, and verification.
- One step without the loop: name its owner, for example `implementation`, `refactoring`, `verification`, or `release`.
- Unclear requirements: start with `grilling`.
- Complex architecture: design and review with EGM, then hand the approved design to `codinary`.
- Effort too large for one session: chart it with `charting` and resolve one decision per session.

Command spelling differs per harness: `/agentic:codinary` in Claude Code, `$codinary` in Codex, `/skill:codinary` in Pi. See the [usage guide](docs/usage.md).

## Standards without skills

```bash
npx -y github:igmrrf/agentic init --lang=typescript --agent codex
```

Replace `typescript` with `rust`, `go`, `python`, `lua`, `swift`, `kotlin`, or `all`. Omit `--agent` to generate rules for every supported agent. Existing files are preserved. Add `--dry-run` to preview, `--no-ci` to skip workflows, or `--with-starter` for starter code. See [project setup](docs/usage.md#project-setup).

## Repository layout

| Location | Responsibility |
| --- | --- |
| [`CODING.md`](CODING.md), language directories | Standards, architecture examples, toolchains, and starter code. |
| [`skills/`](skills/) | The 29 installable skills with their references and scripts. |
| [`framework/egm/`](framework/egm/) | Design-review personas, rubrics, and documentation templates. |
| [`registry/`](registry/), [`lib/`](lib/) | Skill metadata, registry validation, and design-handoff contracts. |
| [`bin/`](bin/), [`scripts/`](scripts/), [`templates/`](templates/) | Initializer, harness installer, packaging, agent rules, and CI templates. |
| [`tests/`](tests/) | Initializer, installation, packaging, integration, and handoff coverage. |
| [`docs/`](docs/) | Guides, integration architecture, security model, and provenance. |

## Documentation

- [Installation](docs/installation.md)
- [Usage](docs/usage.md)
- [End-to-end workflow](docs/workflow.md)
- [Skill catalog](skills/README.md)
- [Language standards](docs/standards.md)
- [Adding a skill](docs/adding-skills.md)
- [Development and verification](docs/development.md)
- [Integration architecture](docs/integration/architecture.md), [handoff contract](docs/integration/handoff-contract.md), [security model](docs/integration/security-model.md)

## License

MIT. Adapted materials retain their upstream MIT and Apache-2.0 notices; see [licenses and provenance](skills/README.md#licenses-and-provenance). No upstream endorsement is implied.
