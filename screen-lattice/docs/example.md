# Screen Lattice — Executable demonstration notes

Design a decorative paper window lattice with horizontal and vertical divisions and frame width.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Choose 3 rows, 6 columns.

Expected result: 18 panes and seven internal lines.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Inputs enforce two to eight subdivisions; outer perimeter remains one rect.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
