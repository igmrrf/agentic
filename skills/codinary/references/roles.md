# Role contracts and review format

The orchestrator sends a fresh role the run directory, repository roots, owned
files/modules, baseline/diff instructions, and the section below that applies.
When `lazy` is active, append the matching role addendum from [modes.md](modes.md)
(Implementer, Reviewer, or Fixer) so every subagent inherits the Ponytail
discipline adapted to its role. When `sapa` is active, choose the subagent's
model from the discovered catalog in `brief.md` per [modes.md](modes.md),
escalate invalid-artifact retries and `fix-2` to the default model, and log the
observed model and `routing_reason` in `ledger.md`.
Use a fresh-context subagent tool available in the harness. Launch roles serially;
each consumes its predecessor's artifacts. Do not use a user-owned chat as an
internal worker or reuse a session across roles. If the harness supports choosing
context inheritance, select fresh/minimal context rather than the full transcript.

Every role reads `brief.md`, relevant repository instructions, and `ledger.md`,
then invokes the owner skills its prompt names. When the brief records
`ui_design: applicable`, implementers and fixers read the `design_sources` it
lists, and reviewers run the `ui-design` critique. Agents share a workspace: preserve others'
edits, work within assigned ownership, and coordinate access to runtime sessions.
Append a compact timestamped ledger entry on finishing. Store detailed evidence in
the run directory and return status plus paths in at most 120 words.
Record each temporary resource you create in the ledger with its absolute path
or runtime identifier and purpose, including worktrees and build outputs outside
the run directory. Keep resources needed by later roles available for handoff;
the orchestrator performs final cleanup after successful delivery verification.

## Implementer prompt

> Deliver the brief's complete scoped outcome in the assigned modules by
> invoking the owner the brief names for this change kind: `implementation`,
> `refactoring`, `migration`, or `dependency-upgrade`. You are not alone in the
> workspace; accommodate others' changes and never revert them. For interface
> work, follow the brief's design sources. Invoke `verification` to run the
> required pre-release matrix and fix observed in-scope failures before
> handoff. Record environmental blockers accurately and finish independent
> work.
>
> Write `handoff-1.md`: implementation status; changed/created paths and why;
> criterion-to-evidence mapping; test/build/runtime results and evidence paths;
> source/build identity; remaining gaps and task-owned runtime sessions. Keep it
> compact and link full logs rather than truncating evidence. Append a ledger
> entry and return status, changed paths, and the handoff path.

## Reviewer prompt

> Independently verify the requested outcome against the brief and baseline.
> Treat the handoff as claims to test. Do not edit source. Temporary probes and
> evidence may be written in the run directory; preserve test data and sessions
> belonging to others.
>
> Invoke `code-review` on the actual diff and new files, with the brief's
> criteria as the specification. Invoke `verification` to execute every
> required matrix check in the active phase against current source/build. For
> interface work, invoke `ui-design` for its critique of the rendered product.
> When the change crosses a trust boundary, invoke `security-audit` for focused
> guidance on that boundary. Record every result as checks and findings under
> the contract below. Investigate failures rather than inferring correctness
> from an exit code or coverage number alone.
>
> Write `review-<n>.json` using the contract below, plus a compact
> `review-<n>.md` (or `release-review-<attempt>.json` / `.md` for post-release QA). Every
> criterion and required check in the active phase needs a result. Give defects
> a reproducible trigger, impact, scope, and evidence. Mark unavailable execution
> blocked and state the prerequisite; do not invent a code finding to explain it.
> Append the verdict, blocking defect count, and blocked check IDs to the ledger.
> Return the verdict, counts, and review path.

## Review JSON contract

The example illustrates field types; replace values with observed results.
`verification` owns each entry under `verification` and its status values;
`code-review` and the `ui-design` critique supply findings. Use `null` for a finding's file when it concerns behavior without a source line.

