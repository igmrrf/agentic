# Motion

Decisions and implementation rules for interface motion, on top of the Motion directives in [RULES.md](../RULES.md). Wording is Agentic's. The project's own motion tokens and components override every value here; the numbers are starting points, not requirements.

The design branch uses the decision sections. The implementer reads the implementation sections. The critique branch uses the review section.

## Decide whether to animate

Name the purpose first. Motion earns its place by doing one of these: showing where something came from or went, confirming that an action registered, linking a cause to its effect, or softening a change that would otherwise jar. Motion with none of these is decoration and falls under the optional-polish directive.

Then weigh how often a person sees it.

| Frequency | Examples | Motion |
| --- | --- | --- |
| Many times a session | Keyboard shortcuts, command palette, typing, list navigation | None |
| Often | Hover, tab switch, menu open | Minimal: colour or opacity, well under 200 ms |
| Occasionally | Dialog, drawer, toast, page transition | Standard |
| Rarely or once | Onboarding, first-run, completion of a long task | May be expressive when the brief asks for it |

An action started from the keyboard is not animated: the person is already ahead of the animation.

## Easing

| Situation | Curve |
| --- | --- |
| Element enters or exits | Ease-out: fast start, so the interface feels immediate |
| Element moves or resizes while staying on screen | Ease-in-out |
| Hover and colour change | The default ease, short |
| Continuous motion: spinner, progress, marquee | Linear |

Ease-in on interface elements reads as lag, because the slow part comes first. The named CSS keywords are mild; a project that wants a crisper feel defines its own curve tokens once and reuses them.

## Duration

| Element | Starting range |
| --- | --- |
| Press and toggle feedback | 100 to 160 ms |
| Tooltip, small popover | 125 to 200 ms |
| Dropdown, select, menu | 150 to 250 ms |
| Dialog, drawer, sheet | 200 to 500 ms |

Most interface motion stays under 300 ms. Larger elements and longer distances take the upper end. A tooltip waits before its first appearance, then shows at once while the pointer moves between neighbours.

## Springs

Use a spring where motion can be interrupted or is driven by a gesture: a drag, a sheet, anything a person can reverse midway. A spring keeps the current velocity when its target changes; a timed curve restarts. Keep bounce at or near zero for interface elements, and allow it only on release of a drag that carried momentum.

## Origin and physicality

- An element grows from what opened it. A popover or menu scales from its trigger; a dialog, which has no single trigger position, scales from its centre.
- Never scale from zero. Start near 0.95 with opacity, so the element appears to arrive and not to inflate.
- An exit retraces the entrance toward where the element came from.
- Pressed controls give feedback at once, for example a slight scale down, with the hit area unchanged.
- State that can change midway uses a transition that retargets, not a keyframe sequence that restarts.
- Stagger is decorative: keep the step short and cap the total so the last item is not late.

## Hover, touch, and gestures

- Hover effects apply only where the device has hover and a fine pointer. On touch, hover styles stick after a tap.
- A dragged element follows the pointer one to one. Release decides by velocity as well as distance, so a quick flick counts.
- Past a boundary, resist progressively; do not stop dead.
- Every gesture keeps its non-gesture alternative, per the accessibility floor.
- On native platforms, haptics mark a meaningful change of state: a selection, a snap, success, an error. Never use them as decoration, and follow the system setting.

## Reduced motion

Under the system's reduced-motion setting, remove movement, scaling, and parallax. Opacity and colour changes that help a person follow the change may stay. Reduced does not have to mean none.

## Implementation: web

- Animate `transform` and `opacity`. `clip-path` is acceptable for reveals. Layout properties are not animated.
- Use the simplest tool that works: a CSS transition for a change between two states, keyframes for a fixed sequence or loop, and the project's existing animation library for gestures, springs, layout change, and orchestration. Add no animation dependency for what CSS already does.
- Name the transitioned properties. Never `transition: all`.
- Gate hover styles with `@media (hover: hover) and (pointer: fine)`.
- Set `transform-origin` to the trigger for anchored elements.
- An exit animation needs the element to stay mounted until it finishes.
- During a drag, write the transform on the element itself. Changing a custom property on an ancestor restyles every descendant on each frame.
- Use `will-change` only on an element about to animate, and remove it afterwards.
- Check whether the library runs the animation on the compositor or on the main thread. Main-thread animation stutters while the page is busy.

## Implementation: React Native

- Drive every per-frame value on the UI thread: shared values and worklets, or the native driver. Never drive a frame through component state.
- The native driver animates transform and opacity only. Layout change uses the animation library's layout transitions.
- Handle gestures with the gesture library that runs on the UI thread, wired to the same shared values.
- Read the system reduced-motion setting and apply the reduced variant.
- Trigger haptics through the platform API the project already uses.
- Judge the result in a release build on a real device. Development builds are slower and misrepresent timing.

## Review

Flag these on the changed surface. Severity follows the table in [CRITIQUE.md](../CRITIQUE.md): a missing reduced-motion variant is measurable; the rest are polish unless they block the journey.

- Motion on an action repeated many times a session, or on a keyboard-initiated action
- Ease-in on an entering or exiting element
- Scale from zero, or growth from the wrong origin
- Duration over 300 ms on a frequently seen element
- Hover effect that sticks on touch
- A layout property animated
- Motion that cannot be interrupted, or restarts when retargeted
- No reduced-motion variant

Check feel by operating it, not by reading it: play it at reduced speed and step through frames; interrupt it midway; repeat the action quickly ten times; then run it on the slowest target device. An animation that is pleasant once and tiring by the tenth repetition is too slow or should not exist.
