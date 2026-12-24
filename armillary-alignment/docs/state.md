# Armillary Alignment — State model and invariants

Rotate three decorative rings to match their target angle offsets and show alignment tolerance.

Three slider values map SVG ellipse transformations; targets fixed.

The invariant relevant to this panel is: A difference greater than five degrees fails that ring; values are unrelated to real navigation.

Begin with a fresh document. Set rings to 45, 120 and 270, check alignment.

Inspect the affected output: Three rings match target tolerance. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `armillary-alignment.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
