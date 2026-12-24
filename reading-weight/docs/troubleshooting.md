# Reading Weight — Failure isolation

Track three fictional readings by completed pages and calculate a weighted total rather than average percentages.

**Unexpected result**: Thirty-five pages of the total one hundred are marked. is the concrete reproduction target. Start from a fresh standalone document and repeat: Finish Short atlas and read 15 pages of Journal.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Ranges keep progress between zero and each book length.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
