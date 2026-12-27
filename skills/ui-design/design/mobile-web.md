# Mobile web

Rules for a web interface used in a phone browser or an installed web app. They add to [web-interface.md](web-interface.md), which already covers safe-area insets, `touch-action: manipulation`, overscroll containment, and zoom. Wording is Agentic's. The project's own design system overrides them where it speaks.

- Size full-height layouts with `dvh` so they track the browser's collapsing bars, or `svh` where the layout must not resize as they move. `100vh` overflows behind the bars.
- Set `viewport-fit=cover` in the viewport meta tag before relying on safe-area insets, and keep fixed bottom bars clear of the home indicator.
- Give inputs a font size of at least 16 px. Smaller text makes iOS zoom the page on focus.
- Keep the focused field and the primary action visible while the on-screen keyboard is open.
- On a horizontally swipeable area, set `touch-action: pan-y` so vertical scrolling still works.
- Nothing is reachable by hover alone. Hover styles follow the gating rule in [motion.md](motion.md).
- Pressed state appears on touch down, not after the tap completes.
- Verify on a real phone in the platform's default browser. Desktop emulation does not reproduce browser bars, the keyboard, safe areas, or touch timing; when no phone is available the check is `blocked`, as `verification` defines.
