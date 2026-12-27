# Star Tile Repeat: advanced native integration

## State and host boundaries

Four master colors fill sixteen decorative cells through Repeat or Mirror indexing. Paint updates selected master only, exactly four cells share each master in either pattern. Independent ink input not auto-synced on master selection. Pattern change remaps arrangement without changing colors. No real tile production or export.

Native master/ink/pattern selectors and Paint button; read data-master labels and exact count, not color alone.

[Source contract](../contracts/controls.json) and [source-only types](../types/component.d.ts) describe existing native selectors. Load authorized markup and classic script in independent document or iframe; document-wide IDs cannot be duplicated in one document. No new exported class or custom event. Trigger actual native events and re-query rebuilt children.

## Deterministic additional native scenario

From fresh source:

1. `select #pattern Mirror` → `#summary` text = `MIRROR · 16 TILES`.
2. `select #master 2` → `#summary` text = `MIRROR · 16 TILES`.
3. `fill #ink #123456` → `#summary` text = `MIRROR · 16 TILES`.
4. `click #paint` → `#mosaic [data-master="2"]` count = `4`.
5. `select #pattern Repeat` → `#summary` text = `REPEAT · 16 TILES`.

[Edge-state fixture](../tests/edge-state.json) pins the runtime digest; [static test](../tests/edge-contract.cjs) validates fixture schema and exact source. The original [browser scenario](../test.cjs) remains unchanged. New source-derived assertions await hosted browser review at 930/390/320 CSS pixels with reduced motion. No actual download or real-world action is activated by the fixture.

## Distribution and diagnostics

Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

Check current inputs and status before trusting old outputs. Reproduce from fresh authorized source and then inspect host markup/event compatibility. Never alter expected results merely to hide regression. [Integration](integration.md) · [Troubleshooting](troubleshooting.md) · [Accessibility](accessibility.md)
