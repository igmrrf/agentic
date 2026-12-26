---
name: codinary
description: "Delivery loop for a source change with settled scope: build, independent review, verification, and at most two fix cycles, then release when authorized. Use when the user names codinary, or when settled work is handed over for delivery. Each step inside the loop belongs to its own skill; unsettled requirements, design documents, and diagnosis without a fix never enter the loop. A review of one diff with no verdict over the running product belongs to code-review."
---

# Codinary

Codinary is the **loop** that carries one settled change from brief to verified
delivery. It sequences the skills that own each step, keeps the durable record,
counts fix cycles, and decides pass, fail, or blocked from evidence. It performs
no step itself: the orchestrator edits no source, reviews nothing, and runs no
product check.

| Step in the loop | Owner |
|---|---|
| Unsettled acceptance criteria | `grilling` |
| Verification matrix, and running it | `verification` |
| Interface design sources and critique | `ui-design` |
| Cause of a defect | `diagnosing-bugs` |
| New or changed behavior, and fixes | `implementation` |
| Behavior-preserving restructure | `refactoring` |
| Schema, data, API, or configuration transition | `migration` |
| Dependency change | `dependency-upgrade` |
| Diff against standards and specification | `code-review` |
| Trust-boundary change | `security-audit`, focused guidance |
| Commit, package, publish, deploy | `release` |

An owner that is not installed is a blocker for its step. Report it by name.

## Delivery contract

- Match the user's scope. A review-only request produces a review; a local
  feature request produces a running, verified feature. Deployment, publishing, production mutations, and commits require
  authorization covering that action.
- Preserve unrelated edits and failures. Review against a captured baseline,
  including initial staged, unstaged, and untracked changes.
- Every acceptance criterion is verified at the boundary where it can fail,
  using evidence from the final source state.
- Distinguish **pass**, **fail**, **blocked**, **waived**, and **not applicable**;
  missing tools, devices, access, or results never count as a pass.
- Continue independent work when a check is blocked. Request the specific
  prerequisite or human check needed; keep dependent work pending.
- Only an explicit user instruction to proceed without an unavailable device or
  native host waives the checks that need it. `verification` owns the waiver
  protocol; the loop honors a waiver already given and never infers one.

Read [design-intake.md](references/design-intake.md) when design risk is high or
an approved-design handoff is supplied. Read [modes.md](references/modes.md)
whenever an execution option is active.

## Execution options

Leading modifiers after `/codinary` (or `/agentic:codinary`, `$codinary`,
`/skill:codinary`) change how the loop runs without relaxing the contract:

- **`/codinary lazy [lite|full|ultra] <task>`** applies the Ponytail
  minimal-code discipline (`full` by default) and gives each role its adapted
  addendum. It persists across runs in the session until `stop lazy`,
  `stop ponytail`, or `normal mode`. It never cuts trust-boundary validation,
  data-loss error handling, security, accessibility, hardware calibration, user
  requirements, or required QA.
- **`/codinary sapa <task>`** first discovers the models available in the
  harness, routes repetitive low-reasoning tasks to economy models, and keeps
  planning, non-trivial building, independent QA judgment, complex debugging,
  retries, and `fix-2` on the default model. It falls back to the default model
  with disclosure when host model routing is unavailable.

Both combine in either order. Record active modes, `lazy` scope exclusions, and
`sapa` models and routing in `brief.md`; log per-role model and routing reason
in `ledger.md`; surface them in `summary.md`.

## Run and memory

Create `${TMPDIR:-/tmp}/codinary/<slug>-<UTC timestamp>/` and pass its absolute
path to every role. Keep logs, screenshots, traces, and build artifacts there
unless the repository defines another artifact location. Redact secrets and use
synthetic data.

| Artifact | Owner | Contents |
|---|---|---|
| `brief.md` | orchestrator | Scope, criteria, baseline, verification matrix, release boundary |
| `ledger.md` | all, append-only | Stage, timestamp, source state, result, artifact pointers |
| `handoff-1.md` | implementer | Changed files, decisions, evidence, remaining gaps |
| `review-<n>.json` / `.md` | reviewer | Findings, criteria results, independent evidence |
| `response-<n>.json` / `handoff-fix-<n>.md` | fixer | Resolutions, declines, changed files, verification |
| `release-review-<attempt>.json` / `.md` | reviewer | Post-release checks, retained per release attempt |
| `evidence/` | executing role | Full command logs and runtime/visual artifacts |
| `summary.md` | orchestrator | Delivered outcome, evidence, limitations, release status |

