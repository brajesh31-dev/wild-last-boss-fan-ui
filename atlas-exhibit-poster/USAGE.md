# Atlas Exhibit Poster: embedding and interaction contract

Compose an original event poster with typography, accent and aspect settings, without publishing anything.

## Run independently

Open [the standalone page](index.html) in a modern browser, or use the [executable embedding example](example.html). No JavaScript framework or network dependency is required. Files must remain together so the accompanying illustration and stylesheet resolve locally.

## Actual controls

- Title (input, `#title`); default Celestial atlas.
- Date label (input, `#date`); default Winter folios.
- Accent (select, `#theme`); choices: Gold, Violet, Teal; default Gold.
- Layout (select, `#layout`); choices: Portrait, Landscape; default Portrait.

## Observable state

The demo writes to `#poster`, `#date-out`, `#title-out` and reports its summary in `#summary`. The `#status` region provides operation feedback when applicable. Interactive state exists only for the current page session unless the component explicitly offers a local export. Reloading resets the demonstration.

## Keyboard and responsive use

Use Tab to reach native controls, Enter or Space for buttons, and arrow keys for native selection or range controls. The original illustration is not a substitute for the interaction. The browser suite checks 930, 390 and 320 CSS-pixel widths, including reduced motion at 320, and exercises actual component state.

## Test

The [executable scenario](test.cjs) exports an async Playwright test; the umbrella runner executes this scenario against this component at all three widths. The [machine-readable manifest](component.json) lists the actual DOM contract. Run `TEST_ONLY=atlas-exhibit-poster node tools/test-components.cjs` from the umbrella checkout with the documented Playwright runtime.

Code-only MIT; original fan illustration and anime IP are excluded. No external action or real navigation.
