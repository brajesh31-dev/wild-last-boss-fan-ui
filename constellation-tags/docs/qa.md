# Constellation Tags — Regression and review checklist

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

Assert actual result: Only three unique tags are saved; removing Moon leaves two.. Confirm this edge case: Fourth selection leaves set unchanged; toggling a selected tag removes it.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Historical neutral staged artifacts can use the original browser scenario. New strict archive omits independent HTML/artwork/docs/tests and is verified separately as an exact original JS/CSS and existing audited type-only declaration install; use authorized source for browser checks. Review regressions around the specific state model: A Set stores selections in order; export serializes the current array.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### New independent fixture

[Edge-state fixture](../tests/edge-state.json) and [static contract test](../tests/edge-contract.cjs) pin exact source and add source-derived observations. No actual download is activated; actual hosted/browser evidence remains pending. Six fixed decorative tags in Set, limit three. Fourth distinct rejected with status, selected tag click removes even at cap. Remove/re-add changes insertion order. Clear empties Set, export disabled empty; explicit local JSON stores current Set order, fixture does not export. Fictional tag choices, no navigation or actual data.
