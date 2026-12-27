# Shelf Insignia — Failure isolation

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

**Unexpected result**: Invalid range clears previews; one label at LY-99 becomes valid. is the concrete reproduction target. Start from a fresh standalone document and repeat: Set start 12, then 99 with four labels, then count one.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Prefix trimmed nonempty, start integer1–99, native count1–12; valid last label<=99. Invalid clears labels and status summary INVALID LABEL RANGE. Two digit formatting with zero pad; labels literal, no official credentials, actual inventory or export. Native labels/ranges and count, invalid state visibly clears labels. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
