# Atlas Itinerary — Embedding and packaging

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.

### Install and embed

For the historical private illustrated source only, from the component folder use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-atlas-itinerary-0.1.0.tgz
```

The historical illustrated v0.1.0 source remains private to prevent accidental upload; historical code-only `@brajesh31-dev/wild-last-boss-atlas-itinerary-code@0.1.0` release and package versions remain unchanged. The separately proposed exact v0.2.0 code-only edition, pending independent archive and publication verification, uses original JS/CSS and byte-identical, audited original generic `types/component.d.ts` declarations plus package metadata/license/notices (no new or rewritten declarations admitted). It excludes HTML, raster and neutral artwork, source examples and presentation assets. Only after verified GitHub Packages publication and with appropriate registry access is the conditional target `npm install @brajesh31-dev/wild-last-boss-atlas-itinerary@0.2.0 --registry=https://npm.pkg.github.com`. Public npm submission remains deferred. Independently provide compatible same-origin host DOM and authorized decoration; planned component subpaths are `.` or `./script.js`, `./style.css` and `./types`; umbrella equivalents `./atlas-itinerary`, `./atlas-itinerary/style.css` and `./atlas-itinerary/types`. The existing declarations describe native selectors, not a runtime class or mount API. Load the script after markup in its own browser document, not as Node runtime code.

To embed the actual independent control, use the tested [embedding example](../example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.


Add Moon desk twice, add Tea nook, then remove last.

Before integrating, confirm that the same action produces this independent result: Duplicate rejected; total rises to 25 then back to 15 minutes.. Keep the exact historical source filenames and artwork mapping only in the illustrated source; they are not part of the proposed strict code-only artifact. The [actual iframe example](../example.html) exercises the entrypoint rather than duplicating its markup. If another instance is needed, give it its own document with a descriptive title so identical IDs cannot collide. The source and staged manifests are separate; never publish the illustrated manifest.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
