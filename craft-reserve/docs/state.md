# Craft Reserve — State model and invariants

Track fictional paper crafting stock and reservation counts separately, respecting available quantity.

The reserved array changes only after range validation; available is capacity minus reserve.

The invariant relevant to this panel is: Reject fractional, zero, oversize and negative resulting quantities.

Begin with a fresh document. Reserve two Paper, reject another twelve, release one.

Inspect the affected output: The total ends at one reserved. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `craft-reserve.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
