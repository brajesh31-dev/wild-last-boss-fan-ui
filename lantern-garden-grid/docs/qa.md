# Lantern Garden Grid — Regression and review checklist

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

Assert actual result: Different neighbor colors are accepted; removal decreases count.. Confirm this edge case: Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Nine slots store labels; color map determines presentation.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
