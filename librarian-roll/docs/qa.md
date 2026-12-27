# Librarian Roll — Regression and review checklist

Toggle imaginary librarians through present/late/absent states and compute separate counts.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Activate Aster once, Mira twice; export the roll.

Assert actual result: Aster is Present, Mira Late; exported second record reflects Late.. Confirm this edge case: A third activation would cycle Late back to Absent.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. This chapter is held from the new strict archive; use authorized source for browser checks. Other eligible chapters may include only exact original JS/CSS, existing audited type-only declarations and metadata/license. Review regressions around the specific state model: Five objects store names and status; a three-item state list drives cycle.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Five fixed fictional named records cycle Absent→Present→Late→Absent. Reset sets all Absent; explicit local JSON export handler includes records and state, not executed. Held source-only due fixed named franchise runtime. No actual attendance, student/personal records or communication.
