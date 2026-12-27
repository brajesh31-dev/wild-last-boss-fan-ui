# Craft Reserve — Failure isolation

Track fictional paper crafting stock and reservation counts separately, respecting available quantity.

**Unexpected result**: The total ends at one reserved. is the concrete reproduction target. Start from a fresh standalone document and repeat: Reserve two Paper, reject another twelve, release one.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Reject fractional, zero, oversize and negative resulting quantities.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

The three fixed fictional stock categories begin at zero reserved, with abstract capacities Paper12, Ribbon6, Stamps4. The numeric value must be an integer1–12 and the resulting selected count within bounds. Reserve and Release are exact opposite changes, never partial fulfillment; total is sum of current reserved values. Blank becomes zero and rejects; invalid operation writes status which persists after success. No actual purchases or inventory reservations.
