# Manor Lending — Regression and review checklist

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Lend Lyra atlas twice, then return once.

Assert actual result: The second checkout is rejected and all six copies become available again.. Confirm this edge case: Return is rejected at full capacity; checkout rejected at zero stock.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: A capacity array and mutable current copies drive derived availability and ledger.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
