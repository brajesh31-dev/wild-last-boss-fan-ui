# Celestial Tea Tray — state and API observations

## Model

Six strings represent slots; count for a design is derived before placement.

Occupied slots release their token; rejected quota consumes no slot.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#token` | select | Moon Moon, Star, Cloud |
| `#clear` | button | button  |

### Observable regions

- `#tray`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Three occupied slots, two Moon and one Cloud; duplicate cap is enforced.

## Extension boundary

Change quota independently of tray size, update rejection text and test.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Six empty decorative slots, at most two of each selected token. Clicking empty inserts selected token unless cap; occupied click clears regardless selection. Clear empties all, previous status may persist. No beverage, cooking or actual service. Generated Cup buttons name index/token/empty; accepted redraw restores focus. Text count and rejection status separate. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