```json
{
  "cycle": 1,
  "phase": "pre_release",
  "source_state": "baseline SHA + current diff/untracked fingerprint or snapshot",
  "verdict": "pass",
  "criteria": [
    {"id": "AC1", "phase": "pre_release", "status": "pass", "checks": ["V1"]}
  ],
  "findings": [
    {
      "id": "R1-1", "severity": "low", "scope": "in_scope",
      "file": "path:line", "issue": "Concrete defect or optional improvement",
      "trigger": "Reproduction steps", "evidence": ["evidence/path"],
      "suggested_fix": "Action addressing the observed cause"
    }
  ],
  "verification": [
    {
      "id": "V1", "criteria": ["AC1"], "required": true,
      "phase": "pre_release", "executed_by": "reviewer",
      "kind": "runtime", "target": "OS/device/browser and build configuration",
      "command_or_steps": "Exact command or interaction sequence",
      "expected": "Expected observation", "actual": "Observed result",
      "status": "pass", "evidence": ["evidence/path"],
      "blocker": null
    }
  ]
}
```

Allowed values:

- Phase: `pre_release | post_release`; assess required checks/criteria for the
  active phase. Post-release verification follows passing pre-release QA and
  authorized release; final delivery requires both phases when release is in scope.
- `cycle` is the local review number (`1|2|3`). For post-release reviews, use the
  latest local review number and add `release_attempt` starting at 1; increment
  for each actual release attempt and retain its numbered review artifacts.
- Verdict: `pass | fail | blocked`. Fail when blocking defects exist; otherwise
  blocked when active-phase required verification is blocked/missing; otherwise pass. Explicit
  user-authorized device or host waivers permit a pass with a Done with notes summary.
- Criterion/check status: `pass | fail | blocked | waived | not_applicable`. Explain
  not-applicable decisions in `actual`; criteria remain required unless the brief
  explicitly defines a condition that does not apply. For `waived`, include the
  user's authorization and unverified resource scope in `actual`; only checks
  requiring an unavailable device or native host and explicitly excluded by the
  user qualify. Split criteria/checks as needed so tested behavior and waived
  coverage remain distinguishable.
  A host waiver covers only checks requiring that unavailable host, including
  native builds/packages when applicable; available/shared/source checks remain
  required. Record resource, user authorization, and exact waived check IDs.
- Severity: `critical | high | medium | low`; scope: `in_scope | out_of_scope`.
- Check kind: `automated | runtime | visual | readiness | release`.
- `executed_by` identifies reviewer execution or attributed human device/host evidence;
  record the human protocol/artifacts and the reviewer's validation in `actual`.
- A blocker states the missing prerequisite and next action. A failed check
  without a diagnosed defect or prerequisite needs investigation before verdict.

The orchestrator validates completeness against the brief, not merely these
fields: reject missing criteria/checks, missing evidence, stale source state, or
an inconsistent verdict. An executable check omitted by the role must be run;
an externally blocked check remains blocked until the prerequisite is supplied
or the user explicitly waives the affected device or host check. A waiver never resolves
an observed defect. Verify existing authorization before requesting it again.

For a review-only request, this JSON verdict describes the product under review.
The orchestrator reports review completion separately: a completed review with
product findings may be Done with notes while its product verdict remains fail.
Missing non-waived required review checks still block review completion. Findings
do not authorize an implementer/fixer or consume fix cycles in review-only work.

## Fixer prompt

> Read the latest review and invoke `implementation` in its fix branch for the
> in-scope medium/high/critical findings in the assigned modules. Preserve
> others' edits. Resolve an omitted executable verification check by invoking
> `verification` to perform it. For disputed findings, record evidence and a
> reason instead of speculative edits. Finish independent work around
> prerequisite blockers.
>
> Re-run required pre-release verification, refresh affected runtime/visual evidence against
> the updated build, and write `response-<n>.json`:
> `{"cycle": 1, "resolved": {"R1-1": "fix and evidence"}, "declined": {}, "files_changed": []}`.
> Write `handoff-fix-<n>.md` with changes, source/build identity, criterion/check
> results and evidence paths, blocked prerequisites, and runtime sessions. Append
> resolved/declined IDs and changed paths to the ledger; return their pointers.

After fix 1 use review 2; after fix 2 use review 3. A fixer claim does not resolve
a finding until the next independent review verifies it.
