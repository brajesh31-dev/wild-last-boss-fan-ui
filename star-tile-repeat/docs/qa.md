# Star Tile Repeat — Regression and review checklist

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Paint master A red and switch Mirror.

Assert actual result: The first tile is red and mirrored fourth tile references A.. Confirm this edge case: Changing pattern does not change the four master colors.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: The 4-element master array maps sixteen rendered positions through repeat or reflected coordinates.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Four master colors fill sixteen decorative cells through Repeat or Mirror indexing. Paint updates selected master only, exactly four cells share each master in either pattern. Independent ink input not auto-synced on master selection. Pattern change remaps arrangement without changing colors. No real tile production or export.
