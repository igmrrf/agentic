# Adding a skill

Agentic keeps one owner per responsibility. A new skill is admitted only when it fills a gap that no existing skill, reference file, or alias can fill. This page is the flow for deciding that, and for landing the skill once it is admitted.

Most proposals end as an enhancement to an existing skill. That is the expected outcome, not a failure.

## The flow

```text
1 State the gap  ->  2 Search what exists  ->  3 Run the overlap tests
                                                       |
                 4 Choose a disposition  <-------------+
                 |
   ADOPT only    v
5 Meet the admission criteria -> 6 Build -> 7 Generate and verify -> 8 Record
```

Steps 1 to 4 are a written proposal and need no code. Do not create a skill directory before step 5 passes.

## Step 1: State the gap

Write these six lines. If one cannot be written, the proposal is not ready.

| Line | Content |
| --- | --- |
| Responsibility | One sentence, the future registry `responsibility` value. No "and". |
| Trigger | The user request or situation that starts it. |
| Input | What it needs from the caller. |
| Output | The artifact or result it returns, with a completion condition. |
| Authority | What it may change: nothing, documents, source, or external systems. |
| Evidence of need | A real task that the current 29 skills handled badly or could not handle. |

## Step 2: Search what exists

Check all four sources before judging overlap.

1. `node bin/agentic.js registry list` for every skill's responsibility, inputs, outputs, and permissions.
2. The neighbouring-skills table in the [workflow guide](workflow.md#telling-neighbouring-skills-apart).
3. The [consolidation matrix](integration/consolidation-matrix.md). It already records a disposition for every upstream skill that was evaluated. A proposal that matches a REJECT or DEFER row must address the recorded reason.
4. The reference files inside the closest skill, for example `skills/verification/READINESS.md` or `skills/ui-design/design/`. Much capability lives there and not in a top-level skill.

## Step 3: Run the overlap tests

Answer each test against the closest existing skill. Write the answer down.

| Test | Question | If yes |
| --- | --- | --- |
| Trigger | Would the same user request select an existing skill? | Overlap |
| Artifact | Does it produce an artifact an existing skill already produces? | Overlap |
| Authority | Does it change something another owner controls: standards (`setup` and `CODING.md`), design documents (EGM), source (`implementation`, `refactoring`, `migration`, `dependency-upgrade`), release actions (`release`), the delivery loop and its verdict (`codinary`), route selection (`agentic`)? | Overlap |
| Reference | Could it be one reference file loaded by an existing skill on demand? | Not a skill |
| Name | Is it an existing skill under another name or phrasing? | Alias |
| Preference | Is it a communication or style preference with no artifact? | Not a skill |
| Orchestration | Does it choose among skills, sequence delivery steps, or delegate implementation? | Conflicts with `agentic`, which owns routing, or `codinary`, which owns the delivery loop. A skill may call the one neighbour that owns an adjacent step; it may not run a second loop |
| Deletion | If it were deleted next month, would any task lose a capability that no other skill restores? | If no: redundant |

One "overlap" answer is enough to rule out a new skill. Overlapping description keywords also make model-invoked skills compete for selection, which degrades both.

## Step 4: Choose a disposition

Use the same vocabulary as the consolidation matrix.

| Disposition | When | Action |
| --- | --- | --- |
| KEEP | An existing skill already covers it | Close the proposal; point to the skill |
| ENHANCE | Same owner, better guidance | Edit the existing `SKILL.md` or its references |
| COMPOSE | A useful technique that belongs inside an existing owner | Add a reference file or section to that owner |
| ADOPT | Every overlap test is clear and the gap is real | Continue to step 5 |
| REJECT | Competes with an owner or falls outside engineering scope | Record the reason |
| DEFER | Useful, but a precondition is missing, such as licence review, external-system authority, or evidence of need | Record the missing precondition |

A second name for an existing skill is an alias in the registry `aliases` field, never a second directory. `grill-me` resolving to `grilling` is the model. A merged skill follows the same rule: `egm-resolve` and `egm-review-loop` are aliases of `egm-review`, which carries their work as its Resolve and Loop branches.

## Step 5: Meet the admission criteria

ADOPT requires all of these.

1. **Single responsibility.** One sentence, distinct from all existing `responsibility` values.
2. **Distinct trigger.** The description names when to use it and does not match requests that belong to another skill.
3. **Distinct artifact.** Its output is not produced elsewhere.
4. **Bounded authority.** It states what it may change and names the owner it returns to. An owner skill returns results to its caller and never launches delivery; only `codinary` runs the loop.
5. **Honest failure behaviour.** It says what happens when a prerequisite is missing. Missing capability is reported as blocked, never as passed.
6. **Standalone install.** It works when installed alone. Declare real installation prerequisites in `dependencies`; put optional pointers in `relatedSkills`.
7. **Invocation policy chosen.** Skills are model-invoked by default, so that another skill can call them. Set `disable-model-invocation: true` only for a skill that rewrites repository configuration or persists a mode; today that is `setup` and `caveman`. A model-invoked description states its own trigger and names the neighbour that owns the adjacent request, because the description is the only thing that keeps two skills from matching one request. `tests/integration/registry.test.mjs` pins which skills are explicit.
8. **Clean provenance.** Upstream material has a pinned revision, a compatible licence, retained notices, and digest records.

## Step 6: Build

1. Create `skills/<id>/SKILL.md`. The frontmatter `name` must equal `<id>`. Keep the main file short and move depth into sibling reference files that are read on demand. State the completion condition and the boundary with neighbouring owners.
2. Add one entry to [`registry/skills.json`](../registry/skills.json) with all 18 fields. `modelInvoked: false` requires `disable-model-invocation: true` in the frontmatter, and the reverse. Field rules are in the [registry contract](integration/skill-registry.md).
3. Set `bundle: true` only if the skill needs the EGM personas, rubrics, or handoff tooling at runtime.
4. For upstream material, add the licence and notice files to the skill directory and the source and destination digests to [`upstream-provenance.json`](integration/upstream-provenance.json).
5. Add tests next to any script the skill ships.

Do not hand-write `agents/openai.yaml`, `dependencies.txt`, `LICENSE-Agentic.txt`, `aliases.tsv`, marketplace entries, or `bundle/`. They are generated.

## Step 7: Generate and verify

```bash
node scripts/registry.mjs generate
node scripts/registry.mjs check
node scripts/check-provenance.mjs
TEST_BASH=/bin/bash scripts/test-install-skills.sh
npm run test:integration
npm run test:plugins
```

Then, from your clone, install only the new skill into a fresh project and invoke it. The published package does not contain the skill until it is merged:

```bash
node bin/agentic.js skills --target /path/to/fresh-project --agent <harness> --skill <id>
```

Run one request that should select the new skill and one that should select its nearest neighbour. If a model-invoked skill is chosen for the neighbour's request, narrow its description and repeat. The full check list is in [development and verification](development.md#checks).

## Step 8: Record

Update every place that states the skill set, in the same change.

| File | Change |
| --- | --- |
| [`docs/integration/consolidation-matrix.md`](integration/consolidation-matrix.md) | Disposition row with the overlap-test answers |
| [`skills/README.md`](../skills/README.md) | Catalog row |
| [`docs/workflow.md`](workflow.md) | Skill-map row, the step it belongs to, and a neighbouring-skills row if it has a close neighbour |
| [`docs/integration/architecture.md`](integration/architecture.md) | Responsibility table, when a new owner or boundary is introduced |
| `tests/integration/registry.test.mjs` | Expected skill count; the integration suite fails until it is updated |
| `README.md`, [`docs/integration/skill-registry.md`](integration/skill-registry.md), [`architecture.md`](integration/architecture.md), [`consolidation-matrix.md`](integration/consolidation-matrix.md), [`workflow.md`](workflow.md), this page | Skill count in prose |
| `CHANGELOG.md` | Entry under the next version |

KEEP, ENHANCE, COMPOSE, REJECT, and DEFER outcomes are also recorded in the consolidation matrix, so the same proposal is not evaluated twice.

## What is enforced and what is judged

| Enforced by `registry check`, `check-provenance`, and tests | Judged in review |
| --- | --- |
| Unique IDs and aliases in one namespace | Responsibility does not overlap an existing one |
| `skills/` directories match the registry exactly | Trigger does not collide with a neighbour |
| Frontmatter name and invocation policy match the registry | Authority stays with the right owner |
| Dependencies exist, have no cycle, and stay within depth 15 | Dependency edges are real requirements |
| Local Markdown links in skill directories resolve inside the repository | The skill is not better placed as a reference file |
| Generated metadata and bundles are byte-identical | Evidence of need is a real task |
| Recorded provenance destination digests match | Licence compatibility |

The left column cannot detect redundancy. The overlap tests in step 3 are the control for that, and the reviewer of the change must see the written answers.

## Worked examples

**A refactoring skill.** First recorded as COMPOSE. At that time Codinary performed source changes itself and listed refactors as delivery work, so the trigger overlapped and the authority test failed: a second skill would have changed source outside Codinary. The rules existed in `CODING.md` section 19, `code-review` already reported the smells that motivate a refactor, and any missing guidance was to become a Codinary reference file. The proposal was reopened in the single-owner restructure, when Codinary was reduced to a loop that performs no step itself. The step then needed an owner of its own, and behavior-preserving restructure is distinct from the neighbouring steps: `implementation` changes behavior, `migration` moves something deployed, and `codebase-design` chooses the new shape. Its artifact, characterization tests with a contract comparison, is produced nowhere else. Disposition: ADOPT as `refactoring`.

**A pull-request description skill.** Recorded as DEFER in the consolidation matrix because its secondary sources need licence review and no pull-request workflow was needed for the integration. A new proposal must resolve the licence question and show that it only writes a description from existing evidence. It must not open, merge, or close pull requests: those are release actions and belong to `release`, which prepares the commit and pull request in the repository's own format and performs each action only with authorization that names it. A new proposal must also show what it adds beyond that.

**An interface-design skill.** First recorded as COMPOSE. Generating interface code changes source, so the authority test failed for a standalone generative skill, and a critique that runs on the built product overlapped Codinary's reviewer. Design direction and rules were added as Codinary references selected per surface, and the critique became a reviewer pass, with upstream material vendored under its licences. A standalone skill was to be reconsidered only for critiquing mockups in design-only routes that never load Codinary. The proposal was reopened in the single-owner restructure: once Codinary became a loop with single-owner steps, design selection and critique could not stay inside it. The adopted skill keeps the part of the original objection that still holds. It writes design decisions and findings and edits no source, tokens, or design files; the interface code belongs to `implementation`. The references, notices, and upstream licences moved from Codinary to `skills/ui-design/`, and mockup critique in design-only routes is now covered. Disposition: ADOPT as `ui-design`.

**A multi-session planning skill.** First recorded as COMPOSE: its slice and dependency techniques went into a Codinary planning reference (now `skills/implementation/SLICING.md`), and its tracker automation was rejected. That left no owner for decisions that span sessions. The proposal was reopened with the rejected parts removed: repository files by default, tracker writes only on explicit authorization, no branches or commits, and no delivery. Trigger, artifact, and deletion tests were then clear, and it sequences only requirements specialists, never implementation. Disposition: ADOPT as `charting`.

**A front-door router.** An imported router was first rejected because it would have exposed competing commands. The need returned once every skill could call another: descriptions alone then had to keep requests apart. A router that owns only the choice of skill passes the tests: it produces no artifact another skill produces, changes nothing, and delegates no implementation itself. Disposition: ADOPT as `agentic`. Its route table became the single copy, and the matching table left Codinary. Delivery is one route in that table, to `codinary`.

**A shorter name for `diagnosing-bugs`.** Name test: it is an alias. Add `debug` to that entry's `aliases`, regenerate, and create no directory.

## Merging or removing a skill

Apply the deletion test to existing skills when two start to collide. To merge, move the surviving guidance into the owner, keep the retired ID as an alias when users may still type it, delete the directory and registry entry, regenerate, and record the change in the consolidation matrix and `CHANGELOG.md`. The merge of `egm-resolve` and `egm-review-loop` into `egm-review` followed this procedure. Removing an ID without an alias is a breaking change for installed users and needs a [migration note](integration/migration-guide.md).

## Proposal template

```markdown
## Skill proposal: <id>

Responsibility:
Trigger:
Input:
Output and completion condition:
Authority:
Evidence of need:

Closest existing skill:
Overlap tests (trigger / artifact / authority / reference / name / preference / orchestration / deletion):
Disposition: KEEP | ENHANCE | COMPOSE | ADOPT | REJECT | DEFER
Reason:
Invocation policy and why:
Dependencies / related skills:
Upstream source, revision, licence:
```