Each role starts in a fresh context, reads its inputs from disk, and returns
artifact pointers and a short result. Role prompts and the review record
contract are in [roles.md](references/roles.md). Reconstruct progress and fix
counts from the ledger after compaction or interruption.

## 1. Open the run

1. **Baseline.** Capture the initial revision and working-tree state: the
   initial diff and an inventory of untracked files, with snapshots where needed
   to tell pre-existing edits from this task. In a non-Git project, snapshot the
   relevant files. Never reset user work.
2. **Criteria.** Give each acceptance criterion a stable ID (`AC1`, ...),
   including the negative cases, compatibility constraints, and operational
   outcomes the request implies. A validated handoff keeps its own IDs. When a
   criterion cannot be written without a decision the user has not made, invoke
   `grilling` for that decision and continue the independent work.
3. **Change kind.** Name the owner from the table above. A defect whose cause is
   not yet proven goes to `diagnosing-bugs` first, invoked by a fresh role that
   changes no product source; its loop command and proven cause become inputs
   to the build.
4. **Interface.** When the change adds or alters something a person sees or
   operates, invoke `ui-design` to select design sources and record its brief
   lines. Otherwise record `ui_design: not applicable` with the reason.
5. **Matrix.** Invoke `verification` to plan the matrix for every criterion and
   every affected surface, with each check assigned to `pre_release` or
   `post_release`. The matrix is written into `brief.md` before any build.
6. **Release boundary.** State local delivery, preview or staging, or authorized
   production release, and the external actions already authorized. Record
   active modes. Seed the ledger with baseline, brief, modes, and run directory.

This step ends when the brief makes a pass distinguishable from a defect or a
missing prerequisite. Update the brief when a later step reveals a necessary
check; record the reason, and never lower a criterion to obtain a pass.

## 2. Build

Start a fresh implementer with the brief, ledger, repository paths, explicit
file and module ownership, and the implementer prompt in
[roles.md](references/roles.md). It invokes the owner named in the brief, runs
the `pre_release` matrix, and writes `handoff-1.md`. Roles share the workspace
and accommodate each other's edits.

## 3. Review

Start a fresh reviewer that did not write the change, with the brief, baseline,
current diff including untracked files, latest handoff, and the reviewer prompt
in [roles.md](references/roles.md). It invokes `code-review` on the diff and
`verification` to run the required `pre_release` matrix against current source,
adds the `ui-design` critique when `ui_design` is applicable and focused
`security-audit` guidance when the change crosses a trust boundary, and writes
`review-<n>.json`. The reviewer writes evidence only; it edits no source and
weakens no check. Prior evidence locates checks; it never replaces the
reviewer's own observations.

Read `review-<n>.json` and recompute:

- **Blocking defects:** findings with `scope: in_scope` and severity medium,
  high, or critical.
- **Verification blockers:** required checks or criteria in the active phase
  marked blocked, or missing evidence or results. These prevent completion even
  with zero findings.
- **Phase pass:** no blocking defects; every required check and criterion in
  that phase passed or carries an explicit user-authorized device or host
  waiver; each not-applicable entry has a valid reason. Waived coverage is
  disclosed, never claimed as verified. Pending `post_release` checks do not
  prevent `pre_release` passing; every required phase must be resolved before
  the delivery is complete.

Severity: **critical** = data loss, exploitable security failure, unusable build,
or happy-path crash; **high** = unmet acceptance criterion or major regression;
**medium** = concrete in-scope defect, missing required behavior test, or omitted
required verification; **low** = optional polish or preference. Classify actual
impact. Pre-existing and out-of-scope defects are reported separately; one that
prevents a required check leaves that check blocked.

An omitted executable check belongs in the fix loop. A missing device,
credential, tool capability, or external service is a prerequisite blocker, not
a code defect: request it without spending a fix cycle.

