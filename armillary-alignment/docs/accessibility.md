# Armillary Alignment — Accessibility observations

Rotate three decorative rings to match their target angle offsets and show alignment tolerance.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#a` | input | 0  |
| `#b` | input | 0  |
| `#c` | input | 0  |
| `#check` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Set rings to 45, 120 and 270, check alignment.

Expected feedback: Three rings match target tolerance.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Persistent ranges and Check retain normal keyboard behavior. Read three degree values and distinct status; old status can disagree after moving any range. No color-only correctness inference. Static inspection is not proof of assistive-technology conformance.
