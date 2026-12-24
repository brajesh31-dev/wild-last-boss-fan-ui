# Constellation Curator — Regression and review checklist

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

Assert actual result: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo.. Confirm this edge case: An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The five-slot array stores named stars, with a reversible direction and clone-based history.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
