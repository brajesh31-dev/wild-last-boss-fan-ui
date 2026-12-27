# Celestial Tea Tray — State model and invariants

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

Six strings represent slots; count for a design is derived before placement.

The invariant relevant to this panel is: Occupied slots release their token; rejected quota consumes no slot.

Begin with a fresh document. Place Moon in two slots, attempt a third, switch Cloud and place again.

Inspect the affected output: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `celestial-tea-tray.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Six empty decorative slots, at most two of each selected token. Clicking empty inserts selected token unless cap; occupied click clears regardless selection. Clear empties all, previous status may persist. No beverage, cooking or actual service. Generated Cup buttons name index/token/empty; accepted redraw restores focus. Text count and rejection status separate. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
