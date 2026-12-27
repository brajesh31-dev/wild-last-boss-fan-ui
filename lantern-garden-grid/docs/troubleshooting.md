# Lantern Garden Grid — Failure isolation

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

**Unexpected result**: Different neighbor colors are accepted; removal decreases count. is the concrete reproduction target. Start from a fresh standalone document and repeat: Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Nine decorative cells, filling empty inserts selected color if no orthogonal adjacent same color; diagonals allowed, mixed colors adjacent allowed. Clicking occupied clears regardless selected color. Rejected placement no state change; previous status may persist. No physical lighting/real garden. Generated buttons include cell and color/empty, accepted click focus restored; summary count and rejection text. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
