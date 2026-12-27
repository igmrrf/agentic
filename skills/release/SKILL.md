---
name: release
description: "Take verified work out of the working tree: commit, branch, pull request, version, changelog, package, sign, publish, deploy, roll out, roll back. Use when the user names release, or asks to commit, open a pull request, tag, publish, ship, or deploy. Proving the work is correct first belongs to verification; a failing production system belongs to incident-response."
---

# Release

Every release action leaves the workspace and is hard to take back. Each one needs **authorization that names it**. Approval of a commit is not approval of a push; approval of staging is not approval of production.

## Procedure

1. **List the actions and their authorization.** Write down each action the request covers: commit, push, pull request, tag, publish, deploy, production data change. Mark each as authorized by the user's own words, or not. An unauthorized action is prepared and handed to the user, never performed.
2. **Confirm what is being released.** Name the exact revision. It must be the revision whose `pre_release` checks passed; a later edit sends it back to `verification`. With no verification record, say so and release nothing beyond a local commit.
3. **Prepare.** Follow the repository's own conventions, discovered from its history, configuration, and contributor documents.

   | Artifact | Rule |
   | --- | --- |
   | Commit and pull request | The repository's message and description format; only the task's own changes staged; content as below |
   | Version | The project's scheme; under semantic versioning a breaking change raises the major |
   | Changelog | One entry per user-visible change, written for the person upgrading |
   | Package | Built from a clean checkout of the named revision by the project's release build |
   | Signature | Signing and notarization through the project's existing process; keys stay where they are |

   **Commit message content.** The format is the repository's. Where its history and contributor documents show none, use a short imperative subject and a body separated by a blank line. Whatever the format:

   - The subject says what changed, specifically enough to find the commit later.
   - The body says why: the reason and the consequence, which the diff cannot show. Leave out what the diff already says.
   - A body is required for a breaking change (what breaks and how to adapt), a security fix (the impact, without a working exploit), a data or schema migration (whether it is reversible), and a revert (what is reverted and why).
   - One commit carries one logical change. Unrelated changes are separate commits.
   - The message contains no secret, token, or personal data.

4. **Plan the rollout.** Read [TARGETS.md](TARGETS.md) for the kind of software being released. Write the order of steps, the smoke check after each, the signal that triggers a rollback, and the rollback itself. For a deployment, also write the approvals the project requires and whether each is recorded, who is told before it starts (the people on call and affected stakeholders), and the observation window afterwards: how long, which signals, and who watches them. A step only a human can perform is written as an instruction for that human.
5. **Execute the authorized actions** in order, one at a time. After each, record what was released: the revision, the artifact digest or version, the target, and the time. Stop at the first failed smoke check and follow the rollback plan. A failed deployment is diagnosed before it is tried again.
6. **Hand the released revision to `verification`** for the `post_release` checks, and report the state as observed: committed, pushed, tagged, published, staged, or deployed.

The release is done when every authorized action has a recorded result and the caller has the released identity and the checks still owed.

## Boundary

- Secrets, signing keys, and credentials are used through the project's existing mechanism and never printed, copied, or committed.
- A registry publish, an app-store submission, and a production data change cannot be undone. Confirm each in full sentences immediately before doing it, even when authorized earlier.
- A defect found during rollout goes back to the caller. Release writes no source fix.
