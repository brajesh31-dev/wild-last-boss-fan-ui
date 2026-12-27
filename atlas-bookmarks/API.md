# Atlas Bookmarks — state and API observations

## Model

An array stores page/label objects, sorted numerically; remove uses object identity.

Blank labels, fractions, out-of-range and duplicate pages reject without adding.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#page` | input | 12  |
| `#label` | input | Lyra  |
| `#add` | button | button  |
| `#clear` | button | button  |

### Observable regions

- `#list`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: One ribbon remains and page 2 precedes page 12 while present.

## Extension boundary

Widen the page cap only with bounds and matching input description.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Add page integer1–240 and trimmed nonempty label. Duplicate page rejected, duplicate label across separate pages allowed. Rows sorted numeric page; Remove exact page record, Clear all. No saved persistence, export or real records. Native number/text fields and named Remove page controls. Read visible list and count, previous error status may persist. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
