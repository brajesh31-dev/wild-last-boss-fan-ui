# Notice Atelier — State model and invariants

Compose three fictional noticeboard cards and set compact or roomy spacing for preview.

The array stores plain-text title/body; spacing is derived from selected layout.

The invariant relevant to this panel is: At three notes or empty fields, addition rejects without changing card list.

Begin with a fresh document. Pin initial note then Quiet archive, switch Roomy and remove latter.

Inspect the affected output: Spacing becomes 18 pixels; note count drops from two to one. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `notice-atelier.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
