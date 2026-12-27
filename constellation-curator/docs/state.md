# Constellation Curator — State model and invariants

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

The five-slot array stores named stars, with a reversible direction and clone-based history.

The invariant relevant to this panel is: An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

Begin with a fresh document. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

Inspect the affected output: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `constellation-curator.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Fixed named franchise figure/portrait roster with unique decorative star labels. Assign rejects duplicate across different selected figures, accepted even same current star snapshots. Selection itself not in history, assigned selection loads stored star but unassigned preserves current input. Reverse toggles polyline traversal only; Reset snapshots clears assignments and forward direction, Undo restores arrangement/reverse only. Check reports completeness, no real astronomy/navigation. Held source-only names and CSS sprite. Selection buttons restore focus; text summary count/order and check status independent. Fixture uses ordinal selection, no named figure text. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
