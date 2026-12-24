# Craft Reserve — Regression and review checklist

Track fictional paper crafting stock and reservation counts separately, respecting available quantity.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Reserve two Paper, reject another twelve, release one.

Assert actual result: The total ends at one reserved.. Confirm this edge case: Reject fractional, zero, oversize and negative resulting quantities.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The reserved array changes only after range validation; available is capacity minus reserve.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
