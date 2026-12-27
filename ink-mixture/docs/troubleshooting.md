# Ink Mixture — Failure isolation

Interpolate between two decorative RGB ink colors with variable blend ratio.

**Unexpected result**: Hex output is #404040, then #ffffff. is the concrete reproduction target. Start from a fresh standalone document and repeat: Choose black and white and blend 25%, then 100%.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Endpoints equal their chosen color; fractional channels round to integers.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and the historical illustrated source WebP. The separate exact v0.2.0 code-only artifact excludes artwork and HTML; host-supplied markup and authorized decoration must be provided independently. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Specific edge to isolate

Encoded RGB channels are parsed from each native six-digit hex input. With t=B percentage/100, each output channel is Math.round(A*(1-t)+B*t), then lowercase two-digit hex. Black-to-white at50 gives #808080; endpoints return exact A and B. This is not linear-light or physical pigment mixing, chemical guidance or color certification.
