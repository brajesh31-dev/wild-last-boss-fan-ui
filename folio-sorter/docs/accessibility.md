# Folio Sorter — Accessibility observations

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#sort` | select | 0 Title, Age, Pages |
| `#dir` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Sort by Age and reverse.

Expected feedback: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
