# Craft Reserve — Executable demonstration notes

Track fictional paper crafting stock and reservation counts separately, respecting available quantity.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Reserve two Paper, reject another twelve, release one.

Expected result: The total ends at one reserved.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Reject fractional, zero, oversize and negative resulting quantities.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
