# Notice Atelier — State model and invariants

Compose three fictional noticeboard cards and set compact or roomy spacing for preview.

The array stores plain-text title/body; spacing is derived from selected layout.

The invariant relevant to this panel is: At three notes or empty fields, addition rejects without changing card list.

Begin with a fresh document. Pin initial note then Quiet archive, switch Roomy and remove latter.

Inspect the affected output: Spacing becomes 18 pixels; note count drops from two to one. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `notice-atelier.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

The local array starts empty, accepts three trimmed nonempty title/body objects, and allows duplicate titles or equal text. Add keeps both editable fields. Compact uses 5 CSS px gap; Roomy uses 18. Remove deletes by object identity, not title. Rejection writes Fill fields or remove a note and leaves the array unchanged; successful changes do not clear that status. This is a fictional paper board, not actual publication or messaging.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
