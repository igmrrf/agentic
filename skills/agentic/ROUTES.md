# Routes

This table is the single place where a request is matched to its owning skill. Each skill still decides how to do its own work.

## Route table

Rows are in precedence order. Take the first row that fits.

| The request or state shows | Invoke | It returns |
| --- | --- | --- |
| The user named a skill | That skill | Its own result |
| An existing map with open tickets, or an effort whose open decisions will not fit one session | `charting` | A map with one more ticket resolved, and the remaining frontier |
| A term is ambiguous, or a hard-to-reverse decision needs recording | `domain-modeling` | `CONTEXT.md` entries or an ADR |
| Requirements are unsettled and fit one conversation | `grilling` | A requirements brief with acceptance criteria |
| Requirements are settled and the approach is not | `egm-brainstorm` | `concepts_brief.md` |
| The open question is one module's interface or seam | `codebase-design` | Interface and seam decisions |
| The approach is chosen and the work carries design risk: uncertain architecture, authorization or privacy, data integrity, a major interface or migration, distributed or operational risk | `egm-draft` | A draft specification and implementation plan |
| A design document needs independent review | `egm-review`, or `egm-review-loop` when rounds should repeat until clean | Review reports |
| A design review has findings without dispositions | `egm-resolve` | Dispositions and authorized document repairs |
| A reviewed design, with no human approval yet | Stop at the design approval gate | Nothing |
| An approved design with a handoff artifact, or a source change with settled scope | `codinary` | Verified delivery, or an explicit blocker |
| A defect whose cause is wanted, with no fix requested | `diagnosing-bugs` | A reproducing loop and a proven cause |
| Behavior tests are wanted at agreed seams, outside a delivery run | `tdd` | Failing-then-passing behavior tests |
| A source diff needs review | `code-review` | A Standards report and a Spec report |
| A security question, or an explicitly requested audit | `security-audit` | Guidance, or audit records and reports |
| An existing codebase needs its architecture documented | `egm-bootstrap` | Component contracts and an evidence manifest |
| Design documents may no longer match the implementation | `egm-drift-report` | `drift_report.md` |
| The repository has no agent rules or standards | Stop at the setup gate | Nothing |

A defect the user wants fixed is a source change with settled scope. It goes to `codinary`, which reproduces it before choosing a fix.

`caveman` is never routed. It is a voice the user turns on.

## Reading the state

| Artifact | Where to look | Meaning |
| --- | --- | --- |
| Decision map | `docs/charting/<effort>/map.md`, or the tracker the user named | Open tickets mean the effort is still being planned |
| Domain vocabulary and decisions | `CONTEXT.md`, `docs/adr/` | Terms and durable decisions already settled |
| Requirements brief | Supplied by the user or returned by `grilling` | Requirements settled when it lists no unresolved decision |
| Concepts brief | `concepts_brief.md` | Approach compared; the choice may still be open |
| Design draft and review reports | Paths the user gives, or the repository's design directory | Status and open findings decide between review, resolve, and the approval gate |
| Handoff artifact and receipt | Paths the user gives | Approved design ready for `codinary` intake |
| Delivery run | The run directory `codinary` reports | A run in progress resumes in `codinary` |

When an artifact is missing, the step that produces it has not happened. Do not infer it from conversation alone.

## Common sequences

These are the usual orders. Each arrow is a separate routing decision made after the previous skill returns.

| Situation | Sequence |
| --- | --- |
| Small, understood, reversible change | `codinary` |
| Unclear requirements, understood architecture | `grilling`, then `codinary` |
| High design risk | `grilling`, `egm-brainstorm`, `egm-draft`, `egm-review`, `egm-resolve`, design approval gate, `codinary` |
| Effort too large for one session | `charting` across sessions, then one of the sequences above |
| Design only | Stop after the design artifacts |
| Review only | `code-review` for source, `egm-review` for a design; findings authorize no fix |
