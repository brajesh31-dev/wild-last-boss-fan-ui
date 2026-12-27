# Shelf Insignia — State model and invariants

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.

All outputs derived from three native fields, no persisted state.

The invariant relevant to this panel is: Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

Begin with a fresh document. Set start 12, then 99 with four labels, then count one.

Inspect the affected output: Invalid range clears previews; one label at LY-99 becomes valid. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `shelf-insignia.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Prefix trimmed nonempty, start integer1–99, native count1–12; valid last label<=99. Invalid clears labels and status summary INVALID LABEL RANGE. Two digit formatting with zero pad; labels literal, no official credentials, actual inventory or export. Native labels/ranges and count, invalid state visibly clears labels. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
