# Star Catalogue — Failure isolation

Filter fictional star motif cards by icon family and rating, with a favorite-only toggle.

**Unexpected result**: One motif then zero after unfavorite. is the concrete reproduction target. Start from a fresh standalone document and repeat: Favorite Ivory wing, choose Wing, rating 4 and Favorites only; then unfavorite.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Favorite-only does not remove data; no real product rating or account.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Six fixed decorative motif entries, local favorite Set keyed by unique name. Filters conjunct family (All or exact), rating>=threshold, and optional favorites-only. Favorite survives hiding and no sorting; toggling favorite redraws visible list. Removing last visible favorite can leave empty list. No actual star or personal preference tracking beyond ephemeral sample.
