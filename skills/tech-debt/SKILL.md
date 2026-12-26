---
name: tech-debt
description: "Inventory and rank the technical debt in a codebase, or plan the deprecation of something it still carries. Use when the user names tech-debt, asks what to clean up first, where the codebase slows the team down, or how to retire a module, API, or flag. Carrying out a cleanup belongs to refactoring, migration, or dependency-upgrade; smells in one diff belong to code-review."
---

# Tech Debt

Debt is worth paying only where its **interest** is being charged: in code people change often, break often, or wait on. This skill returns a ranked **register** built from evidence. It changes no source.

## Register

1. **Set the scope.** The whole repository, or the area the user named, and what the team is trying to do next. Debt is ranked against that goal.
2. **Gather evidence.** Each item needs at least one observation from the repository, not an impression.

   | Evidence | Where to look |
   | --- | --- |
   | Hotspots | Files with high change frequency in version history and high size or complexity |
   | Defect clusters | Files and modules that fix commits keep returning to |
   | Coupling | Files that change together across module boundaries |
   | Dead weight | Unused exports, unreachable code, stale feature flags, skipped or quarantined tests |
   | Staleness | Dependencies behind supported versions, deprecated API use, end-of-life runtimes |
   | Friction | Slow or flaky builds and tests, manual release steps, `TODO` and `FIXME` markers with their age |
   | Gaps | Critical paths with no behavior test, components with no owner or documentation |

3. **Write each item:** what it is, the evidence with paths, the interest it charges today, the cost of leaving it another year, the size of the fix, and the risk of fixing it.
4. **Rank** by interest against fix size, weighted toward the stated goal. Debt in code nobody touches goes to the bottom whatever its size.
5. **Recommend** the next three items, each with the skill that owns the fix and the first step. Everything else stays in the register.

The register is done when every item carries evidence and an owner skill, and the top three follow from the ranking.

## Deprecation

For retiring a module, API, flag, or version:

1. Find every user of it, inside the repository and outside.
2. Name the replacement and write the path from old to new for each kind of user.
3. Set the stages: announce with a date, warn at the point of use, stop new use, remove. Each stage has a check that shows it is complete.
4. Return the plan. The removal itself is a `migration` when deployed consumers depend on it, a `refactoring` when only this codebase does.

## Boundary

- The register is advice. The user decides what is paid and when.
- An item that is a correctness or security defect today is reported as a defect, apart from the register.
