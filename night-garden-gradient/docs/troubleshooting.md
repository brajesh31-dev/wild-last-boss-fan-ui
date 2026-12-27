# Night Garden Gradient — Failure isolation

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint.

**Unexpected result**: Summary and CSS export contain matching angle and midpoint. is the concrete reproduction target. Start from a fresh standalone document and repeat: Set 120 degrees and midpoint 70%; export CSS.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Stop stays between 10 and 90; color input sanitizes hex.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Exact literal linear-gradient(angledeg,A 0%,B stop%,C 100%) with angle0–360 and interior stop10–90. CSS background may normalize serialization; compare #css literal, where 360 and0 differ despite similar orientation. Existing Export CSS handler builds a text/css Blob containing background declaration plus semicolon and newline. New fixture tests text only and never clicks export. No image production or actual download.
