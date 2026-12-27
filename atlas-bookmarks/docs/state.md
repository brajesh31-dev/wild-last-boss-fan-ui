# Atlas Bookmarks — State model and invariants

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.

An array stores page/label objects, sorted numerically; remove uses object identity.

The invariant relevant to this panel is: Blank labels, fractions, out-of-range and duplicate pages reject without adding.

Begin with a fresh document. Add page 12 twice; change page to 2 and add, then remove page 2.

Inspect the affected output: One ribbon remains and page 2 precedes page 12 while present. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `atlas-bookmarks.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Add page integer1–240 and trimmed nonempty label. Duplicate page rejected, duplicate label across separate pages allowed. Rows sorted numeric page; Remove exact page record, Clear all. No saved persistence, export or real records. Native number/text fields and named Remove page controls. Read visible list and count, previous error status may persist. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
