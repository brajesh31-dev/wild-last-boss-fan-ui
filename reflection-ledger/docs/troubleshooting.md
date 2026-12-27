# Reflection Ledger — Failure isolation

Save dated fictional reflections, filter independently and export the full chronological list.

**Unexpected result**: Zero visible entries but one saved entry, present in the JSON export. is the concrete reproduction target. Start from a fresh standalone document and repeat: Save the initial reflection, search garden, then export.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Empty date or note is rejected; search never alters the data.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Save trims note, requires date and nonempty note, appends the object, sorts by date ascending, clears only note. Duplicates allowed and removed by object identity; case-insensitive text substring filter applies only to note, not date. Summary is visible/total. Export is enabled whenever total is nonzero even if filter hides every entry; existing handler serializes entire array with indentation and newline to a local JSON Blob. New regression never clicks Export. No actual personal records or upload.
