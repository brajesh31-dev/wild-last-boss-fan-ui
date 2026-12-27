# Manor Lending — State model and invariants

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.

A capacity array and mutable current copies drive derived availability and ledger.

The invariant relevant to this panel is: Return is rejected at full capacity; checkout rejected at zero stock.

Begin with a fresh document. Lend Lyra atlas twice, then return once.

Inspect the affected output: The second checkout is rejected and all six copies become available again. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `manor-lending.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Three fixed invented books copies2/1/3. Lend decrements available if positive, Return increments only below initial maximum. Ledger appends successful action text, rejected action not appended; previous status may persist after new success. No actual lending, identity, transaction or tracking. Native folio select and explicit actions, no disabled guards so inspect status. Count available copies not transactions. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
