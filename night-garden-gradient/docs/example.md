# Night Garden Gradient — Executable demonstration notes

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Set 120 degrees and midpoint 70%; export CSS.

Expected result: Summary and CSS export contain matching angle and midpoint.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Stop stays between 10 and 90; color input sanitizes hex.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
