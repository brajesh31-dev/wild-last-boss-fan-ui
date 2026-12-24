# Night Garden Gradient — Regression and review checklist

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Set 120 degrees and midpoint 70%; export CSS.

Assert actual result: Summary and CSS export contain matching angle and midpoint.. Confirm this edge case: Stop stays between 10 and 90; color input sanitizes hex.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The CSS expression is derived only from trusted bounded native fields.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
