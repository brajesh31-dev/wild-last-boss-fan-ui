# Paper Layer Stack — Accessibility observations

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#layer` | select | Moon Moon, Wing, Seal |
| `#opacity` | input | 65  |
| `#apply` | button | button  |
| `#front` | button | button  |
| `#undo` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Bring Moon front, set opacity 30, undo.

Expected feedback: Moon remains front but opacity returns to 65%.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

The native select and range persist across all operations, and the Undo button is disabled when history empty. Read ordered textual layer cards, not only translucent overlap; after undo verify range value separately from restored applied opacity. Static inspection is not proof of assistive-technology conformance.
