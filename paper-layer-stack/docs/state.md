# Paper Layer Stack — State model and invariants

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits.

Ordered array reflects stacking; each object stores label, color and opacity.

The invariant relevant to this panel is: Undo takes cloned layer objects so editing opacity cannot mutate a saved snapshot.

Begin with a fresh document. Bring Moon front, set opacity 30, undo.

Inspect the affected output: Moon remains front but opacity returns to 65%. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `paper-layer-stack.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

The local ordered array starts Moon/Wing/Seal at65% opacity. Applying copies current array to undo history then assigns selected layer opacity; Bring front snapshots and moves selected layer to last, even if already front. Each draw offsets layer left/top by index and last name becomes FRONT summary. Undo pops one snapshot of array only; selected layer/range remain unchanged. No actual manufacturing or official seal.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
