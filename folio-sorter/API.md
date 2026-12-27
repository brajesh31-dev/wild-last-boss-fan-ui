# Folio Sorter — state and API observations

## Model

The immutable tuples remain unchanged; a derived sort compares columns and original positions.

Equal sort keys keep original order; reversing affects the comparison, not ties.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#sort` | select | 0 Title, Age, Pages |
| `#dir` | button | button  |

### Observable regions

- `#list`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably.

## Extension boundary

Add sortable columns with explicit numeric/string comparison.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Immutable tuples sorted by selected key (title locale, numeric age/pages) and reverse flag. Tie comparator uses original index after sign reversal, preserving original order in either direction. New key retains reverse flag. No actual catalog or astronomical data. Read ordered cards and summary direction, not just first row; use exact numeric-valued select. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
