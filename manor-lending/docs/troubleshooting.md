# Manor Lending — Failure isolation

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.

**Unexpected result**: The second checkout is rejected and all six copies become available again. is the concrete reproduction target. Start from a fresh standalone document and repeat: Lend Lyra atlas twice, then return once.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Return is rejected at full capacity; checkout rejected at zero stock.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Three fixed invented books copies2/1/3. Lend decrements available if positive, Return increments only below initial maximum. Ledger appends successful action text, rejected action not appended; previous status may persist after new success. No actual lending, identity, transaction or tracking. Native folio select and explicit actions, no disabled guards so inspect status. Count available copies not transactions. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
