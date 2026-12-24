# Celestial Tea Tray — Regression and review checklist

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Place Moon in two slots, attempt a third, switch Cloud and place again.

Assert actual result: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced.. Confirm this edge case: Occupied slots release their token; rejected quota consumes no slot.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Six strings represent slots; count for a design is derived before placement.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
