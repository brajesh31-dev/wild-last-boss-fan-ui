# Shelf Insignia — Regression and review checklist

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Set start 12, then 99 with four labels, then count one.

Assert actual result: Invalid range clears previews; one label at LY-99 becomes valid.. Confirm this edge case: Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: All outputs derived from three native fields, no persisted state.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
