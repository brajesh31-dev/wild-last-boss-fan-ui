# Shelf Insignia — Regression and review checklist

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Set start 12, then 99 with four labels, then count one.

Assert actual result: Invalid range clears previews; one label at LY-99 becomes valid.. Confirm this edge case: Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: All outputs derived from three native fields, no persisted state.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Prefix trimmed nonempty, start integer1–99, native count1–12; valid last label<=99. Invalid clears labels and status summary INVALID LABEL RANGE. Two digit formatting with zero pad; labels literal, no official credentials, actual inventory or export.
