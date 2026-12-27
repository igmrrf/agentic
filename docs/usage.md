# Using Agentic

## First session

After [installation](installation.md), reload your harness and invoke setup:

| Harness | Setup | Delivery |
| --- | --- | --- |
| Claude Code plugin | `/agentic:setup` | `/agentic:codinary <task>` |
| Codex skills | `$setup` | `$codinary <task>` |
| Pi | `/skill:setup` | `/skill:codinary <task>` |
| Antigravity CLI | `/setup` | `/codinary <task>` |
| Other skill-capable harnesses | Ask “Use setup to apply Agentic standards” | Ask “Use codinary to deliver this task” |

Plugin namespaces and menus depend on the host version. If a command is absent, open your harness's skills list and name the installed skill in your request. OpenCode exposes a native skill tool; Windsurf/Cascade also supports `@skill-name`.

## Project setup

Initialize directly without starting an agent:

```bash
npx -y github:igmrrf/agentic init --lang=go --agent codex --dry-run
npx -y github:igmrrf/agentic init --lang=go --agent codex
```

The initializer copies standards, tool configurations, and CI workflows, preserving existing files. Codex, Pi, OpenCode, agy, Antigravity, Amp, and `agents` select `AGENTS.md`; Claude uses `CLAUDE.md`; other named harnesses use their own rules formats. Omitting `--agent` generates all formats.

```bash
npx -y github:igmrrf/agentic init --lang=python --agent claude,cursor
npx -y github:igmrrf/agentic init --lang=all --no-ci
npx -y github:igmrrf/agentic init --lang=go --skills
npx -y github:igmrrf/agentic init --lang=go --force --backup
```

`--skills` adds shared Claude and `.agents` project skills. Select native skill directories separately with the skills installer. `--force --backup` replaces existing configurations and saves `.bak` copies. `--with-starter` adds sample code. Run `init --help` for all options.

Detection uses project manifests when `--lang` is omitted. Noninteractive scripts should pass it explicitly. See the [standards reference](standards.md) for language baselines and architecture choices.

## Everyday requests

Give the workflow a clear scope and observable result:

```text
Use codinary to add CSV export for the current filtered results.
Keep the existing column order and include a header row.

Use diagnosing-bugs to find the cause of this timeout under load.

Use codinary to fix this timeout under load and verify it with a
regression test.

Use code-review to review my branch against main and the acceptance
criteria in issue 42.
```

Codinary is the delivery loop. It invokes the owner skill for each step: `implementation`, `refactoring`, `migration`, or `dependency-upgrade` to build, `code-review` and `verification` for independent review, `implementation` again for at most two fix cycles, and `release` when you authorize it. A fix request goes to `codinary`, which has `diagnosing-bugs` prove the cause first; `diagnosing-bugs` by itself stops at the cause. Optional execution modifiers combine in either order:

- `/codinary lazy [lite|full|ultra] <task>` — applies a minimal-code discipline (called Ponytail: write only what the criteria require), adapted to each subagent role (implementer, reviewer, fixer) without cutting safety, accessibility, or required QA.
- `/codinary sapa <task>` — discovers available harness models first, routes repetitive low-reasoning tasks to cheaper models, and keeps intelligence-requiring tasks on the default model.

Name an owner skill directly when you want one step and no loop:

```text
Use implementation to add the header row to the CSV export.
Use refactoring to split the export module without changing behavior.
Use migration to plan moving the orders table to the new schema.
Use dependency-upgrade to move the HTTP client to its next major version.
Use verification to prove the export meets the criteria in issue 42.
Use release to open a pull request for this branch.
```

TDD guides behavior tests; diagnosing-bugs proves causes; verification plans and runs the checks; code-review checks standards, requested behavior, and defects neither covers. The [skill catalog](../skills/README.md) lists all commands and their prerequisites.

## Requirements and design work

The [end-to-end workflow](workflow.md) orders every skill into one path and states the gate for each step.

Describe the outcome and `agentic` chooses the skill for the next step, or name a skill yourself. Use `grilling` to clarify uncertain requirements. For an effort too large or uncertain for one session, use `charting` to chart the open decisions and resolve one per session. For substantial architecture work, use `egm-brainstorm` for alternatives, `egm-draft` for a design, and `egm-review` for independent critique, for dispositions of its findings, and for repeated rounds. The former `egm-resolve` and `egm-review-loop` skills are now its Resolve and Loop branches: ask `egm-review` to resolve or to loop. The old names remain registry aliases, so the installer resolves them to `egm-review`. Use `ui-design` for interface direction, rules, or a critique, and `observability` for what a running system must emit. Delivery itself still goes through `codinary`, whether you name it or `agentic` routes to it.

EGM creates and reviews design documentation. A clean review is separate from human approval. Approved-design intake has a signed handoff contract; ordinary implementation requests do not need it. See [architecture](integration/architecture.md) and [handoff requirements](integration/handoff-contract.md).

## Optional workflows

Invoke `caveman` explicitly for a terse conversational voice; `normal mode` disables it. Full technical artifacts and evidence remain complete.

Use `security-audit` for focused guidance, or explicitly request a full audit for its six-phase process. Findings do not authorize fixes. See [the catalog](../skills/README.md#caveman-and-security-audit).

Use `licensing` to check whether a dependency or copied code may be used and what notices must ship. Use `documentation` for the README, guides, references, and runbooks people need to adopt and operate the software. Use `tech-debt` to rank what to clean up first or to plan a deprecation. Use `incident-response` when a live system is failing for users or a postmortem is wanted; a person authorizes every change to the live system.

## Verification requirements

Installed files establish availability. Independent reviews need fresh workers; live checks need a browser, device, or relevant runtime. Unavailable required checks are reported as blocked. See [compatibility evidence](integration/compatibility-matrix.md) for host runtime coverage.
