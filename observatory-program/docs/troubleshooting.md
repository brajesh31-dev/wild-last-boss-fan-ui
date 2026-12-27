# Observatory Program — Failure isolation

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

**Unexpected result**: Two accepted windows fill four slots and clear restores availability. is the concrete reproduction target. Start from a fresh standalone document and repeat: Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Overlap and out-of-bounds length reject without overwriting slots.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Four fixed mock slots; Add selects starting index and integer length, validates range/end and rejects overlap without partial fill. Adjacent nonoverlap allowed. Clear empties all; prior status can remain after success. No real observatory, astronomy schedule or booking. Native activity/start/length labels, textual slots and summary; invalid status distinct. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
