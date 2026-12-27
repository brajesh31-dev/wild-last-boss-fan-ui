# Screen Lattice — State model and invariants

Design a decorative paper window lattice with horizontal and vertical divisions and frame width.

SVG draws r−1 horizontal and c−1 vertical lines.

The invariant relevant to this panel is: Inputs enforce two to eight subdivisions; outer perimeter remains one rect.

Begin with a fresh document. Choose 3 rows, 6 columns.

Inspect the affected output: 18 panes and seven internal lines. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `screen-lattice.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Rows and columns2–8 determine r*c declared panes. SVG draws one rectangle, r−1 horizontal and c−1 vertical internal dividers, all with chosen1–10 stroke width. Adjusting width leaves pane count unchanged. Geometry is decorative canvas units, not actual screen construction, structural design or dimensions.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
