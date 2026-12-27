# Manor Lending: advanced native integration

## State and host boundaries

Three fixed invented books copies2/1/3. Lend decrements available if positive, Return increments only below initial maximum. Ledger appends successful action text, rejected action not appended; previous status may persist after new success. No actual lending, identity, transaction or tracking.

Native folio select and explicit actions, no disabled guards so inspect status. Count available copies not transactions.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `select #folio Lyra atlas` → `#summary` text = `6 AVAILABLE`.
2. `click #lend` → `#summary` text = `5 AVAILABLE`.
3. `click #lend` → `#status` text = `No copy available`.
4. `click #back` → `#summary` text = `6 AVAILABLE`.
5. `click #back` → `#status` text = `No borrowed copy`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
