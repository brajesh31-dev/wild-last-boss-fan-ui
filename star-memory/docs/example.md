# Star Memory — Executable demonstration notes

Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Reveal first and sixth cards; reset.

Expected result: One correct pair and one move, then zero.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Wrong pairs remain displayed until next click; matched cards are disabled.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
