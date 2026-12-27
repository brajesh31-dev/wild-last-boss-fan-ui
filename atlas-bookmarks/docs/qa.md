# Atlas Bookmarks — Regression and review checklist

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Add page 12 twice; change page to 2 and add, then remove page 2.

Assert actual result: One ribbon remains and page 2 precedes page 12 while present.. Confirm this edge case: Blank labels, fractions, out-of-range and duplicate pages reject without adding.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: An array stores page/label objects, sorted numerically; remove uses object identity.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Add page integer1–240 and trimmed nonempty label. Duplicate page rejected, duplicate label across separate pages allowed. Rows sorted numeric page; Remove exact page record, Clear all. No saved persistence, export or real records.
