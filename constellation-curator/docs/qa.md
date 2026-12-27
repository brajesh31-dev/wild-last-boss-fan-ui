# Constellation Curator — Regression and review checklist

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

Assert actual result: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo.. Confirm this edge case: An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. This chapter is held from the new strict archive; use authorized source for browser checks. Other eligible chapters may include only exact original JS/CSS, existing audited type-only declarations and metadata/license. Review regressions around the specific state model: The five-slot array stores named stars, with a reversible direction and clone-based history.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Fixed named franchise figure/portrait roster with unique decorative star labels. Assign rejects duplicate across different selected figures, accepted even same current star snapshots. Selection itself not in history, assigned selection loads stored star but unassigned preserves current input. Reverse toggles polyline traversal only; Reset snapshots clears assignments and forward direction, Undo restores arrangement/reverse only. Check reports completeness, no real astronomy/navigation. Held source-only names and CSS sprite.
