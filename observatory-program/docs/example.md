# Observatory Program — Executable demonstration notes

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

Expected result: Two accepted windows fill four slots and clear restores availability.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Overlap and out-of-bounds length reject without overwriting slots.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
