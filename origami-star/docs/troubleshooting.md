# Origami Star — Failure isolation

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.

**Unexpected result**: The polygon has 16 alternating vertices and the summary updates. is the concrete reproduction target. Start from a fresh standalone document and repeat: Choose eight points and rotate 40 degrees.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. The slider bounds prevent zero radii or invalid counts.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Native point count and inner radius and rotation generate decorative polygon with 2n vertices alternating fixed outer/inner radial values; coordinates rounded two decimals. Rotation affects geometry only, count unaffected. No manufacture, real astronomy, navigation or export. Native ranges and text point/rotation; decorative polygon alone not proof of numeric state. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
