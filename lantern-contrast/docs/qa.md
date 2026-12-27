# Lantern Contrast — Regression and review checklist

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Choose white and black, swap, then make both black.

Assert actual result: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors.. Confirm this edge case: Ratio is symmetric under swapping; same color has minimum contrast.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: Inputs drive sRGB-to-linear luminance and a derived ratio.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Native paper/ink hex inputs compute sRGB relative luminance ratio, rounded two decimals display; summary tests raw ratio>=4.5. Swap exchanges appearance, ratio symmetric. No full accessibility certification, actual lighting or physical device.
