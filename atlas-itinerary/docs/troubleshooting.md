# Atlas Itinerary — Failure isolation

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.

**Unexpected result**: Duplicate rejected; total rises to 25 then back to 15 minutes. is the concrete reproduction target. Start from a fresh standalone document and repeat: Add Moon desk twice, add Tea nook, then remove last.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. No station may occur twice; undo drops only latest.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Four fixed fictional station labels have mock durations; insertion order defines cumulative sum. Add rejects duplicate station; Undo pops last, disabled empty. Selected station remains after add/remove. Rejected duplicate status persists after success. No route distance, timing guarantee, actual directions, visit planning or reservations.
