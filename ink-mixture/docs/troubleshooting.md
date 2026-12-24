# Ink Mixture — Failure isolation

Interpolate between two decorative RGB ink colors with variable blend ratio.

**Unexpected result**: Hex output is #404040, then #ffffff. is the concrete reproduction target. Start from a fresh standalone document and repeat: Choose black and white and blend 25%, then 100%.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Endpoints equal their chosen color; fractional channels round to integers.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
