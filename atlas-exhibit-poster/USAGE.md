# Atlas Exhibit Poster — actual usage

Compose a fictional gallery poster with live layout preview.

## Walkthrough

Open [index.html](index.html). Enter Star display, choose Landscape and Teal.

**Expected result:** Preview title updates and summary reads TEAL · LANDSCAPE.

This is the actual local state reflected in the model, not a decorative screenshot. Reload the document to reset the sample. Input may stay local to the page or be explicitly exported by a visible local download control; do not infer persistence across refresh.


## Native input and action reference

| Control | Native element | Initial / options |
|---|---|---|
| `#title` | input | Celestial atlas  |
| `#date` | input | Winter folios  |
| `#theme` | select | Gold Gold, Violet, Teal |
| `#layout` | select | Portrait Portrait, Landscape |

The control table enumerates the inputs declared in the standalone HTML; dynamic buttons in the live model are explained by its state and scenario guide. Use the exact option value when testing rather than a guessed text label. Buttons, selects, ranges and number inputs use native browser focus semantics.

## Validating the interaction

Blank title remains blank; text cannot execute code and no actual publishing occurs.

After a rejected operation, inspect the visible feedback when available and compare the displayed model to the expected unchanged state. The component summary and status have separate purposes: the summary reports a current model metric, while the status can announce a validation outcome or successful operation. Neither is a substitute for examining the affected row, graphic or control.

## Repeatable test

Use the [scenario module](test.cjs) through the umbrella browser suite; include only this component with `TEST_ONLY=atlas-exhibit-poster`. Browser regression runs at 930, 390 and 320 CSS pixels, with reduced motion in the narrowest test. Keep the browser at a known fresh state for each regression rather than relying on previous edits.

### Install and embed

For the historical private illustrated source only, from the component folder use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-atlas-exhibit-poster-0.1.0.tgz
```

The historical illustrated v0.1.0 source remains private to prevent accidental upload; historical code-only `@brajesh31-dev/wild-last-boss-atlas-exhibit-poster-code@0.1.0` release and package versions remain unchanged. The separately proposed exact v0.2.0 code-only edition, pending independent archive and publication verification, uses original JS/CSS and byte-identical, audited original generic `types/component.d.ts` declarations plus package metadata/license/notices (no new or rewritten declarations admitted). It excludes HTML, raster and neutral artwork, source examples and presentation assets. Only after verified GitHub Packages publication and with appropriate registry access is the conditional target `npm install @brajesh31-dev/wild-last-boss-atlas-exhibit-poster@0.2.0 --registry=https://npm.pkg.github.com`. Public npm submission remains deferred. Independently provide compatible same-origin host DOM and authorized decoration; planned component subpaths are `.` or `./script.js`, `./style.css` and `./types`; umbrella equivalents `./atlas-exhibit-poster`, `./atlas-exhibit-poster/style.css` and `./atlas-exhibit-poster/types`. The existing declarations describe native selectors, not a runtime class or mount API. Load the script after markup in its own browser document, not as Node runtime code.

To embed the actual independent control, use the tested [embedding example](example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.

