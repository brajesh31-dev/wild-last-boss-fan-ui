# Origami Star — Regression and review checklist

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Choose eight points and rotate 40 degrees.

Assert actual result: The polygon has 16 alternating vertices and the summary updates.. Confirm this edge case: The slider bounds prevent zero radii or invalid counts.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: SVG polygon is regenerated from alternating radii and angular offsets.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Native point count and inner radius and rotation generate decorative polygon with 2n vertices alternating fixed outer/inner radial values; coordinates rounded two decimals. Rotation affects geometry only, count unaffected. No manufacture, real astronomy, navigation or export.
