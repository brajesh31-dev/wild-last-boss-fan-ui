# Atlas Exhibit Poster

<img src="assets/atlas-exhibit-poster.webp" alt="Original unofficial illustration for Atlas Exhibit Poster" width="460">

**Paper Atelier · Independent native browser UI · version 0.1.0**

Compose an original event poster with typography, accent and aspect settings, without publishing anything.

Compose a fictional gallery poster with live layout preview.

## Walkthrough

Open [index.html](index.html). Enter Star display, choose Landscape and Teal.

**Expected result:** Preview title updates and summary reads TEAL · LANDSCAPE.

This is the actual local state reflected in the model, not a decorative screenshot. Reload the document to reset the sample. Input may stay local to the page or be explicitly exported by a visible local download control; do not infer persistence across refresh.

### Install and embed

For the historical private illustrated source only, from the component folder use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-atlas-exhibit-poster-0.1.0.tgz
```

The historical illustrated v0.1.0 source remains private to prevent accidental upload; historical code-only `@brajesh31-dev/wild-last-boss-atlas-exhibit-poster-code@0.1.0` release and package versions remain unchanged. The separately proposed exact v0.2.0 code-only edition, pending independent archive and publication verification, uses original JS/CSS and byte-identical, audited original generic `types/component.d.ts` declarations plus package metadata/license/notices (no new or rewritten declarations admitted). It excludes HTML, raster and neutral artwork, source examples and presentation assets. Only after verified GitHub Packages publication and with appropriate registry access is the conditional target `npm install @brajesh31-dev/wild-last-boss-atlas-exhibit-poster@0.2.0 --registry=https://npm.pkg.github.com`. Public npm submission remains deferred. Independently provide compatible same-origin host DOM and authorized decoration; planned component subpaths are `.` or `./script.js`, `./style.css` and `./types`; umbrella equivalents `./atlas-exhibit-poster`, `./atlas-exhibit-poster/style.css` and `./atlas-exhibit-poster/types`. The existing declarations describe native selectors, not a runtime class or mount API. Load the script after markup in its own browser document, not as Node runtime code.

To embed the actual independent control, use the tested [embedding example](example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.
## Developer guides

- [Detailed usage](USAGE.md) and [API/QA guide](API.md) explain visible commands and state.
- [State model](docs/state.md), [integration](docs/integration.md), [accessibility](docs/accessibility.md) and [troubleshooting](docs/troubleshooting.md).
- [Design customization](docs/design.md), [review checklist](docs/qa.md) and [example guide](docs/example.md).
- [Machine-readable contract](component.json), [control contract](contracts/controls.json), [output contract](contracts/outputs.json), [browser scenario](test.cjs).

## License

The software-only MIT grant does not relicense anime names, fan illustrations or underlying intellectual property. See [LICENSE](LICENSE). The illustrated experience is unofficial and peaceful, with fictional records and decorative diagrams.

## Verified v0.2.0 release download

[Download exact audited original-code archive](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/releases/download/atlas-exhibit-poster-v0.2.0/brajesh31-dev-wild-last-boss-atlas-exhibit-poster-0.2.0.tgz). Compare SHA-256 against [GitHub archive inventory](../docs/STAGING-GITHUB.md), then locally install the downloaded archive with scripts disabled. Existing audited type-only declarations are included, no new declarations, HTML or artwork. The independently public GitHub Packages version may require registry authentication. Public npm remains unsubmitted.
