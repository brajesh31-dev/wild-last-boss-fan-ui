# Star Tile Repeat — State model and invariants

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

The 4-element master array maps sixteen rendered positions through repeat or reflected coordinates.

The invariant relevant to this panel is: Changing pattern does not change the four master colors.

Begin with a fresh document. Paint master A red and switch Mirror.

Inspect the affected output: The first tile is red and mirrored fourth tile references A. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `star-tile-repeat.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Four master colors fill sixteen decorative cells through Repeat or Mirror indexing. Paint updates selected master only, exactly four cells share each master in either pattern. Independent ink input not auto-synced on master selection. Pattern change remaps arrangement without changing colors. No real tile production or export. Native master/ink/pattern selectors and Paint button; read data-master labels and exact count, not color alone. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
