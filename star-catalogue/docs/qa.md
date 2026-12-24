# Star Catalogue — Regression and review checklist

Filter fictional star motif cards by icon family and rating, with a favorite-only toggle.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Favorite Ivory wing, choose Wing, rating 4 and Favorites only; then unfavorite.

Assert actual result: One motif then zero after unfavorite.. Confirm this edge case: Favorite-only does not remove data; no real product rating or account.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Static motifs and a favorites Set; visible results derive from all filters.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
