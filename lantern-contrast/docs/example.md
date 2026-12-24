# Lantern Contrast — Executable demonstration notes

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Choose white and black, swap, then make both black.

Expected result: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Ratio is symmetric under swapping; same color has minimum contrast.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
