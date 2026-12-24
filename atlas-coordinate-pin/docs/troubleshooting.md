# Atlas Coordinate Pin — Failure isolation

Place a decorative coordinate marker on a bounded paper grid and mirror its x position.

**Unexpected result**: Marker moves to abstract (6, 8) at SVG x=130. is the concrete reproduction target. Start from a fresh standalone document and repeat: Set column 4 and row 8; mirror x.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Mirroring twice returns the initial column; grid is not geography.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
