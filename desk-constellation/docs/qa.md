# Desk Constellation — Regression and review checklist

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Seat Aster North, reject Mira North, seat Mira East, move Aster South.

Assert actual result: Two scholars remain seated, North becomes empty.. Confirm this edge case: A destination occupied by another scholar rejects before old position is cleared.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: Four string slots preserve uniqueness by moving the prior assignment.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Four fictional slots, selected host-provided scholar key unique: moving clears prior placement if target empty or same scholar, occupied by other rejects before prior location cleared. Clear selected desk only. Generic JS reads native options; named host HTML excluded strict distribution. No actual student seating, records, navigation or scheduling.
