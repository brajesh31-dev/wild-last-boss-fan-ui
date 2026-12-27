# Screen Lattice — Accessibility observations

Design a decorative paper window lattice with horizontal and vertical divisions and frame width.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#rows` | input | 4  |
| `#cols` | input | 5  |
| `#frame` | input | 3  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Choose 3 rows, 6 columns.

Expected feedback: 18 panes and seven internal lines.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Three native range controls persist; written pane count independent of stroke contrast. Use labeled controls and verify diagram caption remains accessible; no reliance on counting visible panes. Static inspection is not proof of assistive-technology conformance.
