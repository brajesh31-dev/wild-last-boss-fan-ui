# Constellation Tags — state and API observations

## Model

A Set stores selections in order; export serializes the current array.

Fourth selection leaves set unchanged; toggling a selected tag removes it.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#clear` | button | button  |
| `#save` | button | button  |

### Observable regions

- `#tags`
- `#picked`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Only three unique tags are saved; removing Moon leaves two.

## Extension boundary

Add tag strings but preserve cap and accessible pressed state.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Six fixed decorative tags in Set, limit three. Fourth distinct rejected with status, selected tag click removes even at cap. Remove/re-add changes insertion order. Clear empties Set, export disabled empty; explicit local JSON stores current Set order, fixture does not export. Fictional tag choices, no navigation or actual data. Named pressed buttons restore focus on accepted toggle; status can remain stale after successful changes. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
