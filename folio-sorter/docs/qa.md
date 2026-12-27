# Folio Sorter — Regression and review checklist

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Sort by Age and reverse.

Assert actual result: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably.. Confirm this edge case: Equal sort keys keep original order; reversing affects the comparison, not ties.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: The immutable tuples remain unchanged; a derived sort compares columns and original positions.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Immutable tuples sorted by selected key (title locale, numeric age/pages) and reverse flag. Tie comparator uses original index after sign reversal, preserving original order in either direction. New key retains reverse flag. No actual catalog or astronomical data.
