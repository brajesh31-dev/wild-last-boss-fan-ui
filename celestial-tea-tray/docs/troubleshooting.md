# Celestial Tea Tray — Failure isolation

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.

**Unexpected result**: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. is the concrete reproduction target. Start from a fresh standalone document and repeat: Place Moon in two slots, attempt a third, switch Cloud and place again.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Occupied slots release their token; rejected quota consumes no slot.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
