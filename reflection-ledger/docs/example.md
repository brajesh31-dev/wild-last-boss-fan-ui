# Reflection Ledger — Executable demonstration notes

Save dated fictional reflections, filter independently and export the full chronological list.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Save the initial reflection, search garden, then export.

Expected result: Zero visible entries but one saved entry, present in the JSON export.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Empty date or note is rejected; search never alters the data.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
