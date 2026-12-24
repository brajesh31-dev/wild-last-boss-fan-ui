# Screen Lattice — Regression and review checklist

Design a decorative paper window lattice with horizontal and vertical divisions and frame width.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Choose 3 rows, 6 columns.

Assert actual result: 18 panes and seven internal lines.. Confirm this edge case: Inputs enforce two to eight subdivisions; outer perimeter remains one rect.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: SVG draws r−1 horizontal and c−1 vertical lines.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
