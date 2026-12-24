# Desk Constellation — Executable demonstration notes

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Seat Aster North, reject Mira North, seat Mira East, move Aster South.

Expected result: Two scholars remain seated, North becomes empty.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. A destination occupied by another scholar rejects before old position is cleared.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
