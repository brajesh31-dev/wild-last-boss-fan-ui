# Origami Star — Regression and review checklist

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Choose eight points and rotate 40 degrees.

Assert actual result: The polygon has 16 alternating vertices and the summary updates.. Confirm this edge case: The slider bounds prevent zero radii or invalid counts.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: SVG polygon is regenerated from alternating radii and angular offsets.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
