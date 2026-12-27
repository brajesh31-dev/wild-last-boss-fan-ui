# Lantern Garden Grid — Regression and review checklist

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

Assert actual result: Different neighbor colors are accepted; removal decreases count.. Confirm this edge case: Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: Nine slots store labels; color map determines presentation.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Nine decorative cells, filling empty inserts selected color if no orthogonal adjacent same color; diagonals allowed, mixed colors adjacent allowed. Clicking occupied clears regardless selected color. Rejected placement no state change; previous status may persist. No physical lighting/real garden.
