# Reflection Ledger — State model and invariants

Save dated fictional reflections, filter independently and export the full chronological list.

An array of date/note pairs is sorted lexicographically by ISO date.

The invariant relevant to this panel is: Empty date or note is rejected; search never alters the data.

Begin with a fresh document. Save the initial reflection, search garden, then export.

Inspect the affected output: Zero visible entries but one saved entry, present in the JSON export. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `reflection-ledger.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Save trims note, requires date and nonempty note, appends the object, sorts by date ascending, clears only note. Duplicates allowed and removed by object identity; case-insensitive text substring filter applies only to note, not date. Summary is visible/total. Export is enabled whenever total is nonzero even if filter hides every entry; existing handler serializes entire array with indentation and newline to a local JSON Blob. New regression never clicks Export. No actual personal records or upload.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
