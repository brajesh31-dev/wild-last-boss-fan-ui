# Star Tile Repeat — Failure isolation

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode.

**Unexpected result**: The first tile is red and mirrored fourth tile references A. is the concrete reproduction target. Start from a fresh standalone document and repeat: Paint master A red and switch Mirror.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Changing pattern does not change the four master colors.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Four master colors fill sixteen decorative cells through Repeat or Mirror indexing. Paint updates selected master only, exactly four cells share each master in either pattern. Independent ink input not auto-synced on master selection. Pattern change remaps arrangement without changing colors. No real tile production or export. Native master/ink/pattern selectors and Paint button; read data-master labels and exact count, not color alone. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
