# Notice Atelier — Regression and review checklist

Compose three fictional noticeboard cards and set compact or roomy spacing for preview.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Pin initial note then Quiet archive, switch Roomy and remove latter.

Assert actual result: Spacing becomes 18 pixels; note count drops from two to one.. Confirm this edge case: At three notes or empty fields, addition rejects without changing card list.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The array stores plain-text title/body; spacing is derived from selected layout.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
