# Atlas Exhibit Poster — Failure isolation

Compose an original event poster with typography, accent and aspect settings, without publishing anything.

**Unexpected result**: Preview title updates and summary reads TEAL · LANDSCAPE. is the concrete reproduction target. Start from a fresh standalone document and repeat: Enter Star display, choose Landscape and Teal.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Blank title remains blank; text cannot execute code and no actual publishing occurs.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Title and date are unrestricted literal sample text within host maxlength, both allow blank without validation or readiness check. Gold/Violet/Teal choose fixed border color, portrait changes CSS aspect ratio to3/4, landscape4/3. Summary reflects chosen theme/layout, independent of text. No exhibition scheduling, real publishing or print/export.
