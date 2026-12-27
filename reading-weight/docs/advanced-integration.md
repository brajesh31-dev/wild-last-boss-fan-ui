# Reading Weight: advanced native integration

## State and host boundaries

Three ranges max20/30/50 model pages; meter total sum of raw page values against100, not average of per-book ratios. Each card has native progress with different max. No actual reading records, performance evaluation or digital library.

Native labels and per-book text count; progress visuals supplement summary, no assumed accessibility certification.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `fill #a 20` → `#summary` text = `20/100 PAGES`.
2. `fill #b 30` → `#summary` text = `50/100 PAGES`.
3. `fill #c 50` → `#summary` text = `100/100 PAGES`.
4. `fill #a 0` → `#summary` text = `80/100 PAGES`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
