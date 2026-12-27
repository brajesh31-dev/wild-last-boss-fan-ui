# Atlas Itinerary — Accessibility observations

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#stop` | select | Moon desk Moon desk, Wing gallery, Tea nook, Star prints |
| `#add` | button | button  |
| `#undo` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Add Moon desk twice, add Tea nook, then remove last.

Expected feedback: Duplicate rejected; total rises to 25 then back to 15 minutes.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Native station select, Add and Remove last remain, and summary/total are independent written outputs. Undo disabled empty, duplicate rejection unchanged. Recheck status and totals separately. Static inspection is not proof of assistive-technology conformance.
