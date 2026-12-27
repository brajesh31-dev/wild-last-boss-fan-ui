# Atlas Coordinate Pin — Accessibility observations

Place a decorative coordinate marker on a bounded paper grid and mirror its x position.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#x` | input | 2  |
| `#y` | input | 3  |
| `#mirror` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Set column 4 and row 8; mirror x.

Expected feedback: Marker moves to abstract (6, 8) at SVG x=130.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native labeled ranges and Mirror button persist; written coordinate pair conveys current toy position. No mouse-only manipulation or actual map interaction. Static inspection is not proof of assistive-technology conformance.
