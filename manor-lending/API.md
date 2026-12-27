# Manor Lending — state and API observations

## Model

A capacity array and mutable current copies drive derived availability and ledger.

Return is rejected at full capacity; checkout rejected at zero stock.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#folio` | select | Moon catalogue Moon catalogue, Lyra atlas, Garden journal |
| `#lend` | button | button  |
| `#back` | button | button  |

### Observable regions

- `#stock`
- `#ledger`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: The second checkout is rejected and all six copies become available again.

## Extension boundary

Define titles with distinct IDs and positive capacities, keeping ledger messages fictional.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Three fixed invented books copies2/1/3. Lend decrements available if positive, Return increments only below initial maximum. Ledger appends successful action text, rejected action not appended; previous status may persist after new success. No actual lending, identity, transaction or tracking. Native folio select and explicit actions, no disabled guards so inspect status. Count available copies not transactions. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
