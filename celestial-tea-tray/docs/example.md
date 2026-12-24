# Celestial Tea Tray — Executable demonstration notes

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Place Moon in two slots, attempt a third, switch Cloud and place again.

Expected result: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Occupied slots release their token; rejected quota consumes no slot.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
