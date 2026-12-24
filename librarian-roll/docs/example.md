# Librarian Roll — Executable demonstration notes

Toggle imaginary librarians through present/late/absent states and compute separate counts.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Activate Aster once, Mira twice; export the roll.

Expected result: Aster is Present, Mira Late; exported second record reflects Late.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. A third activation would cycle Late back to Absent.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