## 4. Bounded fix loop

One build pass, then at most **two fix cycles**, run-wide:

`implement → review-1 → [fix-1 → review-2] → [fix-2 → review-3]`

Start a fresh fixer with the brief, ledger, latest review, and the fixer prompt
in [roles.md](references/roles.md). It fixes only in-scope medium, high, and
critical findings and records declined findings with evidence. A fresh reviewer
then verifies the final state, re-running the required `pre_release` matrix and
refreshing stale runtime and visual evidence.

Stop the loop on a passing `pre_release` review. After two fix cycles, report
the remaining defects for human action. Retry a role once with fresh context if
its artifact is unusable; if that fails, report the stage failure. An invalid
review never counts as a pass. When only external prerequisites remain, finish
the independent checks and report blocked verification with exact next steps.
Resume from the ledger when a prerequisite or authorization arrives.

For a review-only request, open the run and start at review; start no
implementer or fixer unless asked. Report completion of the requested review
separately from the reviewed product's `pass | fail | blocked` verdict. A fully
executed review may finish Done with notes when it finds defects; the product
keeps its fail verdict and its findings. Missing non-waived review checks keep
the review Blocked. A findings-bearing review consumes no fix cycle.

If fresh delegation is unavailable, independent review cannot be completed in
this session: say so, and hand over the prepared brief and the next step.

## 5. Release within scope

When release is requested and authorized, invoke `release` after `pre_release`
passes. A fresh reviewer then invokes `verification` to run the `post_release`
matrix against the deployed or installed revision and writes
`release-review-<attempt>.json` and `.md` under the same record contract. Retain
each attempt and link the latest from the ledger. A failed release is not done
because local QA passed.

If release exposes an in-scope code defect, use any remaining fix cycles, repeat
`pre_release` review, then release and verify the corrected build within
authorization. The two-fix limit never resets at release. If release is outside
scope, report the verified local result and the remaining steps.

## 6. Clean up and report

After a passing loop and any required release verification, clean up temporary
resources. For failed, blocked, or pending work, retain what is needed to
investigate or resume.

1. Inventory resources against the baseline and ledger. A resource qualifies
   only when this task created it, it is temporary, it is no longer needed, and
   it is not a deliverable. Include disposable worktrees, build directories,
   packages, binaries, archives, temporary files, and test data, wherever they
   live.
2. Preserve the implementation, required evidence, and deliverables first. Move
   retained artifacts out of disposable locations and update their pointers
   before deleting those locations. Inspect staged, unstaged, untracked, and
   unpushed work in each disposable worktree and preserve it before removal.
3. Stop task-created processes that are no longer needed, then remove eligible
   resources by exact path or identifier with the appropriate lifecycle tool.
   Preserve shared worktrees, pre-existing files, shared caches, and installed
   apps that are part of the outcome.
4. Verify each removal and that retained work and evidence links are intact.
   Record removals, intentional retentions with reasons, and any cleanup failure
   with its exact remaining path in the ledger.

Write `summary.md` from the final review and ledger, then report with links to
evidence:

- **Status:** Done / Done with notes / Blocked / Needs human. Done requires the
  requested deliverable and every required check to pass. Done with notes allows
  non-blocking notes and explicit device or host waivers, with the unverified
  targets disclosed. Other unverified required checks remain Blocked. Needs
  human names unresolved defects or a failed stage. For review-only work, show
  review completion and the product verdict side by side.
- **Outcome:** what works now, changed files, and criteria results.
- **Verification:** automated results, runtime targets and builds, interactions,
  visual evidence, readiness results, and what was not run.
- **Resolution:** fix cycles used (`0|1|2`), open and resolved findings, and low
  or out-of-scope findings left unchanged.
- **Release:** built / locally verified / staged / deployed as observed, with
  remaining rollout, rollback, or human steps.
- **Artifacts:** run directory, final review, deliverable locations, cleanup
  results, and processes stopped or left running.
- **Modes (when active):** for `sapa`, the discovered models, routing,
  escalations, or fallback reason; for `lazy`, one or two lines on what was
  skipped and any risk the user must know.
