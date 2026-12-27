# Constellation Curator — Failure isolation

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

**Unexpected result**: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. is the concrete reproduction target. Start from a fresh standalone document and repeat: Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Fixed named franchise figure/portrait roster with unique decorative star labels. Assign rejects duplicate across different selected figures, accepted even same current star snapshots. Selection itself not in history, assigned selection loads stored star but unassigned preserves current input. Reverse toggles polyline traversal only; Reset snapshots clears assignments and forward direction, Undo restores arrangement/reverse only. Check reports completeness, no real astronomy/navigation. Held source-only names and CSS sprite. Selection buttons restore focus; text summary count/order and check status independent. Fixture uses ordinal selection, no named figure text. [Edge fixture](../tests/edge-state.json). Held source-only in new strict v0.2.0 due named franchise runtime and/or fixed CSS illustration coupling. Historical -code v0.1.0 archive/package remains preserved, no new coordinate or public npm submission.
