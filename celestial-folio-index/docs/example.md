# Celestial Folio Index — Executable demonstration notes

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Select Stars, lower Latest folio to 5, then search lyra.

Expected result: One matching folio, Lyra note, remains.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. A search mismatch yields zero records without removing the underlying eight.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
