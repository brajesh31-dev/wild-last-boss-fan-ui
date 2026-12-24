# Reflection Ledger — State model and invariants

Save dated fictional reflections, filter independently and export the full chronological list.

An array of date/note pairs is sorted lexicographically by ISO date.

The invariant relevant to this panel is: Empty date or note is rejected; search never alters the data.

Begin with a fresh document. Save the initial reflection, search garden, then export.

Inspect the affected output: Zero visible entries but one saved entry, present in the JSON export. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `reflection-ledger.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
