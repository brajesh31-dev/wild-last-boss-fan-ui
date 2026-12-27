# Moon Calligraphy — Accessibility observations

Compose plain-text calligraphy with writing mode, paper tone and a bounded font size.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#words` | input | Quiet moon  |
| `#direction` | select | horizontal-tb Horizontal, Vertical |
| `#size` | input | 24  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Switch vertical and set size 33.

Expected feedback: The actual text writing-mode becomes vertical-rl with size 33.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native labeled text, direction select and size range persist, including when text is empty. Evaluate vertical layout at zoom and narrow viewport; visible readout orientation/size is separate from text. Static inspection is not proof of assistive-technology conformance.
