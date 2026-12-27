# Desk Constellation — State model and invariants

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.

Four string slots preserve uniqueness by moving the prior assignment.

The invariant relevant to this panel is: A destination occupied by another scholar rejects before old position is cleared.

Begin with a fresh document. Seat Aster North, reject Mira North, seat Mira East, move Aster South.

Inspect the affected output: Two scholars remain seated, North becomes empty. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `desk-constellation.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Four fictional slots, selected host-provided scholar key unique: moving clears prior placement if target empty or same scholar, occupied by other rejects before prior location cleared. Clear selected desk only. Generic JS reads native options; named host HTML excluded strict distribution. No actual student seating, records, navigation or scheduling. Native scholar/desk selectors and explicit assignment/Clear. Fixture uses initial selected key and ordinal values, no fixed named text. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
