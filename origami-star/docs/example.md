# Origami Star — Executable demonstration notes

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Choose eight points and rotate 40 degrees.

Expected result: The polygon has 16 alternating vertices and the summary updates.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. The slider bounds prevent zero radii or invalid counts.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
