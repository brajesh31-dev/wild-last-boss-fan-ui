# Constellation Tags — Failure isolation

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

**Unexpected result**: Only three unique tags are saved; removing Moon leaves two. is the concrete reproduction target. Start from a fresh standalone document and repeat: Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. Fourth selection leaves set unchanged; toggling a selected tag removes it.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
