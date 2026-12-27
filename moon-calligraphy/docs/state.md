# Moon Calligraphy — State model and invariants

Compose plain-text calligraphy with writing mode, paper tone and a bounded font size.

Text and typography properties derive from three native inputs.

The invariant relevant to this panel is: Empty text stays empty; native slider constrains font size.

Begin with a fresh document. Switch vertical and set size 33.

Inspect the affected output: The actual text writing-mode becomes vertical-rl with size 33. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `moon-calligraphy.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Raw input is assigned with textContent, so markup-like text remains literal and blank allowed. Direction uses exact CSS writing-mode horizontal-tb or vertical-rl; fontSize uses range16–42 CSS px. Summary uses selected option label in uppercase, not text length or writing validity. No actual handwriting recognition, physical size or message delivery.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
