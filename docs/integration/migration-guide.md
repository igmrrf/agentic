# Migration and local usage

Existing Agentic users keep their standards, configs and seven canonical skills. Existing Codinary requests continue directly. Refresh skills through the same chosen install channel; avoid installing both marketplace and copied duplicates in one host. Agentic remains the only plugin identity.

```text
node bin/agentic.js registry check
bash scripts/install-skills.sh --target /path/to/project --skill egm-review --agent agents
bash scripts/install-skills.sh --target /path/to/project --skill grilling,codinary --agent agents
```

The installer copies complete generated bundles for EGM/Codinary. It accepts grill-me as an alias for grilling, and egm-resolve and egm-review-loop as aliases for egm-review, without creating another command directory. Dependencies are installed first; uninstall removes selected skills and retains dependencies. Repeat install preserves existing skill content unless --force/--update is explicit. Existing workspace config stays unchanged. Update replaces selected skill directories; preserve intentional local changes before authorizing it. Uninstall preserves workspace config and unrelated skills. Local --link uses canonical generated content in the clone; regenerate after changing canonical resources. Remote tar and npm channels include the same files/notices.

`npx skills` remains an optional third-party directory installer. EGM selected-directory copies are self-contained. If selecting TDD through a copier that ignores dependencies.txt, also select codebase-design; if selecting Codinary, also select every skill in its dependencies.txt. This integration does not install or execute a third-party CLI automatically.

For requirements, invoke grilling and return its stable IDs/business rules/criteria to Codinary. Existing domain-modeling keeps CONTEXT.md and ADR conventions. Code-review accepts a local spec independently of an issue tracker; a missing tracker config no longer demands an upstream setup command.

For complex design use egm-brainstorm/egm-draft, select egm-review's preset or individual stage, use its Resolve and Loop branches for dispositions and repeated rounds, and retain raw reports/findings/dispositions. Actual fresh dispatch is required for Goldfish; unsupported hosts stop the review. An AI clean report does not approve a design. Review-only requests produce findings without auto-fixes.

To deliver an approved design, read handoff-contract.md and security-model.md. Prepare a version-1 payload and exact design/report hashes, run validate while reviewed, and ask the human owner to inspect it. The human controls signing and separately pins the Ed25519 public key, current specification/version/hash and expected repository outside the reviewed root. The package has no signing command. Never put private keys in project/run artifacts or ask an agent to establish real human trust. Synthetic test receipts are never human authorization.

Use explicit intake with --mode handoff and receipt/trust paths. Supply trust as an explicitly chosen canonical absolute external path without traversal, repeated separators or symlink aliases; macOS `/tmp` and `/var` aliases require the canonical `/private/...` location. Public Node imports use `@igmrrf/agentic/lib/handoff/index.mjs` and `@igmrrf/agentic/lib/registry.mjs`; existing package subpaths retain Node's extensionless resolution. A valid projection preserves signed criterion IDs in Codinary's brief/checks/ledger; failed intake stops dependent delivery. Save transition output to a new file, revalidate and preserve stable snapshots. If design/criteria/report bytes change, increment version, renew affected review and human approval, and update external expected-current authority. Superseding a local label alone is not revocation against a malicious artifact writer.

Roll back this additive integration by restoring prior skill installation from the user's retained backup/version and removing only explicitly selected new skill directories. No language standards/init migration, repository data rewrite, background service, catalog or automatic upstream tracking is introduced. Keep existing user work and evidence. Release/commit/push remain separate authorized actions.

## Single-owner restructure (2026-12-26)

The set grew from 19 to 29 skills so that every software-engineering step has exactly one owner skill. Existing Codinary requests continue directly and its delivery contract, record names, statuses, waiver rule and two-fix limit are unchanged. What changed is where each step lives.

| Before | After |
| --- | --- |
| Codinary implemented, verified, critiqued interfaces and released from its own references | Codinary is the delivery loop. It invokes `implementation`, `refactoring`, `migration` or `dependency-upgrade` to build, `code-review` and `verification` to review, `ui-design` for interface sources and critique, focused `security-audit` guidance at a trust boundary, and `release` when authorized. It performs no step itself |
| `egm-review`, `egm-resolve` and `egm-review-loop` were three skills | One skill, `egm-review`, with Review, Resolve and Loop branches. There are five EGM skill directories, not seven |
| `diagnosing-bugs` diagnosed and fixed | It stops at a proven cause. The fix and its regression test belong to `implementation`; ask `codinary` when you want the fix delivered and verified |
| `tdd` included refactoring after green | Restructuring after green belongs to `refactoring` |
| Steps with no skill | New owners: `documentation`, `observability`, `incident-response`, `tech-debt`, `licensing` |

Old names. `egm-resolve` and `egm-review-loop` are registry aliases of `egm-review`. The installer accepts them, so `--skill egm-resolve` and `--skill egm-review-loop` install `egm-review`. No skill directory exists under the old names any more, so a harness lists only `/egm-review`: where you typed `/egm-resolve` or `/egm-review-loop`, invoke `egm-review` and ask it to resolve or to loop. After updating a copied install, check the destination for `egm-resolve` and `egm-review-loop` directories left by an earlier version and delete those two directories by hand, so the harness does not offer two copies of the same work. Do not use `--uninstall --skill egm-resolve` for this: the installer resolves the alias and would remove `egm-review`.

Codinary reference files that moved:

| Old path | New path |
| --- | --- |
| `skills/codinary/references/verification.md` | `skills/verification/READINESS.md` |
| `skills/codinary/references/platform-verification.md` | `skills/verification/PLATFORMS.md` |
| `skills/codinary/references/ui-design.md` | `skills/ui-design/SKILL.md` and `skills/ui-design/RULES.md` |
| `skills/codinary/references/ui-critique.md` | `skills/ui-design/CRITIQUE.md` |
| `skills/codinary/references/design/*` | `skills/ui-design/design/*` |
| Design reference NOTICE and upstream licences in `skills/codinary/` | `skills/ui-design/NOTICE.txt` and `skills/ui-design/LICENSE-Upstream-*.txt` |
| `skills/codinary/references/planning.md` | `skills/implementation/SLICING.md` |

`skills/codinary/` keeps `SKILL.md`, `references/roles.md`, `references/modes.md`, `references/design-intake.md`, `evals/` and `bundle/`. Update any local link or script that pointed at a moved file.

Selective installs. `--skill codinary` now pulls its owner skills as dependencies: `code-review`, `dependency-upgrade`, `diagnosing-bugs`, `grilling`, `implementation`, `migration`, `refactoring`, `release`, `security-audit`, `ui-design` and `verification`, plus what those require (`tdd` and `codebase-design` through `implementation`). An owner that is not installed blocks its step and is reported by name, so a copier that ignores dependencies.txt must select them explicitly. Refresh an existing Codinary install with `--update` so the loop and its owners come from the same version.

```text
bash scripts/install-skills.sh --target /path/to/project --skill codinary --agent agents --update
```

Rolling back means restoring the earlier version of the whole selected set. An older Codinary carries its own references and does not need the owner skills; a newer Codinary does.
