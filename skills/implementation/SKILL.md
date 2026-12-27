---
name: implementation
description: "Write the source for one settled change that adds or alters behavior, or fix review findings, as a complete vertical slice with its tests. Use when the user names implementation, when acceptance criteria are settled and code is wanted without a delivery loop, or when a merge, rebase, or cherry-pick has stopped on a conflict. A restructure that keeps behavior belongs to refactoring, a data or contract transition to migration, a dependency change to dependency-upgrade, an unknown cause to diagnosing-bugs."
---

# Implementation

Implementation writes source. It takes settled criteria and returns a **vertical slice**: the smallest complete path through the real entry point, the core behavior, and the persistence or integration boundary, with the tests that prove it. It reviews nothing and releases nothing; its claims are tested by someone else.

## Build

1. **Read before writing.** Read the criteria, the repository's instructions and coding standards, and `CONTEXT.md` and ADRs in the area. Trace the entry point through the changed behavior to its callers, persistence, and external boundaries. Reuse the modules and conventions already there.
2. **Slice.** One slice is the default. When the change needs several, read [SLICING.md](SLICING.md) and order them by dependency and risk.
3. **Fix the scope.** Build what the criteria require and nothing they do not. Write down what was considered and left out, each with the condition that would bring it back. A defect fix changes the defect only: no cleanup, renaming, or new abstraction beside it. A new dependency, service, or configuration surface is added only with its tradeoff stated: what it replaces, what it costs to keep, and why existing code does not serve.
4. **Build each slice red to green.** Call the Skill tool with "tdd" and follow its loop: one failing behavior test at an agreed seam, then only the code that passes it. For a defect, the first red test is the reproduction supplied by `diagnosing-bugs`.
5. **Finish the slice.** A slice is complete when it is reachable from the real entry point and carries its wiring, error handling, configuration, and the documentation its callers need. Update every caller, fixture, and export the change touches.
6. **Run the checks.** Run the pre-release checks the caller's matrix names, or the repository's own format, lint, type, test, and build gates when no matrix was supplied. Fix what they expose inside scope. Record an environmental blocker as a blocker.
7. **Hand off.** Report changed and created paths with the reason for each, each criterion mapped to its evidence, the source and build identity, what was left out and why, and the remaining gaps.

Building is done when every criterion has passing evidence from the final source state, or a named blocker.

## Fix

The fix branch takes a review and changes only what it found.

1. Fix the in-scope findings of medium severity and above. Fix each root cause once, in the shared code where it lives.
2. Add or strengthen the regression check that proves each fix. Tests and criteria are never weakened to obtain a pass.
3. For a finding you dispute, record the evidence and the reason. Make no speculative edit.
4. Re-run the affected checks and report resolved and declined finding IDs, changed paths, and the new source identity. A fix is a claim until an independent review confirms it.

## Conflicts

A merge, rebase, or cherry-pick that stops on a conflict is resolved by reading [CONFLICTS.md](CONFLICTS.md). The resolution is source and is proven like any other; the concluding commit belongs to `release`.

## Boundary

- Preserve edits made by others in the same workspace. Work inside the modules assigned.
- A requirement, constraint, or architecture that turns out different from the brief stops the dependent work and goes back to the caller.
- Commits, pushes, publishing, and deployment belong to `release`.
