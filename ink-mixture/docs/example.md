# Ink Mixture — Executable demonstration notes

Interpolate between two decorative RGB ink colors with variable blend ratio.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Choose black and white and blend 25%, then 100%.

Expected result: Hex output is #404040, then #ffffff.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Endpoints equal their chosen color; fractional channels round to integers.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
