# Celestial Tea Tray — Failure isolation

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

**Unexpected result**: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. is the concrete reproduction target. Start from a fresh standalone document and repeat: Place Moon in two slots, attempt a third, switch Cloud and place again.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Occupied slots release their token; rejected quota consumes no slot.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Six empty decorative slots, at most two of each selected token. Clicking empty inserts selected token unless cap; occupied click clears regardless selection. Clear empties all, previous status may persist. No beverage, cooking or actual service. Generated Cup buttons name index/token/empty; accepted redraw restores focus. Text count and rejection status separate. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
