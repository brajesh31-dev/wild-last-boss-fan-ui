# Atlas Itinerary — Regression and review checklist

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Add Moon desk twice, add Tea nook, then remove last.

Assert actual result: Duplicate rejected; total rises to 25 then back to 15 minutes.. Confirm this edge case: No station may occur twice; undo drops only latest.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Ordered unique station names map fixed durations.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
