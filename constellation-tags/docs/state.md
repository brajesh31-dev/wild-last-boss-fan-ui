# Constellation Tags — State model and invariants

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

A Set stores selections in order; export serializes the current array.

The invariant relevant to this panel is: Fourth selection leaves set unchanged; toggling a selected tag removes it.

Begin with a fresh document. Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

Inspect the affected output: Only three unique tags are saved; removing Moon leaves two. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `constellation-tags.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional native edge contract

Six fixed decorative tags in Set, limit three. Fourth distinct rejected with status, selected tag click removes even at cap. Remove/re-add changes insertion order. Clear empties Set, export disabled empty; explicit local JSON stores current Set order, fixture does not export. Fictional tag choices, no navigation or actual data. Named pressed buttons restore focus on accepted toggle; status can remain stale after successful changes. [Independent fixture](../tests/edge-state.json). Original state, runtime and tests remain unchanged.
