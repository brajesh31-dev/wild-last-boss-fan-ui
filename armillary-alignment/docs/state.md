# Armillary Alignment — State model and invariants

Rotate three decorative rings to match their target angle offsets and show alignment tolerance.

Three slider values map SVG ellipse transformations; targets fixed.

The invariant relevant to this panel is: A difference greater than five degrees fails that ring; values are unrelated to real navigation.

Begin with a fresh document. Set rings to 45, 120 and 270, check alignment.

Inspect the affected output: Three rings match target tolerance. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `armillary-alignment.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Three independent decorative ellipse rotations use native ranges; summary displays exact chosen degree strings. Check counts those within inclusive absolute ±5 relative to fixed toy targets. No circular wrap or real astronomical measurement. Changing ranges redraws summary but not earlier Check message; recheck deliberately. This is a local symbolic visual puzzle, not navigation, tracking or instrument calibration.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
