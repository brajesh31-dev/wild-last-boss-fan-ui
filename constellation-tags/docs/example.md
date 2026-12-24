# Constellation Tags — Executable demonstration notes

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

The [iframe example](../example.html) is a real standalone component embedded in a separate page. It loads the same HTML, CSS, JS and assets rather than a static image. To try the intent: Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

Expected result: Only three unique tags are saved; removing Moon leaves two.. If using a local server, navigate to this component example path; it should not need another origin or connection. Do not depend on settings from a different iframe. Reload to obtain fresh local state. Fourth selection leaves set unchanged; toggling a selected tag removes it.

The [scenario module](../test.cjs) demonstrates repeatable browser actions, and [API.md](../API.md) documents model boundaries. Reuse local assets responsibly; underlying anime rights remain separate from source code.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
