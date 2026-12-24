# Manor Lending — Executable demonstration notes

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Lend Lyra atlas twice, then return once.

Expected result: The second checkout is rejected and all six copies become available again.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Return is rejected at full capacity; checkout rejected at zero stock.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
