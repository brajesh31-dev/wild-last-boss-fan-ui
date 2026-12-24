# Paper Layer Stack — Regression and review checklist

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Bring Moon front, set opacity 30, undo.

Assert actual result: Moon remains front but opacity returns to 65%.. Confirm this edge case: Undo takes cloned layer objects so editing opacity cannot mutate a saved snapshot.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Ordered array reflects stacking; each object stores label, color and opacity.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
