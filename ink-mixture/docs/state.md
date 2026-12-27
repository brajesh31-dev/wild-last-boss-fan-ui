# Ink Mixture — State model and invariants

Interpolate between two decorative RGB ink colors with variable blend ratio.

Hex is converted to channels then linearly interpolated in RGB coordinates.

The invariant relevant to this panel is: Endpoints equal their chosen color; fractional channels round to integers.

Begin with a fresh document. Choose black and white and blend 25%, then 100%.

Inspect the affected output: Hex output is #404040, then #ffffff. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `ink-mixture.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Encoded RGB channels are parsed from each native six-digit hex input. With t=B percentage/100, each output channel is Math.round(A*(1-t)+B*t), then lowercase two-digit hex. Black-to-white at50 gives #808080; endpoints return exact A and B. This is not linear-light or physical pigment mixing, chemical guidance or color certification.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
