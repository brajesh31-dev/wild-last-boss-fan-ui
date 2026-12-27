# Reflection Ledger — Accessibility observations

Save dated fictional reflections, filter independently and export the full chronological list.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#date` | input | 2026-12-24  |
| `#note` | textarea | Quiet star reading.  |
| `#save` | button | button  |
| `#search` | input | search  |
| `#export` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Save the initial reflection, search garden, then export.

Expected feedback: Zero visible entries but one saved entry, present in the JSON export.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native date, note and search remain mounted; generated Remove names include note and may duplicate, so use date/row context. Removal rebuilds rows without explicit focus restoration. The export disabled state relates to total, not filtered rows. Static inspection is not proof of assistive-technology conformance.
