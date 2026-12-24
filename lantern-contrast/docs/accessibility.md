# Lantern Contrast — Accessibility observations

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#paper` | input | #f8efda  |
| `#ink` | input | #34264c  |
| `#swap` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Choose white and black, swap, then make both black.

Expected feedback: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
