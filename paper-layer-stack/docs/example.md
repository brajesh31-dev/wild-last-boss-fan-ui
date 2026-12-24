# Paper Layer Stack — Executable demonstration notes

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Bring Moon front, set opacity 30, undo.

Expected result: Moon remains front but opacity returns to 65%.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Undo takes cloned layer objects so editing opacity cannot mutate a saved snapshot.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
