# Atlas Coordinate Pin — Executable demonstration notes

Place a decorative coordinate marker on a bounded paper grid and mirror its x position.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Set column 4 and row 8; mirror x.

Expected result: Marker moves to abstract (6, 8) at SVG x=130.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Mirroring twice returns the initial column; grid is not geography.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
