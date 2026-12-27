---
name: verification
description: "Plan and run the checks that prove a change works: behavior tests, static gates, the running product on every affected surface, and production readiness. Use when the user names verification, asks how a change should be tested, or asks for proof that existing work meets its acceptance criteria. Reading a diff for standards belongs to code-review; writing the tests belongs to tdd."
---

# Verification

Verification turns acceptance criteria into a **matrix** of checks, then runs the matrix and records what was observed. It has two branches, **plan** and **run**. It changes no source and weakens no check; it writes only the matrix, evidence, and results.

A check proves something only when it is tied to the source state it ran against. Evidence from an earlier state is a pointer to where to look, never a result. A result recorded against a source state with the identical fingerprint, on the same target and configuration, is that state's result and may be cited with its original evidence; an independent run still executes the checks itself.

## Plan

1. **Collect the criteria.** Take them from the caller's brief, the specification, or the request. Each needs a stable ID. A criterion that cannot be observed is returned to the caller as unsettled.
2. **Discover the real commands.** Read manifests, CI configuration, runbooks, and tool help for the build, format, lint, type, test, security, and packaging gates. Record baseline failures with logs. A gate with no discoverable command is marked unavailable, never invented.
3. **Choose the checks.** Read [READINESS.md](READINESS.md) and map every changed behavior and criterion to an observable assertion and every relevant readiness risk to a check.
4. **Cover every affected surface.** Read the matching sections of [PLATFORMS.md](PLATFORMS.md): web, mobile, desktop, service, CLI or library, infrastructure. A full-stack change covers its clients and its services.
5. **Write the matrix.** One row per check: stable ID (`V1`, ...), linked criteria, automated check, runtime or visual check, target and configuration, expected observation, evidence location, phase (`pre_release` or `post_release`), and whether it is required. Add startup commands, test accounts and data, ports, devices, teardown, and prerequisites. Give each not-applicable decision its reason.

6. **Pair every comparison.** A check that claims a change is faster, smaller, cheaper, or otherwise better records two arms: baseline and candidate, on identical inputs, the same environment, and the same measure, with enough repetitions to see the variance. One arm alone, or arms measured differently, proves nothing.

Asked how a whole repository should be tested, with no single change in play, plan the same way: the criteria are the product's critical journeys and public contracts, and the matrix says which level of test covers each and what is left uncovered. Where rendered appearance is itself a contract, add screenshot comparison against an approved baseline; a changed baseline is inspected before it is accepted.

Planning is done when every criterion maps to at least one required check, and every required check names a command or steps and an expected observation. Require the checks the change or repository policy justifies; an unrelated audit is out of scope.

## Run

1. **Fix the source state.** Record the revision plus the diff and untracked-content fingerprint, and identify the process or build that serves it.
2. **Execute every required check in the active phase** exactly as the matrix states: gates, behavior tests, and the product launched and operated on each surface in [PLATFORMS.md](PLATFORMS.md). Inspect what was captured; a screenshot that exists proves nothing until it is read.
3. **Record each result** with the fields and evidence rules in [READINESS.md](READINESS.md): exact command or steps, target and build, expected and actual observation, artifact paths, and one status.

   | Status | Meaning |
   | --- | --- |
   | `pass` | Observed, on this source state, as expected |
   | `fail` | Observed, and wrong; investigate until it is a defect or a prerequisite |
   | `blocked` | Could not be executed; names the missing prerequisite and the smallest next step |
   | `waived` | The user explicitly said to proceed without an unavailable device or native host; records the instruction and the unverified scope |
   | `not_applicable` | Does not apply, with the reason |

4. **Return** the results, the evidence paths, the blocked check IDs with their prerequisites, and the source state. The caller decides the verdict.

Running is done when every required check in the active phase carries one status backed by evidence from the current source state.

## Independence

A run that serves as a review happens in a context that did not write the change. When fresh delegation is unavailable, say that the run is not independent; the results still stand as the author's own checks.

## Failure

- Inability to execute is `blocked`. It is never recorded as `not_applicable`, a pass, or a product failure.
- Only the waiver in the table exists. Missing tests, criteria, ordinary checks, and observed defects cannot be waived.
- A device or host only the user can operate follows the human evidence protocol in [READINESS.md](READINESS.md).
- A failure found here is reported. Fixing it belongs to `implementation`.
