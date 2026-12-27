# Folio Sorter: advanced native integration

## State and host boundaries

Immutable tuples sorted by selected key (title locale, numeric age/pages) and reverse flag. Tie comparator uses original index after sign reversal, preserving original order in either direction. New key retains reverse flag. No actual catalog or astronomical data.

Read ordered cards and summary direction, not just first row; use exact numeric-valued select.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `select #sort 1` → `#list .card:first-child` text = `Vela · 4 · 7`.
2. `click #dir` → `#list .card:nth-child(2)` text = `Amber · 9 · 3`.
3. `select #sort 2` → `#summary` text = `DESCENDING`.
4. `click #dir` → `#list .card:first-child` text = `Lyra · 20 · 3`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
