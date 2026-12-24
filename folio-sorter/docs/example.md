# Folio Sorter — Executable demonstration notes

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Sort by Age and reverse.

Expected result: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Equal sort keys keep original order; reversing affects the comparison, not ties.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
