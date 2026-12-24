# Origami Star — Failure isolation

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.

**Unexpected result**: The polygon has 16 alternating vertices and the summary updates. is the concrete reproduction target. Start from a fresh standalone document and repeat: Choose eight points and rotate 40 degrees.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. The slider bounds prevent zero radii or invalid counts.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
