# Manor Lending — Regression and review checklist

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Lend Lyra atlas twice, then return once.

Assert actual result: The second checkout is rejected and all six copies become available again.. Confirm this edge case: Return is rejected at full capacity; checkout rejected at zero stock.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: A capacity array and mutable current copies drive derived availability and ledger.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Three fixed invented books copies2/1/3. Lend decrements available if positive, Return increments only below initial maximum. Ledger appends successful action text, rejected action not appended; previous status may persist after new success. No actual lending, identity, transaction or tracking.
