# Armillary Alignment — Failure isolation

Rotate three decorative rings to match their target angle offsets and show alignment tolerance.

**Unexpected result**: Three rings match target tolerance. is the concrete reproduction target. Start from a fresh standalone document and repeat: Set rings to 45, 120 and 270, check alignment.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. A difference greater than five degrees fails that ring; values are unrelated to real navigation.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
