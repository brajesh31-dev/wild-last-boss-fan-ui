# Manor Lending — Failure isolation

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.

**Unexpected result**: The second checkout is rejected and all six copies become available again. is the concrete reproduction target. Start from a fresh standalone document and repeat: Lend Lyra atlas twice, then return once.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Return is rejected at full capacity; checkout rejected at zero stock.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
