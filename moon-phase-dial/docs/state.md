# Moon Phase Dial — State model and invariants

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting.

Index chooses label and clip geometry; scale is radius.

The invariant relevant to this panel is: This is decorative art, never an astronomical ephemeris or real date estimate.

Begin with a fresh document. Select step 4 and scale 90.

Inspect the affected output: Full is displayed and circle radius equals 90. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `moon-phase-dial.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
