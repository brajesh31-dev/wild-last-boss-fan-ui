# Observatory Program — Accessibility observations

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#activity` | select | Star prints Star prints, Tea break, Atlas reading |
| `#start` | select | 0 18:00, 18:15, 18:30, 18:45 |
| `#length` | input | 2  |
| `#add` | button | button  |
| `#clear` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

Expected feedback: Two accepted windows fill four slots and clear restores availability.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
