# Lantern Contrast: advanced native integration

## State and host boundaries

Native paper/ink hex inputs compute sRGB relative luminance ratio, rounded two decimals display; summary tests raw ratio>=4.5. Swap exchanges appearance, ratio symmetric. No full accessibility certification, actual lighting or physical device.

Native colors and numeric ratio readable, do not infer complete WCAG conformance.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `fill #paper #ffffff` → `#summary` text = `SAMPLE ≥4.5`.
2. `fill #ink #000000` → `#ratio` text = `21.00:1`.
3. `click #swap` → `#ratio` text = `21.00:1`.
4. `fill #ink #000000` → `#ratio` text = `1.00:1`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
