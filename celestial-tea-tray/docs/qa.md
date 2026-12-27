# Celestial Tea Tray — Regression and review checklist

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Place Moon in two slots, attempt a third, switch Cloud and place again.

Assert actual result: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced.. Confirm this edge case: Occupied slots release their token; rejected quota consumes no slot.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: Six strings represent slots; count for a design is derived before placement.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Six empty decorative slots, at most two of each selected token. Clicking empty inserts selected token unless cap; occupied click clears regardless selection. Clear empties all, previous status may persist. No beverage, cooking or actual service.
