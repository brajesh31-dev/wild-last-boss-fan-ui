# Constellation Curator — actual usage

Design a constrained illustrated star route without duplicates.

## Walkthrough

Open [index.html](index.html). Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

**Expected result:** The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo.

This is the actual local state reflected in the model, not a decorative screenshot. Reload the document to reset the sample. Input may stay local to the page or be explicitly exported by a visible local download control; do not infer persistence across refresh.


## Native input and action reference

| Control | Native element | Initial / options |
|---|---|---|
| `#star` | select | Lyra Lyra, Vela, Carina, Cygnus, Draco |
| `#assign` | button | button  |
| `#undo` | button | button  |
| `#reverse` | button | button  |
| `#check` | button | button  |
| `#reset` | button | button  |

The control table enumerates the inputs declared in the standalone HTML; dynamic buttons in the live model are explained by its state and scenario guide. Use the exact option value when testing rather than a guessed text label. Buttons, selects, ranges and number inputs use native browser focus semantics.

## Validating the interaction

An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

After a rejected operation, inspect the visible feedback when available and compare the displayed model to the expected unchanged state. The component summary and status have separate purposes: the summary reports a current model metric, while the status can announce a validation outcome or successful operation. Neither is a substitute for examining the affected row, graphic or control.

## Repeatable test

Use the [scenario module](test.cjs) through the umbrella browser suite; include only this component with `TEST_ONLY=constellation-curator`. Browser regression runs at 930, 390 and 320 CSS pixels, with reduced motion in the narrowest test. Keep the browser at a known fresh state for each regression rather than relying on previous edits.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-constellation-curator-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. A separate code-only edition is staged with neutral art. After successful owner publication, the GitHub Packages install target is `@brajesh31-dev/wild-last-boss-constellation-curator-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. The public npm registry is never used.

To embed the actual independent control, use the tested [embedding example](example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.

