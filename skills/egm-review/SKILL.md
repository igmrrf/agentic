---
name: egm-review
license: Apache-2.0
description: "Independent review of a design document, its findings' dispositions, and repeated rounds until clean. Use when the user names egm-review, asks for a design document, specification, or implementation plan to be reviewed, has review findings that need dispositions, or wants review rounds repeated until the document is clean. Source diffs belong to code-review."
---

> Modified by Agentic, 2026-10-28: adapted ownership, bounded execution, runtime permissions, local paths, and human approval; 2026-12-26: model invocation allowed within the scope its caller authorized, and the upstream review, resolve and review-loop commands merged into one skill with three branches. Derived from Google EGM (Apache-2.0).

# egm-review

Read [execution boundary](bundle/resources/execution_instructions.md) before starting. This capability owns design/documentation only.

Three branches share one document under review. Take the one the request names; an unqualified review request is **Review**.

| Branch | Use when | Returns |
| --- | --- | --- |
| Review | A design needs one independent pass | Per-stage reports and `consolidated_review_report.md` |
| Resolve | A review report has findings without dispositions | Dispositions and authorized document repairs |
| Loop | Rounds should repeat until the document is clean | Round reports and the open findings at stop |

Read [runtime dispatch](bundle/docs/runtime.md) before any reviewer delegation. Clean AI review means reviewed, never human approved.

## Review

1. Require TargetFile. Accept GoldfishContext as an explicit reading allowlist and Step as interactive, uninterrupted, feature_spec, implementation, or 5/6/7/8/9. Default to interactive when no preset is supplied. Read bundle/docs/stages.md and bundle/docs/runtime.md.
2. Resolve feature and detailed sections semantically; calculate current line bounds before each stage. Record target hash. Dispatch the exact personas and rubrics from stages.md in fresh contexts. Preserve complete raw reports, reviewer statuses and comprehension paraphrases.
3. Interactive runs pause after each stage for proceed, authorized resolution, manual edits or halt. Uninterrupted runs all five without checkpoints and produces findings only; it never auto-edits or approves. feature_spec runs 5–8; implementation runs 9. Standalone stages remain available.
4. Allow one re-audit per stage after edits. At the cap retain unresolved findings and report awaiting human disposition; advancing does not imply accepted risk. Recalculate bounds/hash after edits; prior-stage reports become stale when their reviewed document changes.
5. Write per-stage reports and consolidated_review_report.md mapping every raw finding to consolidated IDs, severity and disposition. A failed reviewer is not_run; retry once then block that stage.

## Resolve

Read [the canonical resolution protocol](bundle/docs/resolution.md), perform its four steps in the Elephant context, and return report paths plus unresolved decisions. Unresolved consequential choices remain pending; only authorized document edits apply, and an edit to signed content invalidates its approval.

## Loop

1. Require TargetFile, SemanticTarget, Reviewers, Standards and an explicit GoldfishContext allowlist. Resolve persona shortnames under bundle/agents and standards under bundle/resources/document_standards. Custom paths require explicit authorization.
2. Re-read semantic scope each round. Dispatch fresh reviewers through bundle/docs/runtime.md; the parent uses direct dispatch if nesting is unavailable. Persist raw reports/status and stable reviewer-round-finding IDs.
3. Aggregate findings without losing raw identities, then run the Resolve branch in the Elephant context. Apply only authorized document edits; review-only scope remains read-only.
4. A clean round has every reviewer complete and no unsettled Blocker/Major. Fixed findings can reopen if reproduced. Contested or accepted risks retain human authority and evidence. Require two consecutive clean rounds; cap at five rounds. At cap/churn/halt retain open findings and stop for human decision. Never fabricate acceptance from a bound.
5. Return reports to the invoking design stage. This design budget does not reset or replace Codinary's two delivery fix cycles.

The complete canonical resources are generated into bundle/ for standalone copies. Read [approval handoff](bundle/docs/handoff.md) before passing an approved design to Codinary.
