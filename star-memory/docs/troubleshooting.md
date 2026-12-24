# Star Memory — Failure isolation

Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection.

**Unexpected result**: One correct pair and one move, then zero. is the concrete reproduction target. Start from a fresh standalone document and repeat: Reveal first and sixth cards; reset.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Wrong pairs remain displayed until next click; matched cards are disabled.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
