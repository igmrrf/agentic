---
name: migration
description: "Move a schema, stored data, public API, message format, or configuration from one shape to another while old and new versions run side by side. Use when the user names migration, or a change alters something already deployed readers or writers depend on. A code-only restructure belongs to refactoring; a library version change belongs to dependency-upgrade."
---

# Migration

A migration is a transition, not an edit: at every moment some reader or writer still expects the old shape. The discipline is **expand, migrate, contract**, with each phase deployable and reversible by itself.

## Procedure

1. **Inventory the dependents.** List every reader and writer of the thing that changes: services, jobs, clients and their supported versions, stored data, caches, queues in flight, external consumers. Each one is found in source or configuration.
2. **Plan the phases.**

   | Phase | Does | Safe because |
   | --- | --- | --- |
   | Expand | Adds the new shape beside the old | Old readers and writers are untouched |
   | Migrate | Backfills data, dual-writes, moves readers then writers | Both shapes are valid throughout |
   | Contract | Removes the old shape | Step 1 shows no dependent is left |

   For each phase write the deploy order, the check that shows it finished, and its rollback. A phase with no rollback is **irreversible** and is marked so.
3. **Write each phase** as its own change. Backfills are idempotent, resumable, and bounded in batch size and lock time.
4. **Rehearse on disposable data** shaped like production: run forward, run again to prove idempotence, run the rollback, and run old and new code against the mid-migration state. Record timing and locks.
5. **Guard the irreversible.** Before an irreversible phase: a backup whose restore was exercised, or a forward-recovery plan, and a named human decision to proceed.
6. **Hand off** the phase plan as a runbook: order, checks, rollback per phase, rehearsal evidence, and the irreversible points.

The migration is ready when every phase has a rehearsed forward path and a rehearsed rollback or a guarded irreversible mark, and the contract phase names the evidence that no dependent remains.

## Boundary

- Running a phase against a shared or production environment is a `release` action and needs authorization for that action.
- Rehearsal uses synthetic or disposable data. Production data is read only with explicit authorization.
- The application code that uses the new shape is written under `implementation`.
