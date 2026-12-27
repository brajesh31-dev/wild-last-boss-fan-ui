# Lantern Contrast — State model and invariants

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.

Inputs drive sRGB-to-linear luminance and a derived ratio.

The invariant relevant to this panel is: Ratio is symmetric under swapping; same color has minimum contrast.

Begin with a fresh document. Choose white and black, swap, then make both black.

Inspect the affected output: The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `lantern-contrast.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Native paper/ink hex inputs compute sRGB relative luminance ratio, rounded two decimals display; summary tests raw ratio>=4.5. Swap exchanges appearance, ratio symmetric. No full accessibility certification, actual lighting or physical device. Native colors and numeric ratio readable, do not infer complete WCAG conformance. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
