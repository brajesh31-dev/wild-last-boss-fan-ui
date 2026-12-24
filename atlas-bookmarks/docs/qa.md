# Atlas Bookmarks — Regression and review checklist

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Add page 12 twice; change page to 2 and add, then remove page 2.

Assert actual result: One ribbon remains and page 2 precedes page 12 while present.. Confirm this edge case: Blank labels, fractions, out-of-range and duplicate pages reject without adding.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: An array stores page/label objects, sorted numerically; remove uses object identity.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
