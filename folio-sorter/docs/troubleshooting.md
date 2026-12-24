# Folio Sorter — Failure isolation

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

**Unexpected result**: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. is the concrete reproduction target. Start from a fresh standalone document and repeat: Sort by Age and reverse.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Equal sort keys keep original order; reversing affects the comparison, not ties.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
