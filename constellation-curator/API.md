# Constellation Curator — state and API observations

## Model

The five-slot array stores named stars, with a reversible direction and clone-based history.

An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#star` | select | Lyra Lyra, Vela, Carina, Cygnus, Draco |
| `#assign` | button | button  |
| `#undo` | button | button  |
| `#reverse` | button | button  |
| `#check` | button | button  |
| `#reset` | button | button  |

### Observable regions

- `#people`
- `#map`
- `#model`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo.

## Extension boundary

Extend the fixed stars and coordinates together; use fictional decorative coordinates, never as real navigation.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Fixed named franchise figure/portrait roster with unique decorative star labels. Assign rejects duplicate across different selected figures, accepted even same current star snapshots. Selection itself not in history, assigned selection loads stored star but unassigned preserves current input. Reverse toggles polyline traversal only; Reset snapshots clears assignments and forward direction, Undo restores arrangement/reverse only. Check reports completeness, no real astronomy/navigation. Held source-only names and CSS sprite. Selection buttons restore focus; text summary count/order and check status independent. Fixture uses ordinal selection, no named figure text. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
