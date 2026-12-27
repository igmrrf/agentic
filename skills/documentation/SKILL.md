---
name: documentation
description: "Write or update the documents people use to adopt and operate software: README, tutorial, how-to guide, API or CLI reference, configuration reference, runbook, upgrade notes. Use when the user names documentation, or asks to document how to install, use, call, configure, or operate something. Architecture contracts recovered from source belong to egm-bootstrap, a design specification to egm-draft, glossary terms and ADRs to domain-modeling."
---

# Documentation

Documentation here is written for a **reader with a task**. Every statement in it is **grounded**: read from source, or produced by a command that was run. It changes documents only, never the behavior they describe.

## Procedure

1. **Name the reader and the task.** One line: who is reading, and what they will be able to do afterwards. That picks the form.

   | Form | Reader wants to | Shape |
   | --- | --- | --- |
   | Tutorial | Learn by doing, first time | One guided path that always succeeds |
   | How-to guide | Finish a specific task | Numbered steps with the prerequisites stated first |
   | Reference | Look up an exact fact | Complete, uniform, ordered like the thing it describes |
   | Explanation | Understand why | Prose on the reasons and the trade-offs |
   | Runbook | Recover a running system | Access needed before starting; symptom, check, action, and how to confirm it worked; whom to escalate to and when |
   | Onboarding guide | Become productive in a codebase or team | The path from a clean machine to a first change: access to request, setup that was run, where things live, and whom to ask |

   One document takes one form. Material of another form goes in its own document and is linked.
2. **Find the existing home.** Read the current documents, their structure, and their conventions. Extend the page that already owns the topic; a second page on one topic is how documents drift.
3. **Ground every claim.** Read the source for each interface, option, default, and error described. Take reference content from the code's own declarations. Take commands from the manifests and scripts that define them.
4. **Write for the task.** Lead with what the reader does. Use the project's terms from `CONTEXT.md` where it exists. State a prerequisite before the step that needs it.
5. **Run what you wrote.** Execute every command and example exactly as written, in a clean environment where that is possible, and check the output shown. Follow every link. An example that cannot be run is labelled as not run, with the reason.
6. **Return** the paths changed, the claims left ungrounded, and the examples not run.

The document is done when a reader with only the stated prerequisites can complete the task from it, and every command in it was run or is labelled.

## Boundary

- A document that disagrees with the code is a finding for the caller: the document is corrected only when the code is the intended behavior. Whether it is belongs to the user.
- Whether existing design documents still match the implementation is `egm-drift-report`.
- Secrets, tokens, and real customer data never appear in an example. Use placeholders that cannot be mistaken for real values.
