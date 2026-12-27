# Lantern Contrast — state and API observations

## Model

Inputs drive sRGB-to-linear luminance and a derived ratio.

Ratio is symmetric under swapping; same color has minimum contrast.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#paper` | input | #f8efda  |
| `#ink` | input | #34264c  |
| `#swap` | button | button  |

### Observable regions

- `#lantern`
- `#ratio`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors.

## Extension boundary

Use actual tested foreground/background pairs in your own application; this example is not an audit.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Native paper/ink hex inputs compute sRGB relative luminance ratio, rounded two decimals display; summary tests raw ratio>=4.5. Swap exchanges appearance, ratio symmetric. No full accessibility certification, actual lighting or physical device. Native colors and numeric ratio readable, do not infer complete WCAG conformance. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
