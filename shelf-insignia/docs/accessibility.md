# Shelf Insignia — Accessibility observations

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#prefix` | input | LY  |
| `#start` | input | 1  |
| `#count` | input | 4  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Set start 12, then 99 with four labels, then count one.

Expected feedback: Invalid range clears previews; one label at LY-99 becomes valid.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
