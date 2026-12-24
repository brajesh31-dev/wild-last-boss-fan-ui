# Celestial Tea Tray — Accessibility observations

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#token` | select | Moon Moon, Star, Cloud |
| `#clear` | button | button  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Place Moon in two slots, attempt a third, switch Cloud and place again.

Expected feedback: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
