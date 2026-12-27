# Atlas Coordinate Pin — State model and invariants

Place a decorative coordinate marker on a bounded paper grid and mirror its x position.

Inputs constrained 0–10; render offset +10 and multiply by 20.

The invariant relevant to this panel is: Mirroring twice returns the initial column; grid is not geography.

Begin with a fresh document. Set column 4 and row 8; mirror x.

Inspect the affected output: Marker moves to abstract (6, 8) at SVG x=130. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `atlas-coordinate-pin.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

A fixed illustrative square has 11 horizontal and 11 vertical SVG lines, with 0–10 inputs mapping to local drawing units. Mirror replaces x with10−x only, so twice restores it and midpoint5 stays. y unaffected. No geography, location records, navigation or targeting; no actual map data.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
