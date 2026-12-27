# Librarian Roll — state and API observations

## Model

Five objects store names and status; a three-item state list drives cycle.

A third activation would cycle Late back to Absent.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#reset` | button | button  |
| `#export` | button | button  |

### Observable regions

- `#roster`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Aster is Present, Mira Late; exported second record reflects Late.

## Extension boundary

Use only fictional sample labels, never real student attendance data.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Five fixed fictional named records cycle Absent→Present→Late→Absent. Reset sets all Absent; explicit local JSON export handler includes records and state, not executed. Held source-only due fixed named franchise runtime. No actual attendance, student/personal records or communication. Generated buttons name state, redraw restores focus by index; fixture uses positional selector, text counts only. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
