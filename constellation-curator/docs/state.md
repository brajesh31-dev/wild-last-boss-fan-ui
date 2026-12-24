# Constellation Curator — State model and invariants

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

The five-slot array stores named stars, with a reversible direction and clone-based history.

The invariant relevant to this panel is: An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

Begin with a fresh document. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

Inspect the affected output: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `constellation-curator.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
