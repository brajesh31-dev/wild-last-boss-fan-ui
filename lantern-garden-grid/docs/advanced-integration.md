# Lantern Garden Grid: advanced native integration

## State and host boundaries

Nine decorative cells, filling empty inserts selected color if no orthogonal adjacent same color; diagonals allowed, mixed colors adjacent allowed. Clicking occupied clears regardless selected color. Rejected placement no state change; previous status may persist. No physical lighting/real garden.

Generated buttons include cell and color/empty, accepted click focus restored; summary count and rejection text.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `named Cell 1 empty` → `#summary` text = `1/9 LANTERNS`.
2. `named Cell 2 empty` → `#status` text = `Adjacent color already present`.
3. `named Cell 5 empty` → `#summary` text = `2/9 LANTERNS`.
4. `named Cell 1 Violet` → `#summary` text = `1/9 LANTERNS`.
5. `click #clear` → `#summary` text = `0/9 LANTERNS`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
