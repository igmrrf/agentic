# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [1.5.2] - 2026-12-27

### Fixed

- The README no longer lists the 29-skill set as unreleased or counts 17 skills.
- The workflow guide's handoff commands run through `npx -y github:igmrrf/agentic`, and the guide says where the handoff payload, receipt, and trust file come from. The step for trying a new skill in `docs/adding-skills.md` installs from the clone, since the published package does not yet contain it.
- The workflow guide, the architecture overview, and the `ui-design` critique describe 1.5.1 as shipped: three `code-review` axes, conflict resolution in `implementation`, and the mobile-web rules in the surface pass. `implementation` also triggers on a stopped cherry-pick, matching its body and the route table.
- `code-review` no longer requires `docs/agents/issue-tracker.md`, a file Agentic does not create, to fetch an issue.
- Wording: duplicate rows removed from the neighbouring-skills table, EGM stage numbers explained, the security gate names its validators, and unclear sentences in `incident-response`, `release`, the usage guide, and the skill catalog are rewritten.
- The installation guide states that the package is on npm as `@igmrrf/agentic`.

## [1.5.1] - 2026-12-27

### Added

- `ui-design` gains `design/motion.md` (whether to animate, easing, duration, springs, origin, gestures, haptics, reduced motion, implementation rules for web and React Native, and a motion review pass) and `design/mobile-web.md`. Both are written by Agentic.
- `implementation` gains `CONFLICTS.md` for resolving a merge or rebase conflict. The concluding commit stays with `release`, and `agentic` routes a stopped merge to it.

### Changed

- `code-review` reviews three axes. The new Defects axis reads the diff for correctness and performance defects that neither a documented standard nor the spec covers. Every finding names its location and a proposed fix.
- `release` states what a commit message must contain under any format, and a fallback when the repository shows no format. A deployment's rollout plan names approvals, who is told beforehand, and an observation window.
- `implementation` fixes scope before building in every run: omissions are recorded, a defect fix carries no cleanup, and a new dependency states its tradeoff.
- `verification` requires a paired baseline and candidate for any comparison, says when a recorded result may be cited, and plans repository-wide testing.
- `diagnosing-bugs` ranks hypotheses by evidence and cost to rule out, and returns "cause not proven" after a bounded search.
- `refactoring`, `incident-response`, and `documentation` each gain small rules recorded in the consolidation matrix.
- The consolidation matrix records a disposition for every third-party skill that was compared against Agentic's owners. No skill is added; the count stays at 29.

## [1.5.0] - 2026-12-27

### Added

- Codinary selects interface design sources per affected surface (web, iOS, Android, desktop) during discovery and records them in the brief: the project's own design system first, then a design skill the user named, then bundled references. The independent reviewer runs design critique passes on the running product and records them under the existing review contract. No new skill, verdict, or fix cycle is introduced. (Superseded within this release by `ui-design`, below.)
- Bundled design references adapted from Anthropic `frontend-design` (Apache-2.0), Vercel Web Interface Guidelines (MIT), and Impeccable platform and critique references (Apache-2.0), with licences, notices, and provenance digests.
- End-to-end workflow guide and skill admission flow with overlap tests.
- `charting` skill, the 18th: plans an effort too large or uncertain for one session as a persistent map of decision tickets and resolves one ticket per session. The map lives in repository files under `docs/charting/<effort>/` by default; issue tracker writes need explicit authorization. It writes planning documents only and returns settled decisions to Codinary or EGM. Adapted from Matt Pocock's skills (MIT) with the notice retained; depends on `grilling`, `domain-modeling`, and `egm-brainstorm`.
- `agentic` skill, the 19th: a single entry point that reads the request and existing artifacts, chooses the one skill that owns the next step, and invokes it. It routes only, stops at approval and release gates, and installs every skill it routes to. The route table moved from Codinary's design-intake reference to `skills/agentic/ROUTES.md`.
- README states the mission, vision, and current state.
- Twelve owner skills for steps that had no single owner: `implementation`, `refactoring`, `migration`, `dependency-upgrade`, `verification`, `release`, `ui-design`, `documentation`, `observability`, `incident-response`, `tech-debt`, and `licensing`. Each states its trigger, its boundary, a checkable completion condition, and the neighbour that owns the adjacent request.

### Changed

