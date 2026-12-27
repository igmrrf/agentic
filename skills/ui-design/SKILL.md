---
name: ui-design
description: "Design direction, interface rules, and critique for anything a person sees or operates: screens, components, forms, states, motion, interface copy, on web, iOS, Android, and desktop. Use when the user names ui-design, asks how an interface should look or behave, or asks for a critique of a mockup or a rendered interface. Writing the interface code belongs to implementation."
---

# UI Design

Two branches: **design** decides what the interface should be before it is built, and **critique** judges one that exists. This skill writes design decisions and findings. It edits no source, tokens, or design files.

Skip it for services, workers, libraries, CLIs without a visual surface, and infrastructure: return `ui_design: not applicable` with the reason.

## Design

1. **Decide the scope.** Direction means choosing palette, type, layout, and tone. Use it only when the request leaves those open; extending an existing product means matching it.

   | Change | Design scope | Sources to load |
   | --- | --- | --- |
   | New product surface, page, or flow with no established look | Direction and rules | Direction file and rule file for the surface |
   | New screen or component inside an established design system | Rules only | Project sources, then the rule file for the surface |
   | Behavior or state change inside an existing screen | Rules only, for the touched states | Project sources and [RULES.md](RULES.md) |
   | Copy, validation message, or empty/error state only | Rules only | [RULES.md](RULES.md) |
   | Restyle or redesign requested by the user | Direction and rules | Direction file and rule file for the surface |
   | No visual or interactive change | Not applicable | None |

2. **Select the sources.** Apply the first source that exists and add the later ones only where it is silent.

   1. **The project's own design system.** Tokens, component library, theme files, `DESIGN.md`, brand guidelines, Storybook, a supplied mockup or Figma reference. Read the nearest existing screen and reuse its components, spacing, and states. This source always wins.
   2. **A design skill the user named or the repository instructions require.** Record its name. An installed skill the user did not ask for stays unused.
   3. **The bundled references for each affected surface:**

   | Surface | Direction (only when in scope) | Rules |
   | --- | --- | --- |
   | Web application or site | [design/web-direction.md](design/web-direction.md) | [design/web-interface.md](design/web-interface.md), plus [design/mobile-web.md](design/mobile-web.md) when it is used on phones |
   | iOS and iPadOS, native or cross-platform | Brand through tint, type, motion and content only | [design/ios.md](design/ios.md) |
   | Android, native or cross-platform | Brand through Material theming only | [design/android.md](design/android.md) |
   | Desktop application | Web direction for a web-based shell; otherwise the host platform's conventions | Desktop conventions in [RULES.md](RULES.md), plus the web rules for a web-based shell |
   | Cross-platform mobile | As above for each target | Both mobile files |

   A full-stack change loads the files for every client surface it touches. [RULES.md](RULES.md) applies to every surface. A change that adds or alters motion, a transition, or a gesture also loads [design/motion.md](design/motion.md).

3. **Record the decision** and return it to the caller. In a delivery run these lines go into the brief:

   ```text
   ui_design: applicable | not applicable (<reason>)
   surfaces: <web | ios | android | desktop, each affected one>
   design_scope: direction and rules | rules only
   design_sources: <project sources found>; <named skill, if any>; <bundled files loaded>
   ```

4. **Make the obligations checkable.** Turn each design obligation that matters for this change into an acceptance criterion or a verification check with an observable expectation: a contrast ratio, a keyboard path, the content of an empty state. A directive with no criterion or check is guidance for the builder and cannot fail a review by itself.

Design is done when every affected surface has its sources named and every obligation that matters has a criterion or check.

A caller running a minimal-code mode may skip unrequested direction work and decorative motion. The accessibility floor, form rules, and required states always apply.

## Critique

Read [CRITIQUE.md](CRITIQUE.md). It judges the rendered product, or a supplied mockup, against the selected sources and returns checks and findings to the caller.
