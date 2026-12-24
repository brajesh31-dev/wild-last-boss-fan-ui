# Star Tile Repeat — Failure isolation

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

**Unexpected result**: The first tile is red and mirrored fourth tile references A. is the concrete reproduction target. Start from a fresh standalone document and repeat: Paint master A red and switch Mirror.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Changing pattern does not change the four master colors.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
