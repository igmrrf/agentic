# Design the user interface

Read this file during discovery whenever the change adds or alters something a person sees or operates: a screen, route, component, form, state, style, motion, or interface copy. Skip it for services, workers, libraries, CLIs without a visual surface, and infrastructure, and record `ui_design: not applicable` with the reason in `brief.md`.

Design guidance is selected the same way platform verification is: by the surfaces the change touches and by what the project already provides. It never replaces an acceptance criterion, a repository standard, or a required check.

## 1. Decide whether design work is in scope

| Change | Design scope | Sources to load |
| --- | --- | --- |
| New product surface, page, or flow with no established look | Direction and rules | Direction file and rule file for the surface |
| New screen or component inside an established design system | Rules only | Project sources, then the rule file for the surface |
| Behavior or state change inside an existing screen | Rules only, for the touched states | Project sources and section 4 |
| Copy, validation message, or empty/error state only | Rules only | Section 4 |
| Restyle or redesign requested by the user | Direction and rules | Direction file and rule file for the surface |
| No visual or interactive change | Not applicable | None |

Direction means choosing palette, type, layout and tone. Use it only when the brief leaves those open. Extending an existing product means matching it; a new aesthetic is out of scope unless the user asked for one.

## 2. Select the sources

Apply the first source that exists and add the later ones only where it is silent.

1. **The project's own design system.** Tokens, component library, theme files, `DESIGN.md`, brand guidelines, Storybook, a supplied mockup or Figma reference. Read the nearest existing screen and reuse its components, spacing and states. This source always wins.
2. **A design skill the user named or the repository instructions require.** Load it for the implementer and record its name. Do not pick an installed skill the user did not ask for.
3. **The bundled references for each affected surface:**

| Surface | Direction (only when in scope) | Rules |
| --- | --- | --- |
| Web application or site | [design/web-direction.md](design/web-direction.md) | [design/web-interface.md](design/web-interface.md) |
| iOS and iPadOS, native or cross-platform | Brand through tint, type, motion and content only | [design/ios.md](design/ios.md) |
| Android, native or cross-platform | Brand through Material theming only | [design/android.md](design/android.md) |
| Desktop application | Web direction for a web-based shell; otherwise the host platform's conventions | Section 3, plus the web rules for a web-based shell |
| Cross-platform mobile | As above for each target | Both mobile files |

A full-stack change loads the files for every client surface it touches.

## 3. Desktop conventions

- Follow the host platform's menu, shortcut, window and dialog conventions before inventing controls.
- Every action reachable by pointer is reachable by keyboard, with a visible focus state.
- Support resizing down to the stated minimum window size without clipping or overlap, and respect display scaling.
- Use the system's light and dark appearance and its accent and font settings where the toolkit exposes them.
- Keep destructive actions separate from routine ones and give them confirmation or undo.

## 4. Directives for every surface

These hold regardless of surface. Sources are cited by name so the rule can be checked; wording is Agentic's.

**Structure and clarity**

- Keep the primary action in the same position and with the same name across a flow (WCAG 2.2 3.2.3, 3.2.4).
- Show a selected or current state for navigation, tabs and choices.
- Separate destructive actions from routine ones; confirm only severe actions, prefer undo, and label the button with the action.
- Design the empty, loading, error and permission-denied state of every view that has one. An empty state says what belongs there and how to add it.
- Explain why a control is disabled, or keep it enabled and explain on activation.
- Limit body line length to roughly 45 to 75 characters; never beyond 80 (WCAG 2.2 1.4.8).
- Use tabular figures where numbers are compared in columns.

**Forms**

- Put a visible label above each input. A placeholder is never the label (WCAG 2.2 3.3.2).
- An error names the field, says what went wrong and how to fix it, appears next to the field, and keeps what the person typed (WCAG 2.2 3.3.1, 3.3.3).
- Never ask again for information already given in the same flow (WCAG 2.2 3.3.7).
- Never block paste, and never require a memory or puzzle test to sign in (WCAG 2.2 3.3.8).
- Show progress in a multi-step flow when the number of steps is known.

**Accessibility floor**

- Text contrast at least 4.5:1, or 3:1 for large text; controls and meaningful graphics at least 3:1 (WCAG 2.2 1.4.3, 1.4.11).
- Pointer targets at least 24 by 24 CSS pixels on the web, 44 by 44 points on iOS, 48 by 48 dp on Android (WCAG 2.2 2.5.8 and the platform guidelines). The hit area may be larger than the visible control.
- Every interactive element has a visible focus state that sticky bars do not cover (WCAG 2.2 2.4.7, 2.4.11).
- Everything works by keyboard, and every drag has a non-drag alternative (WCAG 2.2 2.1.1, 2.5.7).
- Status changes are announced to assistive technology (WCAG 2.2 4.1.3).
- Meaning is never carried by color alone.

**Loading and feedback**

- Reserve the final size of late-arriving content so the layout does not shift (Core Web Vitals, cumulative layout shift at most 0.1).
- Acknowledge an action within about 100 ms; show an indicator for waits over about 1 second; show determinate progress and let the person leave for waits over about 10 seconds (response-time limits, Nielsen Norman Group).
- A skeleton matches the layout it stands in for.
- Preserve scroll position and entered state when the person returns to a view.
- Optimistic updates are allowed only with a visible rollback and an error message on failure, and never for payments or irreversible actions.
- Prefetch on intent only for links that change no state.
- Endless lists offer a way to reach the footer and restore position on return.

**Motion**

- Keep interface motion between about 100 and 500 ms, with exits shorter than entrances (Nielsen Norman Group).
- Do not animate actions a person repeats many times a day.
- Provide a reduced or absent variant under the system's reduced-motion setting, and a pause control for motion that runs longer than five seconds (WCAG 2.2 2.2.2, 2.3.3).
- Animate transform and opacity, never layout properties.
- Motion explains a change the person caused. Decorative effects such as magnetic controls, squash and stretch, staggered entrances and morphing buttons are optional polish: add them only when the brief asks for that level of craft, keep the hit area fixed, and never make one the only way to complete an action.

## 5. Record the decision

Write these lines in `brief.md` before delegation:

```text
ui_design: applicable | not applicable (<reason>)
surfaces: <web | ios | android | desktop, each affected one>
design_scope: direction and rules | rules only
design_sources: <project sources found>; <named skill, if any>; <bundled files loaded>
```

Turn the design obligations that matter for this change into acceptance criteria or verification-matrix rows, each with an observable expectation, for example a contrast ratio, a keyboard path, or the content of an empty state. A directive with no criterion or check is guidance for the implementer and cannot fail the review by itself.

## 6. Who reads what

- **Implementer and fixer** read the sources listed in `design_sources` before writing interface code, and state in the handoff which were applied and where the project's own system overrode a bundled rule.
- **Reviewer** reads [ui-critique.md](ui-critique.md) and the same rule files, and judges the running product.
- **Orchestrator** selects sources and writes the brief lines. It does not design.

`lazy` mode may skip unrequested direction work and decorative motion. It never skips the accessibility floor, form rules, or required states.
