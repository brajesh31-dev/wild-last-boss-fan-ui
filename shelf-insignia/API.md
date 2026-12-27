# Shelf Insignia — state and API observations

## Model

All outputs derived from three native fields, no persisted state.

Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#prefix` | input | LY  |
| `#start` | input | 1  |
| `#count` | input | 4  |

### Observable regions

- `#labels`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Invalid range clears previews; one label at LY-99 becomes valid.

## Extension boundary

Change formatting explicitly and revise the upper bound when increasing digits.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Prefix trimmed nonempty, start integer1–99, native count1–12; valid last label<=99. Invalid clears labels and status summary INVALID LABEL RANGE. Two digit formatting with zero pad; labels literal, no official credentials, actual inventory or export. Native labels/ranges and count, invalid state visibly clears labels. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
