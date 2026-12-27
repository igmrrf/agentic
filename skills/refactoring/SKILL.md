---
name: refactoring
description: "Restructure code while its observable behavior stays identical: extract, inline, rename, move, consolidate, split a module, deepen an interface. Use when the user names refactoring, or asks to clean up, simplify, or reorganize code with no change in what it does. A change in behavior belongs to implementation; choosing the new shape of a module belongs to codebase-design."
---

# Refactoring

A refactor changes structure and **preserves behavior**. The proof is a set of **characterization** tests that pass before the first edit and after every step. A step that turns one red is undone, not patched.

## Procedure

1. **Name the target.** State the smell or goal in one line, and the shape wanted afterwards. When the shape itself is the open question, call the Skill tool with "codebase-design" first.
2. **Name what must hold.** List the public contracts the code has: exported interfaces, serialization, persisted layout, error behavior, timing or ordering that callers rely on. Every caller is found by search, not assumed.
3. **Characterize.** Run the existing tests that exercise the target through its public interface. Where a contract from step 2 has no test, write one that records current behavior, including behavior that looks wrong. All green before any edit.
4. **Move in small steps.** One kind of change per step: a rename, an extraction, a move. Run the characterization tests after each. Keep each step small enough that a red result points at one edit.
5. **Keep behavior out.** A bug found on the way is reported with its reproduction and left as it is. A fix mixed into a refactor hides both. A refactor adds no dependency and no configuration surface; one that seems to need either is a different change and goes back to the caller.
6. **Check the contract.** Compare the public surface before and after: it is identical, or each difference is one the caller asked for by name.
7. **Hand off.** Report the steps taken, the characterization tests added, the bugs found and left, and the contract comparison.

The refactor is done when the characterization tests are green on the final source, the contract comparison is clean, no step changed behavior, and the result is the shape named in step 1: reached, and not carried further than it.

## Boundary

- Characterization tests are added, never rewritten to fit the new structure. A test that needs changing was coupled to the implementation: report it.
- A restructure that needs a new schema, data shape, or public API version is a `migration`.
- Review of the result belongs to `code-review`.
