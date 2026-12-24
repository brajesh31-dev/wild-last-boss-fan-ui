# Desk Constellation — Failure isolation

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.

**Unexpected result**: Two scholars remain seated, North becomes empty. is the concrete reproduction target. Start from a fresh standalone document and repeat: Seat Aster North, reject Mira North, seat Mira East, move Aster South.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. A destination occupied by another scholar rejects before old position is cleared.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
