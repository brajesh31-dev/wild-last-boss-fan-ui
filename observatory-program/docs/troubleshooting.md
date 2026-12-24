# Observatory Program — Failure isolation

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

**Unexpected result**: Two accepted windows fill four slots and clear restores availability. is the concrete reproduction target. Start from a fresh standalone document and repeat: Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Overlap and out-of-bounds length reject without overwriting slots.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
