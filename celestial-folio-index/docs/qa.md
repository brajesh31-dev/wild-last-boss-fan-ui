# Celestial Folio Index — Regression and review checklist

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Select Stars, lower Latest folio to 5, then search lyra.

Assert actual result: One matching folio, Lyra note, remains.. Confirm this edge case: A search mismatch yields zero records without removing the underlying eight.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: Static rows carry a section and ordinal; filtering is derived from all three inputs.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Eight fixed invented tuples; trim/lowercase search matches joined title/section/index, section exact and latest maximum conjunctive. Original order, empty results valid. No real celestial data or catalog service.
