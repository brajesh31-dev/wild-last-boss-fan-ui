# Lantern Contrast — Regression and review checklist

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Choose white and black, swap, then make both black.

Assert actual result: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors.. Confirm this edge case: Ratio is symmetric under swapping; same color has minimum contrast.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Inputs drive sRGB-to-linear luminance and a derived ratio.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
