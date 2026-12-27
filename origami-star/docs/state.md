# Origami Star — State model and invariants

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.

SVG polygon is regenerated from alternating radii and angular offsets.

The invariant relevant to this panel is: The slider bounds prevent zero radii or invalid counts.

Begin with a fresh document. Choose eight points and rotate 40 degrees.

Inspect the affected output: The polygon has 16 alternating vertices and the summary updates. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `origami-star.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Native point count and inner radius and rotation generate decorative polygon with 2n vertices alternating fixed outer/inner radial values; coordinates rounded two decimals. Rotation affects geometry only, count unaffected. No manufacture, real astronomy, navigation or export. Native ranges and text point/rotation; decorative polygon alone not proof of numeric state. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
