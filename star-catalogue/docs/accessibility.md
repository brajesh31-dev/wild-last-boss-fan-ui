# Star Catalogue — Accessibility observations

Filter fictional star motif cards by icon family and rating, with a favorite-only toggle.

The live controls are outlined in [the input contract](../contracts/controls.json).

| Control | Native element | Initial / options |
|---|---|---|
| `#family` | select | All All, Wing, Moon, Star |
| `#rating` | input | 1  |
| `#favorites` | input | checkbox  |

Use Tab to move through controls, arrow keys with native select/range fields, and Enter or Space for native buttons. Browser default behavior changes by control type; test a fresh document and do not trap focus in a custom handler. Favorite Ivory wing, choose Wing, rating 4 and Favorites only; then unfavorite.

Expected feedback: One motif then zero after unfavorite.. When applicable, distinguish the summary from the polite status region. Preserve unique accessible labels for dynamic model buttons, visible focus rings, a legible status and no artwork-only actionable content. Responsive regression checks include 930, 390, and 320 CSS pixels; manual screen-reader and contrast evaluation are still recommended; this is not a certification.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Source-specific keyboard review

Favorite labels and aria-pressed reflect each visible entry. Generated row buttons are replaced with no explicit focus restoration; changing native family/rating/checkbox preserves those controls. Inspect empty state using summary. Static inspection is not proof of assistive-technology conformance.
