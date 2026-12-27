# Desk Constellation: advanced native integration

## State and host boundaries

Four fictional slots, selected host-provided scholar key unique: moving clears prior placement if target empty or same scholar, occupied by other rejects before prior location cleared. Clear selected desk only. Generic JS reads native options; named host HTML excluded strict distribution. No actual student seating, records, navigation or scheduling.

Native scholar/desk selectors and explicit assignment/Clear. Fixture uses initial selected key and ordinal values, no fixed named text.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `click #assign` → `#summary` text = `1/4 SEATED`.
2. `select #desk 1` → `#summary` text = `1/4 SEATED`.
3. `click #assign` → `#summary` text = `1/4 SEATED`.
4. `select #desk 0` → `#summary` text = `1/4 SEATED`.
5. `click #clear` → `#summary` text = `1/4 SEATED`.
6. `select #desk 1` → `#summary` text = `1/4 SEATED`.
7. `click #clear` → `#summary` text = `0/4 SEATED`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
