# Craft Reserve — State model and invariants

Track fictional paper crafting stock and reservation counts separately, respecting available quantity.

The reserved array changes only after range validation; available is capacity minus reserve.

The invariant relevant to this panel is: Reject fractional, zero, oversize and negative resulting quantities.

Begin with a fresh document. Reserve two Paper, reject another twelve, release one.

Inspect the affected output: The total ends at one reserved. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `craft-reserve.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

The three fixed fictional stock categories begin at zero reserved, with abstract capacities Paper12, Ribbon6, Stamps4. The numeric value must be an integer1–12 and the resulting selected count within bounds. Reserve and Release are exact opposite changes, never partial fulfillment; total is sum of current reserved values. Blank becomes zero and rejects; invalid operation writes status which persists after success. No actual purchases or inventory reservations.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
