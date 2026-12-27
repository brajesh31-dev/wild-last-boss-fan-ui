# Star Catalogue — State model and invariants

Filter fictional star motif cards by icon family and rating, with a favorite-only toggle.

Static motifs and a favorites Set; visible results derive from all filters.

The invariant relevant to this panel is: Favorite-only does not remove data; no real product rating or account.

Begin with a fresh document. Favorite Ivory wing, choose Wing, rating 4 and Favorites only; then unfavorite.

Inspect the affected output: One motif then zero after unfavorite. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `star-catalogue.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Six fixed decorative motif entries, local favorite Set keyed by unique name. Filters conjunct family (All or exact), rating>=threshold, and optional favorites-only. Favorite survives hiding and no sorting; toggling favorite redraws visible list. Removing last visible favorite can leave empty list. No actual star or personal preference tracking beyond ephemeral sample.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
