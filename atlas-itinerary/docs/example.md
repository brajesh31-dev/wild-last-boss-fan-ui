# Atlas Itinerary — Executable demonstration notes

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Add Moon desk twice, add Tea nook, then remove last.

Expected result: Duplicate rejected; total rises to 25 then back to 15 minutes.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. No station may occur twice; undo drops only latest.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
