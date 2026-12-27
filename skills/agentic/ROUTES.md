# Routes

This table is the single place where a request is matched to its owning skill. Each skill still decides how to do its own work.

## Route table

Rows are in precedence order. Take the first row that fits.

| The request or state shows | Invoke | It returns |
| --- | --- | --- |
| The user named a skill | That skill | Its own result |
| A live system is failing for users now, or a postmortem is wanted | `incident-response` | An incident record, proposed mitigations, a postmortem |
| An existing map with open tickets, or an effort whose open decisions will not fit one session | `charting` | A map with one more ticket resolved, and the remaining frontier |
| A term is ambiguous, or a hard-to-reverse decision needs recording | `domain-modeling` | `CONTEXT.md` entries or an ADR |
| Requirements are unsettled and fit one conversation | `grilling` | A requirements brief with acceptance criteria |
| Requirements are settled and the approach is not | `egm-brainstorm` | `concepts_brief.md` |
| The open question is one module's interface or seam | `codebase-design` | Interface and seam decisions |
| The open question is how an interface should look or behave, or a mockup or screen needs critique | `ui-design` | Design sources and obligations, or critique findings |
| The open question is what a running system must emit to be operated | `observability` | A signal plan: indicators, objectives, signals, alerts |
| The approach is chosen and the work carries design risk: uncertain architecture, authorization or privacy, data integrity, a major interface or migration, distributed or operational risk | `egm-draft` | A draft specification and implementation plan |
| A design document needs independent review, dispositions for its findings, or repeated rounds | `egm-review` | Review reports, dispositions, authorized document repairs |
| A reviewed design, with no human approval yet | Stop at the design approval gate | Nothing |
| An approved design with a handoff artifact, or a source change with settled scope to deliver | `codinary` | Verified delivery, or an explicit blocker |
| A defect whose cause is wanted, with no fix requested | `diagnosing-bugs` | A reproducing loop and a proven cause |
| One step of delivery is wanted by itself, with no loop | The step's owner, from the delivery steps table | That step's result |
| A merge, rebase, or cherry-pick has stopped on a conflict | `implementation`, then stop at the release gate for the concluding commit | Resolved source with its check results |
| A source diff needs review | `code-review`; `codinary` instead when the user wants an independent verdict on the running product as well | A Standards report, a Spec report, and a Defects report |
| A security question, or an explicitly requested audit | `security-audit` | Guidance, or audit records and reports |
| Verified work is to be committed, published, or deployed | Stop at the release gate, then `release` | The released identity and the checks still owed |
| An existing codebase needs its architecture documented | `egm-bootstrap` | Component contracts and an evidence manifest |
| Design documents may no longer match the implementation | `egm-drift-report` | `drift_report.md` |
| Documents for people who install, use, call, or operate the software | `documentation` | Grounded documents and the claims left unverified |
| What to clean up first, or how to retire something | `tech-debt` | A ranked register, or a deprecation plan |
| Whether a dependency or copied code may be used, or what notices must ship | `licensing` | A licence inventory, conflicts, and missing notices |
| The repository has no agent rules or standards | Stop at the setup gate | Nothing |

A defect the user wants fixed is a source change with settled scope. It goes to `codinary`, which has it diagnosed before anything is built.

`caveman` is never routed. It is a voice the user turns on.

## Delivery steps

`codinary` runs these owners inside its loop. Route to one directly only when the user wants that step and no loop: no independent review, no fix budget, no delivery record.

| The step wanted | Invoke | It returns |
| --- | --- | --- |
| Code for a settled change in behavior, or fixes for review findings | `implementation` | A vertical slice with its tests |
| Behavior tests at agreed seams | `tdd` | Failing-then-passing behavior tests |
| A restructure that keeps behavior identical | `refactoring` | Restructured code and its characterization tests |
| A schema, data, API, or configuration transition | `migration` | A phased, rehearsed runbook |
| A dependency, runtime, or toolchain version change | `dependency-upgrade` | The upgraded lockfile and adapted call sites |
| The checks a change needs, or proof that work meets its criteria | `verification` | A verification matrix, or results with evidence |

## Reading the state

| Artifact | Where to look | Meaning |
| --- | --- | --- |
| Incident record | The path or tracker the user names | An open incident outranks every other route |
| Decision map | `docs/charting/<effort>/map.md`, or the tracker the user named | Open tickets mean the effort is still being planned |
| Domain vocabulary and decisions | `CONTEXT.md`, `docs/adr/` | Terms and durable decisions already settled |
| Requirements brief | Supplied by the user or returned by `grilling` | Requirements settled when it lists no unresolved decision |
| Concepts brief | `concepts_brief.md` | Approach compared; the choice may still be open |
| Design draft and review reports | Paths the user gives, or the repository's design directory | Status and open findings decide between review, resolve, and the approval gate |
| Handoff artifact and receipt | Paths the user gives | Approved design ready for `codinary` intake |
| Delivery run | The run directory `codinary` reports | A run in progress resumes in `codinary` |
| Verification results | The run directory, or the path `verification` returned | A passing `pre_release` phase on the current revision is what `release` needs |

When an artifact is missing, the step that produces it has not happened. Do not infer it from conversation alone.

## Common sequences

These are the usual orders. Each arrow is a separate routing decision made after the previous skill returns.

| Situation | Sequence |
| --- | --- |
| Small, understood, reversible change | `codinary` |
| Unclear requirements, understood architecture | `grilling`, then `codinary` |
| High design risk | `grilling`, `egm-brainstorm`, `egm-draft`, `egm-review`, design approval gate, `codinary` |
| Effort too large for one session | `charting` across sessions, then one of the sequences above |
| Design only | Stop after the design artifacts |
| Review only | `code-review` for a diff, `verification` for proof of behavior, `codinary` when one independent verdict over both is wanted, `egm-review` for a design; findings authorize no fix |
| Shipping delivered work | `codinary`, release gate, `release`, then `documentation` for what users must now know |
| Production outage | `incident-response`, then `diagnosing-bugs` for the cause, then `codinary` for the permanent fix |
| Paying down debt | `tech-debt`, then `codinary` per chosen item |
