# Moon Calligraphy — Failure isolation

Compose plain-text calligraphy with writing mode, paper tone and a bounded font size.

**Unexpected result**: The actual text writing-mode becomes vertical-rl with size 33. is the concrete reproduction target. Start from a fresh standalone document and repeat: Switch vertical and set size 33.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Empty text stays empty; native slider constrains font size.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Raw input is assigned with textContent, so markup-like text remains literal and blank allowed. Direction uses exact CSS writing-mode horizontal-tb or vertical-rl; fontSize uses range16–42 CSS px. Summary uses selected option label in uppercase, not text length or writing validity. No actual handwriting recognition, physical size or message delivery.
