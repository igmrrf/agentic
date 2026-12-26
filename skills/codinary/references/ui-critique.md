# Critique the user interface

The reviewer and release reviewer read this file when `brief.md` records `ui_design: applicable`. It adds a design critique to the independent review. It adds no separate report and no extra fix cycle: every result goes into `review-<n>.json` under the existing contract in [roles.md](roles.md).

Judge the running product. Screenshots, interaction and logs come from the platform checks in [platform-verification.md](platform-verification.md). Source reading supports a finding; it does not replace seeing the interface.

## 1. Check capability first

| Capability | Missing means |
| --- | --- |
| Launch the product and capture screenshots | Visual passes are `blocked`; state the prerequisite |
| Interact by keyboard and pointer | Interaction passes are `blocked` |
| Read images | Visual passes are `blocked`; markup-only passes still run |
| Assistive-technology or contrast tooling | Affected checks are `blocked` unless a computed value from source settles them |

Never mark a pass as `pass` from source alone when it needs the rendered interface. A device or host only the user can operate follows the attributed human evidence protocol in [verification.md](verification.md).

## 2. Run the passes

Run every pass that applies to the changed surfaces. Limit the critique to what the change added or altered, plus anything it visibly broke.

| Pass | Reference | Needs |
| --- | --- | --- |
| Fidelity to the selected sources | The `design_sources` listed in the brief; the project's own system first | Rendered |
| Directives for every surface | [ui-design.md](ui-design.md) section 4 | Rendered and markup |
| Surface rules | [design/web-interface.md](design/web-interface.md), [design/ios.md](design/ios.md), [design/android.md](design/android.md), or section 3 of ui-design.md | Rendered and markup |
| Usability heuristics | [design/critique-heuristics.md](design/critique-heuristics.md) | Rendered |
| Cognitive load and personas | [design/critique-load-personas.md](design/critique-load-personas.md); choose two or three personas that fit the interface | Rendered |
| States | Empty, loading, error, permission-denied, long content, narrow viewport, dark appearance, large text | Rendered |

Heuristic scores and persona walk-throughs are working notes for `review-<n>.md`. Only concrete, reproducible observations become findings.

## 3. Write results into the review

**Checks.** Record each executed pass as a check with `kind: "visual"` for rendered inspection or `kind: "readiness"` for accessibility and usability assessment, linked to the criteria it covers, with exact steps, target, build, expected and actual observation, and evidence paths.

**Findings.** Use Codinary's severity scale and classify by actual impact:

| Observation | Severity |
| --- | --- |
| A person cannot complete the changed journey, or loses data, because of the interface | critical |
| An acceptance criterion about the interface is unmet; a keyboard or assistive-technology user is blocked; a required state is missing | high |
| A measurable rule is broken on the changed surface: contrast, target size, focus visibility, label, error content, layout shift, reduced motion | medium |
| Taste, polish, optional motion, or a heuristic score with no concrete failure | low |

A finding names the screen and element, the rule or criterion with its source, a reproducible trigger, the observed result, and the evidence file. Give the smallest change that would satisfy the rule; do not redesign.

**Scope.** A defect in an untouched screen is `out_of_scope` and reported separately. A deviation from a bundled rule that follows the project's own design system is not a finding.

## 4. What this critique does not do

- It does not edit source, tokens or design files.
- It does not issue a verdict of its own. The review verdict is computed from findings and checks as before.
- It does not turn aesthetic preference into a blocking defect. Low findings stay low.
- It does not reset or extend the two-fix budget.
- It does not stand in for a full accessibility audit; it covers the changed surface against the stated rules.
