# Folio Sorter — Failure isolation

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

**Unexpected result**: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. is the concrete reproduction target. Start from a fresh standalone document and repeat: Sort by Age and reverse.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Equal sort keys keep original order; reversing affects the comparison, not ties.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Immutable tuples sorted by selected key (title locale, numeric age/pages) and reverse flag. Tie comparator uses original index after sign reversal, preserving original order in either direction. New key retains reverse flag. No actual catalog or astronomical data. Read ordered cards and summary direction, not just first row; use exact numeric-valued select. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
