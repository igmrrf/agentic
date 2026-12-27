# Consolidation matrix

Selection record prepared from the [capability inventory](capability-inventory.md) and actual local/upstream comparisons before integration implementation. These are dispositions, not a claim that the selected changes are already delivered. Source anchors and exact file mappings are in [provenance](upstream-provenance.md).

KEEP preserves the local authority. ENHANCE changes selected guidance without replacing that authority. ADOPT adds a missing capability. COMPOSE reuses a technique inside its existing owner. REJECT excludes redundant/conflicting behavior. DEFER records useful work outside this integration.

## Agentic remains canonical

| Existing capability | Disposition | Evidence and concrete boundary |
| --- | --- | --- |
| Universal/language standards and generated configurations | KEEP | `CODING.md`, seven language directories and initializer golden scenarios; upstream preferences cannot replace them |
| `setup` and initialization CLI | KEEP | Existing dry-run/skip/force+backup and seven language contracts remain; only dependency-complete skill packaging may grow |
| `codinary` | ENHANCE | Preserve all [invariants](codinary-invariants.md); add optional approved-design intake; direct requests remain supported. Later reduced to the delivery loop: its routing moved to `agentic` and its planning reference to `skills/implementation/SLICING.md`; see [single-owner restructure](#single-owner-restructure-2026-12-26) |
| `code-review` | ENHANCE | Remove uninstalled setup dependency; require tracker only for tracker fetch. Keep two axes and standalone report contract; never substitute it for executed checks, which belong to `verification` |
| `tdd` | ENHANCE | Retain red/green, public seams and all companion assets; selected catches/misses note is useful. Honor already authorized seams rather than repeated gates. Restructuring after green belongs to `refactoring` |
| `diagnosing-bugs` | ENHANCE | Retain loop-first six phases and HITL asset; upstream mutation proof improves red evidence without replacing local conventions. It now stops at a proven cause; the fix and regression test belong to `implementation`; see [single-owner restructure](#single-owner-restructure-2026-12-26) |
| `codebase-design` | KEEP | Main skill identical upstream; retain local CONTEXT vocabulary and selective design-it-twice use |
| `domain-modeling` | KEEP | Retain CONTEXT/map/ADR contract; no forced rename to upstream GLOSSARY filenames |

## Matt: every skill disposition

Paths below are relative to `skills/` in the pinned Matt source. Behavioral inputs, outputs, side effects and prerequisites are itemized in the inventory.

| Source | Disposition | Canonical owner / rationale |
| --- | --- | --- |
| `engineering/ask-matt` | REJECT | Importing this router would expose missing and competing commands. Routing is owned by the Agentic-authored `agentic` skill; see [single entry point](#single-entry-point-2026-12-26) |
| `engineering/code-review` | ENHANCE | Existing `code-review`; selected standards discovery/parallel clarity only, no second copy |
| `engineering/codebase-design` | KEEP | Existing identical skill and local references remain |
| `engineering/diagnosing-bugs` | ENHANCE | Existing debugger; mutation verification wording only |
| `engineering/domain-modeling` | KEEP | Existing local CONTEXT convention and ADR assets |
| `engineering/grill-with-docs` | COMPOSE | `grilling` + canonical domain-modeling; document composition or metadata alias, no wrapper engine copy |
| `engineering/implement` | REJECT | The upstream skill combines code, review and an automatic commit, which conflicts with single-owner steps and release authorization. The step is owned by the Agentic-authored `implementation`; review, verification and release have their own owners and Codinary sequences them |
| `engineering/implement-spec` | COMPOSE | Extract dependency frontier, ownership and self-contained slice handoffs into the slicing reference, now `skills/implementation/SLICING.md`; reject autonomous merges/resets/PR closure and duplicate execution loop |
| `engineering/improve-codebase-architecture` | DEFER | Useful optional deepening survey; existing codebase-design plus EGM review already cover chosen design, no survey required for ordinary delivery |
| `engineering/pr` | DEFER | Helpful evidence-first presentation; Humanlayer/show-me secondary credits need their own license/provenance review. Opening a pull request is a release action owned by `release`, which uses the repository's own description format |
| `engineering/prototype` | DEFER | Useful separate discovery artifact; relaxed tests, branch commits and production folding require an explicit prototype scope and Codinary boundary |
| `engineering/research` | COMPOSE | Primary-source findings and shared context pointers inside discovery; no new mandatory background-router command |
| `engineering/retro` | DEFER | Optional continuous improvement, not a mandatory delivery stage; keep outside current command growth |
| `engineering/setup-matt-pocock-skills` | REJECT | Agentic setup remains canonical; adopted grilling has no tracker/label setup dependency |
| `engineering/tdd` | ENHANCE | Existing `tdd`; one catches/misses clarification, no GLOSSARY migration |
| `engineering/to-spec` | COMPOSE | Capture requirements, scope and tests in existing brief/design artifacts; EGM owns complex specs; reject automatic issue publishing and parallel spec truth |
| `engineering/to-tickets` | COMPOSE | Slicing reference, now `skills/implementation/SLICING.md`: complete demoable slices, real blocking edges and expansion/contraction when necessary; no tracker publishing subsystem |
| `engineering/triage` | DEFER | Issue/PR labels, comments and closure are valuable but externally mutating and require tracker configuration absent from current integration |
| `engineering/wayfinder` | COMPOSE, then ADOPT as `charting` | Decision-versus-slice distinction stays composed in the slicing reference, now `skills/implementation/SLICING.md`. The persistent map is adopted as `charting`; see [multi-session decision planning](#multi-session-decision-planning-2026-12-26). Research branch pushes, automatic tracker writes and any delivery role remain rejected |
| `engineering/wizard` | DEFER | Human-only operational setup useful later; bundled secret-handling shell library needs isolated review and explicit procedure scope |
| `productivity/grill-me` | COMPOSE | Optional alias to `grilling` in registry/docs only; one interview implementation |
| `productivity/grilling` | ADOPT | One standalone requirements specialist; inspect available facts, resolve decision frontier, honor scope/authorization and capture downstream criteria |
| `productivity/handoff` | REJECT | Codinary already has durable brief, append-only ledger and handoffs; no competing run-memory format |
| `productivity/teach` | DEFER | Educational mission/lesson system outside engineering framework |
| `productivity/to-questionnaire` | DEFER | Useful asynchronous stakeholder elicitation, unnecessary for this integration; no sending authorization implied |
| `productivity/wait-what` | REJECT | Plain-language clarification can be a communication preference; no canonical command needed |
| `productivity/writing-for-agents` | COMPOSE | Use progressive disclosure and explicit completion criteria when maintaining skills; no additional framework command needed |
| `misc/git-guardrails-claude-code` | DEFER | Frozen/harness-specific hook mutation; Agentic authorization rules already prohibit unauthorized destructive Git |
| `misc/migrate-to-shoehorn` | DEFER | Frozen TS-specific test dependency migration unrelated to integration |
| `misc/scaffold-exercises` | REJECT | Frozen course/vendor lint workflow plus unconditional commit, outside scope |
| `misc/setup-pre-commit` | DEFER | Frozen JS tooling defaults cannot replace seven-language existing policies |
| `in-progress/chief-of-staff` | REJECT | Alternative goal orchestration/schedules; competes with Codinary and runtime lifecycle |
| `in-progress/claude-handoff` | REJECT | Harness-specific background process and duplicate memory mechanism |
| `in-progress/loop-me` | DEFER | Personal recurring workflows outside engineering mandate |
| `in-progress/setup-ts-deep-modules` | DEFER | Useful optional dependency discipline but package reshaping/tool installation is a separate migration |
| `in-progress/writing-beats` | REJECT | Article composition does not fill an engineering capability gap |
| `in-progress/writing-fragments` | REJECT | Prose exploration does not fill an engineering capability gap |
| `in-progress/writing-shape` | REJECT | Article shaping does not fill an engineering capability gap |

## EGM: adopt the distinct design lifecycle

| Capability / source | Disposition | Contract and integration condition |
| --- | --- | --- |
| `skills/egm-brainstorm` | ADOPT | Idea → readiness-confirmed multi-lens concepts brief; no production implementation |
| `skills/egm-draft` | ADOPT | Brief/notes → section-reviewed design, alternatives, constraints and implementation plan; human authority preserved |
| `skills/egm-review` | ADOPT | Five distinct sequential stages and standalone presets; fresh reviewers and traceable reports, no automatic design approval |
| `skills/egm-resolve` | ADOPT, then MERGE into `egm-review` | Persistent Elephant resolves fresh findings and applies authorized document edits; no source writes or self-approval. Now the Resolve branch of `egm-review`; the old name is an alias |
| `skills/egm-review-loop` | ADOPT, then MERGE into `egm-review` | Re-resolve semantic scope each round; stable findings, at most five rounds unless user extends; no interaction-gate bypass. Now the Loop branch of `egm-review`; the old name is an alias |
| `skills/egm-bootstrap` | ADOPT | Optional bounded documentation maintenance; preserve existing notes/alternate filename; failed scouts remain incomplete |
| `skills/egm-drift-report` | ADOPT | Optional current source/document comparison; discrepancies produce report only |
| `agents/*.md`, standards, templates, schemas, icons/metadata, required runtime docs | ADOPT | Complete dependency bundle, single authoritative source; per-skill install dependency closure required |
| `.claude-plugin/agents/*.md` | ADOPT | Runtime wrappers only; one registered wrapper/persona per name, canonical personas remain shared |
| Upstream host/plugin identities and marketplace catalogs | REJECT | Single Agentic plugin/registry owns packaging; translate relevant capabilities instead of installing a second plugin |
| `distributions/claude/` runtime duplicate | REJECT | Generated copies are not canonical and would drift |
| Upstream website, fonts, marketing and contribution automation | REJECT | Not runtime dependencies; retain only referenced runtime visual assets/notices |
| Upstream packager and native test programs | COMPOSE | Reuse reviewed safety/test techniques in local tooling where justified; no blind execution, global installs or auto-updates |

## Selected architecture and stop condition

The intended public set at this point was 15 canonical skills: seven existing, `grilling`, and seven EGM capabilities. The seven EGM capabilities are five skills since `egm-resolve` and `egm-review-loop` merged into `egm-review`, and the set is 29 after the [single-owner restructure](#single-owner-restructure-2026-12-26). Optional aliases route to the same implementation and must not create duplicate registrations. Design artifacts feed an explicit identity/version/revision/checksum-bound handoff; only authorized human approval unlocks approved-design delivery. Codinary remains available without that handoff.

EGM design review is separate from source review, runtime QA and post-release verification. No subsystem can reset Codinary's two-fix count or infer release authorization. Routing depends on uncertainty, affected interfaces, security/data risk and reversibility, not line count. Small work bypasses full design review; optional bootstrap/drift/improvement work is never mandatory for every task.

Implementation begins only after this inventory/selection record and the architecture proposal have been reviewed. Preserve public contracts, validate selected-install dependency closure and single registration, run baseline plus focused regression checks, and report native runtime evidence separately from static validation. Deferred capabilities do not block this integration; missing mandatory runtime evidence remains a disclosed limitation or blocker.

## Specialist extension (2026-10-29)

The 15-skill baseline above is extended to 17 by [Caveman and Security Audit](caveman-security-audit.md). Adopt Caveman core presentation only; exclude its infrastructure and alternate skill aliases. Adopt the complete Security Audit standalone directory, including phases, all attack companions, validators, schema and tests. Compose security guidance with scoped engineering and keep full audit records separate. Codinary ownership, budgets, review-only scope, QA and release authorization remain unchanged.

## Interface design composition (2026-12-26)

Interface design was first composed into Codinary instead of being registered as a skill. That decision was superseded on the same date by the [single-owner restructure](#single-owner-restructure-2026-12-26): the composed material now belongs to the `ui-design` skill, and Codinary invokes it. The table records the disposition of each upstream source; the destination paths are the current ones under `skills/ui-design/`. `ui-design` decides whether design work is in scope and selects sources per affected surface. Inside a delivery run the loop invokes it when the run opens, the implementer and fixer read the selected sources, and the independent reviewer adds the critique passes and records them under the existing review contract.

| Source | Disposition | Canonical owner / rationale |
| --- | --- | --- |
| Anthropic `frontend-design` | COMPOSE, then moved to `ui-design` | `skills/ui-design/design/web-direction.md`; direction is selected by `ui-design`, and the interface code is written under `implementation` |
| Vercel Web Interface Guidelines | COMPOSE, then moved to `ui-design` | `skills/ui-design/design/web-interface.md`; web rules for implementer and reviewer |
| Impeccable `ios.md`, `android.md` | COMPOSE, then moved to `ui-design` | `skills/ui-design/design/ios.md`, `skills/ui-design/design/android.md`; native platform rules |
| Impeccable `critique-rubric.md` | COMPOSE, then moved to `ui-design` | `skills/ui-design/design/critique-heuristics.md`, `skills/ui-design/design/critique-load-personas.md`; critique passes |
| Impeccable commands, engine, hooks, telemetry, agents | REJECT | Second orchestrator and runtime infrastructure |
| taste-skill, ui-ux-pro-max, interface-design | REJECT | Overlap the adopted direction and rules; preference-driven or script and data dependent |
| Emil Kowalski design-engineering skills | DEFER | Motion depth beyond the vetted directives in `skills/ui-design/RULES.md`; scope far wider than the gap |
| Standalone `ui-review` skill | DEFER, then covered by `ui-design` | Was only needed for mockup critique in design-only routes that never load Codinary; the critique branch of `ui-design` now covers it, so no separate skill is needed |

The project's own design system overrides every bundled rule. Design guidance adds no verdict, no report namespace and no fix cycle. Aesthetic preference is a low finding.

## Multi-session decision planning (2026-12-26)

The canonical set is extended to 18 by `charting`. The earlier COMPOSE row left Codinary planning with the decision-versus-slice distinction and rejected the tracker map, issue and branch automation, and an alternative orchestrator. No remaining skill kept decisions across sessions: `grilling` settles what one conversation can hold, `egm-brainstorm` compares approaches for one design, and slices were planned inside one delivery run (now by `implementation`).

The adopted skill removes each rejected behavior. The map lives in repository files by default. Issue tracker writes happen only when the user names the tracker and authorizes them. It pushes no branch, makes no commit, and changes no production source. It calls `grilling` and `domain-modeling` for decisions, routes approach comparisons to `egm-brainstorm` instead of performing them, and never delegates implementation, so Codinary remains the only delivery owner.

| Overlap test | Answer |
| --- | --- |
| Trigger | Clear: selected only for an effort whose decisions exceed one session; decisions that fit one conversation go to `grilling` |
| Artifact | Clear: no other skill produces a persistent map of decision tickets |
| Authority | Clear: planning documents only; standards, design documents, source and release stay with their owners |
| Reference | Not a reference: it holds state across sessions, while `grilling` is bounded to one conversation |
| Name | Not an alias of an existing skill |
| Preference | Produces artifacts |
| Orchestration | Sequences requirements specialists only; no implementation, review or release delegation |
| Deletion | Removing it loses cross-session decision state that no other skill restores |

Prototype artifacts stay in the map's assets directory; the upstream `prototype` skill remains DEFER. Research is done inside the ticket against primary sources; the upstream `research` skill remains COMPOSE.

## Single entry point (2026-12-26)

The canonical set is extended to 19 by `agentic`, an Agentic-authored skill with no upstream source. Once skills became model-invoked so that one can call another, only description wording kept a request from matching two skills. `agentic` removes that pressure: it is the one skill that matches a general work request, and it chooses the owner.

It routes and does nothing else. It writes no file, changes no source, issues no review verdict, and approves nothing. It stops at the design approval, release, live-system, accepted-risk and setup gates. Codinary remains the only delivery owner and EGM the only design owner. The route table that lived in Codinary's design-intake reference moved to skills/agentic/ROUTES.md; Codinary keeps only how it handles a scope it has received.

| Overlap test | Answer |
| --- | --- |
| Trigger | Clear by construction: it takes requests that name no skill; a named skill is invoked unchanged |
| Artifact | Clear: it produces a one-line route and no file |
| Authority | Clear: it changes nothing and adds no authority to the skill it invokes |
| Reference | Not a reference: no single owner could hold a table that spans every owner |
| Name | Not an alias |
| Preference | Not a style preference: it selects and invokes |
| Orchestration | It chooses among skills and delegates no implementation; this is the routing owner the test now names |
| Deletion | Removing it returns route selection to description matching alone |

The rejected upstream orchestrator with schedules and goals stays rejected. `agentic` keeps no state: it reads the artifacts other skills wrote.

## Single-owner restructure (2026-12-26)

The canonical set is extended to 29. The principle is that every software-engineering step has exactly one owner skill and no two skills perform the same step. Before this change Codinary performed several steps itself from its own references (planning, verification, platform checks, interface design and critique, release), which left those steps without an owner outside a delivery run and made any standalone skill for them fail the authority test. Codinary is now the loop over those owners.

All twelve adopted skills are model-invoked and return their result to the caller. None launches delivery. `ui-design` carries the upstream design references recorded under [interface design composition](#interface-design-composition-2026-12-26); `implementation` carries the slicing reference composed from Matt's planning skills; the other ten are Agentic-authored with no upstream source.

| Skill | Disposition | Gap statement: responsibility; trigger; closest neighbour; why no overlap |
| --- | --- | --- |
| `implementation` | ADOPT | Source for one settled behavior change. Triggered when criteria are settled and code is wanted, or review findings need fixing. Closest neighbour `refactoring`. It adds or alters behavior and returns a vertical slice with its tests; it reviews nothing and releases nothing, and restructure, transitions and dependency changes go to their own owners |
| `refactoring` | ADOPT | Behavior-preserving restructure. Triggered by a request to clean up, simplify or reorganize code with no change in what it does. Closest neighbour `implementation`. Behavior stays identical, proven by characterization tests and a contract comparison that no other skill produces; choosing the new shape stays with `codebase-design` |
| `migration` | ADOPT | Phased transition of a deployed schema, data, API or configuration. Triggered when a change alters something deployed readers or writers depend on. Closest neighbour `refactoring`. Old and new shapes run side by side through expand, migrate and contract; a code-only restructure is `refactoring`, a library version is `dependency-upgrade`, and running a phase against a shared environment is a `release` action |
| `dependency-upgrade` | ADOPT | Third-party dependency and toolchain version change. Triggered by a request to bump, replace, pin or remove a dependency, or an advisory or end-of-life notice. Closest neighbour `migration`. It moves third-party versions with the changelog as the specification; the project's own schema or API is `migration`, and a licence question is `licensing` |
| `verification` | ADOPT | Verification matrix planning and execution. Triggered by a request for how a change should be tested, or for proof that work meets its criteria. Closest neighbours `code-review` and `tdd`. It plans and runs checks and records evidence; reading a diff is `code-review`, writing the tests is `tdd`, and it changes no source |
| `release` | ADOPT | Authorized release actions and rollout. Triggered by a request to commit, open a pull request, tag, publish, ship or deploy. Closest neighbour `incident-response`. It acts only on verified work and only with authorization that names each action; proving correctness is `verification`, and a failing production system is `incident-response` |
| `ui-design` | ADOPT | Interface design direction, rules and critique. Triggered by a question of how an interface should look or behave, or a request to critique a mockup or rendered interface. Closest neighbour `codebase-design`. It concerns what a person sees or operates, not module interfaces; it writes decisions and findings only, and the interface code is `implementation` |
| `documentation` | ADOPT | User and operator documentation grounded in source. Triggered by a request to document how to install, use, call, configure or operate something. Closest neighbours `egm-bootstrap` and `egm-drift-report`. Its reader is a person with a task; architecture contracts recovered from source stay with `egm-bootstrap`, design specifications with `egm-draft`, drift detection with `egm-drift-report`, glossary and ADRs with `domain-modeling` |
| `observability` | ADOPT | Operational signal plan. Triggered by a question of what to log, measure, monitor or alert on. Closest neighbour `incident-response`. It plans signals before trouble and changes no source; an outage happening now is `incident-response`, and writing the instrumentation is `implementation` |
| `incident-response` | ADOPT | Production incident command record and postmortem. Triggered by an outage, degradation, data loss or security event in a live system, or a postmortem request. Closest neighbour `diagnosing-bugs`. It restores service first and proposes mitigations a person authorizes; the root cause once service is restored is `diagnosing-bugs`, and the permanent fix goes through normal delivery |
| `tech-debt` | ADOPT | Technical debt register and deprecation plan. Triggered by a question of what to clean up first or how to retire a module, API or flag. Closest neighbour `code-review`. It ranks debt across a codebase from repository evidence and changes no source; smells in one diff are `code-review`, and carrying out a cleanup is `refactoring`, `migration` or `dependency-upgrade` |
| `licensing` | ADOPT | Licence compatibility and notice inventory. Triggered by a question of whether a dependency or copied code can be used, or a request for a licence inventory or NOTICE check. Closest neighbour `security-audit`. It checks licences and attribution against how the project is distributed; vulnerabilities are `security-audit`, and changing a dependency is `dependency-upgrade` |
| `egm-resolve`, `egm-review-loop` | MERGE into `egm-review` | The three skills shared one document under review and one trigger family, so descriptions alone had to keep them apart. `egm-review` now has Review, Resolve and Loop branches. The resolution protocol, the two-clean-round rule and the five-round cap are unchanged. Both old names are registry aliases of `egm-review`; five EGM skill directories remain |
| `codinary` | ENHANCE | Reduced to the delivery loop over build, review, verification and bounded fixes. It sequences the owner skills, keeps the run record, counts fix cycles and decides pass, fail or blocked; it edits no source, reviews nothing and runs no product check. Its verification and platform references moved to `skills/verification/` (`READINESS.md`, `PLATFORMS.md`), its interface design and critique references to `skills/ui-design/`, and its planning reference to `skills/implementation/SLICING.md`; release moved to `release`. It keeps `SKILL.md`, `references/roles.md`, `references/modes.md`, `references/design-intake.md`, `evals/` and its bundle. The delivery contract, record names, statuses, waiver rule and two-fix limit are unchanged, and it declares its owners as dependencies |
| `diagnosing-bugs` | ENHANCE | Stops at a proven cause and hands the loop command and minimised reproduction to its caller. The fix and its regression test belong to `implementation`; a live production outage belongs to `incident-response` |
| `tdd` | ENHANCE | Restructuring after green belongs to `refactoring`; choosing which checks a change needs belongs to `verification` |

The earlier statements that Codinary owns implementation, verification, interface design or release describe the arrangement before this section. Codinary remains the only owner of the delivery loop, `agentic` the only owner of route selection, and EGM the only design owner. Rejected upstream orchestrators, automatic commits and tracker automation stay rejected.

## Installed skills review (2026-12-27)

Every skill installed alongside Agentic that had no row above was compared with its closest owner using the overlap tests in [adding a skill](../adding-skills.md). No skill is added and the canonical set stays at 29. A gap is filled inside its existing owner, or it is not filled. Nothing below is adapted upstream text: every addition is written by Agentic, so no notice or provenance mapping is added, and the upstreams are named only as the comparison that exposed the gap.

The earlier `code-review` row that keeps two axes describes the skill before this section; it now has three.

Owners enhanced:

| Owner | Disposition | What it gained; what exposed the gap |
| --- | --- | --- |
| `ui-design` | ENHANCE | `design/motion.md`: whether to animate, easing, duration, springs, origin, gestures, haptics, reduced motion, implementation rules for web and React Native, and a motion review pass in the critique. `design/mobile-web.md`: viewport units, input size, keyboard, swipe areas, real-hardware check. The critique may cover screens the user names when no change is in play. Exposed by the Emil Kowalski motion skills and `mobile-native` |
| `code-review` | ENHANCE | A third axis, Defects: correctness and performance defects that neither a documented standard nor the spec covers. Every finding names a location and a proposed fix; an unsettled point is a question. States that it issues no verdict. Exposed by the `engineering` plugin's `code-review` and by `caveman-review` |
| `release` | ENHANCE | Commit message content rules that hold under any format, and a fallback format when the repository shows none. A deployment's rollout plan names approvals, who is told beforehand, and an observation window. Exposed by `caveman-commit` and the plugin's `deploy-checklist` |
| `implementation` | ENHANCE | Scope is fixed before building in every run, not only under Codinary's `lazy` mode: omissions are recorded with the condition that brings them back, a defect fix carries no cleanup, and a new dependency states its tradeoff. `CONFLICTS.md` resolves a merge or rebase conflict and returns; the concluding commit stays with `release`. Exposed by `lean-build`, `surgical-patch` and `resolving-merge-conflicts` |
| `verification` | ENHANCE | Paired baseline and candidate for any comparison; when a recorded result may be cited; repository-wide test planning and screenshot comparison. `READINESS.md` is a protected delivery contract and is unchanged. Exposed by `caveman-optimize`, `verify-and-stop` and the plugin's `testing-strategy` |
| `diagnosing-bugs` | ENHANCE | A ranking key for hypotheses and a bounded "cause not proven" return. Exposed by `investigate-first` |
| `refactoring` | ENHANCE | No dependency or configuration growth; done means the named shape was reached and not exceeded. Exposed by `safe-refactor` |
| `incident-response` | ENHANCE | A communication owner for severity 1 and 2, default update intervals, and fixed update fields with a state vocabulary. Exposed by the plugin's `incident-response` |
| `documentation` | ENHANCE | Onboarding guide as a form; a runbook states access needed and escalation. Exposed by the plugin's `documentation` |

Candidates:

| Source | Disposition | Rationale |
| --- | --- | --- |
| `investigate-first`, `lean-build`, `safe-refactor`, `surgical-patch`, `verify-and-stop` (Caveman repository) | REJECT | Each overlaps its owner on trigger and artifact, and three change source an owner controls. `surgical-patch` allows a fix with no reproduction and `verify-and-stop` lets the verifier edit product code. Their useful sentences are in the owners above |
| Caveman family: `cavecrew`, `caveman-commit`, `caveman-compress`, `caveman-discover`, `caveman-evidence-review`, `caveman-explore`, `caveman-help`, `caveman-learn`, `caveman-manage`, `caveman-optimize`, `caveman-review`, `caveman-setup`, `caveman-stats`, `megacave`, `ultracave` | REJECT | Confirms the [earlier exclusion](caveman-security-audit.md). Ten depend on the Caveman service, CLI or hook runtime; `cavecrew` runs a second locate, fix and verify loop; `caveman-commit` and `caveman-review` overlap `release` and `code-review` on trigger |
| Emil Kowalski motion skills: `animate`, `animate-expo`, `animation-vocabulary`, `apple-design`, `emil-design-eng`, `find-animation-opportunities`, `improve-animations`, `review-animations` | KEEP | The motion gap that held this upstream at DEFER is now covered by `ui-design` in Agentic's wording. The skills themselves edit source, write plan files or issue their own verdict |
| `mobile-native` | KEEP | Covered by `design/mobile-web.md` and the existing web rules; the skill itself edits source |
| `pick-ui-library`, `ask-sonner` | REJECT | A preference list and vendor documentation; no artifact |
| taste-skill set: `design-taste-frontend`, `design-taste-frontend-v1`, `gpt-taste`, `high-end-visual-design`, `industrial-brutalist-ui`, `minimalist-ui`, `stitch-design-taste`, `redesign-existing-projects`, `image-to-code`, `imagegen-frontend-web`, `imagegen-frontend-mobile`, `full-output-enforcement` | REJECT | Confirms the earlier taste-skill row. Preference-driven and mutually contradictory; `redesign-existing-projects` contradicts `web-interface.md`; the image skills need an image tool no skill declares; `full-output-enforcement` is an output preference with no artifact |
| `impeccable` typography, colour, spacing, internationalization and product-interface references | DEFER | Real reference depth `ui-design` lacks, but adapting it needs an import at a newly pinned revision with digests, and the files were surveyed by heading only. Commands and runtime stay REJECT |
| `engineering` plugin: `architecture`, `debug`, `tech-debt`, `system-design` | KEEP | `domain-modeling`, `diagnosing-bugs`, `tech-debt`, and `egm-brainstorm` with `egm-draft` already cover them and are stricter. `debug` writes the fix, which belongs to `implementation` |
| `engineering` plugin: `code-review`, `deploy-checklist`, `documentation`, `incident-response`, `testing-strategy` | REJECT | Templates with no evidence rule or authority statement; their useful content is in the owners above. `code-review` issues a verdict, which is Codinary's |
| `engineering` plugin: `standup` | REJECT | Personal workflow; no owner can hold it, matching the earlier rows for `retro`, `loop-me` and `handoff` |
| `resolving-merge-conflicts` | REJECT | Commits without authorization and forbids aborting; removed upstream on 2026-09-24. The procedure is now `skills/implementation/CONFLICTS.md` |
| `write-swift` | DEFER | Standards material, which belongs to `swift/CODING.md` and not to a skill. It contradicts that standard in eight places and its language-version claims are unverified |
| `find-skills` | REJECT | Installs external skills globally, bypassing admission and provenance, and competes with `agentic` for route selection |
| Auditing agent instruction files for duplicates and stale paths (`caveman-learn`, `caveman-compress`) | DEFER | A real gap with no owner; both candidates depend on an absent CLI or send the file to a provider. No evidence of need yet |
| `brandkit`, `clip`, `shorts`, `video`, `supoclip`, `rex`, `tuios`, `scaffold-exercises`, `migrate-to-shoehorn` | REJECT | Outside engineering scope |

No candidate came with a task the 29 skills had handled badly. Each enhancement rests on a comparison of texts, and the `code-review` gap on reading its sub-agent briefs, not on a run.
