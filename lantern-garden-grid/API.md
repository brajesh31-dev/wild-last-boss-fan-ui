# Lantern Garden Grid — state and API observations

## Model

Nine slots store labels; color map determines presentation.

Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#color` | select | Violet Violet, Gold, Teal |
| `#clear` | button | button  |

### Observable regions

- `#grid`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Different neighbor colors are accepted; removal decreases count.

## Extension boundary

Keep the coordinate neighbor calculation consistent if grid dimensions change.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Nine decorative cells, filling empty inserts selected color if no orthogonal adjacent same color; diagonals allowed, mixed colors adjacent allowed. Clicking occupied clears regardless selected color. Rejected placement no state change; previous status may persist. No physical lighting/real garden. Generated buttons include cell and color/empty, accepted click focus restored; summary count and rejection text. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
