# Night Garden Gradient — Accessibility observations

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#a` | input | #34264c  |
| `#b` | input | #7a5894  |
| `#c` | input | #b88c44  |
| `#angle` | input | 45  |
| `#stop` | input | 50  |
| `#save` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Set 120 degrees and midpoint 70%; export CSS.

Expected feedback: Summary and CSS export contain matching angle and midpoint.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native colors and ranges persist. Literal CSS and angle/stop readouts support nonvisual inspection; chosen preview may have low contrast. No conformance or color-science claim. Static inspection is not proof of assistive-technology conformance.
