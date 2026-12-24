# Ink Mixture — Regression and review checklist

Interpolate between two decorative RGB ink colors with variable blend ratio.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Choose black and white and blend 25%, then 100%.

Assert actual result: Hex output is #404040, then #ffffff.. Confirm this edge case: Endpoints equal their chosen color; fractional channels round to integers.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Hex is converted to channels then linearly interpolated in RGB coordinates.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
