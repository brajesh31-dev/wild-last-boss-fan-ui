# Lantern Garden Grid — State model and invariants

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

Nine slots store labels; color map determines presentation.

The invariant relevant to this panel is: Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

Begin with a fresh document. Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

Inspect the affected output: Different neighbor colors are accepted; removal decreases count. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `lantern-garden-grid.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Nine decorative cells, filling empty inserts selected color if no orthogonal adjacent same color; diagonals allowed, mixed colors adjacent allowed. Clicking occupied clears regardless selected color. Rejected placement no state change; previous status may persist. No physical lighting/real garden. Generated buttons include cell and color/empty, accepted click focus restored; summary count and rejection text. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
