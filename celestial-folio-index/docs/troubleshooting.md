# Celestial Folio Index — Failure isolation

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.

**Unexpected result**: One matching folio, Lyra note, remains. is the concrete reproduction target. Start from a fresh standalone document and repeat: Select Stars, lower Latest folio to 5, then search lyra.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. A search mismatch yields zero records without removing the underlying eight.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Eight fixed invented tuples; trim/lowercase search matches joined title/section/index, section exact and latest maximum conjunctive. Original order, empty results valid. No real celestial data or catalog service. Native input events for all three; inspect visible count and first row rather than assuming filter clears search. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
