# Atlas Bookmarks — Accessibility observations

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#page` | input | 12  |
| `#label` | input | Lyra  |
| `#add` | button | button  |
| `#clear` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Add page 12 twice; change page to 2 and add, then remove page 2.

Expected feedback: One ribbon remains and page 2 precedes page 12 while present.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
