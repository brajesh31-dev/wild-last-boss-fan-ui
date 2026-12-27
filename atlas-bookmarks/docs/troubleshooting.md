# Atlas Bookmarks — Failure isolation

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

**Unexpected result**: One ribbon remains and page 2 precedes page 12 while present. is the concrete reproduction target. Start from a fresh standalone document and repeat: Add page 12 twice; change page to 2 and add, then remove page 2.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Blank labels, fractions, out-of-range and duplicate pages reject without adding.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Add page integer1–240 and trimmed nonempty label. Duplicate page rejected, duplicate label across separate pages allowed. Rows sorted numeric page; Remove exact page record, Clear all. No saved persistence, export or real records. Native number/text fields and named Remove page controls. Read visible list and count, previous error status may persist. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
