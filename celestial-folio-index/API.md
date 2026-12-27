# Celestial Folio Index — state and API observations

## Model

Static rows carry a section and ordinal; filtering is derived from all three inputs.

A search mismatch yields zero records without removing the underlying eight.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#query` | input | search  |
| `#section` | select | All All, Moon, Stars, Garden |
| `#limit` | input | 8  |

### Observable regions

- `#records`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: One matching folio, Lyra note, remains.

## Extension boundary

Add rows with distinct ordinals and update the permitted range when necessary.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Eight fixed invented tuples; trim/lowercase search matches joined title/section/index, section exact and latest maximum conjunctive. Original order, empty results valid. No real celestial data or catalog service. Native input events for all three; inspect visible count and first row rather than assuming filter clears search. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
