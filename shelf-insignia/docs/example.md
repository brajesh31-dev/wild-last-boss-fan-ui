# Shelf Insignia — Executable demonstration notes

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Set start 12, then 99 with four labels, then count one.

Expected result: Invalid range clears previews; one label at LY-99 becomes valid.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
