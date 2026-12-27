# Constellation Tags — Failure isolation

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

**Unexpected result**: Only three unique tags are saved; removing Moon leaves two. is the concrete reproduction target. Start from a fresh standalone document and repeat: Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Fourth selection leaves set unchanged; toggling a selected tag removes it.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Six fixed decorative tags in Set, limit three. Fourth distinct rejected with status, selected tag click removes even at cap. Remove/re-add changes insertion order. Clear empties Set, export disabled empty; explicit local JSON stores current Set order, fixture does not export. Fictional tag choices, no navigation or actual data. Named pressed buttons restore focus on accepted toggle; status can remain stale after successful changes. [Edge fixture](../tests/edge-state.json). Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.
