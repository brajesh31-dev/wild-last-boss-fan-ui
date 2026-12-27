# Desk Constellation — state and API observations

## Model

Four string slots preserve uniqueness by moving the prior assignment.

A destination occupied by another scholar rejects before old position is cleared.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#scholar` | select | Aster Aster, Dina, Mira, Iris |
| `#desk` | select | 0 North, East, South, West |
| `#assign` | button | button  |
| `#clear` | button | button  |

### Observable regions

- `#desk-grid`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Two scholars remain seated, North becomes empty.

## Extension boundary

Extend visible desk choices and array lengths together.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Four fictional slots, selected host-provided scholar key unique: moving clears prior placement if target empty or same scholar, occupied by other rejects before prior location cleared. Clear selected desk only. Generic JS reads native options; named host HTML excluded strict distribution. No actual student seating, records, navigation or scheduling. Native scholar/desk selectors and explicit assignment/Clear. Fixture uses initial selected key and ordinal values, no fixed named text. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
