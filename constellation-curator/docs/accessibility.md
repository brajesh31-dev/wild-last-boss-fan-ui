# Constellation Curator — Accessibility observations

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#star` | select | Lyra Lyra, Vela, Carina, Cygnus, Draco |
| `#assign` | button | button  |
| `#undo` | button | button  |
| `#reverse` | button | button  |
| `#check` | button | button  |
| `#reset` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

Expected feedback: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
