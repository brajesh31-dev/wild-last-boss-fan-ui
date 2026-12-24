# Star Tile Repeat — Accessibility observations

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#master` | select | 0 A, B, C, D |
| `#ink` | input | #b88c44  |
| `#paint` | button | button  |
| `#pattern` | select | Repeat Repeat, Mirror |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Paint master A red and switch Mirror.

Expected feedback: The first tile is red and mirrored fourth tile references A.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
