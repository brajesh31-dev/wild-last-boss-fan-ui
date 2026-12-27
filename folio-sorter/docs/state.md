# Folio Sorter — State model and invariants

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

The immutable tuples remain unchanged; a derived sort compares columns and original positions.

The invariant relevant to this panel is: Equal sort keys keep original order; reversing affects the comparison, not ties.

Begin with a fresh document. Sort by Age and reverse.

Inspect the affected output: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `folio-sorter.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Immutable tuples sorted by selected key (title locale, numeric age/pages) and reverse flag. Tie comparator uses original index after sign reversal, preserving original order in either direction. New key retains reverse flag. No actual catalog or astronomical data. Read ordered cards and summary direction, not just first row; use exact numeric-valued select. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
