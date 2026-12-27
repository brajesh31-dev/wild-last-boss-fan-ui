# Paper Layer Stack — Failure isolation

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits.

**Unexpected result**: Moon remains front but opacity returns to 65%. is the concrete reproduction target. Start from a fresh standalone document and repeat: Bring Moon front, set opacity 30, undo.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Undo takes cloned layer objects so editing opacity cannot mutate a saved snapshot.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

The local ordered array starts Moon/Wing/Seal at65% opacity. Applying copies current array to undo history then assigns selected layer opacity; Bring front snapshots and moves selected layer to last, even if already front. Each draw offsets layer left/top by index and last name becomes FRONT summary. Undo pops one snapshot of array only; selected layer/range remain unchanged. No actual manufacturing or official seal.
