# Notice Atelier — Accessibility observations

Compose three fictional noticeboard cards and set compact or roomy spacing for preview.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#headline` | input | Atlas club  |
| `#body` | textarea | Pens and paper at noon.  |
| `#add` | button | button  |
| `#layout` | select | Compact Compact, Roomy |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Pin initial note then Quiet archive, switch Roomy and remove latter.

Expected feedback: Spacing becomes 18 pixels; note count drops from two to one.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Generated Remove buttons include the title but duplicates share labels; use card context to identify the correct row. Replacing all cards loses generated focus without explicit restoration. Native persistent layout and Pin note controls stay in the DOM. Static inspection is not proof of assistive-technology conformance.
