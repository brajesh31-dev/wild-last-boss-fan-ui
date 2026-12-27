# Atlas Exhibit Poster — State model and invariants

Compose an original event poster with typography, accent and aspect settings, without publishing anything.

Native fields drive text and CSS aspect ratio/accent.

The invariant relevant to this panel is: Blank title remains blank; text cannot execute code and no actual publishing occurs.

Begin with a fresh document. Enter Star display, choose Landscape and Teal.

Inspect the affected output: Preview title updates and summary reads TEAL · LANDSCAPE. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `atlas-exhibit-poster.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Title and date are unrestricted literal sample text within host maxlength, both allow blank without validation or readiness check. Gold/Violet/Teal choose fixed border color, portrait changes CSS aspect ratio to3/4, landscape4/3. Summary reflects chosen theme/layout, independent of text. No exhibition scheduling, real publishing or print/export.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
