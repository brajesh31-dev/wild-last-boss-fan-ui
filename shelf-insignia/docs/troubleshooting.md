# Shelf Insignia — Failure isolation

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

**Unexpected result**: Invalid range clears previews; one label at LY-99 becomes valid. is the concrete reproduction target. Start from a fresh standalone document and repeat: Set start 12, then 99 with four labels, then count one.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
