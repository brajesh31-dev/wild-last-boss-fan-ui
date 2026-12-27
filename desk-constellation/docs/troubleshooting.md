# Desk Constellation — Failure isolation

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.

**Unexpected result**: Two scholars remain seated, North becomes empty. is the concrete reproduction target. Start from a fresh standalone document and repeat: Seat Aster North, reject Mira North, seat Mira East, move Aster South.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. A destination occupied by another scholar rejects before old position is cleared.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Four fictional slots, selected host-provided scholar key unique: moving clears prior placement if target empty or same scholar, occupied by other rejects before prior location cleared. Clear selected desk only. Generic JS reads native options; named host HTML excluded strict distribution. No actual student seating, records, navigation or scheduling. Native scholar/desk selectors and explicit assignment/Clear. Fixture uses initial selected key and ordinal values, no fixed named text. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
