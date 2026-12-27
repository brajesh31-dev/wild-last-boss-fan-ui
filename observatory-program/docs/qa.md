# Observatory Program — Regression and review checklist

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

Assert actual result: Two accepted windows fill four slots and clear restores availability.. Confirm this edge case: Overlap and out-of-bounds length reject without overwriting slots.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: The four-slot array contains an activity label or empty string.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Four fixed mock slots; Add selects starting index and integer length, validates range/end and rejects overlap without partial fill. Adjacent nonoverlap allowed. Clear empties all; prior status can remain after success. No real observatory, astronomy schedule or booking.
