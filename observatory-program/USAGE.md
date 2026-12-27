# Observatory Program — actual usage

Compose a non-real sample schedule with finite slots.

## Walkthrough

Open [index.html](index.html). Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

**Expected result:** Two accepted windows fill four slots and clear restores availability.

This is the actual local state reflected in the model, not a decorative screenshot. Reload the document to reset the sample. Input may stay local to the page or be explicitly exported by a visible local download control; do not infer persistence across refresh.


## Native input and action reference

| Control | Native element | Initial / options |
|---|---|---|
| `#activity` | select | Star prints Star prints, Tea break, Atlas reading |
| `#start` | select | 0 18:00, 18:15, 18:30, 18:45 |
| `#length` | input | 2  |
| `#add` | button | button  |
| `#clear` | button | button  |

The control table enumerates the inputs declared in the standalone HTML; dynamic buttons in the live model are explained by its state and scenario guide. Use the exact option value when testing rather than a guessed text label. Buttons, selects, ranges and number inputs use native browser focus semantics.

## Validating the interaction

Overlap and out-of-bounds length reject without overwriting slots.

After a rejected operation, inspect the visible feedback when available and compare the displayed model to the expected unchanged state. The component summary and status have separate purposes: the summary reports a current model metric, while the status can announce a validation outcome or successful operation. Neither is a substitute for examining the affected row, graphic or control.

## Repeatable test

Use the [scenario module](test.cjs) through the umbrella browser suite; include only this component with `TEST_ONLY=observatory-program`. Browser regression runs at 930, 390 and 320 CSS pixels, with reduced motion in the narrowest test. Keep the browser at a known fresh state for each regression rather than relying on previous edits.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-observatory-program-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. The historical -code v0.1.0 edition uses neutral art; it is distinct from the verified strict edition. The preserved historical v0.1.0 registry coordinate, if accessible, is `@brajesh31-dev/wild-last-boss-observatory-program-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. Public npm submission is deferred. Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

To embed the actual independent control, use the tested [embedding example](example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.


### Additional edge behavior

Four fixed mock slots; Add selects starting index and integer length, validates range/end and rejects overlap without partial fill. Adjacent nonoverlap allowed. Clear empties all; prior status can remain after success. No real observatory, astronomy schedule or booking.
