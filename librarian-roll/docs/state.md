# Librarian Roll — State model and invariants

Toggle imaginary librarians through present/late/absent states and compute separate counts.

Five objects store names and status; a three-item state list drives cycle.

The invariant relevant to this panel is: A third activation would cycle Late back to Absent.

Begin with a fresh document. Activate Aster once, Mira twice; export the roll.

Inspect the affected output: Aster is Present, Mira Late; exported second record reflects Late. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `librarian-roll.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Five fixed fictional named records cycle Absent→Present→Late→Absent. Reset sets all Absent; explicit local JSON export handler includes records and state, not executed. Held source-only due fixed named franchise runtime. No actual attendance, student/personal records or communication. Generated buttons name state, redraw restores focus by index; fixture uses positional selector, text counts only. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
