# Constellation Tags — Accessibility observations

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#clear` | button | button  |
| `#save` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

Expected feedback: Only three unique tags are saved; removing Moon leaves two.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
