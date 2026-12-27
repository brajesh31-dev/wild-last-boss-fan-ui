# Moon Phase Dial — Accessibility observations

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#step` | input | 0  |
| `#scale` | input | 75  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Select step 4 and scale 90.

Expected feedback: Full is displayed and circle radius equals 90.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Two persistent ranges provide native keyboard adjustment, textual name and count do not require interpreting shadow. Keep single isolated document because local clip-path identifier and script IDs must remain unique. Static inspection is not proof of assistive-technology conformance.
