# Reading Weight — state and API observations

## Model

Three numeric inputs define individual progress; total uses sum, not equal-weight average.

Ranges keep progress between zero and each book length.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#a` | input | 0  |
| `#b` | input | 0  |
| `#c` | input | 0  |

### Observable regions

- `#progress`
- `#meter`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Thirty-five pages of the total one hundred are marked.

## Extension boundary

Recalculate denominator if book page limits change and keep max attributes synchronized.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Three ranges max20/30/50 model pages; meter total sum of raw page values against100, not average of per-book ratios. Each card has native progress with different max. No actual reading records, performance evaluation or digital library. Native labels and per-book text count; progress visuals supplement summary, no assumed accessibility certification. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
