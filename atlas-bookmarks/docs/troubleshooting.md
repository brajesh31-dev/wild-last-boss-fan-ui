# Atlas Bookmarks — Failure isolation

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

**Unexpected result**: One ribbon remains and page 2 precedes page 12 while present. is the concrete reproduction target. Start from a fresh standalone document and repeat: Add page 12 twice; change page to 2 and add, then remove page 2.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Blank labels, fractions, out-of-range and duplicate pages reject without adding.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
