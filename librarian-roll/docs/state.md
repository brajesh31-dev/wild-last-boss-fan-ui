# Librarian Roll — State model and invariants

Toggle imaginary librarians through present/late/absent states and compute separate counts.

Five objects store names and status; a three-item state list drives cycle.

The invariant relevant to this panel is: A third activation would cycle Late back to Absent.

Begin with a fresh document. Activate Aster once, Mira twice; export the roll.

Inspect the affected output: Aster is Present, Mira Late; exported second record reflects Late. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `librarian-roll.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
