# Celestial Folio Index — Failure isolation

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.

**Unexpected result**: One matching folio, Lyra note, remains. is the concrete reproduction target. Start from a fresh standalone document and repeat: Select Stars, lower Latest folio to 5, then search lyra.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. A search mismatch yields zero records without removing the underlying eight.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
