# Lantern Contrast — Failure isolation

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.

**Unexpected result**: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors. is the concrete reproduction target. Start from a fresh standalone document and repeat: Choose white and black, swap, then make both black.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Ratio is symmetric under swapping; same color has minimum contrast.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Native paper/ink hex inputs compute sRGB relative luminance ratio, rounded two decimals display; summary tests raw ratio>=4.5. Swap exchanges appearance, ratio symmetric. No full accessibility certification, actual lighting or physical device. Native colors and numeric ratio readable, do not infer complete WCAG conformance. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
