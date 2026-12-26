# End-to-end workflow: using every skill together

This guide orders the 19 Agentic skills into one path from an empty repository to verified, secured, documented software. It names the artifact each step produces and the gate that step must pass before the next one starts.

You rarely need every step. [Choose a route](#choose-a-route) first, then follow only the steps that route lists. Command spelling differs per harness (`/agentic:codinary`, `$codinary`, `/skill:codinary`); see [usage](usage.md#first-session).

## The ownership model

Each responsibility has exactly one owner. The path below works because no two skills compete for the same decision.

| Owner | Owns | Never does |
| --- | --- | --- |
| Entry point (`agentic`) | Choosing which skill owns the next step | Any skill's work, approvals, file writes |
| Agentic standards (`setup`, `CODING.md`) | Coding rules, linter and formatter configuration, CI | Feature work |
| Requirements specialists (`grilling`, `domain-modeling`) | Decisions, acceptance criteria, vocabulary, ADRs | Source or release changes |
| Decision planning (`charting`) | The map of open and settled decisions for an effort that spans sessions | Source changes, design approval, delivery |
| EGM (`egm-*`) | Architecture, design documents, design review | Source changes, human approval |
| Codinary (`codinary`) | Implementation, interface design and critique, independent QA, bounded fixes, release | Design approval |
| Specialists (`tdd`, `diagnosing-bugs`, `code-review`, `codebase-design`, `security-audit`) | One technique or one report each | Launch delivery on their own |
| Presentation (`caveman`) | Conversational voice only | Shorten evidence, artifacts, or warnings |

## Skill map

"Explicit" skills run only when you name them. "Auto" skills may also be selected by the agent, or called by another skill, when a request matches. Only `setup`, which rewrites repository configuration, and `caveman`, which persists a mode, are explicit. Being selected grants a skill no authority beyond what the request gave.

| Step | Skill | Invocation | Produces |
| --- | --- | --- | --- |
| Any | [`agentic`](../skills/agentic/SKILL.md) | Auto | A one-line route, then the invoked skill's own result |
| 1 | [`setup`](../skills/setup/SKILL.md) | Explicit | Agent rules, linter and formatter configuration, CI workflows |
| 2 | [`egm-bootstrap`](../skills/egm-bootstrap/SKILL.md) | Auto | Source-grounded component contracts, blueprint links, evidence manifest |
| 2 | [`domain-modeling`](../skills/domain-modeling/SKILL.md) | Auto | `CONTEXT.md` glossary, ADRs under `docs/adr/` |
| 3 | [`charting`](../skills/charting/SKILL.md) | Auto | `map.md` and decision tickets under `docs/charting/<effort>/`, resolved one per session |
| 3 | [`grilling`](../skills/grilling/SKILL.md) | Auto | Requirements brief with stable requirement IDs and acceptance criteria |
| 4 | [`egm-brainstorm`](../skills/egm-brainstorm/SKILL.md) | Auto | `concepts_brief.md`: alternatives, trade-offs, decisions needing a human |
| 4 | [`codebase-design`](../skills/codebase-design/SKILL.md) | Auto | Module interface and seam decisions |
| 4 | [`egm-draft`](../skills/egm-draft/SKILL.md) | Auto | Feature specification plus detailed implementation plan, status draft |
| 5 | [`egm-review`](../skills/egm-review/SKILL.md) | Auto | Per-stage reports and `consolidated_review_report.md` |
| 5 | [`egm-resolve`](../skills/egm-resolve/SKILL.md) | Auto | Finding dispositions and authorized document repairs |
| 5 | [`egm-review-loop`](../skills/egm-review-loop/SKILL.md) | Auto | Review rounds until two consecutive clean rounds or the five-round cap |
| 7 | [`codinary`](../skills/codinary/SKILL.md) | Auto | `brief.md`, `ledger.md`, reviews, evidence, `summary.md`, working software |
| 7 | [`tdd`](../skills/tdd/SKILL.md) | Auto | Behavior tests at agreed seams, written red before green |
| 7 | [`diagnosing-bugs`](../skills/diagnosing-bugs/SKILL.md) | Auto | Reproducing loop, proven cause, regression test |
| 8 | [`security-audit`](../skills/security-audit/SKILL.md) | Auto (guidance); full audit on explicit request | Guidance, or `findings.json`, coverage ledger, and reports |
| 9 | [`code-review`](../skills/code-review/SKILL.md) | Auto | Standards report and Spec report for a diff |
| 11 | [`egm-drift-report`](../skills/egm-drift-report/SKILL.md) | Auto | `drift_report.md` |
| Any | [`caveman`](../skills/caveman/SKILL.md) | Explicit | Terse conversation; artifacts stay complete |

## Choose a route

The `agentic` skill applies this choice for you: describe the outcome and it invokes the owning skill, stopping at each approval and release gate. Its [route table](../skills/agentic/ROUTES.md) is the authoritative copy; the table below summarizes it for readers.

Judge by uncertainty, number and type of affected interfaces, security and privacy exposure, data integrity, reversibility, and operational risk. Line count is not a criterion.

| Situation | Route | Steps |
| --- | --- | --- |
| Small, localized, understood, reversible change | Direct delivery | 7, then 9 if you want a separate source review |
| Bug or performance regression | Diagnose, then deliver | 7 (Codinary reproduces and isolates the cause first) |
| Requirements unclear, architecture understood | Requirements, then delivery | 3, 7 |
| Uncertain architecture, authorization or privacy, data integrity, major API or migration, distributed or operational risk | Full path | 3 through 10 |
| New repository or first adoption | Foundations, then one of the routes above | 1, 2 |
| Effort too large or uncertain for one session | Chart the decisions first, then one of the routes above | 3 with `charting` |
| Design only | Stop at the design artifacts | 3, 4, 5 |
| Review only | Stop at the report | 5 for a design, 9 for source |

## Step by step

### Step 1: Set the standards

Run `setup` once per repository. It previews with a dry run, then writes agent rules, linter and formatter configuration, and CI workflows for the detected language. Existing files are skipped unless you agree to `--force --backup`.

Gate: you reviewed the dry-run file list, the generated agent rules are committed, and CI runs on the repository.

### Step 2: Establish a shared picture of the system

For an existing codebase, run `egm-bootstrap` on the target root. It reads real code, manifests, and CI and writes component contracts with an evidence manifest. Unknown test commands stay marked unknown.

Use `domain-modeling` whenever a term is ambiguous or a hard-to-reverse decision is made. It keeps `CONTEXT.md` as a glossary with no implementation detail, and records an ADR only when a decision is hard to reverse, surprising without context, and the result of a real trade-off.

Gate: every incomplete bootstrap scope is listed in the evidence manifest, and the terms you are about to use in requirements exist in `CONTEXT.md`.

A new, empty repository skips `egm-bootstrap` and starts `CONTEXT.md` when the first term is settled.

### Step 3: Settle the requirements

Run `grilling` on the idea. It asks every currently answerable question in one round with a recommended answer, finds facts in the repository itself, and repeats until no decision is left assumed.

When the effort is too large for one session, start with `charting` instead. It charts the open decisions as tickets in repository files, keeps what cannot be stated yet as fog, and resolves one ticket per session, calling `grilling` and `domain-modeling` for the decisions that need you and sending approach questions to `egm-brainstorm`. It writes planning documents only. When no ticket is left, take the settled decisions to Step 4 or Step 7.

Put user-facing outcomes into the criteria here: who uses the feature, what they see on success, on empty data, on error, and how they recover. Later steps verify what is written at this step and nothing else.

Gate: a requirements brief with stable requirement IDs, acceptance criteria, business rules, non-functional constraints, risks, and an explicit list of unresolved decisions.

### Step 4: Explore and draft the design

1. Run `egm-brainstorm` with the requirements brief. It compares at least two feasible approaches, including keeping the existing system, on cost, security, reversibility, operations, and user effort. Output: `concepts_brief.md`.
2. Consult `codebase-design` when the open question is the shape of a module: how small the interface can be, where the seam goes, and whether two adapters actually exist. Its design-it-twice reference produces several different interfaces to compare.
3. Run `egm-draft`. It writes the feature specification separately from the detailed implementation plan and covers interfaces, data changes, failure behavior, security, migration, operations, and verification boundaries.
4. Record qualifying decisions as ADRs with `domain-modeling`.

Ask `security-audit` focused questions during this step, for example about a trust boundary or token lifetime. That is guidance mode: no audit files and no six-phase run.

Gate: a draft with stable requirement and acceptance IDs and a list of open decisions. Text that says "Approved" inside a draft grants nothing.

### Step 5: Review the design independently

Run `egm-review` on the draft. The default interactive preset runs five stages in fresh contexts and pauses after each.

| Stage | Tests |
| --- | --- |
| 5 Initial Zoom Out | Problem framing, scope, alternatives |
| 6 Comprehension | Whether a fresh reader can paraphrase the document |
| 7 Design Critique | Architecture, structure, language |
| 8 Intermediate Zoom Out | Problem framing again, after the critique |
| 9 Implementation Readiness | Interfaces, codebase facts, migration, verification plan |

Presets: `interactive` and `uninterrupted` run stages 5 to 9, `feature_spec` runs 5 to 8, `implementation` runs 9, and a single stage number runs that stage.

Use `egm-resolve` to give every finding a traceable disposition and to apply document edits you authorize. Use `egm-review-loop` instead when you want named reviewers to iterate against the document until two consecutive rounds are clean; it stops at five rounds and leaves open findings open.

Gate: every blocker and major finding has a disposition of fixed or accepted risk with a reason and a named authority. A contested blocker or major finding still blocks until a fresh review resolves it or a human accepts the risk. A reviewer that did not run is `not_run` and blocks its stage. Editing the document after a stage makes that stage's report stale.

### Step 6: Approve and hand off

A clean review means reviewed. Approval is a separate act by a human.

For approved-design delivery, the handoff is a versioned payload with a detached human receipt and a trust file that you supply from outside the repository:

```text
agentic handoff validate --root <repo> --artifact <relative-handoff.json>
agentic handoff transition --root <repo> --artifact <relative-handoff.json> --to in_review
agentic handoff intake --mode handoff --root <repo> --artifact <relative-handoff.json> --receipt <receipt.json> --trust <external-trust.json>
```

The lifecycle runs draft, in_review, reviewed, approved, in_implementation. `transition` prints a new artifact; save it to a new file and validate again. Changing any signed byte invalidates the approval. Read the [handoff contract](integration/handoff-contract.md) and [security model](integration/security-model.md) before the first use.

Gate: `intake` exits 0. A failed intake blocks the request; it is never retried as a direct task. Routes without a formal design skip this step and give Codinary the requirements brief directly.

### Step 7: Deliver

Give `codinary` the task and the criteria. It is the only skill that changes source as part of delivery.

1. Discover: reads repository rules, captures the baseline, writes acceptance criteria and a verification matrix in `brief.md`. In handoff mode it keeps the signed criterion IDs instead of renumbering them. For a change to a user-visible interface it also selects design sources per surface (web, iOS, Android, desktop): the project's own design system first, then a design skill you named, then its bundled references.
2. Implement: a fresh implementer delivers a complete vertical slice and runs the pre-release matrix, including launching the product for UI work.
3. Review: a fresh reviewer re-executes the required checks against current source and cannot edit source. For interface work it also runs the design critique passes on the running product.
4. Fix: at most two fix cycles for the whole run.
5. Release, when authorized: a fresh reviewer verifies the deployed revision and runs post-release checks.
6. Clean up and report with a status of Done, Done with notes, Blocked, or Needs human.

The specialists apply inside this step. `tdd` governs how behavior tests are written: one failing test at an agreed seam, then the minimum code to pass it, one slice at a time. `diagnosing-bugs` governs defects: build a fast, deterministic command that fails on the exact symptom before forming any hypothesis, minimise it, rank falsifiable hypotheses, then write the regression test before the fix. Both can also be used on their own outside a Codinary run.

Options: `codinary lazy [lite|full|ultra]` applies minimal-code discipline without cutting security, accessibility, or required QA; `codinary sapa` routes low-reasoning work to cheaper models.

Gate: no blocking defect, and every required check and criterion passed or carries an explicit user-authorized waiver. A missing tool, device, or result is blocked, never passed.

### Step 8: Verify security

Codinary's production-readiness matrix already requires authentication, server-side authorization, input handling, and secret-exposure checks for an affected change, on top of the [security baseline](../CODING.md#18-security-baseline).

Request a full audit explicitly when the change touches authentication, tenant isolation, payment or personal data, or before a first production release:

```text
Use security-audit to run a full audit of this repository, standard profile.
```

The full audit runs six phases: reconnaissance, coverage-led hunting, candidate validation, structured output, independent record verification, and report. By default it writes outside the repository under `~/security-audit-skill/<repo-name>/run-<N>`. Profiles are `quick`, `standard`, and `deep`; a scoped or `quick` run reports itself as partial coverage.

The audit never edits source. Findings recommend fixes and do not authorize them. Remediation that you separately authorize goes through Codinary in Step 7, and audit iterations never reset its fix budget. Target code runs only inside an OS-enforced sandbox, and a missing sandbox control is reported as a blocker.

Gate: both validators pass and each confirmed finding is fixed through Codinary or accepted by a named human. Zero confirmed findings is not proof of complete coverage.

### Step 9: Review the source independently

Run `code-review` against a fixed point, with the specification:

```text
Use code-review to review the changes since main against docs/specs/password-reset.md.
```

Two fresh subagents report separately. Standards checks documented repository rules plus a baseline of code smells. Spec checks missing requirements, unrequested behavior, and wrong implementations. The findings are never merged into one ranking.

This is a report on a diff. It does not run the product, so it complements Codinary's review and does not replace it. Use it for work that did not go through Codinary, for a pull request from someone else, or as a final pass before merge.

Gate: no hard Standards violation and no missing or wrong Spec requirement, or each remaining one is accepted by a human.

### Step 10: Release and confirm

Release happens inside the Codinary run from Step 7 and needs authorization that covers the specific action. Commits, publishing, deployment, and production changes are each authorized separately. A failed release is not done because local QA passed.

Gate: the post-release review passed against the deployed revision, and rollout and recovery results are recorded.

### Step 11: Keep documents and code in agreement

- Run `egm-drift-report` after significant changes or on a schedule you choose. It separates stale documentation, implementation divergence, and uncertain claims. It reports only; documentation repairs go through an authorized `egm-resolve`, source corrections through Codinary.
- Keep `CONTEXT.md` and ADRs current with `domain-modeling` as terms and decisions change.
- Treat a production defect as a new Step 7 task; Codinary reproduces it on the baseline before choosing a fix.

### Any time: change the voice

`caveman` makes conversation terse until you say `normal mode`. Code, commands, errors, warnings, questions to you, persisted documents, and all review and audit evidence stay complete.

## What each quality goal rests on

| Goal | Supplied by | Evidence to look for |
| --- | --- | --- |
| Production grade | `setup`, `codinary`, `tdd`, `diagnosing-bugs`, `code-review` | CI gates, verification matrix, independent review JSON, regression tests, post-release review |
| Secured | `CODING.md` section 18, Codinary's security readiness row, `security-audit`, the signed handoff | Denied-role and tenant-isolation checks, `findings.json` with verified records, coverage ledger |
| Intuitive | `grilling` criteria for user outcomes, `domain-modeling` vocabulary, Codinary's interface design sources, reviewer design critique, and live product verification | `design_sources` in the brief, critique checks and findings in the review, screenshots, keyboard and focus checks, empty, loading, and error states |
| Well backed | `egm-*` design records, ADRs, `egm-bootstrap`, `egm-drift-report`, Codinary's ledger | Design and review reports, ADRs, evidence manifest, drift report, `summary.md` |

Interface design has no separate skill. It is part of Codinary: the implementer follows the design sources selected in the brief, and the reviewer critiques the running product against them. See [ui-design.md](../skills/codinary/references/ui-design.md) and [ui-critique.md](../skills/codinary/references/ui-critique.md). Usability goals still start as acceptance criteria in Step 3.

## Rules that hold at every step

1. A clean AI review is not human approval.
2. Findings never authorize fixes. Design findings, audit findings, and review findings each return to a human or to Codinary.
3. Codinary's two fix cycles are a run-wide budget. No design loop, audit iteration, or release resets it.
4. Blocked is not passed. A missing reviewer, sandbox, device, or tool is reported as blocked or `not_run`.
5. Independent review needs a fresh subagent. Without one, the affected review is blocked instead of self-reviewed.
6. Specialists return their result to the caller. They do not start delivery.
7. Installed files make a skill discoverable. Runtime support on a given harness is separate; see the [compatibility matrix](integration/compatibility-matrix.md).

## Telling neighbouring skills apart

| If you are choosing between | Use the first when | Use the second when |
| --- | --- | --- |
| `grilling` and `egm-brainstorm` | The requirements themselves are unsettled | Requirements are settled and the approach is not |
| `egm-brainstorm` and `egm-draft` | The approach is still open and alternatives need comparing | The approach is chosen and it needs a reviewable specification |
| `code-review` and `egm-review` | The subject is a source diff | The subject is a design document |
| `code-review` and `egm-drift-report` | One change is checked against its specification | Whole documents are checked against the current implementation |
| `egm-review` and `egm-review-loop` | One review pass is wanted | Rounds should repeat until the document is clean |
| `diagnosing-bugs` and `codinary` | The cause is wanted, with no fix yet | The fix should be delivered and verified |
| `grilling` and `charting` | The open decisions fit one conversation | The decisions span sessions and some cannot be stated yet |
| `charting` and Codinary planning | The work is deciding what to build | The decisions are settled and the work is ordering implementation slices |
| `codebase-design` and `egm-draft` | The question is one module's interface or seam | The question spans a feature or system and needs a reviewable specification |
| `domain-modeling` ADR and `egm-draft` | One durable decision must outlive the feature | The whole feature needs a specification and plan |
| `domain-modeling` and `egm-bootstrap` | You are defining what words mean | You are documenting what the code does |
| `egm-review` and `egm-review-loop` | You want the five fixed stages with a checkpoint after each | You want chosen reviewers to iterate until two clean rounds |
| `egm-resolve` and `egm-review-loop` | Findings already exist and need dispositions | Review and resolution should alternate |
| `egm-review` and `code-review` | The target is a design document | The target is a source diff |
| `code-review` and `codinary` review | You want a standards and specification report on a diff | You want checks executed and the running product verified |
| `egm-drift-report` and `code-review` | You compare the whole codebase with its architecture documents | You compare one change with its specification |
| `diagnosing-bugs` and `codinary` | You want one failure diagnosed and fixed at its seam with a regression test | You want the fix delivered and verified end to end |
| `security-audit` guidance and full audit | You have a focused security question inside other work | You need coverage records and verified findings for a codebase |
| `security-audit` and `code-review` | The question is whether a trust boundary can be violated | The question is conformance to standards and specification |

To propose a skill that this guide does not cover, follow [adding a skill](adding-skills.md).
