# Atlas Bookmarks: advanced native integration

## State and host boundaries

Add page integer1–240 and trimmed nonempty label. Duplicate page rejected, duplicate label across separate pages allowed. Rows sorted numeric page; Remove exact page record, Clear all. No saved persistence, export or real records.

Native number/text fields and named Remove page controls. Read visible list and count, previous error status may persist.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `click #add` → `#summary` text = `1 RIBBONS`.
2. `click #add` → `#status` text = `Invalid or occupied page`.
3. `fill #page 3` → `#summary` text = `1 RIBBONS`.
4. `click #add` → `#list .row:first-child` text = `3 · LyraRemove page 3`.
5. `click #clear` → `#summary` text = `0 RIBBONS`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
