# Atlas Exhibit Poster — state and API observations

## Model

Native fields drive text and CSS aspect ratio/accent.

Blank title remains blank; text cannot execute code and no actual publishing occurs.

This is a DOM contract, not a remote service or an importable framework API. All native actions should be exercised through the document loaded from the [standalone entrypoint](index.html). The selectors in [component.json](component.json) represent the declared input and output structure. A consumer may embed rather than mutate the internal state directly.

### Input boundaries

| Control | Native element | Initial / options |
|---|---|---|
| `#title` | input | Celestial atlas  |
| `#date` | input | Winter folios  |
| `#theme` | select | Gold Gold, Violet, Teal |
| `#layout` | select | Portrait Portrait, Landscape |

### Observable regions

- `#poster`
- `#date-out`
- `#title-out`
- `#summary`
- `#status`

Observe text or native element properties to distinguish model state from presentation. The artwork is a local thematic asset, not a field or data source. The browser tests use the actual controls and output regions. They intentionally test the result of user-like events instead of assuming that changed styles imply correct logic.

## Executable regression

The scenario in [test.cjs](test.cjs) contains component-specific assertions. The intended result is: Preview title updates and summary reads TEAL · LANDSCAPE.

## Extension boundary

Add theme definitions and keep options synchronized.

Adding an input requires review of its default, valid options and any event callback. A direct JavaScript assignment to a field value is not equivalent to a user interaction; dispatch the correct input and change events or use native browser automation. Update the schema and browser assertions when behavior changes. Do not treat these fictional examples as records of real users or data about real celestial objects.
