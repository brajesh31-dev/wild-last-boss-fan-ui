# Armillary Alignment — Regression and review checklist

Rotate three decorative rings to match their target angle offsets and show alignment tolerance.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Set rings to 45, 120 and 270, check alignment.

Assert actual result: Three rings match target tolerance.. Confirm this edge case: A difference greater than five degrees fails that ring; values are unrelated to real navigation.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Three slider values map SVG ellipse transformations; targets fixed.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
