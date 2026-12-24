# Star Tile Repeat — Executable demonstration notes

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Paint master A red and switch Mirror.

Expected result: The first tile is red and mirrored fourth tile references A.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Changing pattern does not change the four master colors.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
