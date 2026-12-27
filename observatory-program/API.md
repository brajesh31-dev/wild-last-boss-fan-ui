# Observatory Program — state and API observations

## Model

The four-slot array contains an activity label or empty string.

Overlap and out-of-bounds length reject without overwriting slots.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#activity` | select | Star prints Star prints, Tea break, Atlas reading |
| `#start` | select | 0 18:00, 18:15, 18:30, 18:45 |
| `#length` | input | 2  |
| `#add` | button | button  |
| `#clear` | button | button  |

### Observable regions

- `#slots`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Two accepted windows fill four slots and clear restores availability.

## Extension boundary

Only use fictional slots and revise the UI if time window count changes.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Four fixed mock slots; Add selects starting index and integer length, validates range/end and rejects overlap without partial fill. Adjacent nonoverlap allowed. Clear empties all; prior status can remain after success. No real observatory, astronomy schedule or booking. Native activity/start/length labels, textual slots and summary; invalid status distinct. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
