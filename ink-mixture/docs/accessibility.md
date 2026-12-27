# Ink Mixture — Accessibility observations

Interpolate between two decorative RGB ink colors with variable blend ratio.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#a` | input | #7a5894  |
| `#b` | input | #b88c44  |
| `#mixing` | input | 50  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Choose black and white and blend 25%, then 100%.

Expected feedback: Hex output is #404040, then #ffffff.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Color fields and percentage range keep focus; hexadecimal code and percent readout support use without identifying hue. Examine focus and visible contrast manually. Static inspection is not proof of assistive-technology conformance.
