# Reading Weight — State model and invariants

Track three fictional readings by completed pages and calculate a weighted total rather than average percentages.

Three numeric inputs define individual progress; total uses sum, not equal-weight average.

The invariant relevant to this panel is: Ranges keep progress between zero and each book length.

Begin with a fresh document. Finish Short atlas and read 15 pages of Journal.

Inspect the affected output: Thirty-five pages of the total one hundred are marked. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `reading-weight.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