- Every software-engineering step now has one owner skill, and no two skills perform the same step. The skill count is 29.
- `codinary` is reduced to the delivery loop. It sequences build, independent review, verification, and at most two fix cycles, keeps the run record, and decides the verdict. It no longer carries its own copy of any step: its verification, platform, interface-design, critique, and planning references moved to the `verification`, `ui-design`, and `implementation` skills, and release moved to `release`. A selective `--skill codinary` install now resolves those owners as dependencies. The delivery contract, record names, statuses, waiver rule, and two-fix limit are unchanged.
- `egm-resolve` and `egm-review-loop` are merged into `egm-review` as its Resolve and Loop branches. Both old names remain as installer aliases (`--skill egm-resolve` installs `egm-review`); they are not slash commands, so invoke `egm-review` and name the branch.
- `diagnosing-bugs` ends at a proven cause and hands the loop command and minimised repro to `implementation`; it no longer writes the fix.
- `tdd` sends restructuring after green to `refactoring`.
- `agentic` routes the new skills, adds a live-system gate, and lists the delivery steps that can be invoked without the loop.
- Skills are now model-invoked by default so that one skill can call another: `codinary`, `charting`, and all `egm-*` skills (five after the merge above) no longer set `disable-model-invocation`. Each description states its trigger and names the neighbour that owns the adjacent request. `setup` and `caveman` stay explicit, and a test pins that.
- `codinary` states that a defect with an unproven cause is diagnosed by a fresh role that changes no product source.
- The Codinary recovery evaluation brief tells each role to invoke its owner skills instead of reading their files.

## [1.4.0] - 2026-10-29

### Added

- Explicit global/project skill targets for Claude, Codex, Pi, OpenCode, Antigravity CLI/App, Gemini CLI, Cursor, Copilot, Cline, Windsurf, and Amp, with aliases and destination deduplication.
- Registry-generated portable and Claude plugin manifests, a Codex marketplace, Pi package metadata, and strict validation of the packed distribution.
- Harness installation lifecycle coverage, package content checks, and installation/use guides linked from a README covering the complete engineering workflow.

### Changed

- Project initialization now includes `AGENTS.md` by default and accepts shared-instruction harness targets. Setup selects the current harness instead of defaulting to Claude.
- Explicit `--agent all` installs every harness location; the implicit default remains Claude plus shared `.agents` skills. Named Antigravity and Gemini installs now use their native global paths.
- npm distributions exclude development context and local build/cache artifacts while retaining standards, standalone resources, and licenses.

## [1.3.0] - 2026-10-29

### Added
- Standalone Caveman core conversational skill, pinned to `9b68f7ed12b05e7efaff18e65c5a3fc2849fd0a4`, with explicit activation, truthful status, artifact/evidence preservation, and current Apache-2.0 plus historical MIT notices. Infrastructure and alternate skills/aliases are excluded.
- Complete Security Audit skill, pinned to `c1c8a8c1471069fb0e188eeaff69b8e8db6564a8`, with guidance/full-audit modes, all six phases, attack references, schema, validators/tests and Cloudflare MIT notice. Missing independence or OS enforcement stays an explicit runtime blocker.
- Registry-generated discovery for both skills, standalone installation/package regressions, upstream validator CI checks, protected Codinary contract digests, and documented ownership, provenance and behavioral evidence. Codinary delivery rules remain unchanged; audit findings grant no remediation or release authority.

## [1.2.0] - 2026-10-09

### Changed
- **`scripts/init.sh`**: split from one 868-line script into a 120-line entry point and focused files under `scripts/lib/init/` (`cli`, `language`, `files`, `toolchains`, `rules`, `run`). The per-language rules headers moved from heredocs into `templates/rules/<language>.md|.mdc`. All 70 characterization scenarios are unchanged.
- **`scripts/init.sh`**: remote runs now execute the downloaded ref's own `init.sh`, so `--ref` always runs that version's code (including `v1.0.0` and `v1.1.0`).
- **`scripts/init.sh`, `scripts/install-skills.sh`**: temporary downloads honour `TMPDIR` on macOS too.
- **`/agentic:setup` skill**: reflects that existing files, including agent rules files, are kept unless the user agrees to `--force --backup`. Plugin version bumped to 1.2.0.

