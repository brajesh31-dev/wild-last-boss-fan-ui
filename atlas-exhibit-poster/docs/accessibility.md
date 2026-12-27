# Atlas Exhibit Poster — Accessibility observations

Compose an original event poster with typography, accent and aspect settings, without publishing anything.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#title` | input | Celestial atlas  |
| `#date` | input | Winter folios  |
| `#theme` | select | Gold Gold, Violet, Teal |
| `#layout` | select | Portrait Portrait, Landscape |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Enter Star display, choose Landscape and Teal.

Expected feedback: Preview title updates and summary reads TEAL · LANDSCAPE.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native text fields and two selects stay mounted. Review line wrapping in both aspect ratios and blank state; date field is free text, not calendar input. Static inspection is not proof of assistive-technology conformance.
