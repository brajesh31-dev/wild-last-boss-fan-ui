# Armillary Alignment — Executable demonstration notes

Rotate three decorative rings to match their target angle offsets and show alignment tolerance.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Set rings to 45, 120 and 270, check alignment.

Expected result: Three rings match target tolerance.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. A difference greater than five degrees fails that ring; values are unrelated to real navigation.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
