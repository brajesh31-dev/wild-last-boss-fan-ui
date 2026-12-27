# Star Tile Repeat — state and API observations

## Model

The 4-element master array maps sixteen rendered positions through repeat or reflected coordinates.

Changing pattern does not change the four master colors.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#master` | select | 0 A, B, C, D |
| `#ink` | input | #b88c44  |
| `#paint` | button | button  |
| `#pattern` | select | Repeat Repeat, Mirror |

### Observable regions

- `#mosaic`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: The first tile is red and mirrored fourth tile references A.

## Extension boundary

Extend to larger tiles with explicit coordinate mapping rather than duplicating markup.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.

## Additional native boundary

Four master colors fill sixteen decorative cells through Repeat or Mirror indexing. Paint updates selected master only, exactly four cells share each master in either pattern. Independent ink input not auto-synced on master selection. Pattern change remaps arrangement without changing colors. No real tile production or export. Native master/ink/pattern selectors and Paint button; read data-master labels and exact count, not color alone. The [new static edge contract](tests/edge-contract.cjs) validates exact source hash and native action schema without browser execution.
