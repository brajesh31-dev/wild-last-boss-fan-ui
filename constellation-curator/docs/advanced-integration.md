# Constellation Curator: advanced native integration

## State and host boundaries

Fixed named franchise figure/portrait roster with unique decorative star labels. Assign rejects duplicate across different selected figures, accepted even same current star snapshots. Selection itself not in history, assigned selection loads stored star but unassigned preserves current input. Reverse toggles polyline traversal only; Reset snapshots clears assignments and forward direction, Undo restores arrangement/reverse only. Check reports completeness, no real astronomy/navigation. Held source-only names and CSS sprite.

Selection buttons restore focus; text summary count/order and check status independent. Fixture uses ordinal selection, no named figure text.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `click #assign` → `#summary` text = `1/5 STARS · FORWARD`.
2. `click #people button:nth-child(2)` → `#summary` text = `1/5 STARS · FORWARD`.
3. `click #assign` → `#status` text = `Star already assigned`.
4. `select #star Vela` → `#summary` text = `1/5 STARS · FORWARD`.
5. `click #assign` → `#summary` text = `2/5 STARS · FORWARD`.
6. `click #reverse` → `#summary` text = `2/5 STARS · REVERSE`.
7. `click #reset` → `#summary` text = `0/5 STARS · FORWARD`.
8. `click #undo` → `#summary` text = `2/5 STARS · REVERSE`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Held source-only in new strict v0.2.0 due named franchise runtime and/or fixed CSS illustration coupling. Historical -code v0.1.0 archive/package remains preserved, no new coordinate or public npm submission.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
