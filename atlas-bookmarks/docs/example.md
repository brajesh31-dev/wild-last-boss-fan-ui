# Atlas Bookmarks — Executable demonstration notes

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Add page 12 twice; change page to 2 and add, then remove page 2.

Expected result: One ribbon remains and page 2 precedes page 12 while present.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Blank labels, fractions, out-of-range and duplicate pages reject without adding.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
