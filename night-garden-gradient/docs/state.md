# Night Garden Gradient — State model and invariants

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint.

The CSS expression is derived only from trusted bounded native fields.

The invariant relevant to this panel is: Stop stays between 10 and 90; color input sanitizes hex.

Begin with a fresh document. Set 120 degrees and midpoint 70%; export CSS.

Inspect the affected output: Summary and CSS export contain matching angle and midpoint. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `night-garden-gradient.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
