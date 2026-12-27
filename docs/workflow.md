# End-to-end workflow: using every skill together

This guide orders the 29 Agentic skills into one path from an empty repository to verified, secured, documented software. It names the artifact each step produces and the gate that step must pass before the next one starts.

You rarely need every step. [Choose a route](#choose-a-route) first, then follow only the steps that route lists. Command spelling differs per harness (`/agentic:codinary`, `$codinary`, `/skill:codinary`); see [usage](usage.md#first-session).

## The ownership model

Each responsibility has exactly one owner, and every software-engineering step belongs to one skill. The path below works because no two skills compete for the same decision or perform the same step.

| Owner | Owns | Never does |
| --- | --- | --- |
| Entry point (`agentic`) | Choosing which skill owns the next step | Any skill's work, approvals, file writes |
| Agentic standards (`setup`, `CODING.md`) | Coding rules, linter and formatter configuration, CI | Feature work |
| Requirements specialists (`grilling`, `domain-modeling`) | Decisions, acceptance criteria, vocabulary, ADRs | Source or release changes |
| Decision planning (`charting`) | The map of open and settled decisions for an effort that spans sessions | Source changes, design approval, delivery |
| EGM (`egm-*`) | Architecture, design documents, design review | Source changes, human approval |
| Delivery loop (`codinary`) | Sequencing build, independent review, verification, and at most two fix cycles, then release; the run record; the pass, fail, or blocked verdict | Any step itself: it edits no source, reviews nothing, and runs no product check. Design approval |
| Source owners (`implementation`, `refactoring`, `migration`, `dependency-upgrade`) | One kind of source change each: new or changed behavior, fixes, and merge or rebase conflict resolution; behavior-preserving restructure, phased transition of something deployed, third-party version change | Review their own work, release |
| Proof (`tdd`, `verification`, `code-review`) | Behavior tests at agreed seams; the verification matrix and its results; the standards, specification, and defect report on a diff | Source fixes for what they find |
| Release (`release`) | Commit, pull request, version, package, publish, deploy, rollout, rollback | Any action without authorization that names it; source fixes |
| Design specialists (`codebase-design`, `ui-design`, `observability`) | Module interfaces and seams; interface direction, rules, and critique; the operational signal plan | Source changes |
| Analysis specialists (`diagnosing-bugs`, `security-audit`, `tech-debt`, `licensing`) | A proven cause; security guidance or audit records; a ranked debt register or deprecation plan; a licence and notice inventory | Fixes for what they report |
| Operations and documents (`incident-response`, `documentation`) | The incident record, proposed mitigations, and postmortem; documents for people who install, use, call, or operate the software | Unauthorized changes to a live system; changes to the behavior documented |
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
| 4 | [`ui-design`](../skills/ui-design/SKILL.md) | Auto | Design sources and checkable obligations per surface; in Step 7, critique checks and findings |
| 4 | [`observability`](../skills/observability/SKILL.md) | Auto | Signal plan: indicators, objectives, signals, alerts, ranked gaps |
| 4 | [`egm-draft`](../skills/egm-draft/SKILL.md) | Auto | Feature specification plus detailed implementation plan, status draft |
| 5 | [`egm-review`](../skills/egm-review/SKILL.md) | Auto | Review branch: per-stage reports and `consolidated_review_report.md`. Resolve branch: finding dispositions and authorized document repairs. Loop branch: review rounds until two consecutive clean rounds or the five-round cap |
| 7 | [`codinary`](../skills/codinary/SKILL.md) | Auto | The delivery run: `brief.md`, `ledger.md`, reviews, evidence, `summary.md`, and a verdict of Done, Done with notes, Blocked, or Needs human |
| 7 | [`diagnosing-bugs`](../skills/diagnosing-bugs/SKILL.md) | Auto | Reproducing loop, minimised reproduction, proven cause |
| 7 | [`implementation`](../skills/implementation/SKILL.md) | Auto | A vertical slice with its tests, fixes for review findings, or a resolved merge or rebase conflict |
| 7 | [`tdd`](../skills/tdd/SKILL.md) | Auto | Behavior tests at agreed seams, written red before green |
| 7 | [`refactoring`](../skills/refactoring/SKILL.md) | Auto | Restructured code, characterization tests, and a contract comparison |
| 7 | [`migration`](../skills/migration/SKILL.md) | Auto | Phased runbook: expand, migrate, contract, with rehearsal evidence and rollback per phase |
| 7 | [`dependency-upgrade`](../skills/dependency-upgrade/SKILL.md) | Auto | Upgraded lockfile, adapted call sites, versions before and after |
| 7 | [`verification`](../skills/verification/SKILL.md) | Auto | Verification matrix, then one status per check with evidence |
| 8 | [`security-audit`](../skills/security-audit/SKILL.md) | Auto (guidance); full audit on explicit request | Guidance, or `findings.json`, coverage ledger, and reports |
| 8 | [`licensing`](../skills/licensing/SKILL.md) | Auto | Licence inventory, conflicts, unknowns, missing notices |
| 9 | [`code-review`](../skills/code-review/SKILL.md) | Auto | Standards, Spec, and Defects reports for a diff |
| 10 | [`release`](../skills/release/SKILL.md) | Auto | The released identity and the checks still owed |
| 11 | [`documentation`](../skills/documentation/SKILL.md) | Auto | Grounded documents and the claims left unverified |
| 11 | [`egm-drift-report`](../skills/egm-drift-report/SKILL.md) | Auto | `drift_report.md` |
| 11 | [`tech-debt`](../skills/tech-debt/SKILL.md) | Auto | Ranked debt register, or a deprecation plan |
| 11 | [`incident-response`](../skills/incident-response/SKILL.md) | Auto | Incident record, proposed mitigations, postmortem |
| Any | [`caveman`](../skills/caveman/SKILL.md) | Explicit | Terse conversation; artifacts stay complete |

## Choose a route

The `agentic` skill applies this choice for you: describe the outcome and it invokes the owning skill, stopping at each approval and release gate. Its [route table](../skills/agentic/ROUTES.md) is the authoritative copy; the table below summarizes it for readers.

Judge by uncertainty, number and type of affected interfaces, security and privacy exposure, data integrity, reversibility, and operational risk. Line count is not a criterion.

| Situation | Route | Steps |
| --- | --- | --- |
| Small, localized, understood, reversible change | Direct delivery | 7, then 9 if you want a separate source review |
| Bug or performance regression to fix | Diagnose, then deliver | 7 (the loop has `diagnosing-bugs` prove the cause before anything is built) |
| Bug whose cause is wanted, with no fix | Diagnosis only | `diagnosing-bugs` alone |
| One delivery step by itself, with no loop | The step's owner | `implementation`, `tdd`, `refactoring`, `migration`, `dependency-upgrade`, or `verification` from Step 7 |
| A merge, rebase, or cherry-pick stopped on a conflict | Resolve, then the release gate | `implementation`, then 10 for the concluding commit |
| Production outage | Restore, then diagnose, then deliver | `incident-response`, `diagnosing-bugs`, then 7 for the permanent fix |
| Requirements unclear, architecture understood | Requirements, then delivery | 3, 7 |
| Uncertain architecture, authorization or privacy, data integrity, major API or migration, distributed or operational risk | Full path | 3 through 10 |
| New repository or first adoption | Foundations, then one of the routes above | 1, 2 |
| Effort too large or uncertain for one session | Chart the decisions first, then one of the routes above | 3 with `charting` |
| Design only | Stop at the design artifacts | 3, 4, 5 |
| Review only | Stop at the report | 5 for a design, 9 for source, `verification` for proof of behavior |
| Shipping delivered work | Release, then document | 7, 10, then `documentation` in 11 |
| Paying down debt | Rank, then deliver per item | `tech-debt` in 11, then 7 per chosen item |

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

Use `ui-design` when the open question is how an interface should look or behave, or when a mockup needs critique. It selects design sources per surface, the project's own design system first, and turns each obligation that matters into a criterion or check. Use `observability` when the open question is what the running system must emit to be operated; it returns a signal plan that becomes criteria for Step 7. Neither changes source.

Ask `security-audit` focused questions during this step, for example about a trust boundary or token lifetime. That is guidance mode: no audit files and no six-phase run.

Gate: a draft with stable requirement and acceptance IDs and a list of open decisions. Text that says "Approved" inside a draft grants nothing.

### Step 5: Review the design independently

Run `egm-review` on the draft. The default interactive preset runs five stages in fresh contexts and pauses after each. The stages keep their EGM numbers, 5 to 9; these are stage numbers, unrelated to the step numbers of this guide.

| Stage | Tests |
| --- | --- |
| 5 Initial Zoom Out | Problem framing, scope, alternatives |
| 6 Comprehension | Whether a fresh reader can paraphrase the document |
| 7 Design Critique | Architecture, structure, language |
| 8 Intermediate Zoom Out | Problem framing again, after the critique |
| 9 Implementation Readiness | Interfaces, codebase facts, migration, verification plan |

Presets: `interactive` and `uninterrupted` run stages 5 to 9, `feature_spec` runs 5 to 8, `implementation` runs 9, and a single stage number runs that stage.

`egm-review` has two further branches. Ask it to resolve when a report has findings without dispositions: it gives every finding a traceable disposition and applies document edits you authorize. Ask it to loop when you want named reviewers to iterate against the document until two consecutive rounds are clean; it stops at five rounds and leaves open findings open. The former skill names `egm-resolve` and `egm-review-loop` remain registry aliases of `egm-review`, so the installer resolves them to it.

Gate: every blocker and major finding has a disposition of fixed or accepted risk with a reason and a named authority. A contested blocker or major finding still blocks until a fresh review resolves it or a human accepts the risk. A reviewer that did not run is `not_run` and blocks its stage. Editing the document after a stage makes that stage's report stale.

### Step 6: Approve and hand off

A clean review means reviewed. Approval is a separate act by a human.

For approved-design delivery, the handoff is a versioned payload with a detached human receipt and a trust file that you supply from outside the repository. Read the [handoff contract](integration/handoff-contract.md) and [security model](integration/security-model.md) before the first use, and create the payload, receipt, and trust file as that contract describes; none of the earlier steps writes them for you.

```text
npx -y github:igmrrf/agentic handoff validate --root <repo> --artifact <relative-handoff.json>
npx -y github:igmrrf/agentic handoff transition --root <repo> --artifact <relative-handoff.json> --to in_review
npx -y github:igmrrf/agentic handoff intake --mode handoff --root <repo> --artifact <relative-handoff.json> --receipt <receipt.json> --trust <external-trust.json>
```

In a clone of this repository, `node bin/agentic.js handoff ...` runs the same commands. The lifecycle runs draft, in_review, reviewed, approved, in_implementation. `transition` prints a new artifact; save it to a new file and validate again. Changing any signed byte invalidates the approval.

Gate: `intake` exits 0. A failed intake blocks the request; it is never retried as a direct task. Routes without a formal design skip this step and give Codinary the requirements brief directly.

### Step 7: Deliver

Give `codinary` the task and the criteria. It is the delivery loop: it sequences the skills that own each step, keeps the run record, counts fix cycles, and decides the verdict from evidence. It performs no step itself.

1. Open the run: captures the baseline and writes the acceptance criteria into `brief.md`. In handoff mode it keeps the signed criterion IDs instead of renumbering them. It names the owner for the kind of change, sends a defect without a proven cause to `diagnosing-bugs`, invokes `ui-design` to select design sources per surface (web, iOS, Android, desktop) for a change a person sees or operates, and invokes `verification` to plan the matrix before any build.
2. Build: a fresh implementer invokes the owner named in the brief and runs the pre-release matrix. The owner is `implementation` for new or changed behavior, `refactoring` for a restructure that keeps behavior, `migration` for a schema, data, API, or configuration transition, and `dependency-upgrade` for a dependency change.
3. Review: a fresh reviewer that did not write the change invokes `code-review` on the diff and `verification` to run the required checks against current source, launching the product on each affected surface. For interface work it adds the `ui-design` critique, and for a change that crosses a trust boundary it adds focused `security-audit` guidance. The reviewer cannot edit source.
4. Fix: at most two fix cycles for the whole run. A fresh fixer uses the fix branch of `implementation`, and a fresh reviewer verifies the result.
5. Release, when authorized: the loop invokes `release`, then a fresh reviewer invokes `verification` for the post-release checks against the deployed revision.
6. Clean up and report with a status of Done, Done with notes, Blocked, or Needs human.

An owner skill that is not installed blocks its step and is reported by name.

Each owner can also be used on its own outside a Codinary run, when you want that step and no loop: no independent review, no fix budget, and no delivery record. `implementation` builds each slice with `tdd`: one failing test at an agreed seam, then the minimum code to pass it, one slice at a time. `diagnosing-bugs` builds a fast, deterministic command that fails on the exact symptom before forming any hypothesis, minimises it, ranks falsifiable hypotheses, and stops at a proven cause; the fix and its regression test are written under `implementation`, starting from that reproduction. `refactoring` holds behavior fixed with characterization tests that pass before the first edit and after every step. `migration` plans expand, migrate, and contract phases and rehearses each on disposable data. `dependency-upgrade` reads the changelog between versions and lets the package manager write the lockfile. `verification` plans the matrix or runs it and records pass, fail, blocked, waived, or not applicable.

Options: `codinary lazy [lite|full|ultra]` applies minimal-code discipline without cutting security, accessibility, or required QA; `codinary sapa` routes low-reasoning work to cheaper models.

Gate: no blocking defect, and every required check and criterion passed or carries an explicit user-authorized waiver. A missing tool, device, or result is blocked, never passed.

### Step 8: Verify security

The production-readiness checks that `verification` plans into the matrix already require authentication, server-side authorization, input handling, and secret-exposure checks for an affected change, on top of the [security baseline](../CODING.md#18-security-baseline). See [READINESS.md](../skills/verification/READINESS.md).

Request a full audit explicitly when the change touches authentication, tenant isolation, payment or personal data, or before a first production release:

```text
Use security-audit to run a full audit of this repository, standard profile.
```

The full audit runs six phases: reconnaissance, coverage-led hunting, candidate validation, structured output, independent record verification, and report. By default it writes outside the repository under `~/security-audit-skill/<repo-name>/run-<N>`. Profiles are `quick`, `standard`, and `deep`; a scoped or `quick` run reports itself as partial coverage.

The audit never edits source. Findings recommend fixes and do not authorize them. Remediation that you separately authorize goes through Codinary in Step 7, and audit iterations never reset its fix budget. Target code runs only inside an OS-enforced sandbox, and a missing sandbox control is reported as a blocker.

Use `licensing` when a dependency or copied code is added, or before the first distribution. It inventories the licences of direct and transitive dependencies and vendored code against how the project is distributed and lists missing notices. It reports conflicts and unknowns; a person decides whether a conflict is acceptable, and replacing a dependency goes to `dependency-upgrade`.

Gate, for a full audit: its two validators (`validate-findings.cjs` and `validate-coverage-ledger.cjs`) pass and each confirmed finding is fixed through Codinary or accepted by a named human. Zero confirmed findings is not proof of complete coverage.

### Step 9: Review the source independently

Run `code-review` against a fixed point, with the specification:

```text
Use code-review to review the changes since main against docs/specs/password-reset.md.
```

Three fresh subagents report separately. Standards checks documented repository rules plus a baseline of code smells. Spec checks missing requirements, unrequested behavior, and wrong implementations. Defects reads the diff for correctness and performance defects that neither a standard nor the spec covers. Every finding names its location and a proposed fix. The findings are never merged into one ranking.

This is a report on a diff. It does not run the product; running the checks belongs to `verification`. Inside a Codinary run the reviewer invokes both. Use `code-review` by itself for work that did not go through Codinary, for a pull request from someone else, or as a final pass before merge.

Gate: no hard Standards violation, no missing or wrong Spec requirement, and no Defects finding, or each remaining one is accepted by a human.

### Step 10: Release and confirm

Release actions belong to `release`: commit, branch, pull request, version, changelog, package, sign, publish, deploy, roll out, and roll back. The Codinary run from Step 7 invokes it after the pre-release checks pass, or you can name it directly for work that is already verified. Each action needs authorization that names it; commits, publishing, deployment, and production changes are each authorized separately. `release` releases only the revision whose pre-release checks passed, then hands the released revision to `verification` for the post-release checks. A failed release is not done because local QA passed.

Gate: the post-release review passed against the deployed revision, and rollout and recovery results are recorded.

### Step 11: Keep documents and code in agreement

- Run `documentation` for what people who install, use, call, or operate the software must now know: README, how-to guides, references, runbooks, and upgrade notes. Every claim is read from source or produced by a command that was run.
- Run `egm-drift-report` after significant changes or on a schedule you choose. It separates stale documentation, implementation divergence, and uncertain claims. It reports only; design-document repairs go through the authorized Resolve branch of `egm-review`, source corrections through Codinary.
- Keep `CONTEXT.md` and ADRs current with `domain-modeling` as terms and decisions change.
- Run `tech-debt` to decide what to clean up first or how to retire a module, API, or flag. It returns a ranked register or a deprecation plan and changes no source; each chosen item is a new Step 7 task for the owner it names.
- When a live system is failing for users, start with `incident-response`. It keeps the incident record and proposes mitigations, and a person authorizes every change to the live system. Once service is restored it hands the evidence to `diagnosing-bugs` for the cause.
- Treat a production defect as a new Step 7 task; the loop has `diagnosing-bugs` prove the cause before a fix is built.

### Any time: change the voice

`caveman` makes conversation terse until you say `normal mode`. Code, commands, errors, warnings, questions to you, persisted documents, and all review and audit evidence stay complete.

## What each quality goal rests on

| Goal | Supplied by | Evidence to look for |
| --- | --- | --- |
| Production grade | `setup`, `codinary`, `implementation`, `tdd`, `diagnosing-bugs`, `verification`, `code-review`, `release`, `observability` | CI gates, verification matrix, independent review JSON, regression tests, post-release review, signal plan |
| Secured | `CODING.md` section 18, the security and privacy readiness row in `verification`, `security-audit`, `licensing`, the signed handoff | Denied-role and tenant-isolation checks, `findings.json` with verified records, coverage ledger, licence inventory |
| Intuitive | `grilling` criteria for user outcomes, `domain-modeling` vocabulary, `ui-design` sources and critique, and live product verification by `verification` | `design_sources` in the brief, critique checks and findings in the review, screenshots, keyboard and focus checks, empty, loading, and error states |
| Well backed | `egm-*` design records, ADRs, `egm-bootstrap`, `egm-drift-report`, `documentation`, Codinary's ledger | Design and review reports, ADRs, evidence manifest, drift report, grounded user documents, `summary.md` |

Interface design is owned by `ui-design`. Its design branch selects sources and rules before the interface is built, and its critique branch judges a mockup or the rendered product. Inside a Codinary run the loop invokes the design branch when it opens the run and the reviewer adds the critique. See its [SKILL.md](../skills/ui-design/SKILL.md), [RULES.md](../skills/ui-design/RULES.md), and [CRITIQUE.md](../skills/ui-design/CRITIQUE.md). Writing the interface code belongs to `implementation`. Usability goals still start as acceptance criteria in Step 3.

## Rules that hold at every step

1. A clean AI review is not human approval.
2. Findings never authorize fixes. Design findings, audit findings, review findings, debt items, and licence conflicts each return to a human or to Codinary.
3. Codinary's two fix cycles are a run-wide budget. No design loop, audit iteration, or release resets it.
4. Blocked is not passed. A missing reviewer, sandbox, device, or tool is reported as blocked or `not_run`.
5. Independent review needs a fresh subagent. Without one, the affected review is blocked instead of self-reviewed.
6. Owner skills return their result to the caller. They do not start delivery, and only `codinary` runs the loop.
7. Installed files make a skill discoverable. Runtime support on a given harness is separate; see the [compatibility matrix](integration/compatibility-matrix.md).

## Telling neighbouring skills apart

| If you are choosing between | Use the first when | Use the second when |
| --- | --- | --- |
| `grilling` and `egm-brainstorm` | The requirements themselves are unsettled | Requirements are settled and the approach is not |
| `egm-brainstorm` and `egm-draft` | The approach is still open and alternatives need comparing | The approach is chosen and it needs a reviewable specification |
| `code-review` and `egm-review` | The subject is a source diff | The subject is a design document |
| `code-review` and `egm-drift-report` | One change is checked against its specification | Whole documents are checked against the current implementation |
| `diagnosing-bugs` and `codinary` | The cause is wanted, with no fix yet | The fix should be delivered and verified |
| `grilling` and `charting` | The open decisions fit one conversation | The decisions span sessions and some cannot be stated yet |
| `charting` and `implementation` slicing | The work is deciding what to build | The decisions are settled and the work is ordering implementation slices |
| `codebase-design` and `egm-draft` | The question is one module's interface or seam | The question spans a feature or system and needs a reviewable specification |
| `domain-modeling` ADR and `egm-draft` | One durable decision must outlive the feature | The whole feature needs a specification and plan |
| `domain-modeling` and `egm-bootstrap` | You are defining what words mean | You are documenting what the code does |
| `egm-review` Review and Loop branches | You want the five fixed stages with a checkpoint after each | You want chosen reviewers to iterate until two clean rounds |
| `egm-review` Resolve and Loop branches | Findings already exist and need dispositions | Review and resolution should alternate |
| `code-review` and `codinary` | You want a standards, specification, and defects report on a diff | You want the whole loop: build, that report, executed checks on the running product, and bounded fixes |
| `codinary` and a single owner skill | You want delivery with independent review, a fix budget, and a run record | You want one step and no loop |
| `implementation` and `refactoring` | Behavior is added or altered | Structure changes and observable behavior stays identical |
| `refactoring` and `migration` | Only code inside this codebase changes shape | Something deployed readers or writers depend on changes shape: schema, stored data, public API, message format, configuration |
| `migration` and `dependency-upgrade` | The project's own schema, data, or API moves | A third-party dependency, runtime, or toolchain version moves |
| `implementation` and `migration` | You are writing the application code that uses the new shape | You are planning and rehearsing the phased transition to it |
| `verification` and `code-review` | You want checks planned or executed and the running product observed | You want a diff read for standards, specification, and defects |
| `verification` and `tdd` | You are choosing which checks a change needs, or proving existing work | You are writing behavior tests red before green |
| `tdd` and `implementation` | You want behavior tests at agreed seams | You want the complete slice: tests, code, wiring, and checks |
| `release` and `verification` | Verified work should leave the working tree | The work still has to be proven correct |
| `release` and `incident-response` | You are shipping or rolling back as a planned action | A live system is failing for users now |
| `documentation` and `egm-bootstrap` | The reader installs, uses, calls, or operates the software | The goal is architecture contracts recovered from source |
| `documentation` and `egm-drift-report` | You are writing or updating user and operator documents | You are checking whether design documents still match the implementation |
| `observability` and `incident-response` | You are deciding what the system must emit, before trouble | An outage is happening now, or a postmortem is wanted |
| `observability` and `implementation` | You want the signal plan | You want the instrumentation written, with that plan as its criteria |
| `tech-debt` and `code-review` | You want debt ranked across the codebase, or a deprecation plan | You want the smells in one diff |
| `tech-debt` and `refactoring` | You are deciding what to clean up first | You are carrying out one cleanup |
| `licensing` and `security-audit` | The question is whether a dependency or copied code may be used and what notices must ship | The question is vulnerabilities or a trust boundary |
| `licensing` and `dependency-upgrade` | You want the licence checked | You want the dependency changed |
| `diagnosing-bugs` and `implementation` | The cause is unknown | The cause is proven and the fix with its regression test is wanted |
| `diagnosing-bugs` and `incident-response` | The defect is outside production, or service is already restored and the root cause is wanted | A live system is failing and service must be restored first |
| `ui-design` and `codebase-design` | The question is what a person sees or operates | The question is a module's interface or seam in code |
| `ui-design` and `implementation` | You want design sources, rules, or a critique | You want the interface code written |
| `security-audit` guidance and full audit | You have a focused security question inside other work | You need coverage records and verified findings for a codebase |
| `security-audit` and `code-review` | The question is whether a trust boundary can be violated | The question is conformance to standards and specification, or a correctness or performance defect in the diff |

To propose a skill that this guide does not cover, follow [adding a skill](adding-skills.md).
