# Notice Atelier — Failure isolation

Compose three fictional noticeboard cards and set compact or roomy spacing for preview.

**Unexpected result**: Spacing becomes 18 pixels; note count drops from two to one. is the concrete reproduction target. Start from a fresh standalone document and repeat: Pin initial note then Quiet archive, switch Roomy and remove latter.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. At three notes or empty fields, addition rejects without changing card list.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

The local array starts empty, accepts three trimmed nonempty title/body objects, and allows duplicate titles or equal text. Add keeps both editable fields. Compact uses 5 CSS px gap; Roomy uses 18. Remove deletes by object identity, not title. Rejection writes Fill fields or remove a note and leaves the array unchanged; successful changes do not clear that status. This is a fictional paper board, not actual publication or messaging.
