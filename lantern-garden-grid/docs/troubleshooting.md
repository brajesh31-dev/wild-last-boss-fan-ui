# Lantern Garden Grid — Failure isolation

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

**Unexpected result**: Different neighbor colors are accepted; removal decreases count. is the concrete reproduction target. Start from a fresh standalone document and repeat: Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
