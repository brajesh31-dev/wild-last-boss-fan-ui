# Origami Star — state and API observations

## Model

SVG polygon is regenerated from alternating radii and angular offsets.

The slider bounds prevent zero radii or invalid counts.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#points` | input | 5  |
| `#inner` | input | 42  |
| `#rotate` | input | 0  |

### Observable regions

- `#star-svg`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: The polygon has 16 alternating vertices and the summary updates.

## Extension boundary

Adjust visual colors or radius, keeping a square viewBox and finite values.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Native point count and inner radius and rotation generate decorative polygon with 2n vertices alternating fixed outer/inner radial values; coordinates rounded two decimals. Rotation affects geometry only, count unaffected. No manufacture, real astronomy, navigation or export. Native ranges and text point/rotation; decorative polygon alone not proof of numeric state. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
