# Observatory Program — State model and invariants

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

The four-slot array contains an activity label or empty string.

The invariant relevant to this panel is: Overlap and out-of-bounds length reject without overwriting slots.

Begin with a fresh document. Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

Inspect the affected output: Two accepted windows fill four slots and clear restores availability. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `observatory-program.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Four fixed mock slots; Add selects starting index and integer length, validates range/end and rejects overlap without partial fill. Adjacent nonoverlap allowed. Clear empties all; prior status can remain after success. No real observatory, astronomy schedule or booking. Native activity/start/length labels, textual slots and summary; invalid status distinct. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
