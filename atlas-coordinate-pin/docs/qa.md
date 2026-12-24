# Atlas Coordinate Pin — Regression and review checklist

Place a decorative coordinate marker on a bounded paper grid and mirror its x position.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Set column 4 and row 8; mirror x.

Assert actual result: Marker moves to abstract (6, 8) at SVG x=130.. Confirm this edge case: Mirroring twice returns the initial column; grid is not geography.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Inputs constrained 0–10; render offset +10 and multiply by 20.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
