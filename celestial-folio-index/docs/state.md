# Celestial Folio Index — State model and invariants

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.

Static rows carry a section and ordinal; filtering is derived from all three inputs.

The invariant relevant to this panel is: A search mismatch yields zero records without removing the underlying eight.

Begin with a fresh document. Select Stars, lower Latest folio to 5, then search lyra.

Inspect the affected output: One matching folio, Lyra note, remains. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `celestial-folio-index.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Eight fixed invented tuples; trim/lowercase search matches joined title/section/index, section exact and latest maximum conjunctive. Original order, empty results valid. No real celestial data or catalog service. Native input events for all three; inspect visible count and first row rather than assuming filter clears search. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
