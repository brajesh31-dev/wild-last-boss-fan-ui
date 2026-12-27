# Craft Reserve — Accessibility observations

Track fictional paper crafting stock and reservation counts separately, respecting available quantity.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#stock` | select | Paper Paper, Ribbon, Stamps |
| `#qty` | input | 2  |
| `#reserve` | button | button  |
| `#release` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Reserve two Paper, reject another twelve, release one.

Expected feedback: The total ends at one reserved.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native stock select and numeric input remain mounted; tab to Reserve or Release, activate with Space/Enter and inspect per-category available/reserved text. Rejected action leaves previous total unchanged; the status is separate. Static inspection is not proof of assistive-technology conformance.
