# Atlas Itinerary — State model and invariants

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.

Ordered unique station names map fixed durations.

The invariant relevant to this panel is: No station may occur twice; undo drops only latest.

Begin with a fresh document. Add Moon desk twice, add Tea nook, then remove last.

Inspect the affected output: Duplicate rejected; total rises to 25 then back to 15 minutes. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `atlas-itinerary.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Four fixed fictional station labels have mock durations; insertion order defines cumulative sum. Add rejects duplicate station; Undo pops last, disabled empty. Selected station remains after add/remove. Rejected duplicate status persists after success. No route distance, timing guarantee, actual directions, visit planning or reservations.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