### Fixed
- **`scripts/init.sh`**: existing agent rules files (`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/coding.mdc`, `.clinerules`, `.windsurfrules`, `.github/copilot-instructions.md`) were silently overwritten even without `--force`. They are now kept like every other existing file; pass `--force` (and `--backup` for `.bak` copies) to regenerate them, for example after updating the standards.

### Added
- **`tests/init/`**: 70 characterization scenarios for `scripts/init.sh` (every language, starter, flag, alias, agent selection, conflict, starter-skip and auto-detection path), run in CI under Linux bash and macOS bash 3.2. They pin the current behaviour before `init.sh` is split into smaller files.

## [1.1.0] - 2026-10-09

### Added
- **`/agentic:setup` skill**: applies the standards to the current project from inside Claude Code (dry run first, then write). Plugin version bumped to 1.1.0.
- **`npx -y github:igmrrf/agentic`**: `bin/agentic.js` runs `init` and `skills` from npm without a clone or an npm publish.
- **`scripts/init.sh`**: `--ref <branch|tag|commit>` for remote runs.
- **`scripts/test-init.sh`**: initializer and npx launcher tests, run in CI on Linux and macOS bash 3.2.

### Changed
- **`scripts/init.sh`**: remote runs download the repository once as a tarball instead of one `curl` request per file, and `--skills` uses the downloaded installer.

### Fixed
- **`scripts/init.sh`**: when piped through bash, the language prompt read from the script itself; it now reads from the terminal, or exits asking for `--lang` when there is none.
- **`scripts/init.sh`**: failed downloads and missing standards files now stop the run instead of writing empty agent rules.

## [1.0.0] - 2026-10-09

### Changed
- **Repository renamed** from `igmrrf/Agentic` to `igmrrf/agentic`; all install URLs now use the lowercase name (GitHub redirects the old one).
- **`scripts/init.sh`**: Updated the scaffold script to directly embed the universal and language-specific coding standards into the generated agent files (`CLAUDE.md`, `GEMINI.md`, and `.cursor/rules/coding.mdc`).
- **`scripts/init.sh`**: Stopped generating raw `CODING.md` and `docs/CODING_*.md` files in target repositories, preventing duplicate files and ensuring LLMs natively parse the instructions.
- **Agent Rules**: Removed markdown references and links to the now-deprecated raw `CODING.md` files from the agent rule templates.

### Fixed
- **`scripts/install-skills.sh`**: Remote (`curl | bash`) installs no longer install zero skills while reporting success. Log output was being captured into the skills source path. The downloaded archive is now cleaned up too.
- **`scripts/install-skills.sh`**: Skills now install into `.claude/skills/`, where Claude Code actually reads them, as well as `.agents/skills/`.
- **`scripts/install-skills.sh`**: `--skill all` works; options missing a value, empty inventories, missing target directories, and failed downloads now exit with an error instead of continuing.

### Added
- **Claude Code plugin marketplace** (`.claude-plugin/marketplace.json`): `/plugin marketplace add igmrrf/agentic` then `/plugin install agentic@agentic`.
- **`scripts/install-skills.sh`**: `--agent claude|agents|all`, `--ref <branch|tag|commit>`, `--uninstall`, and `--update`.
- **`scripts/test-install-skills.sh`** and the `skills` CI workflow: installer smoke tests on Linux and macOS bash 3.2, shellcheck, marketplace validation, and a check that the marketplace lists every skill.
- **`scripts/init.sh`**: Added support for generating multiple agent rule files in a single run (e.g. `--claude --gemini` or `-a claude,gemini`).
- **New Agents**: Out-of-the-box support for Cline (`.clinerules`), Windsurf (`.windsurfrules`), and GitHub Copilot (`.github/copilot-instructions.md`). These files automatically embed universal and language-specific coding standards just like Claude and Gemini files.
- **Swift & Kotlin Standards**: Added full standards, toolchain configurations, starter templates, and CI workflows for Swift 6.0+ and Kotlin 2.0+ (K2 compiler).

[Unreleased]: https://github.com/igmrrf/agentic/compare/v1.3.0...HEAD
[1.3.0]: https://github.com/igmrrf/agentic/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/igmrrf/agentic/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/igmrrf/agentic/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/igmrrf/agentic/releases/tag/v1.0.0
