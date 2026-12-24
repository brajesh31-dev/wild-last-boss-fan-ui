# Constellation Curator — Failure isolation

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

**Unexpected result**: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. is the concrete reproduction target. Start from a fresh standalone document and repeat: Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
