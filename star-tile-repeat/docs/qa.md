# Star Tile Repeat — Regression and review checklist

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Paint master A red and switch Mirror.

Assert actual result: The first tile is red and mirrored fourth tile references A.. Confirm this edge case: Changing pattern does not change the four master colors.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The 4-element master array maps sixteen rendered positions through repeat or reflected coordinates.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
