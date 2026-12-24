# Screen Lattice — Failure isolation

Design a decorative paper window lattice with horizontal and vertical divisions and frame width.

**Unexpected result**: 18 panes and seven internal lines. is the concrete reproduction target. Start from a fresh standalone document and repeat: Choose 3 rows, 6 columns.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Inputs enforce two to eight subdivisions; outer perimeter remains one rect.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
