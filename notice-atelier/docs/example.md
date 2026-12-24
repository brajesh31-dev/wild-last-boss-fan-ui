# Notice Atelier — Executable demonstration notes

Compose three fictional noticeboard cards and set compact or roomy spacing for preview.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Pin initial note then Quiet archive, switch Roomy and remove latter.

Expected result: Spacing becomes 18 pixels; note count drops from two to one.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. At three notes or empty fields, addition rejects without changing card list.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
