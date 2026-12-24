# Atlas Exhibit Poster — Regression and review checklist

Compose an original event poster with typography, accent and aspect settings, without publishing anything.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Enter Star display, choose Landscape and Teal.

Assert actual result: Preview title updates and summary reads TEAL · LANDSCAPE.. Confirm this edge case: Blank title remains blank; text cannot execute code and no actual publishing occurs.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Native fields drive text and CSS aspect ratio/accent.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
